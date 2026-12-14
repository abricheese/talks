// ページ位置の同期。
// - 参加者のスマホ：ntfy.sh で発表者の現在ページを受け取る（以前の登壇と同じ方式）
// - 発表者の端末どうし（Mac と Aura）：ntfy の署名付きメッセージ＋WebRTC（同じ部屋なら直接つながる）
// ネットワークがないとき（file:// で開いた最終手段など）は何も送らず、何も表示しない。

const enc = new TextEncoder();
const hex = buf => Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, "0")).join("");

export async function sha256(text) {
  if (!crypto.subtle) return "";
  return hex(await crypto.subtle.digest("SHA-256", enc.encode(text)));
}

async function hmacKey(secret) {
  return crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
}
async function sign(key, text) { return hex(await crypto.subtle.sign("HMAC", key, enc.encode(text))); }

export const online = () => location.protocol !== "file:" && navigator.onLine !== false;

// 発表者キーの確認。presenterKeyHash が空なら開発用キー "dev" だけ通す。
export async function checkKey(key, hash) {
  if (!key || !crypto.subtle) return false;
  const want = hash || await sha256("dev");
  return (await sha256(key)) === want;
}

/**
 * role: "stage" | "xr" | "audience"
 * onRemote(k, origin): 他の端末からページ位置が届いたとき
 */
const curve={name:'ECDSA',namedCurve:'P-256'}, alg={name:'ECDSA',hash:'SHA-256'}
const bytes=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))
let verifyKey
function publicKey(){
 return verifyKey??=crypto.subtle.importKey('jwk',window.DECK.verifyKey,curve,false,['verify'])
}
const privateKey=k=>crypto.subtle.importKey('pkcs8',bytes(k),curve,false,['sign'])
const signPacket=async (k,s)=>btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.sign(alg,await k,enc.encode(s)))))
const valid=async (s,sig)=>crypto.subtle.verify(alg,await publicKey(),bytes(sig),enc.encode(s))
export function createSync({ base, role, key, onRemote, onStatus }) {
  const origin = role + "-" + Math.random().toString(36).slice(2, 8);
  const lastSeq = new Map();
  let seq = 0, signer = null, source = null;
  const status = { ntfy: "off" };
  const report = () => onStatus && onStatus({ ...status });

  const ready = (async () => { if (key) signer = await privateKey(key); })();

  // x：ページ位置のほかに一緒に送る小さな知らせ（残り時間など）。署名に含める
  async function publish(k, x) {
    if (!online() || !key) return;
    await ready;
    const body = { k, o: origin, s: ++seq };
    if (x) body.x = JSON.stringify(x);
    body.sig = await signPacket(signer, `${body.k}|${body.o}|${body.s}` + (body.x ? "|" + body.x : ""));
    try {
      const r = await fetch(base, { method: "POST", body: JSON.stringify(body) });
      status.ntfy = r.ok ? "ok" : "error";
    } catch { status.ntfy = "error"; }
    report();
  }

  async function accept(raw, { requireSig }) {
    let m;
    try { m = JSON.parse(raw); } catch { return; }
    if (typeof m === "number") m = { k: m, o: "legacy", s: 0 };
    if (!m || !Number.isFinite(m.k) || m.o === origin) return;
    try {
      if (!m.sig || !await valid(`${m.k}|${m.o}|${m.s}`+(m.x?'|'+m.x:''),m.sig))return
    }catch{return}
    if ((lastSeq.get(m.o) ?? -1) >= m.s) return;
    lastSeq.set(m.o, m.s);
    let x = null;
    if (m.x && requireSig) { try { x = JSON.parse(m.x); } catch {} }
    onRemote(m.k, m.o, x);
  }

  function subscribe() {
    if (!online() || source) return;
    const requireSig = role !== "audience";
    // 開いた時点の最新位置を1回だけ取りにいく（30分以上前のものは終わった登壇として無視）
    if (role === "audience") {
      fetch(base + "/json?poll=1&since=latest").then(r => r.text()).then(text => {
        const lines = text.trim().split("\n").filter(Boolean);
        const m = lines.length && JSON.parse(lines[lines.length - 1]);
        if (m && Date.now() / 1000 - m.time < 1800) accept(m.message, { requireSig });
      }).catch(() => {});
    }
    source = new EventSource(base + "/sse");
    source.onopen = () => { status.ntfy = "ok"; report(); };
    source.onerror = () => { status.ntfy = "error"; report(); };
    source.onmessage = e => {
      try { const m = JSON.parse(e.data); if (m.event === "message") accept(m.message, { requireSig }); } catch {}
    };
  }

  // WebRTC から届いた位置も同じ規則で受ける
  function acceptDirect(m) { if (m && m.o !== origin) accept(JSON.stringify(m), { requireSig: false }); }
  function stamp(k) { return { k, o: origin, s: ++seq }; }

  return { origin, publish, subscribe, acceptDirect, stamp, status };
}

/**
 * Mac（stage）と Aura（xr）を WebRTC のデータチャネルでつなぐ。
 * 合図（offer/answer）は ntfy の別トピックで、発表者キーの署名付きでやりとりする。
 * 届くもの：ページ位置、Auraの頭と手の位置（ミラー表示用）、X投稿（Aura のカンペ用）。
 */
export function createLink({ base, role, key, onMessage, onState }) {
  if (!online() || !key || !window.RTCPeerConnection) return null;
  const topic = base + "-rtc";
  const me = role + "-" + Math.random().toString(36).slice(2, 8);
  let pc = null, signer = null, peer = null, source = null;
  const channels = {};   // deck: 確実に届ける / pose: 遅れたら捨てる
  const ready = hmacKey(key).then(k => { signer = k; });
  const state = s => onState && onState(s);

  async function post(msg) {
    await ready;
    msg.from = me; msg.at = Date.now();
    const text = JSON.stringify(msg);
    const body = JSON.stringify({ m: text, sig: await sign(signer, text) });
    fetch(topic, { method: "POST", body }).catch(() => {});
  }

  function waitIce(conn) {
    if (conn.iceGatheringState === "complete") return Promise.resolve();
    return new Promise(resolve => {
      const done = () => { if (conn.iceGatheringState === "complete") resolve(); };
      conn.addEventListener("icegatheringstatechange", done);
      setTimeout(resolve, 2500);   // 候補が出そろわなくても送る
    });
  }

  function makePc() {
    if (pc) pc.close();
    pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.l.google.com:19302" }] });
    pc.onconnectionstatechange = () => {
      state(pc.connectionState);
      if (pc.connectionState === "failed") setTimeout(() => role === "xr" && post({ type: "hello" }), 3000);
    };
    return pc;
  }

  function wire(ch) {
    channels[ch.label] = ch;
    ch.onopen = () => { if (ch.label === "deck") state("connected"); };
    ch.onclose = () => { if (ch.label === "deck") state("closed"); };
    ch.onmessage = e => { try { onMessage(JSON.parse(e.data)); } catch {} };
  }

  async function handle(msg) {
    if (msg.from === me || (msg.to && msg.to !== me)) return;
    if (Date.now() - msg.at > 60000) return;
    if (role === "stage" && msg.type === "hello") {
      peer = msg.from;
      const conn = makePc();
      wire(conn.createDataChannel("deck"));
      wire(conn.createDataChannel("pose", { ordered: false, maxRetransmits: 0 }));
      // スクリーンの画像は大きいので、取りこぼすと全部消える「pose」の道ではなく、確実に届く別の道で送る（詰まっていたら送らない）
      wire(conn.createDataChannel("frame"));
      await conn.setLocalDescription(await conn.createOffer());
      await waitIce(conn);
      post({ type: "offer", to: peer, sdp: conn.localDescription.sdp });
    } else if (role === "xr" && msg.type === "offer") {
      peer = msg.from;
      const conn = makePc();
      conn.ondatachannel = e => wire(e.channel);
      await conn.setRemoteDescription({ type: "offer", sdp: msg.sdp });
      await conn.setLocalDescription(await conn.createAnswer());
      await waitIce(conn);
      post({ type: "answer", to: peer, sdp: conn.localDescription.sdp });
    } else if (role === "stage" && msg.type === "answer" && pc && msg.from === peer) {
      await pc.setRemoteDescription({ type: "answer", sdp: msg.sdp });
    } else if (role === "xr" && msg.type === "ping") {
      post({ type: "hello" });
    }
  }

  source = new EventSource(topic + "/sse");
  source.onmessage = async e => {
    try {
      const outer = JSON.parse(e.data);
      if (outer.event !== "message") return;
      const { m, sig } = JSON.parse(outer.message);
      await ready;
      if (sig !== await sign(signer, m)) return;
      handle(JSON.parse(m));
    } catch {}
  };
  source.onopen = () => post({ type: role === "xr" ? "hello" : "ping" });

  return {
    send(obj) {
      const fast = obj.type === "pose" || obj.type === "frame";
      const ch = channels[obj.type === "frame" ? (channels.frame ? "frame" : "pose") : obj.type === "pose" ? "pose" : "deck"];
      if (!ch || ch.readyState !== "open") return false;
      // 速さが大事なもの（頭の位置・スクリーンの画像）は、詰まっていたら古いのを溜めずに捨てる（溜めると遅れて止まって見える）
      if (fast && ch.bufferedAmount > (obj.type === "frame" ? 120000 : 32000)) return true;
      try { ch.send(JSON.stringify(obj)); return true; } catch { return false; }
    },
    get open() { return Boolean(channels.deck && channels.deck.readyState === "open"); },
  };
}

/**
 * 有線（USB）の同期。Mac の server.mjs を通して、Mac のページと Aura をつなぐ。
 * Aura は adb reverse で Mac の localhost を開くので、ネットがなくても届く。
 * localhost で開いたときだけ使う（公開ページや file:// では何もしない）。
 */
// Mac の中継（wired.mjs / server.mjs）の場所。localhost から開いた時は同じ場所、GitHub Pages からは localhost:8787
export function relayBase() {
  const local = location.protocol === "http:" && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  if (local) return "";
  return location.protocol === "https:" ? "http://localhost:8787" : null;
}

export function createLan({ onMessage, onState, key }) {
  const signing=privateKey(key);
  // 有線の道。Mac で動く中継（wired.mjs か server.mjs）に localhost:8787 でつなぐ。
  // Aura は adb reverse で同じ localhost:8787 が Mac に届く。GitHub Pages から開いていても使える。
  if (!window.EventSource) return null;
  const base = relayBase();
  if (base === null) return null;
  let open = false, src = null, wait = 2000, timer = 0;
  const connect = () => {
    try { src = new EventSource(base + "/api/bus/events"); } catch { return retry(); }
    src.onopen = () => { open = true; wait = 2000; onState && onState("ok"); };
    src.onerror = () => {
      const was = open; open = false; src.close(); src = null;
      onState && onState(was ? "error" : "off");
      retry();
    };
    src.onmessage = async e => {
      try {
        const {packet,sig}=JSON.parse(e.data)
        if(!packet||!sig||!await valid(packet,sig))return
        const m=JSON.parse(packet)
        if(Math.abs(Date.now()-m.sentAt)<30000)onMessage(m)
      }catch{}
    };
  };
  // 中継が動いていない間は、間をあけて静かに試し続ける
  const retry = () => { clearTimeout(timer); timer = setTimeout(connect, wait); wait = Math.min(wait * 1.5, 10000); };
  connect();
  return {
    get open() { return open; },
    send(msg) {
      if (!open) return false;
      // text/plain にして、事前確認なしで送れるようにする
      const packet=JSON.stringify({...msg,deck:window.DECK.ns,sentAt:Date.now()});
      signPacket(signing,packet).then(sig=>fetch(base + "/api/bus", { method: "POST", headers: { "content-type": "text/plain" }, body: JSON.stringify({packet,sig}) })).catch(() => {});
      return true;
    },
  };
}


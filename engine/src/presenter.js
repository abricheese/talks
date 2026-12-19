// presenter.html：MacBook Pro 本体の画面に出す発表者ビュー。開くとすぐ発表者用。
// 「投影画面を選ぶ」で、つないだスクリーンを選ぶと、そこに投影ビュー（projector.html）を全画面で開く。
// Mac⇄Aura は sync.js（ntfy の署名付き＋WebRTC）、Mac の中は BroadcastChannel。
import { createBus, presenterKey, clampK, scenes, N, deck, store, stepKeys, timerText, timerToWire, el, ART, loopIds, NS, params } from "./common.js";
import { relayBase } from "./sync.js";
import { createFeed } from "./feed.js";
import { SPOT, PERSON_TWEAK, personAdj } from "./stand.js";
import { DEEP, LOOK } from "./look.js";
const OLD_LAYOUT = new URLSearchParams(location.search).get("layout") === "old";

const $ = s => document.querySelector(s);
const feat = { feed: "auto", qr: true, cam: false, mirror: false, camId: "" };
let k = clampK(Number(store("xrk26-k" + NS)) || 0);
let timer = { elapsed: 0, startedAt: null };
let recOn = false;
let projWin = null, projHealth = null, projSeen = 0, auraPosts = [];
let bus;

function render() {
  const s = scenes[k], next = scenes[k + 1];
  $("#pg").textContent = `${k + 1} / ${N}`;
  $("#ttl").textContent = s.title;
  $("#screen-text").replaceChildren(...(s.diagram ? [s.diagram] : s.screen).map(t => el("li", { text: t })));
  const loop = loopIds(s);
  $("#loop-note").textContent = loop.length ? "ループ図：" + loop.map(id => deck.loopSteps.find(x => x.id === id).label).join("・") : "";
  $("#talk").replaceChildren(...s.talk.map(t => el("p", { text: t })));
  $("#notes").replaceChildren(...[
    s.photo ? el("p", {}, el("b", { text: "写真" }), s.photo) : null,
    s.pending ? el("p", { class: "pending" }, el("b", { text: "未確定" }), s.pending) : null].filter(Boolean));
  $("#next").replaceChildren(
    el("div", { class: "lbl", text: "次" }),
    next ? el("div", { class: "nt" }, el("b", { text: String(k + 2) }), next.title) : el("div", { class: "nt", text: "おわり" }),
    next ? el("p", { text: next.talk[0] }) : null);
  document.querySelectorAll("#strip button").forEach((b, i) => { b.classList.toggle("on", i === k); b.classList.toggle("past", i < k); });
  $("#strip button.on")?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  $("#talk").scrollTop = 0;
}

function go(nk, send = true) {
  const from = k;
  k = clampK(nk);
  // 表紙から最初に進んだ時に、残り時間の計測を自動で始める
  if (from === 0 && k > 0 && !timer.startedAt && !timer.elapsed && bus) act("timer");
  store("xrk26-k" + NS, String(k));
  render();
  if (send) bus.go(k);
}

function sendFeat() { bus.local({ type: "feat", feat: { ...feat } }); renderFeat(); if (bus.auraOpen) bus.remote({ type: "feat", feat: auraFeat() }); }
// Aura の左手首のボタンに出す分だけ
function auraFeat() { return { mirror: feat.mirror, cam: feat.cam, feed: feat.feed, qr: feat.qr }; }
function sendTimer() { bus.wide({ type: "timer", w: timerToWire(timer) }); bus.local({ type: "timer", timer }); }

let xReplay = null;   // 中継が X投稿の再生モード（撮り直し用）のとき、その進み具合
function renderFeat() {
  const set = (act, on, text) => { const b = document.querySelector(`[data-act="${act}"]`); if (!b) return; b.setAttribute("aria-pressed", on ? "true" : "false"); if (text) b.textContent = text; };
  set("feed", feat.feed !== "off", (feat.feed === "off" ? "X投稿：隠す" : "X投稿：出す") + (xReplay ? `（再生モード ${xReplay.released}/${xReplay.total ?? "…"}${xReplay.take ? "" : "・計るで開始"}）` : ""));
  set("qr", feat.qr, feat.qr ? "QR：出す" : "QR：隠す");
  set("cam", feat.cam, feat.cam ? "登壇者の映像：出す" : "登壇者の映像：出さない");
  const pa = document.getElementById("person-adj"); if (pa) pa.hidden = !feat.cam;
  set("mirror", feat.mirror, feat.mirror ? "Auraミラー：表示中" : "Auraミラー");
}

function chip(id, state, text) { const c = $("#st-" + id); c.dataset.state = state; c.textContent = text; }

// 12/17：Aura の床の決め方・床から目までの高さと、指差しが投影まで届いているか（本番前の確認用。チェックリストではなく、いつも見える札）
let auraFl = null, auraFlAt = 0, pointAt = 0, ptackAt = 0;
function notePose(m) {
  if (m.fl && typeof m.fl === "object") { auraFl = m.fl; auraFlAt = performance.now(); }
  if (Array.isArray(m.ph) && m.ph.length) pointAt = performance.now();
}
const FL_LABEL = { floor: "AURAの床", hit: "床を測った", plane: "床を測った", head: "目の高さから", anchor: "前回の場所" };
function placeChips() {
  const near = id => { let c = $("#st-" + id); if (!c) { const a = $("#st-aura"); if (!a) return null; c = document.createElement("span"); c.id = "st-" + id; a.after(c); } return c; };
  if (!near("afloor") || !near("point")) return;
  const now = performance.now(), fresh = now - auraFlAt < 3000, f = auraFl || {};
  const eyeBad = fresh && f.e != null && (f.e < 1.0 || f.e > 1.9);
  chip("afloor", !fresh ? "off" : eyeBad ? "bad" : f.s === "head" ? "off" : "ok",
    !fresh ? "Auraの床：まだ届いていません" : `Auraの床：${FL_LABEL[f.s] || "?"}${f.adj ? `（手で${f.adj > 0 ? "+" : ""}${Math.round(f.adj * 100)}cm）` : ""}・目 ${f.e == null ? "?" : f.e.toFixed(2)}m${f.a ? "・固定" : ""}`);
  const lit = now - ptackAt < 1500, sent = now - pointAt < 1500;
  chip("point", lit ? "ok" : sent ? "bad" : "off", lit ? "指差し：投影で同じ文字が光っています" : sent ? "指差し：Auraから届いていますが、投影で光っていません" : "指差し：Auraで文字を指すと、ここに出ます");
}

function renderStatus() {
  placeChips();
  const fresh = performance.now() - projSeen < 7000;
  const h = projHealth || {};
  chip("proj", fresh ? "ok" : "off", fresh ? (h.fs ? "投影：全画面" : "投影：開いています") : "投影：まだ開いていません");
  chip("x", h.feed === true ? "ok" : h.feed === false || h.feed === "sample" ? "bad" : "off", h.feed === true ? (ART ? "X：テスト投稿" : "X：取れています") : h.feed === "sample" ? "X：取れないので見本を出しています" : h.feed === false ? "X：取れないので隠しています" : "X：確認中");
  chip("cam", feat.cam ? (h.cam === false ? "bad" : h.cam ? "ok" : "off") : "off", feat.cam ? (h.cam === false ? "映像：使えません" : "映像：出しています") : "映像：出していません");
  const rc = $("#st-rec"), mmss = n => Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0");
  rc.hidden = !h.rec;
  if (h.rec) chip("rec", h.rec === "bad" ? "bad" : "ok", h.rec === "on" ? "録画中 " + mmss(h.recSec || 0) : h.rec === "saved" ? "録画をMacのダウンロードに保存しました" : "録画できません（カメラ）");
  const st = bus.status;
  const wired = Date.now() - (st.lanAura || 0) < 10000, net = st.aura === "connected";
  // ネットの直接接続（WebRTC）の様子も出す。会場の Wi-Fi が直接接続を止めると、ページ送りは届くがミラーと手の位置は届かない
  const p2p = { connecting: "直接つなぎ中", failed: "直接つながらない", disconnected: "直接切れた", closed: "直接切れた" }[st.aura];
  chip("aura", ART ? "off" : net || wired ? "ok" : p2p === "直接つながらない" ? "bad" : "off",
    ART ? "Aura：確認用ページでは別" : net && wired ? "Aura：ネットと有線でつながっています" : net ? "Aura：ネットで直接つながっています" : wired ? "Aura：有線でつながっています"
      : p2p ? `Aura：${p2p}（ページ送りは届く。ミラーと手は有線で）` : "Aura：待っています");
  chip("sync", ART ? "off" : st.ntfy === "ok" ? "ok" : st.ntfy === "error" ? "bad" : "off", ART ? "参加者への配信：確認用ページでは止めています" : st.ntfy === "ok" ? "参加者への配信：OK" : st.ntfy === "error" ? "参加者への配信：失敗" : "参加者への配信：オフライン");
}

function tickClock() {
  const t = timerText(timer);
  $("#elapsed").textContent = t.elapsed;
  $("#left").textContent = t.left;
  $("#left").classList.toggle("over", t.over);
  $("#left").classList.toggle("warn", !t.over && t.ratio > 0.85);
  $("#bar i").style.width = (t.ratio * 100).toFixed(1) + "%";
  $('[data-act="timer"]').textContent = t.running ? "一時停止" : timer.elapsed ? "再開" : "計測開始";
  const d = new Date();
  $("#clock").textContent = d.getHours() + ":" + String(d.getMinutes()).padStart(2, "0");
}

// ---- 投影画面を選んで、そこに全画面で開く（Chrome の Window Management API）
async function pickScreen() {
  const box = $("#screens"), list = $("#screens ul"), msg = $("#screens .msg");
  list.replaceChildren(); msg.textContent = "";
  box.hidden = false;
  if (!("getScreenDetails" in window)) {
    msg.textContent = ART
      ? "claude.aiの確認用ページの中では画面を選べません。Macでは localhost で開くと使えます。下のボタンで別ウィンドウに開いて、スクリーン側へ動かしてください。"
      : "このブラウザでは画面を選べません（ChromeかEdgeなら選べます）。下のボタンで別ウィンドウに開いて、スクリーン側へ動かして F キーで全画面にしてください。";
    list.append(el("li", {}, el("button", { text: "別ウィンドウで開く", onclick: () => openProjector(null) })));
    return;
  }
  let details;
  try { details = await getScreenDetails(); }
  catch {
    msg.textContent = "画面の一覧を見る許可がありません。アドレスバー左のアイコンから「ウィンドウの管理」を許可してください。";
    list.append(el("li", {}, el("button", { text: "別ウィンドウで開く", onclick: () => openProjector(null) })));
    return;
  }
  const others = details.screens.filter(s => s !== details.currentScreen);
  msg.textContent = others.length ? "投影するスクリーンを選んでください。" : "スクリーンが見つかりません。HDMIをつないでから、もう一度押してください。";
  details.screens.forEach(s => {
    const name = (s.label || "画面") + `　${s.width}×${s.height}` + (s === details.currentScreen ? "（この画面）" : "") + (s.isInternal ? "（Mac本体）" : "");
    list.append(el("li", {}, el("button", { class: others[0] === s ? "primary" : "", text: name, onclick: () => openProjector(s, details) })));
  });
}

// 手元の確認用の枠を、スクリーン（投影の窓）と同じ縦横比にする
function setProjAspect(a) {
  if (!(a > 0.3 && a < 5)) return;
  if (Math.abs((window.__projAspect || 16 / 9) - a) < 0.005) return;
  window.__projAspect = a;
  document.documentElement.style.setProperty("--proj-aspect", String(a));
  window.__fitPreview && window.__fitPreview();
}

function openProjector(screen, details) {
  $("#screens").hidden = true;
  const url = new URL("projector.html", location.href);
  url.searchParams.set("fs", "1");
  if (params.has("mockx")) url.searchParams.set("mockx", "1");
  if (LOOK !== "flat") url.searchParams.set("look", LOOK);   // 見た目の案を投影にも引き継ぐ
  if (OLD_LAYOUT) url.searchParams.set("layout", "old");   // 前の版の並べ方も
  if (!screen) { projWin = window.open(url, "xrk26-projector", "popup,width=1280,height=720"); return; }
  const f = `left=${screen.availLeft},top=${screen.availTop},width=${screen.availWidth},height=${screen.availHeight}`;
  setProjAspect((screen.width || screen.availWidth) / (screen.height || screen.availHeight));
  // 発表者ビューを Mac 本体の画面で全画面にしてから、スクリーン側に投影を開く
  // （ウィンドウの管理を許可していれば、全画面にした同じクリックで別の画面にも窓を開ける）
  const here = details && details.currentScreen;
  // 12/1 本人：発表者側（Mac本体）は全画面にしない。スクリーン側は投影画面で F キーを押して全画面にする
  projWin = window.open(url, "xrk26-projector", "popup,fullscreen," + f) || window.open(url, "xrk26-projector", "popup," + f);
  if (!projWin) { $("#screens").hidden = false; $("#screens .msg").textContent = "ポップアップが止められました。アドレスバー右のアイコンから許可して、もう一度選んでください。"; return; }
}

// スクリーン側の全画面。開いたウィンドウはこちらのクリック（または Enter）から全画面にできる
function askProjFs() {
  const b = $("#fs-proj");
  b.hidden = false; b.textContent = "スクリーンを全画面にする（Enter）";
  setTimeout(() => b.focus(), 300);
}
function projFs() {
  const b = $("#fs-proj");
  if (!projWin || projWin.closed) { b.hidden = true; return; }
  try { projWin.postMessage({ type: "xrk26-fs" }, { targetOrigin: location.origin, delegate: "fullscreen" }); }
  catch { try { projWin.postMessage({ type: "xrk26-fs" }, location.origin); } catch {} }
  b.textContent = "全画面にしています…";
  setTimeout(() => {
    if (projHealth && projHealth.fs) { b.hidden = true; return; }
    b.textContent = "まだ全画面になっていません。スクリーン側を1回クリックしてください";
  }, 1500);
}

// 投影の画面（自分の姿入り）を小さく受け取り、手元の確認に出して、Aura にも送る（1秒に4回まで）
let frameAt = 0, frameFwd = 0;
function showFrame(d) {
  const img = $("#preview-img"), f = $("#preview iframe");
  img.src = d; frameAt = performance.now();
  // Auraミラー中は、スクリーンに出ているのはミラーなので、手元もミラーを動きのまま映す（届く画像はスライドの方）
  if (feat.mirror) { img.hidden = true; f.hidden = false; }
  else if (img.hidden) { img.hidden = false; f.hidden = true; }
  clearTimeout(showFrame.t);
  showFrame.t = setTimeout(() => { img.hidden = true; f.hidden = false; }, 2000);   // 投影が閉じたら元の小さな投影に戻す
  const st = bus.status, wired = Date.now() - (st.lanAura || 0) < 10000;
  if ((st.aura === "connected" || wired) && frameAt - frameFwd > 240) { frameFwd = frameAt; bus.remote({ type: "frame", d }); }
}

function buildStrip() {
  $("#strip").replaceChildren(...scenes.map((s, i) => el("button", { title: s.title, onclick: () => go(i) }, el("b", { text: String(i + 1) }), el("span", { text: s.title }))));
}

async function main() {
  initCamGeo();
  const key = await presenterKey();
  buildStrip();
  bus = createBus({
    role: "console", key,
    onGo: nk => go(nk, false),
    onMessage(m, via) {
      if (m.type === "health") { if (!m.embed) { projHealth = m.health; projSeen = performance.now(); if (m.health.size) setProjAspect(m.health.size[0] / m.health.size[1]); if (m.health.fs) $("#fs-proj").hidden = true; } else if (!projHealth || performance.now() - projSeen > 7000) projHealth = m.health; renderStatus(); }
      else if (m.type === "hello" && m.role === "projector") bus.local({ type: "state", k, feat: { ...feat }, timer });
      else if (m.type === "feat-changed") { Object.assign(feat, m.feat); sendFeat(); }
      else if (m.type === "camcal-cmd" && via !== "local") bus.local({ type: "camcal" });   // Aura の手首の「合わせ」
      else if (m.type === "camcal-done" && via === "local" && m.g) setCamGeo(m.g, m.err);
      else if ((m.type === "pose" || m.type === "spark") && (via === "link" || via === "lan")) { if (m.v) { auraV = m.v; auraVAt = performance.now(); } if (m.type === "pose") notePose(m); bus.local(m); }   // Aura の頭と手を投影へ（ミラー表示）
      else if (m.type === "ptack" && via === "local") { ptackAt = performance.now(); bus.remote(m); }   // 投影で、Aura が指したのと同じ文字が光った → Aura へ（指した点が緑になる）
      else if (m.type === "frame" && via === "local") showFrame(m.d);
      else if (m.type === "timer-cmd" && via !== "local") {
        // Aura の左手首から。start/stop は「その状態にする」（2回届いても同じ）。toggle は古い Aura 用
        const run = Boolean(timer.startedAt);
        if (m.act === "reset") act("reset");
        else if (m.act === "start" ? !run : m.act === "stop" ? run : true) act("timer");
        else sendTimer();
      }
      else if (m.type === "feat-cmd" && via !== "local" && ["mirror", "cam", "feed", "qr"].includes(m.name)) {
        if (m.name === "feed") feat.feed = m.on ? "auto" : "off"; else feat[m.name] = Boolean(m.on);
        sendFeat(); bus.remote({ type: "feat", feat: auraFeat() });
      }
      else if (m.type === "peer") { bus.remote({ type: "state", k, w: timerToWire(timer), feat: auraFeat() }); sendSpot(); if (auraPosts.length) bus.remote({ type: "feed", posts: auraPosts.slice(-5) }); }
    },
    onStatus: renderStatus,
  });
  bus.local({ type: "hello", role: "console" });
  render(); renderFeat(); renderStatus(); tickClock();
  setInterval(() => { tickClock(); renderStatus(); mirrorWarn(); }, 500);
  preflight(); setInterval(preflight, 15000);
  // Aura があとから開いても残り時間がそろうよう、ときどき送り直す（ntfy は使わない）
  setInterval(() => { bus.remote({ type: "timer", w: timerToWire(timer) }); bus.remote({ type: "feat", feat: auraFeat() }); }, 5000);

  // Aura のカンペ用に投稿を送る（X欄の表示は投影側が自分で取りにいく）
  if (!ART && location.protocol !== "file:") {
    createFeed({ endpoint: deck.feedEndpoint, mock: false, onPosts: posts => { auraPosts.push(...posts); auraPosts = auraPosts.slice(-20); bus.remote({ type: "feed", posts }); }, onHealth: () => {}, onInfo: r => { xReplay = r; renderFeat(); } }).start(10000);
  }

  addEventListener("keydown", e => {
    const d = stepKeys(e);
    if (d) { e.preventDefault(); go(k + d); return; }
    if (e.target && /INPUT|SELECT/.test(e.target.tagName)) return;
    const key = e.key.toLowerCase();
    if (key === "home") go(0);
    else if (key === "end") go(N - 1);
    else if (key === "t") act("timer");
    else if (key === "a") act("mirror");
    else if (key === "x") act("feed");
    else if (key === "q") act("qr");
    else if (key === "c") act("cam");
    else if (key === "s") act("screen");
    else if (key === "f") act("fs");
    else if (key === "escape") $("#screens").hidden = true;
  });
  document.addEventListener("click", e => { const b = e.target.closest("[data-act]"); if (b) act(b.dataset.act); });
  document.addEventListener("fullscreenchange", () => { $("#fs-hint").hidden = true; });

  // カメラの選択肢
  const camSel = $("#cam-select");
  if (navigator.mediaDevices && navigator.mediaDevices.enumerateDevices && !ART) {
    const fill = async () => {
      const devs = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === "videoinput");
      camSel.replaceChildren(el("option", { value: "", text: "カメラ：既定" }), ...devs.map((d, i) => el("option", { value: d.deviceId, text: d.label || "カメラ " + (i + 1) })));
      camSel.value = feat.camId;
    };
    fill(); navigator.mediaDevices.addEventListener?.("devicechange", fill);
    camSel.addEventListener("change", () => { feat.camId = camSel.value; sendFeat(); });
  } else camSel.hidden = true;

  // Aura で開く住所
  const auraUrl = new URL("aura.html", deck.publicUrl);
  if (LOOK !== "flat") auraUrl.searchParams.set("look", LOOK);
  if (LOOK !== "flat" || OLD_LAYOUT) { const pf = $("#preview iframe"); if (pf) pf.src = new URL("projector.html", location.href).href + "?embed=1" + (LOOK !== "flat" ? "&look=" + LOOK : "") + (OLD_LAYOUT ? "&layout=old" : ""); }
  $("#aura-url").textContent = auraUrl.href.replace(/^https:\/\//, "");
  document.body.classList.add("ready");
}

// Auraミラー：Aura の画面を Mac に映しているウィンドウ（XREAL のミラーリングや scrcpy）を選んで、投影にそのまま出す。
// 画面の取り込みはボタンを押した画面でしか始められないので、ここで選んで投影の画面へ渡す
let mirrorStream = null;
async function pickMirror() {
  // 12/10 本人「投影画面を先に選ばないと選べないのはめんどくさすぎる。準備の段階は PC 1枚」：投影の画面がなくても、ここだけで選べる。
  // 選んだ映像はこの画面で持っておき、投影の画面が開いたら（開き直しても）そのまま渡す（handMirror）
  const b = document.querySelector('[data-act="mirrorpick"]:not(#mirror-warn *)');
  let s;
  try { s = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 30 }, audio: false }); }
  catch { return; }
  if (mirrorStream && mirrorStream !== s) { try { mirrorStream.getTracks().forEach(t => t.stop()); } catch { /* もう止まっている */ } }
  mirrorStream = s; mirrorMsg(""); mirrorWarn();
  const done = () => { if (mirrorStream === s) mirrorStream = null; if (b) { b.textContent = "Auraの画面を選ぶ"; b.setAttribute("aria-pressed", "false"); } };
  s.getVideoTracks().forEach(t => t.addEventListener("ended", done));
  if (b) { b.textContent = "Auraの画面：取り込み中（選び直す）"; b.setAttribute("aria-pressed", "true"); }
  if (!feat.mirror) { feat.mirror = true; sendFeat(); }
  handMirror();
}
/** 選んである Aura の映像を、投影の画面へ渡す（まだ渡っていないときだけ。0.5秒ごとに見る） */
function handMirror() {
  if (!mirrorStream || !projWin || projWin.closed) return;
  const tr = mirrorStream.getVideoTracks()[0]; if (!tr || tr.readyState !== "live") return;
  try { if (projWin.__setMirrorStream && projWin.__mirrorShared && !projWin.__mirrorShared()) projWin.__setMirrorStream(mirrorStream); } catch { /* 投影の画面がまだ読み込み中 */ }
}

// 12/10 本人「ミラーリングで別アプリ使うの忘れてて、パススルーになってなかった」「チェックリストはバタバタしてると見逃した」：
// Aura の画面（Aura Mirror のウィンドウ）を取り込んでいない間は、発表者画面のいちばん上にずっと出す。取り込んだら消える。投影には出さない
function mirrorShared() {
  if (mirrorStream && mirrorStream.getVideoTracks().some(t => t.readyState === "live")) return true;
  try { return Boolean(projWin && !projWin.closed && projWin.__mirrorShared && projWin.__mirrorShared()); } catch { return false; }
}
function mirrorMsg(text) { const m = document.getElementById("mirror-msg"); if (m) m.textContent = text || ""; }
// 12/19 本番前「発表者画面・投影画面を読み込み直したら、Aura Mirror を選んでも投影が位置からの再現のまま。黄色い帯も出ない」：
// 投影の画面が 0.5 秒ごとに名乗る（__projectorHello）ので、発表者画面を読み込み直しても投影の窓をつかみ直せる。投影の画面からも映像を取りに来る（__mirrorStreamLive）
window.__projectorHello = w => { if (w && w !== projWin) projWin = w; };
window.__mirrorStreamLive = () => (mirrorStream && mirrorStream.getVideoTracks().some(t => t.readyState === "live") ? mirrorStream : null);
let warnDefault = null;
function mirrorWarn() {
  handMirror(); const w = document.getElementById("mirror-warn"); if (!w) return;
  const live = Boolean(window.__mirrorStreamLive());
  let projOk = null; try { if (projWin && !projWin.closed && projWin.__mirrorShared) projOk = Boolean(projWin.__mirrorShared()); } catch { projOk = null; }
  // 投影の画面が開いていれば、投影が映像を持っているかで決める（発表者画面だけが持っていても帯を出す）。開いていなければ、ここで選んであれば出さない
  let frozenNow = false; try { frozenNow = Boolean(projWin && !projWin.closed && projWin.__mirrorFrozen && projWin.__mirrorFrozen()); } catch { frozenNow = false; }
  const show = frozenNow || (projOk === null ? !live : !projOk);
  const b = w.querySelector("b"); if (b && warnDefault === null) warnDefault = b.textContent;
  let frozen = false; try { frozen = Boolean(projWin && !projWin.closed && projWin.__mirrorFrozen && projWin.__mirrorFrozen()); } catch { frozen = false; }
  if (b) b.textContent = frozen ? "Auraのミラーリング：Aura Mirror の映像が止まっています（Aura Mirror を起動し直して、選び直す）" : live && projOk === false ? "Auraのミラーリング：投影画面にAuraの映像が渡っていません（投影画面でVを押して選び直す）" : warnDefault;
  w.hidden = !show;
}
let mirrorBusy = false;
async function startMirrorApp() {
  if (mirrorBusy) return; mirrorBusy = true; mirrorMsg("起動しています…");
  const base = relayBase(); let r = null;
  try { if (base != null) { const q = await fetch(base + "/api/mirror/start", { method: "POST" }); r = await q.json(); } } catch { r = null; }
  mirrorBusy = false;
  if (!r) return mirrorMsg("Mac の中継が動いていないか、古いままです（ターミナルで wired.mjs を起動し直してください）");
  if (!r.ok) return mirrorMsg(r.msg || "起動できませんでした");
  mirrorMsg((r.msg || "起動しました") + "。次に「Auraの画面を選ぶ」で Aura Mirror のウィンドウを選んでください");
  if (navigator.userActivation && navigator.userActivation.isActive) pickMirror();   // 押した操作がまだ生きていれば、そのまま選ぶ画面へ
}

// ---- 本番前の確認（12/10 本人「チェックリストはバタバタしてると見逃す」）
// 問題があるあいだだけ、発表者画面の上に出しっぱなしにする（投影には出さない）。直ったら消える。
// 見るもの：Macの中継が動いていて、この講演を知っている版か／この画面・投影・Auraが公開中の最新の版か
const MY_V = String(window.__V || "");
let latestV = "", relayState = "", auraV = "", auraVAt = 0;
const RELAY_NEED = "202612191355";
async function preflight() {
  if (ART || location.protocol === "file:") return;
  if (MY_V && MY_V !== "dev") {
    try { const r = await fetch(new URL("version.txt", location.href).href + "?t=" + Date.now(), { cache: "no-store" }); const t = r.ok ? (await r.text()).trim() : ""; if (/^[0-9]{8,14}$/.test(t)) latestV = t; } catch { /* ネットが切れている */ }
  }
  const base = relayBase();
  if (base != null) {
    const talk = new URL(deck.feedEndpoint || "/api/x", location.href).searchParams.get("talk") || "";
    try {
      const q = await fetch(base + "/api/hello", { cache: "no-store" });
      const j = q.ok ? await q.json() : null;
      relayState = !j ? "old" : String(j.rev || "") < RELAY_NEED || (talk && !(j.talks || []).includes(talk)) ? "old" : "ok";
    } catch { relayState = "down"; }
  }
  renderPreflight();
}
function renderPreflight() {
  const box = document.getElementById("preflight"); if (!box) return;
  const rows = [];
  if (relayState === "down") rows.push(["Macの中継が動いていません", "ターミナルで中継（wired.mjs）を起動してください。Auraの有線・Aura Mirror の起動・Xの表示に要ります", null]);
  else if (relayState === "old") rows.push(["Macの中継が古いままです", "ターミナルで中継（wired.mjs）を止めて、起動し直してください", null]);
  if (MY_V && latestV && latestV !== MY_V) rows.push(["この画面は古い版です", "新しい版を公開済みです", ["self-reload", "読み込み直す"]]);
  const h = projHealth || {}, pv = performance.now() - projSeen < 7000 ? String(h.v || "") : "";
  const want = latestV || MY_V;
  if (pv && want && pv !== want) rows.push(["投影の画面が古い版です", projWin && !projWin.closed ? "" : "投影の画面を読み込み直してください", projWin && !projWin.closed ? ["proj-reload", "投影を読み込み直す"] : null]);
  if (auraV && performance.now() - auraVAt < 10000 && want && auraV !== want) rows.push(["Auraのページが古い版です", "読み込み直したら、Auraでもう一度3Dに入ってください", ["aura-reload", "Auraを読み込み直す"]]);
  box.replaceChildren(el("b", { text: "本番前の確認" }), ...rows.map(([t, d, b]) => el("span", { class: "pf" }, el("strong", { text: t }), d ? el("span", { text: d }) : "", b ? el("button", { text: b[1], "data-act": b[0] }) : "")));
  box.hidden = !rows.length;
}

function act(name) {
  if (name === "next") go(k + 1);
  else if (name === "prev") go(k - 1);
  else if (name === "screen") pickScreen();
  else if (name === "fs-proj") projFs();
  else if (name === "close-screens") $("#screens").hidden = true;
  else if (name === "fs") { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); }
  else if (name === "timer") { if (timer.startedAt) timer = { elapsed: timer.elapsed + Date.now() - timer.startedAt, startedAt: null }; else timer = { ...timer, startedAt: Date.now() }; sendTimer(); tickClock(); }
  else if (name === "reset") { timer = { elapsed: 0, startedAt: null }; sendTimer(); tickClock(); }
  else if (name === "feed") { feat.feed = feat.feed === "off" ? "auto" : "off"; sendFeat(); }
  else if (name === "qr") { feat.qr = !feat.qr; sendFeat(); }
  else if (name === "cam") { feat.cam = !feat.cam; sendFeat(); }
  else if (name === "mirror") { feat.mirror = !feat.mirror; sendFeat(); }
  else if (name === "mirrorpick") pickMirror();
  else if (name === "mirrorstart") startMirrorApp();
  else if (name === "self-reload") { const u = new URL(location.href); u.searchParams.set("_v", latestV || String(Date.now())); location.replace(u.href); }
  else if (name === "proj-reload") { try { const u = new URL(projWin.location.href); u.searchParams.set("_v", latestV || String(Date.now())); projWin.location.replace(u.href); } catch { /* 開いていない */ } }
  else if (name === "aura-reload") bus.remote({ type: "reload", v: latestV || MY_V });
  else if (name === "rec") { recOn = !recOn; bus.local({ type: "rec", on: recOn }); const b = document.querySelector('[data-act="rec"]'); b.textContent = recOn ? "録画を止めて保存" : "録画する"; b.setAttribute("aria-pressed", recOn ? "true" : "false"); }
  else if (name === "camcal") bus.local({ type: "camcal" });
  else if (name.startsWith("pa-")) { bus.local({ type: "person", move: name.slice(3) }); setTimeout(sendSpot, 250); }
}

// 合成の姿の左右の位置（スクリーン用ページが覚えている値）を Aura へ。Aura はその位置に立つように空間を置く
function sendSpot() {
  const a = personAdj(store), x = SPOT.x + (Number.isFinite(a.dx) ? a.dx : 0) + PERSON_TWEAK.dx;
  bus.remote({ type: "spot", x });
  bus.remote({ type: "camgeo", g: camGeo() });
}
// 12/1 本人：Aura の文字・レイと、Mac のカメラ合成の位置を合わせる。本物のカメラの場所（立ち位置から前へ・高さ・右へ、m）
function camGeo() {
  const v = id => parseFloat(($("#" + id) || {}).value);
  const d = v("cg-d"), h = v("cg-h"), r = v("cg-r");
  return d > 0.3 ? { d, h: Number.isFinite(h) ? h : 1.15, l: -(Number.isFinite(r) ? r : 0) } : null;
}
// 会場での位置合わせの結果（投影のページで求めた本物のカメラの場所）を入れて、Aura へ送る
function setCamGeo(g, err) {
  const n = { d: g.d, h: g.h, r: +(-(g.l || 0)).toFixed(2) };
  for (const [id, k] of [["cg-d", "d"], ["cg-h", "h"], ["cg-r", "r"]]) { const e = $("#" + id); if (e) e.value = n[k]; }
  store("xrk26-camgeo-ui", JSON.stringify(n)); sendSpot();
  const s = $("#cal-res"); if (s) s.textContent = `合わせました（ずれ ${err}°）`;
}
function initCamGeo() {
  let g = null; try { g = JSON.parse(store("xrk26-camgeo-ui") || "null"); } catch {}
  g = g || { d: 1.8, h: 1.15, r: 0 };
  for (const [id, k] of [["cg-d", "d"], ["cg-h", "h"], ["cg-r", "r"]]) {
    const el = $("#" + id); if (!el) continue; el.value = g[k];
    el.addEventListener("change", () => { const n = { d: parseFloat($("#cg-d").value), h: parseFloat($("#cg-h").value), r: parseFloat($("#cg-r").value) }; store("xrk26-camgeo-ui", JSON.stringify(n)); sendSpot(); });
  }
}

main();

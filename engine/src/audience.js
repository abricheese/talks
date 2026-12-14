// index.html：参加者のスマホ用。開くとすぐ参加者用。
// 発表者のページに追従する。左右タップで自分で見返せる（追従は外れる）。今のページを画像で保存・Xに投稿。
import { createBus, clampK, scenes, N, deck, store, stepKeys, el, loopIds, xIntentUrl, tagText, shownTitle, ART, params, LV, lvOf } from "./common.js";
import { phrasesOf } from "./phrases.js";
// 文節ごとにまとめて、言葉の途中で改行しないようにする
const phr = t => phrasesOf(t).flatMap(p => { const s = el("span", { class: "ph", text: p.trim() }); return /\s$/.test(p) ? [s, " "] : /^\s/.test(p) ? [" ", s] : [s]; });
import { cropFor, aspectRange } from "./photolayout.js";
// 写真は keep（絶対に切らない範囲）を残して、画面の形に合う横縦比で切り出す
function photoImg(ph, n, i = 0, hero = false) {
  const p = typeof ph === "string" ? { src: ph } : ph;
  const vid = /\.(mp4|webm|mov)(\?|#|$)/i.test(p.src || "");
  const img = vid ? el("video", { src: p.src }) : el("img", { src: p.src, alt: "", loading: "lazy" });
  if (vid) { img.muted = true; img.loop = true; img.playsInline = true; img.autoplay = true; img.setAttribute("muted", ""); img.setAttribute("playsinline", ""); }
  img._ph = p;
  if (p.ar) {
    // スマホ幅で複数枚：横長にできる1枚目は大きく、残りを下に並べる。縦長ばかりなら横に並べる
    const narrow = innerWidth < 700;
    const want = n > 1 ? (narrow ? (hero ? (i === 0 ? 2 : n - 1 >= 3 ? 1 : 4 / 3) : 3 / 4) : 4 / 3) : (innerWidth < innerHeight ? 3 / 2 : 16 / 9);
    setCrop(img, want);
  }
  return img;
}
function setCrop(img, want) {
  const p = img._ph; if (!p || !p.ar) return;
  const [lo, hi] = aspectRange(p);
  const t = Math.max(lo, Math.min(hi, want)), c = cropFor(p, t);
  const px = c[2] < 0.999 ? c[0] / (1 - c[2]) * 100 : 50, py = c[3] < 0.999 ? c[1] / (1 - c[3]) * 100 : 50;
  // 枠の形は切り出しと同じ t にする（want のままだと cover で keep が切れる）
  img.style.cssText = `aspect-ratio:${t.toFixed(3)};object-fit:cover;object-position:${px.toFixed(1)}% ${py.toFixed(1)}%`;
}
// カードに収まらないときは、写真を横長に切り直して縮める（主役はできるだけ残す）
function fitPhotos(card) {
  if (!card.isConnected) return;
  const imgs = [...card.querySelectorAll(".photos img, .photos video")];
  if (!imgs.length) return;
  for (let n = 0; n < 4; n++) {
    const host = card.parentElement, cs = getComputedStyle(host);
    const avail = host.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const ov = Math.max(card.scrollHeight - card.clientHeight, card.offsetHeight - avail);
    if (ov <= 1) return;
    const box = card.querySelector(".photos");
    const ph = box.getBoundingClientRect().height;
    const sc = Math.max(0.4, (ph - ov - 2) / ph);
    for (const img of imgs) {
      const r = img.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) setCrop(img, r.width / (r.height * sc));
    }
  }
}
import { cardBlob } from "./card.js";

const $ = s => document.querySelector(s);
// 文字の4段（content.js の textLevels）を CSS に渡す
for (const [n, r] of Object.entries(deck.textLevels || {})) document.documentElement.style.setProperty("--lv-" + (LV[n] || n), r);
let k = 0, latest = null, follow = true, downloads = null;
let ex = null, mode3d = false, replay = null;
// 3D の部品は大きいので、使うときだけ読み込む（このファイルと同じ場所の audience3d.js）
const DIR = document.currentScript ? new URL(".", document.currentScript.src).href : "build/";
const REPLAY = params.has("replay");
// 登壇のあと（2026-12-02 12:30 JST から）は、同じURLがそのままアーカイブになる：発表者への追従をやめ、追従のボタンも出さない。自分でめくって見る。
// 確認用：?archive=1 でいつでもアーカイブの表示、?archive=0 でいつでも登壇中の表示
const ARCHIVE_AT = Date.parse(deck.archiveAt || "2026-12-02T12:30:00+09:00");
const isArchive = () => params.has("archive") ? params.get("archive") !== "0" : Date.now() >= ARCHIVE_AT;
function applyArchive() { if (!isArchive() || document.body.classList.contains("archive")) return; follow = false; document.body.classList.add("archive"); }

function webgl() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; }
}
let libP = null;
function lib3d() {
  libP = libP || new Promise((res, rej) => {
    if (window.XRK3D) return res(window.XRK3D);
    const s = document.createElement("script"); s.src = DIR + "audience3d.js"; s.charset = "utf-8";
    s.onload = () => window.XRK3D ? res(window.XRK3D) : rej(new Error("3Dを読み込めませんでした"));
    s.onerror = () => rej(new Error("3Dを読み込めませんでした"));
    document.head.append(s);
  });
  return libP;
}

// ---- スクリーンと同じ見せ方の3D（参加者ページの標準の見せ方）
// 読む順：文字（3Dの部品と一緒に届く）→ 写真（今のページから近い順）→ 背景の世界。届いたものから本番の見た目で出す。
// カードは WebGL が使えない端末と、3Dの部品がどうしても届かないときだけ
let scr = null, scrLib = null, setsP = null, tries = 0, look = false;
const got = new Set(), bad = new Set(), busy = new Set(), waits = new Map(), imgs = new Map();
let photosGo = false;   // 3Dの部品（文字）を先に読みきってから写真を読む
const srcsOf = i => ((scenes[i] && scenes[i].photos) || []).map(p => typeof p === "string" ? p : p.src).filter(u => u && !/\.(mp4|webm|mov)(\?|#|$)/i.test(u));
const pageReady = i => srcsOf(i).every(u => got.has(u));
const abs = u => new URL(u, document.baseURI).href;
// 3Dの写真は、この順番で届いてから貼る（world.js が呼ぶ）
// ページの photos にない画像（X投稿お願いしますの見本の画像は world.js が足す）は、順番待ちに入らないので、待たずにそのまま読む
const listed = u => scenes.some((_, i) => srcsOf(i).some(s => abs(s) === abs(u)));
window.XRK_PHOTO_GATE = src => imgs.has(abs(src)) ? Promise.resolve(imgs.get(abs(src))) : !listed(src) ? Promise.reject() : new Promise(res => { const key = abs(src); (waits.get(key) || waits.set(key, []).get(key)).push(res); pumpPhotos(); });
function nextPhoto() {
  // 今のページから近い順（先のページを優先：今・次・その次・前…）にまだの写真を探す
  for (let t = 0, back = 1; t < N || back <= k; t++) {
    const order = t % 2 ? [k + t, k - back++] : [k + t];
    for (const j of order) { if (j < 0 || j >= N) continue;
    for (const u of srcsOf(j)) if (!got.has(u) && !bad.has(u) && !busy.has(u)) return u; }
  }
  return null;
}
function pumpPhotos() {
  while (photosGo && busy.size < 3) {
    const u = nextPhoto(); if (!u) break;
    busy.add(u);
    const im = new Image();
    im.onload = () => { busy.delete(u); got.add(u); imgs.set(abs(u), im); const w = waits.get(abs(u)); if (w) { waits.delete(abs(u)); w.forEach(f => f(im)); } photoArrived(); pumpPhotos(); };
    im.onerror = () => { busy.delete(u); bad.add(u); setTimeout(() => { bad.delete(u); pumpPhotos(); }, 8000); pumpPhotos(); };   // 届かなければ少し待って取り直す
    im.src = u;
  }
}
function photoArrived() {
  // 今と次の2ページぶんの写真がそろったら、背景の世界を読みにいく
  if ([k, k + 1, k + 2].every(i => i >= N || pageReady(i))) loadSets();
}
// ---- 3Dスキャン（3DGS）：性能と通信速度が足りる端末だけ出す（12/3 本人。PC もスマホも同じ判断）
//   足りない端末は、スキャンのファイルも描画部品も取りにいかない（測る用の小さいファイル 約300KB だけ）
//   ?gs=1 でいつも出す、?gs=0 で出さない
const GS = { minFps: 45, p90ms: 40, minMbps: 8, probe: "scans/probe.bin", dropFps: 20 };
let gsState = "";
const fpsOver = ms => new Promise(res => {
  const ts = []; let t0 = 0;
  const f = t => { if (document.visibilityState !== "visible") { ts.length = 0; t0 = 0; return requestAnimationFrame(f); } if (!t0) t0 = t; ts.push(t); if (t - t0 < ms) return requestAnimationFrame(f);
    const d = ts.slice(1).map((x, i) => x - ts[i]).sort((a, b) => a - b); res({ fps: d.length ? 1000 / d[Math.floor(d.length / 2)] : 0, p90: d.length ? d[Math.floor(d.length * 0.9)] : 1e9 }); };
  requestAnimationFrame(f);
});
async function netMbps() {
  // 小さいファイルを実際に落として測る（最初の1かたまりが届いてから、残りが届くまでの速さ）
  const r = await fetch(abs(GS.probe) + "?t=" + Date.now(), { cache: "no-store" });
  if (!r.ok || !r.body) throw new Error("probe " + r.status);
  const rd = r.body.getReader(); let n = 0, t1 = 0, n1 = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; n += value.length; if (!t1) { t1 = performance.now(); n1 = n; } }
  const dt = performance.now() - t1, body = n - n1;
  if (body < 100000 || dt <= 0) return dt <= 0 && n > 200000 ? 999 : 0;   // 一度に全部届いた＝十分速い
  return body * 8 / 1e6 / (dt / 1000);
}
async function gateScans() {
  if (gsState || !scr || REPLAY) return; gsState = "checking";
  const say = (s, why) => { gsState = s; window.__gs = { state: s, why }; };
  try {
    const q = params.get("gs");
    if (q === "0") return say("off", "?gs=0");
    if (q !== "1") {
      // 取れるブラウザだけの補助
      const c = navigator.connection;
      if (c && (c.saveData || /(^|-)2g$|^3g$/.test(c.effectiveType || ""))) return say("off", "connection");
      if (navigator.deviceMemory && navigator.deviceMemory < 4) return say("off", "memory");
      await new Promise(r => setTimeout(r, 3000));   // 背景の世界が出て落ち着いてから測る
      const f = await fpsOver(3000);
      if (f.fps < GS.minFps || f.p90 > GS.p90ms) return say("off", `fps ${f.fps.toFixed(0)} p90 ${f.p90.toFixed(0)}ms`);
      const mbps = await netMbps();
      if (mbps < GS.minMbps) return say("off", `net ${mbps.toFixed(1)}Mbps`);
    }
    const L = await scrLib, SPARK = await L.loadSpark();
    scr.enableScans(SPARK); say("on", "ok");
    // 出してみて重かったらやめる（スキャンが見えているあいだ、5秒続けて遅い）
    let slow = 0;
    const watch = async () => { if (gsState !== "on") return; const f = await fpsOver(2500); const vis = scr.world.sets && scr.world.sets.scans.some(s => s.o.visible);
      slow = vis && f.fps < GS.dropFps ? slow + 1 : 0; if (slow >= 2) { scr.disableScans(); return say("off", "slow after on"); } setTimeout(watch, 1500); };
    if (q !== "1") setTimeout(watch, 4000);
  } catch (e) { console.warn("gs", e); say("off", "error"); }
}
function loadSets() {
  if (setsP || !scr || !scrLib) return;
  setsP = scrLib.then(L => L.loadSets()).then(S => { scr.attachSets(S); gateScans(); }).catch(e => { console.warn(e); setsP = null; setTimeout(loadSets, 15000); });
}
function cardFallback(on) { const was = document.body.classList.contains("cardfb"); document.body.classList.toggle("cardfb", on); if (on) goPhotos(); if (was !== on) render(); }
function goPhotos() { if (!photosGo) { photosGo = true; pumpPhotos(); } }
function loadScreen() {
  if (scrLib || REPLAY) return;
  if (!webgl()) return cardFallback(true);
  scrLib = import(DIR + "aud/audiencescreen.js").then(L => {
    scr = new L.ScreenView($("#screen3d"), { quality: "low", dock: false, maxDpr: 1.75 });
    window.__scr = scr;
    scr.go(k, true);
    cardFallback(false);
    $("#mode3d").hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.body.classList.add("scr"); goPhotos(); photoArrived();
      // 先のページの写真が遅くても、今と次のページがそろっていれば、しばらくして背景を読みにいく
      const late = () => { if (setsP) return; if (pageReady(k) && (k + 1 >= N || pageReady(k + 1))) loadSets(); else setTimeout(late, 3000); };
      setTimeout(late, 10000);
    }));
    return L;
  }).catch(e => {
    console.warn(e); scrLib = null; tries++;
    goPhotos();
    if (tries >= 3) cardFallback(true);   // 何度やっても届かないときだけ、文字と写真のカードで見せる（そのあとも取り直す）
    setTimeout(loadScreen, tries < 3 ? 4000 : 15000);
  });
}
// 3Dで見る：スマホの向きと指で見回す（カメラの映像は使わない）
async function toggleLook() {
  if (!scr) return;
  look = !look;
  await scr.setLook(look);
  document.body.classList.toggle("look", look);
  $("#mode3d").setAttribute("aria-pressed", look ? "true" : "false");
  if (!look) scr.recenter();
}

let loading3d = null;
async function set3d(on) {
  if (on && !ex) {
    // 3D 用のデータ（three.js・背景の世界）は押したときに読み込む。終わるまではカードのまま、ボタンに読み込み中の印を出す
    if (loading3d) return loading3d;
    loading3d = (async () => {
      try {
        const L = await lib3d();
        await new Promise(r => requestAnimationFrame(() => r()));
        ex = new L.Explore3D($("#view3d"), { onSelect: () => replay ? null : step(1) });
        return L;
      } finally { }
    })();
    let L;
    try { L = await loading3d; }
    catch (e) { console.warn(e); loading3d = null; libP = null; return false; }
    loading3d = null;
    window.__ex = ex;
  }
  mode3d = on;
  document.body.classList.toggle("is3d", on);
  if (on && !replay) ex.go(k, true);

  return true;
}

const heroOK = ps => { const p = ps[0]; return !p || !p.ar || aspectRange(p)[1] >= 1.3; };
function loopSvg(active) {
  const pos = [[50, 12], [88, 50], [50, 88], [12, 50]];
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "-108 -8 316 116");
  svg.setAttribute("class", "loop");
  const c = document.createElementNS(ns, "circle");
  Object.entries({ cx: 50, cy: 50, r: 38, class: "ring" }).forEach(([a, v]) => c.setAttribute(a, v));
  svg.append(c);
  deck.loopSteps.forEach((st, i) => {
    const on = active.includes(st.id);
    const dot = document.createElementNS(ns, "circle");
    Object.entries({ cx: pos[i][0], cy: pos[i][1], r: on ? 6 : 4, class: on ? "dot on" : "dot" }).forEach(([a, v]) => dot.setAttribute(a, v));
    const t = document.createElementNS(ns, "text");
    const [x, y] = pos[i];
    Object.entries({ x: i === 1 ? x + 9 : i === 3 ? x - 9 : x, y: i === 0 ? y - 9 : i === 2 ? y + 15 : y + 4, "text-anchor": i === 1 ? "start" : i === 3 ? "end" : "middle", class: on ? "on" : "" }).forEach(([a, v]) => t.setAttribute(a, v));
    t.textContent = st.label;
    svg.append(dot, t);
  });
  return svg;
}

function render(dir = 0) {
  const s = scenes[k];
  const card = el("article", { class: `card kind-${s.kind || "page"}${dir ? (dir > 0 ? " in-next" : " in-prev") : ""}` },
    s.kind === "cover" ? el("div", { class: "event", text: deck.event }) : null,
    s.kind === "cover" ? (s.coverLines ? el("h1", {}, s.coverLines.map(t => el("span", { style: "display:inline-block", text: t }))) : el("h1", { text: s.title })) : shownTitle(s) ? el("h1", { class: "lv-title" }, phr(shownTitle(s))) : null,
    s.screen.length ? el("ul", {}, s.screen.map((t, j) => s.kind === "cover" ? el("li", {}, t.split(/(?=（)/).map(part => el("span", { style: "display:inline-block", text: part }))) : el("li", { class: lvOf(s, j) + (s.sub && s.sub[j] ? " sub" : "") }, phr(t)))) : null,
    loopIds(s).length ? loopSvg(loopIds(s)) : null,
    s.diagram ? el("p", { class: "diagram", text: s.diagram }) : null,
    s.photos && s.photos.length && document.body.classList.contains("cardfb") ? el("div", { class: "photos" + (s.photos.length > 1 ? " many" : "") + (heroOK(s.photos) ? " hero" : ""), style: `--c:${heroOK(s.photos) ? Math.min(3, Math.max(1, s.photos.length - 1)) : s.photos.length}` }, s.photos.map((ph, i) => photoImg(ph, s.photos.length, i, heroOK(s.photos)))) : null);
  $("#card").replaceChildren(card);
  fitPhotos(card); requestAnimationFrame(() => fitPhotos(card));
  if (document.fonts) document.fonts.ready.then(() => fitPhotos(card));
  setTimeout(() => fitPhotos(card), 700);
  $("#pos").textContent = `${k + 1} / ${N}`;
  $("#follow").setAttribute("aria-pressed", follow ? "true" : "false");
  $("#follow").textContent = follow ? "発表者に追従中" : latest != null && latest !== k ? `発表者のページ（${latest + 1}）へ戻る` : "追従する";
}

// 12/4 本人「ページめくったときに、クエリでページ番号を付けたい。リロードしても同じページ、ページ番号付きでシェア」：
// URL に ?p=3（画面に出ている 3 / 28 の番号）を入れる。履歴は増やさない。ほかのクエリは残す。
// 発表者に追従している間は書かない（?p= 付きで開くと、そのページから自分でめくる見方になるため）
function pageToUrl() {
  if (REPLAY || ART) return;
  try { const u = new URL(location.href);
    if (follow && !isArchive()) { if (u.searchParams.has("p")) { u.searchParams.delete("p"); history.replaceState(history.state, "", u.href); } return; }
    if (u.searchParams.get("p") === String(k + 1)) return; u.searchParams.set("p", String(k + 1)); history.replaceState(history.state, "", u.href); } catch {}
}
function show(nk, dir = 0) { k = clampK(nk); pageToUrl(); render(dir); if (ex && !replay) ex.go(k); if (scr) scr.go(k); pumpPhotos(); }

function step(d) {
  if (replay) return replayStep(d);
  follow = false;
  show(k + d, d);
}

// ---- 録画の再体験
const mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
function replayStep(d) {
  const t = replay.video.currentTime, ps = replay.log.pages;
  let target = d > 0 ? ps.find(p => p.t > t + 0.3) : [...ps].reverse().find(p => p.t < t - 1.5);
  replay.seek(target ? target.t : d > 0 ? replay.duration : 0);
}
async function startReplay(src) {
  const L = await lib3d();
  const rec = await L.loadRecording(src);
  if (!(await set3d(true))) throw new Error("この端末では3D表示が使えません");
  replay = new L.Replay(ex, rec); window.__replay = replay;
  await replay.ready;
  follow = false;
  document.body.classList.add("replaying");
  $("#pick").hidden = true;
  const v = replay.video, seek = $("#seek");
  replay.onPage = nk => { k = nk; render(); };
  const sync = () => {
    $("#play").textContent = v.paused ? "▶ 再生" : "❚❚ 一時停止";
    seek.max = String(replay.duration || 0);
    if (!seek.dragging) seek.value = String(v.currentTime);
    $("#time").textContent = `${mmss(v.currentTime)} / ${mmss(replay.duration || 0)}`;
  };
  ["play", "pause", "timeupdate", "loadedmetadata", "durationchange", "ended"].forEach(e => v.addEventListener(e, sync));
  $("#play").addEventListener("click", () => v.paused ? replay.play().catch(() => {}) : replay.pause());
  seek.addEventListener("input", () => { seek.dragging = true; replay.seek(+seek.value); });
  seek.addEventListener("change", () => { seek.dragging = false; });
  sync();
}
function replayPicker() {
  $("#pick").hidden = false;
  $("#pickfile").addEventListener("change", async e => {
    try { await startReplay({ files: e.target.files }); } catch (err) { $("#pickmsg").textContent = err.message || String(err); }
  });
}

// 12/1 本人：保存・X投稿の画像が古い見た目になっている → 3Dで見えている今の画面をそのまま画像にする
// （3Dが使えずカードで見せているときだけ、前のカードの絵）
async function pageImage() {
  const usable = scr && !document.body.classList.contains("cardfb");
  const blob = (usable && await scr.snapshot()) || await cardBlob(scenes[k], deck);
  return new File([blob], `xrkaigi-${k + 1}.png`, { type: "image/png" });
}

// 12/1 本人：iPhone で保存すると使いにくい保存ボタンの画面が出る → スマホは共有シート（「画像を保存」がある）、PC はダウンロード
async function save() {
  const file = await pageImage();
  if (downloads) { await downloads.save({ filename: file.name, data: file }).catch(() => {}); return file; }
  const touch = matchMedia("(pointer: coarse)").matches;
  if (touch && navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return file; } catch (e) { if (e && e.name === "AbortError") return file; }
  }
  const a = el("a", { href: URL.createObjectURL(file), download: file.name });
  document.body.append(a); a.click(); a.remove();
  return file;
}

// 12/1 本人：Xに投稿で画像保存のメニューが出る → 共有シートを使わず、X の投稿画面をすぐ開く（ハッシュタグ入り）。
// 押した瞬間に開かないと iPhone では止められるので、待たずに開く
function post() {
  const a = el("a", { href: xIntentUrl(), target: "_blank", rel: "noopener" });
  document.body.append(a); a.click(); a.remove();
}

async function main() {
  if (ART && window.claude && window.claude.use) downloads = await window.claude.use("downloads").catch(() => null);
  $("#tag").textContent = tagText();
  // ?p=3 で開いたら、そのページから（発表者には追従しない）
  const p0 = Number(params.get("p"));
  if (!REPLAY && Number.isInteger(p0) && p0 >= 1 && p0 <= N) { follow = false; show(p0 - 1); } else show(0);
  if (webgl()) $("#mode3d").addEventListener("click", toggleLook);
  if (REPLAY) {
    document.body.classList.add("replay");
    const url = params.get("replay") || (deck.replay || "");
    if (url) startReplay({ jsonUrl: url }).catch(e => { $("#pick").hidden = false; $("#pickmsg").textContent = e.message || String(e); });
    replayPicker();
  } else {
    // 3Dの部品（文字はこれと一緒に出る）を最初に読み、写真を今のページから順に、そのあと背景の世界
    loadScreen(); pumpPhotos();
  }
  applyArchive(); if (!isArchive() && !params.has("archive")) setTimeout(() => { applyArchive(); render(); }, Math.min(2147483647, Math.max(0, ARCHIVE_AT - Date.now()) + 500));   // 開いたまま 12:30 をまたいだ端末も切り替える
  if (!REPLAY) createBus({
    role: "audience",
    onGo: nk => { applyArchive(); if (isArchive()) return; latest = nk; if (follow) show(nk, nk > k ? 1 : nk < k ? -1 : 0); else render(); },
    onStatus: s => { document.body.dataset.sync = s.ntfy; },
  });
  // 画面の左右をタップ
  $("#card").addEventListener("click", e => { if (look) return; const r = e.currentTarget.getBoundingClientRect(); step(e.clientX < r.left + r.width / 2 ? -1 : 1); });
  let sx = null;
  $("#card").addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
  $("#card").addEventListener("touchend", e => { if (sx == null || look) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 50) { e.preventDefault(); step(dx < 0 ? 1 : -1); } });
  $("#prev").addEventListener("click", () => step(-1));
  $("#next").addEventListener("click", () => step(1));
  $("#follow").addEventListener("click", () => { if (isArchive()) return; follow = true; if (latest != null) show(latest); else render(); });
  $("#save").addEventListener("click", save);
  $("#post").addEventListener("click", post);
  addEventListener("keydown", e => { const d = stepKeys(e); if (d) step(d); });
  let rz = 0; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => render(), 200); });
  document.body.classList.add("ready");
}

main();

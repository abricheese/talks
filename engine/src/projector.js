// projector.html：スクリーンに映す投影ビュー。発表者ビュー（presenter.html）から開く。
// 単体で開いても ← → で動く（最後の手段：ローカルで開いて投影）。
//   ?embed=1  発表者ビューの中の小さな確認用（カメラ・全画面なし）
//   ?fs=1     開いたら全画面にする（できなければ「クリックで全画面」を出す）
import qrcode from "qrcode-generator";
import * as THREE from "three";
import { ScreenView } from "./screenview.js";
import { Sets } from "./sets.js";
import { FlatView } from "./flatview.js";
import { makePerson, personFrame } from "./person.js";
import { Recorder } from "./recorder.js";
import { personAdj } from "./stand.js";
import { createBus, clampK, store, stepKeys, params, qrTargetUrl, tagText, deck, el, ART, NS } from "./common.js";
import { createFeed } from "./feed.js";
import { createCamCal } from "./camcal.js";
import { toComposite } from "./camfit.js";

const $ = s => document.querySelector(s);
const embed = params.has("embed");
const feat = { feed: "auto", qr: true, cam: false, mirror: false, camId: "" };
const health = { feed: null, cam: null, mirror: false };
let k = clampK(Number(store("xrk26-k" + NS)) || 0);
let stage, mirror = null, lastPose = 0, camStream = null;

function apply() {
  const showFeed = feat.feed === "on" || (feat.feed === "auto" && (health.feed === true || health.feed === "sample"));
  // 3D のときは右はしのドック（QRは右上）、平らな表示（WebGLなし）のときだけ右の欄
  if (stage && stage.dock) stage.dock.setVisible({ qr: feat.qr, feed: showFeed });
  document.body.classList.toggle("has-feed", showFeed && !(stage && stage.dock));
  document.body.classList.toggle("has-qr", feat.qr && !(stage && stage.dock));
  document.body.classList.toggle("mirror-on", feat.mirror);
  if (feat.mirror) startMirror();
  setCam(feat.cam && !embed);
  report();
}

// 投影の窓の大きさも知らせる（発表者画面の確認用の枠を同じ縦横比にする）
function report() { bus.local({ type: "health", health: { ...health, fs: Boolean(document.fullscreenElement), size: [innerWidth, innerHeight], v: window.__V || undefined }, embed }); }
addEventListener("resize", () => { clearTimeout(report.t); report.t = setTimeout(report, 200); });

// 12/18 本人：作っている間は指摘しやすいようにページ番号を出す（deck.pageNumbers、N キーで出し入れ）
let pgno = null;
function showPgno() {
  if (!deck.pageNumbers) return;
  if (!pgno) { pgno = document.createElement("div"); pgno.id = "pgno"; Object.assign(pgno.style, { position: "absolute", right: "14px", bottom: "10px", zIndex: 50, font: "700 18px/1 sans-serif", color: "rgba(255,255,255,.55)", textShadow: "0 1px 3px rgba(0,0,0,.6)", pointerEvents: "none" }); const st = $("#stage"); if (st) st.append(pgno); }
  pgno.textContent = (deck.pageLabels && deck.pageLabels[k]) || String(k + 1).padStart(2, "0");   // 12/19：台本の番号（04-1 などの枝番）
  pgno.style.display = store("xrk26-pgno" + NS) === "0" ? "none" : "";
}
function show(nk) {
  k = clampK(nk);
  showPgno();
  if (!embed) store("xrk26-k" + NS, String(k));
  stage.go(k);
  recorder.page(k);
  if (mirror) mirror.world.setScene(k);
}

const bus = createBus({
  role: "projector",
  onGo: nk => show(nk),
  onMessage(m) {
    if (m.type === "feat") { Object.assign(feat, m.feat); apply(); }
    else if (m.type === "pose") { lastPose = performance.now(); if (mirror) mirrorPose(m); handsToStage(m); if (cal) cal.pose(m); }
    else if (m.type === "camcal" && !embed) startCal();
    else if (m.type === "state") { if (m.feat) Object.assign(feat, m.feat); show(m.k); apply(); }
    else if (m.type === "hello" && m.role === "console") report();
    else if (m.type === "person") movePerson(m.move);
    else if (m.type === "spark" && Array.isArray(m.p) && m.p.length === 3 && m.p.every(Number.isFinite) && stage.world && stage.world.sparkle) stage.world.sparkle(new THREE.Vector3(...m.p).applyMatrix4(auraFix.M), 1, 1);
    else if (m.type === "rec" && !embed) setRec(m.on);
    else if (m.type === "timer" && mirror) mirror.world.setTimer(m.timer);
  },
});

// ---- QR とX投稿
function buildQr() {
  const qr = qrcode(0, "M"); qr.addData(qrTargetUrl()); qr.make();
  const n = qr.getModuleCount(), c = $("#qr canvas"), s = 8, m = 2;
  c.width = c.height = (n + m * 2) * s;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height); ctx.fillStyle = "#06121a";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.isDark(y, x)) ctx.fillRect((x + m) * s, (y + m) * s, s, s);
  $("#qr .tag").textContent = tagText();
}

function addPosts(posts) {
  const list = $("#feed ul");
  for (const p of posts) {
    list.append(el("li", { class: "post" },
      el("div", { class: "who" }, el("b", { text: p.name || "" }), el("span", { text: p.user ? "@" + p.user : "" })),
      el("p", { text: p.text || "" })));   // 11/29 本人：投稿の画像は出さない
  }
  while (list.children.length > 40) list.firstElementChild.remove();
  requestAnimationFrame(() => list.scrollTo({ top: list.scrollHeight, behavior: "smooth" }));
  if (stage && stage.dock) stage.dock.addPosts(posts);
  if (mirror) mirror.world.addPosts(posts);
}

// 発表者画面の「姿の位置」ボタン。カメラの置き場所に合わせて立ち位置と大きさを合わせる
function movePerson(move) {
  // 覚えるのは発表者画面で合わせた値そのもの（personFrame は PERSON_TWEAK を足した後なので使わない）
  // 12/1：上下は「画面の下はしからのずれ」（oy、ふだん 0）。前の版の y は覚えたまま使わない
  const a = personAdj(store); let f = { dx: Number.isFinite(a.dx) ? a.dx : 0, oy: Number.isFinite(a.oy) ? a.oy : 0, h: Number.isFinite(a.h) ? a.h : 1.4 };
  const d = { left: ["x", -0.05], right: ["x", 0.05], up: ["oy", 0.04], down: ["oy", -0.04], big: ["h", 0.06], small: ["h", -0.06] }[move];
  if (move === "guide") { guide.on = !guide.on; guide.g.visible = guide.on; return; }
  if (move === "reset") f = null; else if (d) { const key = d[0] === "x" ? "dx" : d[0]; f[key] = +(f[key] + d[1]).toFixed(3); if (key === "oy") f.oy = Math.max(-0.4, Math.min(0.4, f.oy)); if (key === "h") f.h = Math.max(0.6, Math.min(2.4, f.h)); }
  store("xrk26-person3", f ? JSON.stringify({ dx: f.dx, oy: f.oy, h: f.h }) : "{}");
  placePerson();
  if (d && d[0] === "x" || move === "reset") stage && stage.resize && stage.resize();   // 登壇者の場所（左下）を姿に合わせて組み直す
}
// 姿（と確認用の人型）を、いまの画面の形での置き場所へ。画面の大きさが変わるたびにも呼ぶ
let fake = null;
function placePerson() {
  const f = personFrame();
  if (person) person.setFrame(f);
  if (fake) { const s = f.h / 1.4; fake.scale.setScalar(s); fake.position.set(f.x, f.y - f.h / 2 + 0.425 * s, f.z); fake.userData.foot = 0.425 * s; fake.userData.oy = f.oy || 0; }
}
window.__setCam = on => { feat.cam = on; setCam(on); };
window.__setRec = on => setRec(on);   // 確認用
// 確認用：カメラなしで、姿の代わりの灰色の人型（肩幅0.45m・腰〜頭1.3m）を立ち位置に置く
window.__fakePerson = () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.85), new THREE.MeshBasicMaterial({ color: "#8a8f96" }));
  const h = new THREE.Mesh(new THREE.CircleGeometry(0.11, 24), m.material); h.position.set(0, 0.58, 0); m.add(h); fake = m; placePerson(); stage.setPerson(m); };
// ---- 登壇している姿（カメラ）を切り抜いて空間に合成（天気予報のように）。録画にも同じカメラを使う
let person = null, camVideo = null, camBusy = null;
// 会場でのカメラの位置合わせ（camcal.js）。案内は画面の下に小さく出す
let cal = null;
function calMsg(t) {
  let b = document.getElementById("cal-msg");
  if (!b) { b = el("div", { id: "cal-msg" }); b.style.cssText = "position:fixed;left:50%;bottom:4vh;transform:translateX(-50%);z-index:50;padding:.6em 1.1em;border-radius:12px;background:rgba(6,18,26,.86);color:#eef7f5;font:700 clamp(14px,1.6vw,26px)/1.4 sans-serif;border:2px solid #7fe3c4;max-width:80vw;text-align:center"; document.body.append(b); }
  b.textContent = t; b.hidden = !t;
}
function startCal() {
  if (!camVideo || !person) { calMsg("登壇者の映像を入れてから、位置合わせをしてください"); setTimeout(() => calMsg(""), 5000); return; }
  if (!cal) cal = createCamCal({ video: camVideo, frame: personFrame, onMsg: calMsg, onDone: r => {
    bus.local({ type: "camcal-done", g: r.g, err: +r.errDeg.toFixed(1) });
    calMsg(r.errDeg < 4 ? "カメラの位置を合わせました" : `合わせましたが、ずれが大きめです（${r.errDeg.toFixed(1)}°）。もう一度やると良くなるかもしれません`); setTimeout(() => calMsg(""), 6000);
  } });
  cal.start();
}
const recorder = new Recorder();

async function ensurePerson() {
  if (person && camStream && camStream._id === feat.camId) return person;
  dropCamera();
  camStream = await navigator.mediaDevices.getUserMedia({ video: feat.camId ? { deviceId: { exact: feat.camId }, width: 1280, height: 720 } : { width: 1280, height: 720 }, audio: false });
  camStream._id = feat.camId;
  camVideo = el("video", { autoplay: "", muted: "", playsinline: "" });
  camVideo.muted = true; camVideo.srcObject = camStream; await camVideo.play().catch(() => {});
  window.__camVideo = camVideo;
  person = await makePerson(camVideo);
  if (!person) { dropCamera(); throw new Error("切り抜きが使えません"); }
  return person;
}
function dropCamera() {
  if (person) { person.stop(); person = null; }
  if (camStream) { camStream.getTracks().forEach(t => t.stop()); camStream = null; }
  stage && stage.setPerson(null);
}

async function setCam(on) {
  await camBusy;
  camBusy = (async () => {
    if (!on) {
      stage.setPerson(null); health.cam = null;
      if (!recorder.on) dropCamera();
      return;
    }
    try { const p = await ensurePerson(); stage.setPerson(p.mesh); health.cam = true; }
    catch (e) { console.warn(e); health.cam = false; feat.cam = false; stage.setPerson(null); }
  })();
  await camBusy;
  report();
}

// 録画（発表者画面の「録画」ボタン）
async function setRec(on) {
  if (on && !recorder.on) {
    try {
      const p = await ensurePerson();
      await recorder.start(p, camVideo, { frame: personFrame(), k });
      health.rec = "on";
    } catch (e) { console.warn(e); health.rec = "bad"; }
    clearInterval(setRec.t); setRec.t = setInterval(() => { health.recSec = Math.round(recorder.seconds); report(); }, 1000);
  } else if (!on && recorder.on) {
    clearInterval(setRec.t);
    const name = await recorder.stop();
    health.rec = name ? "saved" : null; health.recName = name; health.recSec = 0;
    if (!feat.cam) dropCamera();
  }
  report();
}

// Aura の手の位置（舞台の座標）で、スクリーンの文字もよけて光らせる。人差し指の先と手のひら
// 姿を合わせる点：Aura で測った頭と人差し指の先を、スクリーンの空間に出す（発表者画面の「合わせる点」で出し入れ）。
// 映像の頭・指先が点に重なるように「姿の位置」で合わせると、Aura で指した文字を合成の姿も指す
const guide = { on: false, g: new THREE.Group(), dots: [] };
guide.g.visible = false;
function guideDots(pose) {
  if (!stage || !stage.world) return;
  if (!guide.g.parent) stage.world.root.add(guide.g);
  if (!guide.dots.length) {
    const mk = (r, col) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), new THREE.MeshBasicMaterial({ color: col, depthTest: false, transparent: true, opacity: 0.9 })); m.renderOrder = 60; guide.g.add(m); return m; };
    guide.dots = [mk(0.06, "#ffc46b"), mk(0.025, "#7fe3c4"), mk(0.025, "#7fe3c4")];
  }
  const [head, l, r] = guide.dots;
  head.visible = Array.isArray(pose.p) && pose.p.length === 3; if (head.visible) head.position.fromArray(pose.p);
  [l, r].forEach((d, i) => { const a = (pose.hands || [])[i]; d.visible = Boolean(a && a.length >= 9); if (d.visible) d.position.set(a[6], a[7], a[8]); });
}
// Aura の点を、カメラの映像（合成した姿）と重なる場所へ写す行列。位置合わせ（g）と立ち位置（sx）が変わったら作り直す
const auraFix = { key: "", M: new THREE.Matrix4(), R: new THREE.Matrix3() };
function handsToStage(m) {
  if (!stage || !stage.world) return;
  if (guide.on) guideDots(m);
  { const key = JSON.stringify(m.g || null) + "|" + m.sx; if (key !== auraFix.key) { auraFix.key = key; auraFix.M = toComposite(m.g || null, Number.isFinite(m.sx) ? m.sx : undefined); auraFix.R.setFromMatrix4(auraFix.M); } }
  const F = auraFix.M;
  const pts = [];
  for (const a of m.hands || []) if (a && a.length >= 12) { pts.push(new THREE.Vector3(a[6], a[7], a[8]).applyMatrix4(F)); pts.push(new THREE.Vector3((a[0] + a[9]) / 2, (a[1] + a[10]) / 2, (a[2] + a[11]) / 2).applyMatrix4(F)); }
  stage.world.pushers = pts.map(p => ({ p, r: 0.28 }));
  // Aura で手を上げて指している向き：指した文字が光る
  // 12/17（12/15 振り返り会「指差しの位置が AURA と Mac の画面でずれる」）：新しい Aura は、当たった要素とその中の場所（ph）を送ってくる。
  // Mac ではレイを当て直さず（カメラ合わせの F も掛けず）、同じ物の同じ場所を光らせ、その点を投影のカメラから描く。古い Aura（ph なし）は前のまま
  if (Array.isArray(m.ph)) {
    stage.world.pointHits = m.ph.filter(a => Array.isArray(a) && a.length === 7 && a.every(Number.isFinite))
      .map(a => ({ ci: a[0], ii: a[1], u: a[2], v: a[3], p: new THREE.Vector3(a[4], a[5], a[6]) }));
    stage.world.pointers = [];
    // 光らせた要素を Aura へ返す（Aura の指した点が緑になる＝Mac にも届いて同じ文字が光っている）。前のコマで光らせたもの
    const lit = (stage.world.rayHits || []).filter(h => h.hit && h.ci != null).map(h => [h.ci, h.ii]);
    if (lit.length && performance.now() - (handsToStage.ack || 0) > 200) { handsToStage.ack = performance.now(); bus.local({ type: "ptack", h: lit }); }
  } else {
    stage.world.pointHits = null;
    stage.world.pointers = (m.rays || []).filter(r => Array.isArray(r) && r.length === 6 && r.every(Number.isFinite))
      .map(r => ({ o: new THREE.Vector3(r[0], r[1], r[2]).applyMatrix4(F), d: new THREE.Vector3(r[3], r[4], r[5]).applyMatrix3(auraFix.R).normalize() }));
  }
  recorder.hands(pts, m.rays, m.sw);
  // 払っている手元のキラキラ（Aura で払う操作を、客席にも見せる）
  if (Array.isArray(m.sw) && m.sw.length === 4 && m.sw.every(Number.isFinite) && stage.world && stage.world.sparkle) {
    const sp = new THREE.Vector3(m.sw[0], m.sw[1], m.sw[2]).applyMatrix4(F);
    // 15回/秒しか届かないので、毎フレーム分をまとめて出す
    for (let i = 0; i < 4; i++) stage.world.sparkle(sp, m.sw[3]);
  }
  clearTimeout(handsToStage.t); handsToStage.t = setTimeout(() => { if (stage.world) { stage.world.pushers = []; stage.world.pointers = []; stage.world.pointHits = null; } }, 500);
}

// ---- Aura ミラー（Auraの人が見ている空間を、頭の位置から映す）
function mirrorPose(m) {
  const cam = mirror.world.camera, p0 = cam.position.clone(), q0 = cam.quaternion.clone();
  // Aura と同じ置き方（カメラ合わせ・立ち位置）にそろえてから、頭の位置を読む（保存はしない）
  const gk = JSON.stringify(m.g || null) + "|" + m.sx;
  if (gk !== mirror.gk) { mirror.gk = gk; const w = mirror.world; w.camGeo = m.g || null; if (Number.isFinite(m.sx)) w.spotX = m.sx; w.fit(); }
  mirror.world.applyPose(m);   // 手・指す向きはそのまま、頭の位置は目標として受け取る
  const first = !mirror.tp;
  mirror.tp = cam.position.clone(); mirror.tq = cam.quaternion.clone();
  if (!first && mirror.tp.distanceTo(p0) < 1.5) { cam.position.copy(p0); cam.quaternion.copy(q0); }
}
// 12/2 本人「Aura で見えている画像を送るだけでいいはず」：Aura の画面を Mac に映しているウィンドウ（XREAL のミラーリングや scrcpy）を
// 画面の取り込みで受けて、そのまま全面に出す（縦横比はそのまま、余りは黒）。選んでいない間と、取り込みが終わったあとは、頭の位置からの再現に戻る
const cap = { stream: null };
function setMirrorStream(s) {
  const v = $("#mirror video"), pick = $("#mirror .pick"); if (!v) return false;
  if (cap.stream && cap.stream !== s) { try { cap.stream.getTracks().forEach(t => t.stop()); } catch { /* ほかの画面の持ち物 */ } }
  const tr = s && s.getVideoTracks ? s.getVideoTracks()[0] : null;
  if (!tr || tr.readyState === "ended") { cap.stream = null; v.srcObject = null; v.hidden = true; if (pick) pick.hidden = false; return false; }
  cap.stream = s; v.srcObject = s; v.hidden = false; if (pick) pick.hidden = true; cap.frameAt = performance.now(); cap.frozen = false;
  // 12/19 本番「AURAのミラーリングがフリーズして大変だった」：映像のコマが届いた時刻を覚えておき、止まったら気づけるようにする
  if (v.requestVideoFrameCallback && !v.__rvfc) { v.__rvfc = true; const tick = () => { cap.frameAt = performance.now(); v.requestVideoFrameCallback(tick); }; v.requestVideoFrameCallback(tick); }
  const p = v.play(); if (p && p.catch) p.catch(() => {});
  const end = () => { if (cap.stream === s) setMirrorStream(null); };
  tr.addEventListener("ended", end); s.addEventListener && s.addEventListener("inactive", end);
  return true;
}
window.__setMirrorStream = setMirrorStream;
window.__mirrorShared = () => Boolean(cap.stream);   // 発表者画面が「Aura の画面を取り込んでいるか」を見る
window.__mirrorFrozen = () => Boolean(cap.stream && cap.frozen);
// 12/19：取り込んだ映像が 4 秒コマ落ちしたら止まったとみなし、発表者画面の黄色い帯で知らせる（投影の映像は切り替えない。見誤りで本番の映像を消さないため）
setInterval(() => { const v = $("#mirror video"); if (!v || !cap.stream || !v.requestVideoFrameCallback) return;
  const fz = performance.now() - (cap.frameAt || 0) > 4000;
  if (fz !== Boolean(cap.frozen)) { cap.frozen = fz; console.warn("Aura Mirror の映像が" + (fz ? "止まった" : "戻った"), new Date().toISOString()); } }, 500);
// 12/19：発表者画面に 0.5 秒ごとに名乗り、発表者画面が Aura の映像を持っていて、こちらがまだ持っていなければ取りに行く（どちらを読み込み直しても渡る）
setInterval(() => { let o = null; try { o = window.opener; if (!o || o.closed) return; o.__projectorHello && o.__projectorHello(window);
  if (!cap.stream && o.__mirrorStreamLive) { const st = o.__mirrorStreamLive(); if (st) setMirrorStream(st); } } catch { /* 発表者画面が読み込み中 */ } }, 500);
async function pickMirrorHere() {
  try { setMirrorStream(await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 30 }, audio: false })); if (!feat.mirror) { feat.mirror = true; apply(); bus.local({ type: "feat-changed", feat }); } }
  catch { /* 選ばなかった */ }
}
async function startMirror() {
  if (mirror) return;
  const { AuraStage } = await import("./aurastage.js");
  // 12/2：ミラーは Aura で見えている空間と同じもの（Aura は前の版の背景）。ここでひとつながりの世界（空のドームつき）を作ると、Aura と違う VR のような絵になる
  const ow = globalThis.__ONEWORLD; globalThis.__ONEWORLD = false;
  let world; try { world = new AuraStage({ Sets, quality: "low" }); } finally { globalThis.__ONEWORLD = ow; }
  world.setScene(k, true);
  world.scene.background = new THREE.Color("#05090f");
  world.camera.position.set(0, 1.6, 0); world.camera.rotation.set(-0.3, Math.PI, 0, "YXZ");
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(embed ? 1 : 1.5, devicePixelRatio));
  $("#mirror").prepend(renderer.domElement);
  let last = 0;
  const loop = now => {
    requestAnimationFrame(loop);
    if (!feat.mirror) return;
    if (cap.stream) { let live = false; try { const t = cap.stream.getVideoTracks()[0]; live = Boolean(t && t.readyState === "live"); } catch { live = false; } if (!live) setMirrorStream(null); }
    if (cap.stream) { $("#mirror .wait").hidden = true; return; }   // 取り込んだ画面を出している間は、再現を描かない
    try {
      const w = innerWidth, h = innerHeight;
      if (renderer.domElement.width !== Math.round(w * renderer.getPixelRatio())) renderer.setSize(w, h);
      if (world.camera.aspect !== w / h) { world.camera.aspect = w / h; world.camera.updateProjectionMatrix(); }
      $("#mirror .wait").hidden = performance.now() - lastPose < 3000;
      // 頭の位置は1秒に15回しか届かないので、届いた位置へなめらかに寄せて動かす（カクつかないように）
      const dt = Math.min(0.1, last ? (now - last) / 1000 : 0); last = now;
      const cam = world.camera, f = 1 - Math.exp(-dt * 14);
      if (mirror.tp) { cam.position.lerp(mirror.tp, f); cam.quaternion.slerp(mirror.tq, f); }
      world.tick(now); world.renderMirror(renderer, now); renderer.render(world.scene, cam);
    } catch (e) { console.warn("ミラーの描画で問題", e); }
  };
  mirror = { world, renderer, tp: null, tq: null };
  requestAnimationFrame(loop);
}

function main() {
  document.body.classList.toggle("embed", embed);
  const onCover = on => document.body.classList.toggle("cover", on);   // 確認用の小さな投影も同じ見た目に
  // WebGL が使えない環境では文字だけの平らな表示に切り替える（3Dは出ない）
  try { stage = new ScreenView($("#stage"), { onCover, Sets, stand: true }); stage.onResize = placePerson; if (stage.world) stage.world.sparkSize = 0.2; }
  catch (e) { console.warn("3D表示が使えないので平らな表示にします", e); stage = new FlatView($("#stage"), { onCover }); }
  window.__stage = stage;
  { const pb = $("#mirror .pick"); if (pb) pb.addEventListener("click", pickMirrorHere); }
  stage.go(k, true);
  showPgno();
  buildQr();
  apply();

  // X投稿は手元サーバー（server.mjs）から。取れなければ欄ごと消す
  const feed = createFeed({
    endpoint: deck.feedEndpoint, mock: ART || params.has("mockx"),
    sample: deck.xSampleWhenDown !== false && !params.has("xreal"),
    onPosts: addPosts,
    onHealth: ok => { health.feed = ok; apply(); },
  });
  if (location.protocol !== "file:" || deck.xSampleWhenDown !== false) feed.start(ART ? 5000 : 8000); else { health.feed = false; apply(); }

  addEventListener("keydown", e => {
    const d = stepKeys(e);
    if (d) { e.preventDefault(); show(k + d); bus.go(k); return; }
    const key = e.key.toLowerCase();
    if (key === "f") toggleFs();
    else if (key === "n" && deck.pageNumbers) { store("xrk26-pgno" + NS, store("xrk26-pgno" + NS) === "0" ? "1" : "0"); showPgno(); }
    else if (key === "a") { feat.mirror = !feat.mirror; apply(); bus.local({ type: "feat-changed", feat }); }
    else if (key === "v") pickMirrorHere();
    else if (key === "x") { feat.feed = feat.feed === "off" ? "auto" : "off"; apply(); bus.local({ type: "feat-changed", feat }); }
    else if (key === "q") { feat.qr = !feat.qr; apply(); bus.local({ type: "feat-changed", feat }); }
  });

  // タッチでもページ送り（右半分タップ・左へスワイプで次、左半分タップ・右へスワイプで前）。マウスは今まで通り
  if (!embed) {
    let t0 = null;
    addEventListener("pointerdown", e => { t0 = e.pointerType === "touch" && e.isPrimary ? { x: e.clientX, y: e.clientY, t: e.timeStamp } : null; }, { passive: true });
    addEventListener("pointercancel", () => { t0 = null; });
    addEventListener("pointerup", e => {
      const s = t0; t0 = null;
      if (!s || e.pointerType !== "touch" || !e.isPrimary || e.target.closest("button, a, input")) return;
      const dx = e.clientX - s.x, dy = e.clientY - s.y;
      let d = 0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) d = dx < 0 ? 1 : -1;
      else if (Math.hypot(dx, dy) < 15 && e.timeStamp - s.t < 600) d = e.clientX < innerWidth / 2 ? -1 : 1;
      if (d) { show(k + d); bus.go(k); }
    });
  }

  // 全画面
  const fsBtn = $("#fs-ask");
  function toggleFs() { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); }
  // 12/1 本人：クリックで全画面にする案内は出さない。全画面は F キーだけ
  document.addEventListener("fullscreenchange", () => { fsBtn.hidden = true; report(); });
  // 発表者ビューのボタン（Enter）から全画面にしてもらう
  addEventListener("message", e => {
    if (e.origin !== location.origin || !e.data || e.data.type !== "xrk26-fs" || document.fullscreenElement) return;
    document.documentElement.requestFullscreen().catch(() => {});
  });
  bus.local({ type: "hello", role: "projector", embed });
  setInterval(report, 3000);
  // 映っている画面（登壇者の姿も入ったもの）を小さな画像にして、発表者画面と Aura に渡す
  // 投影の絵を小さくJPEGにして、発表者画面の確認用と Aura のミラーへ送る。
  // 12/1 Mac 実測：毎秒8回の JPEG 化が重い → Aura から手の位置が来ている間だけ毎秒4回、それ以外は発表者画面の確認用に毎秒2回
  if (!embed && stage.grab) {
    const grabLoop = () => {
      stage.grab(d => { bus.local({ type: "frame", d }); if (mirror) mirror.world.setMirrorFrame(d); });
      const auraOn = performance.now() - lastPose < 5000 || feat.mirror;
      setTimeout(grabLoop, auraOn ? 250 : 500);
    };
    grabLoop();
  }
  document.body.classList.add("ready");
}

main();

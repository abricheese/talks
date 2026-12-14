// aura-seat.html：客席から見るモード（11/30 本人「お客さんの位置から手でスライドを前後のページめくりして」）。
// 投影とまったく同じ空間（背景の世界・文字・写真）を、投影のカメラの位置＝客席から見る。
// 発表者とはつながらない（自分でページをめくる。Mac の表示や発表者のページは動かさない）。
//   空間に入った場所と顔の向きが、客席の席と舞台の方向になる（目の高さも投影のカメラに合わせる）
//   ページ送り：つまんだまま手を左右に払って離す（右へ＝次、左へ＝前）。つまむだけでは送らない
//   手を上げて文字を指す：指した文字が光る　握る：今の場所と向きで置き直す
import * as THREE from "three";
import { AuraStage } from "./aurastage.js";
import { Sets } from "./sets.js";
import { xrSupport } from "./xr.js";
import { makeXrBg, bgStart, bgSave, solidStart, solidButton } from "./xrbg.js";
import { solidUI } from "./world.js";
import { classifySwipe } from "./gesture.js";
import { loadRecording, Replay } from "./replay.js";
import { clampK, scenes, N, store, stepKeys, params, FONT, NS } from "./common.js";

const $ = s => document.querySelector(s);
const V = () => new THREE.Vector3();
const KEY = "xrk26-seat-k" + NS;     // 発表者のページ位置とは別に覚える

// ページ番号の小さな札（めくったときだけ出る）
function pageTag() {
  const c = document.createElement("canvas"); c.width = 520; c.height = 120;
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, opacity: 0 });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.12), mat); mesh.renderOrder = 45;
  const draw = text => {
    const ctx = c.getContext("2d"); ctx.clearRect(0, 0, c.width, c.height);
    ctx.beginPath(); ctx.roundRect(4, 4, c.width - 8, c.height - 8, 56); ctx.fillStyle = "rgba(6,14,20,.8)"; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = "rgba(127,227,196,.7)"; ctx.stroke();
    ctx.fillStyle = "#eef7f5"; ctx.font = `800 56px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(text, c.width / 2, c.height / 2 + 2); tex.needsUpdate = true;
  };
  return { mesh, draw };
}

// 背景の切り替えボタン（空間の中、左手前の低いところに最初から置いてある。指先で押す／つまんで指す）
function bgButton() {
  const c = document.createElement("canvas"); c.width = 520; c.height = 200;
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.05), mat); mesh.renderOrder = 46;
  const draw = (on, flash) => {
    const ctx = c.getContext("2d"); ctx.clearRect(0, 0, c.width, c.height);
    ctx.beginPath(); ctx.roundRect(6, 6, c.width - 12, c.height - 12, 60); ctx.fillStyle = flash ? "rgba(255,196,107,.95)" : on ? "rgba(127,227,196,.92)" : "rgba(6,14,20,.86)"; ctx.fill();
    ctx.lineWidth = 8; ctx.strokeStyle = on || flash ? "#fff" : "rgba(127,227,196,.8)"; ctx.stroke();
    ctx.fillStyle = on || flash ? "#06121a" : "#eef7f5"; ctx.font = `900 84px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(on ? "背景あり" : "背景なし", c.width / 2, c.height / 2 + 4); tex.needsUpdate = true;
  };
  return { mesh, draw, w: 0.13, h: 0.05 };
}

// 録画の再体験の操作盤（空間の中、手前の低いところに最初から置いてある）。左の四角：再生／一時停止、右の帯：押した位置へ飛ぶ
function replayPanel() {
  const W = 0.4, H = 0.07, BW = 0.075, c = document.createElement("canvas"); c.width = 1200; c.height = 210;
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(W, H), mat); mesh.renderOrder = 46;
  const mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
  const X0 = 260, X1 = 1170;   // 帯の左端と右端（px）
  let key = "";
  const draw = (paused, t, dur, flash) => {
    const k2 = [paused, Math.floor(t), Math.floor(dur), flash].join(); if (k2 === key) return; key = k2;
    const ctx = c.getContext("2d"); ctx.clearRect(0, 0, c.width, c.height);
    ctx.beginPath(); ctx.roundRect(6, 6, c.width - 12, c.height - 12, 60); ctx.fillStyle = "rgba(6,14,20,.9)"; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = "rgba(127,227,196,.8)"; ctx.stroke();
    ctx.beginPath(); ctx.roundRect(24, 24, 190, 162, 44); ctx.fillStyle = flash ? "#ffc46b" : paused ? "#7fe3c4" : "rgba(127,227,196,.25)"; ctx.fill();
    ctx.fillStyle = flash || paused ? "#06121a" : "#eef7f5";
    if (paused) { ctx.beginPath(); ctx.moveTo(92, 62); ctx.lineTo(92, 148); ctx.lineTo(162, 105); ctx.closePath(); ctx.fill(); }
    else { ctx.fillRect(84, 62, 26, 86); ctx.fillRect(130, 62, 26, 86); }
    const f = dur > 0 ? Math.max(0, Math.min(1, t / dur)) : 0;
    ctx.beginPath(); ctx.roundRect(X0, 118, X1 - X0, 30, 15); ctx.fillStyle = "rgba(238,247,245,.22)"; ctx.fill();
    ctx.beginPath(); ctx.roundRect(X0, 118, Math.max(30, (X1 - X0) * f), 30, 15); ctx.fillStyle = "#7fe3c4"; ctx.fill();
    ctx.beginPath(); ctx.arc(X0 + (X1 - X0) * f, 133, 26, 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill();
    ctx.fillStyle = "#eef7f5"; ctx.font = `800 58px ${FONT}`; ctx.textAlign = "left"; ctx.textBaseline = "middle";
    ctx.fillText(`${mmss(t)} / ${mmss(dur)}`, X0, 62);
    tex.needsUpdate = true;
  };
  /** 板の上の点（板の座標、m）が何にあたるか：{ toggle } か { frac } */
  const hit = (x, y) => {
    if (Math.abs(x) > W / 2 + 0.01 || Math.abs(y) > H / 2 + 0.01) return null;
    const px = (x / W + 0.5) * c.width;
    if (px < 230) return { toggle: true };
    return { frac: Math.max(0, Math.min(1, (px - X0) / (X1 - X0))) };
  };
  return { mesh, draw, hit, BW };
}

async function main() {
  let k = clampK(Number(params.get("p")) - 1 >= 0 ? Number(params.get("p")) - 1 : Number(store(KEY)) || 0);
  const SOLID = solidStart(); solidUI(SOLID); solidButton(document.querySelector("#uisel"), SOLID);   // 12/2 本人：半透明でない UI を選べるように
  const stage = new AuraStage({ Sets, quality: params.get("q") === "low" ? "low" : "high" }); window.__stage = stage;
  // 客席から見るので、背景の世界は投影と同じ置き方（発表者の Aura のように手前へ寄せない）。手元の板は使わない
  stage.squash(false);
  stage.desk.visible = false;
  const E = stage.geom.eye;                       // 投影のカメラ（客席）の位置、舞台の座標
  stage.space.position.set(-E.x, 0, -E.z);        // root の原点＝客席の床の点。root の -z が舞台の方向
  stage.space.updateMatrixWorld(true);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  renderer.xr.enabled = true;
  $("#view").append(renderer.domElement); window.__renderer = renderer;
  stage.useRenderer(renderer);

  const tag = pageTag(); stage.space.add(tag.mesh);
  let tagUntil = 0;
  const placeTag = () => { const g = stage.geom; tag.mesh.position.set(0, g.cy - g.halfH + 0.1, 2.6 + 0.05); };
  placeTag();

  function show(newK, instant = false) {
    k = clampK(newK);
    if (!REPLAY) store(KEY, String(k));
    stage.setScene(k, instant);
    $("#page").textContent = `${k + 1} / ${N}　${scenes[k].title}`;
    tag.draw(`${k + 1} / ${N}`); tagUntil = performance.now() + 2200;
  }
  const step = d => replay ? replayStep(d) : show(k + d);

  // ---- 録画の再体験（12/2 本人「観客目線の再体験。立体アーカイブとして」）：?replay=<記録の .json> で、登壇者の姿を舞台に立たせ、ページと手の動きを録画の時刻に合わせる
  const REPLAY = params.has("replay");
  let replay = null;
  const ex = { world: stage.world, setPerson: m => stage.world.setPerson(m), onFrame: null, go: (nk, jump) => show(nk, jump) };
  const rp = replayPanel(); rp.mesh.visible = false; stage.root.add(rp.mesh);
  rp.mesh.position.set(0.04, E.y - 0.34, -0.5); rp.mesh.rotation.set(-0.55, 0, 0);
  const mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
  function replayStep(d) {
    const t = replay.video.currentTime, ps = replay.log.pages;
    const target = d > 0 ? ps.find(p => p.t > t + 0.3) : [...ps].reverse().find(p => p.t < t - 1.5);
    replay.seek(target ? target.t : d > 0 ? replay.duration : 0);
  }
  const toggleReplay = () => { if (!replay) return; replay.video.paused ? replay.play().catch(() => {}) : replay.pause(); };
  async function startReplay(src) {
    const msg = $("#repmsg"); msg.textContent = "録画を読み込んでいます…";
    const rec = await loadRecording(src);
    if (replay) { replay.pause(); replay.video.removeAttribute("src"); replay.video.load(); ex.onFrame = null; }
    replay = new Replay(ex, rec); window.__replay = replay;
    replay.video.addEventListener("error", () => { msg.textContent = "動画を読めませんでした"; });
    await replay.ready;
    const v = replay.video, seek = $("#repseek");
    $("#repctl").hidden = false; $("#reppick").hidden = true;
    msg.textContent = "再生できます（空間に入ると頭から再生します）";
    const sync = () => {
      $("#repplay").textContent = v.paused ? "▶ 再生" : "❚❚ 一時停止";
      seek.max = String(replay.duration || 0);
      if (!seek.dragging) seek.value = String(v.currentTime);
      $("#reptime").textContent = `${mmss(v.currentTime)} / ${mmss(replay.duration || 0)}`;
    };
    ["play", "pause", "timeupdate", "loadedmetadata", "durationchange", "ended"].forEach(e => v.addEventListener(e, sync));
    sync();
  }
  if (REPLAY) {
    document.body.classList.add("replay");
    $("#rep").hidden = false;
    $("#repplay").addEventListener("click", toggleReplay);
    const seek = $("#repseek");
    seek.addEventListener("input", () => { seek.dragging = true; replay && replay.seek(+seek.value); });
    seek.addEventListener("change", () => { seek.dragging = false; });
    $("#repfile").addEventListener("change", e => startReplay({ files: e.target.files }).catch(err => { $("#repmsg").textContent = err.message || String(err); }));
    const url = params.get("replay");
    if (url) startReplay({ jsonUrl: url }).catch(err => { $("#reppick").hidden = false; $("#repmsg").textContent = err.message || String(err); });
    else { $("#reppick").hidden = false; $("#repmsg").textContent = "動画（.webm）と記録（.json）を一緒に選んでください"; }
  }
  /** 毎コマ：録画の時刻に合わせる。登壇者の板は、歩き回っても薄い板に見えないよう、見ている人の方へ向ける（縦の軸まわりだけ） */
  const _hp = V();
  function tickReplay(now, headWorld) {
    if (!replay) return;
    ex.onFrame && ex.onFrame(now);
    const m = replay.mesh;
    if (headWorld && m.parent) { _hp.copy(headWorld); m.parent.worldToLocal(_hp); m.rotation.y = Math.atan2(_hp.x - m.position.x, _hp.z - m.position.z); }
    else m.rotation.y = 0;
    rp.draw(replay.video.paused, replay.video.currentTime, replay.duration, performance.now() < rpFlash);
  }
  let rpFlash = 0;
  show(k, true); tagUntil = 0;

  // 画面上の確認用：客席の位置から見回す（ドラッグ）。矢印キーでページ送り
  const look = { yaw: 0, pitch: 0 };
  let drag = null;
  renderer.domElement.addEventListener("pointerdown", e => { drag = { x: e.clientX, y: e.clientY, yaw: look.yaw, pitch: look.pitch }; });
  addEventListener("pointerup", () => { drag = null; });
  addEventListener("pointermove", e => {
    if (!drag) return;
    look.yaw = drag.yaw + (e.clientX - drag.x) * 0.004;
    look.pitch = Math.max(-1.0, Math.min(1.0, drag.pitch + (e.clientY - drag.y) * 0.004));
  });
  addEventListener("keydown", e => { const d = stepKeys(e); if (d) { e.preventDefault(); step(d); } });
  $("#prev") && $("#prev").addEventListener("click", () => step(-1));
  $("#next") && $("#next").addEventListener("click", () => step(1));
  const cam = stage.camera;
  function resize() {
    renderer.setSize(innerWidth, innerHeight);
    cam.aspect = innerWidth / innerHeight;
    // 画面の確認では投影と同じ写り方に（縦長の画面では横がはみ出さないよう広げる）
    const g = stage.geom, need = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(g.fov) / 2) * Math.max(1, (16 / 9) / cam.aspect)) * 180 / Math.PI;
    cam.fov = Math.min(110, need); cam.updateProjectionMatrix();
  }
  addEventListener("resize", resize); resize();

  function tickTag(now) {
    const left = tagUntil - now;
    tag.mesh.material.opacity = left > 0 ? Math.min(1, left / 400) : 0;
    tag.mesh.visible = left > 0;
  }

  // 背景の世界を出す／消す（パススルーとVRの切り替え）
  const BGKEY = "xrk26-seat-bg";
  const bgb = bgButton(); bgb.mesh.visible = false; stage.root.add(bgb.mesh);
  bgb.mesh.position.set(-0.27, E.y - 0.3, -0.46); bgb.mesh.rotation.set(-0.55, 0.45, 0, "YXZ");
  let bgWant = true, bgFlash = 0;
  const drawBgBtn = () => { const b = $("#bgsel"); if (b) b.textContent = "背景：" + (bgWant ? "あり（VR）" : "なし（パススルー）"); bgb.draw(bgWant, false); };
  const xrbg = makeXrBg({ scene: stage.scene, color: () => stage.world.bgCol || null,
    apply: (on, ar) => { stage.hideWorld(!on); if (stage.world.sets) stage.world.sets.setFloor(on); if (!ar) stage.scene.background = new THREE.Color("#05090f"); } });
  window.__xrbg = xrbg;
  xrbg.onChange = on => { bgWant = on; bgSave(BGKEY, on); drawBgBtn(); };

  // 入る前のボタンは、WebXR の確認を待たずに使えるようにしておく
  bgWant = bgStart(BGKEY, true); drawBgBtn();
  $("#bgsel") && $("#bgsel").addEventListener("click", () => { bgWant = !bgWant; bgSave(BGKEY, bgWant); drawBgBtn(); });

  // 空間に入る
  const { mode, reason } = await xrSupport();
  const btn = $("#enter");
  if (!mode) { btn.disabled = true; $("#why").textContent = reason; }
  else btn.textContent = mode === "immersive-ar" ? "客席から見る（MR）" : "客席から見る（VR）";
  btn.addEventListener("click", async () => {
    try { await enter(mode); } catch (e) { $("#why").textContent = "空間に入れませんでした：" + (e && e.message || e); }
  });

  async function enter(mode) {
    const session = await navigator.xr.requestSession(mode, { optionalFeatures: ["hand-tracking", "local-floor"] });
    try { const w = document.querySelector("#why"); if (w && session.environmentBlendMode) w.textContent = "表示の合成：" + session.environmentBlendMode; } catch {}   // 録画で UI が薄い原因の切り分け用（additive なら光を足すだけの表示）
    try { renderer.xr.setReferenceSpaceType("local-floor"); await renderer.xr.setSession(session); }
    catch { renderer.xr.setReferenceSpaceType("local"); await renderer.xr.setSession(session); }
    xrbg.start(mode === "immersive-ar", bgWant); bgb.mesh.visible = true;
    rp.mesh.visible = REPLAY;
    if (replay && replay.video.currentTime < 0.5) replay.play().catch(() => {});   // 入るボタンを押した流れで、頭から再生（音も出す）
    const rInv = new THREE.Matrix4(); let rpNear = false;
    const actRp = h => { if (!h || !replay) return false; const t = performance.now(); if (t < rpFlash + 150) return true; rpFlash = t + 350; if (h.toggle) toggleReplay(); else replay.seek(h.frac * replay.duration); return true; };
    const rayOnRp = r => { if (!r || !REPLAY) return null; rInv.copy(rp.mesh.matrixWorld).invert(); const o = r.o.clone().applyMatrix4(rInv), d = r.dir.clone().transformDirection(rInv); if (Math.abs(d.z) < 1e-4) return null; const tt = -o.z / d.z; if (tt < 0 || tt > 3) return null; return rp.hit(o.x + d.x * tt, o.y + d.y * tt); };
    const lastRay = new Map(), bInv = new THREE.Matrix4(); let pokeNear = false;
    const pressBg = () => { const t = performance.now(); if (t < bgFlash + 500) return; if (xrbg.toggle(t)) { bgFlash = t; bgb.draw(xrbg.on, true); } };
    const rayOnBtn = r => { if (!r) return false; bInv.copy(bgb.mesh.matrixWorld).invert(); const o = r.o.clone().applyMatrix4(bInv), d = r.dir.clone().transformDirection(bInv); if (Math.abs(d.z) < 1e-4) return false; const tt = -o.z / d.z; if (tt < 0 || tt > 3) return false; return Math.abs(o.x + d.x * tt) < bgb.w / 2 + 0.01 && Math.abs(o.y + d.y * tt) < bgb.h / 2 + 0.01; };
    document.body.classList.add("in-xr");
    let place = true;
    // 12/2 本人「スライドがすごく高いところに出る。位置リセットしても直らない。向きが変になることも」：
    //  ・本体が位置合わせをやり直す（reset）と、空間の原点が動く。その知らせを受けたら、今の場所と顔の向きで置き直す
    //  ・知らせなしに原点が飛んだとき（1コマで頭が 0.4m 以上、または大きく回った＝人の動きではありえない）は、頭から見た舞台の場所と向きをそのまま保つ
    const onRefReset = () => { place = true; };
    try { const rs = renderer.xr.getReferenceSpace(); rs && rs.addEventListener && rs.addEventListener("reset", onRefReset); } catch {}
    const prevHead = new THREE.Matrix4(); let prevHeadAt = 0;
    const keepOnJump = (headM, t) => {
      if (prevHeadAt && t - prevHeadAt < 1000) {
        const a = new THREE.Vector3().setFromMatrixPosition(prevHead), b = new THREE.Vector3().setFromMatrixPosition(headM);
        const qa = new THREE.Quaternion().setFromRotationMatrix(prevHead), qb = new THREE.Quaternion().setFromRotationMatrix(headM);
        if (a.distanceTo(b) > 0.4 || qa.angleTo(qb) > 0.7) {
          const R = headM.clone().multiply(prevHead.clone().invert());
          stage.root.updateMatrix(); const M = R.multiply(stage.root.matrix), p = new THREE.Vector3(), q = new THREE.Quaternion(), sc = new THREE.Vector3();
          M.decompose(p, q, sc); const e = new THREE.Euler().setFromQuaternion(q, "YXZ");
          stage.root.position.copy(p); stage.root.rotation.set(0, e.y, 0); stage.root.updateMatrixWorld(true);
        }
      }
      prevHead.copy(headM); prevHeadAt = t;
    };
    const swipes = new Map();
    const m = new THREE.Matrix4(), head = V(), headQ = new THREE.Quaternion(), s = V(), inv = new THREE.Matrix4();
    const dummy = new THREE.Object3D();
    const ray = (src, frame) => {
      let pose = null; try { pose = frame && frame.getPose(src.targetRaySpace, renderer.xr.getReferenceSpace()); } catch {}
      if (!pose) return null;
      return { o: V().copy(pose.transform.position), dir: V().set(0, 0, -1).applyQuaternion(new THREE.Quaternion().copy(pose.transform.orientation)) };
    };
    const handPos = (src, frame) => {
      const ref = renderer.xr.getReferenceSpace();
      if (src.hand && frame) {
        try {
          const a = frame.getJointPose(src.hand.get("thumb-tip"), ref), b = frame.getJointPose(src.hand.get("index-finger-tip"), ref);
          if (a && b) return V().copy(a.transform.position).add(b.transform.position).multiplyScalar(0.5);
        } catch {}
      }
      const sp = src.gripSpace || src.targetRaySpace;
      let pose = null; try { pose = frame && sp && frame.getPose(sp, ref); } catch {}
      return pose ? V().copy(pose.transform.position) : null;
    };
    const rightOf = () => { const r = V().set(1, 0, 0).applyQuaternion(headQ); r.y = 0; return r.lengthSq() > 1e-6 ? r.normalize() : V().set(1, 0, 0); };
    const facing = pos => { dummy.position.copy(pos); dummy.lookAt(head); return dummy.quaternion.clone(); };

    session.addEventListener("selectstart", e => { if (rayOnBtn(lastRay.get(e.inputSource))) { pressBg(); return; } if (actRp(rayOnRp(lastRay.get(e.inputSource)))) return; swipes.set(e.inputSource, []); });
    session.addEventListener("selectend", e => {
      const samples = swipes.get(e.inputSource); swipes.delete(e.inputSource);
      stage.showSwipe(null);
      if (!samples) return;
      const r = rightOf(), res = classifySwipe(samples, [r.x, 0, r.z]);
      if (res.dir) {
        step(res.dir);
        const last = samples[samples.length - 1];
        if (last) stage.world.sparkle(V().fromArray(last.p).applyMatrix4(inv), 1, 1);
      }
    });
    session.addEventListener("squeeze", () => { place = true; });
    session.addEventListener("end", () => {
      xrbg.stop(); bgb.mesh.visible = false; rp.mesh.visible = false; replay && replay.pause(); stage.hideWorld(false);
      document.body.classList.remove("in-xr"); stage.scene.background = null;
      if (stage.world.sets) stage.world.sets.setFloor(false);
      stage.root.position.set(0, 0, 0); stage.root.rotation.set(0, 0, 0); stage.root.updateMatrixWorld(true);
      stage.setPointers([]); stage.showSwipe(null); swipes.clear();
      renderer.setAnimationLoop(previewLoop);
    });

    renderer.setAnimationLoop((now, frame) => {
      const viewer = frame && frame.getViewerPose(renderer.xr.getReferenceSpace());
      if (viewer) {
        m.fromArray(viewer.transform.matrix);
        if (!place) keepOnJump(m, performance.now()); else { prevHead.copy(m); prevHeadAt = performance.now(); }
        m.decompose(head, headQ, s);
        if (place) {
          // 立っている（座っている）場所が客席、顔の向きが舞台。目の高さは投影のカメラと同じにする
          const fwd = V().set(0, 0, -1).applyQuaternion(headQ);
          stage.root.position.set(head.x, head.y - E.y, head.z);
          stage.root.rotation.set(0, Math.atan2(-fwd.x, -fwd.z), 0);
          stage.root.updateMatrixWorld(true);
          place = false;
        }
        inv.copy(stage.space.matrixWorld).invert();
        const t = performance.now(), rays = [];
        let poke = false, rpHit = null;
        for (const src of session.inputSources) {
          lastRay.set(src, ray(src, frame));
          if (src.hand && frame) { try { const jp = frame.getJointPose(src.hand.get("index-finger-tip"), renderer.xr.getReferenceSpace()); if (jp) { bInv.copy(bgb.mesh.matrixWorld).invert(); const q = V().copy(jp.transform.position).applyMatrix4(bInv); if (Math.abs(q.x) < bgb.w / 2 + 0.01 && Math.abs(q.y) < bgb.h / 2 + 0.01 && Math.abs(q.z) < 0.02) poke = true; if (REPLAY) { rInv.copy(rp.mesh.matrixWorld).invert(); const q2 = V().copy(jp.transform.position).applyMatrix4(rInv); if (Math.abs(q2.z) < 0.02) rpHit = rpHit || rp.hit(q2.x, q2.y); } } } catch {} }
          const sw = swipes.get(src);
          if (sw) {
            const p = handPos(src, frame);
            if (p) {
              sw.push({ t, p: p.toArray() });
              while (sw.length > 2 && t - sw[0].t > 1000) sw.shift();
              const rr = rightOf(), res = classifySwipe(sw, [rr.x, 0, rr.z]);
              const at = p.clone().add(V().set(0, 0.07, 0));
              stage.showSwipe(at, facing(at), res.progress, Math.sign(res.dx) || 1, Boolean(res.dir));
              stage.world.sparkle(p.clone().applyMatrix4(inv), res.progress || 0);
            }
            continue;
          }
          // 手を上げて前を指している時だけ、指した文字を光らせる
          const r = ray(src, frame);
          if (r && src.hand && r.dir.y > -0.05) rays.push({ o: r.o.clone().applyMatrix4(inv), d: r.dir.clone().transformDirection(inv) });
        }
        if (!swipes.size) stage.showSwipe(null);
        stage.setPointers(rays);
        if (poke && !pokeNear) pressBg(); pokeNear = poke;
        if (rpHit && !rpNear) actRp(rpHit); rpNear = Boolean(rpHit);
        tickReplay(now, head);
        if (bgFlash && t > bgFlash + 900) { bgFlash = 0; bgb.draw(xrbg.on, false); }
        xrbg.tick(t, head);
      }
      tickTag(performance.now());
      stage.world.tick(now);
      renderer.render(stage.scene, stage.camera);
    });
  }

  function previewLoop(now) {
    const g = stage.geom;
    stage.space.updateMatrixWorld(true);
    cam.position.copy(E).applyMatrix4(stage.space.matrixWorld);
    cam.lookAt(V().set(0, g.lookY, 0).applyMatrix4(stage.space.matrixWorld));
    cam.rotateY(-look.yaw); cam.rotateX(-look.pitch);
    tickReplay(now, null);
    tickTag(performance.now());
    stage.world.tick(now);
    renderer.render(stage.scene, cam);
  }
  renderer.setAnimationLoop(previewLoop);
  document.body.classList.add("ready");
}

main();

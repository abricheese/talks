// aura.html：Aura（Android XR の Chrome）で使う発表者ビュー（v5）。開くとすぐ発表者用。
// 空間に入るボタンだけは必要（WebXRはボタンを押したときしか始められない）。
// 入った瞬間に立っている場所と向いている方向（客席）が舞台の原点と正面になる。
//   ページ送り：つまんだまま手を左右に15cmほど払って離す（右へ払う＝次、左へ＝前）。つまむだけでは送らない
//   左の手のひらを顔に向けると、手首にボタンが出る（右手の人差し指で押す）：
//     移動（板を動かすモードのオン／オフ）・計る／止める（残り時間）・戻す（板を最初の位置へ。移動中だけ）
//   移動モード中だけ、手元の板（スクリーン・台本・X投稿）を指してつまむと動かせる
//   手を上げて文字を指す：指した文字が光る（スクリーンにも出る）
//   握る（グリップ）：今いる場所を舞台の原点にし直す
import * as THREE from "three";
import { AuraStage } from "./aurastage.js";
import { Sets } from "./sets.js";
import { xrSupport } from "./xr.js";
import { makeXrBg, bgStart, bgSave, solidStart, solidButton } from "./xrbg.js";
import { makeFrontHole } from "./fronthole.js";
import { solidUI } from "./world.js";
import { classifySwipe, palmToward } from "./gesture.js";
import { createBus, presenterKey, clampK, scenes, N, store, stepKeys, ART, timerFromWire, params, NS } from "./common.js";

const JOINTS = ["wrist", "thumb-tip", "index-finger-tip", "middle-finger-tip", "ring-finger-tip", "pinky-finger-tip"];
const $ = s => document.querySelector(s);
const V = () => new THREE.Vector3();

async function main() {
  const key = await presenterKey();
  if(!key){document.body.textContent="発表者用リンクから開いてください。";return;}
  let k = clampK(Number(store("xrk26-k" + NS)) || 0);
  // 12/2 本人：登壇者の Aura では 3D スキャン（3DGS）を読み込まない・描かない（重くて台本の板が乱れる）。?gs で出す。客席用（aura-seat.html）は今までどおり出す
  if (!params.has("gs")) globalThis.__NOSPLAT = true;
  const SOLID = solidStart(); solidUI(SOLID); solidButton(document.querySelector("#uisel"), SOLID);   // 12/2 本人：半透明でない UI を選べるように
  const stage = new AuraStage({ Sets, quality: params.get("q") === "low" ? "low" : "high" }); window.__stage = stage;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  renderer.xr.enabled = true;
  $("#view").append(renderer.domElement); window.__renderer = renderer;
  stage.useRenderer(renderer);

  // 画面上の確認用：ドラッグで見回す（はじめは客席の方向、少し上の文字の帯を見る）
  const look = { yaw: Math.PI, pitch: 0.12 };
  let drag = null;
  renderer.domElement.addEventListener("pointerdown", e => { drag = { x: e.clientX, y: e.clientY, yaw: look.yaw, pitch: look.pitch }; });
  addEventListener("pointerup", () => { drag = null; });
  addEventListener("pointermove", e => {
    if (!drag) return;
    look.yaw = drag.yaw + (e.clientX - drag.x) * 0.004;
    look.pitch = Math.max(-1.2, Math.min(0.9, drag.pitch + (e.clientY - drag.y) * 0.004));
  });
  const readLook = () => { if (location.hash.startsWith("#look=")) { const [y, p] = location.hash.slice(6).split(","); look.yaw = +y || 0; look.pitch = +p || 0; } };
  readLook(); addEventListener("hashchange", readLook);
  function resize() {
    renderer.setSize(innerWidth, innerHeight);
    stage.camera.aspect = innerWidth / innerHeight; stage.camera.updateProjectionMatrix();
  }
  addEventListener("resize", resize); resize();

  function show(newK, send, instant = false) {
    k = clampK(newK);
    store("xrk26-k" + NS, String(k));
    stage.setScene(k, instant);
    $("#page").textContent = `${k + 1} / ${N}　${scenes[k].title}`;
    if (send) bus.go(k);
  }
  const step = d => show(k + d, true);

  const bus = createBus({
    role: "aura", key,
    onGo: nk => show(nk, false),
    onMessage(m) {
      if (m.type === "feed") stage.addPosts(m.posts || []);
      else if (m.type === "timer") stage.setTimer(timerFromWire(m.w || m.timer));
      else if (m.type === "state") { stage.setTimer(timerFromWire(m.w || m.timer)); if (m.feat) stage.setFeat(m.feat); show(m.k, false); }
      else if (m.type === "feat") stage.setFeat(m.feat);
      else if (m.type === "frame") stage.setMirrorFrame(m.d);
      else if (m.type === "spot") stage.setSpot(m.x);
      else if (m.type === "camgeo") stage.setCamGeo(m.g || null);
      else if (m.type === "reload" && m.v && m.v !== String(window.__V || "")) { const u = new URL(location.href); u.searchParams.set("_v", m.v); location.replace(u.href); }   // 発表者画面の「本番前の確認」から
    },
    onStatus(s) {
      $("#link").textContent = ART ? "同期：この確認用ページでは使えません（Macと別のページのため）"
        : s.aura === "connected" && s.lan === "ok" ? "Mac：ネットと有線でつながっています" : s.lan === "ok" ? "Mac：有線でつながっています" : s.aura === "connected" ? "Mac：つながっています" : s.ntfy === "ok" ? "Mac：待っています（ページ位置は届きます）" : "Mac：未接続";
      $("#link").dataset.ok = s.aura === "connected" || s.lan === "ok" ? "1" : "";
    },
  });
  bus.status.ntfy === "off" && ($("#link").textContent = ART ? "同期：この確認用ページでは使えません（Macと別のページのため）" : key ? "Mac：未接続" : "発表者キーが入っていません");
  show(k, false, true);

  // 時間の操作。押したらすぐ手元の表示を変え、Mac には「止めた／動かした」をそのまま送る
  // （行き違いで2回届いても同じ結果になるように。Mac の答えが届けばそれに合わせ直す）
  const timerCmd = act => {
    const t = stage.timer, now = Date.now();
    if (act === "reset") stage.setTimer({ elapsed: 0, startedAt: null });
    else if (t.startedAt) stage.setTimer({ elapsed: (t.elapsed || 0) + now - t.startedAt, startedAt: null });
    else stage.setTimer({ ...t, startedAt: now });
    bus.wide({ type: "timer-cmd", act: act === "reset" ? "reset" : stage.timer.startedAt ? "start" : "stop" });
  };
  const toggleTimer = () => timerCmd("toggle");
  // 発表者画面と同じ切り替え（ミラー・登壇者の映像・X・QR）
  const featCmd = name => {
    const f = stage.feat, on = name === "feed" ? f.feed === "off" : !f[name];
    stage.setFeat({ [name]: name === "feed" ? (on ? "auto" : "off") : on });
    bus.wide({ type: "feat-cmd", name, on });
  };
  addEventListener("keydown", e => {
    const d = stepKeys(e); if (d) { e.preventDefault(); step(d); }
    if (e.key === "r") stage.resetDesk();
    if (e.key === "m") stage.setMoveMode(!stage.moveMode);
    if (e.key === "t") toggleTimer();
  });
  $("#reset") && $("#reset").addEventListener("click", () => stage.resetDesk());
  $("#timer-btn") && $("#timer-btn").addEventListener("click", toggleTimer);

  // 背景の世界を出す／消す（空間の中では左手首の「背景」ボタン、入る前はこのページのボタン）
  const BGKEY = "xrk26-aura-bg";
  const xrbg = makeXrBg({ scene: stage.scene, color: () => stage.world.bgCol || null,
    apply: (on, ar) => { stage.hideWorld(!on); if (!ar) stage.scene.background = new THREE.Color("#05090f"); } });
  window.__xrbg = xrbg;
  const hole = makeFrontHole({ root: stage.root, key: "xrk26-aura-hole" + NS, onChange: on => { stage.holeOn = on; stage.holeSetup = hole.setup; stage.holePts = hole.count; } });
  window.__hole = hole;
  xrbg.onChange = on => { stage.bgOn = on; bgSave(BGKEY, on); drawBgBtn(); };
  let bgWant = null;   // 入る前に選んだ状態（null：まだ決めていない＝MR はなし、VR はあり）
  const drawBgBtn = () => { const b = $("#bgsel"); if (b) b.textContent = "背景：" + (bgWant ? "あり（VR）" : "なし（パススルー）"); };

  // 入る前のボタンは、WebXR の確認を待たずに使えるようにしておく。まだ選んでいないときは、MR ならなし・VR ならあり（確認がすむまでは「なし」と出す）
  let bgChosen = bgStart(BGKEY, null) != null;
  bgWant = Boolean(bgStart(BGKEY, false)); stage.bgOn = bgWant; drawBgBtn();
  $("#bgsel") && $("#bgsel").addEventListener("click", () => { bgChosen = true; bgWant = !bgWant; stage.bgOn = bgWant; bgSave(BGKEY, bgWant); drawBgBtn(); });

  // 空間に入る
  const { mode, reason } = await xrSupport();
  if (!bgChosen) { bgWant = mode !== "immersive-ar"; stage.bgOn = bgWant; drawBgBtn(); }
  const btn = $("#enter");
  if (!mode) { btn.disabled = true; $("#why").textContent = reason; }
  else btn.textContent = mode === "immersive-ar" ? "空間で開く（MR）" : "空間で開く（VR）";
  btn.addEventListener("click", async () => {
    try { await enter(mode); } catch (e) { $("#why").textContent = "空間に入れませんでした：" + (e && e.message || e); }
  });

  const ray = new THREE.Raycaster();
  async function enter(mode) {
    const session = await navigator.xr.requestSession(mode, { optionalFeatures: ["hand-tracking", "local-floor"] });
    try { const w = document.querySelector("#why"); if (w && session.environmentBlendMode) w.textContent = "表示の合成：" + session.environmentBlendMode; } catch {}   // 録画で UI が薄い原因の切り分け用（additive なら光を足すだけの表示）
    let floor = true;
    try { renderer.xr.setReferenceSpaceType("local-floor"); await renderer.xr.setSession(session); }
    catch { floor = false; renderer.xr.setReferenceSpaceType("local"); await renderer.xr.setSession(session); }
    xrbg.onChange = on => { bgWant = on; stage.bgOn = on; bgSave(BGKEY, on); drawBgBtn(); };
    hole.ar = mode === "immersive-ar"; stage.holeOn = hole.on && hole.ar;
    xrbg.start(mode === "immersive-ar", bgWant);   // MR で背景なし：世界は描かず現実が見える。背景あり：世界を描き、空の色で現実を覆う
    document.body.classList.add("in-xr");
    let recenter = true, lastSend = 0;
    // 12/2 本人「スライドがすごく高いところに出る。位置リセットしても直らない。向きが変になることも」：
    //  ・本体が位置合わせをやり直す（reset）と、空間の原点が動く。その知らせを受けたら、今の場所と顔の向きで置き直す
    //  ・知らせなしに原点が飛んだとき（1コマで頭が 0.4m 以上、または大きく回った＝人の動きではありえない）は、頭から見た舞台の場所と向きをそのまま保つ
    const onRefReset = () => { recenter = true; };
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
    // 床の高さ：本体の言う床（local-floor）は、ずれていたり、床ではなく頭の高さが 0 になっていたりすることがある（そのとき舞台ごと 1m 以上高く出る）。
    // 置き直すときの頭の高さが立っている人としてありえる範囲（1.15〜2.0m）のときだけ本体の床を信じ、そうでなければ目の高さを 1.6m として頭から決める。?eye=1.62 で、いつも頭から決める
    const EYE = Number(params.get("eye")) > 0.8 ? Number(params.get("eye")) : 0;
    // 12/10 本人「横の文字や板がすごく高く出ることがある。確実に手で直せるように」：手首の「高さ」で、今の頭の高さから舞台の高さを決め直す（向きと場所は変えない）。
    // 一度押したら、そのあとの置き直しも頭から決める（本体の床は信じない）。「↑」「↓」は 5cm ずつ。直したぶん（yAdj）は置き直しても残る
    let headBased = false, yAdj = 0;
    const rootY = () => (!headBased && !EYE && floor && head.y > 1.15 && head.y < 2.0 ? 0 : head.y - (EYE || 1.6)) + yAdj;
    const fixHeight = () => { headBased = true; yAdj = 0; stage.root.position.y = rootY(); stage.root.updateMatrixWorld(true); };
    const nudgeY = d => { yAdj = Math.max(-1.5, Math.min(1.5, yAdj + d)); stage.root.position.y += d; stage.root.updateMatrixWorld(true); };
    const grabs = new Map();       // inputSource → { panel, dist, offset }
    const swipes = new Map();      // inputSource → [{ t, p:[x,y,z] }]（つまんでいる間の手の位置）
    let palmSince = 0, menuOn = false;
    const m = new THREE.Matrix4(), inv = new THREE.Matrix4(), head = V(), headQ = new THREE.Quaternion(), s = V();
    const dummy = new THREE.Object3D();
    const dbg = window.__aura = {};       // 確かめる用（手の判定の今の値）

    const rayOf = (src, frame) => {
      let pose = null; try { pose = frame && frame.getPose(src.targetRaySpace, renderer.xr.getReferenceSpace()); } catch {}
      if (!pose) return null;
      const o = V().copy(pose.transform.position);
      const dir = V().set(0, 0, -1).applyQuaternion(new THREE.Quaternion().copy(pose.transform.orientation));
      return { o, dir };
    };
    const joint = (src, frame, name) => {
      if (!src.hand || !frame) return null;
      const j = src.hand.get(name); if (!j) return null;
      try { return frame.getJointPose(j, renderer.xr.getReferenceSpace()) || null; } catch { return null; }
    };
    // つまんでいる手の位置：親指と人差し指の先の真ん中（なければ握りの位置、さらになければ向きの元）
    const handPos = (src, frame) => {
      const a = joint(src, frame, "thumb-tip"), b = joint(src, frame, "index-finger-tip");
      if (a && b) return V().copy(a.transform.position).add(b.transform.position).multiplyScalar(0.5);
      const sp = src.gripSpace || src.targetRaySpace;
      let pose = null; try { pose = frame && sp && frame.getPose(sp, renderer.xr.getReferenceSpace()); } catch {}
      return pose ? V().copy(pose.transform.position) : null;
    };
    // 登壇者の右（頭の向きから、水平に）
    const rightOf = () => { const r = V().set(1, 0, 0).applyQuaternion(headQ); r.y = 0; return r.lengthSq() > 1e-6 ? r.normalize() : V().set(1, 0, 0); };
    const facing = pos => { dummy.position.copy(pos); dummy.lookAt(head); return dummy.quaternion.clone(); };

    session.addEventListener("selectstart", e => {
      const src = e.inputSource;
      // 透過する窓の設定中：つまんだ場所（右手でも左手でも）を窓の角にする。ページは送らない
      if (hole.setup) { const p = handPos(src, e.frame); if (p) hole.addPoint(p, head); return; }
      // 移動モード中に板を指していれば、その板をつかむ
      if (stage.moveMode) {
        const r = rayOf(src, e.frame);
        if (r) {
          ray.set(r.o, r.dir);
          const hit = ray.intersectObjects(stage.pickables, false)[0];
          if (hit) {
            const panel = hit.object.userData.panel;
            const local = stage.desk.worldToLocal(hit.point.clone());
            grabs.set(src, { panel, dist: hit.distance, offset: panel.mesh.position.clone().sub(local) });
            return;
          }
        }
      }
      // それ以外は払う動きを見はじめる
      swipes.set(src, []);          // 位置は毎フレームの描画のときに集める
    });
    session.addEventListener("selectend", e => {
      const src = e.inputSource;
      const g = grabs.get(src);
      if (g) { g.panel.save(); grabs.delete(src); return; }
      const samples = swipes.get(src); swipes.delete(src);
      stage.showSwipe(null);
      if (!samples) return;
      const r = rightOf();
      const res = classifySwipe(samples, [r.x, 0, r.z]);
      if (res.dir) {
        step(res.dir);
        // 送った瞬間に手元で弾ける。Mac のスクリーンにも
        const last = samples[samples.length - 1];
        if (last) {
          const sp = V().fromArray(last.p).applyMatrix4(inv.clone());
          stage.world.sparkle(sp, 1, 1);
          bus.remote({ type: "spark", p: sp.toArray().map(n => +n.toFixed(3)) });
        }
      }
    });
    session.addEventListener("squeeze", () => { recenter = true; });
    session.addEventListener("end", () => {
      xrbg.stop(); document.body.classList.remove("in-xr"); stage.scene.background = null; stage.hideWorld(false);
      stage.root.position.set(0, 0, 0); stage.root.rotation.set(0, 0, 0); stage.root.updateMatrixWorld(true);
      stage.faceDesk(); stage.setHands([]); stage.setPointers([]); stage.showWrist(false); stage.showSwipe(null);
      renderer.setAnimationLoop(previewLoop);
    });

    let swOut = null;   // 払っている手の位置と進み具合（Mac へ送る）
    renderer.setAnimationLoop((now, frame) => {
      const ref = renderer.xr.getReferenceSpace();
      const viewer = frame && frame.getViewerPose(ref);
      if (viewer) {
        m.fromArray(viewer.transform.matrix);
        if (!recenter) keepOnJump(m, performance.now()); else { prevHead.copy(m); prevHeadAt = performance.now(); }
        m.decompose(head, headQ, s);
        if (recenter) {
          // 立っている場所が原点、顔の向き（客席）が +z
          const fwd = V().set(0, 0, -1).applyQuaternion(headQ);
          const yaw = Math.atan2(-fwd.x, -fwd.z);
          stage.root.position.set(head.x, rootY(), head.z);
          stage.root.rotation.set(0, yaw + Math.PI, 0);
          stage.root.updateMatrixWorld(true);
          stage.faceDesk();
          recenter = false;
        }
        inv.copy(stage.space.matrixWorld).invert();   // 投影と同じ舞台の座標（Mac に送る・指した文字を光らせる）
        const t = performance.now();
        const pushers = [], rays = [], hands = [];
        swOut = null;
        let hover = null, right = null;

        for (const src of session.inputSources) {
          const r = rayOf(src, frame);
          // 板をつかんで動かしている
          const g = grabs.get(src);
          if (g && r) {
            const at = r.o.clone().add(r.dir.clone().multiplyScalar(g.dist));
            g.panel.mesh.position.copy(stage.desk.worldToLocal(at)).add(g.offset);
            g.panel.face(head);   // つかんでいる間は、いまの顔の位置へ向ける（離したらその向きで止まる）
          }
          // 払っている
          const sw = swipes.get(src);
          if (sw) {
            const p = handPos(src, frame);
            if (p) {
              sw.push({ t, p: p.toArray() });
              while (sw.length > 2 && t - sw[0].t > 1000) sw.shift();   // 直近1秒の動きで見る（つまんで待ってから払ってもよい）
              const rr = rightOf(), res = classifySwipe(sw, [rr.x, 0, rr.z]);
              const at = p.clone().add(V().set(0, 0.07, 0));
              stage.showSwipe(at, facing(at), res.progress, Math.sign(res.dx) || 1, Boolean(res.dir));
              // 手元のキラキラ（ここでも、Mac のスクリーンでも）
              const sp = p.clone().applyMatrix4(inv);
              stage.world.sparkle(sp, res.progress || 0);
              swOut = [...sp.toArray().map(n => +n.toFixed(3)), +(res.progress || 0).toFixed(2)];
            }
          }
          // 移動モード中：指している板を光らせる
          if (stage.moveMode && r && !g && !hover) {
            ray.set(r.o, r.dir);
            const hit = ray.intersectObjects(stage.pickables, false)[0];
            if (hit) hover = hit.object.userData.panel;
          }
          // 指さし：手を上げて前（文字の帯のほう）を指している時だけ
          if (r && src.hand && !g && !swipes.has(src) && r.dir.y > -0.05) {
            const o = r.o.clone().applyMatrix4(inv), d = r.dir.clone().transformDirection(inv);
            rays.push({ o, d });
          }
          if (!src.hand) continue;
          const tip = joint(src, frame, "index-finger-tip");
          if (tip) pushers.push(V().copy(tip.transform.position));
          if (src.handedness === "right" && tip) right = V().copy(tip.transform.position);
          // 左の手のひらを顔に向けると手首のボタン
          if (src.handedness === "left") {
            const w = joint(src, frame, "wrist");
            if (w) {
              const wq = w.transform.orientation, wp = w.transform.position;
              const f = palmToward([wq.x, wq.y, wq.z, wq.w], [wp.x, wp.y, wp.z], head.toArray());
              dbg.palm = f;
              if (f > 0.55 && !swipes.has(src) && !grabs.has(src)) { if (!palmSince) palmSince = t; }
              else if (f < 0.35) palmSince = 0;
              const want = palmSince && t - palmSince > 250;
              if (want) {
                const wpos = V().copy(wp);
                const toHead = head.clone().sub(wpos).normalize();
                const at = wpos.add(toHead.multiplyScalar(0.07)).add(V().set(0, 0.075, 0));   // 手首より少し手のひら側（腕と重ならないように）
                stage.showWrist(true, at, facing(at)); menuOn = true;
              } else if (menuOn) { stage.showWrist(false); menuOn = false; }
            }
          }
        }
        if (!session.inputSources.length || ![...session.inputSources].some(x => x.handedness === "left" && x.hand)) {
          if (menuOn) { stage.showWrist(false); menuOn = false; }
          palmSince = 0;
        }
        if (menuOn && right) {
          const hit = stage.pressAt(right, t);
          if (hit === "move") stage.setMoveMode(!stage.moveMode);
          else if (hit === "timer") toggleTimer();
          else if (hit === "bg") xrbg.toggle(performance.now());
          else if (hit === "hfix") fixHeight();
          else if (hit === "up") nudgeY(0.05);
          else if (hit === "down") nudgeY(-0.05);
          else if (hit === "hole") hole.toggle(xrbg, performance.now());
          else if (hit === "hole-set") hole.setupToggle(xrbg, performance.now());
          else if (hit === "hole-w") hole.widen(1);
          else if (hit === "hole-n") hole.widen(-1);
          else if (hit === "timer-reset") timerCmd("reset");
          else if (hit === "reset") stage.resetDesk();
          else if (hit === "cal") bus.wide({ type: "camcal-cmd" });
          else if (hit === "mirror" || hit === "cam" || hit === "feed" || hit === "qr") featCmd(hit);
        }
        if (!swipes.size) stage.showSwipe(null);
        dbg.menuOn = menuOn; dbg.swiping = swipes.size; dbg.grabbing = grabs.size; dbg.rays = rays.length; dbg.right = right && right.toArray();
        stage.setHover(hover);
        stage.setHands(grabs.size ? [] : pushers);
        stage.setPointers(rays);

        // Mac に頭・手・指す向きを舞台の座標で 15回/秒 送る（スクリーンの光らせとミラー表示に使う）
        if (now - lastSend > 66) {
          lastSend = now;
          const hp = V(), hq = new THREE.Quaternion();
          new THREE.Matrix4().multiplyMatrices(inv, m).decompose(hp, hq, s);
          for (const src of session.inputSources) {
            if (!src.hand) continue;
            const pts = [];
            for (const name of JOINTS) {
              const jp = joint(src, frame, name);
              if (!jp) { pts.length = 0; break; }
              const v = V().copy(jp.transform.position).applyMatrix4(inv);
              pts.push(+v.x.toFixed(3), +v.y.toFixed(3), +v.z.toFixed(3));
            }
            if (pts.length) hands[src.handedness === "left" ? 0 : 1] = pts;
          }
          const r6 = rays.map(({ o, d }) => [...o.toArray(), ...d.toArray()].map(n => +n.toFixed(3)));
          bus.remote({ type: "pose", p: hp.toArray().map(n => +n.toFixed(3)), q: hq.toArray().map(n => +n.toFixed(4)), hands, rays: r6, sw: swOut, g: stage.camGeo || null, sx: stage.spotX, v: window.__V || undefined });   // g・sx：Mac で会場の位置合わせをするのに使う
        }
      }
      stage.tick(now); xrbg.tick(performance.now(), head);
      xrbg.hide(true); renderer.xr.enabled = false; stage.renderMirror(renderer, now); renderer.xr.enabled = true; xrbg.hide(false);
      renderer.render(stage.scene, stage.camera);
      if (hole.active(xrbg)) { try { hole.render(renderer, stage, xrbg); } catch (e) { hole.fail(e); } }
    });
  }

  function previewLoop(now) {
    stage.camera.position.set(0, 1.6, 0);
    stage.camera.rotation.set(look.pitch, look.yaw, 0, "YXZ");
    stage.tick(now);
    stage.renderMirror(renderer, now);
    renderer.render(stage.scene, stage.camera);
  }
  renderer.setAnimationLoop(previewLoop);
  document.body.classList.add("ready");
}

main();

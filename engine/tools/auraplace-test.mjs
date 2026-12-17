// node tools/auraplace-test.mjs：Aura の舞台の置き場所（src/auraplace.js）を、本体の原点の動き・追跡の飛び・床の測り方・アンカーをまねて確かめる
// auraplace.js のまね検証：本当の世界 W・本体の原点 O（W の中の姿勢）・頭 H（W）・舞台（参照空間の座標）を置き、
// 原点の移動や飛びのあとも、舞台が W の中で同じ場所に残るかを確かめる
import * as THREE from "three";
const { AuraPlacer, poseMatrix } = await import("../src/auraplace.js");
const M = (x, y, z, yawDeg = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yawDeg * Math.PI / 180), new THREE.Vector3(1, 1, 1));
globalThis.XRRigidTransform = class { constructor(p, o) { this.position = p; this.orientation = o; this.matrix = new THREE.Matrix4().compose(new THREE.Vector3(p.x, p.y, p.z), new THREE.Quaternion(o.x, o.y, o.z, o.w), new THREE.Vector3(1, 1, 1)).toArray(); } };
const poseOf = m => { const p = new THREE.Vector3(), q = new THREE.Quaternion(); m.decompose(p, q, new THREE.Vector3()); return { transform: { matrix: m.toArray(), position: p } }; };
let fails = 0; const ok = (c, msg) => { console.log((c ? "OK  " : "NG  ") + msg); if (!c) fails++; };
const near = (a, b, e = 1e-3) => Math.abs(a - b) < e;
const stageInW = (O, pl) => O.clone().multiply(poseMatrix(pl.pose));
const same = (A, B, e = 1e-3) => A.elements.every((v, i) => Math.abs(v - B.elements[i]) < e);
const frame0 = () => ({ trackedAnchors: new Set(), getHitTestResults: () => [], detectedPlanes: new Set(), getPose: () => null });
function run(pl, O, H, t, frame = frame0()) { return pl.frame(frame, {}, O.clone().invert().multiply(H), t); }

// 1. 本体の床が正しい（頭 1.62m）：高さ 0、向きは顔の向き
{ const pl = new AuraPlacer({ now: () => 0 }); pl.localFloor = true; const O = M(0, 0, 0), H = M(0.3, 1.62, 0.1, 20); run(pl, O, H, 0);
  ok(pl.src === "floor" && near(pl.pose.floorY, 0) && near(pl.pose.x, 0.3), "本体の床を信じる（頭 1.62m）"); }
// 2. 本体の床なし（local：入ったときの頭が原点）。座って入る→立つ：2秒後に上げ直す
{ const pl = new AuraPlacer({ now: () => 0 }); const O = M(0, 1.2, 0); let H = M(0, 1.2, 0); run(pl, O, H, 0);
  ok(near(pl.pose.floorY, -1.62) && pl.src === "head", "座って入った：目の高さ 1.62m と仮定（いったん低い）");
  H = M(0, 1.62, 0); for (let t = 100; t <= 2300; t += 100) run(pl, O, H, t);
  ok(near(stageInW(O, pl).elements[13], 0, 0.01), "立って 2 秒：舞台の床が現実の床（W の高さ 0）に上がった");
  H = M(0, 1.3, 0); for (let t = 2400; t <= 6000; t += 100) run(pl, O, H, t);
  ok(near(stageInW(O, pl).elements[13], 0, 0.01), "かがんでも下がらない"); }
// 3. 本体が原点を動かした（reset、transform あり）：舞台は現実の同じ場所
{ const pl = new AuraPlacer({ now: () => 0 }); pl.localFloor = true; let O = M(0, 0, 0); const H = M(0.2, 1.6, -0.3, 10);
  run(pl, O, H, 0); const before = stageInW(O, pl);
  const T = M(0.8, 0.1, -0.5, 35); pl.onReset({ transform: { matrix: T.toArray() } }); O = O.clone().multiply(T);
  run(pl, O, H, 16);
  ok(same(before, stageInW(O, pl)), "reset（transform あり）：舞台は現実の同じ場所・同じ高さ・同じ向き"); }
// 4. 知らせのない飛び：場所だけ（追跡が戻った）→ 動かさない。向きが一気に回った（原点の回し直し）→ 頭から見た舞台を保つ
{ const pl = new AuraPlacer({ now: () => 0 }); pl.localFloor = true; const O = M(0, 0, 0); run(pl, O, M(0, 1.6, 0), 0); const before = stageInW(O, pl);
  run(pl, O, M(0.6, 1.6, 0.2), 16);
  ok(same(before, stageInW(O, pl)), "場所だけの飛び 0.6m：舞台は動かない（前はここで頭について動いた）");
  let O2 = O.clone().multiply(M(0, 0, 0, 60)); const H = M(0.6, 1.6, 0.2); run(pl, O, H, 32); run(pl, O2, H, 48);
  ok(same(before, stageInW(O2, pl)), "知らせなしで原点が 60° 回った：舞台は現実の同じ場所"); }
// 5. 床を測る：hit-test が本当の床（本体の床より 6cm 低い）を返す。机（頭から 0.9m 下）は床にしない
{ const pl = new AuraPlacer({ now: () => 0 }); pl.localFloor = true; const O = M(0, 0, 0); const H = M(0, 1.62, 0);
  pl.hitSources = [1, 2];
  const hit = y => ({ getPose: () => poseOf(M(0, y, 0)) });
  const fr = { ...frame0(), getHitTestResults: s => s === 1 ? [hit(-0.06)] : [hit(0.72)] };
  for (let t = 0; t < 300; t += 16) run(pl, O, H, t, fr);
  ok(pl.src === "hit" && near(pl.pose.floorY, -0.06), "測った床に合わせた（机は使わない）");
  for (let t = 9000; t < 9100; t += 16) run(pl, O, H, t, { ...frame0(), getHitTestResults: s => [hit(0.3)] });
  ok(near(pl.pose.floorY, -0.06), "測る時間（8秒）が過ぎたら、もう動かさない"); }
// 6. ここを正面：押して 2 秒後の頭の場所と向き。高さはそのまま
{ let now = 0; const pl = new AuraPlacer({ now: () => now }); pl.localFloor = true; const O = M(0, 0, 0); run(pl, O, M(0, 1.6, 0), 0);
  now = 1000; pl.requestFront(); run(pl, O, M(1, 1.5, 1, -40), 1500); ok(near(pl.pose.x, 0), "押した直後（手首を見ている）は動かない");
  run(pl, O, M(1, 1.5, 1, -40), 3100); ok(near(pl.pose.x, 1) && near(pl.pose.floorY, 0), "2 秒後：その場所と向き、高さは床のまま"); }
// 7. アンカー：落ち着いたら置き、本体の原点が動いてもアンカーについていく（transform は使わない）
{ const pl = new AuraPlacer({ now: () => 0 }); pl.localFloor = true; let O = M(0, 0, 0); const H = M(0.4, 1.6, 0.2, 15);
  let anchorW = null; const anchor = { anchorSpace: "A", delete() {} };
  const fr = () => ({ ...frame0(), trackedAnchors: new Set(anchorW ? [anchor] : []), createAnchor: (tr, ref) => { anchorW = O.clone().multiply(new THREE.Matrix4().fromArray(tr.matrix)); return Promise.resolve(anchor); }, getPose: sp => sp === "A" && anchorW ? poseOf(O.clone().invert().multiply(anchorW)) : null });
  run(pl, O, H, 0, fr()); const before = stageInW(O, pl);
  run(pl, O, H, 9000, fr()); await new Promise(r => setTimeout(r, 0));
  ok(pl.anchor === anchor, "アンカーを置いた");
  run(pl, O, H, 9016, fr());
  const T = M(-0.5, 0.2, 0.3, -25); pl.onReset({ transform: { matrix: T.toArray() } }); O = O.clone().multiply(T);
  run(pl, O, H, 9032, fr());
  ok(same(before, stageInW(O, pl)), "アンカーで固定：原点が動いても現実の同じ場所"); }
// 8. 前回の場所（persistent anchor）：次に入ったとき、頭がどこにあってもそこへ
{ const store = (k, v) => v === undefined ? "uuid-1" : null; const S = M(2, 0, -1, 90);
  const anchor = { anchorSpace: "R", delete() {} };
  const session = { restorePersistentAnchor: id => Promise.resolve(id === "uuid-1" ? anchor : null) };
  const pl = new AuraPlacer({ now: () => 0, store }); pl.localFloor = true; await pl.start(session, { localFloor: true });
  const O = M(0, 0, 0), H = M(0, 1.6, 0, -30);
  const fr = { ...frame0(), trackedAnchors: new Set([anchor]), getPose: sp => sp === "R" ? poseOf(O.clone().invert().multiply(S)) : null };
  run(pl, O, H, 0, fr); run(pl, O, H, 16, fr);
  ok(pl.src === "anchor" && same(stageInW(O, pl), S), "前回の場所に出た"); }
console.log(fails ? `NG ${fails}` : "ALL OK");

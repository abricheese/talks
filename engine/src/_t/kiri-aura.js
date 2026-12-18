// 確認用：Aura の initPlaces と同じ置き方で霧島だけを実寸で出す（目の高さ 1.6m から見回す）。カメラの道が地形に当たらないかも数える
import * as THREE from "three";
import { buildKiri, kiriLights } from "../owkiri.js";
const R = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); document.body.style.margin = 0; document.body.appendChild(R.domElement);
const q = new URLSearchParams(location.search), scene = new THREE.Scene(); scene.background = new THREE.Color(q.get("bg") || "#0b0d10");
const root = new THREE.Group(); root.matrixAutoUpdate = false; const states = {}, groups = [], idles = [];
const w = { FX: {}, idles, place: (x, y, z, yaw = 0, o = {}) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = yaw * Math.PI / 180; root.add(g); groups.push(g); return g; }, makePortal: m => ({ mesh: m }), item: (id, o) => o };
buildKiri(w, (id, pos, yaw, mood, o) => { const k = (o && o.sig) || 1; states[id] = new THREE.Matrix4().makeRotationY(yaw * Math.PI / 180).scale(new THREE.Vector3(k, k, k)).setPosition(pos.x, pos.y, pos.z).invert(); });
root.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
kiriLights(root); root.matrix.copy(states[1]); root.matrixWorldNeedsUpdate = true; scene.add(root);
const cam = new THREE.PerspectiveCamera(+q.get("fov") || 70, 16 / 9, 0.03, 260);
const size = () => { R.setSize(innerWidth, innerHeight); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); }; size(); addEventListener("resize", size);
let tri = 0;
window.__view = (yaw, pitch = 0, x = -1.75, y = 1.6, z = 1.6, fov) => { if (fov) { cam.fov = fov; cam.updateProjectionMatrix(); } cam.position.set(x, y, z); cam.rotation.set(pitch * Math.PI / 180, -yaw * Math.PI / 180 + Math.PI, 0, "YXZ"); idles.forEach(f => f(3, null)); R.render(scene, cam); tri = R.info.render.triangles; return { tri, calls: R.info.render.calls }; };   // yaw 0＝客席のほう（+z）、90＝登壇者の右（-x）…
window.__top = (h = 150, half = 110) => { const oc = new THREE.OrthographicCamera(-half * 16 / 9, half * 16 / 9, half, -half, 1, 500); oc.position.set(0, h, 0); oc.up.set(0, 0, -1); oc.lookAt(0, 0, 0); R.render(scene, oc); };
// カメラの道（oneworld.js の stateOf・mix・sigAt と同じ式）
const EYE = new THREE.Vector3(0, 1.72, 6), TAN = Math.tan(19 * Math.PI / 180), hx = z => -0.77 * (16 / 9) * TAN * (EYE.z - z), RAD = Math.PI / 180, O = new THREE.Vector3(36, 0, -52);
const ST = { 0: { p: [36, 0, -52], yaw: 0, pitch: 14, sig: 2.3 }, 1: { p: [36, 0, -52], yaw: 0 }, 26: { p: [45, 0, -60], yaw: 0 }, 2: { p: [-4, 0, -30], yaw: -90 } };
const S = id => { const a = ST[id]; return { p: new THREE.Vector3(...a.p), yaw: a.yaw * RAD, pitch: (a.pitch || 0) * RAD, sig: a.sig || 1, o: new THREE.Vector3(hx(-4), 0, 0) }; };
const lerp = (a, b, u) => a + (b - a) * u;
window.__path = (F, T, n = 100) => {
  const SA = S(F), SB = S(T), sigAt = e => Math.exp(lerp(Math.log(SA.sig), Math.log(SB.sig), e)), N = 48, tab = new Float32Array(N + 1); let acc = 0, s0 = sigAt(0);
  for (let i = 1; i <= N; i++) { const s1 = sigAt(i / N); acc += (s0 + s1) / 2; tab[i] = acc; s0 = s1; } for (let i = 1; i <= N; i++) tab[i] /= acc;
  const rc = new THREE.Raycaster(), out = [], m = new THREE.Matrix4(), m2 = new THREE.Matrix4(); let minUp = 1e9, minSide = 1e9; scene.updateMatrixWorld(true);
  for (let k = 0; k <= n; k++) {
    const e = k / n, x = e * N, i = Math.min(N - 1, Math.floor(x)), f = lerp(tab[i], tab[i + 1], x - i);
    let dy = SB.yaw - SA.yaw; const p = SA.p.clone().lerp(SB.p, f), yaw = SA.yaw + dy * e, pitch = lerp(SA.pitch, SB.pitch, e), sig = sigAt(e), o = SA.o.clone().lerp(SB.o, e);
    m.makeTranslation(o.x, o.y, o.z).multiply(m2.makeRotationX(pitch)).multiply(m2.makeRotationY(-yaw)).multiply(m2.makeScale(1 / sig, 1 / sig, 1 / sig)).multiply(m2.makeTranslation(-p.x, -p.y, -p.z));
    const c = EYE.clone().applyMatrix4(m.invert()).sub(O);
    rc.set(new THREE.Vector3(c.x, 120, c.z), new THREE.Vector3(0, -1, 0)); rc.far = 400; const hs = rc.intersectObject(root, true).filter(h => !(h.object.userData.sky) && h.point.y < c.y + 0.4), top = hs.length ? hs[0].point.y : -99; minUp = Math.min(minUp, c.y - top);
    let side = 9; for (let a = 0; a < 16; a++) { rc.set(c, new THREE.Vector3(Math.cos(a * Math.PI / 8), 0, Math.sin(a * Math.PI / 8))); rc.far = 6; const h = rc.intersectObject(root, true)[0]; if (h) side = Math.min(side, h.distance); } minSide = Math.min(minSide, side);
    // 道の真上に、目より高い物がかぶさっていないか（山の中・木の中を通っていないか）
    rc.set(new THREE.Vector3(c.x, 120, c.z), new THREE.Vector3(0, -1, 0)); rc.far = 400; const over = rc.intersectObject(root, true).filter(h => !h.object.userData.sky && h.point.y >= c.y + 0.4 && h.point.y < 40).length;
    out.push([+e.toFixed(2), +c.x.toFixed(1), +c.y.toFixed(2), +c.z.toFixed(1), +top.toFixed(2), +side.toFixed(2), over]);
  }
  return { minUp: +minUp.toFixed(2), minSide: +minSide.toFixed(2), over: out.filter(r => r[6]).length, bad: out.filter(r => r[2] - r[4] < 0.8 || r[5] < 1 || r[6]).slice(0, 12), ends: [out[0], out[n >> 1], out[n]] };
};
window.__ready = true; window.__view(0);

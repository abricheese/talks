// 本体の遷移をそのまま動かし（pitch・cam・portal 込み）、カメラの通り道が物を突き抜けないか、向きが急に変わらないかを調べる
import * as THREE from "/home/user/nm/node_modules/three/build/three.module.js";
const log = console.log; console.log = () => {}; await import("/home/user/furi/test3.mjs"); console.log = log;
const w = globalThis.__W, V3 = THREE.Vector3, E = new V3(0, 1.72, 6), RAD = Math.PI / 180;
const only = process.argv[2];
const vis = o => { for (let p = o; p; p = p.parent) if (p.visible === false) return false; return true; };
const ray = new THREE.Raycaster();
const desc = m => { const bb = new THREE.Box3().setFromObject(m), sz = bb.getSize(new V3()); const mat = Array.isArray(m.material) ? m.material[0] : m.material; return `${m.name || ""} ${m.geometry.type} ${mat.color ? "#" + mat.color.getHexString() : ""}${mat.transparent ? " 透明" + (mat.opacity ?? 1).toFixed(2) : ""}${mat.side === THREE.BackSide ? " Back" : ""} 大きさ(${sz.x.toFixed(2)},${sz.y.toFixed(2)},${sz.z.toFixed(2)})`; };
const P = w.pages; let total = 0;
for (const view of [{ n: "16:9", a: 16 / 9 }, { n: "5:4", a: 1274 / 1024 }]) { w.setView({ aspect: view.a });
  for (let k = 1; k < P.length; k++) { if (only && only !== P[k - 1] + ">" + P[k]) continue;
    w.go(k - 1, { instant: true }); w._go(k);
    const N = 300, hits = new Map(); let prev = null, prevDir = null, turn = 0, maxStep = 0;
    for (let i = 0; i <= N; i++) { const u = i / N; w.frame(u); w.idles && w.idles.forEach(f => f(u * 3, w)); w.W.updateMatrixWorld(true);
      const M = w.W.matrixWorld.clone(), inv = M.clone().invert();
      const camL = E.clone().applyMatrix4(inv), fw = new V3(0, 0, -1).transformDirection(inv); const yaw = Math.atan2(fw.x, -fw.z);
      if (prevDir != null) { let d = yaw - prevDir; d = ((d + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; turn += Math.abs(d); maxStep = Math.max(maxStep, Math.abs(d) / (1 / N)); }
      prevDir = yaw;
      if (prev) { const a = prev.clone().applyMatrix4(M), d = E.clone().sub(a), L = d.length(); if (L > 1e-7) { ray.set(a, d.normalize()); ray.near = 0; ray.far = L;
        for (const h of ray.intersectObject(w.W, true)) { const o = h.object; if (!o.isMesh || !vis(o)) continue; const mat = Array.isArray(o.material) ? o.material[0] : o.material; if (!mat || mat.visible === false || mat.opacity < 0.05) continue; if (!hits.has(o)) hits.set(o, u + (h.instanceId != null ? " inst" + h.instanceId + " 点" + h.point.clone().applyMatrix4(inv).toArray().map(v => v.toFixed(1)).join(",") : "")); } } }
      prev = camL; }
    w.tr = null;
    log(`${view.n} p${k}>p${k + 1} (${P[k - 1]}>${P[k]}) 通り抜け ${hits.size} 向きの変化 ${(turn / RAD).toFixed(0)}° 最大の回る速さ ${(maxStep / RAD).toFixed(0)}°/遷移`);
    for (const [o, u] of hits) log(`   u=${typeof u === "number" ? u.toFixed(2) : u} ${desc(o)}`); total += hits.size; } }
log("合計", total);

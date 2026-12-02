// 12/1 本人「カメラの位置は会場で変わる。うまいこと合わせられないかな」：
// Aura の空間を、本物のカメラから見た向きと距離に合わせる式（Aura と Mac の両方で同じ式を使う）。
// 頭の点 H を中心に、投影の仮のカメラ（EYE）の方向と距離を、本物のカメラの方向と距離へ写す（相似変換）
import * as THREE from "three";
import { SPOT, EYE_Y, EYE_Z } from "./stand.js";

/** g: { d: 前へ, h: 高さ, l: 左へ }（m、立ち位置から）。戻り値は Aura の空間に掛ける行列と大きさ */
export function fitMatrix(g, spotX, full = false) {
  const H = new THREE.Vector3(spotX, 1.6, SPOT.z);
  const cv = new THREE.Vector3(0, EYE_Y, EYE_Z).sub(H);
  let s = 1; const q = new THREE.Quaternion();
  if (g) {
    const cr = new THREE.Vector3(g.l || 0, (Number.isFinite(g.h) ? g.h : 1.15) - 1.6, g.d);
    s = cr.length() / cv.length();
    // 12/2：回すのは縦の軸のまわり（ヨー）だけ。上下の向きまで合わせると、Aura の空間ごと傾いてスライドが後ろへ倒れる
    // full：カメラに映る向きをそのまま合わせる式（上下の向きも）。Mac の側で、手の位置をカメラの映像の上に重ねるときと、位置合わせの計算に使う
    if (full) q.setFromUnitVectors(cv.clone().normalize(), cr.clone().normalize());
    else q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(cr.x, cr.z) - Math.atan2(cv.x, cv.z));
  }
  const M = new THREE.Matrix4().makeTranslation(0, 1.6, 0)
    .multiply(new THREE.Matrix4().makeRotationFromQuaternion(q))
    .multiply(new THREE.Matrix4().makeScale(s, s, s))
    .multiply(new THREE.Matrix4().makeTranslation(-H.x, -H.y, -H.z));
  return { M, s };
}

/** Aura が送ってくる点（Aura の空間の座標）を、投影のカメラから見て本物のカメラの映像と重なる場所へ写す行列。
 *  Aura の空間は立てたまま（ヨーだけ）なので、そのぶんの上下のずれをここで直す。g が無ければ何もしない */
export function toComposite(g, spotX) {
  if (!g) return new THREE.Matrix4();
  return fitMatrix(g, spotX, true).M.invert().multiply(fitMatrix(g, spotX).M);
}

/** 会場での位置合わせ：Aura の指先（L：空間に掛ける前の座標）と、Mac のカメラに映った同じ指先（B：合成の板の上の点）の組から、
 *  本物のカメラの場所 g を求める。投影のカメラ EYE から B を通る線の上に、合わせたあとの指先が来るように */
export function solveCamGeo(samples, spotX, start = { d: 1.8, h: 1.15, l: 0 }) {
  const E = new THREE.Vector3(0, EYE_Y, EYE_Z), inv = new THREE.Matrix4(), p = new THREE.Vector3(), o = new THREE.Vector3();
  const obs = samples.map(s => new THREE.Vector3(...s.B).sub(E).normalize());
  const cost = ([d, h, l]) => {
    if (!(d > 0.4 && d < 12 && h > 0 && h < 3.5 && Math.abs(l) < 6)) return 1e9;
    inv.copy(fitMatrix({ d, h, l }, spotX, true).M).invert();
    let e = 0;
    samples.forEach((s, i) => { p.fromArray(s.L).applyMatrix4(inv).sub(E).normalize(); e += o.crossVectors(p, obs[i]).lengthSq(); });
    return e / samples.length;
  };
  // 粗く探してから、細かく（ネルダー・ミード）
  let best = [start.d, start.h, start.l || 0], bc = cost(best);
  for (let d = 0.6; d <= 10; d *= 1.15) for (let h = 0.2; h <= 3; h += 0.15) for (let l = -3; l <= 3; l += 0.3) {
    const c = cost([d, h, l]); if (c < bc) { bc = c; best = [d, h, l]; }
  }
  let S = [best, [best[0] * 1.1, best[1], best[2]], [best[0], best[1] + 0.1, best[2]], [best[0], best[1], best[2] + 0.15]].map(x => ({ x, c: cost(x) }));
  for (let it = 0; it < 300; it++) {
    S.sort((a, b) => a.c - b.c);
    const c0 = [0, 1, 2].map(k => (S[0].x[k] + S[1].x[k] + S[2].x[k]) / 3), w = S[3];
    const at = t => { const x = c0.map((v, k) => v + t * (w.x[k] - v)); return { x, c: cost(x) }; };
    const r = at(-1);
    if (r.c < S[0].c) { const e = at(-2); S[3] = e.c < r.c ? e : r; }
    else if (r.c < S[2].c) S[3] = r;
    else { const k = at(0.5); if (k.c < w.c) S[3] = k; else S = S.map((v, i) => i ? (x => ({ x, c: cost(x) }))(v.x.map((a, j) => S[0].x[j] + 0.5 * (a - S[0].x[j]))) : v); }
  }
  S.sort((a, b) => a.c - b.c);
  const [d, h, l] = S[0].x;
  return { g: { d: +d.toFixed(2), h: +h.toFixed(2), l: +l.toFixed(2) }, errDeg: Math.asin(Math.min(1, Math.sqrt(S[0].c))) * 180 / Math.PI };
}

// Aura の手の操作の判定（three.js に頼らない計算だけ。node でも確かめられる）
//
// ページ送り：つまんだまま手を左右に払って離す。普通の身振りやつまんだだけでは送らない。
//   - 左右に 13cm 以上動かす（登壇者から見た左右。頭の向きで決める）
//   - 上下・前後の動きより、はっきり横に大きい
//   - つまんでから 1.2 秒以内に離す。動きにある程度の速さがある
//   右へ払う＝次へ、左へ払う＝前へ
export const SWIPE = { minDx: 0.13, ratioY: 1.6, ratioZ: 1.2, maxMs: 1200, minSpeed: 0.3 };

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/**
 * samples: [{ t(ms), p:[x,y,z] }]（つまんでいる間の手の位置、上が +y）
 * right: 登壇者の右向き（水平の単位ベクトル [x,0,z]）
 * 戻り値 { dir: 1 次へ / -1 前へ / 0 送らない, dx, progress(0..1) }
 */
export function classifySwipe(samples, right, opt = SWIPE) {
  if (!samples || samples.length < 2) return { dir: 0, dx: 0, progress: 0 };
  const a = samples[0], b = samples[samples.length - 1];
  const d = sub(b.p, a.p);
  const dx = dot(d, right);
  const fwd = [-right[2], 0, right[0]];          // 右向きに直角な水平の向き
  const dy = Math.abs(d[1]), dz = Math.abs(dot(d, fwd));
  const progress = Math.min(1, Math.abs(dx) / opt.minDx);
  const ms = b.t - a.t;
  // いちばん速かった 120ms の横の速さ
  let speed = 0;
  for (let i = 0, j = 0; i < samples.length; i++) {
    while (samples[i].t - samples[j].t > 120) j++;
    const dt = (samples[i].t - samples[j].t) / 1000;
    if (dt > 0.04) speed = Math.max(speed, Math.abs(dot(sub(samples[i].p, samples[j].p), right)) / dt);
  }
  const ok = Math.abs(dx) >= opt.minDx && Math.abs(dx) >= opt.ratioY * dy && Math.abs(dx) >= opt.ratioZ * dz && ms <= opt.maxMs && speed >= opt.minSpeed;
  return { dir: ok ? Math.sign(dx) : 0, dx, progress, ms, speed };
}

/**
 * 手のひらが顔のほうを向いているか（-1..1）。WebXR の手の関節は -Y が手のひらから外向き。
 * q: 手首の向き [x,y,z,w]、wrist: 手首の位置、head: 頭の位置
 */
export function palmToward(q, wrist, head) {
  const [x, y, z, w] = q;
  // (0,-1,0) を q で回す
  const nx = -(2 * (x * y - w * z)), ny = -(1 - 2 * (x * x + z * z)), nz = -(2 * (y * z + w * x));
  const v = sub(head, wrist), len = Math.hypot(...v) || 1;
  return (nx * v[0] + ny * v[1] + nz * v[2]) / len;
}

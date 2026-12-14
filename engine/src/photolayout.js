// 写真の並べ方とトリミング（縦横比に合わせて見せる範囲を変える）
// 写真： { ar: 横/縦, keep: [x0, y0, x1, y1]（0〜1、左上が原点）}
// keep は「どの画面でも絶対に切らない範囲」。切り出しは必ず keep を丸ごと含む。
// 置き場所の形が keep を入れられない形のときは、切らずに置き場所のほうを細く（低く）する。
// 古い書き方の focus も keep として読む。
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const keepOf = p => p.keep || p.focus || [0, 0, 1, 1];

/** keep を必ず入れたまま取れる横縦比の幅 [lo, hi]（極端な形は 0.55〜3 に寄せるが、keep を切る側には広げない） */
export function aspectRange(p) {
  const f = keepOf(p), fw = f[2] - f[0], fh = f[3] - f[1];
  const lo0 = fw * p.ar, hi0 = p.ar / fh;           // 高さいっぱい・幅いっぱいのとき
  const lo = Math.min(hi0, Math.max(lo0, 0.55)), hi = Math.max(lo, Math.min(hi0, 3));
  return [lo, hi];
}

/** 横縦比 t で切り出す範囲 [x, y, w, h]（0〜1、左上が原点）。t は aspectRange に収める（収まらない形は keep を切るため使わない）。
 *  画像に入る最大の大きさで、keep の真ん中に寄せる */
export function cropFor(p, t) {
  const f = keepOf(p), [lo, hi] = aspectRange(p);
  t = clamp(t, lo, hi);
  let cw = t / p.ar, ch = 1;
  if (cw > 1) { cw = 1; ch = p.ar / t; }
  const fx = (f[0] + f[2]) / 2, fy = (f[1] + f[3]) / 2;
  let x = clamp(fx - cw / 2, 0, 1 - cw), y = clamp(fy - ch / 2, 0, 1 - ch);
  if (f[0] < x) x = Math.max(0, f[0]); if (f[2] > x + cw) x = Math.min(1 - cw, f[2] - cw);
  if (f[1] < y) y = Math.max(0, f[1]); if (f[3] > y + ch) y = Math.min(1 - ch, f[3] - ch);
  return [x, y, cw, ch];
}

/** 置き場所 { x, y, w, h } に、keep を切らずに入る形へ縮めた枠（真ん中に寄せる）と切り出し */
export function fitSlot(p, r) {
  const [lo, hi] = aspectRange(p), a = r.w / r.h, t = clamp(a, lo, hi);
  let w = r.w, h = r.h;
  if (t < a) w = h * t; else if (t > a) h = w / t;
  return { x: r.x + (r.w - w) / 2, y: r.y + (r.h - h) / 2, w, h, crop: cropFor(p, t) };
}

// 並べ方の候補（木）。数字は写真の番号、{ d: "h"（横に並べる）| "v"（縦に積む）, k: [...] }
function trees(n) {
  const L = i => i;
  if (n === 1) return [L(0)];
  if (n === 2) return [{ d: "h", k: [0, 1] }, { d: "v", k: [0, 1] }];
  if (n === 3) {
    const out = [{ d: "h", k: [0, 1, 2] }, { d: "v", k: [0, 1, 2] }];
    for (let b = 0; b < 3; b++) {
      const o = [0, 1, 2].filter(i => i !== b);
      out.push({ d: "h", k: [b, { d: "v", k: o }] }, { d: "v", k: [b, { d: "h", k: o }] });
    }
    return out;
  }
  const idx = [...Array(n).keys()];
  const out = [{ d: "h", k: idx }, { d: "v", k: idx }];
  if (n === 4) out.push({ d: "h", k: [{ d: "v", k: [0, 1] }, { d: "v", k: [2, 3] }] }, { d: "v", k: [{ d: "h", k: [0, 1] }, { d: "h", k: [2, 3] }] },
    { d: "v", k: [0, { d: "h", k: [1, 2, 3] }] }, { d: "h", k: [0, { d: "v", k: [1, 2, 3] }] });
  if (n === 5) out.push(
    { d: "v", k: [0, { d: "h", k: [1, 2, 3, 4] }] }, { d: "h", k: [0, { d: "v", k: [1, 2, 3, 4] }] },
    { d: "v", k: [{ d: "h", k: [0, 1] }, { d: "h", k: [2, 3, 4] }] }, { d: "h", k: [{ d: "v", k: [0, 1] }, { d: "v", k: [2, 3, 4] }] },
    { d: "v", k: [0, { d: "h", k: [{ d: "v", k: [1, 2] }, { d: "v", k: [3, 4] }] }] },
    { d: "h", k: [0, { d: "v", k: [{ d: "h", k: [1, 2] }, { d: "h", k: [3, 4] }] }] });
  return out;
}

function aspectOf(node, ps, s, out) {
  if (typeof node === "number") {
    const p = ps[node], [lo, hi] = aspectRange(p), t = clamp(clamp(p.ar, lo, hi) * s, lo, hi);
    out[node] = t; return t;
  }
  const a = node.k.map(c => aspectOf(c, ps, s, out));
  return node.d === "h" ? a.reduce((x, y) => x + y, 0) : 1 / a.reduce((x, y) => x + 1 / y, 0);
}
function place(node, ps, ts, x, y, w, h, gap, out) {
  if (typeof node === "number") { out[node] = { x: x + gap / 2, y: y + gap / 2, w: Math.max(0.01, w - gap), h: Math.max(0.01, h - gap) }; return; }
  const a = node.k.map(c => sub(c, ts));
  const tot = node.d === "h" ? a.reduce((p, q) => p + q, 0) : a.reduce((p, q) => p + 1 / q, 0);
  let off = 0;
  node.k.forEach((c, i) => {
    if (node.d === "h") { const cw = w * a[i] / tot; place(c, ps, ts, x + off, y, cw, h, gap, out); off += cw; }
    else { const chh = h * (1 / a[i]) / tot; place(c, ps, ts, x, y + off, w, chh, gap, out); off += chh; }
  });
}
// 決めた横縦比 ts から、部分木の横縦比
function sub(node, ts) {
  if (typeof node === "number") return ts[node];
  const a = node.k.map(c => sub(c, ts));
  return node.d === "h" ? a.reduce((x, y) => x + y, 0) : 1 / a.reduce((x, y) => x + 1 / y, 0);
}

/**
 * 箱 { x, y, w, h }（y は上端、下向きに増える）の中に写真を並べる。
 * 返り値： 写真ごとの { x, y, w, h（箱の座標）, crop: [x, y, w, h] }
 */
export function layoutPhotos(ps, box, gap = 0.05) {
  if (!ps.length) return [];
  // 「X投稿お願いします」：見本の画像（左）の横に QR（右）を大きく。どちらも切り抜かない・縦横比そのまま。箱が縦長なら縦に積む（ふつうの並べ方へ）
  if (ps.length === 2 && ps[0].beside && box.w > box.h * 1.0) {
    const q = Math.min(box.h, (box.w - gap) * 0.47), w = Math.min(box.w - gap - q, box.h * ps[0].ar), h = w / ps[0].ar, x0 = box.x + (box.w - (w + gap + q)) / 2, yc = box.y + (box.top ? Math.max(q, h) / 2 : box.h / 2);
    return [{ x: x0, y: yc - h / 2, w, h, crop: [0, 0, 1, 1] }, { x: x0 + w + gap, y: yc - q / 2, w: q, h: q, crop: [0, 0, 1, 1] }];
  }
  // small: true の写真（解像度の低い写真など）：主役の写真の下に、小さく横1列で添える（切り抜かない。大きく引きのばさない）
  { const sm = ps.filter(p => p.small), mn = ps.filter(p => !p.small);
    if (sm.length && mn.length) {
      const sumAr = sm.reduce((a, p) => a + p.ar, 0), sh = Math.min(box.h * 0.24, (box.w - gap * (sm.length - 1)) / sumAr);
      const main = layoutPhotos(mn, { x: box.x, y: box.y, w: box.w, h: box.h - sh - gap, top: true }, gap);
      const x0m = Math.min(...main.map(r => r.x)), x1m = Math.max(...main.map(r => r.x + r.w)), bot = Math.max(...main.map(r => r.y + r.h));
      const tw = sumAr * sh + gap * (sm.length - 1), tot = bot - box.y + gap + sh, dy = box.top ? 0 : (box.h - tot) / 2;
      let x = (x0m + x1m) / 2 - tw / 2; x = Math.max(box.x, Math.min(box.x + box.w - tw, x));
      const strip = sm.map(p => { const r = { x, y: bot + gap + dy, w: p.ar * sh, h: sh, crop: [0, 0, 1, 1] }; x += r.w + gap; return r; });
      main.forEach(r => { r.y += dy; });
      let i = 0, j = 0; return ps.map(p => (p.small ? strip[i++] : main[j++]));
    } }
  const R = box.w / box.h;
  let best = null;
  for (const tree of trees(ps.length)) {
    // 全体の横縦比が箱に近づくよう、写真の横縦比を一緒に伸び縮みさせる
    let lo = 0.1, hi = 10, ts = {};
    for (let i = 0; i < 40; i++) { const m = Math.sqrt(lo * hi); const A = aspectOf(tree, ps, m, ts = {}); if (A < R) lo = m; else hi = m; }
    ts = {}; const A = aspectOf(tree, ps, Math.sqrt(lo * hi), ts);
    const w = Math.min(box.w, box.h * A), h = w / A;
    // 大きく見えるほど良い。主役以外を大きく切り落とすほど少し減点
    let keep = 0; for (const i in ts) { const c = cropFor(ps[i], ts[i]); keep += c[2] * c[3]; }
    const score = w * h * Math.pow(keep / ps.length, 0.35);
    if (!best || score > best.score) best = { score, tree, ts, w, h };
  }
  const out = [];
  const x0 = box.x + (box.w - best.w) / 2, y0 = box.top ? box.y : box.y + (box.h - best.h) / 2;   // top: 上に寄せる（縦の画面で、余りを背景に回す）
  place(best.tree, ps, best.ts, x0, y0, best.w, best.h, gap, out);
  // 隙間を引いたあとの実際の形で切り直す（keep は切らない。形が合わなければ枠を少し縮める）
  return out.map((r, i) => ps[i].src === null ? { ...r, crop: [0, 0, 1, 1] } : fitSlot(ps[i], r));
}

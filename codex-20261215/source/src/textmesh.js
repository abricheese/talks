// 空間に置く文字（WebGLだけで描く。投影・Aura・参加者の3Dで同じものを使う）。
// 改行は文節（BudouX）の切れ目だけで入れ、行の長さをそろえる。これで「作ってみ／た」のような
// 1文字だけの行や、言葉の途中での改行が出ない。文言は変えない。
import * as THREE from "three";
import { phrasesOf } from "./phrases.js";
export { phrasesOf };
import { FONT } from "./common.js";

const PX_PER_M = 390;          // 板の1mあたりの画素
const mctx = document.createElement("canvas").getContext("2d");

function greedy(phrases, maxW, wid) {
  const lines = []; let cur = "", broken = false;
  for (const ph of phrases) {
    const test = cur + ph;
    if (!cur || wid(test.trim()) <= maxW) { cur = test; continue; }
    lines.push(cur.trim()); cur = ph.trimStart();
  }
  if (cur.trim()) lines.push(cur.trim());
  // 1つの文節が幅を超えたら、その行だけ文字で折る（最後の手段）
  const out = [];
  for (const l of lines) {
    if (wid(l) <= maxW) { out.push(l); continue; }
    broken = true; let c = "";
    for (const ch of l) { if (c && wid(c + ch) > maxW) { out.push(c); c = ch; } else c += ch; }
    out.push(c);
  }
  return { lines: out, broken };
}

/** 文節で折り返した行。balance=true なら行数を変えずに一番短い幅でそろえる */
const breaks=new Map(), widths=new Map(), phraseCache=new Map()
document.fonts?.addEventListener?.('loadingdone',()=>{breaks.clear();widths.clear()})
function widthOf(t,px,weight){
 const key=weight+'|'+t
 if(!widths.has(key)){
  mctx.font=weight+' 256px '+FONT
  widths.set(key,mctx.measureText(t).width/256)
 }
 return widths.get(key)*px
}
export function breakLines(text,px,weight,maxW,balance=true,loose=true){
 const key=[text,px,weight,Math.floor(maxW*4),balance,loose].join('|')
 if(!breaks.has(key)){
   if(breaks.size>60000)breaks.clear()
   breaks.set(key,wrap(text,px,weight,maxW,balance,loose))
 }
 return breaks.get(key)
}
function wrap(text, px, weight, maxW, balance = true, loose = true) {
  if (String(text).includes("\n")) {   // 台本の改行（表紙の所属など）：そこで必ず折る
    const rs = String(text).split("\n").map(t => breakLines(t, px, weight, maxW, balance, loose));
    return { lines: rs.flatMap(r => r.lines), broken: rs.some(r => r.broken) };
  }
  const wid = t => widthOf(t,px,weight)
  const pk=loose+'|'+text
  if(!phraseCache.has(pk))phraseCache.set(pk,phrasesOf(text,loose))
  const phrases=phraseCache.get(pk)
  let r = greedy(phrases, maxW, wid);
  if (balance && r.lines.length > 1 && !r.broken) {
    let lo = Math.max(...phrases.map(p => wid(p.trim()))), hi = maxW;
    for (let i = 0; i < 8; i++) {
      const mid = (lo + hi) / 2, t = greedy(phrases, mid, wid);
      if (t.lines.length <= r.lines.length && !t.broken) hi = mid; else lo = mid;
    }
    r = greedy(phrases, hi, wid);
    // 12/1：そろえても極端に短い行（「作った」だけの行など）が残るときは、同じ行数でいちばん長さがそろう切り方を探す
    const ws = r.lines.map(wid), n = r.lines.length, P = phrases.length;
    if (Math.min(...ws) < Math.max(...ws) * 0.5 && P <= 40) {
      const lw = (i, j) => wid(phrases.slice(i, j).join("").trim());
      const best = Array.from({ length: n + 1 }, () => new Array(P + 1).fill(Infinity)), from = Array.from({ length: n + 1 }, () => new Array(P + 1).fill(-1));
      best[0][0] = 0;
      for (let k = 1; k <= n; k++) for (let j = k; j <= P; j++) for (let i = k - 1; i < j; i++) {
        if (best[k - 1][i] === Infinity) continue;
        const w = lw(i, j); if (w > maxW) continue;
        const c = best[k - 1][i] + (maxW - w) * (maxW - w);
        if (c < best[k][j]) { best[k][j] = c; from[k][j] = i; }
      }
      if (best[n][P] < Infinity) {
        const lines = []; let j = P; for (let k = n; k > 0; k--) { const i = from[k][j]; lines.unshift(phrases.slice(i, j).join("").trim()); j = i; }
        const w2 = lines.map(wid);
        if (lines.every(l => l) && Math.min(...w2) > Math.min(...ws)) r = { lines, broken: false };
      }
    }
  }
  return r;
}

const measure = document.createElement("canvas").getContext("2d");

/**
 * 2行までに収まり、文節の途中で折れない大きさを探して作る。size から min まで小さくしていく。
 */
// oneLine: この大きさまでなら小さくしてでも1行に収める（見出し。11/29 本人「横に余白があるのに変なところで改行」）
/** 組み方の候補を比べるあいだだけ on にする：板を描かずに、大きさと行だけを返す */
export const textDry = { on: false };
export function fitText(text, { size, min, maxLines = 2, maxWidth, weight = 800, plate = null, oneLine = 0, ...rest }) {
  const balance = rest.balance !== false;
  if (oneLine) for (let z = size; z >= oneLine; z *= 0.96) {
    const pad = plate ? plate.pad ?? z * 0.6 : z * 0.15;
    if (breakLines(text, Math.round(z * PX_PER_M), weight, (maxWidth - pad * 2) * PX_PER_M, balance).lines.length === 1) return textMesh(text, { size: z, maxWidth, weight, plate, ...rest });
  }
  // まず名前（XR Meetup Kagoshima など）の中で折らずに収まる大きさを探し、だめなら名前の中でも折る
  for (const loose of [false, true]) {
    for (let sz = size; sz > min * (loose ? 0.999 : 0.88); sz *= 0.95) {
      const pad = plate ? plate.pad ?? sz * 0.6 : sz * 0.15;
      const r = breakLines(text, Math.round(sz * PX_PER_M), weight, (maxWidth - pad * 2) * PX_PER_M, balance, loose);
      const orphan = r.lines.length > 1 && r.lines.some(l => [...l.replace(/[、。・）」』\s]/g, "")].length < 3);
      if (r.lines.length <= maxLines && !r.broken && !orphan) return textMesh(text, { size: sz, maxWidth, weight, plate, loose, ...rest });
    }
  }
  /* 11/29 どの大きさでも言葉の途中で折れるときは、min より小さくしてでも文節の切れ目で折る（縦の画面で「アクティビテ／ィ部門」になっていた） */
  for (let sz = min * 0.95; sz > min * 0.6; sz *= 0.95) {
    const pad = plate ? plate.pad ?? sz * 0.6 : sz * 0.15;
    const r = breakLines(text, Math.round(sz * PX_PER_M), weight, (maxWidth - pad * 2) * PX_PER_M, balance, true);
    if (r.lines.length <= maxLines + 1 && !r.broken) { const t = textMesh(text, { size: sz, maxWidth, weight, plate, ...rest }); t.shrunk = true; return t; }
  }
  const t = textMesh(text, { size: min, maxWidth, weight, plate, ...rest }); t.shrunk = true; return t;
}

/**
 * 文字の板。size は文字の高さ（m）、maxWidth は折り返す幅（m）。
 * 戻り値の mesh は左上が原点。width / height は m。
 */
export function textMesh(text, {
  size = 0.2, maxWidth = 3, weight = 800, color = "#eef7f5", align = "left", lineHeight = 1.28,
  plate = null,         // { fill: [c1, c2], stroke, pad: m, radius: m }
  outline = null,       // 縁だけの文字（大きな番号）{ color, width(px) }
  glow = null,          // 文字のにじみ色
  balance = true,
  loose = true,         // 名前の中でも折るか（fitText が決める）
} = {}) {
  const px = Math.round(size * PX_PER_M);
  const pad = plate ? plate.pad ?? size * 0.6 : size * 0.15;
  const { lines } = breakLines(text, px, weight, maxWidth * PX_PER_M - pad * 2 * PX_PER_M, balance, loose);

  const textW = Math.max(...lines.map(l => widthOf(l,px,weight)));
  const padPx = Math.round(pad * PX_PER_M);
  let W = Math.ceil(textW + padPx * 2), H = Math.ceil(lines.length * px * lineHeight + padPx * 2 - px * (lineHeight - 1) + px * 0.12);
  if (textDry.on) return { mesh: null, width: W / PX_PER_M, height: H / PX_PER_M, lines, size, dry: true };   // 大きさだけ知りたいとき（組み方を比べる）
  const scale = Math.min(1, 4096 / W, 4096 / H);
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(W * scale); canvas.height = Math.ceil(H * scale);
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  if (plate) {
    const r = (plate.radius ?? size * 0.5) * PX_PER_M, b = 3;
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, plate.fill[0]); g.addColorStop(1, plate.fill[1]);
    ctx.beginPath(); ctx.roundRect(b, b, W - b * 2, H - b * 2, r); ctx.fillStyle = g; ctx.fill();
    if (plate.stroke) { ctx.lineWidth = b * 1.4; ctx.strokeStyle = plate.stroke; ctx.stroke(); }
  }
  ctx.font = `${weight} ${px}px ${FONT}`;
  ctx.textBaseline = "top";
  ctx.textAlign = align;
  const x = align === "center" ? W / 2 : align === "right" ? W - padPx : padPx;
  lines.forEach((l, i) => {
    const y = padPx + i * px * lineHeight + px * 0.02;
    if (outline) { ctx.lineWidth = outline.width; ctx.strokeStyle = outline.color; ctx.lineJoin = "round"; ctx.strokeText(l, x, y); return; }
    if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = px * 0.35; }
    ctx.fillStyle = color; ctx.fillText(l, x, y);
    ctx.shadowBlur = 0;
  });
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const w = W / PX_PER_M, h = H / PX_PER_M;
  const geo = new THREE.PlaneGeometry(w, h); geo.translate(w / 2, -h / 2, 0);
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
  (window.__textLog = window.__textLog || []).push(lines.join(" / ") + "  [" + size.toFixed(3) + "]");
  return { mesh, width: w, height: h, lines, size };
}

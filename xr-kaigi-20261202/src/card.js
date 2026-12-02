import { fitSlot } from "./photolayout.js";
// ページの内容を1枚の絵（canvas）に描く。
// 使い道：参加者がX投稿・保存する画像、Auraの空間に浮かべるパネル。
// 見出しの「｜」は改行してよい位置（文節）。そこ以外では折り返さない。

export const FONT = '"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Noto Sans CJK JP", "Noto Sans JP", Meiryo, sans-serif';
export const phrases = text => String(text || "").split("｜").filter(Boolean);
export const plain = text => String(text || "").replace(/｜/g, "");

const cache = new Map();
export function loadImage(src) {
  if (src && typeof src === "object") src = src.src;
  if (!src) return Promise.resolve(null);
  if (!cache.has(src)) {
    cache.set(src, new Promise(resolve => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    }));
  }
  return cache.get(src);
}

// 文節ごとに詰めて行を作る。1文節が幅に収まらないときだけ文字で折る。
export function layoutPhrases(ctx, parts, maxWidth) {
  const lines = [];
  let line = "";
  for (const part of parts) {
    const trial = line + part;
    if (!line || ctx.measureText(trial).width <= maxWidth) { line = trial; }
    else { lines.push(line); line = part; }
    while (ctx.measureText(line).width > maxWidth && line.length > 1) {
      let cut = line.length - 1;
      while (cut > 1 && ctx.measureText(line.slice(0, cut)).width > maxWidth) cut--;
      lines.push(line.slice(0, cut)); line = line.slice(cut);
    }
  }
  if (line) lines.push(line);
  return lines;
}

// 指定の行数に収まる一番大きい文字サイズで描く
function fitText(ctx, parts, { x, y, width, maxLines, maxSize, minSize, weight = 700, color = "#fff", lineGap = 1.28 }) {
  let size = maxSize, lines;
  for (; size >= minSize; size -= 2) {
    ctx.font = `${weight} ${size}px ${FONT}`;
    lines = layoutPhrases(ctx, parts, width);
    if (lines.length <= maxLines) break;
  }
  ctx.fillStyle = color;
  ctx.textBaseline = "top";
  lines.forEach((l, i) => ctx.fillText(l, x, y + i * size * lineGap));
  return y + lines.length * size * lineGap;
}

function cover(ctx, img, x, y, w, h, radius = 0, meta = null) {
  ctx.save();
  if (radius) { ctx.beginPath(); ctx.roundRect(x, y, w, h, radius); ctx.clip(); }
  if (img && meta && meta.ar) {
    // keep（絶対に切らない範囲）を残して切り出す。枠の形で入らないときは枠を縮めて真ん中に
    const f = fitSlot(meta, { x, y, w, h }), [cx, cy, cw, ch] = f.crop, W0 = img.naturalWidth, H0 = img.naturalHeight;
    if (f.w < w - 1 || f.h < h - 1) { ctx.fillStyle = "#0e1a21"; ctx.fillRect(x, y, w, h); }
    ctx.drawImage(img, cx * W0, cy * H0, cw * W0, ch * H0, f.x, f.y, f.w, f.h);
  } else if (img) {
    const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const iw = img.naturalWidth * s, ih = img.naturalHeight * s;
    ctx.drawImage(img, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
  } else {
    ctx.fillStyle = "#1d2a33"; ctx.fillRect(x, y, w, h);
  }
  ctx.restore();
}

/**
 * canvas に scene を描く。
 * opts.footer: 投稿用の帯（ハッシュタグとイベント名）
 * opts.panel: 空間に浮かべる用（背景を少し透かす）
 */
export async function drawCard(canvas, scene, deck, opts = {}) {
  const W = canvas.width, H = canvas.height, ctx = canvas.getContext("2d");
  const imgs = await Promise.all((scene.photos || []).map(loadImage));
  const P = (scene.photos || []).map(p => (p && typeof p === "object" ? p : null));
  const footerH = opts.footer ? Math.round(H * 0.09) : 0;
  const pad = Math.round(W * 0.05);
  const bodyH = H - footerH;

  ctx.clearRect(0, 0, W, H);
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, opts.panel ? "rgba(10,18,24,.86)" : "#0b1218");
  g.addColorStop(1, opts.panel ? "rgba(18,32,40,.86)" : "#13222b");
  ctx.fillStyle = g;
  if (opts.panel) { ctx.beginPath(); ctx.roundRect(0, 0, W, H, W * 0.025); ctx.fill(); }
  else ctx.fillRect(0, 0, W, H);

  const heading = phrases(scene.heading ?? scene.title);
  const lines = scene.lines ?? (scene.diagram ? [scene.diagram] : scene.screen) ?? [];
  if (scene.kind === "photo") {
    cover(ctx, imgs[0], 0, 0, W, bodyH, opts.panel ? W * 0.025 : 0, P[0]);
    const shade = ctx.createLinearGradient(0, bodyH * 0.55, 0, bodyH);
    shade.addColorStop(0, "rgba(0,0,0,0)"); shade.addColorStop(1, "rgba(0,0,0,.75)");
    ctx.fillStyle = shade; ctx.fillRect(0, bodyH * 0.55, W, bodyH * 0.45);
    fitText(ctx, heading, { x: pad, y: bodyH * 0.74, width: W - pad * 2, maxLines: 2, maxSize: H * 0.075, minSize: H * 0.04 });
  } else {
    const hasPhotos = imgs.length > 0;
    const textW = hasPhotos ? W * 0.5 - pad * 1.5 : W - pad * 2;
    const title = scene.kind === "title" || scene.kind === "cover";
    let y = title ? bodyH * 0.28 : pad * 1.1;
    y = fitText(ctx, heading, { x: pad, y, width: textW, maxLines: title ? 4 : 3, maxSize: H * (title ? 0.095 : 0.085), minSize: H * 0.045 });
    y += H * 0.03;
    for (const line of lines) {
      y = fitText(ctx, phrases(line), { x: pad, y, width: textW, maxLines: 2, maxSize: H * 0.045, minSize: H * 0.03, weight: 500, color: "#c9d6dc" }) + H * 0.012;
    }
    if (scene.sub) fitText(ctx, phrases(scene.sub).map((p, i) => (i ? "　" : "") + p), { x: pad, y: y + H * 0.02, width: textW, maxLines: 2, maxSize: H * 0.04, minSize: H * 0.028, weight: 500, color: "#9fd8c9" });

    if (hasPhotos) {
      const x0 = W * 0.5, w0 = W * 0.5 - pad, y0 = pad, h0 = bodyH - pad * 2, gap = W * 0.012;
      if (imgs.length === 1) cover(ctx, imgs[0], x0, y0, w0, h0, W * 0.012, P[0]);
      else if (imgs.length === 2) { const h = (h0 - gap) / 2; imgs.forEach((im, i) => cover(ctx, im, x0, y0 + i * (h + gap), w0, h, W * 0.012, P[i])); }
      else {
        const h = (h0 - gap) * 0.58, h2 = h0 - gap - h, w2 = (w0 - gap) / 2;
        cover(ctx, imgs[0], x0, y0, w0, h, W * 0.012, P[0]);
        imgs.slice(1, 3).forEach((im, i) => cover(ctx, im, x0 + i * (w2 + gap), y0 + h + gap, w2, h2, W * 0.012, P[i + 1]));
      }
    }
  }

  if (opts.footer) {
    ctx.fillStyle = "#06090c"; ctx.fillRect(0, bodyH, W, footerH);
    ctx.font = `700 ${footerH * 0.42}px ${FONT}`; ctx.textBaseline = "middle"; ctx.fillStyle = "#7fe3c4";
    ctx.fillText(deck.hashtags.map(t => "#" + t).join(" "), pad, bodyH + footerH / 2);
    ctx.font = `500 ${footerH * 0.34}px ${FONT}`; ctx.fillStyle = "#b9c6cc"; ctx.textAlign = "right";
    ctx.fillText(deck.event, W - pad, bodyH + footerH / 2);
    ctx.textAlign = "left";
  }
  return canvas;
}

export function cardBlob(scene, deck) {
  const canvas = document.createElement("canvas");
  canvas.width = 1600; canvas.height = 900;
  return drawCard(canvas, scene, deck, { footer: true }).then(c => new Promise(r => c.toBlob(r, "image/png")));
}

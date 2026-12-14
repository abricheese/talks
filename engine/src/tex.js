// 空間に浮かべる文字（canvas に描いて板に貼る）。Aura と投影のループ図で使う。
import * as THREE from "three";
import { FONT } from "./common.js";

// 日本語を幅で折り返す（句読点で行頭が始まらないように少しだけ気をつける）
export function wrap(ctx, text, maxWidth) {
  const out = [];
  for (const para of String(text).split("\n")) {
    let line = "";
    for (const ch of para) {
      const test = line + ch;
      if (ctx.measureText(test).width > maxWidth && line) {
        if ("、。，．）」』！？ー".includes(ch)) { out.push(test); line = ""; continue; }
        out.push(line); line = ch;
      } else line = test;
    }
    out.push(line);
  }
  return out;
}

export function roundRect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

/**
 * canvas を貼った板。draw(ctx, w, h) で描き直せる。
 * width は空間での幅（m や px など呼ぶ側の単位）
 */
export function canvasPanel(pxW, pxH, width, draw, { transparent = true } = {}) {
  const canvas = document.createElement("canvas");
  canvas.width = pxW; canvas.height = pxH;
  const ctx = canvas.getContext("2d");
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, width * pxH / pxW), mat);
  const api = {
    mesh, canvas, ctx,
    redraw(...args) { ctx.clearRect(0, 0, pxW, pxH); draw(ctx, pxW, pxH, ...args); tex.needsUpdate = true; },
  };
  mesh.userData.panel = api;
  return api;
}

// 1行の文字（大きさは文字の高さで決める）
export function label(text, height, { color = "#e8f4f2", weight = 700, px = 96, plate = null } = {}) {
  const c = document.createElement("canvas").getContext("2d");
  c.font = `${weight} ${px}px ${FONT}`;
  const w = Math.ceil(c.measureText(text).width) + px * 0.6;
  const h = Math.ceil(px * 1.5);
  const p = canvasPanel(w, h, height * w / h, ctx => {
    // plate：明るい背景（床の板など）の上でも読めるよう、文字の下にうすく暗い板
    if (plate) { ctx.fillStyle = plate; ctx.beginPath(); ctx.roundRect(px * 0.08, px * 0.14, w - px * 0.16, h - px * 0.28, px * 0.3); ctx.fill(); }
    ctx.font = `${weight} ${px}px ${FONT}`; ctx.textBaseline = "middle"; ctx.textAlign = "center";
    ctx.fillStyle = color; ctx.fillText(text, w / 2, h / 2);
  });
  p.redraw();
  return p.mesh;
}

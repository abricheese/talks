// 12/14 本人「ページ表示したタイミングで動画を最初から再生したい。前後のページの見えないところで最初の位置で止めておき、動画のページに来たら再生」
// managed が true のとき（1つのワールドの資料）：今いるページと、遷移で向かっているページの動画だけ流し、ほかは頭の位置で止めておく
import { scenes } from "./common.js";
export const VC = { managed: false, active: new Set(), vids: new Map(), texs: new Map() };
const isVideo = src => /\.(mp4|webm|mov)(\?|#|$)/i.test(src);
export function vidTex(t) { if (t && t.isVideoTexture && t.image) { let s = VC.texs.get(t.image); if (!s) VC.texs.set(t.image, s = new Set()); s.add(t); } return t; }
export function vidShow(v) { const s = VC.texs.get(v); if (s) for (const t of s) t.needsUpdate = true; }   // 止めている動画も、頭のコマを貼り直す
export const vidOn = src => !VC.managed || VC.active.has(src);
const play = v => { const q = v.play(); if (q && q.catch) q.catch(() => {}); };
const vidsOf = k => { const s = scenes[k]; return new Set(((s && s.photos) || []).map(p => p.src).filter(x => x && isVideo(x))); };
// 12/14 本人「遷移が始まった段階で再生を始めてほしい」：行き先のページの動画を、遷移の始まりで頭から流す（今のページの動画も遷移中は流したまま）
export function videoStart(k) {
  VC.managed = true;
  for (const src of vidsOf(k)) { VC.active.add(src); const v = VC.vids.get(src); if (v) { v.currentTime = 0; play(v); } }
}
// 着いたら、そのページの動画だけを残し、ほかは頭の位置で止める（遷移の始まりから流している動画はそのまま）
export function videoPage(k) {
  VC.managed = true;
  const on = vidsOf(k), was = VC.active;
  VC.active = on;
  for (const [src, v] of VC.vids) {
    if (on.has(src)) { if (!was.has(src) || v.paused) { if (!was.has(src)) v.currentTime = 0; play(v); } }
    else { v.pause(); if (v.currentTime !== 0) v.currentTime = 0; }
  }
}
if (typeof window !== "undefined") window.__vids = VC;   // 確かめ用（動画の状態を外から読む）

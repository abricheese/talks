// 舞台の座標の決まりごと（three を読まない。発表者画面からも使う）
// 文字の帯（登壇者の前、客席の頭の上）
export const BAND = { z: 2.6, half: 1.25, top: 2.9, bottom: 1.8 };
// 登壇者の立ち位置（床の点）。文字の帯の約1m うしろ。Mac の合成ではここに姿を立たせ、Aura ではここに本人が立つ。
// 11/29 本人「スライドの中身は自分の左手側に…登壇者の位置もスライドデザイン的に開けといてね。スライドの左下ぐらい」
// → 客席から見て左下に立ち、文字と写真はその右（本人の左手側）。x は客席から見て左がマイナス
// 12/1 本人「左に行き過ぎ。正面に立つと顔が画面の外。もう少し小さく、もう少し右。下の切れ目を画面の下に合わせる」
// 立ち位置は画面の左はしからの余白で決める（横長でない画面でも体が外に出ない）。高さは画面の下はしに合わせる（personFrame）
export const SPOT = { x: -1.75, z: BAND.z - 1.0 };
export const PERSON_TWEAK = { s: 0.7, dx: 0 };
export const EYE_Z = 6.0, EYE_Y = 1.72;
const FOV0 = 38, LOOK_Y = 1.85, EDGE = 0.7, EDGE_MIN = 0.4;
let ASPECT = 16 / 9;
/** 投影の画面の縦横比（ScreenView が resize のたびに知らせる） */
export function setStandAspect(a) { if (a > 0.2) ASPECT = a; }
/** 奥行き z で画面に見えている範囲：下はしの高さと、横の半分の幅（screenview.js の projectorGeom と同じ形） */
export function frustumAt(z, a = ASPECT) {
  const dist = EYE_Z - BAND.z, need = 2 * Math.atan((BAND.half + 0.3) / dist / a), half = Math.min(100, Math.max(FOV0, need * 180 / Math.PI)) * Math.PI / 360;
  const lookY = LOOK_Y - Math.max(0, Math.min(0.35, (1 / a - 0.8) * 0.25)), pitch = Math.atan((lookY - EYE_Y) / EYE_Z), d = EYE_Z - z;
  return { bottom: EYE_Y + d * Math.tan(pitch - half), halfW: a * Math.tan(half) * d * Math.cos(half) / Math.cos(pitch - half) };
}
/** 姿の真ん中の x（SPOT の奥行き）。dx は発表者画面で合わせたぶん */
export function spotX(dx = 0, a = ASPECT) {
  const hw = frustumAt(SPOT.z, a).halfW;
  return Math.max(Math.max(SPOT.x, -hw + EDGE) + dx + PERSON_TWEAK.dx, -hw + EDGE_MIN);
}
/** 登壇者の場所（帯の奥行きで測った、画面の左下の四角）。x1 より右・y1 より上が、文字・写真・背景の主役に使える */
export function standZone(dx = 0, a = ASPECT) {
  const r = (EYE_Z - BAND.z) / (EYE_Z - SPOT.z), cx = spotX(dx, a) * r;
  return { cx, x1: cx + 0.36, y1: EYE_Y + (1.5 - EYE_Y) * r + 0.18 };
}
export function personAdj(store) {
  try {
    const p3 = store("xrk26-person3"); if (p3) return JSON.parse(p3) || {};
    const p2 = JSON.parse(store("xrk26-person2") || "{}") || {}, o = {};
    if (Number.isFinite(p2.x)) o.dx = p2.x; if (Number.isFinite(p2.y)) o.y = p2.y; if (Number.isFinite(p2.h)) o.h = p2.h;
    return o;
  } catch { return {}; }
}

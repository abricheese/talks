// 12/19 Claude Meetup（ns cm1219）の区画 A。場所 0（表紙の裏）・61・62・63・64。owcm.js から呼ばれる。O は区画の原点（世界の座標）
//   61 山道（02 自己紹介）：霧島のような山の登山道。朝の霧の中、松とススキの谷を登山道が上へ続く（好き＝登山・スマートグラス）
//   62 尾根（03 LTのためにClaudeを始めた）：61 の道をまっすぐ登りきった尾根。霧を抜けると雲海と遠くの山。日付の道しるべ3本、山頂の岩に XREAL AURA
//   63 XR Kaigi に似た舞台（04 XREAL AURAで登壇）：尾根の先、雲海と山の向こうの夜の街にある大きなホール。XR Kaigi 2026 のエキスポステージに似た会場（客席のうしろから見る）
//   64 舞台袖の制作机（05 全てClaude Duetで制作）：63 から右へまっすぐ。黒幕の開いた所を通った袖。机にモニター2台＝2つのチャンネル
//   64→65：左のモニター（スライド作成）の画面に入る（区画B の 65 台本の世界へ）
// なぜ：
//   0→61 表紙が崩れると裏に山道（自己紹介の「好き」に登山）。少し上から降りて、空間に立っていると分かる
//   61→62 登山道をまっすぐ登る（始めてからの道のり）。霧を抜けて景色が開け、日付の道しるべが並ぶ
//   62→63 山なりに飛んで会場へ：岩の AURA の上を越えて斜め上へ、雲海と山を越えるあいだに夕方から夜になり、斜め下へ降りて
//         夜の街のホールの開いた扉から入る（鹿児島の山から東京の XR Kaigi へ飛んで行った）。画面に入る遷移は 64→65 の1回だけにするため、レンズには入らない
//   63→64 右へ横移動して黒幕の開いた所から袖へ（作った側＝舞台の裏の制作机）
//   64→65 スライド作成のモニターに入る（中身＝台本の世界へ）
// 決まり：Obsidian Skills/3d-presentation/SKILL.md。次のページの中身を前のページで見せない（街と会場は 62 から見えない：雲海・山・距離の霧の向こう。
//   モニターは入っていく途中まで中を映さない）、カメラは地面・屋根・壁を抜けない（扉・幕の開口・画面だけを通る）、横移動は高さを変えない、向きは変えない
import * as THREE from "three";
import { V3, PI, TAU, lerp, smooth, inOut, rng, M, box, cyl, cone, sph, ico, plane, grp, windowsTex } from "./owkit.js";
import { MOODS } from "./owbuild.js";
import { aura } from "./owmonso.js";

// ---- 切り替え：新03（62 尾根）があるか。"auto"＝見せる順（placeIds）に 62 があれば尾根あり。
//      false にすると 62 は使わず、61 の右手前の岩に AURA を置いて 61 から同じように飛んで 63 へ
const RIDGE03 = "auto";

// 会場（63・64）の場所：尾根の先、雲海と遠くの山の向こうの低い街（区画の座標。ホールの立ち位置）。街の地面は y=HY（雲海の下。いちばん高いビルの頭も雲より下）
const HX = 0.7, HY = -60, HZ = -480;
const PEAK = 62;     // 飛ぶ道のいちばん高い所（区画の y）。雲海（〜19m）と遠くの山（〜29m）の上
const AS = 0.18;     // AURA の大きさ（m。実物より少し大きい。形と縦横比は owmonso.js の aura()＝公式の写真に合わせたもの）

const nc = o => { o.castShadow = false; return o; };
const ns = o => { o.traverse(q => { q.castShadow = false; }); return o; };

/** 地形の高さ（区画の座標）。登山道（|x|<5）は 61 の平らな所から 62 の尾根まで一定の坂。カメラの道すじ（地面から 1.72m 上の直線）より必ず低い */
function ramp(z) { return z > -4 ? 0 : z > -84 ? 0.25 * (-4 - z) : z > -92 ? 20 : Math.max(-14, 20 - 0.2 * (-92 - z) - 0.012 * (-92 - z) * (-92 - z)); }
function hgt(x, z) {
  const ax = Math.max(0, Math.abs(x) - 5), fv = smooth((z + 72) / 30);                     // fv：谷（61 側）で1、尾根（62 側）で0
  const nz = (0.9 * Math.sin(x * 0.13 + z * 0.07) + 0.6 * Math.sin(x * 0.29 - z * 0.17) + 0.4 * Math.sin(x * 0.05 + z * 0.21)) * ax / (ax + 4);
  return ramp(z) + fv * 0.38 * ax - (1 - fv) * 0.62 * ax + nz * (0.6 + 0.6 * fv);
}

function canvas(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; }
function ctex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
function rr(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
/** レンズに映る景色（入る前のレンズ）：暗い色付きのガラスに、空と山の影がうっすら映っている */
function reflTex() {
  if (typeof document === "undefined") return null;
  const [c, x] = canvas(256, 192);
  const g = x.createLinearGradient(0, 0, 0, 192); g.addColorStop(0, "#3d5f7e"); g.addColorStop(0.55, "#1a2838"); g.addColorStop(1, "#0b1016"); x.fillStyle = g; x.fillRect(0, 0, 256, 192);
  x.fillStyle = "rgba(14,22,30,0.95)"; x.beginPath(); x.moveTo(0, 120); [[30, 104], [70, 92], [104, 70], [126, 66], [150, 84], [190, 96], [230, 88], [256, 100]].forEach(q => x.lineTo(q[0], q[1])); x.lineTo(256, 192); x.lineTo(0, 192); x.fill();
  const h = x.createLinearGradient(40, 0, 150, 120); h.addColorStop(0, "rgba(255,255,255,0)"); h.addColorStop(0.5, "rgba(220,240,255,0.22)"); h.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = h; x.beginPath(); x.moveTo(60, 0); x.lineTo(110, 0); x.lineTo(40, 192); x.lineTo(-10, 192); x.fill();
  return ctex(c);
}
/** 舞台の大きな画面の絵：12/2 の登壇の背景（錦江湾と桜島の3D空間）を思わせる絵。文字なし */
function screenTex() {
  if (typeof document === "undefined") return null;
  const [c, x] = canvas(512, 288);
  let g = x.createLinearGradient(0, 0, 0, 170); g.addColorStop(0, "#3f86d8"); g.addColorStop(1, "#cfe8f6"); x.fillStyle = g; x.fillRect(0, 0, 512, 180);
  g = x.createLinearGradient(0, 170, 0, 288); g.addColorStop(0, "#3d8fc8"); g.addColorStop(1, "#1f5f99"); x.fillStyle = g; x.fillRect(0, 170, 512, 118);
  x.fillStyle = "#6b6a66"; x.beginPath(); x.moveTo(150, 176); x.lineTo(262, 92); x.lineTo(286, 90); x.lineTo(310, 104); x.lineTo(400, 176); x.fill();
  x.fillStyle = "#7d7a72"; x.beginPath(); x.moveTo(300, 176); x.lineTo(352, 128); x.lineTo(440, 176); x.fill();
  x.fillStyle = "rgba(240,238,232,0.85)"; [[282, 80, 14], [296, 64, 18], [314, 46, 22]].forEach(q => { x.beginPath(); x.arc(q[0], q[1], q[2], 0, TAU); x.fill(); });
  x.fillStyle = "#7fae6a"; x.fillRect(0, 196, 512, 6); x.fillStyle = "rgba(255,255,255,0.18)"; for (let i = 0; i < 9; i++) x.fillRect(20 + i * 54, 220 + (i % 3) * 18, 30, 2);
  return ctex(c);
}
/** 公開してよい架空のチャット画面（実在のやり取りではない。文字は読めない線だけ）。kind 0：スライド作成（長い文の吹き出し）、1：htmlプレゼン（絵の吹き出し） */
function chatTex(kind) {
  if (typeof document === "undefined") return null;
  const W = 512, H = 288, [c, x] = canvas(W, H), r = rng(7 + kind * 13), acc = kind ? "#ff9a5c" : "#58b7e8";
  x.fillStyle = "#f6f5f1"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#e9e6de"; x.fillRect(0, 0, 112, H);                                            // チャンネルの一覧
  for (let i = 0; i < 7; i++) { const on = i === (kind ? 3 : 1); x.fillStyle = on ? acc : "#cbc6ba"; rr(x, 14, 30 + i * 30, on ? 84 : 56 + (i * 17) % 24, 9, 4); x.fill(); }
  x.fillStyle = acc; x.fillRect(112, 0, W - 112, 22);                                           // 上の帯（チャンネルの色）
  let y = 34;
  const line = (x0, w0, col) => { x.fillStyle = col; rr(x, x0, y, w0, 6, 3); x.fill(); y += 11; };
  for (let k = 0; k < 6 && y < H - 40; k++) {
    const me = k % 2 === 0, n = me ? 1 + (k % 3 === 0 ? 1 : 0) : 2 + ((r() * 3) | 0), pic = !me && k % 4 === 1;
    const bw = me ? 150 : 260, bx = me ? W - 18 - bw : 128, bh = n * 11 + 12 + (pic ? (kind ? 56 : 33) : 0);
    x.fillStyle = me ? (kind ? "#ffe2cf" : "#d6ecfb") : "#ffffff"; rr(x, bx, y - 4, bw, bh, 9); x.fill(); x.strokeStyle = "rgba(0,0,0,0.06)"; x.lineWidth = 1; x.stroke();
    const y0 = y + 4; y = y0;
    for (let i = 0; i < n; i++) line(bx + 12, (bw - 24) * (i === n - 1 ? 0.45 + r() * 0.4 : 0.85 + r() * 0.15), "#a8a59d");
    if (pic && kind) { const gg = x.createLinearGradient(bx + 12, y, bx + 120, y + 48); gg.addColorStop(0, "#3f86d8"); gg.addColorStop(1, "#7fe3c4"); x.fillStyle = gg; rr(x, bx + 12, y + 2, 120, 46, 6); x.fill(); x.fillStyle = "#6b6a66"; x.beginPath(); x.moveTo(bx + 40, y + 40); x.lineTo(bx + 70, y + 16); x.lineTo(bx + 100, y + 40); x.fill(); }
    if (pic && !kind) for (let i = 0; i < 3; i++) { x.fillStyle = ["#58b7e8", "#9cc9ea", "#c8dcea"][i]; rr(x, bx + 12, y + 1, 8 + (2 - i) * 4, 6, 2); x.fill(); line(bx + 30, 150 - i * 30, "#b8b5ad"); }
    y = y0 - 4 + bh + 10;
  }
  x.fillStyle = "#ffffff"; rr(x, 124, H - 30, W - 140, 20, 8); x.fill(); x.strokeStyle = "rgba(0,0,0,0.12)"; x.stroke();   // 入力欄
  return ctex(c);
}
/** 縦の色の段（光る板） */
function gradMat(a, b) {
  if (typeof document === "undefined") return M(a);
  const [c, x] = canvas(4, 128), gg = x.createLinearGradient(0, 0, 0, 128); gg.addColorStop(0, a); gg.addColorStop(1, b); x.fillStyle = gg; x.fillRect(0, 0, 4, 128);
  return new THREE.MeshBasicMaterial({ map: ctex(c), color: "#b8b8c4", toneMapped: false });   // 少し落として、文字と写真の邪魔をしない
}

/** 松（幹と、重ねた葉のかたまり） */
function pine(g, x, y, z, s, r) {
  const t = grp(g, x, y, z); t.rotation.y = r() * TAU; const L = M(r() < 0.5 ? "#2f5a3c" : "#3b6845", { flat: true });
  cyl(t, 0.09 * s, 0.14 * s, 3.2 * s, "#6b4a32", 0, 0, 0, 6);
  for (let i = 0; i < 3; i++) { const b = ico(t, (1.1 - i * 0.22) * s, L, (r() - 0.5) * 0.6 * s, (2.4 + i * 0.95) * s, (r() - 0.5) * 0.6 * s, 0); b.scale.y *= 0.55; }
  return t;
}
/** 道しるべ（文字なし：柱と、尾根の先を指す板） */
function signpost(g, x, y, z, h, ry) {
  const t = grp(g, x, y, z, ry); box(t, 0.12, h, 0.12, "#7a5a3c", 0, 0, 0); cone(t, 0.1, 0.12, "#5a4232", 0, h, 0, 4).rotation.y = PI / 4;
  box(t, 0.78, 0.2, 0.04, "#c9a877", 0.32, h - 0.38, 0.07); const tip = cone(t, 0.14, 0.16, "#c9a877", 0.79, h - 0.38, 0.07, 3); tip.rotation.z = -PI / 2; tip.scale.z = 0.25;
  return t;
}
/** ホールの内側の面（中から見る暗い壁・天井）。正面（z1）の壁は扉の開口（|x|<dw、高さ dh まで）をあけて3枚 */
function hallShell(g, x0, x1, y1, z0, z1, dw, dh) {
  const m = new THREE.MeshStandardMaterial({ color: "#1a1b20", roughness: 0.6, toneMapped: false });
  const face = (w, h, x, y, z, rx, ry) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.set(rx, ry, 0); p.castShadow = false; p.receiveShadow = true; g.add(p); };
  const W = x1 - x0, D = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  face(W, y1, cx, y1 / 2, z0, 0, 0);              // 奥（+z を向く）
  face(D, y1, x0, y1 / 2, cz, 0, PI / 2);         // 左
  face(D, y1, x1, y1 / 2, cz, 0, -PI / 2);        // 右
  face(W, D, cx, y1, cz, PI / 2, 0);              // 天井（下を向く）
  face(-dw - x0, y1, (x0 - dw) / 2, y1 / 2, z1, 0, PI);   // 正面の壁（-z を向く）：扉の左
  face(x1 - dw, y1, (x1 + dw) / 2, y1 / 2, z1, 0, PI);    // 扉の右
  face(2 * dw, y1 - dh, 0, (y1 + dh) / 2, z1, 0, PI);     // 扉の上
}
/** ホールの外側：街のほかのビルと同じくらいの低い大きな建物。内側の面から 2cm 外に厚い壁。正面に開いた大きな扉と、ひさし・ロビーのガラス */
function hallOutside(g, x0, x1, y1, z0, z1, dw, dh) {
  const T = 0.6, q = 0.02, RT = 1.1, wall = M("#454955", { rough: 0.9 }), dark = M("#24262e", { rough: 0.7 }), y0 = -0.06, H = y1 + q - y0;   // 壁は屋根の下まで（屋根の上の面と壁の上の面を同じ高さに重ねない）
  const L = x0 - q - T, R = x1 + q + T, B = z0 - q - T, F = z1 + q + T;   // 外の面
  box(g, T, H, F - B, wall, x0 - q - T / 2, y0, (B + F) / 2); box(g, T, H, F - B, wall, x1 + q + T / 2, y0, (B + F) / 2);   // 左右の壁
  box(g, R - L, H, T, wall, (L + R) / 2, y0, z0 - q - T / 2);                                                         // 奥の壁
  box(g, R - L, RT, F - B, dark, (L + R) / 2, y1 + q, (B + F) / 2);                                                  // 屋根
  box(g, -dw - L, H, T, wall, (L - dw) / 2, y0, z1 + q + T / 2); box(g, R - dw, H, T, wall, (R + dw) / 2, y0, z1 + q + T / 2);   // 正面：扉の左右
  box(g, 2 * dw, y1 + q - dh, T, wall, 0, dh, z1 + q + T / 2);                                                       // 扉の上
  // 正面の飾り（外の面より前へ出す。面を重ねない）：ロビーのガラス（中の灯り）、縦のさん、扉の枠、ひさしと下の灯り、上の細い光の線
  const glass = M("#b9a988", { e: 0.28, rough: 0.3 }), mul = M("#2a2c34");
  for (const sx of [-1, 1]) { box(g, 6.2, 4.3, 0.08, glass, sx * (dw + 0.4 + 3.1), 0.15, F + 0.04); for (let i = 0; i <= 4; i++) box(g, 0.09, 4.4, 0.12, mul, sx * (dw + 0.4 + i * 1.55), 0.1, F + 0.1); box(g, 6.4, 0.12, 0.14, mul, sx * (dw + 0.4 + 3.1), 4.45, F + 0.1); }
  { const zb = z1 + 0.01, dd = F + 0.25 - zb, zc = (zb + F + 0.25) / 2;   // 扉の枠：壁の厚み全体を覆い、開口の内側へ 2cm 出す（壁の面と重ねない）
    box(g, 0.22, dh + 0.2, dd, mul, -dw - 0.09, -0.04, zc); box(g, 0.22, dh + 0.2, dd, mul, dw + 0.09, -0.04, zc); box(g, 2 * dw + 0.4, 0.24, dd, mul, 0, dh - 0.02, zc); }
  box(g, 22, 0.32, 3.4, dark, 0, 5.3, F + 1.7); for (let i = 0; i < 6; i++) nc(box(g, 0.5, 0.04, 0.5, M("#fff0d0", { e: 1.2 }), -8.75 + i * 3.5, 5.27, F + 1.9));   // ひさし（扉の上の高さ 5.3〜）
  for (let i = 0; i < 9; i++) box(g, 0.28, y1 - 5.9, 0.4, mul, x0 + 1.2 + i * ((x1 - x0 - 2.4) / 8), 5.9, F + 0.2);   // 上の壁の縦のひれ
  nc(box(g, R - L - 1.2, 0.1, 0.12, M("#8f6bff", { e: 0.7 }), (L + R) / 2, y1 - 0.6, F + 0.42));                     // 上の細い光の線（XR Kaigi の紫）
  // 開いた扉（2枚。外へ開いて、正面の壁にほぼ直角）。カメラは真ん中を通る
  for (const sx of [-1, 1]) { const d = grp(g, sx * (dw - 0.05), 0, F + 0.25, sx * 1.62); box(d, 2.7, 0.1, 0.07, mul, -sx * 1.4, 0.02, 0); box(d, 2.7, 0.1, 0.07, mul, -sx * 1.4, dh - 0.32, 0); box(d, 0.08, dh - 0.3, 0.07, mul, -sx * 2.7, 0.02, 0); box(d, 0.08, dh - 0.3, 0.07, mul, -sx * 0.06, 0.02, 0);
    box(d, 2.56, dh - 0.5, 0.025, M("#3e5266", { rough: 0.25 }), -sx * 1.38, 0.12, 0); }
}
/** ビルの屋根と床に窓の模様が出ないように、箱の上下の面の uv を壁の暗い所へ寄せる */
function bldGeo() {
  const ge = new THREE.BoxGeometry(1, 1, 1), uv = ge.attributes.uv;
  for (let i = 8; i < 16; i++) uv.setXY(i, 0.02, 0.5);
  return ge;
}
/** 街の地面（道と街区）の模様。ホールの座標で x -300〜300、z -320〜280 */
function groundTex() {
  if (typeof document === "undefined") return null;
  const [c, x] = canvas(1024, 1024), k = 1024 / 600, X = v => (v + 300) * k, Z = v => (v + 320) * k;   // ホールの座標 → 絵の画素（絵の上が -z）
  x.fillStyle = "#1a1d27"; x.fillRect(0, 0, 1024, 1024);
  x.fillStyle = "#2b2f3d";
  for (const ax of [-230, -150, -70, 0, 80, 160, 240]) x.fillRect(X(ax - (ax ? 6 : 11)), 0, (ax ? 12 : 22) * k, 1024);            // 南北の道（真ん中が広い通り）
  for (let az = 220; az > -320; az -= 72) x.fillRect(0, Z(az - 6), 1024, 12 * k);                                                    // 東西の道
  x.fillStyle = "#3a3c48"; x.fillRect(X(-26), Z(9), 52 * k, (70 - 9) * k);                                                         // ホールの前の広場
  x.fillStyle = "rgba(230,230,210,0.25)"; for (let az = 270; az > -320; az -= 9) x.fillRect(X(-0.3), Z(az), 0.6 * k, 4 * k);      // 真ん中の通りの白線
  return ctex(c);
}

export function buildCmA(w, A, { O, camAt }) {
  const FX = w.FX;
  // 雰囲気（空と光）。owbuild.js の MOODS に足す（読み込みの順の都合で、ここで足す）
  MOODS.cmMist = { top: "#9fb7c6", hor: "#dfe6e3", land: "#7d8f5c", sea: "#2f86c8", sun: 1.9, sunCol: "#fff1dc", hemi: 1.25, star: 0, home: 0, fog: 0.042 };
  MOODS.cmRidge = { top: "#2c78cf", hor: "#d8ecf6", land: "#8a9a5c", sea: "#2f86c8", sun: 2.6, sunCol: "#fff3dc", hemi: 1.2, star: 0, home: 0, fog: 0.021 };
  MOODS.cmHall = { top: "#0d0f24", hor: "#1b1a38", land: "#2a2a3a", sea: "#101c44", sun: 0.85, sunCol: "#e8e4ff", hemi: 1.15, star: 0, home: 0, fog: 0.006 };
  // 飛ぶあいだ（62→63）の空：夕方（雲海の上）→ 夜の街の上。最後にホールの中の光へ
  MOODS.cmDusk = { top: "#384784", hor: "#d89a7f", land: "#5d6a58", sea: "#3b4d92", sun: 1.7, sunCol: "#ffb27a", hemi: 1.0, star: 0.15, home: 0, fog: 0.007 };
  MOODS.cmNight = { top: "#060a1f", hor: "#1f2246", land: "#22303a", sea: "#12245a", sun: 0.75, sunCol: "#b8c6ff", hemi: 0.85, star: 1, home: 0, fog: 0.008 };
  MOODS.cmWing = { top: "#141826", hor: "#262a3a", land: "#3a3a40", sea: "#101c44", sun: 1.3, sunCol: "#ffe2c0", hemi: 1.7, star: 0, home: 0, fog: 0.006 };
  const DK = typeof window !== "undefined" && window.DECK ? window.DECK : {};
  const ridge = RIDGE03 === "auto" ? (DK.placeIds || []).includes(62) : !!RIDGE03;
  const at = (x, y, z) => new V3(O.x + x, O.y + y, O.z + z);
  const low = w.low, R = rng(1219);

  // ================================================================ 屋外（表紙の裏・61・62）
  const g = w.place(O.x, O.y, O.z, 0, { r: 1e7, only: [0, 61, 62] });
  // ---- 地形：谷（松とススキ）から尾根へ。登山道のまわり（|x|<5）は坂だけ
  { const ge = new THREE.PlaneGeometry(240, 240, 120, 120).rotateX(-PI / 2), p = ge.attributes.position, col = [], c = new THREE.Color(), cG = new THREE.Color("#7d8a4c"), cY = new THREE.Color("#c2a45e"), cR = new THREE.Color("#9a948a"), cD = new THREE.Color("#556b3e");
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i) - 40; p.setZ(i, z); const y = hgt(x, z); p.setY(i, y);
      const n = 0.5 + 0.5 * Math.sin(x * 0.7 + z * 0.4) * Math.sin(x * 0.23 - z * 0.9), rock = smooth((-z - 76) / 10) * (1 - smooth((Math.abs(x) - 9) / 6));
      c.copy(cG).lerp(cY, 0.25 + 0.55 * n).lerp(cD, 0.35 * smooth((z + 50) / 30) * (1 - n)).lerp(cR, rock * 0.75); col.push(c.r, c.g, c.b); }
    ge.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); ge.computeVertexNormals();
    const m = new THREE.Mesh(ge, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, flatShading: true, toneMapped: false })); m.receiveShadow = true; g.add(m); }
  // ---- 登山道（砂利の帯）：61 の足もとから尾根の先まで
  { const pts = [], col = [], idx = []; const tx = z => (z > 0 ? 0 : 0.7 * Math.sin(z * 0.07)) * (1 - smooth((-z - 70) / 14)) + (z < -84 ? -1.2 * smooth((-z - 84) / 14) : 0);
    const cl = new THREE.Color("#b9ab90"), cr = new THREE.Color("#c8bba0");
    for (let k = 0, z = 9; z >= -104; z -= 1, k++) { const x = tx(z), wd = 0.8 + 0.12 * Math.sin(z * 0.9); for (const s of [-1, 1]) { pts.push(x + s * wd, hgt(x + s * wd, z) + 0.035, z); col.push(...(s < 0 ? cl : cr).toArray()); }
      if (k) { const a = (k - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    const ge = new THREE.BufferGeometry(); ge.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3)); ge.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); ge.setIndex(idx); ge.computeVertexNormals();
    const m = new THREE.Mesh(ge, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide })); m.receiveShadow = true; g.add(m);
    // 木の段（坂の土どめ）。道の上に低く置く（カメラの道すじは地面から 1.72m 上）
    for (let z = -8; z > -80; z -= 5.5) { const x = tx(z); nc(box(g, 1.7, 0.08, 0.12, "#7a5a3c", x, hgt(x, z) + 0.02, z)); } }
  // ---- 松・ススキ・岩（谷の両側。登山道の帯 |x|<4 はカメラの通り道なので木を置かない）
  for (let i = 0; i < (low ? 70 : 190); i++) { const sx = R() < 0.5 ? -1 : 1, x = sx * (4.2 + Math.pow(R(), 1.4) * 44), z = 12 - R() * 86; pine(g, x, hgt(x, z) - 0.1, z, 0.9 + R() * 0.8, R); }
  for (let i = 0; i < (low ? 40 : 120); i++) { const sx = R() < 0.5 ? -1 : 1, x = sx * (1.6 + R() * 18), z = 10 - R() * 100; const t = grp(g, x, hgt(x, z), z); for (let k = 0; k < 5; k++) { const b = nc(cone(t, 0.05, 0.9 + R() * 0.5, M(R() < 0.5 ? "#d8c07a" : "#c4a862", { flat: true }), (R() - 0.5) * 0.4, 0, (R() - 0.5) * 0.4, 3)); b.rotation.set((R() - 0.5) * 0.6, 0, (R() - 0.5) * 0.6); } }
  for (let i = 0; i < (low ? 14 : 40); i++) { const sx = R() < 0.5 ? -1 : 1, x = sx * (2.4 + R() * 14), z = 8 - R() * 100; const s = 0.3 + R() * 0.9; ico(g, s, M(R() < 0.5 ? "#8f8a80" : "#a39d92", { flat: true }), x, hgt(x, z) + s * 0.3, z, 0).scale.y *= 0.6; }
  // ミヤマキリシマ（尾根の低い木。丸いかたまり）
  for (let i = 0; i < (low ? 20 : 60); i++) { const sx = R() < 0.5 ? -1 : 1, x = sx * (2.6 + R() * 16), z = -70 - R() * 34; const s = 0.35 + R() * 0.4; nc(sph(g, s, M(R() < 0.6 ? "#4d6b3a" : "#6b7a3e", { flat: true }), x, hgt(x, z) + s * 0.5, z)).scale.y *= 0.7; }

  // ---- 尾根の先の景色（霧の上）：雲海と、遠くの山（霧島の山並みのような形）。カメラの描く範囲（80m）の内側
  { const cm = M("#f6f7f8", { rough: 1 });
    for (let i = 0; i < (low ? 50 : 140); i++) { const a = -PI * 0.95 + R() * PI * 1.9, d = 22 + Math.pow(R(), 0.8) * 52, x = d * Math.sin(a), z = -90 - d * Math.cos(a);
      if (z > -66 && Math.abs(x) < 52) continue; if (hgt(x, z) > 10.5) continue; const s = 4 + R() * 7; const b = nc(sph(g, s, cm, x, 12.5 + R() * 1.8, z)); b.scale.y = s * 0.32; }
    const mt = (x, z, r, h, col) => { const t = grp(g, x, 0, z); const m = nc(cone(t, r, h, M(col, { flat: true }), 0, 0, 0, 9)); m.rotation.y = x; return t; };   // 平たい山（遠くは霧で薄い）
    // 雲海の続き（遠くの山の向こう。飛ぶあいだにこの上を越える。下の街を隠す）。62 からは描く範囲（80m）の外
    for (let i = 0; i < (low ? 45 : 130); i++) { const x = (R() - 0.5) * 320, z = -168 - R() * 104, s = 5 + R() * 7; const b = nc(sph(g, s, cm, x, 12.5 + R() * 2.5, z)); b.scale.y = s * 0.3; }
    mt(-30, -150, 30, 26, "#5d6b80"); mt(-2, -156, 28, 29, "#566579"); mt(26, -150, 26, 25, "#617087"); mt(50, -132, 24, 22, "#6b788c"); mt(-54, -130, 24, 21, "#6b788c"); }

  // ---- 61：足もとの平らな所（休む岩とザック・登山の杖）
  { const rest = grp(g, 3.6, 0, -1.2); rest.scale.setScalar(0.72); ico(rest, 0.75, M("#9a958b", { flat: true }), 0, 0.28, 0, 1).scale.set(1, 0.62, 0.85);
    const bp = grp(rest, -0.25, 0.62, -0.05, 0.4); box(bp, 0.34, 0.48, 0.22, "#c0392b", 0, 0, 0); box(bp, 0.3, 0.12, 0.2, "#8e2a20", 0, 0.48, 0); box(bp, 0.22, 0.18, 0.05, "#8e2a20", 0, 0.12, 0.12);
    for (const sx of [-1, 1]) { const st = cyl(rest, 0.012, 0.012, 1.25, "#2a2d33", 0.38 + sx * 0.06, 0, 0.35, 6); st.rotation.z = 0.22 * sx; st.rotation.x = -0.25; } }
  A(61, at(0, 0, 0), 0, "cmMist", { ux: 0, hz: -4, sway: 0.6 });
  A(0, at(0, 0, 0), 0, "cmMist", { ux: 0, hz: -4, sig: 1.35, pitch: 10, sway: 0.4 });   // 表紙の裏：同じ山道を約10度上から

  // ---- 62：尾根。日付の道しるべ3本（10/31・11/21・今）が尾根の先へ並び、山頂の岩に AURA
  if (ridge) {
    [[3.6, -92.5, 1.55], [4.3, -97, 1.6], [4.6, -102, 1.7]].forEach((q, i) => { signpost(g, q[0], hgt(q[0], q[1]) - 0.05, q[1], q[2], -0.3 - i * 0.15); });
  }
  // 山頂の岩と AURA（新03 がないときは 61 の右手前の岩）
  const rk = ridge ? { x: 1.4, z: -88.5 } : { x: 1.45, z: 3.0 }, rky = hgt(rk.x, rk.z), RH = 1.0;   // RH：岩の高さ（レンズがカメラの少し下に来る）
  const rock = grp(g, rk.x, rky, rk.z); cyl(rock, 0.36, 0.52, RH + 0.1, M("#8c877e", { flat: true }), 0, -0.1, -0.06, 7).rotation.y = 0.3;   /* 上が平らな岩（AURA を置く） */ ico(rock, 0.42, M("#a09a90", { flat: true }), 0.55, 0.12, 0.1, 0).scale.y = 0.6; ico(rock, 0.3, M("#8c877e", { flat: true }), -0.5, 0.05, 0.15, 0).scale.y = 0.6;
  const gw = ns(aura(rock, AS, 0, RH + 0.209 * AS + 0.002, 0.06, 0));   // 下の縁が岩の上に載る。正面（+z）がカメラのほう
  if (ridge) A(62, at(rk.x, 20, rk.z - 3), 0, "cmRidge", { ux: 0.72, hz: 3, sway: 0.4, port: { ox: 0, oy: -0.1 } });   // レンズを画面の右下（どの縦横比でも同じ所）に、3m 先に見る
  // レンズは山と空を映す暗いガラス（入口ではない）
  { const rt = reflTex(); gw.children[0].material = new THREE.MeshBasicMaterial({ map: rt, color: "#ffffff", toneMapped: false }); gw.children[8].material = new THREE.MeshBasicMaterial({ map: rt, color: "#e8eef4", toneMapped: false }); }

  // ================================================================ 会場（63・64）：雲海と山の向こうの夜の街にある大きなホール。中は XR Kaigi のエキスポステージに似た会場と、その右の袖
  // ホールの座標（m）：63 の立ち位置 (0,0,0)、カメラは (0,2.22,6)。会場の奥行き z -18〜8（8 の面＝正面の壁。カメラの道すじに開いた扉）
  const hostIds = [63, 64];
  const ng = w.place(O.x + HX, O.y + HY, O.z + HZ, 0, { r: 1e6, only: hostIds }), h = grp(ng);
  const nAt = (x, y, z) => at(HX + x, HY + y, HZ + z);
  const X0 = -11.5, X1 = 22.5, Y1 = 10, Z0 = -18, Z1 = 8, XW = 10;   // XW：会場と袖を分ける黒幕
  const DW = 3, DH = 4.6;   // 正面の扉の開口（x -DW〜DW、高さ 0〜DH）
  hallShell(h, X0, X1, Y1, Z0, Z1, DW, DH);
  hallOutside(h, X0, X1, Y1, Z0, Z1, DW, DH);
  // ---- 会場の床（客席）と、舞台
  { const f = nc(plane(h, XW - X0, Z1 - Z0, "#2b2a3a", (X0 + XW) / 2, 0, (Z0 + Z1) / 2)); f.rotation.x = -PI / 2; f.position.y = 0; f.receiveShadow = true;
    const fw = nc(plane(h, X1 - XW, Z1 - Z0, "#3a3633", (XW + X1) / 2, 0, (Z0 + Z1) / 2)); fw.rotation.x = -PI / 2; fw.position.y = 0; fw.receiveShadow = true;
    box(h, 15, 0.7, 6.4, "#1e1d2e", -0.5, 0, -14.2); box(h, 15.2, 0.04, 6.6, "#2c2a44", -0.5, 0.7, -14.2);   // 舞台（低い台）
    nc(box(h, 15.2, 0.06, 0.08, M("#7fe3c4", { e: 0.8 }), -0.5, 0.62, -10.92));                               // 舞台のふちの光
    // 奥の大きな画面（12/2 の登壇の背景を思わせる絵）と、両わきの縦長の光る板（XR Kaigi らしい紫〜水色）
    nc(plane(h, 10.4, 5.85, new THREE.MeshBasicMaterial({ map: screenTex(), toneMapped: false }), -0.5, 1.6, -17.3)); nc(box(h, 10.8, 6.25, 0.12, "#0b0b12", -0.5, 1.4, -17.42));
    for (const sx of [-1, 1]) { nc(plane(h, 2.2, 6.6, gradMat("#ff5fa2", "#5b3bd8"), -0.5 + sx * 6.9, 0.9, -17.2)); nc(plane(h, 0.5, 6.6, gradMat("#7fe3c4", "#3f86d8"), -0.5 + sx * 8.4, 0.9, -17.1)); }
    // 演台（右）と、天井のトラスとライト
    box(h, 0.7, 1.15, 0.5, "#e8e6f0", 4.4, 0.7, -12.4); box(h, 0.8, 0.06, 0.55, "#2c2a44", 4.4, 1.85, -12.4);
    nc(box(h, 18, 0.3, 0.3, "#3a3a46", -0.5, 8.0, -10.6)); nc(box(h, 18, 0.3, 0.3, "#3a3a46", -0.5, 8.0, -4));
    for (let i = 0; i < 7; i++) { const x = -8.5 + i * 2.65; nc(cyl(h, 0.16, 0.22, 0.42, "#202028", x, 7.55, -10.6, 10)); nc(sph(h, 0.13, M(i % 2 ? "#fff2c0" : "#cfe4ff", { e: 1.5 }), x, 7.52, -10.6)); }
    // 黒幕（舞台の両わきの袖幕）
    for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) nc(box(h, 0.35, 8.6, 0.12, i % 2 ? "#141320" : "#1b1a2a", -0.5 + sx * (7.9 + i * 0.32), 0, -11.2 - i * 0.04));
  }
  // ---- 客席（椅子の列と、座って聞く人）。真ん中に通路
  { const COLS = ["#58b7e8", "#ff7a59", "#7fe3c4", "#ffd23f", "#ff5fa2", "#b98fe6"], r2 = rng(42);
    for (let j = 0; j < 5; j++) for (let i = 0; i < 14; i++) { const x = -8.4 + i * 1.12 + (i >= 7 ? 1.3 : 0), z = -8.4 + j * 1.75; if (x > 8.6) continue;
      const c = grp(h, x, 0, z); box(c, 0.5, 0.06, 0.48, "#33324a", 0, 0.44, 0); box(c, 0.5, 0.42, 0.06, "#33324a", 0, 0.47, 0.24); box(c, 0.05, 0.44, 0.05, "#1b1b24", 0, 0, 0);
      if (r2() < 0.62) { cone(c, 0.2, 0.62, COLS[(i + j * 3) % 6], 0, 0.48, -0.02, 10); sph(c, 0.14, "#f3d9c0", 0, 1.22, -0.02); } } }
  // ---- 左の壁ぎわ：展示のブース（会場の横が展示エリア）
  for (let i = 0; i < 3; i++) { const z = -6 + i * 3.6, b = grp(h, -10.2, 0, z, PI / 2); box(b, 2.2, 0.74, 0.7, "#e8e6f0", 0, 0, 0); box(b, 0.7, 0.42, 0.04, "#17181c", -0.4, 0.95, -0.1); nc(plane(b, 0.64, 0.36, M(["#58b7e8", "#7fe3c4", "#ff9a5c"][i], { e: 0.6 }), -0.4, 0.98, -0.075));
    box(b, 0.8, 2.0, 0.05, ["#3b2f6e", "#22405e", "#5e2f4a"][i], 0.75, 0, 0.2); }
  // ---- 会場と袖を分ける黒幕（x=XW）。カメラの道すじ（z≒6）の所だけ幕が寄せてあって開いている
  { const zo = 3.3;   // 開口：z zo〜Z1、高さ 0〜3.4
    nc(box(h, 0.25, Y1 + 0.6, zo - Z0, "#101018", XW, -0.6, (Z0 + zo) / 2)); nc(box(h, 0.25, Y1 - 3.4, Z1 - zo, "#101018", XW, 3.4, (zo + Z1) / 2));
    for (let i = 0; i < 5; i++) nc(box(h, 0.34, 3.4, 0.16, i % 2 ? "#17161f" : "#1e1c28", XW + (i % 2 ? 0.1 : -0.1), 0, zo + 0.08 + i * 0.13)); }   // 寄せた幕のたまり
  // ---- 64：袖の制作机。モニター2台（左：スライド作成＝構成、右：htmlプレゼン＝見た目）
  let portalScreen = null; const chats = [];
  { const d = grp(h, 17.8 - 0.4, 0, 1.12); box(d, 2.3, 0.05, 0.85, "#6b5a48", 0.4, 0.72, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(d, 0.05, 0.72, 0.05, "#2a2a30", 0.4 + sx * 1.08, 0, sz * 0.36);
    const mon = (x, kind) => { const t = grp(d, x, 0.77, -0.12, kind ? -0.16 : 0.12), wd = 0.84, ht = wd * 9 / 16;
      box(t, 0.22, 0.015, 0.16, "#17181c", 0, 0, 0); box(t, 0.05, 0.15, 0.04, "#17181c", 0, 0, -0.04); box(t, wd + 0.04, ht + 0.04, 0.035, "#17181c", 0, 0.13, -0.02);   // 低い台（縦長の画面でも文字の箱にかからない高さ）
      const s = nc(plane(t, wd, ht, "#000000", 0, 0.15, 0.0005));                     // 入口になる画面の板（左）
      const ov = nc(plane(t, wd, ht, new THREE.MeshBasicMaterial({ map: chatTex(kind), transparent: true, opacity: 1, toneMapped: false }), 0, 0.15, 0.004));   // 画面に映るチャット（架空）
      chats.push(ov); return s; };
    portalScreen = mon(-0.05, 0); mon(0.86, 1);
    box(d, 0.5, 0.02, 0.16, "#d8d8dc", 0.4, 0.77, 0.22);   // キーボード
    const ch = grp(d, 0.4, 0, 0.8); box(ch, 0.5, 0.06, 0.5, "#2b2b33", 0, 0.46, 0); box(ch, 0.5, 0.6, 0.06, "#2b2b33", 0, 0.5, 0.24); cyl(ch, 0.03, 0.03, 0.46, "#555", 0, 0, 0, 6);
    // 袖の奥：機材ケース、奥の壁の非常口の緑の灯り
    box(h, 1.2, 0.8, 0.8, "#1c1c22", 12.2, 0, -2.5); box(h, 1.2, 0.8, 0.8, "#24242c", 12.2, 0.8, -2.5); box(h, 1.0, 1.1, 0.7, "#1c1c22", 20.5, 0, -1.2);
    nc(box(h, 0.6, 0.25, 0.04, M("#3fd07f", { e: 0.9 }), 18.5, 3.2, Z0 + 0.1)); }
  A(63, nAt(0, 0, 0), 0, "cmHall", { ux: 0, hz: -4, oy: -0.5, sway: 0.4, port: { ox: 0, oy: -0.5 } });   // 客席のうしろの少し高い所から
  A(64, nAt(17.8, 0, 0), 0, "cmWing", { ux: 0.7, hz: 1.4, oy: -0.5, sway: 0.4, port: { ox: 0, oy: -0.5 } });   // 机（モニター2台のあいだ）を画面の右に、5m 先に見る

  // ---- 夜の街（ホールのまわり）：低ポリのビル（窓の灯り）、道、真ん中の通りの街灯。63 とそこへ来る遷移のときだけ描く（62 からは見えない）
  { const c = w.place(O.x + HX, O.y + HY, O.z + HZ, 0, { r: 1e6, only: [63] }), r = rng(77);
    const gt = groundTex(), gm = new THREE.Mesh(new THREE.PlaneGeometry(600, 600).rotateX(-PI / 2), new THREE.MeshStandardMaterial({ map: gt, color: gt ? "#ffffff" : "#1e2130", roughness: 0.95, toneMapped: false }));
    gm.position.set(0, -0.03, -20); gm.receiveShadow = true; c.add(gm);   // 地面（ホールの床より 3cm 下）
    { const zt = 320, zb = 280, yt = -14 - HY, pts = [-300, yt, zt, 300, yt, zt, -300, -0.03, zb, 300, -0.03, zb], ge = new THREE.BufferGeometry();   // 山の地形の端（区画 z -160、y -14）から街の地面へ下る斜面（雲海の下。すき間をふさぐ）
      ge.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3)); ge.setIndex([0, 1, 2, 1, 3, 2]); ge.computeVertexNormals();
      c.add(new THREE.Mesh(ge, M("#2c3430", { flat: true }))); }
    // ビル：街区に並べる。真ん中の通り（カメラの降りてくる道）とホールのまわりはあける
    const N = low ? 110 : 280, tex = typeof document === "undefined" ? null : windowsTex();
    const im = new THREE.InstancedMesh(bldGeo(), new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: tex ? "#ffffff" : "#000000", emissiveIntensity: 0.85, roughness: 0.6, toneMapped: false }), N), d = new THREE.Object3D(), cc = new THREE.Color(), tops = [];
    let n = 0;
    for (let t = 0; t < 4000 && n < N; t++) {
      const x = (r() - 0.5) * 560, z = 200 - r() * 520, s = 12 + r() * 16, s2 = s * (0.6 + r() * 0.7), hh = 12 + r() * r() * 34;   // 高さは 46m まで（雲海の上を飛ぶあいだ、ビルの頭が目の高さより下：霧に沈んだ影が空に浮かない）
      if (Math.abs(x) < 26 + s / 2 && z > -40) continue;                                  // 真ん中の通りと広場
      if (x > -30 - s / 2 && x < 50 + s / 2 && z > -48 && z < 40) continue;               // ホールのまわり
      const dz = ((z - 4) % 72 + 72) % 72;
      if ([-230, -150, -70, 0, 80, 160, 240].some(ax => Math.abs(x - ax) < 8 + s / 2) || Math.min(dz, 72 - dz) < 8 + s2 / 2) continue;   // 道の上には置かない
      d.position.set(x, hh / 2, z); d.scale.set(s, hh, s2); d.updateMatrix(); im.setMatrixAt(n, d.matrix); im.setColorAt(n, cc.setHSL(0.6 + r() * 0.1, 0.22, 0.45 + r() * 0.3)); if (hh > 36) tops.push([x, hh, z]); n++;
    }
    im.count = n; im.castShadow = false; im.receiveShadow = false; c.add(im);
    for (const q of tops.slice(0, 14)) nc(sph(c, 0.5, M("#ff4a3a", { e: 2 }), q[0], q[1] + 0.6, q[2]));   // 高いビルの上の赤い灯り
    // 真ん中の通りの街灯（両側）と、広場の木
    const pole = M("#7d8396"), bulb = M("#ffe2a8", { e: 2 });
    for (let z = 16; z < 250; z += 18) for (const sx of [-1, 1]) { nc(cyl(c, 0.12, 0.16, 7, pole, sx * 11.5, 0, z, 6)); nc(box(c, 1.4, 0.12, 0.3, pole, sx * 10.9, 7, z)); nc(box(c, 0.6, 0.1, 0.3, bulb, sx * 10.5, 6.92, z)); }
    for (let i = 0; i < 10; i++) { const sx = i % 2 ? 1 : -1, z = 18 + (i >> 1) * 11; const t = grp(c, sx * 19, 0, z); nc(cyl(t, 0.15, 0.2, 2.2, "#4a3a2c", 0, 0, 0, 6)); nc(ico(t, 1.7, M("#24402e", { flat: true }), 0, 3.2, 0, 0)); }
  }
  // ---- 飛ぶあいだの地平の下の幕：カメラを中心にした下半分の球（描く範囲のすぐ内側）を、霧と同じ色で塗る。
  //      霧に沈んだ遠くの物の向こうに空の下半分（色が違う）が見えて、街が影絵のように浮くのを防ぐ。低く降りたら消す
  const skirtG = w.place(O.x, O.y, O.z, 0, { r: 1e7, only: [63] });
  const skirt = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 12, 0, TAU, PI / 2, PI / 2), new THREE.MeshBasicMaterial({ color: "#000000", side: THREE.BackSide, fog: false, transparent: true, depthWrite: false, toneMapped: false }));
  skirt.frustumCulled = false; skirt.visible = false; skirt.renderOrder = -50; skirtG.add(skirt);

  // ================================================================ つなぎ
  // 直線でカメラ（目）を動かす。縮尺が変わるときは縮尺に比例した速さ（入っていくほどゆっくり）。向きはそのまま（owfuri.js と同じ）
  const line = (S, e, W, tr) => {
    const SA = tr.SA, SB = tr.SB, CA = camAt(SA), CB = camAt(SB), sig = Math.exp(lerp(Math.log(SA.sig), Math.log(SB.sig), e)), f = Math.abs(SB.sig - SA.sig) < 1e-12 ? e : (sig - SA.sig) / (SB.sig - SA.sig);
    S.sig = sig; S.yaw = SA.yaw; S.pitch = lerp(SA.pitch, SB.pitch, e); S.o.copy(SA.o).lerp(SB.o, e); const C = CA.lerp(CB, f);
    S.p.copy(C).sub(new V3(-S.o.x, 1.72 - S.o.y, 6 - S.o.z).multiplyScalar(sig).applyAxisAngle(new V3(0, 1, 0), S.yaw)); };
  // 表紙→61：表紙が崩れたとき、裏にはもう山道と文字。少し上から、山道の立ち位置へ滑らかに降りる
  FX["0>61"] = { dur: 2200, hop: 0, m0: 0, m1: 1 };
  { const ua = w.uiAlpha.bind(w); w.uiAlpha = idx => { const tr = w.tr; if (tr && tr.F === 0 && tr.T === 61 && idx === tr.kT) return 1; return ua(idx); }; }   // 表紙の板の裏の 61 の文字は、崩れはじめた時点でもうある（後から出さない）
  // 61→62：登山道をまっすぐ登る。霧を抜けると景色が開ける
  FX["61>62"] = { uiWorld: 1, hop: 0, dur: 3400, cam: line, m0: 0.3, m1: 0.6 };
  // 山なりに飛んで会場へ（62→63、新03がないときは 61→63）。向きは変えない。横はまっすぐ（行き過ぎない）、高さは斜め上へ上がって
  // いちばん高い所（PEAK）で雲海と山を越え、斜め下へ降りてホールの扉の高さで水平になる。飛ぶあいだは世界を縮めて（sig）遠くまで描き、
  // 霧は世界の距離（m）で決める（描く範囲の端の物が急に出てこない）。空は夕方→夜→ホールの中の光
  let flySt = null;
  const flyY = (f, yA, yB) => { const P = O.y + PEAK, a = 0.4; return f < a ? yA + (P - yA) * (1 - (1 - f / a) * (1 - f / a)) : yB + (P - yB) * (1 - smooth((f - a) / (1 - a))); };
  const fly = (S, e0, W, tr) => {
    const e = smooth(W.u ?? e0);   // 進み方は smoothstep（いつもの3次よりゆるやか：山を越える所と、扉へ降りる所に時間を残す）
    const SA = tr.SA, SB = tr.SB, CA = camAt(SA), CB = camAt(SB), C = CA.clone().lerp(CB, e); C.y = flyY(e, CA.y, CB.y);
    const dA = C.distanceTo(CA), dB = C.distanceTo(CB), sig = 1 + 7 * Math.min(smooth(dA / 50), smooth((dB - 6) / 50));
    S.sig = sig; S.yaw = SA.yaw; S.pitch = lerp(SA.pitch, SB.pitch, e); S.o.copy(SA.o).lerp(SB.o, e);
    S.p.copy(C).sub(new V3(-S.o.x, 1.72 - S.o.y, 6 - S.o.z).multiplyScalar(sig).applyAxisAngle(new V3(0, 1, 0), S.yaw));
    flySt = { e, sig, dA, dB, C, cityH: C.y - (O.y + HY) };
  };
  const flyFx = start => (u, W) => {
    const st = flySt; if (!st) return; const e = st.e;
    const K = [[0, start], [0.06, start], [0.3, "cmDusk"], [0.62, "cmNight"], [0.9, "cmNight"], [1, "cmHall"]];
    let i = 0; while (i < K.length - 2 && e > K[i + 1][0]) i++;
    W.applyMood(MOODS[K[i][1]], MOODS[K[i + 1][1]], smooth((e - K[i][0]) / (K[i + 1][0] - K[i][0])));
    // 霧（世界の m で）：尾根を離れるとすぐ晴れて雲海と遠くが見え、街の上で夜のもやが少しかかり、ホールの中の濃さで着く
    let fw = lerp(MOODS[start].fog, 0.004, smooth(st.dA / 45));
    fw = Math.max(fw, lerp(0.004, MOODS.cmNight.fog, smooth((e - 0.35) / 0.3)));
    fw = lerp(fw, MOODS.cmHall.fog, smooth((e - 0.9) / 0.1));
    const g = smooth((st.dB - 8) / 10);   // 扉の手前（正面の壁で前が全部ふさがる所）までは、描く範囲（80m×sig）の端が霧に沈む濃さより薄くしない
    W.mood.fog = Math.max(fw, g * 0.021 / st.sig) * st.sig;
    const k = smooth(u / 0.08) * smooth(1 - (u - 0.92) / 0.08) * smooth((st.cityH - 14) / 22);   // 出だしと着く前はなし（62 の見え方を変えない）。街の上 14〜36m で消える
    skirt.visible = k > 0.002; skirt.material.opacity = k; skirt.material.color.copy(W.mood.horC);
    skirt.position.copy(st.C).sub(skirtG.position); skirt.scale.setScalar(0.9 * 80 * st.sig);
  };
  { const fx = flyFx(ridge ? "cmRidge" : "cmMist"); FX[(ridge ? 62 : 61) + ">63"] = { uiWorld: 1, hop: 0, dur: 4800, cam: fly, fx: (u, W, tr, end) => { if (end) { skirt.visible = false; return; } fx(u, W, tr); } }; }
  // 63→64：高さを変えず右へまっすぐ。寄せてある黒幕の開いた所を通って袖へ
  FX["63>64"] = { uiWorld: 1, hop: 0, dur: 2600, cam: line, m0: 0.35, m1: 0.4 };
  // 64→65：左のモニター（スライド作成）の画面に入る。入る前はチャットの画面のまま。寄っていく途中でチャットが薄れ、65 の世界が映る
  const P = w.makePortal(portalScreen, [], 65, {});   // 止まっているあいだは描かない（host なし）＝次の世界を先に見せない
  FX["64>65"] = { type: "PORTAL", portal: P, dur: 3200, fx: u => { const k = 1 - smooth((u - 0.18) / 0.3); chats[0].material.opacity = k; chats[0].visible = k > 0.002; } };
  w.cmA = { ridge, nAt, hgt: (x, z) => O.y + hgt(x - O.x, z - O.z), flyY, O: O.clone(), H: at(HX, HY, HZ), PEAK };   // 確認用
}

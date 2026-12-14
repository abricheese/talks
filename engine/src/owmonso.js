// もんそ（2026-12-10）のページのための場所。12/10 本人「3D空間は、内容に合うイラストを置く代わり。内容と関係ない空間はノイズ」：
// ページごとに、そのページの中身を表す簡単な立体だけを置く（文字・ロゴは置かない。写真と文字が主役で、背景は控えめ）。
// 12/10 本人の指摘でまるごと作り直し：
//   ・上に浮いた部屋はやめる。東京の街のうしろに実際に建っている建物の中に、ぜんぶの部屋がある（05 から、まっすぐ近づいて正面の開口から入る）
//   ・次のページの中身を、前のページで先に見せない（部屋ごとに仕切りの壁。画面・ポスター・レンズにも次のページは映さない）
//   ・同じ絵を続けない（部屋ごとに壁と床の色、置くものを変える）
//   ・06→07 は壁のポスターに近づく／11→12 は舞台のスクリーンに寄る／12→13 は引くと舞台の人がメガネをかけている／
//     13→14 はそのレンズの中へ／14→15 は壁の画面の中へ（どれも、その先は壁の向こうに前からある部屋）
import * as THREE from "three";
import { V3, PI, TAU, RAD, lerp, smooth, M, box, cyl, cone, sph, ico, tor, disc, plane, grp, cloud, desk, chair, monitor, beam, tree, lantern, nobori } from "./owkit.js";
import { TOKYO } from "./owbuild.js";
import { buildFuriTown } from "./owfuri.js";
import { SplatMesh } from "@sparkjsdev/spark";

const COLS = ["#58b7e8", "#ff7a59", "#7fe3c4", "#ffd23f", "#ff5fa2", "#b98fe6"];
const keepY = o => { o.userData.y0 = o.position.y; return o; };
const bob = (o, t, amp = 0.08, T = 5, ph = 0) => { o.position.y = o.userData.y0 + amp * Math.sin(TAU * t / T + ph); };
function pawn(g, x, z, col = "#58b7e8", s = 1) { const p = grp(g, x, 0, z); cone(p, 0.2 * s, 0.9 * s, col, 0, 0, 0, 12); sph(p, 0.15 * s, "#f3d9c0", 0, 1.0 * s, 0); return p; }

/** XREAL AURA（参考：XREAL 公式の製品ページの写真と説明）。黒い太めのサングラス型。濃い色のレンズ、上の縁が太い、
 *  正面にカメラが3つ（両端と、鼻の上）、太いつる。s: 横幅(m)。原点はレンズの真ん中。puck=true で、ケーブルと手のひら大の本体（丸いタッチパッド）も */
function aura(g, s, x, y, z, ry = 0, puck = false) {
  // 12/10 本人の写真に合わせる：つや消しのグレーの細いフレーム、黒いレンズ、両端の上とブリッジにカメラ、本体は銀色の角の丸い板
  const t = grp(g, x, y, z, ry), F = M("#6a6c73", { rough: 0.55, metal: 0.35 }), D = "#17181c", L = M("#121a24", { op: 0.72, rough: 0.15 }), nc = o => { o.castShadow = false; return o; };
  for (const sx of [-1, 1]) {
    nc(box(t, 0.4 * s, 0.3 * s, 0.02 * s, L, sx * 0.24 * s, -0.17 * s, 0));                     // レンズ
    box(t, 0.46 * s, 0.05 * s, 0.045 * s, F, sx * 0.24 * s, 0.125 * s, 0);                      // 上の縁
    box(t, 0.44 * s, 0.028 * s, 0.04 * s, F, sx * 0.24 * s, -0.195 * s, 0);                     // 下の縁
    box(t, 0.03 * s, 0.34 * s, 0.045 * s, F, sx * 0.455 * s, -0.19 * s, 0);                     // 外の縁
    box(t, 0.028 * s, 0.3 * s, 0.04 * s, F, sx * 0.035 * s, -0.17 * s, 0);                      // 内の縁
    box(t, 0.04 * s, 0.07 * s, 0.66 * s, D, sx * 0.48 * s, 0.09 * s, -0.33 * s);                // つる
    box(t, 0.04 * s, 0.12 * s, 0.16 * s, D, sx * 0.48 * s, -0.02 * s, -0.6 * s);                // つるの先（耳にかかるところ）
    nc(sph(t, 0.02 * s, M("#0c0d10", { rough: 0.15, metal: 0.5 }), sx * 0.435 * s, 0.148 * s, 0.026 * s));   // 両端の上のカメラ
  }
  box(t, 0.11 * s, 0.085 * s, 0.06 * s, D, 0, 0.085 * s, 0);   /* 縁より少し厚く（面が重ならない） */                                    // ブリッジ（黒い部分）
  nc(sph(t, 0.02 * s, M("#0c0d10", { rough: 0.15, metal: 0.5 }), 0, 0.128 * s, 0.026 * s));     // ブリッジのカメラ
  if (puck) {
    const c = M("#2a2d33"); nc(cyl(t, 0.012 * s, 0.012 * s, 0.62 * s, c, -0.48 * s, -0.6 * s, -0.66 * s, 6));   // つるの先から下へのケーブル
    const pk = grp(t, -0.2 * s, -0.63 * s, -0.5 * s), SV = M("#cfd2d8", { rough: 0.35, metal: 0.5 }), pw = 0.3 * s, pd = 0.6 * s, pr = 0.07 * s, ph = 0.04 * s;
    box(pk, pw - 2 * pr, ph, pd, SV, 0, 0, 0); box(pk, pw, ph, pd - 2 * pr, SV, 0, 0, 0);       // 銀色の角の丸い板（コンピューティングユニット）
    for (const a of [-1, 1]) for (const b of [-1, 1]) cyl(pk, pr, pr, ph, SV, a * (pw / 2 - pr), 0, b * (pd / 2 - pr), 16);
    nc(box(pk, 0.035 * s, 0.004 * s, 0.014 * s, "#0c0d10", 0, ph, -pd / 2 + 0.07 * s));         // 端の小さな穴
    nc(box(pk, 0.012 * s, 0.012 * s, 0.3 * s, c, -0.13 * s, 0.01 * s, -0.42 * s));
  }
  return t;
}
/** ELF-MN1（参考：ソニー公式の製品ページと紹介記事）。6型の小さな縦長の板（本体 幅77×高さ154mm、表示 68×136mm＝1:2。ソニー公式の主な仕様）。目立たない暗い色の本体、画面の上に視線を見るセンサー、
 *  透明なアクリルの台。画面の手前に、小さなキャラクターが浮き出て見える。wd: 画面の横幅(m)。画面の板を返す */
function elfMN(g, wd, x, y, z, ry = 0, w = null) {
  const t = grp(g, x, y, z, ry), h = wd * 2, A = M("#cfe6f2", { op: 0.32, rough: 0.1 }), nc = o => { o.castShadow = false; return o; };
  nc(box(t, wd * 0.8, 0.05 * wd, wd * 0.5, A, 0, 0, 0)); const up = nc(box(t, wd * 0.5, h * 0.75, 0.04 * wd, A, 0, 0.04 * wd, -0.12 * wd)); up.rotation.x = -0.35;   // 透明な台と、うしろの支え
  const b = grp(t, 0, 0.06 * wd, 0.06 * wd); b.rotation.x = -0.436;   // 推奨の設置角度 25°
  box(b, wd * 1.13, h * 1.13, 0.055 * wd, "#2a2d33", 0, 0, -0.03 * wd);   // 本体 77×154mm、表示 68×136mm（1:2）                 // 本体（細い縁）
  const sc = plane(b, wd, h, M("#0f2a3a", { e: 0.7 }), 0, 0.065 * h, 0.002); sc.castShadow = false;
  box(b, 0.3 * wd, 0.035 * wd, 0.03 * wd, "#17181c", 0, h * 1.13, -0.02 * wd); for (const sx of [-1, 1]) nc(sph(b, 0.011 * wd, M("#6b2a2a", { e: 0.6 }), sx * 0.09 * wd, h * 1.13 + 0.018 * wd, 0));   // 上のセンサー
  // 浮き出る中身：小さなキャラクター（丸い頭と体）と、まわりの星
  const ch = keepY(grp(b, 0, 0.5 * wd, 0.2 * wd)); cone(ch, 0.11 * wd, 0.26 * wd, M("#ff5fa2", { e: 0.3 }), 0, 0, 0, 14); sph(ch, 0.09 * wd, M("#ffe2c8", { e: 0.25 }), 0, 0.33 * wd, 0); for (const sx of [-1, 1]) cone(ch, 0.035 * wd, 0.09 * wd, M("#ff5fa2", { e: 0.3 }), sx * 0.06 * wd, 0.39 * wd, 0, 8);
  const st = [[-0.3, 1.2, 0.1, "#ffd23f"], [0.32, 0.4, 0.26, "#7fe3c4"], [0.26, 1.35, 0.05, "#58b7e8"]].map(q => keepY(ico(b, 0.045 * wd, M(q[3], { flat: true, e: 0.4 }), q[0] * wd, q[1] * wd, q[2] * wd, 0)));
  if (w) w.idles.push(tt => { if (!g.visible) return; bob(ch, tt, 0.02 * wd, 3.5); ch.rotation.y = 0.5 * Math.sin(TAU * tt / 6); st.forEach((o, i) => { bob(o, tt, 0.025 * wd, 4 + i, i * 2); o.rotation.y = tt * (0.6 + 0.2 * i); }); });
  t.userData.screen = sc; return t;
}
/** 床（上の面だけ。下や外から来るとき、床の裏が画面をふさがない） */
function floorC(g, L, D, x, z, col = "#b98f62", y = 0) { const m = plane(g, L, D, col, x, 0, z); m.position.y = y; m.rotation.x = -PI / 2; m.castShadow = false; m.receiveShadow = true; return m; }
/** 1つの部屋：x0〜x1 の床、奥の壁、左右の仕切り（となりの部屋の中身を見せない）、明かり。手前は z1 まで（カメラは z=6 の外に立つ） */
function room(g, x0, x1, wall, flr, { z1 = 4.5, side = null, lamp = "#ffe7a8", zf = 7.2, hole = null, sides = [1, 1] } = {}) {
  const L = x1 - x0, cx = (x0 + x1) / 2;
  floorC(g, L, zf + 7.2, cx, (zf - 7.2) / 2, flr);
  if (!hole) box(g, L, 7.5, 0.2, wall, cx, 0, -7.2);
  else { const [a, b, c, d] = hole; box(g, a - x0, 7.5, 0.2, wall, (a + x0) / 2, 0, -7.2); box(g, x1 - b, 7.5, 0.2, wall, (b + x1) / 2, 0, -7.2); box(g, b - a, c, 0.2, wall, (a + b) / 2, 0, -7.2); box(g, b - a, 7.5 - d, 0.2, wall, (a + b) / 2, d, -7.2); }   // 奥の壁に開口（スクリーンの向こうは本当の空間）
  [x0, x1].forEach((x, i) => { if (sides[i]) box(g, 0.24, 7.5, z1 + 7.2, side || wall, x, 0, (z1 - 7.2) / 2); });   // となりの部屋と同じ面に壁を二重に置かない（ちらつきのもと）
  if (lamp) for (let x = x0 + 3; x < x1 - 1; x += 5) { const s = cone(g, 0.32, 0.28, M(lamp, { e: 1 }), x, 4.6, -3.4, 16); s.castShadow = false; cyl(g, 0.01, 0.01, 2.6, "#17181c", x, 4.85, -3.4, 4); }
}
/** ページの主役を置く組：登壇者（x=0 あたり）のすぐ右、文字の左に見える場所へ。少し大きく */
const pl = (g, x) => { const p = grp(g, x + 0.5, 0, -4); p.scale.setScalar(1.3); return p; };
const plinth = (g, x, z, r = 0.7, h = 0.9, col = "#f3efe4") => cyl(g, r, r * 1.05, h, col, x, 0, z, 28);

const MONSO_H = new V3(22, 4.5, -42);

export function buildMonso(w, A) {
  const FX = w.FX, T = TOKYO, item = w.item || ((id, o) => o);
  // 12/15 振り返り会（ns furikaeri1215）：同じ建物を使い、07（AURA）は 06 の ELF と同じ部屋の右に、同じ向きで置く（12/13 本人「そのまま右に横にスライド」）
  const FURI = typeof window !== "undefined" && window.DECK && window.DECK.ns === "furikaeri1215";
  if (FURI) { w.uiAll = true; w.personStay = true; }   // 12/14からの決まり：まだ来ていないページの文字と写真は出さない・登壇者は行き先に最初から立っている
  const H = T.clone().add(MONSO_H), ALL = [30, 31, 32, 33, 34, 35, 37, 38, 39, 40, 41, 42, 43, 50, 51, 52, 53, 54, 55, 56];
  const camAt = S => new V3(-S.o.x, 1.72 - S.o.y, 6 - S.o.z).multiplyScalar(S.sig).applyAxisAngle(new V3(0, 1, 0), S.yaw).add(S.p);   // その見え方のときの目の位置（世界の座標）
  const g = w.place(H.x, H.y, H.z, 0, { r: 1e7, only: [5, ...ALL] }), at = (x, y = 0, z = 0) => new V3(H.x + x, H.y + y, H.z + z);
  const OUT = "#4b4560";
  // ---- 05：会場写真の右下の地面に、ブースの3Dスキャン（本人のスキャン。05 の空間に最初から置く。文字は足さない）。
  //      読み込みは w.lazy（表紙のうちから先読み・05 とその前後のつなぎのあいだだけ描く）。画面の幅が変わっても写真の右に来るよう、横の位置は毎フレーム合わせる。Aura では出さない（映像の板をふさがないように）
  if (!(typeof location !== "undefined" && /aura/.test(location.pathname)) && !globalThis.__NOSPLAT) {
    const SD = 7, SF = 0.34, P5 = T.clone().add(new V3(0, 0, -9)), so = grp(g, P5.x - H.x, -H.y, P5.z + 6 - SD - H.z), turn = grp(so); so.scale.setScalar(0.26); so.userData.face = turn;
    const TAN19 = Math.tan(19 * RAD), put = () => { const v = w.view, a = v && v.aspect ? v.aspect : 16 / 9; so.position.x = P5.x - H.x - w.hx(-11) + SF * SD * TAN19 * a; const r = so.userData.rec, tr = w.tr; if (r && r.fade === 0 && r.o.isInitialized !== false && w.id !== 5 && !(tr && (tr.F === 5 || tr.T === 5))) { r.fade = null; r.o.opacity = 1; } };   // 05 を開いているあいだに読み終わったら、ふわっと出す（ほかのページで読み終わっていれば、最初からそこにある）
    put(); w.idles.push(put);
    const make = late => { try { const m = new SplatMesh({ url: new URL("../monso-20261210/booth-scan-lite.spz", document.baseURI).href }); m.position.set(-0.65, -7.0, -27.9); turn.add(m); const rec = { o: m, id: 5, fade: 0 }; m.opacity = 0; so.userData.rec = rec; w.scans.push(rec); m.traverse(q => q.layers.enable(2)); } catch (e) { console.warn("splat", e); } };
    w.lazy[5] = () => { if (!w.low) make(false); else w.scanLater.push({ id: 5, make: () => make(true) }); };
  }
  // ---- 建物の外側（05 の時点から街のうしろに建っている）。部屋はビルの途中の階にあり、上にも階が続く
  const sub = (x, y, z, deg) => { const th = deg * RAD, c = Math.cos(th), sn = Math.sin(th); return { g: grp(g, x, y, z, th), at: (a = 0, b = 0, d = 0) => at(x + a * c + d * sn, y + b, z - a * sn + d * c) }; };
  const nc = o => { o.castShadow = false; return o; };
  nc(box(g, 27.4, 8, 15.4, OUT, 4.5, -8.04, 0)); nc(box(g, 32, 8, 25.4, OUT, 34.2, -8.04, 4.5));                       // 下の階（地面まで）
  for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) nc(box(g, 2.2, 1.1, 0.06, M("#ffe7a8", { e: 0.9 }), -6.5 + i * 3.6, -7 + j * 2.3, 7.72));   // 下の階の窓の灯り
  box(g, 27.4, 3.0, 0.3, OUT, 4.5, 4.5, 7.55); box(g, 3.2, 4.5, 0.3, OUT, -7.6, 0, 7.55); box(g, 12.2, 4.5, 0.3, OUT, 12.1, 0, 7.55);   // 正面：大きな窓の開口（x -6〜6、高さ4.5）のまわり
  box(g, 0.3, 7.5, 15.3, OUT, -8.15, 0, -0.1); box(g, 0.3, 7.5, 3.2, OUT, 18.1, 0, 5.95);
  floorC(g, 26, 3.4, 5, 5.8, "#8d99a6");
  nc(box(g, 27.4, 0.3, 15.4, OUT, 4.5, 7.5, 0)); nc(box(g, 27.4, 7.6, 0.3, OUT, 4.5, 7.8, 7.55)); nc(box(g, 0.3, 7.6, 15.4, OUT, -9.05, 7.8, 0)); nc(box(g, 27.4, 7.6, 0.3, OUT, 4.5, 7.8, -7.55));   // 2階ぶんの外壁
  nc(box(g, 27.4, 10, 15.4, OUT, 4.5, 15.4, 0));                                                                           // さらに上の階
  for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) nc(box(g, 2.2, 1.1, 0.06, M("#ffe7a8", { e: 0.9 }), -6.5 + i * 3.6, 8.6 + j * 2.4, 7.74));
  floorC(g, 32, 25, 34.2, 4.5, "#6f675c", -0.03);                                                                           // 奥の棟の床
  nc(box(g, 0.3, 15.4, 25.4, OUT, 50.3, 0, 4.5)); nc(box(g, 32, 15.4, 0.3, OUT, 34.2, 0, -8.15)); nc(box(g, 32, 15.4, 0.3, OUT, 34.2, 0, 17.15)); nc(box(g, 32, 1, 25.4, OUT, 34.2, 15.4, 4.5));   // 奥の棟の外壁と屋根

  // ================================================================ 1列目（正面から入った階。右へ進む）
  // ---- 部屋1（30・31）：ELF-MN1 の展示。奥の壁に、もくもく会のポスター（07 はそこへ近づく）
  room(g, -8, 18, "#dfe6ea", "#8d99a6", { zf: 4.2, z1: -3, sides: [1, 0] });
  { const p = pl(g, 0); plinth(p, -0.9, 0, 0.95, 1.25, "#f6f7f9"); elfMN(p, 0.8, -0.9, 1.25, 0, 0.1, w);
    for (const sx of [-1, 1]) beam(p, 0.9, 5, "#eaf6ff", -0.9 + sx * 0.5, 5.6, 0.1, 0.05);
    pawn(p, 0.25, 1.4, COLS[0]); pawn(p, -2.3, 1.1, COLS[3], 0.9);
    A(30, at(0), 0, "room", { hz: -4 }); }
  if (!FURI) { const url = (typeof window !== "undefined" && window.DECK && window.DECK.poster07) || "", PW = 3.6, PH = PW * 371 / 660, px = 12.9, py = 2.3;   // 縦横比は画像のまま（660×371）
    box(g, PW + 0.16, PH + 0.16, 0.05, "#17181c", px, py - PH / 2 - 0.08, -7.07);
    const mat = new THREE.MeshBasicMaterial({ color: "#f4f1ea", toneMapped: false }), po = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), mat); po.position.set(px, py, -7.03); g.add(po);
    if (url) new THREE.TextureLoader().load(url, tx => { tx.colorSpace = THREE.SRGBColorSpace; mat.map = tx; mat.color.set("#ffffff"); mat.needsUpdate = true; }, undefined, () => {});
    // 31：ポスターの前まで寄ったところ。ポスターは文字の下に、切れずに見える
    A(31, at(px, py + 0.17, -3.23), 0, "room", { hz: 6 }); }
  // ---- 部屋2（32）：XREAL AURA の展示ブース。台の上の大きなメガネと本体、見えている板、受賞のトロフィー
  const b2 = sub(23, 0, -3.7, -90);   // 07 から右へ振り向いた先（同じ階）
  room(b2.g, -4.2, 8, "#f2f3f5", "#2f6fb5", { zf: 4.8, hole: [2.2, 7.2, 0, 4.2] });
  if (FURI) for (let i = 0; i < 4; i++) nc(box(b2.g, 0.36, 4.2, 0.1, i % 2 ? "#7a2233" : "#8f2a3d", [2.42, 2.76, 6.64, 6.98][i], 0, -7.12));   // 振り返り会：幕は両脇に寄せてある（カメラが布を突き抜けない）
  else for (let i = 0; i < 5; i++) nc(box(b2.g, 1.02, 4.2, 0.04, i % 2 ? "#7a2233" : "#8f2a3d", 2.7 + i * 1.0, 0, -7.12)); box(b2.g, 5.3, 0.14, 0.14, "#3a2418", 4.7, 4.2, -7.1);   // 奥の壁の出入口にかかる幕（08→09 はここをくぐる）
  // 07（AURA）の展示：12/14 振り返り会では、06 の ELF と同じ部屋の右（同じ向き）に置く。もんそではブース（部屋2）に置く
  const boothAura = p => { box(p, 4.6, 3.3, 0.12, "#ffffff", -1.0, 0, -2.2); box(p, 4.6, 0.5, 0.14, "#2f6fb5", -1.0, 3.3, -2.2);   // ブースの背の板と、上の帯
    for (const sx of [-1, 1]) cyl(p, 0.05, 0.05, 4.0, "#aeb6c2", -1.0 + sx * 2.4, 0, -2.2, 8); cyl(p, 0.05, 0.05, 4.8, "#aeb6c2", -1.0, 4.0, -2.2, 8).rotation.z = PI / 2;
    box(p, 2.6, 1.0, 0.9, "#ffffff", -1.0, 0, -0.2); box(p, 2.6, 0.06, 0.9, "#2f6fb5", -1.0, 1.0, -0.2);                          // 展示の台
    const gl = keepY(aura(p, 1.5, -0.7, 2.2, -0.1, 0.3, true));
    const pan = [[-1.9, 2.75, 0.85, 0.5, 0.32, "#7fe3c4"], [-1.0, 3.0, 1.0, 0.66, 0.38, "#58b7e8"], [-0.2, 2.6, 0.8, 0.44, 0.28, "#ffd23f"]].map(q => { const m = box(p, q[3], q[4], 0.015, M(q[5], { e: 0.5, op: 0.7 }), q[0], q[1], q[2]); m.castShadow = false; m.rotation.y = 0.3; return keepY(m); });
    if (w.mkTrophy) { plinth(p, 0.35, 0.9, 0.3, 0.8, "#e4ddcc"); const tr = grp(p, 0.35, 0.8, 0.9); w.mkTrophy(tr); tr.scale.setScalar(0.6); w.idles.push(t => { tr.rotation.y = t * 0.5; }); }
    pawn(p, -2.4, 1.2, COLS[2]); pawn(p, -1.7, 1.6, COLS[4], 0.9);
    w.idles.push(t => { if (!g.visible) return; bob(gl, t, 0.04, 5); gl.rotation.y = 0.3 + 0.2 * Math.sin(TAU * t / 9); pan.forEach((m, i) => bob(m, t, 0.04, 4 + i, i * 2)); });
    };
  { if (!FURI) { const p = pl(b2.g, 0); boothAura(p); }
    A(32, b2.at(0, 0, 0), -90, "room", { hz: -4, port: { ox: -4.7, oy: -1 } }); }
  if (FURI) {
    // ---- 07（50）：部屋1の右の区画。仕切り（x=11）の向こうに AURA の展示。06 からは仕切りに隠れて見えない。右の壁（x=18.15）は手前を空けて、07→08 で振り向いて通る
    nc(box(g, 0.24, 7.5, 6.2, "#dfe6ea", 11.0, 0, -4.1));            // 仕切り（z -7.2〜-1）
    nc(box(g, 0.24, 7.5, 8.2, "#dfe6ea", 18.15, 0, -3.1));           // 右の壁（z -7.2〜1.0）。ここから手前（z 1〜4.35）が、ブース側への出入口
    const p = grp(g, 13.94, 0, -4.4); p.scale.setScalar(0.8); boothAura(p);
    A(50, at(13.1, 0, -3), 0, "room", { hz: -1, port: { ox: -3.3, oy: -1 } });
  }
  // ---- 部屋3（33）：鹿児島からの2つの登壇。手前の舞台と、奥の高い舞台（それぞれ話す人・演台・うしろの明るい板・聞く人）
  const b3 = sub(41, 0, -3.7, -90);   // 幕の向こうの広間（吹き抜け）
  room(b3.g, -4.2, 8, "#3b3158", "#5a4a3a", { lamp: null });
  { const p = pl(b3.g, 0);
    [[-1.6, 0.4, 0.15, COLS[1], 0.22], [-0.7, -2.3, -0.1, COLS[2], 1.7]].forEach((q, k) => { const s = grp(p, q[0], 0, q[1], q[2]); cyl(s, 1.2, 1.25, q[4], "#241c3c", 0, 0, 0, 32);
      box(s, 1.9, 1.15, 0.06, M("#f4ead6", { e: 0.35 }), 0, q[4] + 1.0, -0.95); box(s, 0.36, 0.8, 0.28, "#8a6a48", 0.55, q[4], 0.2); const sp = pawn(s, -0.1, 0.15, q[3]); sp.position.y = q[4];
      beam(s, 0.7, 4.2, "#fff2c0", -0.1, q[4] + 4.2, 0.15, 0.06);
      if (!k) for (let i = 0; i < 3; i++) pawn(s, -0.9 + i * 0.65, 1.75 + (i % 2) * 0.3, COLS[(i + 3) % 6], 0.8); });
    A(33, b3.at(0, 0, 0), -90, "room", { hz: -4, port: { ox: -4.7, oy: -1 } }); }
  // ---- 部屋4（34）：Xのポストまとめ。あちこちから飛んできたポストの札が、1枚の板に集まって並ぶ
  const b4 = sub(41, 7.6, -3.7, -90);   // 広間の上の中2階（09→10 は吹き抜けをまっすぐ上がる。床は手前で切れていて、カメラは床を通らない）
  room(b4.g, -4.2, 8, "#cfe3ee", "#b98f62", { zf: 3 });
  { const p = pl(b4.g, 0), bx = -0.95; box(p, 3.0, 2.5, 0.08, "#f6ecd6", bx, 0.9, -0.6); box(p, 3.2, 0.12, 0.14, "#8a6a48", bx, 3.4, -0.6); box(p, 3.2, 0.12, 0.14, "#8a6a48", bx, 0.8, -0.6);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const c = box(p, 0.6, 0.44, 0.03, (i + j) % 3 ? "#ffffff" : "#d8ecfb", bx - 1.08 + i * 0.72, 1.05 + j * 0.56, -0.54); c.castShadow = false; box(p, 0.1, 0.1, 0.035, COLS[(i * 2 + j) % 6], bx - 1.3 + i * 0.72, 1.35 + j * 0.56, -0.535).castShadow = false; }
    const fly = [...Array(6)].map(() => { const c = box(p, 0.5, 0.33, 0.02, M("#ffffff", { e: 0.2 }), 0, 0, 0); c.castShadow = false; return c; });
    w.idles.push(t => { if (!g.visible) return; fly.forEach((c, i) => { const ph = (t / 7 + i / fly.length) % 1, a = i * 2.4, e = smooth(ph), sx = bx + Math.cos(a) * 3.2, sy = 2.4 + Math.sin(a * 1.7) * 1.6, sz = 2.6; c.position.set(lerp(sx, bx - 1.08 + (i % 4) * 0.72, e), lerp(sy, 1.27 + (i % 4) * 0.56, e) + 0.5 * Math.sin(PI * ph), lerp(sz, -0.5, e)); c.rotation.set(0, (1 - e) * 1.2 * Math.sin(a), (1 - e) * 0.5); const k = Math.min(1, ph / 0.12) * Math.min(1, (1 - ph) / 0.1); c.scale.set(0.5 * k + 1e-4, 0.33 * k + 1e-4, 0.02); }); });
    pawn(p, 0.3, 1.3, COLS[4]);
    A(34, b4.at(0, 0, 0), -90, "room", { hz: -4 }); }

  // ================================================================ 舞台（35・41・42）：34 でうしろを向いたところ。ここからは、うしろ向き（奥は +z）
  const S5 = sub(29, 7.6, 5.71, 90), s = S5.g, sAt = S5.at;
  room(s, -10, 10, "#1f2440", "#2a2a3a", { z1: 3, zf: 5, lamp: null, hole: [1.3, 7.7, 1.56, 4.55] });
  let lensX = 0, lensY = 0, lensZ = 0;
  { const p = pl(s, 0); box(p, 6.4, 0.3, 3.2, "#3a2f5a", -0.3, 0, -0.6);
    // 広い画面：奥の壁の開口に、うすく光る幕。向こうに 12 の空間がぼんやり透けて見える（12/10 本人「白い画面にしない。近づいたら、映っていたのは3Dの背景だった」）
    { const pane = plane(s, 6.4, 2.99, M("#f4ead6", { e: 0.35, op: 0.8 }), 4.5, 1.56, -7.08); pane.castShadow = false;
      box(s, 6.7, 0.15, 0.12, "#0d0f14", 4.5, 4.55, -7.05); box(s, 6.7, 0.15, 0.12, "#0d0f14", 4.5, 1.41, -7.05); for (const x of [1.23, 7.77]) box(s, 0.15, 3.29, 0.12, "#0d0f14", x, 1.41, -7.05);
      // 12 の空間（スクリーンの向こう）：朝焼け色の奥行きのある広間。続けるための3つ（楽しむ＝はずむ玉／熱狂＝炎／仲間＝集まった人）が、左に縦に並ぶ
      const r = grp(s, 0, 1.34, 0); floorC(r, 13.6, 19, 7.2, -16.9, "#7a4a2a"); box(r, 13.6, 6.2, 0.2, "#ffb86b", 7.2, -1.4, -26.4); box(r, 0.2, 6.2, 19, "#e89a5a", 0.37, -1.4, -16.9); box(r, 0.2, 6.2, 19, "#e89a5a", 14, -1.4, -16.9);
      const sun = sph(r, 2.4, M("#fff0b0", { e: 1.2 }), 8.5, 1.2, -25.8); sun.castShadow = false; sun.scale.z = 0.1;
      for (let i = 0; i < 4; i++) { cyl(r, 0.28, 0.32, 4.6, "#c9793a", 11.5, 0, -11 - i * 3.6, 12); cyl(r, 0.28, 0.32, 4.6, "#c9793a", 6.6, 0, -22 - (i % 2) * 2, 12); }
      const X = 1.2, Z = -19.5, ball = keepY(sph(r, 0.42, M("#ffd23f", { e: 0.5 }), X, 3.75, Z)), fl = grp(r, X, 1.75, Z); cone(fl, 0.42, 1.0, M("#ff5a2c", { e: 0.6, flat: true }), 0, 0, 0, 7); cone(fl, 0.24, 0.6, M("#ffd23f", { e: 0.8, flat: true }), 0, 0.05, 0.1, 7);
      box(r, 1.5, 0.1, 0.9, "#5a3320", X, 1.62, Z); box(r, 1.5, 0.1, 0.9, "#5a3320", X, 3.12, Z);
      [[-0.45, COLS[0]], [0, COLS[4]], [0.45, COLS[2]]].forEach((c, i) => pawn(r, X + c[0], Z + (i % 2) * 0.25, c[1], 0.8));
      w.idles.push(t => { if (!g.visible) return; ball.position.y = ball.userData.y0 + 0.22 * Math.abs(Math.sin(TAU * t / 2.4)); fl.scale.set(1 + 0.08 * Math.sin(t * 7), 1 + 0.14 * Math.sin(t * 9 + 1), 1); }); }
    const a = pawn(p, -2.2, -0.4, COLS[1]), b = pawn(p, -1.2, -0.5, COLS[0]); a.position.y = b.position.y = 0.3; box(p, 0.45, 0.9, 0.32, "#8a6a48", 0.1, 0.3, -0.2);
    for (const sx of [-1, 1]) beam(p, 0.8, 5, "#fff2c0", -1.7 + sx * 0.5, 5.3, -0.45, 0.06);
    for (let j = 0; j < 2; j++) for (let i = 0; i < 8; i++) pawn(p, -3.4 + i * 0.85 + (j % 2) * 0.4, 2.0 + j * 0.85, COLS[(i + j) % 6], 0.7);
    A(35, sAt(0, 0, 0), 90, "room", { hz: -4, port: { ox: -4.5, oy: -1.7 } });   // 縦の画面：広い画面の正面に立つ
    // 41（12）：広い画面に寄ったところ。画面が視界いっぱいで、文字は画面に映った映像に見える
    A(41, sAt(4.47, 1.34, -15.5), 90, "room", { hz: 6, port: { ox: 0, oy: 0 } });   // 縦の画面でも、画面の枠の中を通る高さ
    // 42（13）：引くと、空間がメガネの見え方に変わっている（まわりに浮く板）。舞台の人が AURA をかけていて、そこへ寄る
    const gw = aura(a, 0.36, 0, 1.03, 0.15);
    { gw.updateWorldMatrix(true, true); const lp = gw.children[2 * 0].getWorldPosition(new V3()); s.updateWorldMatrix(true, false); s.worldToLocal(lp); lensX = lp.x; lensY = lp.y; lensZ = lp.z; }
    [[-3.2, 1.75, -1.6, 0.3, "#7fe3c4"], [-1.25, 1.8, -1.5, -0.3, "#58b7e8"], [-3.3, 1.0, -1.4, 0.35, "#ffd23f"], [-1.1, 0.95, -1.7, -0.35, "#ff5fa2"], [-2.2, 2.45, -1.9, 0, "#b98fe6"]].forEach((q, i) => { const m = box(p, 0.7, 0.45, 0.02, M(q[4], { e: 0.5, op: 0.75 }), q[0], q[1], q[2]); m.rotation.y = q[3]; m.castShadow = false; item(42, m, 0.1 + i * 0.08); });
    for (const sx of [-1, 1]) { const bd = new THREE.Mesh(new THREE.PlaneGeometry(0.4 * 0.36, 0.3 * 0.36), new THREE.MeshBasicMaterial({ color: "#cfe9f7", fog: false, depthTest: false, depthWrite: false })); bd.position.set(sx * 0.24 * 0.36, gw.children[0].position.y, -0.004); bd.renderOrder = 1; gw.add(bd); }   // レンズの奥の空（レンズの中の世界の背景。顔の肌がレンズごしに見えないようにする）
    }   // 42：立ち位置の原点をレンズに置く（13→14 は、レンズへまっすぐ寄っていくだけになる。頭や壁を通らない）

  if (FURI) buildFuriTown(w, { s, sAt, camAt, A, FX, pawn, aura, COLS, keepY, g });   // 12/15 振り返り会の 12〜17（広間のテーブルの上の鹿児島の町）
  // ================================================================ 舞台の壁の向こう（37〜40・43）。うしろ向きのまま、左へ進む
  // ---- 37（14）：全部AIと制作。紙の世界（中身＝台本の大きな紙）と、壁の画面（見た目）。紙から画面へ、決まった中身だけが渡る
  // 12/10 本人「壁すり抜けで前後のつながりがないのはだめ」：14 から先の世界は、AURA のレンズの中にある小さな世界（メガネに映っている世界）。
  // 13 でメガネに寄り、そのままレンズの面から中へ入っていくと、世界が大きくなって 14 の部屋になる（壁も頭も通らない。入口はレンズだけ）
  const MK = 0.0004, r37o = new V3(lensX - MK * 4.71, lensY - MK * 1.72, lensZ - 0.007 - MK * 6), r37 = grp(s, r37o.x, r37o.y, r37o.z), r37At = (x, y, z) => sAt(r37o.x + MK * x, r37o.y + MK * y, r37o.z + MK * z);
  r37.scale.setScalar(MK);
  A(42, sAt(r37o.x, r37o.y, r37o.z), 90, "room", { hz: 6, sig: 0.6, oy: 1.1, port: { ox: 0, oy: 0.3 } });   // 42：立ち位置の原点をレンズの中の世界と同じ点に置く（13→14 は、レンズへまっすぐ寄っていくだけになる。頭や壁を通らない）
  { const sky = new THREE.Mesh(new THREE.BoxGeometry(60, 44, 63), new THREE.MeshBasicMaterial({ color: "#cfe9f7", side: THREE.BackSide, fog: false })); sky.position.set(-10, 2, -23.5); r37.add(sky); }   // 小さな世界の空（外の大きな世界が見えないように包む）
  room(r37, -8, 8, "#fbfaf5", "#eeeae0", { zf: 6.7, hole: [0.06, 6.46, 0.8, 4.4] });
  { const p = r37;
    // 大きな紙（台本）が何枚も立っている。手前の1枚が主役
    const doc = (x, y, z, ry, sc, lines) => { const o = grp(p, x, y, z, ry); o.scale.setScalar(sc); box(o, 1.6, 2.1, 0.04, "#ffffff", 0, 0, 0).castShadow = false; for (let i = 0; i < lines; i++) box(o, 1.15 - (i % 3) * 0.22, 0.07, 0.05, i ? "#9db3b8" : "#3c4a52", -(i % 3) * 0.11, 1.75 - i * 0.2, 0.01).castShadow = false; return o; };
    const d0 = keepY(doc(-1.6, 0.9, -2.6, 0.25, 1.35, 8)); doc(-3.6, 0.2, -5.2, 0.5, 1.2, 7); doc(0.6, 0.1, -5.9, -0.2, 1.0, 7);
    // 壁の大きな画面（見た目）：色の立体が並ぶだけ。次のページは映さない
    // 壁の大きな画面（見た目のチャンネル＝htmlプレゼン）：壁の開口に、うすく光る幕。向こうの世界はぼんやり透けるだけ（15 の文字や中身は映さない）。14→15 はこの画面から入る
    box(p, 6.8, 0.2, 0.14, "#17181c", 3.26, 4.4, -7.05); box(p, 6.8, 0.2, 0.14, "#17181c", 3.26, 0.6, -7.05); for (const x of [-0.04, 6.56]) box(p, 0.2, 4.0, 0.14, "#17181c", x, 0.6, -7.05);
    const scr = plane(p, 6.4, 3.6, M("#8fd3ee", { e: 0.3, op: 0.86 }), 3.26, 0.8, -7.08); scr.castShadow = false;
    const ch = [...Array(4)].map(() => { const c = box(p, 0.3, 0.2, 0.02, M("#ffd23f", { e: 0.8 }), 0, 0, 0); c.castShadow = false; return c; });
    pawn(p, 0.9, -1.2, COLS[2], 1.2);
    w.idles.push(t => { if (!g.visible) return; bob(d0, t, 0.05, 6); ch.forEach((c, i) => { const ph = (t / 5 + i / ch.length) % 1, k = Math.sin(PI * ph); c.position.set(lerp(-1.3, 0.5, ph), lerp(2.9, 2.6, ph) + 0.5 * k, lerp(-2.5, -6.9, ph)); c.scale.set(0.3 * k + 1e-4, 0.2 * k + 1e-4, 0.02); }); });
    A(37, r37At(0, 0, 0), 90, "room", { hz: -4, sig: MK, port: { ox: -3.26, oy: -1 } }); }
  // ---- 38（15）：例え。壁の画面の向こうは、外の世界。小さな1つの世界（その横に1枚の板）／緑の幕と天気の印／奥へ重なる色の板
  const r38 = grp(r37, 0, 1.19, -17.5), r38At = (x, y, z) => r37At(x, 1.19 + y, -17.5 + z);
  { const q = r38; floorC(q, 16, 14.4, 0, -2.7, "#7fbf6a"); box(q, 16, 6.4, 0.2, "#8fd3ee", 0, -1, -9.9); box(q, 0.24, 6.4, 18.4, "#8fd3ee", 8, -1, -0.9); box(q, 0.24, 6.4, 7, "#8fd3ee", -8, -1, -6.5);
    for (const c of [[-5, 3.9, -8], [1, 4.5, -8.6], [5, 3.6, -7.5]]) cloud(q, c[0], c[1], c[2], 1.4);
    const p = pl(q, 0);
    box(p, 0.7, 0.47, 0.03, "#ffffff", 0.25, 0.6, 0.9).rotation.y = -0.4; cyl(p, 0.02, 0.02, 0.6, "#555a66", 0.25, 0, 0.9, 6);
    const wd = grp(p, -1.0, 0, 0.5); cyl(wd, 0.95, 0.8, 0.5, M("#5c9a4e", { flat: true }), 0, 0, 0, 9); tree(wd, -0.4, -0.2, 0.55).position.y = 0.5; tree(wd, 0.45, 0.25, 0.45).position.y = 0.5; box(wd, 0.36, 0.3, 0.36, "#f4ead6", 0.15, 0.5, -0.35); cone(wd, 0.33, 0.22, M("#e8452c", { flat: true }), 0.15, 0.8, -0.35, 4).rotation.y = PI / 4; const wp = pawn(wd, -0.1, 0.4, COLS[3], 0.4); wp.position.y = 0.5;
    const layers = [["#e8452c", 0], ["#ffd23f", 1], ["#17181c", 2], ["#f4ead6", 3]].map((c, i) => { const m = box(p, 0.95 - i * 0.12, 0.62 - i * 0.07, 0.03, M(c[0], { e: 0.2 }), -1.45 + i * 0.36, 3.45 + i * 0.07, -0.1 - i * 0.5); m.rotation.z = (i % 2 ? -1 : 1) * 0.08; m.castShadow = false; return keepY(m); });
    const gs = grp(p, -0.7, 1.55, -1.6, 0.1); gs.scale.setScalar(0.8); box(gs, 2.6, 1.9, 0.06, M("#37b24d", { e: 0.25 }), 0, 0.5, 0); for (const sx of [-1, 1]) cyl(gs, 0.03, 0.03, 4.45, "#555a66", sx * 1.32, -1.95, 0, 6); const sun = sph(gs, 0.22, M("#ffd23f", { e: 1.2 }), -0.7, 1.9, 0.15); sun.castShadow = false; cloud(gs, 0.5, 1.55, 0.18, 0.2); pawn(gs, 0.9, 0.15, COLS[0], 0.8).position.y = 0.55;
    w.idles.push(t => { if (!g.visible) return; wd.rotation.y = t * 0.25; layers.forEach((m, i) => bob(m, t, 0.05, 5 + i, i * 1.3)); sun.scale.setScalar(0.22 * (1 + 0.06 * Math.sin(TAU * t / 3))); });
    A(38, r38At(0, 0, 0), 90, "room", { hz: -4, sig: MK, port: { ox: -3.26, oy: -1 } }); }
  // ---- 39（16）：X投稿を増やしたい。暗い部屋で、下のスマホから出たポストの札が、上の大きな画面へ上がっていく
  { const q = grp(r38, 0, -9, 0); room(q, -8, 8, "#16202e", "#243447", { lamp: null, sides: [0, 1] });
    const p = pl(q, 0), ph = grp(p, -1.25, 0, 0.35, 0.35); box(ph, 0.5, 1.0, 0.06, "#0d0f14", 0, 0.95, 0); box(ph, 0.44, 0.9, 0.02, M("#d8ecfb", { e: 0.9 }), 0, 1.0, 0.035).castShadow = false; pawn(ph, 0.1, 0.7, COLS[3]);
    box(p, 2.2, 1.3, 0.1, "#0d0f14", -0.75, 2.25, -1.0); box(p, 2.04, 1.14, 0.02, M("#1d4a66", { e: 0.9 }), -0.75, 2.33, -0.93).castShadow = false; cyl(p, 0.06, 0.06, 2.25, "#0d0f14", -0.75, 0, -1.05, 8);
    for (let i = 0; i < 3; i++) box(p, 0.55, 0.26, 0.02, M("#ffffff", { e: 0.6 }), -0.15, 2.45 + i * 0.33, -0.9).castShadow = false;
    const cs = [...Array(6)].map(() => { const c = box(p, 0.5, 0.26, 0.02, M("#ffffff", { e: 0.6 }), 0, 0, 0); c.castShadow = false; return c; });
    w.idles.push(t => { if (!g.visible) return; cs.forEach((c, i) => { const u = (t / 6 + i / cs.length) % 1, k = Math.min(1, u / 0.1) * Math.min(1, (1 - u) / 0.1); c.position.set(lerp(-1.25, -1.1, u) - 0.3 * Math.sin(PI * u), lerp(1.9, 2.9, u), lerp(0.35, -0.85, u)); c.rotation.y = lerp(0.4, 0, u); c.scale.set(0.5 * k + 1e-4, 0.26 * k + 1e-4, 0.02); }); });
    A(39, r38At(0, -9, 0), 90, "room", { hz: -4, sig: MK }); }
  // ---- 40（17）：AIとスライドを作るコツ。明るい展示室の4つの台に、4つのコツの印（分けた2つの箱／1つにまとめた紙／例えの吹き出し／残すノート）
  { const q = grp(r38, -16, -9, 0); room(q, -8, 8, "#f3e9d8", "#a9784f", { sides: [1, 0], hole: [2.4, 7, 0, 3.6] });
    for (let i = 0; i < 5; i++) box(q, 0.93, 3.45, 0.03, i % 2 ? "#f4ead6" : "#2b4a7a", 2.86 + i * 0.92, 0.15, -7.1).castShadow = false; box(q, 4.9, 0.1, 0.1, "#3a2418", 4.7, 3.6, -7.08);   // 奥の壁の出入口にかかる、のれん（17→18 はここをくぐる）
    const p = pl(q, 0), X = [-1.75, -0.55, -1.3, -0.1], Z = [0.5, 0.5, -0.9, -0.9], Hh = [0.7, 0.7, 1.9, 1.9], it = [];
    X.forEach((x, i) => plinth(p, x, Z[i], 0.42, Hh[i]));
    { const o = keepY(grp(p, X[0], Hh[0] + 0.35, Z[0])); box(o, 0.3, 0.3, 0.3, COLS[0], -0.2, -0.15, 0); box(o, 0.3, 0.3, 0.3, COLS[1], 0.2, -0.15, 0); it.push(o); }
    { const o = keepY(grp(p, X[1], Hh[1] + 0.45, Z[1])); box(o, 0.5, 0.66, 0.03, "#ffffff", 0, -0.33, 0); for (let i = 0; i < 4; i++) box(o, 0.34 - (i % 2) * 0.1, 0.03, 0.035, "#9db3b8", -(i % 2) * 0.05, 0.18 - i * 0.12, 0); it.push(o); }
    { const o = keepY(grp(p, X[2], Hh[2] + 0.5, Z[2])); const m = sph(o, 0.4, COLS[4], 0, 0, 0); m.scale.set(0.5, 0.36, 0.26); sph(o, 0.07, COLS[4], -0.22, -0.38, 0); sph(o, 0.04, COLS[4], -0.32, -0.52, 0); it.push(o); }
    { const o = keepY(grp(p, X[3], Hh[3] + 0.4, Z[3])); box(o, 0.46, 0.6, 0.08, "#6a35b8", 0, -0.3, 0); box(o, 0.42, 0.56, 0.06, "#f6ecd6", 0.03, -0.28, 0); box(o, 0.04, 0.6, 0.1, "#4a2590", -0.23, -0.3, 0); it.push(o); }
    w.idles.push(t => { if (!g.visible) return; it.forEach((o, i) => { bob(o, t, 0.05, 4.5 + i * 0.5, i * 1.5); o.rotation.y = 0.3 * Math.sin(TAU * t / 8 + i); }); });
    pawn(p, 0.35, 1.0, COLS[2]);
    A(40, r38At(-16, -9, 0), 90, "room", { hz: -4, sig: MK, port: { ox: -4.7, oy: -1 } }); }
  // ---- 43（18）：おわり。立ち飲みのカウンター。ちょうちんの下で話す人たち、カウンターの上に ELF-MN1 と AURA（体験はこのあと）
  { const q = grp(r38, -16, -9, -15.5); room(q, -8, 8, "#5a3b2a", "#3b3531", { lamp: null });
    const p = pl(q, 0); box(p, 3.0, 1.05, 0.7, "#7a5234", -1.0, 0, -0.6); box(p, 3.2, 0.08, 0.9, "#c9a877", -1.0, 1.05, -0.6);   // カウンター
    box(p, 3.4, 0.12, 0.5, "#3a2418", -1.0, 3.0, -0.9); for (let i = 0; i < 4; i++) lantern(p, -2.3 + i * 0.87, 2.6, -0.7, i % 2 ? "#ff8a3d" : "#ffb347", 0.2);   // のれんの棒と、ちょうちん
    for (let i = 0; i < 5; i++) box(p, 0.56, 0.5, 0.02, i % 2 ? "#2b4a7a" : "#f4ead6", -2.25 + i * 0.62, 2.45, -1.15).castShadow = false;                     // のれん
    elfMN(p, 0.22, -1.9, 1.13, -0.55, 0.3, w); aura(p, 0.5, -0.3, 1.33, -0.5, -0.3, false);
    for (const c of [[-2.0, 0.25], [-0.2, 0.2]]) { cyl(p, 0.07, 0.06, 0.2, M("#ffd23f", { e: 0.3, op: 0.85 }), c[0], 1.13, -0.6 + c[1], 10).castShadow = false; }   // 飲みもの
    pawn(p, -2.1, 0.5, COLS[1]); pawn(p, -1.2, 0.7, COLS[0], 0.95); pawn(p, -0.2, 0.5, COLS[4]); pawn(p, 0.35, 1.2, COLS[2], 0.9);
    A(43, r38At(-16, -9, -15.5), 90, "room", { hz: -4, sig: MK, port: { ox: -4.7, oy: -1 } }); }

  r37.traverse(o => { if (o.material && !o.material.transparent) o.renderOrder = 2; });   // レンズの中の世界は、レンズの奥の空より後に描く
  // ================================================================ つなぎ
  // 長い移動で、行き先が画面の上へ行き過ぎて戻らないよう、はみ出したぶんだけ世界を上下にずらす（12/10 本人「行き過ぎて戻るのはだめ」）
  const q = new V3(), tm = new THREE.Matrix4();
  const pr = (W, S, P) => { q.copy(P).applyMatrix4(W.matOf(S, tm)); const dz = 6 - q.z; return dz > 0.05 ? [q.x / dz, (q.y - 1.72) / dz] : null; };
  const holdY = (far = 40) => (S, e, W, tr) => {
    if (tr.aim0 === undefined) { tr.aim0 = pr(W, tr.SA, tr.SB.p); tr.aim1 = pr(W, tr.SB, tr.SB.p); }
    const a = tr.aim0, b = tr.aim1; if (!b) return;
    const lo = Math.min(a ? a[1] : b[1], b[1]), hi = Math.max(a ? a[1] : b[1], b[1]);
    for (let i = 0; i < 3; i++) { const cur = pr(W, S, tr.SB.p); if (!cur) return; const t = cur[1] > hi ? hi : cur[1] < lo ? lo : null; if (t == null) return; q.copy(tr.SB.p).applyMatrix4(W.matOf(S, tm)); const dz = 6 - q.z, k = smooth((far - dz) / 25); if (k <= 0) return; S.o.y += (t - cur[1]) * dz * k; }
  };
  FX["1>26"] = { hop: 0, dur: 2200, uiWorld: 1, uiFade: 1 }; FX["26>4"] = { cam: holdY(1e9), uiWorld: 1, uiFade: 1 }; FX["4>5"] = { uiWorld: 1, uiFade: 1 };   // 01〜05 も、文字は行き先に置いたまま（横から入らない）                       // 鹿児島の丘 → 日本地図
  FX["5>30"] = { uiWorld: 1, uiFade: [0.6, 0.88, 0.1, 0.4], hop: 0, dur: 2800 };                     // 東京の通り → うしろの建物へまっすぐ近づいて、正面の開口から部屋へ
  FX["30>31"] = { uiWorld: 1, uiFade: 1, hop: 0, dur: 2200 };                    // 壁のポスターへ、まっすぐ寄る
  FX["31>32"] = { uiWorld: 1, uiFade: 1, hop: 0, dur: 2000 }; FX["32>33"] = { uiWorld: 1, uiFade: [0.62, 0.88, 0.2, 0.55], hop: 0 }; FX["33>34"] = { uiWorld: 1, uiFade: 1, hop: 0 };
  if (FURI) {
    FX["30>50"] = { uiWorld: 1, uiFade: 1, hop: 0, dur: 2200 };   // 06→07：向きを変えずに右へスライド（仕切りの向こうが AURA）
    // 07→08：その場で右を向く（一気に向く）→ 正面の幕へまっすぐ。回ってから進む（進んでから曲がらない）
    FX["50>33"] = { uiWorld: 1, uiFade: [0.62, 0.88, 0.2, 0.55], hop: 0, dur: 3000, cam: (S, e, W, tr) => {
      const CA = camAt(tr.SA), CB = camAt(tr.SB), et = smooth(e / 0.34), em = smooth((e - 0.34) / 0.66);
      let dy = tr.SB.yaw - tr.SA.yaw; dy = ((dy + PI) % TAU + TAU) % TAU - PI;
      S.yaw = tr.SA.yaw + dy * et; S.sig = 1; S.o.copy(tr.SA.o).lerp(tr.SB.o, em); S.hz = lerp(tr.SA.hz, tr.SB.hz, em);
      const C = CA.lerp(CB, em); S.p.copy(C).sub(new V3(-S.o.x, 1.72 - S.o.y, 6 - S.o.z).applyAxisAngle(new V3(0, 1, 0), S.yaw)); } };
  }
  FX["34>35"] = { uiWorld: 1, uiFade: 1, hop: 0, dur: 2400 };
  if (FURI) FX["34>35"].cam = (S, e, W, tr) => {   // 振り返り会：目の位置のまま振り返り、向き終わってから舞台の正面へまっすぐ（振り返るあいだにカメラが壁を突き抜けない）
    const CA = camAt(tr.SA), CB = camAt(tr.SB), et = smooth(e / 0.5), em = smooth((e - 0.45) / 0.55);
    let dy = tr.SB.yaw - tr.SA.yaw; dy = ((dy + PI) % TAU + TAU) % TAU - PI;
    S.yaw = tr.SA.yaw + dy * et; S.sig = 1; S.o.copy(tr.SA.o).lerp(tr.SB.o, em); S.hz = lerp(tr.SA.hz, tr.SB.hz, em);
    const C = CA.lerp(CB, em); S.p.copy(C).sub(new V3(-S.o.x, 1.72 - S.o.y, 6 - S.o.z).applyAxisAngle(new V3(0, 1, 0), S.yaw)); };                    // その場で振り返ると、うしろに自分の登壇の舞台
  FX["35>41"] = { uiWorld: 1, uiFade: [0.62, 0.88, 0.2, 0.55], hop: 0, dur: 2000 };                    // 舞台の広い画面へ、まっすぐ寄る
  // 12→13（12/10 本人）：画面の正面のまま、まっすぐうしろへ引く（画面が横へ流れて暗い壁が広く映らない）。引き終わってから、同じ奥行き・同じ高さのまま横へ動いて舞台の人のメガネの前へ（行き過ぎ・回り込みなし）。
  //   カメラの位置を直接決めて、そこから立ち位置（p）を逆算する。舞台の座標（s）で：カメラ = p + sig・(目 − o)
  { const E = new V3(0, 1.72, 6), LA = new V3(4.47, 1.34, -15.5), K = 0.62, cA = new V3(), cB = new V3(), cM = new V3(), c = new V3(), o = new V3();
    FX["41>42"] = { uiWorld: 1, uiFade: [0.86, 0.99, 0.1, 0.45], hop: 0, dur: 3600, cam: (S, e, W, tr) => {
      const u = W.u, SA = tr.SA, SB = tr.SB;
      cA.copy(E).sub(SA.o).multiplyScalar(SA.sig).add(LA); cB.copy(E).sub(SB.o).multiplyScalar(SB.sig).add(r37o); cM.set(cA.x, cB.y, cB.z);
      let sig, f;
      if (u < K) { f = smooth(u / K); c.copy(cA).lerp(cM, f); sig = SA.sig; o.copy(SA.o); }
      else { f = smooth((u - K) / (1 - K)); c.copy(cM).lerp(cB, f); sig = lerp(SA.sig, SB.sig, f); o.copy(SA.o).lerp(SB.o, f); }
      c.sub(E.clone().sub(o).multiplyScalar(sig)); S.p.copy(sAt(c.x, c.y, c.z)); S.sig = sig; S.o.copy(o);
    } }; }
  FX["42>37"] = { keepItems: [42], uiWorld: 1, uiFade: [0.62, 0.88, 0.2, 0.55], hop: 0, dur: 2400 };                    // メガネのレンズの中へ、まっすぐ
  FX["37>38"] = { uiWorld: 1, uiFade: [0.62, 0.88, 0.2, 0.55], hop: 0, dur: 2800 };                    // 壁の画面の中へ、まっすぐ
  FX["38>39"] = { uiWorld: 1, uiFade: 1, hop: 0 }; FX["39>40"] = { uiWorld: 1, uiFade: 1, hop: 0 }; FX["40>43"] = { uiWorld: 1, uiFade: [0.62, 0.88, 0.2, 0.55], hop: 0 };
}
// ほかの版でも同じ部品を使う
export { COLS, keepY, bob, pawn, aura, floorC, room, pl, plinth };

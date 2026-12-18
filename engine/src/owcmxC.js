// 12/19 版 09〜13（場所 84〜88）：浜の祭りの屋台。店番＝話し相手、のれんの奥＝作業スレッド、裏の作業場、作業台の上、もう一度の花火。
// 絵コンテ（/mnt/project-files/claude-meetup-20261219/storyboard/gen.mjs）の 08→09〜12→13 のとおり。
// 置き場所：XR Kaigi の浜の北のはずれ（世界の (-1, 0, -18)）。奥（-z）は東南東で、右奥に本物の桜島が見える。
// 屋台・のれん・コマ・作業台・部品は中まで正しい3D（どのページも同じ物を別の立ち位置から見ているだけ）。
import * as THREE from "three";
import { V3, PI, TAU, RAD, clamp01, lerp, smooth, inOut, rng, KIT, M, box, cyl, cone, sph, tor, grp, lantern, nobori } from "./owkit.js";
import { MOODS } from "./owbuild.js";

const OX = -1, OZ = -18, TH = -105, GY = 0.05;   // 場所の原点・向き（度）・砂の面の高さ
const EYH = 1.72, EYZ = 6;
const KOMA = "#d99a5b", KOMA2 = "#8fb3c9", LAN = "#ffb347";
const CAM = {   // 各ページのカメラ（場所の中の座標。y は砂の面から）と縮尺
  84: [-3.2, EYH, 12.4, 1], 85: [-2.0, EYH, 6.5, 1], 86: [-1.48, EYH, -3.0, 1], 87: [-2.75, 0.9 + EYH * 0.1, -7.95, 0.1], 88: [-12, EYH, 24, 1],
};

export function buildCmxC(w, A) {
  if (typeof location !== "undefined" && /[?&]dbg3/.test(location.search)) window.__T3 = THREE;   // すり抜けの点検用（?dbg3 のときだけ）
  const low = KIT.low, FX = w.FX, YA = new V3(0, 1, 0);
  if (!MOODS.yatai) MOODS.yatai = { ...MOODS.night, fog: 0.014, hemi: 0.82 };
  const L = (x, y, z) => new V3(x, y + GY, z).applyAxisAngle(YA, TH * RAD).add(new V3(OX, 0, OZ));
  for (const id of [84, 85, 86, 87, 88]) { const c = CAM[id], s = c[3]; A(id, L(c[0], c[1] - EYH * s, c[2] - EYZ * s), TH, "yatai", { ux: id === 84 ? 0.26 : 0, hz: -3.6, sig: s, sway: id === 87 ? 0.6 : 1 }); }

  const g0 = w.place(OX, 0, OZ, TH, { r: 220, only: [84, 85, 86, 87, 88] }), g = grp(g0, 0, GY, 0);
  const st = { b: 0, push: 0, part: 0, lamp: 0.12, shell: 0, fuse: 0, fw: 0, fwPh: null, t13: -99 };   // 動く物の状態（遷移の fx が書き、止まっているときはページから決める）

  // ---- 砂の浜（地面とちらつかないよう少し上。厚みのある板）
  { const sm = new THREE.MeshStandardMaterial({ color: "#8f866e", roughness: 1, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
    const s = new THREE.Mesh(new THREE.CylinderGeometry(34, 34.6, 0.6, 48), sm); s.position.set(-4, -0.3, 5); s.receiveShadow = true; g.add(s); }

  // ---- 屋台（柱4本・屋根・軒のちょうちん・台・受け渡しの棚・のれん）
  const WOOD = "#5a4030", TOP = "#8a6a4a", BODY = "#6a4e36";
  for (const sx of [-1, 1]) for (const z of [0.35, -2.3]) cyl(g, 0.06, 0.07, 2.5, WOOD, sx * 2.3, 0, z, 8);
  { const rf = grp(g, 0, 2.5, -0.95); rf.rotation.x = 0.07; box(rf, 5.0, 0.1, 3.1, "#7a3b3b", 0, 0, 0); box(rf, 5.0, 0.26, 0.05, "#b3202c", 0, -0.26, 1.55); for (let i = 0; i < 10; i++) if (i % 2) box(rf, 0.5, 0.26, 0.052, "#f4ead6", -2.25 + i * 0.5, -0.26, 1.55); }
  box(g, 4.6, 0.08, 0.08, WOOD, 0, 2.3, 0.35); box(g, 4.6, 0.08, 0.08, WOOD, 0, 2.3, -2.3);
  for (const sx of [-1, 1]) box(g, 0.08, 0.08, 2.65, WOOD, sx * 2.3, 2.3, -0.975);
  const eave = [...Array(5)].map((_, i) => { const p = grp(g, -1.8 + i * 0.9, 2.3, 0.42); cyl(p, 0.008, 0.008, 0.06, "#2a2222", 0, -0.06, 0, 5); lantern(p, 0, -0.29, 0, LAN, 0.17); return p; });
  box(g, 4.4, 0.84, 0.55, BODY, 0, 0, -0.275); box(g, 4.6, 0.06, 0.7, TOP, 0, 0.84, -0.3);   // お客側の台（上の面 0.9）
  box(g, 4.4, 0.06, 0.9, TOP, 0, 0.84, -1.5); for (const sx of [-1, 1]) for (const z of [-1.12, -1.88]) box(g, 0.07, 0.84, 0.07, WOOD, sx * 2.1, 0, z);   // のれんの下をくぐる受け渡しの棚
  box(g, 4.6, 0.07, 0.07, WOOD, 0, 2.05, -1.25);   // のれんの竿
  // のれん：8枚。布は両面。押すと奥へふくらみ、分けると左右へ開く
  const clothM = new THREE.MeshStandardMaterial({ color: "#e8dcc8", side: THREE.DoubleSide, roughness: 1, emissive: "#e8dcc8", emissiveIntensity: 0.22, transparent: true, opacity: 0.86, depthWrite: true, toneMapped: false });
  const bandM = new THREE.MeshStandardMaterial({ color: "#2b3f73", side: THREE.DoubleSide, roughness: 1, emissive: "#2b3f73", emissiveIntensity: 0.25, toneMapped: false });
  const NW = 0.5, NH = 0.85, NP = 0.525, SPLIT = 1;   // SPLIT：左から1枚目と2枚目のあいだ（x = -1.575）を分けて通る
  const noren = [...Array(8)].map((_, i) => {
    const xl = -2.1 + i * NP, dir = i < SPLIT ? -1 : 1, pv = grp(g, dir < 0 ? xl : xl + NW, 2.02, -1.25), cx = dir < 0 ? NW / 2 : -NW / 2;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(NW, NH, 1, 1), clothM); m.position.set(cx, -NH / 2, 0); pv.add(m);
    for (const sz of [-1, 1]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(NW, 0.1), bandM); b.position.set(cx, -0.07, sz * 0.004); pv.add(b); }
    const dd = Math.abs(i - (SPLIT - 0.5));
    return { pv, dir, near: dd < 1 ? 1 : dd < 2 ? 0.45 : 0.12, i };
  });

  // ---- コマ（人形）：円すいの体と丸い頭。腕は短い棒
  const koma = (par, x, z, col, s = 1) => { const p = grp(par, x, 0, z); cyl(p, 0.12 * s, 0.28 * s, 1.26 * s, col, 0, 0, 0, 20); sph(p, 0.2 * s, col, 0, 1.44 * s, 0); return p; };
  // 店番（話し相手）：台とのれんのあいだに立つ
  const keeper = koma(g, 1.42, -0.8, KOMA, 1.08), arm = grp(keeper, 0, 1.2, 0), armM = cyl(arm, 0.035, 0.04, 0.46, KOMA, 0, 0, 0, 8); armM.rotation.x = PI / 2; armM.position.set(0, 0, 0.36);
  // のれんの奥で受け取る係（作業スレッドの1人）
  const recv = koma(g, 1.2, -2.5, KOMA2, 0.92);
  // 12/19 朝 本人「図で示すのなら図の説明を入れるべき、前にいる人と後ろにいる人の比喩表現の説明」：09 の図の札（人の頭の上に、細い線でつなぐ）。
  // 文字は 09 の画面の【中】と同じ言葉。09 のあいだだけ濃く、09 を出入りする遷移で薄くなる
  const signs = [];
  const sign = (who, l1, l2, x, y, z, a, b) => {
    const cv = document.createElement("canvas"), W = 1024, H = 300; cv.width = W; cv.height = H; const c = cv.getContext("2d");
    c.fillStyle = "rgba(18,22,30,0.88)"; c.beginPath(); c.roundRect(6, 6, W - 12, H - 12, 36); c.fill(); c.strokeStyle = "#ffd27a"; c.lineWidth = 8; c.stroke();
    c.fillStyle = "#ffd27a"; c.font = "900 92px 'Noto Sans JP', sans-serif"; c.textBaseline = "middle"; c.fillText(l1, 48, 96);
    c.fillStyle = "#ffffff"; c.font = "800 84px 'Noto Sans JP', sans-serif"; c.fillText(l2, 48, 210);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false, fog: false });
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.2 * H / W), mat); pl.position.set(x, y, z); pl.renderOrder = 5; g.add(pl);
    const lm = new THREE.LineBasicMaterial({ color: "#ffd27a", transparent: true, toneMapped: false, fog: false });
    const ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new V3(...a), new V3(...b)]), lm); g.add(ln);
    signs.push({ mats: [mat, lm], objs: [pl, ln] });
  };
  sign("front", "前にいる人", "話し相手のClaude", -0.75, 1.72, 0.45, [0.35, 1.62, 0.45], [1.22, 1.55, -0.62]);
  sign("back", "後ろにいる人", "作業スレッドのClaude", 1.2, 3.3, -2.5, [1.2, 2.97, -2.5], [1.2, 1.72, -2.5]);
  w.idles.push((t, W) => { const tr = W.tr; let a = 0;
    if (!tr) a = W.id === 84 ? 1 : 0; else if (tr.T === 84 || tr.F === 84) { const u = W.u ?? 0, k = tr.F === 84 ? 1 - u : u; a = smooth((k - 0.35) / 0.5); }
    for (const s of signs) { for (const o of s.objs) o.visible = a > 0.003; for (const m of s.mats) m.opacity = a; } });
  // 頼んだ絵（色の板）と、届いた紙きれ
  const board = grp(g); { const cs = ["#ff8a8a", "#8ad0ff", "#ffe08a", "#9aff9a"]; box(board, 0.46, 0.34, 0.016, "#f4f1e8", 0, -0.17, 0); cs.forEach((c, i) => box(board, 0.2, 0.14, 0.02, M(c, { e: 0.35 }), (i % 2 ? 0.105 : -0.105), (i < 2 ? 0.01 : -0.15), 0)); }
  const scrap = box(g, 0.2, 0.004, 0.14, M("#f3efe2", { e: 0.3 }), 0, 0, 0);

  // ---- 祭りのまわり：ちょうちんの道（08 の道のつづき）・のぼり・木箱
  { const poles = [[-2.3, 0.35, 2.3], [-5, 3.5, 2.7], [-8.6, 7.2, 2.7], [-12.4, 10.4, 2.7], [-16.5, 13, 2.7]];
    poles.slice(1).forEach(q => cyl(g, 0.04, 0.05, q[2], "#555a66", q[0], 0, q[1], 6));
    for (let k = 0; k < poles.length - 1; k++) { const a = poles[k], b = poles[k + 1], n = 4; for (let i = 1; i <= n; i++) { const u = i / (n + 1), sag = 0.45 * Math.sin(PI * u); eave.push(lantern(g, lerp(a[0], b[0], u), lerp(a[2], b[2], u) - sag - 0.2, lerp(a[1], b[1], u), i % 2 ? LAN : "#ff8f3a", 0.14)); } }
    nobori(g, 3.3, 1.3, "#ff7a1a", 2.9, -0.3); nobori(g, 4.1, 2.6, "#f4ead6", 2.9, 0.2); nobori(g, 5.0, 3.7, "#e6247d", 2.9, 0.5);   /* 左にあると 12→13 で引くカメラの道と 09 の画面に入るので、ほかの2本と同じ右側へ */
    box(g, 0.6, 0.5, 0.6, "#7a5a3c", 3.3, 0, -3.4); box(g, 0.5, 0.42, 0.5, "#8a6a48", 3.25, 0.5, -3.45); box(g, 0.6, 0.5, 0.6, "#6b4a32", 4.0, 0, -3.1);
  }
  const stallL = new THREE.PointLight("#ffb060", 9, 16, 1.6); stallL.position.set(0, 2.05, 0.1); g.add(stallL);

  // ---- 裏の作業場：作業台・作りかけの世界の部品・作業のコマ・作業灯・巻き尺
  const BT = 0.9, BZ = -8.6;   // 台の上の面の高さと、台の真ん中の奥行き（奥行き 1.2：-8.0〜-9.2）
  box(g, 5.9, 0.07, 1.2, TOP, -0.25, BT - 0.07, BZ); for (const x of [-3.05, -0.25, 2.55]) for (const z of [-0.5, 0.5]) box(g, 0.08, BT - 0.07, 0.08, WOOD, x, 0, BZ + z);
  box(g, 5.6, 0.06, 0.06, WOOD, -0.25, 0.3, BZ + 0.5); box(g, 5.6, 0.06, 0.06, WOOD, -0.25, 0.3, BZ - 0.5);
  const workers = [koma(g, 1.95, -9.65, KOMA2, 0.92), koma(g, -1.95, -9.65, KOMA2, 0.92)];
  // 作りかけの桜島（大）・ヤシ・3本の柱
  { const sk = grp(g, -0.85, BT, BZ - 0.05); const m = cone(sk, 0.5, 0.34, M("#6a5a52", { flat: true }), 0, 0, 0, 9); m.scale.z = 0.42; cyl(sk, 0.56, 0.58, 0.02, "#5f8a55", 0, 0, 0, 20).scale.z = 0.47;
    for (let i = 0; i < 3; i++) box(g, 0.09, 0.012, 0.03, ["#e8452c", "#f4ead6", "#58b7e8"][i], -0.1 + i * 0.13, BT, BZ + 0.38);   // 絵の具のへら
    const pl = grp(g, 1.45, BT, BZ); cyl(pl, 0.022, 0.03, 0.46, "#8a6a48", 0, 0, 0, 7).rotation.z = 0.08; for (let i = 0; i < 6; i++) { const l = box(pl, 0.24, 0.008, 0.06, M("#3f9a5a", { flat: true }), 0, 0.45, 0); l.rotation.set(0, i * TAU / 6, -0.45); l.position.x += 0.1 * Math.cos(i * TAU / 6); l.position.z -= 0.1 * Math.sin(i * TAU / 6); }
    ["#e6247d", "#4b1f8a", "#f2b632"].forEach((c, i) => cyl(g, 0.055, 0.055, [0.3, 0.42, 0.36][i], M(c, { rough: 0.5 }), 2.0 + i * 0.2, BT, BZ + 0.05 - i * 0.12, 14)); }
  { const lp = grp(g, 3.3, 0, -8.9); cyl(lp, 0.035, 0.05, 2.7, "#555a66", 0, 0, 0, 6); box(lp, 0.5, 0.04, 0.04, "#555a66", -0.25, 2.66, 0); }
  const lampB = sph(g, 0.12, M("#fff0c8", { e: 2 }), 2.85, 2.58, -8.9); lampB.castShadow = false; lampB.material = lampB.material.clone();
  const workL = new THREE.PointLight("#ffe2b0", 12, 18, 1.5); workL.position.set(2.6, 2.5, -8.6); g.add(workL);
  { const Y = M("#e8d36a", { e: 0.25 }); box(g, 3.5, 0.012, 0.045, Y, -0.85, 0, -6.5); box(g, 7, 0.012, 0.045, Y, 0.4, 0, -7.1);
    for (let i = 0; i <= 14; i++) box(g, 0.012, 0.014, 0.07, "#3a3222", -3.1 + i * 0.5, 0, -7.1); for (let i = 0; i <= 7; i++) box(g, 0.012, 0.014, 0.07, "#3a3222", -2.6 + i * 0.5, 0, -6.5);
    box(g, 0.14, 0.12, 0.14, "#c9a43a", -2.68, 0, -6.5); box(g, 0.14, 0.12, 0.14, "#c9a43a", -3.18, 0, -7.1); }

  // ---- 作業台の上の小さな部品：紙3（平らなスライド）と立体7（桜島・柱・輪・ヤシ・鳥居・ロケット・花火玉）
  const c87 = CAM[87], PX = c87[0], PZ = c87[2];
  const part = (dx, dz) => grp(g, PX + dx, BT, PZ - dz);
  // 紙3：手前の列（文字の下の帯）。立体7：右の2列（手前＝桜島・花火玉・鳥居、奥＝柱・輪・ヤシ・ロケット）
  [[-0.125, 0.56, 0.1], [-0.02, 0.565, -0.04], [0.085, 0.56, -0.12]].forEach((q, i) => { const p = part(q[0], q[1]); p.rotation.y = q[2]; p.rotation.x = -0.12; box(p, 0.09, 0.055, 0.002, "#eef0f6", 0, 0, 0); box(p, 0.05, 0.008, 0.003, ["#e6247d", "#12a5c5", "#f2b632"][i], -0.014, 0.04, 0.001); for (let k = 0; k < 3; k++) box(p, 0.066 - k * 0.01, 0.004, 0.003, "#aab1c2", -0.006 - k * 0.005, 0.028 - k * 0.009, 0.001); box(p, 0.012, 0.02, 0.012, "#8a6a4a", 0, 0, -0.012); });
  { let p = part(0.17, 0.63); const m = cone(p, 0.055, 0.075, M("#6a5a52", { flat: true }), 0, 0, 0, 9); m.scale.z = 0.045; cyl(p, 0.062, 0.064, 0.004, "#5f8a55", 0, 0, 0, 16).scale.z = 0.05;
    p = part(0.21, 0.96); cyl(p, 0.016, 0.016, 0.1, M("#e6247d", { rough: 0.5 }), 0, 0, 0, 12);
    p = part(0.29, 0.8); tor(p, 0.045, 0.011, M("#f2b632", { rough: 0.5 }), 0, 0.058, 0, 28);
    p = part(0.435, 0.96); cyl(p, 0.006, 0.008, 0.1, "#8a6a48", 0, 0, 0, 6); for (let i = 0; i < 6; i++) { const l = box(p, 0.06, 0.003, 0.016, M("#3f9a5a", { flat: true }), 0, 0.098, 0); l.rotation.set(0, i * TAU / 6, -0.45); l.position.x += 0.026 * Math.cos(i * TAU / 6); l.position.z -= 0.026 * Math.sin(i * TAU / 6); }
    p = part(0.43, 0.8); for (const sx of [-1, 1]) cyl(p, 0.007, 0.008, 0.12, "#c8362c", sx * 0.04, 0, 0, 8); box(p, 0.12, 0.012, 0.016, "#c8362c", 0, 0.118, 0); box(p, 0.096, 0.008, 0.012, "#c8362c", 0, 0.094, 0);
    p = part(0.29, 0.96); cyl(p, 0.016, 0.016, 0.07, "#f4f1e8", 0, 0.012, 0, 12); cone(p, 0.016, 0.03, "#e8452c", 0, 0.082, 0, 12); for (let i = 0; i < 3; i++) { const f = box(p, 0.02, 0.03, 0.003, "#e8452c", 0, 0.012, 0); f.rotation.y = i * TAU / 3; f.position.x = 0.02 * Math.cos(i * TAU / 3); f.position.z = -0.02 * Math.sin(i * TAU / 3); } }
  // 花火玉（導火線つき）。12→13 で火花がつき、上がる
  const SH = new V3(PX + 0.278, BT + 0.036, PZ - 0.63), shell = grp(g, SH.x, SH.y, SH.z);
  sph(shell, 0.036, "#2e3a5c", 0, 0, 0); tor(shell, 0.0362, 0.003, "#c9a43a", 0, 0, 0, 24).rotation.x = PI / 2; { const f = cyl(shell, 0.0025, 0.0025, 0.04, "#c9b89a", 0.012, 0.03, 0, 5); f.rotation.z = -0.5; }
  const spark = sph(g, 1, M("#ffd27a", { e: 3 }), 0, 0, 0); spark.castShadow = false;
  const trail = new THREE.Mesh(new THREE.CylinderGeometry(1, 0.12, 1, 8), M("#ffd27a", { add: true, op: 0.5 })); g.add(trail);
  const FTOP = new V3(SH.x + 0.3, 8.8, SH.z - 0.4);

  // ---- 13 の花火（桜島の上）。位相は時間で回り、始めと終わりで明るさが 0 なので切れ目がない
  const fws = [[FTOP.x, FTOP.y, FTOP.z, "#ffd27a", 4.6, 3.6, 0], [6, 11, -24, "#8ad0ff", 4.4, 4.3, 0.42], [11, 7.6, -20, "#ff8fb8", 3.4, 3.9, 0.71]].map((q, i) => {
    const n = low ? 36 : 84, pos = new Float32Array(n * 3), dir = [], r = rng(60 + i); for (let j = 0; j < n; j++) { const a = r() * TAU, b = Math.acos(2 * r() - 1); dir.push(new V3(Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a))); }
    const ge = new THREE.BufferGeometry(); ge.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(ge, new THREE.PointsMaterial({ color: q[3], size: 0.3, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false })); pts.position.set(q[0], q[1], q[2]); pts.frustumCulled = false; g.add(pts);
    return { pts, pos, dir, R: q[4], T: q[5], ph: q[6] };
  });

  // ---- 08 のちょうちん（B が w.cmxLan83 を置く。無ければ仮のものを 08 の右手前に置く）と、画面を横切るちょうちん（舞台の座標）
  let fb = null;
  const lan83 = () => { if (w.cmxLan83) return w.cmxLan83; if (!fb && w.A[83]) { fb = grp(w.W); fb.matrixAutoUpdate = false; fb.userData.l = lantern(fb, 2.9, 0.9, 0, LAN, 0.3); fb.traverse(o => o.layers.enable(2)); } return fb && fb.userData.l; };
  const carry = grp(w.carry); carry.visible = false;
  { const m1 = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), new THREE.MeshBasicMaterial({ color: "#ffb347", side: THREE.DoubleSide, toneMapped: false, fog: false })); m1.scale.y = 1.25; carry.add(m1);
    const m2 = new THREE.Mesh(new THREE.SphereGeometry(0.62, 20, 14), new THREE.MeshBasicMaterial({ color: "#fff1c8", side: THREE.DoubleSide, toneMapped: false, fog: false, transparent: true, opacity: 0.55, depthWrite: false })); m2.scale.y = 1.25; carry.add(m2);
    for (const sy of [-1, 1]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.1, 16), new THREE.MeshBasicMaterial({ color: "#2a2222", toneMapped: false, fog: false })); c.position.y = sy * 1.26; carry.add(c); }
    carry.traverse(o => o.layers.enable(2)); }
  const HIDE = [[-4, -30], [13, -13], [-20, -22], [-8, -13]];   // 屋台のまわりに重なる XR Kaigi の場所（受賞の舞台・部屋など）は、屋台のページのあいだ描かない
  const others = () => w.places.filter(pl => pl.g !== g0 && HIDE.some(q => Math.abs(pl.g.position.x - q[0]) < 0.01 && Math.abs(pl.g.position.z - q[1]) < 0.01));
  const only83 = () => w.places.filter(pl => pl.g !== g0 && pl.only && pl.only.includes(83) && !pl.only.includes(84));
  const _p = new V3(), _s = new V3(), _hs = new V3();

  // ---- 毎フレーム：状態から物を置く
  w.idles.push((t, W) => {
    const tr = W.tr, id = W.id, mine = id >= 84 && id <= 88;
    if (fb) { const on = !tr && id === 83 || !!tr && tr.F === 83 && tr.T === 84 && (W.u ?? 0) < 0.5; fb.visible = on; if (on) { fb.matrix.copy(W.matOf(tr ? tr.SA : W.stateOf(83), new THREE.Matrix4())).invert(); fb.matrixWorldNeedsUpdate = true; } }
    else if (!w.cmxLan83 && w.A[83] && id >= 82 && id <= 84) lan83();
    if (!tr) { const l = w.cmxLan83 || (fb && fb.userData.l); if (l) l.visible = true;
      st.b = id >= 85 ? 1 : 0; st.push = id >= 85 ? 1 : 0; st.part = 0; st.lamp = id >= 86 ? 1 : 0.12; st.shell = id >= 88 ? 1 : 0; st.fuse = 0; st.fw = id === 88 ? 1 : 0; st.fwPh = null; }
    if (!g0.visible) return;
    const view = (!tr && mine) || (!!tr && tr.F >= 84 && tr.T <= 88) || (!!tr && tr.F === 83 && tr.T === 84 && (W.u ?? 0) >= 0.5);
    if (view) for (const pl of others()) pl.g.visible = false;
    // 軒と道のちょうちんは、ゆっくり揺れる（切れ目のない往復）
    eave.forEach((l, i) => { l.rotation.z = 0.07 * Math.sin(TAU * t / 3.6 + i * 0.9); });
    // 店番：09 ではお客のほうを向き、板を持ち上げてのれんへ。10 からは、のれんを押す（押しても戻る）
    const b = st.b, turn = smooth((b - 0.12) / 0.4), a = 0.5 - 0.5 * Math.cos(TAU * t / 2.6), pk = st.push * a * a;
    keeper.rotation.y = PI * turn; const lift = smooth(b / 0.22) * (1 - smooth((b - 0.6) / 0.25));
    arm.rotation.x = -1.2 * lift - 0.3 * turn * (1 - lift) - 0.1 * pk; arm.position.z = 0.1 * pk; keeper.rotation.x = -0.05 * pk * turn; keeper.position.y = 0.012 * Math.sin(TAU * t / 4.2);
    // 色の板：台の上 → 持ち上げる → のれんへ → 通った瞬間に縮んで、紙きれが棚へ落ちる
    { const k1 = smooth(b / 0.26), k2 = smooth((b - 0.26) / 0.34), k3 = smooth((b - 0.58) / 0.14);
      board.position.set(1.5625, lerp(lerp(0.93, 2.1, k1), 1.84, k2), lerp(lerp(-0.22, -0.55, k1), -1.2, k2) - 0.22 * k3); board.rotation.x = -PI / 2 * (1 - k1); board.scale.setScalar(Math.max(0.001, 1 - 0.8 * k3)); board.visible = b < 0.72;
      const f = smooth((b - 0.64) / 0.33); scrap.visible = b > 0.64; scrap.position.set(lerp(1.6, 1.98, f), lerp(1.74, BT + 0.004, f * f), lerp(-1.34, -1.52, f)); scrap.rotation.set(2.2 * (1 - f) * Math.sin(9 * f), 0.5 + 2 * (1 - f), 1.4 * (1 - f)); }
    // のれん：店番の前の2枚は押されて奥へ。分けるときは、通るすきまの両側が左右へ開く
    for (const n of noren) { const q = st.part * n.near; n.pv.rotation.z = n.dir * 1.2 * q; n.pv.rotation.x = 0.5 * q + (n.i >= 6 ? 0.46 * pk : n.i === 5 ? 0.12 * pk : 0) + 0.02 * Math.sin(TAU * t / 5 + n.i); }
    // 受け取る係と作業のコマ：小さく体を振って作業
    recv.rotation.y = PI + 0.25 * Math.sin(TAU * t / 5.2); workers.forEach((k, i) => { k.rotation.x = 0.07 + 0.05 * Math.sin(TAU * t / 2.2 + i * 2); k.rotation.y = 0.3 * Math.sin(TAU * t / 4.4 + i); });
    workL.intensity = 12 * st.lamp; lampB.material.emissiveIntensity = 0.25 + 1.75 * st.lamp;
    // 花火玉：導火線の火花 → 光の筋になって上がる
    { const s = st.shell, up = smooth(s / 0.82), fly = s >= 0.02 && s < 0.86; shell.visible = s < 0.02;
      const fz = st.fuse > 0.01 && s < 0.02; spark.visible = fz || fly; trail.visible = fly;
      if (fz) { spark.position.set(SH.x + 0.03, SH.y + 0.062, SH.z); spark.scale.setScalar(0.007 * (0.7 + 0.5 * Math.abs(Math.sin(t * 31)))); }
      else if (fly) { const e = 1 - Math.pow(1 - clamp01(s / 0.84), 2.2), r = lerp(0.03, 0.26, up); spark.position.set(lerp(SH.x, FTOP.x, e), lerp(SH.y, FTOP.y, e), lerp(SH.z, FTOP.z, e)); spark.scale.setScalar(r); const len = Math.max(0.001, lerp(0.1, 3.8, up) * (1 - smooth((s - 0.7) / 0.14))); trail.position.set(spark.position.x, spark.position.y - len / 2, spark.position.z); trail.scale.set(r * 0.8, len, r * 0.8); } }
    // 花火：着く直前にひらき、そのまま回りつづける
    { const k = st.fw, late = smooth((t - st.t13) / 0.9); fws.forEach((f, i) => { f.pts.visible = k > 0.001 && !(st.fwPh != null && i > 0); if (!f.pts.visible) return;
      const ph = st.fwPh != null ? st.fwPh : (((t - st.t13) / f.T + (i === 0 ? 0.3 : f.ph)) % 1 + 1) % 1, R = f.R * (1 - Math.pow(1 - ph, 3));
      f.dir.forEach((d, j) => { f.pos[j * 3] = d.x * R; f.pos[j * 3 + 1] = d.y * R - ph * ph * 1.4; f.pos[j * 3 + 2] = d.z * R; }); f.pts.geometry.attributes.position.needsUpdate = true;
      f.pts.material.opacity = Math.sin(PI * Math.pow(ph, 0.6)) * k * (i > 0 ? late : 1); }); }
  });

  // ================================================================ つなぎ
  // 08→09 ちょうちんが画面を横切る（1.0秒）：08 の右手前のちょうちんが右から左へ画面を覆い、覆った瞬間に場面が替わる（カメラの長い移動は見せない）
  FX["83>84"] = { dur: 1000, hop: 0, linear: 1, flat: 1, m0: 0.497, m1: 0.006, uiWorld: 1, uiFade: [0.52, 0.62, 0.38, 0.48], keepDur: true,
    cam: (S, e, W, tr) => { const B = e >= 0.5 ? tr.SB : tr.SA; S.p.copy(B.p); S.yaw = B.yaw; S.pitch = B.pitch; S.sig = B.sig; S.o.copy(B.o); S.hz = B.hz; S.sway = B.sway; },
    fx: (u, W, tr, end) => {
      const cut = u >= 0.5, L83 = lan83();
      W.ppS = [cut ? tr.SB : tr.SA]; W.setP(83, cut ? 0 : 1); W.setP(84, cut ? 1 : 0);
      g0.visible = cut; if (cut) for (const pl of only83()) pl.g.visible = false;
      const on = !end && u > 0.001 && u < 0.9; carry.visible = on; if (L83) L83.visible = !(u > 0.001);
      if (!on) return;
      // はじめの位置と大きさは、08 のちょうちんそのもの（舞台の座標に直す）
      _p.set(2.9, 0.9, 0); _s.setScalar(0.3);
      if (L83 && !cut) { W.W.updateMatrixWorld(true); const body = L83.isMesh ? L83 : (L83.children[0] || L83); L83.getWorldPosition(_p); W.holder.worldToLocal(_p); body.getWorldScale(_s); W.holder.getWorldScale(_hs); _s.multiplyScalar(1 / (_hs.x || 1)); if (!(_s.x > 0.03 && _s.x < 3)) _s.setScalar(0.3); tr._l0 = [_p.clone(), _s.x]; }
      else if (tr._l0) { _p.copy(tr._l0[0]); _s.setScalar(tr._l0[1]); }
      const k = inOut(clamp01(u / 0.4)), x1 = 1.5;
      if (u < 0.4) carry.position.set(lerp(_p.x, x1, k), lerp(_p.y, EYH, k), lerp(_p.z, EYZ - 0.75, k)); else carry.position.set(x1 - (u - 0.4) * 15 - Math.max(0, u - 0.6) * 10, EYH, EYZ - 0.75);
      carry.scale.setScalar(lerp(_s.x, 1.3, k));
    } };
  // 09→10 頼んだ絵がのれんの向こうで縮む（1.0秒）：カメラは板を追って少し寄るだけ
  FX["84>85"] = { dur: 1000, hop: 0, linear: 1, flat: 1, uiWorld: 1, uiFade: [0.38, 0.72, 0.05, 0.36], keepDur: true, fx: (u, W, tr, end) => { st.b = end ? Math.round(u) : clamp01(u / 0.92); st.push = end ? Math.round(u) : smooth((u - 0.8) / 0.2); } };
  // 10→11 のれんを分けて裏へ（1.2秒）：布が左右に開き、そのあいだをまっすぐ進む。裏の作業灯は、くぐるあいだに明るくなる
  FX["85>86"] = { dur: 1200, hop: 0, linear: 1, flat: 1, uiWorld: 1, uiFade: [0.6, 0.9, 0.04, 0.3], keepDur: true,
    cam: (S, e) => { S.p.y -= 0.2 * smooth(e / 0.5) * (1 - smooth((e - 0.8) / 0.2)); },   /* 軒のちょうちんの下とのれんを、少しかがんでくぐる（ちょうちんの下すれすれを通っていた） */
    fx: (u, W, tr, end) => { st.part = end ? 0 : smooth((u - 0.1) / 0.32) * (1 - smooth((u - 0.86) / 0.14)); st.lamp = end ? (u > 0.5 ? 1 : 0.12) : lerp(0.12, 1, smooth((u - 0.35) / 0.4)); } };
  // 11→12 作業台の上へ小さくなる（1.2秒）：台の天板へ降りながら寄る
  FX["86>87"] = { dur: 1200, hop: 0, flat: 1, uiWorld: 1, uiFade: [0.35, 0.7, 0.06, 0.38], keepDur: true };
  // 12→13 花火玉がもう一度上がる（1.5秒）：導火線に火花 → 元の大きさへまっすぐ引くと、屋台越しに光の筋が上がり、ひらく
  FX["87>88"] = { dur: 1500, hop: 0, flat: 1, uiWorld: 1, uiFade: [0.86, 0.98, 0.45, 0.75], keepDur: true, fx: (u, W, tr, end) => {   // uiFade：13 の文字とQRは、引いていくカメラのうしろから大きく入ってこないよう、置き場所の近くまで引いてから濃くなる
    if (end) { st.fuse = 0; st.shell = u > 0.5 ? 1 : 0; st.fw = u > 0.5 ? 1 : 0; st.fwPh = null; if (u > 0.5) st.t13 = W.now / 1000; return; }
    st.fuse = u < 0.16 ? 1 : 0; st.shell = clamp01((u - 0.12) / 0.5); st.fw = smooth((u - 0.58) / 0.06); st.fwPh = 0.3 * clamp01((u - 0.6) / 0.4);   // 引きの半ば（u 0.6）で上がりきってひらく
  } };
}

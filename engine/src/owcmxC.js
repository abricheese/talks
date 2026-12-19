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
  84: [-1.45, EYH, 6.2, 1], 85: [-1.45, EYH, 6.2, 1], 86: [-1.48, EYH, -3.0, 1], 87: [-2.75, 0.9 + EYH * 0.1, -7.95, 0.1], 88: [-2.75, EYH, -15, 1],
};

export function buildCmxC(w, A) {
  if (typeof location !== "undefined" && /[?&]dbg3/.test(location.search)) window.__T3 = THREE;   // すり抜けの点検用（?dbg3 のときだけ）
  const low = KIT.low, FX = w.FX, YA = new V3(0, 1, 0);
  if (!MOODS.yatai) MOODS.yatai = { ...MOODS.night, fog: 0.014, hemi: 0.82 };
  const L = (x, y, z) => new V3(x, y + GY, z).applyAxisAngle(YA, TH * RAD).add(new V3(OX, 0, OZ));
  for (const id of [84, 85, 86, 87, 88]) { const c = CAM[id], s = c[3]; A(id, L(c[0], c[1] - EYH * s, c[2] - EYZ * s), TH, "yatai", { ux: 0, hz: -3.6, sig: s, sway: id === 87 ? 0.6 : 1 }); }

  const g0 = w.place(OX, 0, OZ, TH, { r: 220, only: [84, 85, 86, 87, 88] }), g = grp(g0, 0, GY, 0);
  const st = { pap: 0, b: 0, push: 0, part: 0, lamp: 0.12, shell: 0, fuse: 0, fw: 0, fwPh: null, t13: -99 };   // 動く物の状態（遷移の fx が書き、止まっているときはページから決める）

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
  const NW = 0.5, NH = 0.5, NP = 0.525, SPLIT = 1;   // SPLIT：左から1枚目と2枚目のあいだ（x = -1.575）を分けて通る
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
  const keeper = koma(g, 1.42, -0.8, KOMA, 1.08), arm = grp(keeper, 0, 1.2, 0), armM = cyl(arm, 0.035, 0.04, 0.46, KOMA, 0, 0, 0, 8); armM.rotation.x = PI / 2; armM.position.set(0, 0, 0.36); arm.rotation.order = "YXZ";
  // 12/19 昼 本人「ただ仲介をしてるだけ感」「10 はアホな感じ」：店番に目（いつもお客＝カメラのほうを見たまま）。10 では目がぐるぐる、頭の横に「？」
  const face = grp(keeper, 0, 1.44 * 1.08 + 0.02, 0); face.rotation.y = -0.39;
  const eyes = [-1, 1].map(sx => sph(face, 0.03, "#2a1c14", sx * 0.075, 0.02, 0.196));
  const guru = [-1, 1].map(sx => { const cv = document.createElement("canvas"); cv.width = cv.height = 128; const c = cv.getContext("2d"); c.fillStyle = "#fff8ea"; c.beginPath(); c.arc(64, 64, 62, 0, TAU); c.fill(); c.strokeStyle = "#2a1c14"; c.lineWidth = 9; c.lineCap = "round"; c.beginPath(); for (let i = 0; i <= 120; i++) { const a = i / 120 * TAU * 2.6, r = 4 + 50 * i / 120; c[i ? "lineTo" : "moveTo"](64 + r * Math.cos(a), 64 + r * Math.sin(a)); } c.stroke();
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.CircleGeometry(0.075, 24), new THREE.MeshBasicMaterial({ map: tx, transparent: true, toneMapped: false })); m.position.set(sx * 0.085, 0.02, 0.225); m.rotation.y = sx * 0.38; face.add(m); return m; });
  const qm = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 256; const c = cv.getContext("2d"); c.font = "900 220px 'Noto Sans JP', sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round"; c.strokeStyle = "#1a1e28"; c.lineWidth = 26; c.strokeText("?", 128, 138); c.fillStyle = "#ffd27a"; c.fillText("?", 128, 138);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), new THREE.MeshBasicMaterial({ map: tx, transparent: true, toneMapped: false, depthWrite: false, fog: false })); m.rotation.y = -0.39; m.renderOrder = 5; g.add(m); return m; })();
  // のれんの奥で受け取る係（作業スレッドの1人）
  const recv = koma(g, 0.2, -2.3, M(KOMA2, { e: 0.3 }), 0.92); recv.visible = false;   // 12/19 本人「11ページ目の作業スレッドと位置が違いすぎる」「のれんに隠れるぐらいでも」：手前の受け取る人は置かず、作業場の奥のコマ（11と同じ人）を作業スレッドにする   // 12/19 昼：09 で店番と模型に隠れないよう左・少し手前へ（1.2, -2.5 → 0.2, -2.3）。暗い奥でも見えるよう少し光らせる
  // 12/19 朝 本人「図で示すのなら図の説明を入れるべき、前にいる人と後ろにいる人の比喩表現の説明」：09 の図の札（人の頭の上に、細い線でつなぐ）。
  // 09 のあいだだけ濃く、09 を出入りする遷移で薄くなる
  const signs = [];
  const sign = (who, l1, l2, x, y, z, a, b, SC = 2.2) => {
    const cv = document.createElement("canvas"), H = l2 ? 300 : 190; let c = cv.getContext("2d"); c.font = "900 110px 'Noto Sans JP', sans-serif"; const W = l2 ? 1024 : Math.ceil(c.measureText(l1).width + 96); cv.width = W; cv.height = H; c = cv.getContext("2d");
    c.fillStyle = "rgba(18,22,30,0.88)"; c.beginPath(); c.roundRect(6, 6, W - 12, H - 12, 36); c.fill(); c.strokeStyle = "#ffd27a"; c.lineWidth = 8; c.stroke();
    c.fillStyle = "#ffd27a"; c.font = "900 110px 'Noto Sans JP', sans-serif"; c.textBaseline = "middle"; c.fillText(l1, 48, l2 ? 96 : H / 2);
    if (l2) { c.fillStyle = "#ffffff"; c.font = "800 84px 'Noto Sans JP', sans-serif"; c.fillText(l2, 48, 210); }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false, fog: false });
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(SC * W / 1024, SC * H / 1024), mat); pl.position.set(x, y, z); pl.renderOrder = 5; g.add(pl);
    const lm = new THREE.MeshBasicMaterial({ color: "#ffd27a", transparent: true, toneMapped: false, fog: false, depthTest: false });   // 矢印は台や模型に隠れない
    const A = new V3(...a), B = new V3(...b), D = B.clone().sub(A), len = D.length(); D.normalize();
    const ln = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, len - 0.14, 8), lm); ln.position.copy(A).addScaledVector(D, (len - 0.14) / 2); ln.quaternion.setFromUnitVectors(new V3(0, 1, 0), D); g.add(ln);   // 矢印の線（太さのある棒）
    const hm = new THREE.MeshBasicMaterial({ color: "#ffd27a", transparent: true, toneMapped: false, fog: false, depthTest: false }), hd = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.15, 12), hm);
    hd.position.copy(B).addScaledVector(D, -0.08); hd.quaternion.setFromUnitVectors(new V3(0, 1, 0), D); g.add(hd); ln.renderOrder = hd.renderOrder = 6;   // 矢印の先
    signs.push({ mats: [mat, lm, hm], objs: [pl, ln, hd] });
  };
  // 12/19 昼 本人「屋台を画面いっぱいに、矢印で、図で見ればわかることを書くな」：札は名前だけ。お客側の台の前の面に2段で貼り、それぞれの人へ矢印を上に伸ばす（顔・ちょうちん・屋根に重ならない）
  sign("front", "話し相手のClaude", "", 0.54, 0.26, 0.07, [1.02, 0.4, 0.07], [1.05, 1.06, 0.07], 1.5);   // 矢印は台の前の面に沿って上へ（09 のカメラから見て、先が人の体に重なる所まで）
  sign("back", "作業スレッドのClaude", "", 0, 0.66, 0.07, [-0.25, 0.94, 0.12], [-1.85, 1.05, -9.25], 1.5);   // 作業場の奥のコマ（11で話しかける人）を指す
  w.idles.push((t, W) => { const tr = W.tr; let a = 0;
    if (!tr) a = W.id === 84 || W.id === 85 ? 1 : 0; else if (tr.F + tr.T === 169) a = 1; else if (tr.T === 85 || tr.F === 85) { const u = W.u ?? 0, k = tr.F === 85 ? 1 - u : u; a = smooth((k - 0.6) / 0.3); } else if (tr.T === 84 || tr.F === 84) { const u = W.u ?? 0, k = tr.F === 84 ? 1 - u : u; a = tr.F === 83 ? smooth((k - 0.62) / 0.33) : smooth((k - 0.6) / 0.3); }   /* 08→09 は模型から引くカメラが札のそばを通るので、通りすぎてから濃くする */
    for (const s of signs) { for (const o of s.objs) o.visible = a > 0.003; for (const m of s.mats) m.opacity = a; } });
  // 頼んだ絵（色の板）と、届いた紙きれ
  // 色の板（奥で作った物）と、頼みごとの紙きれ。どちらも真ん中が原点の立てた板（寝かせるときは回す）
  const board = grp(g); board.rotation.order = "YXZ"; { const cs = ["#ff8a8a", "#8ad0ff", "#ffe08a", "#9aff9a"]; box(board, 0.46, 0.34, 0.016, "#f4f1e8", 0, -0.17, 0); cs.forEach((c, i) => box(board, 0.2, 0.14, 0.02, M(c, { e: 0.35 }), (i % 2 ? 0.105 : -0.105), (i < 2 ? 0.01 : -0.15), 0)); }
  const scrap = grp(g); scrap.rotation.order = "YXZ"; { box(scrap, 0.22, 0.16, 0.006, M("#f3efe2", { e: 0.3 }), 0, -0.08, 0); box(scrap, 0.11, 0.022, 0.008, M("#e6247d", { e: 0.3 }), -0.035, 0.045, 0); for (let k = 0; k < 3; k++) box(scrap, 0.16 - k * 0.03, 0.012, 0.008, "#8a90a0", -0.01 - k * 0.015, 0.012 - k * 0.03, 0); }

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
  const papers = [[-0.125, 0.56, 0.1], [-0.02, 0.565, -0.04], [0.085, 0.56, -0.12]].map((q, i) => { const p = part(q[0], q[1]); p.rotation.y = q[2]; p.rotation.x = -0.12; box(p, 0.09, 0.055, 0.002, "#eef0f6", 0, 0, 0); box(p, 0.05, 0.008, 0.003, ["#e6247d", "#12a5c5", "#f2b632"][i], -0.014, 0.04, 0.001); for (let k = 0; k < 3; k++) box(p, 0.066 - k * 0.01, 0.004, 0.003, "#aab1c2", -0.006 - k * 0.005, 0.028 - k * 0.009, 0.001); box(p, 0.012, 0.02, 0.012, "#8a6a4a", 0, 0, -0.012); return p; });
  // 3枚目の紙は、11 までは作業のコマの手元（台の奥）にある。11→12 で台の上をすべって列に並ぶ（カメラはそれを追う）
  const PAP1 = papers[2].position.clone(), PAP0 = new V3(-1.95, BT, -8.98);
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
  const FTOP = new V3(11, 9.5, -52), FDIR = FTOP.clone().sub(SH).normalize(), FQ = new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), FDIR);   // 12→13：花火玉は台から奥の空へ斜めに上がり、13 の正面の空でひらく（カメラはそれを追って浜へ出る）

  // ---- 13 の花火（作業場の奥の浜の空）。位相は時間で回り、始めと終わりで明るさが 0 なので切れ目がない
  const fws = [[FTOP.x, FTOP.y, FTOP.z, "#ffd27a", 4.6, 3.6, 0], [-26, 11, -64, "#8ad0ff", 4.4, 4.3, 0.42], [20, 7.6, -58, "#ff8fb8", 3.4, 3.9, 0.71]].map((q, i) => {
    const n = low ? 36 : 84, pos = new Float32Array(n * 3), dir = [], r = rng(60 + i); for (let j = 0; j < n; j++) { const a = r() * TAU, b = Math.acos(2 * r() - 1); dir.push(new V3(Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a))); }
    const ge = new THREE.BufferGeometry(); ge.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(ge, new THREE.PointsMaterial({ color: q[3], size: 0.3, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false })); pts.position.set(q[0], q[1], q[2]); pts.frustumCulled = false; g.add(pts);
    return { pts, pos, dir, R: q[4], T: q[5], ph: q[6] };
  });

  // ---- 13 の浜（作業場の奥）：ちょうちんの列。どのページでも同じ所に立っている
  { const poles = [[-12, -25, 2.7], [-6.5, -26.5, 2.7], [-1, -27, 2.7], [4.5, -26.5, 2.7], [10, -25, 2.7]];
    poles.forEach(q => cyl(g, 0.04, 0.05, q[2], "#555a66", q[0], 0, q[1], 6));
    for (let k = 0; k < poles.length - 1; k++) { const a = poles[k], b = poles[k + 1], n = 4; for (let i = 1; i <= n; i++) { const u = i / (n + 1), sag = 0.45 * Math.sin(PI * u); eave.push(lantern(g, lerp(a[0], b[0], u), lerp(a[2], b[2], u) - sag - 0.2, lerp(a[1], b[1], u), i % 2 ? LAN : "#ff8f3a", 0.14)); } } }

  // ---- 08 の全景の模型（お客側の台の上）。12/19 本人が選んだ案「全景は屋台の台の上の模型だった」
  // 上の面は、08 の止まった絵そのもの（08 の見え方で世界を1回描いた絵）を、地形の起伏（桜島）のある面に真上から写したもの。
  // 模型の真上・画面いっぱいの位置（S0）から見ると 08 の絵とぴったり同じになるので、そこから引くと木のふちと台が入ってくる
  // 模型は、お客に見えるよう手前へ 35度かたむけて立てかけてある（うしろに支えの板）。真上ではなく、面にまっすぐ向いた位置（S0）から見ると 08 の絵と重なる
  const MD = { cx: 0.45, zf: -0.05, hb: 0.25, y: 0.9, t: 0.035, b: 0.03, tau: 35 * RAD }, TANV = Math.tan(19 * RAD), XA = new V3(1, 0, 0);
  const model = grp(g, MD.cx, MD.y, MD.zf), mIn = grp(model, 0, 0, -(MD.hb + MD.b)), topMat = new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false, fog: false }); model.rotation.x = MD.tau;
  box(g, 0.5, 2 * (MD.hb + MD.b) * Math.sin(MD.tau) - 0.03, 0.03, "#4a3524", MD.cx, MD.y, MD.zf - 2 * (MD.hb + MD.b) * Math.cos(MD.tau) + 0.03);   // 支えの板
  { const cv = document.createElement("canvas"); cv.width = 64; cv.height = 36; const c = cv.getContext("2d"); c.fillStyle = "#3f5f50"; c.fillRect(0, 0, 64, 36); c.fillStyle = "#1c3f96"; c.fillRect(36, 6, 28, 22); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; topMat.map = t; }   // 絵を描けない表示（描く前）のための仮の色
  const so83 = w.stateOf.bind(w), asp = () => { const v = w.view; return v && v.aspect ? v.aspect : 16 / 9; };
  const eyeOf = (S, out) => out.copy(new V3(0, EYH, EYZ)).sub(S.o).applyAxisAngle(XA, -S.pitch).applyAxisAngle(YA, S.yaw).multiplyScalar(S.sig).add(S.p);
  const SAK = [[0.01, 5.55], [0.75, 5.6], [1.25, 6.0], [1.9, 5.5], [3.0, 3.9], [4.6, 2.2], [6.4, 0.95], [8.2, 0.22], [9.3, 0.0]];
  const hSak = (x, z) => { const r = Math.hypot(x - 15, (z - 3) / 0.92); if (r >= 9.3) return 0; for (let i = 1; i < SAK.length; i++) if (r <= SAK[i][0]) return lerp(SAK[i - 1][1], SAK[i][1], (r - SAK[i - 1][0]) / (SAK[i][0] - SAK[i - 1][0])); return 0; };
  let mKey = "", rt = null, cam83 = null; const c0 = new V3(0, EYH, EYZ - MD.hb / TANV), _q = new V3(), _ce = new V3(), _m = new V3();
  // 画面の点（-1..1）→ 08 の舞台の座標での地面の点。カメラがあればその見え方そのもの（左右にずれた投影でも合う）、無ければ真ん中の決まりの見え方で
  const buildModel = () => { const a = asp(), cam = cam83, key = a.toFixed(4) + (cam ? "|" + cam.projectionMatrix.elements.map(v => v.toFixed(4)).join(",") + "|" + cam.matrixWorld.elements.map(v => v.toFixed(3)).join(",") : ""); if (key === mKey) return; mKey = key;
    for (const o of [...mIn.children]) { mIn.remove(o); if (o.geometry) o.geometry.dispose(); }
    if (cam) { cam.updateMatrixWorld(true); w.holder.updateMatrixWorld(true); w.holder.worldToLocal(cam.getWorldPosition(_ce)); } else _ce.set(0, EYH, EYZ);
    const ce = _ce.clone(), R = so83(83), sg = R.sig, gz = R.o.z - R.p.y / sg;   // gz：08 の舞台の座標での地面の奥行き（文字の板は地面より手前＝上空にある）
    const gnd = (sx, sy, out) => { if (cam) { w.holder.worldToLocal(out.set(sx, sy, 0.5).unproject(cam)); } else out.set(sx * a * TANV * 1, EYH + sy * TANV * 1, EYZ - 1); out.sub(ce); const t = (gz - ce.z) / out.z; return out.multiplyScalar(t).add(ce); };
    const prj = (q, out) => { if (cam) { w.holder.localToWorld(out.copy(q)).project(cam); return out; } const f = 1 / (EYZ - q.z); return out.set(q.x * f / (a * TANV), (q.y - EYH) * f / TANV, 0); };
    const cs = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(c => gnd(c[0], c[1], new V3())), x0 = Math.min(...cs.map(c => c.x)), x1 = Math.max(...cs.map(c => c.x)), y0 = Math.min(...cs.map(c => c.y)), y1 = Math.max(...cs.map(c => c.y));
    const lam = 2 * MD.hb / (y1 - y0), hw = (x1 - x0) * lam / 2, hb = MD.hb, mid = new V3((x0 + x1) / 2, (y0 + y1) / 2, gz); c0.copy(mid).sub(ce).multiplyScalar(lam).add(ce);
    const NX = 112, NZ = 64, pos = [], uv = [], idx = [];
    for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) { gnd(-1 + 2 * i / NX, -1 + 2 * j / NZ, _q); const X = R.p.x + (_q.y - R.o.y) * sg, Z = R.p.z + (_q.x - R.o.x) * sg; _q.z += hSak(X, Z) / sg;
      _m.copy(_q).sub(ce).multiplyScalar(lam).add(ce).sub(c0); pos.push(_m.x, MD.t + _m.z, -_m.y); prj(_q, _m); uv.push(0.5 + 0.5 * _m.x, 0.5 + 0.5 * _m.y); }
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const p0 = j * (NX + 1) + i, p1 = p0 + NX + 1; idx.push(p0, p0 + 1, p1, p0 + 1, p1 + 1, p1); }
    const ge = new THREE.BufferGeometry(); ge.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); ge.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); ge.setIndex(idx); ge.computeVertexNormals();
    const top = new THREE.Mesh(ge, topMat); top.castShadow = top.receiveShadow = false; top.frustumCulled = false; mIn.add(top);
    const WD = "#6a4a30", b = MD.b; box(mIn, 2 * hw + 2 * b, MD.t - 0.004, 2 * hb + 2 * b, "#4a3524", 0, 0, 0);   // 土台と、木のふち（内側のへりが、S0 の画面のへりに重なる）
    for (const sz of [-1, 1]) box(mIn, 2 * hw + 2 * b, MD.t + 0.012, b, WD, 0, 0, sz * (hb + b / 2)); for (const sx of [-1, 1]) box(mIn, b, MD.t + 0.012, 2 * hb, WD, sx * (hw + b / 2), 0, 0);
    mIn.traverse(o => o.layers.enable(2));
    // 12/19 夕 本人「ミニチュアは実在感を持ってほしい」：全景の上のスライドの板・柱・道しるべの灯りは、絵ではなく本物の小さな立体として模型の上に立つ。
    // 世界 → 08 の舞台 → 目を中心に縮める → 模型の中、の1つの行列。S0 から見ると本物とぴったり重なり、引くと立体として見える
    if (w.cmxTop) { if (!mini) { mini = w.cmxTop.clone(true); mini.visible = true; mini.matrixAutoUpdate = false; mini.traverse(o => { o.castShadow = o.receiveShadow = false; o.frustumCulled = false; }); mTop.add(mini); }
      const P = new THREE.Matrix4().set(0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1), T = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z), Sc = k => new THREE.Matrix4().makeScale(k, k, k);
      const RX = new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 1);
      mini.matrix.copy(T(0, MD.t, 0)).multiply(RX).multiply(T(ce.x - c0.x, ce.y - c0.y, ce.z - c0.z)).multiply(Sc(lam)).multiply(T(-ce.x, -ce.y, -ce.z)).multiply(T(R.o.x, R.o.y, R.o.z)).multiply(Sc(1 / sg)).multiply(P).multiply(T(-R.p.x, -R.p.y, -R.p.z)); mini.matrixWorldNeedsUpdate = true;
      for (const c of mini.children) { _m.copy(c.position).applyMatrix4(mini.matrix); c.visible = Math.abs(_m.x) < hw && Math.abs(_m.z) < hb; } } };   // 木のふちの外にはみ出す物（08 の画面の外の物）は置かない
  let mini = null; const mTop = grp(model, 0, 0, -(MD.hb + MD.b));
  // 模型の面にまっすぐ向いた・画面いっぱいの見え方（08 の絵とぴったり重なる）
  const S0of = SB => { buildModel(); const pc = new V3(0, MD.t, -(MD.hb + MD.b)).applyAxisAngle(XA, MD.tau).add(model.position); return { p: L(pc.x, pc.y, pc.z), yaw: TH * RAD, pitch: PI / 2 - MD.tau, sig: 1, o: c0.clone(), hz: SB.hz, sway: 0 }; };
  // 08 の止まった絵を、模型の上の面に描く（つなぎの始めに1回）
  const snap = (renderer, camera) => {   // 模型の形は S0 を決めたとき（同じコマのカメラの位置）に作ってある。カメラはゆっくり漂うので、ここでは作り直さない
    const size = renderer.getDrawingBufferSize(new THREE.Vector2()), wd = Math.min(2048, Math.max(256, Math.round(size.x))), ht = Math.max(2, Math.round(wd * size.y / size.x));
    if (!rt || rt.width !== wd || rt.height !== ht) { if (rt) rt.dispose(); rt = new THREE.WebGLRenderTarget(wd, ht, { type: THREE.HalfFloatType }); rt.texture.minFilter = rt.texture.magFilter = THREE.LinearFilter; topMat.map = rt.texture; topMat.needsUpdate = true; }
    let scene = w.root; while (scene.parent) scene = scene.parent;
    const keepV = w.places.map(pl => pl.g.visible);   // 描いたあと、場所の見える・見えないを元に戻す（戻さないと、替わった最初の1コマだけ屋台が消えて世界が見えていた）
    const keepM = w.W.matrix.clone(), mood = { ...w.mood }, keepC = [w.mood.topC.clone(), w.mood.horC.clone(), w.mood.landC.clone(), w.mood.seaC.clone(), w.mood.sunC.clone()];
    const R = so83(83), mi = MOODS[w.A[83].mood], pv = w.pres[83];
    w._pid = 83; w.apply(R, 0); w._pid = null; w.applyMood(mi, mi, 0); const hc = w.homeM.color.clone(); if (w.homeCol) w.homeCol(R.sig);
    g0.visible = false; if (w.cmxHide83) w.cmxHide83(); if (w.cmxTop) w.cmxTop.visible = false;   // 板と道しるべは模型の上の立体が受け持つ（絵には描かない）
    const fc = scene.fog && scene.fog.color.clone(), fd = scene.fog && scene.fog.density; if (scene.fog) { scene.fog.color.copy(w.mood.horC); scene.fog.density = w.mood.fog * (w.fogWorld ? R.sig : 1); }
    const mask = camera.layers.mask, prev = renderer.getRenderTarget(), bg = scene.background;
    camera.layers.set(2); scene.background = null; renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, camera);
    renderer.setRenderTarget(prev); camera.layers.mask = mask; scene.background = bg; w.homeM.color.copy(hc);
    if (scene.fog) { scene.fog.color.copy(fc); scene.fog.density = fd; }
    w.W.matrix.copy(keepM); w.W.matrixWorldNeedsUpdate = true;
    Object.assign(w.mood, mood); w.mood.topC.copy(keepC[0]); w.mood.horC.copy(keepC[1]); w.mood.landC.copy(keepC[2]); w.mood.seaC.copy(keepC[3]); w.mood.sunC.copy(keepC[4]);
    const D = w.dome.material.uniforms; D.top.value.copy(keepC[0]); D.hor.value.copy(keepC[1]);
    w.refreshMood(); w.places.forEach((pl, i) => { pl.g.visible = keepV[i]; }); };
  { const pp0 = w.portalPass.bind(w); w.portalPass = (renderer, camera, ...rest) => { cam83 = camera; pp0(renderer, camera, ...rest); const tr = w.tr;
      if (tr && tr.F === 83 && tr.T === 84 && !tr._snap) { tr._snap = true; try { if (tr._S0) { mKey = ""; buildModel(); tr._S0.o.copy(c0); }   /* このコマのカメラの位置で模型の形を合わせ直す（カメラはゆっくり漂っている） */ snap(renderer, camera); } catch (e) { console.warn("snap83", e); } } }; }
  buildModel();
  const HIDE = [[-4, -30], [13, -13], [-20, -22], [-8, -13]];   // 屋台のまわりに重なる XR Kaigi の場所（受賞の舞台・部屋など）は、屋台のページのあいだ描かない
  const others = () => w.places.filter(pl => pl.g !== g0 && HIDE.some(q => Math.abs(pl.g.position.x - q[0]) < 0.01 && Math.abs(pl.g.position.z - q[1]) < 0.01));
  const only83 = () => w.places.filter(pl => pl.g !== g0 && pl.only && pl.only.includes(83) && !pl.only.includes(84));
  const _p = new V3(), _s = new V3(), _hs = new V3();

  // ---- 毎フレーム：状態から物を置く
  w.idles.push((t, W) => {
    const tr = W.tr, id = W.id, mine = id >= 84 && id <= 88;
    if (!tr) {
      st.pap = id >= 87 ? 1 : 0; st.b = id >= 85 ? 1 : 0; st.part = 0; st.lamp = id >= 86 ? 1 : 0.12; st.shell = id >= 88 ? 1 : 0; st.fuse = 0; st.fw = id === 88 ? 1 : 0; st.fwPh = null; }
    if (!g0.visible) return;
    const view = (!tr && mine) || (!!tr && tr.F >= 84 && tr.T <= 88) || (!!tr && tr.F === 83 && tr.T === 84);
    if (view) for (const pl of others()) pl.g.visible = false;
    // 軒と道のちょうちんは、ゆっくり揺れる（切れ目のない往復）
    eave.forEach((l, i) => { l.rotation.z = 0.07 * Math.sin(TAU * t / 3.6 + i * 0.9); });
    // 店番（12/19 昼の作り直し）：お客（カメラ）から紙が来る → 見もせず腕だけ後ろへ回して奥へ放る → 奥の人が作った板が戻る → そのまま前へ差し出す。9秒の切れ目のない繰り返し。
    // 10（st.b = 1）は同じ流れのまま、何も分かっていない様子：体がふらふら、目がぐるぐる、頭の横に「？」、紙は逆さに持ち上げて眺める
    { const arr84 = !tr && id === 84; if (arr84 && !st.was84) st.t9 = t; st.was84 = arr84;   // 12/19 本人「9ページ目に移動したタイミングでちょうど受け取って後ろに流すっていうのが始まるタイミングがいい」：09に着いた時から数える
      const aho = st.b, p = tr && tr.T === 84 ? 0 : ((((t - (st.t9 ?? 0)) / 9) % 1) + 1) % 1, seg = (a, b) => smooth((p - a) / (b - a)), pk = 0;
      const sw = seg(0.2, 0.31) - seg(0.6, 0.73), hold = seg(0.09, 0.13) * (1 - seg(0.2, 0.25)), give = seg(0.71, 0.78) * (1 - seg(0.84, 0.93));
      keeper.rotation.y = 0; keeper.rotation.x = 0; keeper.rotation.z = aho * (0.09 + 0.07 * Math.sin(TAU * t / 3)); keeper.position.y = 0.012 * Math.sin(TAU * t / 4.5);
      arm.rotation.y = PI * sw; arm.rotation.x = -0.1 - 0.55 * aho * hold - 0.18 * give; arm.position.z = 0; armM.position.z = 0.36 + 0.1 * give;
      face.rotation.z = aho * 0.3 * Math.sin(TAU * t / 4.5); eyes.forEach(e => e.scale.setScalar(0.03 * Math.max(0.03, 1 - aho))); guru.forEach((m, i) => { m.visible = aho > 0.02; m.scale.setScalar(Math.max(0.001, aho)); m.rotation.z = (i ? -1 : 1) * TAU * (t / 1.5 % 1); });
      qm.visible = aho > 0.02; qm.material.opacity = aho; qm.position.set(1.9, 1.86 + 0.03 * Math.sin(TAU * t / 3), -0.8); qm.rotation.z = -0.2 + 0.12 * Math.sin(TAU * t / 4.5); qm.scale.setScalar(0.6 + 0.4 * aho);
      keeper.updateWorldMatrix(true, true); _hs.set(0, 0.05, 0.6 + 0.1 * give); arm.localToWorld(_hs); g.worldToLocal(_hs);   // 手の先（場所の中の座標）
      const S0 = _p.set(2.7, 1.05, 1.7), RX = 0.1, RY = 0.915, RZ = -1.72;   // 画面の右の外（お客の側）と、奥の人の前の棚の上
      // 紙きれ：お客から手へ → 手に持ったまま後ろへ → 奥の人の前へ放る → 板の下に隠れる
      { const k0 = seg(0.0, 0.1), k2 = seg(0.31, 0.4), inHand = p >= 0.1 && p < 0.31; scrap.visible = p < 0.47;
        if (p < 0.1) { scrap.position.lerpVectors(S0, _hs, k0); scrap.position.y += 0.12 * Math.sin(PI * k0) + 0.08; scrap.rotation.set(-0.5 + 0.3 * k0, -0.39, 0.5 * (1 - k0)); }
        else if (inHand) { scrap.position.copy(_hs); scrap.position.y += 0.08 + 0.1 * aho * hold; scrap.rotation.set(lerp(-1.25, -0.1, aho * hold), arm.rotation.y - 0.39 * (1 - sw), PI * aho * seg(0.11, 0.17)); }
        else { scrap.position.set(lerp(_hs.x, RX, k2), lerp(_hs.y + 0.08, RY + 0.085, k2) + 0.2 * Math.sin(PI * k2), lerp(_hs.z, RZ, k2)); scrap.rotation.set(lerp(-1.25, -PI / 2, k2), PI * (1 - k2), PI * aho); if (k2 >= 1) { scrap.position.set(RX, RY, lerp(RZ + 0.08, -3.6, seg(0.4, 0.47))); scrap.rotation.set(-PI / 2, 0, PI * aho); } } }   // 棚に落ちたら、のれんの奥（作業場）へすべっていく
      // 色の板：奥の人の前で紙の上に描き上がる → 手へ放り返す → 持ったまま前へ → 立ててお客へ差し出す → お客の手もとへ
      { const gr = seg(0.4, 0.5), k1 = seg(0.5, 0.6), up = seg(0.66, 0.76), out = seg(0.8, 0.95); board.visible = p > 0.42 && p < 0.95; board.scale.setScalar(1);
        if (p < 0.5) { board.position.set(RX, RY + 0.012, lerp(-3.6, RZ - 0.09, seg(0.42, 0.5))); board.rotation.set(-PI / 2, 0, 0); }   // 奥で作られた板が、棚をすべって戻ってくる
        else if (p < 0.6) { board.position.set(lerp(RX, _hs.x, k1), lerp(RY + 0.012, _hs.y + 0.05, k1) + 0.2 * Math.sin(PI * k1), lerp(RZ - 0.09, _hs.z, k1)); board.rotation.set(-PI / 2, 0, 0); }
        else if (p < 0.8) { board.position.copy(_hs); board.position.y += 0.05 + 0.03 * up; board.rotation.set(lerp(-PI / 2, -0.08, up), arm.rotation.y * 0 - 0.39 * up, 0); }
        else { const hx = _hs.x, hy = _hs.y + 0.08, hz = _hs.z; board.position.set(lerp(hx, S0.x, out), lerp(hy, S0.y + 0.25, out) + 0.1 * Math.sin(PI * out), lerp(hz, S0.z, out)); board.rotation.set(-0.08, -0.39, 0); } }
      // 奥の人：紙が届くと棚へかがんで作る
      const wk = seg(0.38, 0.43) * (1 - seg(0.49, 0.54)); recv.rotation.y = PI + 0.25 * Math.sin(TAU * t / 4.5) * (1 - wk); recv.rotation.x = 0.2 * wk + 0.04 * wk * Math.sin(TAU * t / 0.75);
      st._pk = pk; }
    // のれん：店番の前の2枚は押されて奥へ。分けるときは、通るすきまの両側が左右へ開く
    for (const n of noren) { const q = st.part * n.near; n.pv.rotation.z = n.dir * 1.2 * q; n.pv.rotation.x = 0.5 * q + 0.02 * Math.sin(TAU * t / 5 + n.i); }
    // 受け取る係と作業のコマ：小さく体を振って作業
    workers.forEach((k, i) => { k.rotation.x = 0.07 + 0.05 * Math.sin(TAU * t / 2.2 + i * 2); k.rotation.y = 0.3 * Math.sin(TAU * t / 4.4 + i); });
    { const k = st.pap, e2 = k * k * (3 - 2 * k); papers[2].position.lerpVectors(PAP0, PAP1, e2); workers[1].rotation.x += 0.3 * Math.sin(PI * clamp01(k * 1.4)); }
    workL.intensity = 12 * st.lamp; lampB.material.emissiveIntensity = 0.25 + 1.75 * st.lamp;
    // 花火玉：導火線の火花 → 光の筋になって上がる
    { const s = st.shell, up = smooth(s / 0.82), fly = s >= 0.02 && s < 0.86; shell.visible = s < 0.02;
      const fz = st.fuse > 0.01 && s < 0.02; spark.visible = fz || fly; trail.visible = fly;
      if (fz) { spark.position.set(SH.x + 0.03, SH.y + 0.062, SH.z); spark.scale.setScalar(0.007 * (0.7 + 0.5 * Math.abs(Math.sin(t * 31)))); }
      else if (fly) { const e = 1 - Math.pow(1 - clamp01(s / 0.84), 2.2), r = lerp(0.03, 0.26, up); spark.position.set(lerp(SH.x, FTOP.x, e), lerp(SH.y, FTOP.y, e), lerp(SH.z, FTOP.z, e)); spark.scale.setScalar(r); const len = Math.max(0.001, lerp(0.1, 3.8, up) * (1 - smooth((s - 0.7) / 0.14))); trail.position.copy(spark.position).addScaledVector(FDIR, -len / 2); trail.quaternion.copy(FQ); trail.scale.set(r * 0.8, len, r * 0.8); } }
    // 花火：着く直前にひらき、そのまま回りつづける
    { const k = st.fw, late = smooth((t - st.t13) / 0.9); fws.forEach((f, i) => { f.pts.visible = k > 0.001 && !(st.fwPh != null && i > 0); if (!f.pts.visible) return;
      const ph = st.fwPh != null ? st.fwPh : (((t - st.t13) / f.T + (i === 0 ? 0.3 : f.ph)) % 1 + 1) % 1, R = f.R * (1 - Math.pow(1 - ph, 3));
      f.dir.forEach((d, j) => { f.pos[j * 3] = d.x * R; f.pos[j * 3 + 1] = d.y * R - ph * ph * 1.4; f.pos[j * 3 + 2] = d.z * R; }); f.pts.geometry.attributes.position.needsUpdate = true;
      f.pts.material.opacity = Math.sin(PI * Math.pow(ph, 0.6)) * k * (i > 0 ? late : 1); }); }
  });

  // ================================================================ つなぎ
  // 08→09 全景は屋台の台の上の模型だった（1.5秒）：08 の絵は、動き出した瞬間に「台の上の模型を真上から画面いっぱいに見た絵」に替わる（同じ絵なので切れ目は見えない）。
  // そこから引くと木のふち・台・店番が入ってきて、向きを起こしながら 09 の屋台の正面に着く。08 の文字と登壇者は模型の側に置いたまま、一緒に小さくなって薄れる
  const _e0 = new V3(), _e1 = new V3(), _ec = new V3(), _ee = new V3(), _dd = new V3(), BACK = new V3(0, 0, 1).applyAxisAngle(YA, TH * RAD);
  FX["83>84"] = { dur: 1500, hop: 0, linear: 1, flat: 1, m0: 0, m1: 0.5, uiWorld: 1, uiFade: [0.02, 0.2, 0.05, 0.4], keepDur: true,
    cam: (S, e, W, tr) => { const B = tr.SB; if (!tr._S0) { tr._S0 = S0of(B); tr._SA0 = tr.SA; tr.SA = tr._S0; } const A0 = tr._S0;
      eyeOf(A0, _e0); eyeOf(B, _e1); _ec.copy(_e0).addScaledVector(BACK, 0.32 * _dd.copy(_e1).sub(_e0).dot(BACK)); _ec.y = _e0.y + 0.12;   /* はじめはまっすぐ手前へ引く（軒のちょうちんのあいだ・札の右を通る） */
      const q = e, gq = 1 - q; _ee.set(gq * gq * _e0.x + 2 * gq * q * _ec.x + q * q * _e1.x, gq * gq * _e0.y + 2 * gq * q * _ec.y + q * q * _e1.y, gq * gq * _e0.z + 2 * gq * q * _ec.z + q * q * _e1.z);
      const lk = v => Math.atan2(v.y - A0.p.y, Math.max(1e-5, _dd.copy(v).sub(A0.p).dot(BACK))), look = Math.max(0, A0.pitch + lk(_ee) - lk(_e0));   // 模型を見つづける見下ろしの角度（はじめは S0 の角度そのもの）   // 模型を見つづける見下ろしの角度（真上の 90度から）
      S.yaw = B.yaw; S.pitch = lerp(Math.min(A0.pitch, look), B.pitch, smooth((q - 0.3) / 0.7)); S.sig = 1; S.o.copy(A0.o).lerp(B.o, q); S.hz = B.hz; S.sway = 0;
      _dd.set(0, EYH, EYZ).sub(S.o).applyAxisAngle(XA, -S.pitch).applyAxisAngle(YA, S.yaw); S.p.copy(_ee).sub(_dd); },
    fx: (u, W, tr, end) => { if (end) return; if (tr._S0) W.ppS = [tr._S0, tr.SB];
      for (const pl of only83()) pl.g.visible = false; for (const pl of others()) pl.g.visible = false; if (W.cmxHide83) W.cmxHide83(); g0.visible = true; } };
  // 09→10（12/19 昼 本人「同じアングルでそのまま文字だけ変える」）：カメラは動かない。文字は置いた場所で入れ替わり、店番が何も分かっていない様子に変わる（0.8秒）
  FX["84>85"] = { dur: 1300, hop: 0, linear: 1, flat: 1, uiWorld: 1, uiThrow: 0.42, uiFade: [0.0, 0.01, 0.85, 0.98], keepDur: true, fx: (u, W, tr, end) => { st.b = end ? Math.round(u) : smooth(u); } };
  // 10→11 のれんを分けて裏へ（1.2秒）：布が左右に開き、そのあいだをまっすぐ進む。裏の作業灯は、くぐるあいだに明るくなる
  FX["85>86"] = { dur: 1200, hop: 0, linear: 1, flat: 1, uiWorld: 1, uiFade: [0.15, 0.45, 0.04, 0.3], keepDur: true,
    cam: (S, e) => { S.p.y -= 0.2 * smooth(e / 0.5) * (1 - smooth((e - 0.8) / 0.2)); },   /* 軒のちょうちんの下とのれんを、少しかがんでくぐる（ちょうちんの下すれすれを通っていた） */
    fx: (u, W, tr, end) => { st.part = end ? 0 : smooth((u - 0.1) / 0.32) * (1 - smooth((u - 0.86) / 0.14)); st.lamp = end ? (u > 0.5 ? 1 : 0.12) : lerp(0.12, 1, smooth((u - 0.35) / 0.4)); } };
  // 11→12（12/19 作り直し。08→09 の模型と同じ「大きさが変わる」動きにしない）：作業のコマが仕上げた紙を台の上へすべらせ、カメラはその紙を追う（1.2秒）。
  // 先に台の高さまで下り、台の上を低くすべるように進んで、紙が列に並ぶ所で止まる
  FX["86>87"] = { dur: 1200, hop: 0, flat: 1, uiWorld: 1, uiFade: [0.35, 0.7, 0.06, 0.38], keepDur: true,
    cam: (S, e, W, tr) => { eyeOf(tr.SA, _e0); eyeOf(tr.SB, _e1); _ec.copy(_e0).lerp(_e1, 0.42); _ec.y = _e1.y + 0.08 * (_e0.y - _e1.y);
      const q = e, gq = 1 - q; _ee.set(gq * gq * _e0.x + 2 * gq * q * _ec.x + q * q * _e1.x, gq * gq * _e0.y + 2 * gq * q * _ec.y + q * q * _e1.y, gq * gq * _e0.z + 2 * gq * q * _ec.z + q * q * _e1.z);
      _dd.set(0, EYH, EYZ).sub(S.o).applyAxisAngle(XA, -S.pitch).applyAxisAngle(YA, S.yaw).multiplyScalar(S.sig); S.p.copy(_ee).sub(_dd); },
    fx: (u, W, tr, end) => { st.pap = end ? Math.round(u) : smooth((u - 0.05) / 0.8); } };
  // 12→13 花火玉がもう一度上がる（1.4秒。12/19 夕 作り直し）：導火線に火花 → 花火玉が台から奥の空へ斜めに上がる。カメラはそれを追って、12 の文字と台の上を山なりに越え、奥の浜へ出る。
  // 13 の文字とQRは行き先（進む先）に置いたままで、近づくあいだに見えてくる（カメラのうしろから入ってこない）。12 の文字は、下を通り過ぎて見えなくなってから消える
  FX["87>88"] = { dur: 1400, hop: 0, flat: 1, uiWorld: 1, uiFade: [0.08, 0.36, 0.3, 0.5], keepDur: true,
    cam: (S, e, W, tr) => { eyeOf(tr.SA, _e0); eyeOf(tr.SB, _e1); _ec.copy(_e0).lerp(_e1, 0.3); _ec.y = _e0.y + 1.4;
      const q = e, gq = 1 - q; _ee.set(gq * gq * _e0.x + 2 * gq * q * _ec.x + q * q * _e1.x, gq * gq * _e0.y + 2 * gq * q * _ec.y + q * q * _e1.y, gq * gq * _e0.z + 2 * gq * q * _ec.z + q * q * _e1.z);
      S.sig = Math.pow(tr.SA.sig, 1 - smooth(e / 0.45)) * Math.pow(tr.SB.sig, smooth(e / 0.45));   /* 台を越えるあいだに元の大きさへ戻す（遠くの山と浜が早く見える） */
      _dd.set(0, EYH, EYZ).sub(S.o).applyAxisAngle(XA, -S.pitch).applyAxisAngle(YA, S.yaw).multiplyScalar(S.sig); S.p.copy(_ee).sub(_dd); },
    fx: (u, W, tr, end) => {
    if (end) { st.fuse = 0; st.shell = u > 0.5 ? 1 : 0; st.fw = u > 0.5 ? 1 : 0; st.fwPh = null; if (u > 0.5) st.t13 = W.now / 1000; return; }
    st.fuse = u < 0.16 ? 1 : 0; st.shell = clamp01((u - 0.12) / 0.5); st.fw = smooth((u - 0.58) / 0.06); st.fwPh = 0.3 * clamp01((u - 0.6) / 0.4);   // 半ば（u 0.6）で上がりきってひらく
  } };
}

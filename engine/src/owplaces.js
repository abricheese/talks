// ひとつながりの世界の「場所」：部屋・祭りの広場・TSUKA FES・浜・桜島のふもと・発射場・3本の柱の広場・空・海の中・霧島の丘・東京の舞台と LODGE。
// どの場所も、主役は x=0（画面の左の列＝登壇者のうしろ）、文字のうしろ（x>1.5）には脇役、奥へ向かって物を重ねて遠近を出す。
import * as THREE from "three";
import { SplatMesh } from "@sparkjsdev/spark";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { clone as skClone } from "three/addons/utils/SkeletonUtils.js";
import { V3, PI, TAU, RAD, clamp01, lerp, smooth, inOut, outBack, outCubic, rng, KIT, M, geo, box, cyl, cone, sph, ico, tor, disc, ring, plane, grp, hill, tree, cloud, desk, chair, monitor, nobori, lantern, tent, beam, tube } from "./owkit.js";
import { TOKYO, CITY } from "./owbuild.js";
import { buildMonso } from "./owmonso.js";
import { buildCm } from "./owcm.js";
import { buildKiri } from "./owkiri.js";
import { buildCmx } from "./owcmx.js";

const bob = (o, t, amp = 0.08, T = 5, ph = 0) => { o.position.y = o.userData.y0 + amp * Math.sin(TAU * t / T + ph); };
const keepY = o => { o.userData.y0 = o.position.y; return o; };
/** 人（コマ）：円すいの体と丸い頭 */
function pawn(g, x, z, col = "#58b7e8", s = 1) { const p = grp(g, x, 0, z); cone(p, 0.2 * s, 0.9 * s, col, 0, 0, 0, 12); sph(p, 0.15 * s, "#f3d9c0", 0, 1.0 * s, 0); return p; }
function palm(g, x, z, s = 1) { const p = grp(g, x, 0, z); const tr = cyl(p, 0.07 * s, 0.11 * s, 2.6 * s, "#8a6a48", 0, 0, 0, 7); tr.rotation.z = 0.08; for (let i = 0; i < 6; i++) { const l = box(p, 1.3 * s, 0.03, 0.3 * s, M("#3f9a5a", { flat: true }), 0, 2.55 * s, 0); l.geometry = geo("leaf", () => new THREE.BoxGeometry(1, 1, 1).translate(0.5, 0, 0)); l.rotation.set(0, i * TAU / 6, -0.45); } return p; }
function lamp(g, x, z, h = 2.6, col = "#ffe7a8") { cyl(g, 0.04, 0.05, h, "#555a66", x, 0, z, 6); const b = sph(g, 0.13, M(col, { e: 2 }), x, h + 0.05, z); b.castShadow = false; return b; }

const EY = 1.72, EZ = 6, TAN19 = Math.tan(19 * RAD);
export function buildPlaces(w, A) {
  const low = KIT.low, T = TOKYO;
  /** 3Dスキャン。floor・cx・cz・face は前の版で合わせた値（床と向き） */
  const splat = (g, url, { s = 1, x = 0, y = 0, z = 0, floor = 0, cx = 0, cz = 0, face = 0, id = 0 } = {}) => {
    const o = grp(g, x, y, z), turn = grp(o); turn.rotation.y = face * RAD; o.scale.setScalar(s); o.userData.turn = turn;
    const make = late => { try { const m = new SplatMesh({ url: new URL(url, document.baseURI).href }); m.position.set(-cx, -floor, -cz); turn.add(m); o.userData.splat = m; const rec = { o: m, id }; if (late) { rec.fade = 0; m.opacity = 0; } o.userData.rec = rec; w.scans.push(rec); m.traverse(q => q.layers.enable(2)); } catch (e) { console.warn("splat", e); } };
    // 軽い版（参加者のページ）：ここでは作らない。足りる端末だけ、あとで w.enableScans() を呼ぶと、そのページが近づいたときに読みにいく
    if (!low) make(false); else w.scanLater.push({ id, make: () => make(true) });
    return o;
  };

  // ================================================================ 霧島の丘（表紙・自己紹介）。12/19 版（ns cm1219x）は owkiri.js の中まで正しい霧島に置き換え
  const CMX = typeof window !== "undefined" && window.DECK && window.DECK.ns === "cm1219x";
  if (CMX) buildKiri(w, A);
  else {
    const g = w.place(36, 0, -52, 0), r = rng(11);
    // 白鳥山から見た霧島：手前に池（白紫池）、その奥に韓国岳（頂上が火口でくぼんだ大きな山）
    { const rim = disc(g, 1, "#86b56c", -0.5, 0.03, -12); rim.scale.set(6.1, 1, 4.2); const pond = disc(g, 1, M("#3f9ec4", { rough: 0.2, e: 0.15 }), -0.5, 0.05, -12); pond.scale.set(5.3, 1, 3.5);
      const kara = grp(g, 1.5, 0, -33); cyl(kara, 9, 16, 5, M("#5f8a5c", { flat: true }), 0, 0, 0, 9); cyl(kara, 5, 9, 5.5, M("#7f8f9c", { flat: true }), 0, 5, 0, 9); cyl(kara, 4.2, 5, 0.7, M("#9a8468", { flat: true }), 0, 10.5, 0, 9); cyl(kara, 3.3, 3.3, 0.2, M("#4a3f3a", { flat: true }), 0, 11.05, 0, 9);
      hill(g, 13, 9, "#5f8f62", -19, 0, -43, 3); hill(g, 12, 8, "#77a070", 16, 0, -41, 4); }
    const orbs = [...Array(5)].map((_, i) => keepY(ico(g, 0.14 + (i % 3) * 0.05, M(["#7fe3c4", "#ffc46b", "#ff7a59"][i % 3], { flat: true, e: 0.3 }), 2.2 + i * 1.5, 1.6 + (i % 2) * 1.3, -5 - i * 1.4, 0)));
    for (let i = 0; i < 14; i++) hill(g, 9 + r() * 9, 6 + r() * 9, i % 3 ? "#5f8f62" : "#77a070", -42 + i * 7 + r() * 4, 0, -30 - r() * 26, 60 + i);
    hill(g, 16, 16, "#6a7f8a", -6, 0, -62, 5); hill(g, 14, 13, "#72889a", 14, 0, -66, 6);
    for (let i = 0; i < (low ? 10 : 26); i++) { const x = -9 + r() * 26, z = -7 - r() * 20; if (Math.hypot((x + 0.5) / 6.6, (z + 12) / 4.8) > 1) tree(g, x, z, 0.8 + r() * 0.7, i % 2 ? "#3f8f5a" : "#5aa35f"); }
    for (let i = 0; i < 5; i++) cloud(g, -16 + i * 9, 9 + (i % 2) * 3, -28 - i * 5, 2.2);
    box(g, 0.08, 1.1, 0.08, "#8a6a48", 3.4, 0, -3.2); box(g, 0.9, 0.3, 0.05, "#f1e6cf", 3.4, 0.85, -3.2);
    w.idles.push(t => { orbs.forEach((o, i) => { bob(o, t, 0.15, 4 + i, i); o.rotation.y = t * 0.4 + i; }); });
    A(1, new V3(36, 0, -52), 0, "hill", { fog: 0.011 });
    A(0, new V3(36, 0, -52), 0, "hill", { sig: 2.3, pitch: 14, fog: 0.011 });
    // 12/2 台本で追加「X投稿お願いします」（26）：同じ丘を少し先へ歩いたところ。赤いポストと、飛んでいく紙ひこうき（投稿）
    { const px = grp(g, 12.6, 0, -13.4); cyl(px, 0.34, 0.34, 1.05, "#e8452c", 0, 0, 0, 20); cyl(px, 0.4, 0.4, 0.14, "#c8362c", 0, 1.05, 0, 20); box(px, 0.36, 0.06, 0.04, "#2a1a1a", 0, 0.78, 0.33); cyl(px, 0.4, 0.42, 0.1, "#8a6a48", 0, 0, 0, 20);
      const pl = [...Array(5)].map((_, i) => { const c = keepY(cone(g, 0.11, 0.42, M(["#f5f7f6", "#7fe3c4", "#ffc46b"][i % 3], { flat: true, e: 0.25 }), 11.4 + i * 1.5, 2.6 + (i % 3) * 0.8, -15 - (i % 2) * 2.2, 4)); c.rotation.z = -1.25; return c; });
      w.idles.push(t => pl.forEach((c, i) => bob(c, t, 0.22, 5 + (i % 3), i * 1.3))); }
    A(26, new V3(45, 0, -60), 0, "hill", { fog: 0.011 });
  }

  // ================================================================ 東京：受賞の舞台（2）・大都会（5）・LODGE（10）
  {
    const g = w.tokyo;
    // 受賞の舞台は鹿児島の街の中（3本の柱の広場のすぐ北）。東京へは日本地図のあとで初めて行く
    const sg = w.place(-4, 0, -30, -90);
    cyl(sg, 1.5, 1.6, 0.25, "#2b2440", 0, 0, -4, 32); cyl(sg, 0.95, 1.0, 0.3, "#3a2f5a", 0, 0.25, -4, 32); box(sg, 1.6, 0.02, 9, "#b3202c", 0, 0.03, 1);
    const trophy = grp(sg, 0, 0.55, -4); w.mkTrophy = (p) => { const G = M("#ffd21f", { rough: 0.3, metal: 0.6, e: 0.25 }); box(p, 0.5, 0.14, 0.5, "#151515", 0, 0, 0); cyl(p, 0.07, 0.16, 0.42, G, 0, 0.14, 0, 16); cyl(p, 0.36, 0.1, 0.5, G, 0, 0.56, 0, 20); tor(p, 0.2, 0.035, G, 0.38, 0.84, 0, 16); tor(p, 0.2, 0.035, G, -0.38, 0.84, 0, 16); ico(p, 0.12, M("#fff6c8", { e: 1.5, flat: true }), 0, 1.25, 0, 0); return p; };
    w.mkTrophy(trophy); w.trophyA = trophy;
    // 舞台のにぎわい：うしろに光る輪が2つ、色の光の柱、右に拍手する人たち
    const G2 = M("#ffd21f", { e: 0.9 }); const arcA = tor(sg, 2.7, 0.1, G2, 0, 2.5, -6.2, 48), arcB = tor(sg, 3.5, 0.06, M("#e6247d", { e: 1.0 }), 0, 2.5, -6.6, 48);
    const cols2 = [...Array(6)].map((_, i) => { const sx = i % 2 ? 1 : -1, k = Math.floor(i / 2); const c = cyl(sg, 0.09, 0.09, 3.2 + k * 0.9, M(["#1cc4e8", "#e6247d", "#ffd21f"][k], { e: 1.3 }), sx * (3.3 + k * 1.3), 0, -5.2 - k * 1.2, 8); c.castShadow = false; return c; });
    const crowd = []; for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) crowd.push(pawn(sg, 2.4 + i * 0.85 + (j % 2) * 0.4, 0.6 + j * 0.95, ["#58b7e8", "#e8452c", "#ffd23f", "#7fe3c4", "#ff5fa2"][(i + j) % 5], 0.9));
    w.idles.push(t => { if (!sg.visible) return; arcA.rotation.z = t * 0.12; arcB.rotation.z = -t * 0.08; cols2.forEach((c, i) => { c.material.emissiveIntensity = 1.3 + 0.7 * Math.sin(TAU * t / 2.4 + Math.floor(i / 2) * 2.1); }); crowd.forEach((p, i) => { p.position.y = 0.1 * Math.max(0, Math.sin(TAU * t / 1.6 + i * 0.9)); }); });
    for (const sx of [-1, 1]) { beam(sg, 1.3, 9, "#ffe9a8", sx * 2.6, 9, -3.2, 0.1).rotation.z = sx * 0.28; cyl(sg, 0.05, 0.05, 1, "#c9a43a", sx * 1.2, 0, -1.5, 8); cyl(sg, 0.05, 0.05, 1, "#c9a43a", sx * 1.2, 0, 1.5, 8); }
    const conf = [...Array(low ? 8 : 18)].map((_, i) => keepY(box(sg, 0.1, 0.1, 0.02, M(["#ffd21f", "#f5f7f6", "#e6247d", "#1cc4e8"][i % 4], { e: 0.4 }), -1.5 + (i * 0.37) % 9, 1.4 + (i * 0.53) % 3.2, -2.5 - (i * 0.71) % 6)));
    for (let i = 0; i < 7; i++) pawn(sg, 2.6 + (i % 4) * 0.9, -1.2 - Math.floor(i / 4) * 1.2 - (i % 2) * 0.3, ["#58b7e8", "#e8452c", "#ffd23f", "#7fe3c4"][i % 4]);
    // 大都会の看板（光る面）と、道を走る車の灯り
    [[-2.4, 9, -22.3, 2.2, 1.2, "#ffd23f"], [1.6, 13, -25.1, 2.6, 1.4, "#ff5fa2"], [5.2, 7, -21.5, 2, 1.1, "#2ee6ff"]].forEach(q => box(g, q[3], q[4], 0.1, M(q[5], { e: 1.3 }), q[0], q[1], q[2]));
    const cars = [...Array(low ? 4 : 8)].map((_, i) => { const c = box(g, 0.5, 0.25, 1, M(i % 2 ? "#ffe7a8" : "#ff5a4a", { e: 1.6 }), 0, 0.05, 0); c.castShadow = false; return c; });
    w.idles.push(t => { trophy.rotation.y = t * 0.5; conf.forEach((c, i) => { bob(c, t, 0.25, 3 + (i % 5), i); c.rotation.set(t * (0.5 + i % 3), t * 0.7 + i, 0); }); cars.forEach((c, i) => { const ph = (t / (7 + i % 3) + i / cars.length) % 1, s = Math.sin(PI * ph); c.position.set(i % 2 ? 1.1 : -1.1, 0.05, i % 2 ? -50 + ph * 44 : -6 - ph * 44); c.scale.set(0.5 * s, 0.25 * s, s); }); });
    A(2, new V3(-4, 0, -30), -90, "city");
    A(5, T.clone().add(new V3(0, 0, -9)), 0, "dusk", { hz: -11 });
    // LODGE：長い机に作りかけの物。丸いドーナツ（輪）が主役
    const L = grp(g, 30, 0, 6, -PI / 2);
    box(L, 18, 0.06, 13, "#7a5a3c", 5, 0, -3); for (let i = 0; i < 5; i++) { box(L, 0.3, 4.4, 0.3, "#2b2f44", -3 + i * 4, 0, -8.5); } box(L, 17, 0.3, 0.3, "#2b2f44", 5, 4.4, -8.5);
    desk(L, 9.5, 1.1, 3.7, -3.6, 0, "#d9b98a");
    // 主役の輪：作りかけ（線の枠の中に、小さな中身）。輪の穴の向こうに、次の世界（宇宙）がのぞく
    const donut = keepY(grp(L, 0, 1.5, -3.6)); w.donut = donut; const dge = new THREE.TorusGeometry(0.46, 0.17, 6, 12);
    const dwire = new THREE.LineSegments(new THREE.EdgesGeometry(dge), new THREE.LineBasicMaterial({ color: "#ffd23f", toneMapped: false, transparent: true })); donut.add(dwire);
    const dsol = new THREE.Mesh(dge, M("#6a35b8", { flat: true })); dsol.castShadow = true; donut.add(dsol);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(1, 40)); hole.scale.setScalar(0.3); donut.add(hole);
    w.ringP = w.makePortal(hole, [10], 11, { k0: 1, w: 2, h: 2, base: 0.3, top: true }); w.hold10 = 0; w.dfade = 0;
    cyl(L, 0.22, 0.26, 0.08, "#2b2f44", 0, 0.78, -3.6, 16);
    const wires = [[1.5, "box"], [3.1, "ico"], [4.8, "cone"], [6.5, "box"]].map((q, i) => { const ge = q[1] === "box" ? new THREE.BoxGeometry(0.5, 0.5, 0.5) : q[1] === "ico" ? new THREE.IcosahedronGeometry(0.33, 0) : new THREE.ConeGeometry(0.3, 0.6, 6); const l = new THREE.LineSegments(new THREE.EdgesGeometry(ge), new THREE.LineBasicMaterial({ color: "#ffd23f", toneMapped: false })); l.position.set(q[0], 1.25, -3.6); L.add(l); const m = new THREE.Mesh(ge, M(["#6a35b8", "#e8452c", "#29c5e6", "#7fe3c4"][i], { flat: true })); m.scale.setScalar(0.55); m.castShadow = true; l.add(m); return keepY(l); });
    for (let i = 0; i < 5; i++) { cyl(L, 0.01, 0.01, 1.6, "#17181c", -1 + i * 2.4, 2.9, -3.6, 4); const s = cone(L, 0.3, 0.26, M("#ffd23f", { e: 0.8 }), -1 + i * 2.4, 2.64, -3.6, 16); s.castShadow = false; }
    [[-1.6, -5.2, "#58b7e8"], [1.2, -5.4, "#e8452c"], [2.9, -2.1, "#7fe3c4"], [5.6, -5.3, "#ffd23f"], [7.4, -2.2, "#ff5fa2"], [9.5, -4.4, "#58b7e8"]].forEach(q => pawn(L, q[0], q[1], q[2]));
    w.idles.push(t => { const h = w.hold10, an = t * 0.6; bob(donut, t, 0.07 * (1 - h), 5); donut.rotation.y = lerp(an, Math.round(an / TAU) * TAU, h); dsol.scale.setScalar((0.56 + 0.1 * Math.sin(TAU * t / 7)) * (1 - w.dfade) + 0.0001); dwire.material.opacity = 1 - w.dfade; wires.forEach((l, i) => { bob(l, t, 0.06, 4 + i, i); l.rotation.y = t * 0.3 + i; }); });
    A(10, T.clone().add(new V3(30, 0, 6)), -90, "city", { hz: -3.6 });
  }

  // 三重（6）は、12/1 本人の指示で「三重だけの空から見た地図」に（owbuild.js）。夜の海辺・夫婦岩・しめ縄・鳥居・ホタルイカの光・ゴーグルの人はやめた

  // ================================================================ 3本の柱の広場（3）
  {
    const g = w.place(-8, 0, -13, -90, { only: [2, 3, 22] });   // 12/2 本人「27ページ目で電柱が自分の映像の前にかぶる・背景がちらつく」：この広場は浜のすぐ隣にあり、27ページ目の立ち位置に街灯や床が重なっていた。受賞のページ（とその前後）のときだけ描く
    disc(g, 4.6, "#e9dfc8", 0, 0.02, -4.5); ring(g, 4.6, 5.0, "#b9ad92", 0, 0.025, -4.5);
    const cols = ["#e6247d", "#4b1f8a", "#f2b632"], hs = [2.2, 2.9, 2.5];
    w.pillars = hs.map((h, i) => { const p = grp(g, (i - 1) * 1.15, 0, -4.5); cyl(p, 0.36, 0.36, h, M(cols[i], { rough: 0.5 }), 0, 0, 0, 24); cyl(p, 0.46, 0.46, 0.12, "#f6ead2", 0, h, 0, 24); cyl(p, 0.48, 0.5, 0.14, "#f6ead2", 0, 0, 0, 24); return p; });
    w.pillarH = hs; w.pillarCol = cols;
    const tb = grp(g, 0, 2.9 + 0.12, -4.5); w.mkTrophy(tb); tb.scale.setScalar(0.62); w.trophyB = tb;
    for (let i = 0; i < 3; i++) tree(g, 4 + i * 2.2, -7.2, 1.1); for (let i = 0; i < 4; i++) lamp(g, 3 + i * 3, -1.2);
    for (let i = 0; i < 4; i++) { box(g, 1.4, 0.4, 0.45, "#c9bfa6", 3.2 + i * 2.6, 0, -6.2); }
    [[3.4, -3.4], [5.2, -4.4], [7.6, -3.1], [9.4, -5.2]].forEach((q, i) => pawn(g, q[0], q[1], ["#58b7e8", "#7fe3c4", "#ff7a59", "#ffd23f"][i]));
    const kites = [...Array(4)].map((_, i) => keepY(ico(g, 0.22, M(cols[i % 3], { flat: true, e: 0.3 }), 3 + i * 2.5, 3.6 + (i % 2) * 0.8, -7 - i * 1.5, 0)));
    w.idles.push(t => { tb.rotation.y = t * 0.5; kites.forEach((o, i) => { bob(o, t, 0.2, 5 + i, i); o.rotation.y = t * 0.5 + i; }); const tr = w.tr, c23 = tr && tr.F === 2 && tr.T === 3, i2 = w.pageOf(2), i3 = w.pageOf(3); w.trophyA.visible = !c23 && w.k <= i2; tb.visible = !c23 && w.k >= i3 && !(tr && tr.F === 2 && tr.T === 3); });
    A(3, new V3(-8, 0, -13), -90, "day", { hz: -4.5 });
  }

  // ================================================================ 部屋（12 もくもく会・17 企画・25 日程・18 嬉しかった・19 デバイス）。横に長い1つの部屋
  {
    // 12/1 本人「横に動くとき、背景に比べてカメラ映像だけすごく速い。背景はもっと近くに」：やりたい人が企画する〜しんどかったことの3ページは、カメラを部屋の奥へ FW だけ進めて、背景を近くする
    const FW = 1.8, fw = p => { p.x -= FW; return p; };
    const R = new V3(-20, 0, -22), g = w.place(R.x, 0, R.z, 90), at = dx => new V3(R.x, 0, R.z - dx);   // 部屋は北へ長い（西向きに見る）
    box(g, 50, 0.05, 11, "#b98f62", 21.5, 0, -1.6); box(g, 50, 4.8, 0.2, "#e9e2d2", 21.5, 0, -6.7); box(g, 0.2, 4.8, 11, "#ded5c2", -3.4, 0, -1.6);
    for (let i = 0; i < 12; i++) { box(g, 0.12, 0.12, 11, "#c9bfa6", -1 + i * 4.2, 4.7, -1.6); const s = cone(g, 0.32, 0.28, M("#ffe7a8", { e: 1 }), 1 + i * 4.2, 3.5, -3.2, 16); s.castShadow = false; cyl(g, 0.01, 0.01, 1, "#17181c", 1 + i * 4.2, 3.75, -3.2, 4); }
    for (let i = 0; i < 6; i++) { box(g, 1.7, 2.1, 0.08, M("#9fd3ee", { e: 0.35 }), 4.2 + i * 8, 1.5, -6.58); box(g, 1.9, 0.1, 0.2, "#c9bfa6", 4.2 + i * 8, 1.4, -6.5); }
    // 12 もくもく会：机は床に置く。主役は手前の机の大きなモニター（宇宙の軌道＝ループの世界が映っている）
    desk(g, 2.1, 0.9, 0, -3.6); chair(g, 0.1, -2.75, PI); const mon = monitor(g, 1.9, 0, 0.78, -3.75); box(g, 0.5, 0.03, 0.2, "#d9d9de", 0, 0.78, -3.3);
    w.monitorP = w.makePortal(mon.userData.screen, [12], 11);
    [[3.3, -3.9, 0.15], [6.3, -3.4, -0.2], [3.9, -1.2, 0.3]].forEach((q, i) => { desk(g, 1.7, 0.8, q[0], q[1], q[2]); chair(g, q[0] + 0.1, q[1] + 0.8, PI + q[2]); const m2 = monitor(g, 0.8, q[0], 0.78, q[1] - 0.1, q[2], ["#ffd23f", "#e8452c", "#7fe3c4"][i]); pawn(g, q[0] + 0.1, q[1] + 0.85, ["#58b7e8", "#ff7a59", "#7fe3c4"][i], 0.95); });
    box(g, 2.6, 2, 0.4, "#8a6a48", -2.2, 0, -6.3); for (let i = 0; i < 3; i++) box(g, 2.4, 0.04, 0.36, "#c9a877", -2.2, 0.5 + i * 0.6, -6.3);
    const pot = grp(g, -2.4, 0, -1.2); cyl(pot, 0.25, 0.2, 0.4, "#e8452c", 0, 0, 0, 12); ico(pot, 0.5, M("#3f8f5a", { flat: true }), 0, 0.9, 0, 1);
    // 壁のポスター（戦国ハロウィンの広場がそのまま写っている。寄ると、その空間に入る）
    box(g, 1.42, 1.92, 0.05, "#17181c", -1.15, 2.42, -6.57); const poster = plane(g, 1.3, 1.8, "#ff7a1a", -1.15, 2.48, -6.53);
    w.posterP = w.makePortal(poster, [12], 13, { still: true });
    A(12, at(0), 90, "room", { hz: -3.6 });
    // 17 やりたい人が企画する：丸い机を囲む人、手を挙げた人にスポットライト（順に移る）
    const rt = grp(g, 10, 0, -3.9); cyl(rt, 1.15, 1.15, 0.07, "#d9b98a", 0, 0.72, 0, 32); cyl(rt, 0.12, 0.4, 0.72, "#3a3a44", 0, 0, 0, 12);
    const seats = [...Array(6)].map((_, i) => { const a = i * TAU / 6 + 0.3; return pawn(rt, Math.cos(a) * 1.75, Math.sin(a) * 1.75, ["#58b7e8", "#ff7a59", "#7fe3c4", "#ffd23f", "#ff5fa2", "#b98fe6"][i]); });
    const spot = beam(rt, 0.55, 4.4, "#fff2c0", 0, 4.4, 0, 0.22), halo = disc(rt, 0.55, M("#fff2c0", { add: true, op: 0.3 }), 0, 0.03, 0);
    const idea = keepY(ico(rt, 0.16, M("#ffd426", { e: 1.6, flat: true }), 0, 1.6, 0, 0));
    spot.material = spot.material.clone(); halo.material = halo.material.clone();
    // 12/2：スポットライトは「やりたい人が企画する」（17）のページのときだけ明るい。同じ部屋のほかのページでは、背景としてごく薄く
    w.idles.push(t => { const tgt = w.id === 17 && !w.tr ? 1 : 0, dtS = Math.min(0.1, Math.max(0, t - (spot.userData.t ?? t))); spot.userData.t = t; const on = spot.userData.k = (spot.userData.k ?? tgt) + (tgt - (spot.userData.k ?? tgt)) * Math.min(1, dtS * 2.5);   /* 着いてからゆっくり明るくなる（パッと点かない） */ spot.material.opacity = 0.04 + 0.18 * on; halo.material.opacity = 0.06 + 0.24 * on; const x = t / 2.6, i = Math.floor(x) % 6, f = smooth((x % 1) * 2.5), a = seats[i].position, b = seats[(i + 1) % 6].position; spot.position.x = halo.position.x = lerp(a.x, b.x, f); spot.position.z = halo.position.z = lerp(a.z, b.z, f); seats.forEach((s, j) => { s.position.y = 0.12 * Math.max(0, Math.sin(TAU * t / 2.6 - j * TAU / 6 - 0.6)); }); bob(idea, t, 0.08, 3); idea.rotation.y = t; });
    A(17, fw(at(10)), 90, "room", { hz: -3.9 + FW });
    // 25 その場で次の日程を決める：壁の大きなカレンダー。1つの日が光る
    const cal = grp(g, 19, 1.25, -6.55); box(cal, 2.9, 2.75, 0.08, "#f6ecd6", 0, 0, 0); box(cal, 2.9, 0.42, 0.1, "#ff6b4a", 0, 2.33, 0);
    for (let j = 0; j < 5; j++) for (let i = 0; i < 7; i++) box(cal, 0.33, 0.36, 0.03, i === 0 ? "#f3c9c0" : "#e3d9c2", -1.2 + i * 0.4, 0.14 + j * 0.44, 0.05);
    const day = box(cal, 0.36, 0.39, 0.07, M("#ff6b4a", { e: 0.9 }), -1.2 + 4 * 0.4, 0.125 + 2 * 0.44, 0.06), mark = keepY(tor(cal, 0.26, 0.035, M("#ffd23f", { e: 1.2 }), 0.4, 1.2, 0.16, 24));
    pawn(g, 20.9, -5.3, "#58b7e8"); pawn(g, 21.7, -4.6, "#7fe3c4"); pawn(g, 22.8, -5.1, "#ffd23f"); desk(g, 1.6, 0.8, 23.5, -3.2, 0.2);
    w.idles.push(t => { day.material.emissiveIntensity = 0.9 + 0.6 * Math.sin(TAU * t / 2.4); mark.scale.setScalar(0.26 * (1 + 0.08 * Math.sin(TAU * t / 2.4))); });
    A(25, fw(at(19)), 90, "room", { hz: -6.4 + FW, oy: 0 });
    // 18 嬉しかったこと：並んで聞く人たちから、吹き出しが3つ上がる（ふわふわ浮く）
    const au = grp(g, 28, 0, -4.4); for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) pawn(au, -0.6 + i * 0.8 + (j % 2) * 0.4, -j * 0.9, ["#58b7e8", "#ff7a59", "#7fe3c4", "#ffd23f", "#ff5fa2"][(i + j) % 5], 0.9);
    const bubbles = [[-0.2, 2.2, "#ff5fa2"], [1.6, 2.7, "#f4ead6"], [3.3, 2.1, "#7fe3c4"]].map((q, i) => { const b = keepY(grp(au, q[0], q[1], -0.6)); const m = sph(b, 0.42, q[2], 0, 0, 0); m.scale.set(0.62, 0.42, 0.3); sph(b, 0.09, q[2], -0.25, -0.5, 0); sph(b, 0.05, q[2], -0.36, -0.68, 0); return b; });
    w.idles.push(t => bubbles.forEach((b, i) => { bob(b, t, 0.14, 4 + i, i * 2); b.rotation.y = 0.25 * Math.sin(TAU * t / 7 + i); }));
    A(18, fw(at(28)), 90, "room", { hz: -4.6 + FW });
    // 19 デバイス：本人がデバイスを並べた机の3Dスキャン（はずむ。ゆっくり左右に向きを変える）
    const gd = grp(g, 36.5, 0, -3.1); disc(gd, 1.5, "#d9cdb4", 0, 0.07, 0);
    w.lazy[19] = () => {
      const sc = splat(gd, "scans/gadgets-lite.spz", { s: 1.5, floor: -0.43, cx: -0.04, cz: 0.08, face: 87.5, id: 19 }); w.gad = sc;
      // 机の上の本物のメガネの場所（スキャンの中で測った）に、レンズの窓を置く。中には次のページの世界が見えている
      const lens = plane(sc.userData.turn, 0.15, 0.05, "#000000", 0.04 + 0.143, 0.43 + 0.35, -0.08 - 0.215); lens.rotation.set(-0.95, -87.5 * RAD, 0, "YXZ");
      w.lensP = w.makePortal(lens, [19], 16, { k0: 1, lens: 1, off: new V3(0.25, 0, 0), w: 0.28, h: 0.58 }); w.FX["19>16"].portal = w.lensP; lens.material.uniforms.lens.value = 1;
    };
    [[38.6, -4.6], [39.4, -3.7], [34.4, -4.9]].forEach((q, i) => pawn(g, q[0], q[1], ["#7fe3c4", "#ffd23f", "#58b7e8"][i]));
    box(g, 2.4, 1.1, 0.5, "#8a6a48", 40.5, 0, -6.2); for (let i = 0; i < 4; i++) keepY(box(g, 0.34, 0.2, 0.26, ["#f3f5f6", "#17181c", "#7fe3c4", "#f3f5f6"][i], 39.6 + i * 0.6, 1.1, -6.2));
    w.hold19 = 0;
    w.idles.push(t => { const sc = w.gad; if (!sc) return; const k = 1 - w.hold19, ph = (t / 1.5) % 1, tri = 1 - Math.abs(2 * ph - 1); sc.position.y = 0.3 + 0.14 * k * (1 - (1 - tri) * (1 - tri)); sc.rotation.y = k * 0.5 * Math.sin(TAU * t / 12); });
    { const D19 = 3.6, q = at(36.5); q.x -= D19; A(19, q, 90, "room", { hz: -3.1 + D19, ux: 0.3, oy: -0.25 }); }   // 12/1 本人「もっとでかく」：机のスキャンへ 3.6m 寄る（机の上が大きく見える。脚は切れてよい）
  }

  // ================================================================ 戦国ハロウィンの広場（13）。西向き。テントの3Dスキャンは動かさず、まわりに物が重ならない
  {
    const P = new V3(-3.4, 0, 14), g = w.place(P.x, 0, P.z, 180);   // 浜のすぐ南。TSUKA FES・追い風と同じ立ち位置から、南を向いて見る
    disc(g, 4.2, "#4a3a46", 0, 0.02, -8);
    w.lazy[13] = () => { w.scan13 = splat(g, "scans/sengoku-halloween-lite.spz", { s: 0.62, z: -8, floor: -0.53, cx: -0.17, cz: -0.41, face: 311.9, id: 13 }); };
    const fl = ["#ff7a1a", "#3b1466", "#f4ead6", "#e6247d"], flags = [];
    for (let i = 0; i < 7; i++) { flags.push(nobori(g, 3.6 + i * 0.25, -1.5 - i * 2.4, fl[i % 4], 2.9, -0.5)); flags.push(nobori(g, 6.9 + i * 0.25, -1.5 - i * 2.4, fl[(i + 2) % 4], 2.9, 0.4)); }
    const lans = []; for (let i = 0; i < 9; i++) lans.push(keepY(lantern(g, 7.4 - i * 0.62, 3.1 - 0.5 * Math.sin(PI * i / 8), -2.5 - i * 1.6, i % 2 ? "#ffb347" : "#ff7a1a")));
    tent(g, 9.5, -5.5, 2.2, "#f4ead6", 0.2); tent(g, 10.5, -10, 2.2, "#ffb347", -0.1); tent(g, 4.6, -17.5, 2.4, "#f4ead6", 0.3);
    [[8.6, -4.4], [9.9, -8.6], [5.6, -6.2], [5.1, -11], [5.9, -14.5], [2.8, -3.4]].forEach((q, i) => pawn(g, q[0], q[1], ["#ff7a1a", "#b98fe6", "#f4ead6", "#58b7e8", "#ffd23f", "#ff5fa2"][i]));
    // 奥：鳥居と、お城の影、山
    const tg = grp(g, 5.3, 0, -21); for (const sx of [-1, 1]) cyl(tg, 0.16, 0.2, 3.6, "#c8362c", sx * 1.7, 0, 0, 10); box(tg, 4.6, 0.26, 0.4, "#c8362c", 0, 3.5, 0); box(tg, 3.8, 0.2, 0.3, "#c8362c", 0, 2.8, 0);
    const cs = grp(g, -2, 0, -30); box(cs, 9, 3.2, 7, "#3a3048", 0, 0, 0); box(cs, 6.4, 2.2, 5, "#e9e2d2", 0, 3.2, 0); cone(cs, 5.4, 1.4, M("#2a2238", { flat: true }), 0, 5.4, 0, 4).rotation.y = PI / 4; box(cs, 3.6, 1.8, 3, "#e9e2d2", 0, 6.2, 0); cone(cs, 3.2, 1.5, M("#2a2238", { flat: true }), 0, 8, 0, 4).rotation.y = PI / 4;
    for (let i = 0; i < 9; i++) hill(g, 8, 4 + (i % 3) * 2, "#2e2440", -4 + i * 6, 0, -42 - (i % 2) * 5, 90 + i);
    for (let i = 0; i < 6; i++) tree(g, 11.5 + (i % 2) * 1.6, -3 - i * 3, 1.2, "#3a5a4a");
    const moon = sph(g, 2.2, M("#ffe9b8", { basic: true, nofog: true }), -9, 15, -50);
    w.idles.push(t => { flags.forEach((f, i) => { f.userData.flag.rotation.y = 0.22 * Math.sin(TAU * t / 3.1 + i * 0.7); }); lans.forEach((l, i) => { bob(l, t, 0.05, 3.5, i * 0.6); l.rotation.z = 0.08 * Math.sin(TAU * t / 3.5 + i); }); });
    A(13, P.clone(), 180, "fest", { hz: -8, sway: 2.2 });
  }

  // ================================================================ 朝のバス停（15 AIで、作る側の仲間が増えた）。12/2 本人が選んだ案：鹿児島の街かどの、朝のバス停（浜の南西、ほかの場面と重ならない内陸）。
  // スマートグラスの案内のように、乗り場までの矢印・乗る場所の輪・行き先とタッチの札が空中に浮かぶ（にしんすうさんの「あんしん乗車AR」）。背景は控えめに。風もヨットもなし
  {
    const BX = -28, BZ = 26, g = w.place(BX, 0, BZ, -90, { r: 70, only: [15] }), ar = "#12d5c5";
    box(g, 70, 0.05, 6.4, "#4b5058", 5, 0, -10.2); for (let i = 0; i < 14; i++) box(g, 1.3, 0.06, 0.14, "#e9e6dc", -22 + i * 4, 0, -10.2);   // 車道と真ん中の線
    box(g, 70, 0.14, 3.2, "#cfc8ba", 5, 0, -5.4); box(g, 70, 0.14, 2.4, "#cfc8ba", 5, 0, -14.6); box(g, 70, 0.75, 0.4, "#b9b2a4", 5, 0, -19.6);   // 手前と奥の歩道、海ぎわの低い壁
    // バス（乗り場に停まっている。登壇者のうしろ）
    { const b = grp(g, -2.6, 0.14, -8.6); box(b, 6.2, 2.3, 2.3, "#f4ead6", 0, 0.38, 0); box(b, 6.22, 0.5, 2.32, "#1f8a70", 0, 0.6, 0); box(b, 6.0, 0.9, 2.34, "#27313a", 0, 1.5, 0); box(b, 0.9, 1.9, 0.06, "#27313a", 2.3, 0.45, 1.16);
      for (const sx of [-1.9, 1.9]) for (const sz of [-1, 1]) { const wh = cyl(b, 0.42, 0.42, 0.3, "#1c1f24", sx, 0, sz * 1.0, 16); wh.rotation.x = PI / 2; wh.position.y = 0.42; } box(b, 1.5, 0.3, 0.05, "#ffc46b", 0.4, 2.3, 1.16); }
    // バス停の標識と、屋根つきの待合
    cyl(g, 0.04, 0.04, 2.5, "#8a8f98", 1.6, 0.14, -6.6, 8); { const sg = cyl(g, 0.34, 0.34, 0.05, "#ff8a1f", 1.6, 0, -6.6, 24); sg.rotation.x = PI / 2; sg.position.y = 2.75; } box(g, 0.5, 0.7, 0.05, "#f4ead6", 1.6, 1.5, -6.56);
    box(g, 3.4, 0.1, 1.5, "#2f6f8f", 5.2, 2.4, -6.0); for (const sx of [-1.6, 1.6]) cyl(g, 0.05, 0.05, 2.3, "#8a8f98", 5.2 + sx, 0.14, -6.6, 8); box(g, 3.2, 1.5, 0.05, M("#bfe6f2", { op: 0.3 }), 5.2, 0.7, -6.65); box(g, 2.4, 0.08, 0.42, "#c9a877", 5.2, 0.55, -6.2); for (const sx of [-1, 1]) box(g, 0.08, 0.42, 0.36, "#555a66", 5.2 + sx, 0.14, -6.2);
    [[7.4, -5.6, "#58b7e8"], [8.6, -6.1, "#ffd23f"]].forEach(q => pawn(g, q[0], q[1], q[2]));
    // 道の向こうの建物（すきまから海が見える）。真ん中の建物の2階の窓の向こうに、次の部屋が見えている
    [[-17.5, 6.5, 5.2, "#d9e4ea"], [-9, 5.5, 4.2, "#e8d9b8"], [8, 6.2, 6.4, "#f4ead6"], [17.5, 5, 3.6, "#d9e4ea"], [26, 6, 5, "#e8d9b8"]].forEach((q, i) => { const b = grp(g, q[0], 0.14, -17.4); box(b, q[1], q[2], 3.4, q[3], 0, 0, 0); box(b, q[1] + 0.3, 0.16, 3.7, "#8a5a44", 0, q[2], 0);
      for (let c = 0; c < 3; c++) for (let r2 = 0; r2 * 2.2 + 1 < q[2] - 1.2; r2++) { if (i === 2 && c === 1 && r2 === 1) continue; plane(b, 1.0, 0.9, "#9fd3ee", (c - 1) * q[1] * 0.3, 1 + r2 * 2.2, 1.72); }
      if (i === 2) { box(b, 1.96, 1.46, 0.06, "#17181c", 0, 3.09, 1.71); const win = plane(b, 1.74, 1.24, "#9fd3ee", 0, 3.2, 1.75); w.winP = w.makePortal(win, [15], 17, { still: true }); } });
    [-15, 13, 22].forEach((x, i) => palm(g, x, -14.4, 0.95 + (i % 2) * 0.12)); lamp(g, 11.5, -4.4);
    // AR の案内（空中に浮かぶ）：乗り場までの矢印、乗る場所の輪、行き先の札、タッチして払う札
    const arM = M(ar, { e: 1.5, op: 0.85 }), chev = (par, x, y, z, s2) => { const c = grp(par, x, y, z); for (const sg of [-1, 1]) { const b = box(c, 0.5 * s2, 0.03, 0.12 * s2, arM, 0, 0, 0); b.rotation.y = sg * 0.7; b.position.z = sg * 0.15 * s2; b.castShadow = false; } return c; };
    const chs = [...Array(7)].map((_, i) => chev(g, 9.6 - i * 1.25, 0.2, -5.0 - i * 0.12, 1));
    const spot = ring(g, 0.5, 0.62, M(ar, { e: 1.6 }), 1.1, 0.17, -5.9), spot2 = ring(g, 0.74, 0.8, M(ar, { e: 1.2, op: 0.6 }), 1.1, 0.17, -5.9);
    const card = keepY(grp(g, 0.2, 3.25, -7.3)); box(card, 1.9, 0.9, 0.03, M("#0b2a33", { op: 0.72 }), 0, -0.45, 0); box(card, 1.9, 0.04, 0.04, arM, 0, 0.45, 0); box(card, 1.9, 0.04, 0.04, arM, 0, -0.49, 0);
    { const bi = grp(card, -0.5, 0, 0.03); box(bi, 0.6, 0.34, 0.02, arM, 0, -0.14, 0); box(bi, 0.5, 0.12, 0.03, M("#0b2a33", { basic: true }), 0, 0.02, 0); for (const sx of [-0.18, 0.18]) { const c2 = cyl(bi, 0.07, 0.07, 0.03, arM, sx, 0, 0, 12); c2.rotation.x = PI / 2; c2.position.y = -0.2; } }
    { const a2 = grp(card, 0.42, 0, 0.03); box(a2, 0.5, 0.07, 0.02, arM, 0, -0.035, 0); for (const sg of [-1, 1]) { const b = box(a2, 0.26, 0.07, 0.02, arM, 0.17, -0.035, 0); b.rotation.z = -sg * 0.75; b.position.y += sg * 0.08; } }
    const pay = keepY(grp(g, 3.0, 2.2, -6.9)); box(pay, 0.62, 0.4, 0.03, M("#ffc46b", { e: 0.7, op: 0.9 }), 0, -0.2, 0); const waves = [0.34, 0.5, 0.66].map(r2 => { const t = tor(pay, r2, 0.018, M(ar, { e: 1.5, op: 0.8 }).clone(), 0, 0, 0.02, 24); t.geometry = geo("arc" + r2, () => new THREE.TorusGeometry(1, 0.018 / r2, 6, 16, PI / 2)); t.rotation.z = PI / 4; return t; });
    w.idles.push((t, W) => {
      if (!g.visible) return;
      chs.forEach((c, i) => { const ph = (t / 2.4 + i / 7) % 1; c.position.y = 0.2 + 0.05 * Math.sin(TAU * ph); c.scale.setScalar(0.85 + 0.25 * Math.sin(PI * ph)); });
      spot.rotation.y = t * 0.6; spot2.scale.setScalar(0.8 * (1 + 0.12 * Math.sin(TAU * t / 3)));
      bob(card, t, 0.05, 5); bob(pay, t, 0.04, 4.2, 1); waves.forEach((m, i) => { m.material.opacity = 0.35 + 0.5 * (0.5 + 0.5 * Math.sin(TAU * (t / 1.8 - i * 0.22))); });
    });
    A(15, new V3(BX, 0, BZ), -90, "day", { hz: -5.6 });
  }

  // ================================================================ TSUKA FES（14）。浜の同じ立ち位置で、左（東）を向いたところ。何もない岸に魔法陣が描かれ、ブースが呼び出される
  {
    const g = w.place(-4, 0, 3, -90, { r: 90, only: [14] }), tk = grp(g), mc = "#e0218a", gc = "#f2b632"; w.tsk = tk;
    const AIR = 2.5;   // 12/2 本人「魔法陣と3DGSはカメラ映像に隠れそうなので空中に。3DGSは上ぎりぎりまで・ふわふわ浮く。魔法陣は空中に発現」
    const circ = grp(tk, 0, 0.07 + AIR, -4.6), spinA = grp(circ), spinB = grp(circ);
    const arcs = [[1.95, 2.1, mc, spinA], [1.5, 1.56, gc, spinA], [1.05, 1.12, mc, spinB]].map(q => { const m = ring(q[3], q[0], q[1], M(q[2], { e: 1.6 })); m.geometry = m.geometry.clone(); return m; });
    const spokes = [], gems = [];
    for (let i = 0; i < 6; i++) { const b = box(spinB, 2.6, 0.012, 0.035, M(gc, { e: 1.6 }), 0, 0, 0); b.rotation.y = i * PI / 3; b.castShadow = false; spokes.push(b); gems.push(ico(spinA, 0.09, M(gc, { e: 2, flat: true }), Math.cos(i * PI / 3) * 1.75, 0.1, Math.sin(i * PI / 3) * 1.75, 0)); }
    circ.rotation.x = 0.42; const glow = beam(circ, 2.0, 3.4, mc, 0, 3.4, 0, 0.1); glow.rotation.x = PI;
    const boothG = grp(tk, 0, AIR + 0.15, -4.6); w.booth14 = boothG;
    w.lazy[14] = () => { w.scan14 = splat(boothG, "scans/tsukafes2026-lite.spz", { s: 1.0, floor: -1.29, cx: -0.06, cz: 0.21, face: 54.2, id: 14 }); };
    // まわり：海から立つ光る柱、空の大きな輪、屋台（風で全部飛んでいく）
    for (let i = 0; i < 9; i++) { const x = -15 + i * 4.1 + (i % 2) * 1.3, z = -11.5 - (i % 3) * 4.5; cone(tk, 0.5 + (i % 3) * 0.35, 3.2 + (i % 4) * 1.8, M(i % 2 ? "#5a2a8a" : "#3a1a66", { flat: true, e: 0.25 }), x, -0.5, z, 5); }
    const big = grp(tk, 3.5, 6.2, -17); const r1 = tor(big, 5.2, 0.14, M(mc, { e: 1.1 }), 0, 0, 0, 64), r2 = tor(big, 3.6, 0.1, M(gc, { e: 1.1 }), 0, 0, 0, 64); ico(big, 0.95, M("#2a1050", { flat: true, e: 0.3 }), 0, 0, 0, 0);
    // 15→16：右上に浮かぶ小さな光の輪の中は、次の場面（朝のバス停）の空。この輪をまっすぐくぐる（止まった絵）。文字と写真の右上の外を通る高さと位置
    // 12/2 本人：止まっているあいだは輪も穴も出さない。めくった瞬間に輪が空中に現れ、一拍おいて別の世界への穴が輪の中に開き、そこへ入っていく（戻るときは逆。穴が閉じて輪が消える）
    { const gg = grp(tk, 3.4, 4.6, -8), rg = grp(gg); tor(rg, 1.78, 0.07, M(gc, { e: 1.6 }), 0, 0, 0, 56); tor(rg, 2.05, 0.04, M(mc, { e: 1.4 }), 0, 0, 0, 56);
      const gate = new THREE.Mesh(new THREE.CircleGeometry(1, 48)); gate.scale.setScalar(1.74); gg.add(gate); w.gateP = w.makePortal(gate, [14], 15, { k0: 1, still: true, w: 2, h: 2 });
      // gate は寄る先の場所と大きさを決めるためだけに置く（描かない）。見える穴は hole（同じ絵を映す）。大きさ0から開く
      const hole = new THREE.Mesh(new THREE.CircleGeometry(1, 48), w.gateP.mat); hole.position.z = 0.002; hole.scale.setScalar(0.0001); gg.add(hole);
      gg.visible = false; w.gate14 = { gg, rg, gate, hole }; }
    tent(tk, 4.9, -5.6, 2.1, "#f2b632", 0.3); tent(tk, -5.6, -5.9, 2.1, "#f4ead6", -0.2);
    [[3.4, -4.2], [5.9, -4.0], [-4.3, -4.6], [-6.6, -4.4]].forEach((q, i) => pawn(tk, q[0], q[1], ["#f2b632", "#b98fe6", "#f4ead6", "#ff5fa2"][i]));
    // 12/2 本人「3Dスキャンが魔法陣から召喚されるときのエフェクトを」：光の柱が強まり、光の粒がらせんで昇り、スキャンが陣の面からせり上がる。出きったら陣から光の輪が外へ走って消える（1回きり。戻るときは逆に沈む）
    const sparks = [...Array(low ? 10 : 22)].map((_, i) => { const o = ico(circ, 0.06, M(i % 3 ? gc : "#ffffff", { e: 2.6, flat: true }), 0, 0, 0, 0); o.castShadow = false; o.visible = false; return o; });
    const burst = ring(circ, 1.9, 2.1, M("#fff3c4", { basic: true, op: 0, nofog: true })); burst.position.y = 0.03; burst.visible = false;
    const flare = beam(circ, 1.3, 5.2, "#fff3c4", 0, 5.2, 0, 0); flare.rotation.x = PI;
    const wisps = [...Array(low ? 6 : 14)].map((_, i) => keepY(sph(tk, 0.07, M(i % 2 ? gc : mc, { e: 2.2 }), -6 + (i * 1.37) % 12, 0.8 + (i * 0.61) % 3.4, -2.8 - (i * 2.11) % 9)));
    w.idles.push((t, W) => {
      if (!g.visible) return;
      spinA.rotation.y = t * 0.25; spinB.rotation.y = -t * 0.4; big.rotation.z = t * 0.05; r2.rotation.x = 0.5 * Math.sin(TAU * t / 16);
      wisps.forEach((o, i) => bob(o, t, 0.3, 4 + (i % 5), i));
      // 着いたら：何もない地面に魔法陣が描かれ（輪が1周ずつ引かれる）、すぐにブースがせり上がる。戻ってきたときは最初から立っている
      const tr = W.tr, coming = tr && tr.F === 13 && tr.T === 14, s = coming ? ((W.u ?? 0) - 0.72) * 2.2 : W.id === 14 && !tr ? t - (W.arr14 ?? -99) : 9;
      const d = clamp01(s / 0.75), q = clamp01((s - 0.55) / 0.85);
      circ.visible = d > 0; arcs.forEach((m, i) => m.geometry.setDrawRange(0, Math.ceil(clamp01(d * 1.5 - i * 0.2) * 64) * 6));
      const sp = outCubic(clamp01((d - 0.55) / 0.45)); spokes.forEach(b => { b.scale.x = 2.6 * sp + 0.0001; }); gems.forEach(o => o.scale.setScalar(0.09 * sp + 0.0001)); glow.material.opacity = (0.1 + 0.04 * Math.sin(TAU * t / 3)) * sp;
      // 空中の陣の上に、陣の中心から大きくなって現れ、そのままゆっくり浮き沈みする（周期のつなぎ目なし）
      boothG.scale.setScalar(Math.max(0.0001, outCubic(q))); boothG.position.y = AIR + 0.15 + 0.07 * Math.sin(TAU * t / 7); boothG.rotation.z = 0.018 * Math.sin(TAU * t / 9); boothG.visible = q > 0;
      const rise = q > 0 && q < 1 ? Math.sin(PI * q) : 0, bq = clamp01((s - 1.4) / 0.55);
      glow.material.opacity += 0.3 * rise * sp; flare.material.opacity = 0.34 * rise; flare.visible = rise > 0.01;
      sparks.forEach((o, i) => { const ph = clamp01(q * 1.7 - (i / sparks.length) * 0.7), on = q > 0 && ph > 0 && ph < 1; o.visible = on; if (!on) return; const a = i * 2.4 + ph * 3.2, r = 1.85 * (1 - 0.55 * ph); o.position.set(Math.cos(a) * r, 0.1 + ph * 4.4, Math.sin(a) * r); o.scale.setScalar(0.06 * (0.4 + Math.sin(PI * ph))); });
      burst.visible = bq > 0 && bq < 1; if (burst.visible) { const bs = 2.1 * (1 + 2.6 * outCubic(bq)); burst.scale.set(bs, 1, bs); burst.material.opacity = 0.85 * (1 - bq) * (1 - bq); }
    });
    A(14, new V3(-4, 0, 3), -90, "magic", { hz: -4.6 });
  }

  // ================================================================ 浜（15 追い風のヨット・16 移住ルーレット・23 締め・24 おわり）。東向き。湾の向こうに桜島
  {
    const g = w.place(-4, 0, 3, -90, { r: 90 });
    [-9.5, -7.2, 3.6, 6.8, 9.8, 13, 16.5].forEach((x, i) => palm(g, x, -1.2 - (i % 3) * 0.7, 0.9 + (i % 3) * 0.12));
    box(g, 1.3, 0.12, 6, "#a8875e", 3.4, -0.2, -7.2); for (let i = 0; i < 4; i++) for (const sx of [-1, 1]) cyl(g, 0.07, 0.07, 1, "#7a5a3c", 3.4 + sx * 0.55, -0.9, -5 - i * 1.5, 6);
    box(g, 1.5, 0.08, 0.45, "#c9a877", 5.6, 0.42, -2.2); box(g, 0.08, 0.42, 0.4, "#555a66", 5, 0, -2.2); box(g, 0.08, 0.42, 0.4, "#555a66", 6.2, 0, -2.2); lamp(g, 2.2, -2.6); lamp(g, 8.4, -2.6);
    [[4.6, -3.1, "#58b7e8"], [6.8, -2.9, "#ffd23f"], [9.6, -3.4, "#7fe3c4"]].forEach(q => pawn(g, q[0], q[1], q[2]));
    // 石の岸（TSUKA FES のブースもここに立つ）と、桟橋の先の小屋。小屋の窓の向こうに、次の部屋が見えている
    // 12/2 本人「最後のページで、奥の道路っぽい面と下の地面がちらつく（Zファイティング）。短くして右のほうまでに、左へ伸ばさない」：左（北）へ伸びていた分をやめ、残りは地面より手前に描く
    { const sl = box(g, 10.5, 0.56, 5.6, "#cdbf9f", 1.75, -0.53, -5.6); sl.material = sl.material.clone(); sl.material.polygonOffset = true; sl.material.polygonOffsetFactor = -2; sl.material.polygonOffsetUnits = -4; }
    const hut = grp(g, 4.6, 0, -12.7); box(hut, 4.8, 0.14, 3.6, "#a8875e", 0, -0.14, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(hut, 0.09, 0.09, 1, "#7a5a3c", sx * 2.1, -1, sz * 1.5, 6);
    box(hut, 4.2, 2.9, 2.8, "#f4ead6", 0, 0, 0); { const rf = cone(hut, 3.3, 1.3, M("#e8452c", { flat: true }), 0, 2.9, 0, 4); rf.rotation.y = PI / 4; rf.scale.z *= 0.75; } box(hut, 1.9, 1.4, 0.06, "#17181c", 0, 0.85, 1.4);
    plane(hut, 1.74, 1.24, "#9fd3ee", 0, 0.93, 1.44);
    // （12/2 本人：風とヨットの話はやめる。15 は下の「朝のバス停」へ）
    // 移住ルーレット：浜に立つ色の輪。本物の桜島の前で回り、火山の印の区画で止まる
    const ro = grp(g, 0, 0, -3.6); cyl(ro, 0.07, 0.1, 1.3, "#555a66", 0, 0, 0, 8); box(ro, 0.9, 0.08, 0.5, "#555a66", 0, 0, 0);
    const wh = grp(ro, 0, 2.35, 0.1), segs = ["#e2392e", "#f4ead6", "#58b7e8", "#ffd23f", "#7fe3c4", "#f4ead6", "#ff5fa2", "#4b1f8a"];
    segs.forEach((c, i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.1, 10, 1, false, i * TAU / 8, TAU / 8).rotateX(PI / 2), M(c, { rough: 0.5 })); m.castShadow = true; wh.add(m); });
    tor(wh, 1.17, 0.05, "#151313", 0, 0, 0, 40); cyl(wh, 0.14, 0.14, 0.16, "#151313", 0, 0, 0, 12).rotation.x = PI / 2;
    { const a = PI / 2 - TAU / 16, v = cone(wh, 0.2, 0.26, M("#5a4a42", { flat: true }), Math.cos(a) * 0.75, Math.sin(a) * 0.75 - 0.13, 0.09, 6); v.rotation.z = a - PI / 2; }
    const ptr = cone(ro, 0.12, 0.3, "#151313", 0, 3.5, 0.12, 4); ptr.rotation.z = PI;
    w.item(16, ro);
    w.idles.push((t, W) => { if (!ro.visible) return; const e = clamp01((t - (W.arr16 ?? -99)) / 4.2), e1 = 1 - Math.pow(1 - e, 3); wh.rotation.z = TAU / 16 - (1 - e1) * TAU * 3 + 0.015 * Math.sin(TAU * t / 5) * e; });
    A(16, new V3(-4, 0, 3), -90, "day", { hz: -3.6 });
    // 締め：夜の桜島に花火。おわり：静かな夜と大きな月
    const fw = [[-1.5, 9.5, -19, "#ffd23f"], [2.6, 8, -17, "#e6247d"], [-4.2, 7.4, -18, "#7fe3c4"]].map((q, i) => {
      const n = low ? 28 : 54, pos = new Float32Array(n * 3), dir = [], r = rng(40 + i); for (let j = 0; j < n; j++) { const a = r() * TAU, b = Math.acos(2 * r() - 1); dir.push(new V3(Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a))); }
      const ge = new THREE.BufferGeometry(); ge.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const pts = new THREE.Points(ge, new THREE.PointsMaterial({ color: q[3], size: 0.2, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false })); pts.position.set(q[0], q[1], q[2]); pts.frustumCulled = false; g.add(pts); w.item(23, pts);
      return { pts, pos, dir, T: 3.4 + i * 0.7, ph: i * 0.33 };
    });
    w.idles.push(t => fw.forEach(f => { if (!f.pts.visible) return; const ph = (t / f.T + f.ph) % 1, R = 3.2 * (1 - Math.pow(1 - ph, 3)); f.dir.forEach((d, j) => { f.pos[j * 3] = d.x * R; f.pos[j * 3 + 1] = d.y * R - ph * ph * 1.2; f.pos[j * 3 + 2] = d.z * R; }); f.pts.geometry.attributes.position.needsUpdate = true; f.pts.material.opacity = Math.sin(PI * Math.pow(ph, 0.6)); }));
    const moon = sph(g, 2.6, M("#fff3c8", { basic: true, nofog: true }), -21, 16, -46); w.item(24, moon);
    const lans = [...Array(low ? 5 : 9)].map((_, i) => { const l = keepY(lantern(g, -1 + (i * 2.3) % 12, 1.4 + (i * 0.7) % 2.6, -5 - (i * 1.9) % 9, "#ffb347", 0.14)); w.item(24, l, 0.1 + i * 0.05); w.item(23, grp(null)); return l; });
    w.idles.push(t => lans.forEach((l, i) => { if (l.visible) bob(l, t, 0.25, 6 + (i % 4), i); }));
    w.end24Moon = moon; w.end24Lans = lans;   // 12/19 版の 05（owcmxB.js）が、この月とちょうちんを 630 に組む
    A(23, new V3(-4, 0, 3), -90, "night", { hz: -3.6 });
    // 12/1 本人：おわり（24）は締め（23）と同じ立ち位置。カメラは動かず、まわりの世界だけが変わる（花火が終わって静かな夜になり、桜島のうしろから大きな月がのぼり、ちょうちんが浮かび上がる）
    A(24, new V3(-4, 0, -9.5), -90, "night", { hz: -3.6 });   // 12/1 本人：浜にそって真横へ12.5m（切り抜きが片側から出ていってから、反対側から次が入る）
    w.end24 = 1;
    w.idles.push(() => { const k = w.end24; moon.position.y = 16 - (1 - k) * 20; lans.forEach(l => { l.position.y -= (1 - k) * 3.2; }); fw.forEach(f => { f.pts.material.opacity *= w.fw23 ?? 1; }); });
    w.FX["23>24"] = { dur: 2400, hop: 0, in0: 0, fx: (u, W, tr, end) => { w.end24 = end ? 1 : smooth((u - 0.25) / 0.75); w.fw23 = end ? 1 : 1 - smooth(u / 0.45); } };
  }

  // ================================================================ 桜島のふもと（20 さくらじまハウス）。同じ桜島のすぐ下
  {
    const g = w.place(13, 0, -13, 180);   // 桜島の北のふもとの平らな岸。南を向くと、すぐ後ろに桜島
    cyl(g, 10, 10.5, 0.53, w.landM, 4, -0.5, -4, 40).castShadow = false; disc(g, 4, "#d9cdb4", 0, 0.06, -3.6);
    const ar = grp(g, 0, 0, -3.8); for (const sx of [-1, 1]) cyl(ar, 0.16, 0.19, 2.0, "#e8472b", sx * 1.0, 0, 0, 14); const top = tor(ar, 1.0, 0.16, "#e8472b", 0, 2.0, 0, 32); top.geometry = geo("halfTor", () => new THREE.TorusGeometry(1, 0.16, 12, 32, PI)); box(ar, 2.6, 0.14, 0.5, "#f4ead6", 0, 0, 0);
    const fl = []; for (let i = 0; i < 4; i++) fl.push(nobori(g, 2.6 + i * 1.5, -5.2 - (i % 2) * 0.5, "#f4ead6", 2.6, 0.2));
    tent(g, 5.2, -3.4, 2.2, "#58b7e8", 0.2); tent(g, 8.2, -4.6, 2.2, "#f4ead6", -0.2); box(g, 3.2, 0.4, 2, "#8a6a48", 6.5, 0, -7.4);
    [[3.4, -2.6], [5.4, -5.6], [7.2, -2.9], [6.2, -7.2], [9.6, -3.6]].forEach((q, i) => pawn(g, q[0], q[1], ["#58b7e8", "#e8472b", "#f4ead6", "#ffd23f", "#7fe3c4"][i]));
    for (let i = 0; i < 4; i++) tree(g, -2.2 - (i % 2), -1.5 - i * 1.4, 1.1); for (let i = 0; i < 4; i++) palm(g, 3 + i * 3, -8.4 - (i % 2) * 0.6, 1);
    const kites = [...Array(3)].map((_, i) => keepY(ico(g, 0.2, M(["#e8472b", "#58b7e8", "#ffd23f"][i], { flat: true, e: 0.3 }), 3.5 + i * 2.6, 3.4 + i * 0.5, -5 - i)));
    w.idles.push(t => { fl.forEach((f, i) => { f.userData.flag.rotation.y = 0.22 * Math.sin(TAU * t / 2.9 + i); }); kites.forEach((o, i) => { bob(o, t, 0.2, 5 + i, i); o.rotation.y = t * 0.6; }); });
    A(20, new V3(13, 0, -13), 180, "day", { hz: -3.8 });
  }

  // ================================================================ 発射場（21 ロケット研究会と展示交流会）。桜島のすぐうしろ。西向き
  const RKUP = 1.3;   // 12/1 本人「ロケットはもうちょっと高い位置に。カメラ映像と重なってる」
  {
    const g = w.place(28.5, 0, 10, 90, { r: 220 }), HI = 70;
    cyl(g, 1.6, 1.7, 0.2, "#6a6f7c", 0, 0, -4.5, 24); const gt = grp(g, -1.5, 0, -5); for (let i = 0; i < 5; i++) { box(gt, 0.6, 0.06, 0.6, "#c8362c", 0, 0.9 * i + 0.2, 0); } for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(gt, 0.03, 0.03, 4, "#c8362c", sx * 0.28, 0, sz * 0.28, 5);
    const rk = grp(g, 0, 0.2, -4.5); w.rocket = rk; w.rocketCols = ["#e6247d", "#4b1f8a", "#f2b632"];
    w.rocketCols.forEach((c, i) => cyl(rk, 0.36, 0.36, 0.95, M(c, { rough: 0.5 }), 0, 0.3 + i * 0.97, 0, 24));
    cone(rk, 0.36, 0.8, "#f5f7f6", 0, 3.2, 0, 24); for (let i = 0; i < 3; i++) { const f = box(rk, 0.5, 0.6, 0.05, "#f5f7f6", 0, 0.25, 0); f.geometry = geo("fin", () => new THREE.BoxGeometry(1, 1, 1).translate(0.9, 0, 0)); f.rotation.y = i * TAU / 3; }
    const flame = cone(rk, 0.3, 1.3, M("#ffb347", { basic: true, add: true, op: 0.9 }), 0, -1.05, 0, 12); flame.rotation.x = PI; flame.position.y = -0.4; const flame2 = cone(rk, 0.16, 0.8, M("#fff6c8", { basic: true, add: true, op: 0.9 }), 0, 0, 0, 12); flame2.rotation.x = PI; flame2.position.y = -0.15;
    w.lift = 0;
    const sk = grp(g, 0, HI, 0), cls = [...Array(low ? 6 : 12)].map((_, i) => { const s = 1.2 + (i % 4) * 0.7, c = cloud(sk, -7 + (i * 5.3) % 26, 0, -7 - (i * 3.7) % 22, 1); c.userData.s = s; return c; });
    const stk = [...Array(low ? 6 : 14)].map((_, i) => { const b = box(sk, 0.03, 1, 0.03, M("#ffffff", { basic: true, op: 0.5 }), -3 + (i * 2.9) % 16, 0, -3 - (i * 1.7) % 9); b.castShadow = false; return b; });
    // 展示交流会：机とちょうちん、集まる人
    desk(g, 2.4, 0.9, 4.6, -3.6, 0.1); desk(g, 2.4, 0.9, 7.8, -5, -0.15); const ls = [...Array(8)].map((_, i) => keepY(lantern(g, 3 + i * 0.9, 2.7 - 0.4 * Math.sin(PI * i / 7), -4.4, i % 2 ? "#ffd23a" : "#ea4b2d", 0.15)));
    [[3.8, -2.6], [5.4, -2.7], [7.2, -4], [8.8, -4.1], [6, -6.4]].forEach((q, i) => pawn(g, q[0], q[1], ["#ffd23a", "#58b7e8", "#ea4b2d", "#7fe3c4", "#f4ead6"][i]));
    for (let i = 0; i < 3; i++) keepY(cone(g, 0.12, 0.5, ["#ea4b2d", "#f5f7f6", "#ffd23a"][i], 4 + i * 0.6, 0.8, -3.6, 10));
    for (let i = 0; i < 5; i++) tree(g, -4 - (i % 2) * 1.5, -2 - i * 2.4, 1.1, "#2f5f4a");
    w.idles.push((t, W) => {
      const tr = W.tr, on = W.id === 21 && !tr; if (!tr) w.lift = on ? 1 : 0;
      const hov = HI + RKUP + 0.25 * Math.sin(TAU * t / 4), y = tr && tr.F === 20 && tr.T === 21 ? w.liftY : w.lift * hov; rk.position.y = 0.2 + y; rk.rotation.y = 0.3 * Math.sin(TAU * t / 9); rk.position.x = on ? 0.12 * Math.sin(TAU * t / 6.5) : 0;
      // 飛んでいるあいだ、雲と光の筋が下へ流れていく（上がり続けて見える。つなぎ目なし）
      sk.visible = W.id === 21 || !!tr && (tr.F === 21 || tr.T === 21); if (sk.visible) { cls.forEach((c, i) => { const ph = (t / (5 + (i % 4)) + i * 0.23) % 1, s = Math.sin(PI * ph); c.position.y = 16 - ph * 34; c.scale.setScalar(c.userData.s * s + 0.0001); }); stk.forEach((b, i) => { const ph = (t / (0.9 + (i % 5) * 0.22) + i * 0.31) % 1; b.position.y = 9 - ph * 18; b.scale.y = 1.6 * Math.sin(PI * ph) + 0.0001; }); }
      const f = y > 0.02 ? 1 : 0, fl = 0.85 + 0.15 * Math.sin(t * 31) * Math.sin(t * 17); flame.visible = flame2.visible = f > 0; flame.scale.set(0.3, 1.3 * fl, 0.3); flame2.scale.set(0.16, 0.8 * fl, 0.16);
      ls.forEach((l, i) => bob(l, t, 0.05, 3.5, i * 0.6));
    });
    A(21, new V3(28.5, HI, 10), 90, "strato", { hz: -4.5, oy: -1.0 });
  }

  // ================================================================ 空（22 外から見ても）。柱の広場の真上
  {
    const g = w.place(-8, 40, -13, -90, { r: 90 });
    const cl = [[-2.4, 2.9, -9, 1.1], [4.5, 0.2, -9, 1.5], [9.5, 2.6, -14, 2], [-5, 3.4, -16, 2.2], [14, 0.4, -22, 2.8], [2, 5, -26, 3], [-12, 1, -30, 3.4], [22, 4, -34, 3.6], [8, -2.5, -12, 1.6], [-3, -3, -9, 1.3], [16, -4, -18, 2.2]].map(q => keepY(cloud(g, q[0], q[1], q[2], q[3])));
    const birds = [...Array(low ? 3 : 6)].map((_, i) => { const b = grp(g); const l = box(b, 0.36, 0.02, 0.1, "#16181c", 0, 0, 0), r = box(b, 0.36, 0.02, 0.1, "#16181c", 0, 0, 0); l.geometry = r.geometry = geo("wing", () => new THREE.BoxGeometry(1, 1, 1).translate(0.5, 0, 0)); r.scale.x = -0.36; return { b, l, r }; });
    const bal = keepY(grp(g, 0.1, 0.5, -6.5));   // 気球は左（話す人のうしろ）。右の写真には重ねない
    sph(bal, 0.9, "#e8472b", 0, 1.2, 0).scale.y = 1.05; box(bal, 0.4, 0.3, 0.4, "#8a6a48", 0, -0.3, 0); for (const sx of [-1, 1]) cyl(bal, 0.01, 0.01, 0.75, "#16181c", sx * 0.18, -0.02, 0, 4);
    w.idles.push(t => { cl.forEach((c, i) => { bob(c, t, 0.18, 9 + (i % 4) * 2, i); c.position.x += 0; }); birds.forEach((q, i) => { const a = TAU * t / (14 + i * 2) + i * 1.1, R = 4 + i * 1.3; q.b.position.set(2 + Math.cos(a) * R, 2 + 0.5 * Math.sin(a * 2 + i), -9 + Math.sin(a) * R * 0.6); q.b.rotation.y = -a; const f = 0.5 * Math.sin(t * 7 + i); q.l.rotation.z = f; q.r.rotation.z = -f; }); bob(bal, t, 0.2, 8); });
    A(22, new V3(-8, 40, -13), -90, "sky", { hz: -6.5, pitch: 6 });
  }

  // ================================================================ 海の中（8 タツノオトシゴXR）。薩摩半島の南の海の底
  {
    const g = w.place(-12, -13, 95, 0, { r: 80, only: [8] }), r = rng(8);
    disc(g, 46, "#d9c79a", 0, 0, -6, 40);
    for (let i = 0; i < 14; i++) { const x = -14 + r() * 34, z = -3 - r() * 26; if (Math.hypot(x, z + 3.4) < 2.2 || Math.hypot(x + 2.4, z + 8.6) < 3) continue; const k = ico(g, 0.5 + r() * 1.3, M(i % 2 ? "#6f7f8a" : "#8a8f86", { flat: true }), x, 0.1, z, 0); k.scale.y *= 0.6; }
    for (let i = 0; i < 6; i++) hill(g, 7 + r() * 6, 4 + r() * 6, "#3f6f7f", -30 + i * 12, 0, -34 - r() * 8, 200 + i);
    const shafts = [...Array(5)].map((_, i) => { const b = beam(g, 1.6 + i * 0.3, 14, "#bff3ff", -6 + i * 5.5, 13, -6 - (i % 3) * 5, 0.05); b.rotation.z = 0.25; return b; });
    const bub = [...Array(low ? 10 : 22)].map((_, i) => { const s = sph(g, 0.05 + (i % 4) * 0.02, M("#dff6ff", { op: 0.55, rough: 0.1 }), 0, 0, 0); s.castShadow = false; return s; });
    w.idles.push(t => { bub.forEach((s, i) => { const ph = (t / (6 + (i % 5)) + i * 0.137) % 1, a = Math.sin(PI * ph); s.position.set(-5 + (i * 1.73) % 16 + 0.15 * Math.sin(t * 1.3 + i), 0.2 + ph * 7, -1.5 - (i * 2.31) % 12); s.scale.setScalar((0.05 + (i % 4) * 0.02) * a + 0.0001); }); shafts.forEach((b, i) => { b.material.opacity = 0.05 + 0.02 * Math.sin(TAU * t / 6 + i); }); });
    const rock = ico(g, 0.8, M("#7f8a8a", { flat: true }), 3.4, 0.2, -3.2, 0); rock.scale.y = 0.55;
    cyl(g, 1.9, 2.3, 0.55, M("#7f8a8a", { flat: true }), -2.4, 0, -8.6, 9);
    w.lazy[8] = () => {
      // 12/1 本人「ブースのスキャンが文字に隠れて見えない。タツノオトシゴのうしろ、海の奥に」：左の列の奥、岩の台の上
      splat(g, "scans/xrkaigi2024-booth-v2-lite.spz", { s: 0.8, x: -2.4, y: 0.55, z: -8.6, floor: -1.08, cx: -0.13, cz: 0.24, face: 350, id: 8 });
      const L = new GLTFLoader(), mix = [], B = "models/tatsunootoshigo/";
      const load = (name, f) => L.load(B + name + ".glb", gl => { try { f(gl); w.holder.traverse(o => o.layers.enable(2)); } catch (e) { console.warn(e); } }, undefined, e => console.warn("glb", name, e));
      const inst = (gl, x, y, z, s = 1, ry = 0, sp = 1, off = 0) => { const o = skClone(gl.scene); o.position.set(x, y, z); o.scale.setScalar(s); o.rotation.y = ry; o.traverse(m => { if (m.isMesh) { m.castShadow = true; m.frustumCulled = false; if (m.material) m.material.toneMapped = false; } }); g.add(o); if (gl.animations[0]) { const mx = new THREE.AnimationMixer(o); mx.clipAction(gl.animations[0]).play(); mix.push({ mx, sp, off }); } return o; };
      // 主役：タツノオトシゴ（左の列を、8の字にゆっくり泳ぐ）
      load("seadragon", gl => { const d = inst(gl, 0, 1.8, -3.2, 3.2); w.idles.push(t => { const a = TAU * t / 16; d.position.set(0.75 * Math.sin(a), 2.95 + 0.3 * Math.sin(2 * a), -3.2 + 0.5 * Math.sin(a) * Math.cos(a)); d.rotation.y = 0.5 * Math.cos(a); }); });
      // ゲームの再現：海藻を食べに来たアイゴとウニに、シャリの玉が飛んできて当たり、はじけて、お寿司に変わる（くり返し。切れ目なし）
      const S0 = new V3(-1.6, 0.9, 2.6), bm = () => M("#fff6c8", { basic: true, add: true, op: 1 }).clone();
      const lanes = [{ en: "aigo", su: "sushi_aigo", a: new V3(10.5, 1.9, -12.5), b: new V3(2.3, 1.55, -5.0), T: 9, off: 0, es: 1.1, ss: 1.7, sw: 0.12 }, { en: "seaurchin", su: "sushi_uni", a: new V3(9, 0.16, -7.4), b: new V3(3.7, 0.16, -4.3), T: 11, off: 0.47, es: 1.1, ss: 1.7, sw: 0 }];
      lanes.forEach(l => {
        const bu = grp(g); bu.visible = false; l.bm = bm(); tor(bu, 1, 0.07, l.bm, 0, 0, 0, 24).castShadow = false; for (let k = 0; k < 6; k++) ico(bu, 0.12, l.bm, Math.cos(k * PI / 3) * 1.25, Math.sin(k * PI / 3) * 1.25, 0, 0).castShadow = false; l.bu = bu;
        load(l.en, gl => { l.e = inst(gl, 0, 0, 0, l.es, Math.atan2(l.b.z - l.a.z, -(l.b.x - l.a.x)), 1, l.off * 3); });
        load(l.su, gl => { l.s = inst(gl, 0, 0, 0, l.ss); l.s.visible = false; });
      });
      load("shari", gl => lanes.forEach(l => { l.sh = inst(gl, 0, 0, 0, 0.4); l.sh.visible = false; }));
      w.idles.push(t => lanes.forEach(l => {
        const ph = (t / l.T + l.off) % 1, k = clamp01(ph / 0.5), b = l.b;
        if (l.e) { l.e.visible = ph < 0.5; l.e.position.copy(l.a).lerp(b, k); l.e.position.y += l.sw * Math.sin(TAU * t / 2.3); l.e.scale.setScalar(l.es * smooth(ph / 0.06) + 0.0001); }
        if (l.sh) { const q = clamp01((ph - 0.36) / 0.14); l.sh.visible = ph > 0.36 && ph < 0.5; l.sh.position.copy(S0).lerp(b, q); l.sh.position.y += 0.8 * Math.sin(PI * q); l.sh.rotation.x = t * 9; }
        const bk = clamp01((ph - 0.5) / 0.1); l.bu.visible = bk > 0 && bk < 1; l.bu.position.copy(b); l.bu.scale.setScalar(0.25 + 1.2 * outCubic(bk)); l.bu.rotation.z = bk * 1.2; l.bm.opacity = 1 - bk;
        if (l.s) { const q = ph - 0.5; l.s.visible = q > 0; l.s.position.set(b.x, b.y + 0.25 + 0.8 * outCubic(clamp01(q / 0.5)), b.z); l.s.scale.setScalar(l.ss * outBack(clamp01(q / 0.07), 1.4) * (1 - smooth((ph - 0.88) / 0.12)) + 0.0001); l.s.rotation.y = t * 1.2; }
      }));
      load("seaurchin", gl => { [[1.6, -2.4], [-1.5, -5]].forEach((q, i) => inst(gl, q[0], 0.16, q[1], 1, i, 0.6, i * 0.4)); });
      load("seaweed_01", gl => { [[-5.2, -5.6, 0], [2.6, -7, 2], [7.6, -6, 4]].forEach((q, i) => inst(gl, q[0], 0, q[1], 1, q[2], 0.7, i * 0.5)); });
      load("seaweed_02", gl => { [[-1.2, -2.2, 1], [3.9, -4.4, 3], [5.6, -8, 5], [9.4, -4, 2]].forEach((q, i) => inst(gl, q[0], 0, q[1], 1.2, q[2], 0.8, i * 0.3)); });
      load("seaweed_01", gl => { [[-7, -13, 1], [11, -15, 3], [14, -9, 5]].forEach((q, i) => inst(gl, q[0], 0, q[1], 1.2, q[2], 0.6, i)); });
      w.idles.push(t => mix.forEach(q => q.mx.setTime((t + q.off) * q.sp)));
    };
    A(8, new V3(-12, -13, 95), 0, "under", { hz: -3.2 });
  }

  // ================================================================ ページのあいだの、特別なつなぎ（ほかは「世界の中を飛んで次の場所へ」）
  // 12/2 本人：14ページ目のポスターに15ページ目の文字や写真が見えないよう、くぐった直後は少し右を向いた横の場所（文字と写真はすっかり画面の左の外）。そこから左を向きながら横へ寄ると、文字と写真が横から入ってくる
  const VIA13 = -0.5, via13 = SB => ({ yaw: SB.yaw + VIA13, o: SB.o.clone().add(new V3(VIA13X, 0, 0)) }), VIA13X = -6.2;
  const FX = w.FX, st = (W, z, y, x = 0) => new V3(W.hx(z) + x, y, z);
  FX["0>1"] = { dur: 1900, hop: 0 };
  // 5→6 東京→三重（12/1 本人「一回右に行ってから左に動くので、行ったり来たりに見える」）：上がりながら、はじめから三重のほうへまっすぐ動く。
  // 画面の上では、東京も三重もずっと同じ向き（右）へ流れるだけで、戻らない。日本地図が見える高さまで上がってから、三重へまっすぐ降りる
  // 12/1 本人：東京から左上（西）へ上がって日本地図が見え、そのまま左下の三重の地図へ下りる。右へは動かない。
  // 前半は、東京が画面の上でいつも右へ流れていくように進み方を決める（引きはじめに東京が左へ寄って「右へ行ってから左」に見えていた）
  { const q = new V3(), tm = new THREE.Matrix4(), P0 = new V3(), sx = (W, S, TP) => { q.copy(TP).applyMatrix4(W.matOf(S, tm)); const dz = 6 - q.z; return dz > 0.05 ? q.x / dz : 99; };
    // 12/2 本人「7ページ目のカメラの位置から8ページ目のカメラの位置にまっすぐ移動するだけでいい」：上がる・引く・向きを解く動きは全部やめ、止まっている位置から位置へまっすぐ動く。
    // 文字と写真はどちらも世界に置いたまま（8ページ目の組は遠くに見えていて、近づいてくる）
    FX["5>6"] = { dur: 3400, hop: 0, m0: 0.06, m1: 0.9, uiWorld: 1 }; }
  // 2→3 受賞のトロフィーが一緒に飛んできて、真ん中の柱の上に載る
  { const c = grp(w.carry); w.mkTrophy(c); c.visible = false; FX["2>3"] = { fx: (u, W, tr, end) => { const e = inOut(u); c.visible = !end; c.position.copy(st(W, -4, 0.55)).lerp(st(W, -4.5, 3.02), e); c.position.y += 1.2 * Math.sin(PI * e); c.scale.setScalar(lerp(1, 0.62, e) * (1 + 0.5 * Math.sin(PI * e))); c.rotation.y = e * TAU * 2 + W.now / 2000; } }; }
  // 10→11 机の上の輪へカメラが寄っていく。輪がループの図の場所と大きさに重なったら、輪がループの図に入れ替わる。
  // 輪の穴の向こうには最初から宇宙が見えていて、重なったあと、その宇宙が輪から外へ広がって全体が入れ替わる
  // 12/2 本人「UIが突然空中に現れる」：地図から街へ寄っていく移動では、行き先の文字と写真が画面のまん中で点から急に大きくなって、空中に急に出たように見えた。
  // 寄っていくあいだはカメラを少し高く保ち（行き先の立ち位置は画面の下の外）、着く手前で降りる。文字と写真は行き先に置いたまま、下の端から画面に入ってくる（戻るときは逆）
  const land = (K = 4.6, a = 0.12, b = 0.36, c = 0.66) => (S, e) => { S.o.y -= K * smooth((e - a) / (b - a)) * (1 - smooth((e - c) / (1 - c))); };
  FX["9>10"] = { cam: land(), uiSlide: 1, uiOut: 0.2 };
  FX["10>11"] = { type: "PORTAL", portal: w.ringP, dur: 3400,
    // 12/2 本人「寄っていく輪・広がる宇宙の円・ループの輪の中心がずれている」：輪を重ねる先は、いまのカメラの位置（ゆっくり左右に漂っている）から見てループの輪の中心と同じ向きに置く。
    // これまではカメラが真ん中にいる前提だったので、奥行きの違うぶん（輪は奥、ループの図は手前）だけ中心が横にずれていた
    fit: (W, bx, a) => { const B = W.loopBig || { pos: new V3(0, 2.2, 0), scale: 0.33 }, C = W.camPos || new V3(0, EY, EZ), D = C.z - B.pos.z, Dq = C.z - bx.c.z, rr = bx.h / 2 * (0.46 / 0.3);
      return { s: B.scale * Dq / (D * rr), c: new V3(C.x + (B.pos.x - C.x) * Dq / D, C.y + (B.pos.y - C.y) * Dq / D, bx.c.z), G: 2.2 * Math.hypot(a, 1) * TAN19 * D / (B.scale * 0.65) }; },
    fx: (u, W, tr, end) => { w.hold10 = end ? 0 : smooth(u / 0.2); w.dfade = end ? 0 : smooth((u - 0.5) / 0.12); } };
  // 11→12 宇宙の軌道の世界が、実は部屋のモニターに映っていた（引いていくと部屋になる）
  FX["11>12"] = { type: "PORTAL", out: true, portal: w.monitorP, dur: 3000 };
  // 12→13 壁のポスター（止まった平らな写真）へ寄っていくと、実はその向こうが空間。縦長の枠が横に開いたときには、テントのスキャンはもうそこに立っている
  // 12/1 本人の案：額縁の中は次のページの背景（スキャンは映っていない向き）。額縁をくぐったあと、カメラが少し左を向くと、そこにテントのスキャンがもう立っている（画面の外で読み込み済み。途中でパッと出ない）
  // 12/2 本人「遷移が長すぎる。入ったあとすぐ横を向いてほしい（一拍置かない）」：短くし、くぐる動きは止まらずにそのまま横を向く動きへつなぐ（flow）
  FX["12>13"] = { type: "PORTAL", portal: w.posterP, dur: 3000, flow: true, via: via13 };
  w.posterP.restVia = via13;   // 止まっているあいだのポスターの絵も、くぐった直後と同じ向きの景色（文字と写真は写らない）
  // 13→14 その場で左へ向きを変える（場所は同じ）。着いたら魔法陣が描かれ、ブースがすぐ呼び出され、文字もすぐ出る
  FX["13>14"] = { dur: 2200, in0: 0.45, textDelay: 1.5, fx: (u, W, tr, end) => { if (end) W.arr14 = tr.rev ? -99 : W.now / 1000 - 0.28 * 2.2; } };
  // 14→15 夜空の大きな輪の向こうは、もう朝。輪へまっすぐ寄ってくぐると、朝のバス停に出る（風は吹かない）
  FX["14>15"] = { type: "PORTAL", portal: w.gateP, dur: 3400, over: 1.35, fx: (u, W, tr, end) => { const G = w.gate14; if (!G) return;
    G.gate.layers.mask = 0; G.hole.layers.set(0);   // gate は描かない。hole は窓の中の絵を作るときには描かない（自分の絵を自分に映さない）
    if (end) { G.gg.visible = false; return; }
    G.gg.visible = u > 0.0005;
    G.rg.scale.setScalar(1 + 0.22 * (1 - smooth(u / 0.05)));               // 輪は一瞬で現れて、少し大きいところからすっと締まる
    const hk = smooth((u - 0.11) / 0.13); G.hole.visible = hk > 0.001; G.hole.scale.setScalar(Math.max(0.0001, 1.74 * hk * (1 + 0.08 * Math.sin(PI * hk)))); } };
  // 15→17 道の向こうの建物の2階の窓へまっすぐ寄り、窓の向こうの部屋へ入る
  FX["15>17"] = { type: "PORTAL", portal: w.winP, dur: 3200 };
  // 19→16 机の上の本物のメガネへ寄っていき、レンズの中に見えている次の世界へ抜ける
  FX["19>16"] = { type: "PORTAL", portal: null, dur: 3400, over: 1.6, fx: (u, W, tr, end) => { w.hold19 = end ? 0 : smooth(u / 0.12); const sm = w.gad && w.gad.userData.splat; if (sm) sm.opacity = end ? 1 : 1 - smooth((u - 0.55) / 0.25); if (end && !tr.rev) W.arr16 = W.now / 1000; } };
  FX["16>20"] = { dur: 2600, hop: 0 }; FX["1>2"] = { hop: 0 }; FX["1>26"] = { hop: 0, dur: 2200, uiSlide: 1 }; FX["26>2"] = { hop: 0, uiSlide: 1 }; FX["7>8"] = { uiSlide: 1 };
  // 12/2 カメラが文字のすぐ横を通り抜けて、文字が画面の中で薄れて消えていた組：近づく前に、文字は下の縁から出ていく（薄れない）
  FX["4>5"] = { uiSlide: 1, uiOut: 0.2 }; FX["8>9"] = { uiSlide: 1, uiOut: 0.2 };
  // 20→21 桜島のうしろからロケットが上がり、カメラが追いかけて回り込む
  // 12/1 本人「上がっていくロケットが画面の外に切れる」：カメラはまっすぐ進みながら、はじめの3割でロケットのほうへ向きを変え、あとはロケットを着いたときと同じ場所に見たまま一緒に上がる
  { const R = new V3(), q = new V3(), tm = new THREE.Matrix4(), bear = (W, S, yaw) => { const y0 = S.yaw; S.yaw = yaw; q.copy(R).applyMatrix4(W.matOf(S, tm)); S.yaw = y0; const dz = 6 - q.z; return dz > 0.2 ? q.x / dz : NaN; };
    FX["20>21"] = { dur: 3600, hop: 0, fx: (u, W) => { const e = inOut(u); w.liftY = (70 + RKUP) * clamp01(e + 0.02 * Math.sin(PI * e)); },
      cam: (S, e, W, tr) => {
        if (!w.rocket) return; w.rocket.getWorldPosition(R); W.W.worldToLocal(R); const ry = R.y;
        R.y = tr.SB.p.y; const b1 = bear(W, tr.SB, tr.SB.yaw); R.y = S.p.y; if (!(b1 === b1)) return;
        let y0 = S.yaw, y1 = S.yaw + 0.2, g0 = bear(W, S, y0) - b1, g1 = bear(W, S, y1) - b1;
        for (let i = 0; i < 12 && g0 === g0 && g1 === g1 && Math.abs(g1) > 1e-4 && g1 !== g0; i++) { const y2 = y1 - g1 * (y1 - y0) / (g1 - g0); y0 = y1; g0 = g1; y1 = Math.max(S.yaw - 2.5, Math.min(S.yaw + 2.5, y2)); g1 = bear(W, S, y1) - b1; }
        if (g1 === g1 && Math.abs(g1) < 0.02) S.yaw = lerp(S.yaw, y1, smooth(e / 0.3));
      } }; }
  // 21→3 ロケットが3段に分かれて飛び、3本の柱になる
  {
    const cs = w.rocketCols.map(c => { const m = cyl(w.carry, 0.36, 0.36, 1, M(c, { rough: 0.5 }), 0, 0, 0, 24); m.visible = false; return m; });
    FX["21>3"] = { dur: 3400, hop: 0, fx: (u, W, tr, end) => { const e = inOut(u); w.rocket.visible = end ? true : u < 0.02; w.pillars.forEach(p => { p.visible = end || u > 0.985 || u < 0.02 && false; }); if (end) w.pillars.forEach(p => { p.visible = true; });
      cs.forEach((m, i) => { m.visible = !end && u >= 0.02 && u <= 0.985; const a = st(W, -4.5, -0.8 + 0.3 + i * 0.97 + 0.475), h = w.pillarH[i], b = st(W, -4.5, h / 2, (i - 1) * 1.15), k = clamp01((e - i * 0.06) / (1 - i * 0.06)); m.position.copy(a).lerp(b, k); m.position.y += (1.6 + i * 0.5) * Math.sin(PI * k); m.position.x += (i - 1) * 0.6 * Math.sin(PI * k); m.scale.set(0.36, lerp(0.95, h, k), 0.36); m.rotation.z = (1 - k) * (i - 1) * 0.9 * Math.sin(PI * k); }); } };
  }
  FX["24>24"] = {};
  if (typeof window !== "undefined" && window.DECK && /^(monso|furikaeri1215)$/.test(window.DECK.ns)) buildMonso(w, A);   // もんそ（12/10）だけの場所とつなぎ
  if (typeof window !== "undefined" && window.DECK && window.DECK.ns === "cm1219") buildCm(w, A);
  if (CMX) buildCmx(w, A);   // 12/19 版の 05〜13（XR Kaigi のおわりの夜の浜のつづき）   // 12/19 Claude Meetup LT の場所とつなぎ（owcm.js）
  w.pageOf = id => w.pages.indexOf(id);
}

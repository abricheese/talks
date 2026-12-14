// 12/15 振り返り会（ns furikaeri1215）の 12〜17。
// 11（続けるために大事にしている3つ）の広間のテーブルに、鹿児島の町のジオラマが置いてある（11 の景色にもう見えている）。
// 12〜15 はその町の中（縮尺 K）。16 は 15 の舞台の大きな XREAL AURA のレンズの中の夕方の世界、17 はその世界のテントの中。
// 12/10・12/14 本人の決まり：内容に即した空間を新しく作る（使い回さない）、移動はまっすぐ・行き過ぎない・壁を突き抜けない、
//   次のページの中身を前のページで見せない、物理的にありえない配置をしない、モニターや別の時空に入る遷移が好き。
import * as THREE from "three";
import { V3, PI, TAU, lerp, smooth, rng, M, box, cyl, cone, sph, ico, tor, disc, plane, grp, tree, cloud, lantern } from "./owkit.js";

const DS = col => new THREE.MeshStandardMaterial({ color: col, roughness: 0.9, side: THREE.DoubleSide, flatShading: true, toneMapped: false });
/** 上から下へ色が変わる板（空の背景）。w×h、下端が y=0 */
function skyPanel(g, w, h, bot, top, x, y, z, ry = 0) {
  const geo = new THREE.PlaneGeometry(w, h, 1, 12), c = new THREE.Color(), a = new THREE.Color(bot), b = new THREE.Color(top), col = [];
  const pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { const t = pos.getY(i) / h + 0.5; c.copy(a).lerp(b, Math.pow(t, 0.8)); col.push(c.r, c.g, c.b); }
  geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })); m.position.set(x, y + h / 2, z); m.rotation.y = ry; m.castShadow = false; g.add(m); return m;
}
/** 内側に色の段がついた箱（中から見る空）。BackSide */
function skyBox(g, sx, sy, sz, bot, top, x, y, z) {
  const geo = new THREE.BoxGeometry(sx, sy, sz, 1, 8, 1), c = new THREE.Color(), a = new THREE.Color(bot), b = new THREE.Color(top), col = [];
  const pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { const t = Math.max(0, pos.getY(i) / sy + 0.5); c.copy(a).lerp(b, Math.pow(t, 0.7)); col.push(c.r, c.g, c.b); }
  geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false })); m.position.set(x, y + sy / 2, z); m.castShadow = false; g.add(m); return m;
}
function house(g, x, z, s, wall, roof, ry = 0) {
  const t = grp(g, x, 0, z, ry); box(t, 3 * s, 2.4 * s, 2.6 * s, wall, 0, 0, 0); const r = cone(t, 2.2 * s, 1.4 * s, M(roof, { flat: true }), 0, 2.4 * s, 0, 4); r.rotation.y = PI / 4; r.scale.z *= 0.85;
  box(t, 0.6 * s, 1.1 * s, 0.05, "#5a4232", 0.6 * s, 0, 1.31 * s); return t;
}

/**
 * ctx: { s（広間を含む組）, sAt（s の座標→世界）, camAt, A, FX, pawn, aura, COLS, keepY, g（見える・見えないの組） }
 */
export function buildFuriTown(w, ctx) {
  const { s, sAt, camAt, A, FX, pawn, aura, COLS, keepY, g } = ctx;
  const K = 0.01, O = new V3(9.6, 2.18, -20.0);   // 町の原点（広間の座標）。町の 1m がテーブルの上の 1cm
  const tw = grp(s, O.x, O.y, O.z); tw.scale.setScalar(K);
  const tAt = (x, y, z) => sAt(O.x + K * x, O.y + K * y, O.z + K * z);
  const nc = o => { o.castShadow = false; return o; };

  // ---- 広間のテーブル（11 の景色の右に見えている）
  box(s, 1.76, 0.06, 1.76, "#8a6a48", O.x, O.y - 0.12, O.z); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(s, 0.07, 0.72, 0.07, "#3a2a20", O.x + sx * 0.8, 1.34, O.z + sz * 0.8);
  // ---- 町の土台：陸（手前）と錦江湾（奥）、桜島
  box(tw, 160, 6, 110, "#8fbf6a", 0, -6, 25); box(tw, 160, 5.6, 50, M("#3a86c8", { rough: 0.3 }), 0, -6.1, -55); box(tw, 160, 0.3, 3, "#e8d9a8", 0, -0.3, -29);
  for (const x of [-60, -40, -20, 0, 20, 40, 60]) box(tw, 0.05 + 2.4, 0.06, 106, "#d8d0bf", x + 10, 0, 26);                      // 南北の道
  for (const z of [10, 46]) box(tw, 156, 0.06, 2.4, "#d8d0bf", 0, 0, z);                                                     // 東西の道
  const sk = grp(tw, 22, -0.5, -60); cone(sk, 20, 24, M("#6f6a60", { flat: true }), 0, 0, 0, 18); cone(sk, 11, 17, M("#7a7466", { flat: true }), -15, 0, 5, 14); cone(sk, 4.2, 3, M("#5b564e", { flat: true }), 0, 22.5, 0, 12);
  const smoke = [...Array(5)].map((_, i) => { const m = nc(sph(sk, 3, new THREE.MeshStandardMaterial({ color: "#eeeae2", roughness: 1, transparent: true, opacity: 0.8, depthWrite: false }), 14 * i / 5, 24 + 9 * i / 5, -3 * i / 5)); m.scale.setScalar(2.6 + i); return m; });
  // ---- まわりの空の背景（奥と左右。手前と上は開いている）。外側は木の箱
  skyPanel(tw, 160, 80, "#fff0d8", "#4f9fe6", 0, 0, -80); plane(tw, 160, 80, "#8a6a48", 0, 0, -80.4, PI).castShadow = false;
  skyPanel(tw, 160, 80, "#fff0d8", "#4f9fe6", -80, 0, 0, PI / 2); plane(tw, 160, 80, "#8a6a48", -80.4, 0, 0, -PI / 2).castShadow = false;
  skyPanel(tw, 160, 80, "#fff0d8", "#4f9fe6", 80, 0, 0, -PI / 2); plane(tw, 160, 80, "#8a6a48", 80.4, 0, 0, PI / 2).castShadow = false;
  box(tw, 161, 6.4, 1.2, "#7a5a3c", 0, -6.2, 80.4); box(tw, 1.2, 6.4, 161, "#7a5a3c", -80.4, -6.2, 0); box(tw, 1.2, 6.4, 161, "#7a5a3c", 80.4, -6.2, 0);
  [[-50, 55, -76, 2.2], [-12, 62, -77, 2.6], [40, 50, -76, 2], [64, 60, -70, 1.8]].forEach(q => cloud(tw, q[0], q[1], q[2], q[3]));
  // ---- 家と木（カメラの通り道と、ページの主役の場所はあける）
  const free = (x, z) => !((x > -66 && x < -16 && z > 40) || (x > -34 && x < -6 && z > 56) || (x > -17 && x < 20 && z > 26) || (x > 4 && x < 26 && z > 14 && z < 40) || (x > -26 && x < -14 && z > -26 && z < -12) || (x > 0 && x < 16 && z > -26 && z < -14));
  const R = rng(1215), WALL = ["#f4ead6", "#ffffff", "#f6dcc0", "#dfe8f0", "#f3e3b8"], ROOF = ["#c8553d", "#3d5a80", "#5b8c5a", "#8a5a44", "#e0a030"];
  for (let i = 0; i < 260; i++) { const x = -76 + R() * 152, z = -24 + R() * 100; if (!free(x, z)) continue;
    if (R() < 0.72) house(tw, x, z, 0.8 + R() * 0.7, WALL[(R() * 5) | 0], ROOF[(R() * 5) | 0], ((R() * 4) | 0) * PI / 2); else tree(tw, x, z, 1.4 + R() * 1.2); }

  // ================= 51（12 学びと体験のループ）：町の左手前の広場。縦の輪の上を、学び（パソコン）と体験（かぶと・テント・ロボット）が回る
  { const c = grp(tw, -50.5, 0, 52); disc(c, 7, "#eadcc0", 0, 0.03, 0);
    const ring = grp(c, 0, 2.6, 0); nc(tor(ring, 1.9, 0.09, M("#58b7e8", { e: 0.35 }), 0, 0, 0, 64));
    const icons = [];
    { const o = grp(ring); box(o, 0.62, 0.04, 0.42, "#3a3f4a", 0, -0.02, 0); const sc = box(o, 0.6, 0.4, 0.03, M("#7fe3c4", { e: 0.5 }), 0, 0, -0.2); sc.rotation.x = -0.25; icons.push(o); }        // ノートパソコン（もくもく会）
    { const o = grp(ring); sph(o, 0.3, "#c0392b", 0, 0.05, 0).scale.y = 0.75; for (const sx of [-1, 1]) { const h = cone(o, 0.05, 0.42, M("#f2c14e", { metal: 0.5, rough: 0.3 }), sx * 0.18, 0.15, 0, 8); h.rotation.z = -sx * 0.5; } icons.push(o); }   // かぶと（戦国ハロウィン）
    { const o = grp(ring); const t = cone(o, 0.42, 0.55, M("#ffd23f", { flat: true }), 0, -0.25, 0, 4); t.rotation.y = PI / 4; icons.push(o); }                                    // テント（TSUKA FES）
    { const o = grp(ring); box(o, 0.36, 0.32, 0.28, "#b9c4cc", 0, -0.2, 0); box(o, 0.28, 0.22, 0.24, "#dfe6ea", 0, 0.13, 0); for (const sx of [-1, 1]) nc(sph(o, 0.04, M("#58b7e8", { e: 1 }), sx * 0.07, 0.25, 0.12)); icons.push(o); }   // ロボット（AIで作る仲間）
    const ball = nc(sph(ring, 0.16, M("#ffd23f", { e: 0.8 }), 0, 0, 0));
    cyl(c, 0.06, 0.08, 2.6 - 1.9, "#6a6c73", 0, 0, 0, 8); box(c, 1.2, 0.08, 0.6, "#6a6c73", 0, 0, 0);
    const pp = [[-2.2, 1.2, COLS[0]], [2.4, 0.8, COLS[1]], [-1.4, 2.4, COLS[2]], [1.5, 2.6, COLS[3]]].map(q => pawn(c, q[0], q[1], q[2], 0.9));
    w.idles.push(t => { if (!g.visible) return; icons.forEach((o, i) => { const a = PI / 2 - TAU * (i / 4 + t / 16); o.position.set(1.9 * Math.cos(a), 1.9 * Math.sin(a), 0); }); const b = PI / 2 - TAU * (t / 4); ball.position.set(1.9 * Math.cos(b), 1.9 * Math.sin(b), 0.12); pp.forEach((p, i) => { p.rotation.y = 0.3 * Math.sin(t * 0.8 + i); }); });
    A(51, tAt(-55, 0, 58), 90, "day", { sig: K, hz: -4, port: { ox: -4.0, oy: -1 } }); }

  // ================= 52（13 続けるための運営）：右どなりの広場。旗を持った企画する人、手伝う人・応援する人、次の日程に丸をつけたカレンダー
  { const c = grp(tw, -29.5, 0, 52); disc(c, 7, "#eadcc0", 0, 0.03, 0);
    cyl(c, 0.05, 0.06, 4.2, "#d8d2c4", -2.2, 0, 0.4, 8); const flag = box(c, 1.1, 0.7, 0.03, M("#ff7a59", { flat: true }), -1.62, 3.4, 0.4);
    pawn(c, -1.6, 0.9, COLS[1], 1.1); [[-0.4, 1.9, COLS[0]], [0.5, 2.3, COLS[2]], [-2.8, 2.0, COLS[4]], [1.3, 1.5, COLS[5]]].forEach(q => pawn(c, q[0], q[1], q[2], 0.85));
    const bd = grp(c, 2.0, 0.6, -0.6, -0.25); box(bd, 2.9, 2.2, 0.08, "#f8f6f0", 0, 0, 0); box(bd, 2.9, 0.4, 0.1, "#ff7a59", 0, 1.8, 0); for (const sx of [-1, 1]) box(bd, 0.08, 0.6, 0.08, "#6a6c73", sx * 1.2, -0.6, 0);
    for (let r = 0; r < 4; r++) for (let k = 0; k < 7; k++) box(bd, 0.3, 0.3, 0.1, r === 2 && k === 4 ? "#ffd9a8" : "#e8e4da", -1.2 + k * 0.4, 0.15 + (3 - r) * 0.4, 0.01);
    const mark = nc(tor(bd, 0.24, 0.035, M("#e8452c", { e: 0.4 }), -1.2 + 4 * 0.4, 0.15 + 1 * 0.4 + 0.15, 0.08, 32));
    w.idles.push(t => { if (!g.visible) return; flag.rotation.y = 0.18 * Math.sin(t * 2.2); mark.scale.setScalar(0.24 * (1 + 0.06 * Math.sin(t * 3))); });
    A(52, tAt(-34, 0, 58), 90, "day", { sig: K, hz: -4, port: { ox: -4.0, oy: -1 } }); }

  // ================= 53（14 生まれた変化）：町の上から、桜島まで見渡す。引っ越しの家（移住）、海辺のイベントのテント（さくらじまハウス）、ロケット（SATSUMAロケット研究会）
  { const mv = grp(tw, -2, 0, 30); house(mv, 0, 0, 1.3, "#ffffff", "#e0a030"); for (let i = 0; i < 5; i++) box(mv, 0.9, 0.7, 0.9, "#c89a5a", 3.2 + (i % 3) * 0.95, (i > 2 ? 0.7 : 0), 1.6 + (i % 2) * 0.2);
    const tr = grp(mv, -4.6, 0, 1.4); box(tr, 2.4, 1.6, 1.4, "#58b7e8", 0.4, 0.3, 0); box(tr, 1.0, 1.1, 1.4, "#3d5a80", -1.3, 0.3, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(tr, 0.3, 0.3, 0.2, "#222", sx * 0.9, 0.3, sz * 0.7, 10).rotation.x = PI / 2;
    const ev = grp(tw, 8, 0, -20); for (let i = 0; i < 3; i++) { const t = cone(ev, 3.4, 2.6, M(i === 1 ? "#ff5fa2" : "#f4ead6", { flat: true }), -5 + i * 5.5, 2.2, 0, 4); t.rotation.y = PI / 4; for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(ev, 0.06, 0.06, 2.2, "#cfd3d6", -5 + i * 5.5 + sx * 2.2, 0, sz * 2.2, 6); }
    for (let i = 0; i < 9; i++) pawn(ev, -6 + i * 1.6, 3.4 + (i % 2), COLS[i % 6], 1.0);
    const rk = grp(tw, -20, 0, -19); box(rk, 3, 0.4, 3, "#8a8f96", 0, 0, 0); cyl(rk, 0.6, 0.6, 6, "#f5f7f6", 0, 0.4, 0, 16); cone(rk, 0.6, 1.8, "#e8452c", 0, 6.4, 0, 16); for (let i = 0; i < 3; i++) { const f = box(rk, 0.08, 1.2, 0.9, "#e8452c", 0, 0.4, 0); f.rotation.y = i * TAU / 3; f.position.x = 0.62 * Math.cos(i * TAU / 3); f.position.z = -0.62 * Math.sin(i * TAU / 3); }
    cyl(rk, 0.08, 0.08, 7.5, "#6a6c73", 1.6, 0.4, 0, 6);
    w.idles.push(t => { if (!g.visible) return; smoke.forEach((m, i) => { const k = ((t / 12 + i / smoke.length) % 1); m.position.set(14 * k, 24 + 9 * k, -3 * k); m.scale.setScalar(2.6 + 5 * k); m.material.opacity = 0.85 * (1 - k * k); }); });
    A(53, tAt(-16.71, 12.28, 70), 90, "day", { sig: K, hz: -4, port: { ox: -4.0, oy: -1 } }); }

  // ================= 54（15 XREAL AURAで登壇）：海の手前の野外の舞台。正面に大きな XREAL AURA（レンズの中に 16 の世界がある）
  let lens = null;
  { const c = grp(tw, 14.2, 0, 24); box(c, 9, 0.8, 5, "#3a2f5a", 0, 0, 0); box(c, 9.4, 3.6, 0.3, "#e8eef5", 0, 0.8, -2.6); box(c, 9.4, 0.3, 0.32, "#3a2f5a", 0, 4.4, -2.6);
    [[-3.2, "#7fe3c4"], [-1.1, "#58b7e8"], [1.0, "#ffd23f"], [3.1, "#ff5fa2"]].forEach((q, i) => nc(box(c, 1.6, 1.0, 0.08, M(q[1], { e: 0.5, op: 0.85 }), q[0], 2.2 + (i % 2) * 0.5, -2.4)));
    box(c, 0.7, 1.15, 0.5, "#8a6a48", 2.8, 0.8, 0.6); pawn(c, 2.8, -0.2, COLS[2], 1.0).position.y = 0.8;
    for (const sx of [-1, 1]) { cyl(c, 0.06, 0.08, 3.2, "#2a2a30", sx * 4.4, 0.8, 2.2, 8); nc(sph(c, 0.22, M("#fff2c0", { e: 1.2 }), sx * 4.4, 4.1, 2.2)); }
    const st = grp(c, -0.3, 0.8, 1.2); cyl(st, 0.08, 0.1, 1.5, "#6a6c73", 0, 0, 0, 8);
    const gw = aura(st, 2.4, 0, 1.92, 0, 0, false);   // 横幅 2.4m の AURA。レンズは手前（+z）を向く
    for (let i = 0; i < 6; i++) pawn(tw, 15.5 + i * 1.4, 28.6 + (i % 2) * 0.7, COLS[(i + 2) % 6], 0.9);
    gw.updateWorldMatrix(true, true); tw.updateWorldMatrix(true, false); lens = tw.worldToLocal(gw.children[0].getWorldPosition(new V3()));   // 左のレンズの真ん中（町の座標）
    A(54, tAt(8, 0, 30), 90, "day", { sig: K, hz: -4, port: { ox: -4.0, oy: -1 } }); }

  // ================= 55（16 締め）：レンズの中の夕方の世界。体験する会から、作ったものを見せ合える場へ（台の上に作品、まわりに人）。奥に桜島の影
  const MK = 0.0004, lw0 = new V3(lens.x - MK * 4.71, lens.y - MK * 1.72, lens.z - 0.04 - MK * 6), lw = grp(tw, lw0.x, lw0.y, lw0.z); lw.scale.setScalar(MK);
  const lAt = (x, y, z) => tAt(lw0.x + MK * x, lw0.y + MK * y, lw0.z + MK * z);
  { skyBox(lw, 150, 70, 150, "#ffb27a", "#2b2f78", -5, -6, -44);   // 夕方の空（外の町が見えないように包む。レンズの奥に収まる大きさ）
    disc(lw, 60, "#5d6a58", 0, 0, -35); disc(lw, 9, "#c9b48a", 4.2, 0.02, -6);
    cone(lw, 34, 26, M("#4a3f6a", { flat: true }), -14, -1, -95 + 26, 16).castShadow = false; cone(lw, 18, 18, M("#554a76", { flat: true }), -36, -1, -64, 14).castShadow = false;
    const works = [[0.8, -4.6, "#7fe3c4", 0], [7.4, -4.4, "#ff5fa2", 1], [0.2, -8.2, "#ffd23f", 2], [8.2, -8.0, "#58b7e8", 3], [7.0, -10.6, "#b98fe6", 4]];   // 真ん中（テントへの通り道）はあける
    const spin = works.map(q => { cyl(lw, 0.42, 0.46, 0.9, "#f3efe4", q[0], 0, q[1], 20); const o = keepY(grp(lw, q[0], 1.35, q[1]));
      if (q[3] === 0) ico(o, 0.32, M(q[2], { flat: true, e: 0.4 })); else if (q[3] === 1) tor(o, 0.26, 0.09, M(q[2], { e: 0.4 })); else if (q[3] === 2) box(o, 0.42, 0.42, 0.42, M(q[2], { e: 0.3 }), 0, -0.21, 0); else if (q[3] === 3) { const gx = grp(o); gx.scale.setScalar(0.5); aura(gx, 1, 0, 0, 0); } else cone(o, 0.3, 0.6, M(q[2], { flat: true, e: 0.4 }), 0, -0.3, 0, 6);
      return o; });
    [[-0.6, -3.2], [1.8, -6.0], [-0.8, -6.8], [6.4, -3.0], [9.0, -5.6], [6.6, -7.2], [1.0, -10.2], [-1.2, -9.4], [9.2, -10.2]].forEach((q, i) => pawn(lw, q[0], q[1], COLS[i % 6], 0.95));
    for (let i = 0; i < 7; i++) { const x = -3 - i * 1.6; cyl(lw, 0.03, 0.03, 2.6, "#2a2a30", x, 0, -9.5, 6); lantern(lw, x, 2.75, -9.5, i % 2 ? "#ffb347" : "#ff8a5c", 0.2); }
    for (let i = 0; i < 6; i++) tree(lw, -6 - i * 2.2, -9 - (i % 2) * 3, 1.6, "#3a5a48");
    w.idles.push(t => { if (!g.visible) return; spin.forEach((o, i) => { o.rotation.y = t * 0.5 + i; o.position.y = o.userData.y0 + 0.06 * Math.sin(t * 1.6 + i); }); });
    A(55, lAt(0, 0, 0), 90, "dusk", { sig: K * MK, hz: -4, port: { ox: -4.0, oy: -1 } }); }

  // ================= 56（17 おわり）：同じ世界の右奥の大きなテントの中。のれんをくぐって入る。灯りの下に、今日の会のようなあたたかい場所
  { const cx = 3.5, cz = -18, r = 6.5, N = 12, tc = grp(lw, cx, 0, cz), cloth = DS("#f4ead6");
    for (let i = 0; i < N; i++) { if (i === 0) continue; const a = i * TAU / N, x = r * Math.sin(a), z = r * Math.cos(a), p = plane(tc, 2 * r * Math.sin(PI / N) + 0.04, 2.8, cloth, x * Math.cos(PI / N), 0, z * Math.cos(PI / N), a + PI); p.castShadow = true; }   // 壁（正面の1枚が入口）
    const roof = cone(tc, r + 0.3, 3.2, DS("#e8dcc4"), 0, 2.8, 0, N); roof.rotation.y = PI / N;
    const dz = r * Math.cos(PI / N); for (let i = 0; i < 5; i++) nc(plane(tc, 0.62, 0.45, DS(i % 2 ? "#3d5a80" : "#2b4570"), -1.3 + i * 0.65, 2.35, dz + 0.02));   // のれん（くぐる高さより上）
    for (let i = 0; i < 14; i++) { const a = i * TAU / 14; lantern(tc, 5.4 * Math.sin(a), 2.45 + 0.12 * Math.sin(i * 1.7), 5.4 * Math.cos(a), i % 2 ? "#ffd27a" : "#ffb347", 0.12); }
    box(tc, 2.4, 0.08, 1.0, "#8a6a48", -2.2, 0.72, -3.4); for (const sx of [-1, 1]) box(tc, 0.06, 0.72, 0.9, "#5a4232", -2.2 + sx * 1.1, 0, -3.4);
    { const gx = grp(tc, -2.6, 0.8, -3.4); gx.scale.setScalar(0.2); aura(gx, 1, 0, 0.3, 0); } nc(sph(tc, 0.1, M("#7fe3c4", { e: 0.8 }), -1.6, 0.9, -3.4));
    [[2.6, -3.6], [3.4, -2.4], [1.6, -4.6], [-3.6, -1.4], [-0.6, -5.0]].forEach((q, i) => pawn(tc, q[0], q[1], COLS[(i + 3) % 6], 0.95));
    disc(tc, r - 0.1, "#b98f62", 0, 0.03, 0);
    A(56, lAt(cx - 4.71, 0, cz + 2.5 - 6), 90, "fest", { sig: K * MK, hz: -4, port: { ox: -4.0, oy: -1 } }); }

  // ================= つなぎ
  // 直線でカメラ（目）を動かす。縮尺が変わるときは、縮尺に比例した速さ（入っていくほどゆっくり）。向きはそのまま
  const line = (S, e, W, tr) => {
    const SA = tr.SA, SB = tr.SB, CA = camAt(SA), CB = camAt(SB), sig = Math.exp(lerp(Math.log(SA.sig), Math.log(SB.sig), e)), f = Math.abs(SB.sig - SA.sig) < 1e-12 ? e : (sig - SA.sig) / (SB.sig - SA.sig);
    S.sig = sig; S.yaw = SA.yaw; S.o.copy(SA.o).lerp(SB.o, e); const C = CA.lerp(CB, f);
    S.p.copy(C).sub(new V3(-S.o.x, 1.72 - S.o.y, 6 - S.o.z).multiplyScalar(sig).applyAxisAngle(new V3(0, 1, 0), S.yaw)); };
  FX["41>51"] = { uiWorld: 1, hop: 0, dur: 3200, cam: line };   // 11→12：テーブルの上の町へ、まっすぐ寄って入る（小さくなって町に降り立つ）
  FX["51>52"] = { uiWorld: 1, hop: 0, dur: 2200, cam: line };   // 12→13：となりの広場へ、そのまま右へ
  FX["52>53"] = { uiWorld: 1, hop: 0, dur: 2600, cam: line };   // 13→14：上へ引いて、町と桜島を見渡す
  FX["53>54"] = { uiWorld: 1, hop: 0, dur: 2800, cam: line };   // 14→15：見渡した町の、海の手前の舞台へまっすぐ降りる
  FX["54>55"] = { uiWorld: 1, hop: 0, dur: 3000, cam: line };   // 15→16：舞台の AURA のレンズの中へ（別の時空）
  FX["55>56"] = { uiWorld: 1, hop: 0, dur: 2400, cam: line };   // 16→17：右奥のテントの、のれんをくぐる
  return { K, O, tAt, lAt };
}

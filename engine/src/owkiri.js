// 12/19 Claude Meetup（ns cm1219x）の自己紹介：霧島（白鳥山から見た白紫池と韓国岳）。
// 本人「画面からきれいに見えればいいではなく、ちゃんと3dで作れよ」「自己紹介のページだけ、スクリーンからの見た目も変わらないように気をつけつつ、ちゃんと3dに作り直して」
// 投影（表紙0・自己紹介1・X投稿26）と、Aura の実寸の空間（aurastage.js の initPlaces）の両方がこの関数で作る。w は place・idles を持つもの、A(id, pos, yaw, mood, o)
import * as THREE from "three";
import { V3, PI, TAU, RAD, rng, KIT, M, box, cyl, cone, sph, ico, disc, grp, hill, tree, cloud } from "./owkit.js";

const bob = (o, t, amp = 0.08, T = 5, ph = 0) => { o.position.y = o.userData.y0 + amp * Math.sin(TAU * t / T + ph); };
const keepY = o => { o.userData.y0 = o.position.y; return o; };

// ── 中まで正しい3Dにするための部品（12/19 本人「画面からきれいに見えればいいではなく、ちゃんと3dで作れよ」）──
// owkit の hill は、円すいの継ぎ目（1周の始めと終わり）と底のふたの縁が別々にずれて、すき間が空く。同じ点にそろえて閉じた立体にし、すそを地面に少し埋める（浮かせない）
function hillC(g, r, h, col, x, y, z, seed) {
  const m = hill(g, r, h, col, x, y, z, seed), p = m.geometry.attributes.position, RS = 9, HS = 3, row = RS + 1;
  for (let j = 0; j <= HS; j++) p.setXYZ(j * row + RS, p.getX(j * row), p.getY(j * row), p.getZ(j * row));
  const cap = (HS + 1) * row + RS; for (let i = 0; i <= RS; i++) p.setXYZ(cap + i, p.getX(HS * row + i), p.getY(HS * row + i), p.getZ(HS * row + i));
  p.needsUpdate = true; m.position.y -= 0.05 * h; return m;
}
// 山（閉じた立体）。すそから頂上へ色を変えられる。pw > 1 でとがった裾の広い山、< 1 で丸い山。sx・ry で尾根の向きに伸ばす
let mtMat = null;
function mount(g, x, z, r, h, col, seed, o = {}) {
  const RS = o.seg || 11, HS = 4, ge = new THREE.ConeGeometry(1, 1, RS, HS), p = ge.attributes.position, rr = rng(seed), jit = new Map(), pw = o.pw || 1.25;
  const c0 = new THREE.Color(col), c1 = new THREE.Color(o.top || col), cs = new Float32Array(p.count * 3), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i), rad = Math.hypot(X, Z), v = 0.5 - Y;   // v: 0＝頂上、1＝すそ
    if (rad > 1e-6) {   // 同じ場所の点（継ぎ目・底のふたの縁）は同じだけずらす
      const key = (Math.round(Math.atan2(Z, X) / TAU * RS + RS) % RS) + "," + Math.round(v * HS); let q = jit.get(key); if (!q) jit.set(key, q = [rr(), rr()]);
      const k = Math.pow(v, pw) / v * (1 + (q[0] - 0.5) * 0.3); p.setX(i, X * k); p.setZ(i, Z * k); if (v < 0.99) p.setY(i, Y + (q[1] - 0.5) * 0.07);
    }
    c.copy(c0).lerp(c1, Math.pow(1 - Math.min(1, v), 1.6)); cs[i * 3] = c.r; cs[i * 3 + 1] = c.g; cs[i * 3 + 2] = c.b;
  }
  ge.setAttribute("color", new THREE.BufferAttribute(cs, 3));
  mtMat = mtMat || new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.85, metalness: 0, toneMapped: false });
  const m = new THREE.Mesh(ge, mtMat); m.position.set(x, h / 2 - 0.4, z); m.scale.set(r * (o.sx || 1), h, r); m.rotation.y = o.ry || 0; g.add(m); return m;
}
// 同じ形をたくさん置く（木・岩・ススキ・低木・雲）。1種類を1回で描くので軽い
const _o = new THREE.Object3D();
function many(g, geom, mat, list) {   // list: [x, y, z, sx, sy, sz, ry, rx, rz]
  if (!list.length) return null;
  const im = new THREE.InstancedMesh(geom, mat, list.length);
  list.forEach((q, i) => { _o.position.set(q[0], q[1], q[2]); _o.scale.set(q[3], q[4] ?? q[3], q[5] ?? q[3]); _o.rotation.set(q[7] || 0, q[6] || 0, q[8] || 0, "YXZ"); _o.updateMatrix(); im.setMatrixAt(i, _o.matrix); });
  im.instanceMatrix.needsUpdate = true; im.frustumCulled = false; im.castShadow = false; im.receiveShadow = false; g.add(im); return im;
}
// 投影のカメラに映る範囲（表紙→自己紹介→X投稿のあいだ）。新しく足す物はここに置かない（スクリーンの絵を変えない）
const CAMS = [[10.9, 12.5], [9.3, 10.9], [7.8, 9.2], [6.2, 7.6], [4.71, 6], [7, 4], [9.2, 2], [11.5, 0], [13.71, -2]];
const inFrame = (x, z, m = 0) => CAMS.some(c => z < c[1] + 1 + m && Math.abs(x - c[0]) < 0.68 * (c[1] - z) + 1.6 + m);
// X投稿（26）→ 東京の舞台（2）へカメラが地面の高さを飛ぶ道（西南西へ）。ここは谷として空けておく
const PA = [13.71, -2], PB = [-46, 26.7];
const dSeg = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - a[0] - t * dx, z - a[1] - t * dz); };
const ME = [-1.75, 1.6];   // Aura で登壇者が立つ所（A(1) の立ち位置が舞台の原点、姿の立ち位置は world.js の SPOT）
// 登山道（南西の谷から上がってきて、立ち位置の西を通り、池の西を回って韓国岳のほうへ）
const TRAIL = [[-47, 26.5], [-38, 22.4], [-28, 17.8], [-18, 13], [-10, 8.6], [-5.6, 3.4], [-5.4, -2.6], [-8.6, -9], [-13.6, -17], [-20, -26], [-24, -33]];
const dTrail = (x, z) => { let d = 1e9; for (let i = 1; i < TRAIL.length; i++) d = Math.min(d, dSeg(x, z, TRAIL[i - 1], TRAIL[i])); return d; };
// 高原のなだらかな起伏（地面に半分うまった平たい玉＝閉じた立体）[x, z, 半径, 高さ]
const MOUNDS = [[-17, -9, 8, 1.0], [-5, 25, 9, 1.1], [13, 27, 10, 1.3], [35, -7, 7, 0.9], [-22, 31, 8, 1.1], [-31, 1, 8, 1.0], [30, 20, 9, 1.2], [-2, 44, 11, 1.5], [44, 8, 9, 1.3], [-36, -22, 9, 1.4]];
const groundY = (x, z) => { let y = 0; for (const q of MOUNDS) { const H = q[3] / 0.4, R = q[2] / 0.8, d2 = ((x - q[0]) ** 2 + (z - q[1]) ** 2) / (R * R); if (d2 < 1) y = Math.max(y, H * Math.sqrt(1 - d2) - 0.6 * H); } return y; };
// まわりの山（新しく足すぶん）[x, z, すその半径, 高さ, すその色, 頂上の色, 形, 尾根の伸び, 尾根の向き]
const MOUNTS = [
  [-50, -33, 18, 16, "#5f8f62", "#7a9a78", 1.2, 1.25, 0.5],     // 北西：えびの高原の外輪
  [-54, -8, 16, 14, "#5a8a60", "#7f9d80", 1.15, 1.2, 1.4],      // 西
  [-67, 11, 12, 10, "#648f6a", "#84a184", 1.1, 1.1, 0.3],       // 西（谷の北の肩）
  [-86, 45, 28, 24, "#62808a", "#8298a4", 1.35, 1.2, 0.9],      // 西南西：谷の奥の遠い山
  [-70, 72, 20, 16, "#68848c", "#869aa4", 1.2, 1, 0],
  [-31, 59, 15, 12, "#5f8f62", "#7c9c7c", 1.1, 1.3, 0.2],       // 南西（谷の南の肩）
  [-7, 76, 18, 15, "#648a74", "#829c90", 1.2, 1.3, -0.2],       // 南
  [14, 59, 13, 12, "#6a8478", "#8c8478", 0.9, 1.1, 0],          // 南：御鉢（丸い火口の肩）
  [30, 63, 24, 24, "#66808a", "#96807a", 1.6, 1, 0],            // 南：高千穂峰（とがった頂上、赤茶の山頂）
  [45, 68, 14, 11, "#6a8690", "#8a9aa2", 1.1, 1, 0],            // 高千穂峰の東の肩（二ツ石）
  [63, 40, 20, 16, "#648a74", "#829c90", 1.2, 1.2, 1.0],        // 南東
  [69, 13, 20, 17, "#5f8a66", "#7f9d84", 1.25, 1.3, 1.5],       // 東
  [60, -13, 17, 13, "#5f8f62", "#7a9a78", 1.1, 1.2, 1.2],       // 東北東
];
const onMount = (x, z, k = 0.92) => MOUNTS.some(q => Math.hypot(x - q[0], z - q[1]) < q[2] * k * Math.max(1, q[7])) || Math.hypot(x - 1.5, z + 33) < 17 || (z < -27 && x > -46 && x < 62);

/** Aura の実寸の霧島の明かり（外の昼の光。投影の太陽と同じ向き）。aurastage.js の initPlaces から呼ぶ */
export function kiriLights(root) {
  root.add(new THREE.HemisphereLight("#eef5ff", "#7d9a66", 1.7)); root.add(new THREE.AmbientLight("#ffffff", 0.45));   // 日かげの側（南の山の北向きの面）も黒くつぶさない
  const d = new THREE.DirectionalLight("#fff0d0", 1.8); d.position.set(-5, 9, 11); d.target.position.set(0, 0, 0); root.add(d); root.add(d.target);
  const f = new THREE.DirectionalLight("#dbe8ff", 0.75); f.position.set(4, 6, -10); root.add(f); root.add(f.target);   // 北の空からの照り返し
}
export function buildKiri(w, A) {
  {
    const g = w.place(36, 0, -52, 0, { only: [0, 1, 26] }), r = rng(11), low = KIT.low;
    // 白鳥山から見た霧島：手前に池（白紫池）、その奥に韓国岳（頂上が火口でくぼんだ大きな山）
    { const rim = disc(g, 1, "#86b56c", -0.5, 0.03, -12); rim.scale.set(6.1, 1, 4.2); const pond = disc(g, 1, M("#3f9ec4", { rough: 0.2, e: 0.15 }), -0.5, 0.05, -12); pond.scale.set(5.3, 1, 3.5);
      const kara = grp(g, 1.5, 0, -33); cyl(kara, 9, 16, 5, M("#5f8a5c", { flat: true }), 0, 0, 0, 9); cyl(kara, 5, 9, 5.5, M("#7f8f9c", { flat: true }), 0, 5, 0, 9); 
      // 頂上：火口はふたの絵ではなく、本物のくぼみ（外の壁・縁の上の面・内側のすり鉢）
      { const wall = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 5, 0.7, 9, 1, true), M("#9a8468", { flat: true })); wall.position.y = 10.85; kara.add(wall);
        const V2 = (a, b) => new THREE.Vector2(a, b), ry = TAU / 4;   // 9角の向きを円柱と合わせる
        const rimT = new THREE.Mesh(new THREE.LatheGeometry([V2(4.2, 11.2), V2(3.4, 11.2)], 9), M("#9a8468", { flat: true })); rimT.rotation.y = ry; kara.add(rimT);
        const bowl = new THREE.Mesh(new THREE.LatheGeometry([V2(3.4, 11.2), V2(2.2, 10.2), V2(0.001, 9.9)], 9), M("#4a3f3a", { flat: true })); bowl.rotation.y = ry; kara.add(bowl); }

      hillC(g, 13, 9, "#5f8f62", -19, 0, -43, 3); hillC(g, 12, 8, "#77a070", 16, 0, -41, 4); }
    const orbs = [...Array(5)].map((_, i) => keepY(ico(g, 0.14 + (i % 3) * 0.05, M(["#7fe3c4", "#ffc46b", "#ff7a59"][i % 3], { flat: true, e: 0.3 }), 2.2 + i * 1.5, 1.6 + (i % 2) * 1.3, -5 - i * 1.4, 0)));
    for (let i = 0; i < 14; i++) hillC(g, 9 + r() * 9, 6 + r() * 9, i % 3 ? "#5f8f62" : "#77a070", -42 + i * 7 + r() * 4, 0, -30 - r() * 26, 60 + i);
    hillC(g, 16, 16, "#6a7f8a", -6, 0, -62, 5); hillC(g, 14, 13, "#72889a", 14, 0, -66, 6);
    for (let i = 0; i < (low ? 10 : 26); i++) { const x = -9 + r() * 26, z = -7 - r() * 20; if (Math.hypot((x + 0.5) / 6.6, (z + 12) / 4.8) > 1) tree(g, x, z, 0.8 + r() * 0.7, i % 2 ? "#3f8f5a" : "#5aa35f"); }
    for (let i = 0; i < 5; i++) cloud(g, -16 + i * 9, 9 + (i % 2) * 3, -28 - i * 5, 2.2);
    box(g, 0.08, 1.1, 0.08, "#8a6a48", 3.4, 0, -3.2); box(g, 0.9, 0.3, 0.05, "#f1e6cf", 3.4, 0.85, -3.2);
    w.idles.push(t => { orbs.forEach((o, i) => { bob(o, t, 0.15, 4 + i, i); o.rotation.y = t * 0.4 + i; }); });
    // ── ここから：まわり360度の霧島（スクリーンに映る範囲 inFrame の外だけに足す）──
    {
      const rq = rng(77), R = (a, b) => a + rq() * (b - a), aura = !w.landM;
      // 地面：投影では世界の地面（九州の地図の陸）の上に立っている。Aura では世界を隠すので、ここで地面を敷く
      if (aura) { disc(g, 170, M("#7fb060"), 0, -0.012, 0, 64).receiveShadow = false; }
      // まわりの山並み
      MOUNTS.forEach((q, i) => mount(g, q[0], q[1], q[2], q[3], q[4], 300 + i, { top: q[5], pw: q[6], sx: q[7], ry: q[8], seg: q[2] > 20 ? 13 : 11 }));
      // 高原の起伏
      { const gm = new THREE.IcosahedronGeometry(1, 2), mt = [M("#79aa60", { flat: true }), M("#72a45e", { flat: true })];
        MOUNDS.forEach((q, i) => { const H = q[3] / 0.4, Rr = q[2] / 0.8, m = new THREE.Mesh(gm, mt[i % 2]); m.position.set(q[0], -0.6 * H, q[1]); m.scale.set(Rr, H, Rr); m.rotation.y = i * 1.3; g.add(m); }); }
      // 登山道：土の道（厚みのある板をつなぐ。継ぎ目は丸い板）と、道ばたの杭
      { const segs = [], dots = [], posts = [];
        for (let i = 1; i < TRAIL.length; i++) { const a = TRAIL[i - 1], b = TRAIL[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); segs.push([(a[0] + b[0]) / 2, 0.005, (a[1] + b[1]) / 2, 0.95, 0.05, L, Math.atan2(b[0] - a[0], b[1] - a[1])]); dots.push([b[0], 0.005, b[1], 0.475, 0.05, 0.475]);
          if (i % 2 && Math.hypot(b[0] - ME[0], b[1] - ME[1]) > 5) posts.push([b[0] + 0.75, 0.3, b[1] + 0.2, 0.09, 0.6, 0.09, i]); }
        many(g, new THREE.BoxGeometry(1, 1, 1), M("#b7a47c"), segs); many(g, new THREE.CylinderGeometry(1, 1, 1, 12), M("#b7a47c"), dots); many(g, new THREE.BoxGeometry(1, 1, 1), M("#8a6a48"), posts); }
      const free = (x, z, o) => !inFrame(x, z, o.fr ?? 1) && dSeg(x, z, PA, PB) > (o.path ?? 5) && Math.hypot(x - ME[0], z - ME[1]) > (o.me ?? 6) && Math.hypot(x - PB[0], z - PB[1]) > (o.end ?? 0) && dTrail(x, z) > (o.tr ?? 1.6) && !onMount(x, z) && Math.hypot((x + 0.5) / 6.9, (z + 12) / 5) > 1;
      const scatter = (n, r0, r1, o, f) => { let k = 0; for (let t = 0; t < n * 30 && k < n; t++) { const a = rq() * TAU, d = Math.sqrt(R(r0 * r0, r1 * r1)), x = 2 + d * Math.cos(a), z = 2 + d * Math.sin(a); if (free(x, z, o)) { f(x, groundY(x, z), z, k); k++; } } };
      // 木（全周）。幹・葉の玉2つを、それぞれまとめて描く
      { const tr = [], lf = [[], []];
        scatter(low ? 26 : 58, 8, 50, { me: 7, path: 6, end: 30, fr: 1.5, tr: 2.2 }, (x, y, z, i) => { const s = R(0.8, 1.6), L = lf[i % 2], a = rq() * TAU; tr.push([x, y + 0.45 * s - 0.05, z, 0.1 * s, 0.9 * s + 0.1, 0.1 * s]); L.push([x, y + 1.25 * s, z, 0.55 * s, 0.55 * s, 0.55 * s, a]); L.push([x + 0.2 * s * Math.cos(a), y + 1.75 * s, z + 0.2 * s * Math.sin(a), 0.38 * s, 0.38 * s, 0.38 * s, a]); });
        many(g, new THREE.CylinderGeometry(0.7, 1, 1, 8), M("#6b4a32"), tr); const gi = new THREE.IcosahedronGeometry(1, 1); many(g, gi, M("#3f8f5a", { flat: true }), lf[0]); many(g, gi, M("#5aa35f", { flat: true }), lf[1]); }
      // 岩（地面に少しうまった角ばった石）
      { const rk = [[], []]; scatter(low ? 16 : 40, 4.5, 46, { me: 4.2, path: 2.5, fr: 0.6, tr: 1.1 }, (x, y, z, i) => { const s = R(0.18, 0.75); rk[i % 2].push([x, y + s * 0.25, z, s * R(0.8, 1.3), s * R(0.6, 0.9), s * R(0.8, 1.3), rq() * TAU, R(-0.3, 0.3), R(-0.3, 0.3)]); });
        const gi = new THREE.IcosahedronGeometry(1, 0); many(g, gi, M("#8a8c84", { flat: true }), rk[0]); many(g, gi, M("#797d76", { flat: true }), rk[1]); }
      // ススキ（細い穂の束）と、ミヤマキリシマの低い株
      { const bl = [], pl = [], bs = [], sh = [[], [], []];
        scatter(low ? 18 : 46, 4.5, 40, { me: 4.4, path: 2.2, fr: 0.6, tr: 0.9 }, (x, y, z) => { bs.push([x, y + 0.14, z, 0.26, 0.34, 0.26, rq() * TAU]); for (let j = 0; j < 5; j++) { const h = R(0.8, 1.25), a = rq() * TAU, t = R(0.08, 0.3); const ax = Math.sin(t) * Math.sin(a), az = Math.sin(t) * Math.cos(a), ay = Math.cos(t); bl.push([x + 0.5 * h * ax, y + 0.5 * h * ay, z + 0.5 * h * az, 0.045, h, 0.045, a, t]); pl.push([x + 0.97 * h * ax, y + 0.97 * h * ay, z + 0.97 * h * az, 0.07, 0.3, 0.07, a, t + 0.25]); } });
        many(g, new THREE.IcosahedronGeometry(1, 0), M("#e9dfbd", { flat: true }), pl);
        many(g, new THREE.ConeGeometry(1, 1, 5), M("#cfc294", { flat: true }), bl); many(g, new THREE.ConeGeometry(1, 1, 6), M("#6f9a58", { flat: true }), bs);
        scatter(low ? 14 : 34, 5, 42, { me: 4.6, path: 2.5, fr: 0.6, tr: 1.2 }, (x, y, z, i) => { const s = R(0.45, 0.85); sh[i % 5 === 0 ? 2 : i % 2].push([x, y + s * 0.22, z, s, s * 0.62, s, rq() * TAU]); });
        const gi = new THREE.IcosahedronGeometry(1, 1); many(g, gi, M("#4f8a58", { flat: true }), sh[0]); many(g, gi, M("#5f9860", { flat: true }), sh[1]); many(g, gi, M("#b98a9c", { flat: true }), sh[2]); }
      // 雲（横と後ろの空）
      { const cl = []; [[-58, 17, -6, 3.2], [-40, 21, 44, 3.6], [8, 24, 66, 4], [58, 19, 30, 3.4], [62, 16, -22, 3], [-64, 23, 62, 3.6]].forEach(c => [[0, 0, 0, 1], [0.9, 0.1, 0.1, 0.75], [-0.85, -0.05, 0.05, 0.7], [0.35, 0.4, -0.1, 0.65], [-0.3, 0.3, 0.2, 0.55]].forEach(q => cl.push([c[0] + q[0] * c[3], c[1] + q[1] * c[3], c[2] + q[2] * c[3], q[3] * c[3], q[3] * c[3] * 0.72, q[3] * c[3]])));
        many(g, new THREE.IcosahedronGeometry(1, 2), M("#ffffff", { rough: 1 }), cl); }
    }
    A(1, new V3(36, 0, -52), 0, "hill", { fog: 0.011 });
    A(0, new V3(36, 0, -52), 0, "hill", { sig: 2.3, pitch: 14, fog: 0.011 });
    // 12/2 台本で追加「X投稿お願いします」（26）：同じ丘を少し先へ歩いたところ。赤いポストと、飛んでいく紙ひこうき（投稿）
    { const px = grp(g, 12.6, 0, -13.4); cyl(px, 0.34, 0.34, 1.05, "#e8452c", 0, 0, 0, 20); cyl(px, 0.4, 0.4, 0.14, "#c8362c", 0, 1.05, 0, 20); box(px, 0.36, 0.06, 0.04, "#2a1a1a", 0, 0.78, 0.33); cyl(px, 0.4, 0.42, 0.1, "#8a6a48", 0, 0, 0, 20);
      const pl = [...Array(5)].map((_, i) => { const c = keepY(cone(g, 0.11, 0.42, M(["#f5f7f6", "#7fe3c4", "#ffc46b"][i % 3], { flat: true, e: 0.25 }), 11.4 + i * 1.5, 2.6 + (i % 3) * 0.8, -15 - (i % 2) * 2.2, 4)); c.rotation.z = -1.25; return c; });
      w.idles.push(t => pl.forEach((c, i) => bob(c, t, 0.22, 5 + (i % 3), i * 1.3))); }
    A(26, new V3(45, 0, -60), 0, "hill", { fog: 0.011 });
  }
}

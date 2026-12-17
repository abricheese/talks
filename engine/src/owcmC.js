// 12/19 Claude Meetup（ns cm1219）の区画 C。場所 69, 70。owcm.js から呼ばれる。O は区画の原点（世界の座標）
// 区画は 180度回して置く（中の座標で -z を見る作り。世界では +z を見る）。B の作業場（68）の奥の壁のすぐ向こうに、同じ床の高さでつづく同じ建物の一角。
//   69（10 Claude Duetでのスライドの作り方）：平らなスライドが3枚立つ、明るく簡素な部屋。
//       なぜ：3Dじゃなくても使える作り方の話なので、3Dの飾りをやめて「普通の平らなスライド」を置く。3枚は話の3つ（中身のチャンネル・見た目のチャンネル・指摘）。
//       入口は手前の壁の開口（68 の作業場の奥の壁の開口と同じ所）。68 では部材の可動棚が開口をふさいでいて、棚が左右に退くと見える（B が作る）。
//   70（11 おわり）：部屋の窓の外。広場の向こうに会場の入口と、文字のない看板が立つ。夕方の手前の落ち着いた外光。
//       なぜ：話が終わって部屋（作り方の話）から外へ出ると、今日の会場の前。窓は奥の壁に同じ形で並ぶ5つの1つで、すりガラス（外は見えない）。
//   69→70：窓から外へ出る（この発表で1回だけ）。すりガラスの両開きの窓が外へ開き、カメラは高さを変えずに開口の真ん中をまっすぐ抜ける。
//       画面の縦横比で目の位置が横にずれるので、開口の真ん中を必ず通るように、目の道は「出発→開口の真ん中→到着」を通る2次の曲線（16:9 に近いほどほぼ直線）。
import * as THREE from "three";
import { V3, RAD, lerp, smooth, rng, M, box, cyl, sph, ico, grp, tree } from "./owkit.js";
import { MOODS } from "./owbuild.js";

// 部屋の中：白い壁と木の床に、天井の灯り。霧はほぼなし（owbuild と互いに読み合うので、足すのは buildCmC の中で）
const MOOD_ROOM = { top: "#dbe7ee", hor: "#f4efe6", land: "#c9b48a", sea: "#2f86c8", sun: 1.5, sunCol: "#fff3e0", hemi: 1.9, star: 0, home: 0, fog: 0.004 };
// 外：夕方の手前の、やわらかい外光
const MOOD_GATE = { top: "#6f9ad6", hor: "#fde3c4", land: "#9a8f7a", sea: "#2f6fa8", sun: 2.3, sunCol: "#ffe2bc", hemi: 1.3, star: 0, home: 0, fog: 0.006 };

const clamp = x => Math.max(0, Math.min(1, x));
const nc = o => { o.castShadow = false; return o; };
/** 内側に色の段がついた箱（中から見る空）。BackSide。下端 y、底から上へ bot→top */
function skyBox(g, sx, sy, sz, bot, top, x, y, z) {
  const geo = new THREE.BoxGeometry(sx, sy, sz, 1, 10, 1), c = new THREE.Color(), a = new THREE.Color(bot), b = new THREE.Color(top), col = [];
  const pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { const t = Math.max(0, pos.getY(i) / sy + 0.5); c.copy(a).lerp(b, Math.pow(t, 0.6)); col.push(c.r, c.g, c.b); }
  geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  { const gz = geo.groups[4], idx = Array.from(geo.index.array); idx.splice(gz.start, gz.count); geo.setIndex(idx); geo.clearGroups(); }   // 作業場側（区画の +z）の面は張らない：戸口から振り返っても空の面がふさがない
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, toneMapped: false }));
  m.position.set(x, y + sy / 2, z); m.castShadow = false; m.receiveShadow = false; g.add(m); return m;
}

export function buildCmC(w, A, { O, camAt }) {
  MOODS.cmRoom = MOOD_ROOM; MOODS.cmGate = MOOD_GATE;
  const ids = [69, 70];
  const g = w.place(O.x, O.y, O.z, 180, { r: 200, only: ids });
  const W = (x, y, z) => new V3(O.x - x, O.y + y, O.z - z);   // 区画の座標→世界（180度回してある）
  const Yax = new V3(0, 1, 0);
  // 立ち位置は目の位置（区画の座標、-z を見る）で決める。ux:0 で、どの画面の形でも目が同じ所（68→69→70 が一直線になる）
  const at = (id, ex, ey, ez, mood) => A(id, W(ex, ey - 1.72, ez - 6), 180, mood, { ux: 0, hz: -4, port: { ox: 0, oy: 0 } });
  const EX = 4.0, DW = 2.1, DH = 3.4;   // 目の道の x（出口の窓の真ん中）。手前の壁の開口の半分の幅と高さ（B の作業場の奥の壁の開口と同じ）

  // ================= 69 部屋（内側の面：x -4.5〜13、z -7〜12、天井 4.2）。目は (4, 1.72, 6)。カメラは +z 側から -z を向く。手前の壁（z 12）の開口から入ってくる
  const RX0 = -4.5, RX1 = 13.0, RZ0 = -7.0, RZ1 = 12.0, H = 4.2, T = 0.25, CX = (RX0 + RX1) / 2, CZ = (RZ0 + RZ1) / 2, DX = RX1 - RX0, DZ = RZ1 - RZ0;
  const wall = M("#f6f3ee", { rough: 0.95, e: 0.22 }), wood = M("#d9bc94", { rough: 0.7 }), ceil = M("#f1efea", { basic: true });
  box(g, DX + 2 * T - 0.04, 0.3, DZ + 2 * T - 0.04, wood, CX, -0.3, CZ).castShadow = false;                                   // 床（上面 y=0）
  nc(box(g, DX + 2 * T - 0.04, 0.3, DZ + 2 * T - 0.04, ceil, CX, H, CZ));                                                      // 天井（下面 y=H）
  nc(box(g, T, H + 0.1, DZ + 2 * T, wall, RX0 - T / 2, -0.05, CZ)); nc(box(g, T, H + 0.1, DZ + 2 * T, wall, RX1 + T / 2, -0.05, CZ));   // 左右の壁
  // 手前の壁（カメラのうしろ。68 の作業場とのあいだ）。目の道の所に開口（幅 2*DW、高さ DH）
  nc(box(g, EX - DW - RX0, H + 0.1, T, wall, (RX0 + EX - DW) / 2, -0.05, RZ1 + T / 2)); nc(box(g, RX1 - EX - DW, H + 0.1, T, wall, (EX + DW + RX1) / 2, -0.05, RZ1 + T / 2));
  nc(box(g, 2 * DW, H + 0.05 - DH, T, wall, EX, DH, RZ1 + T / 2));
  { const FR2 = M("#e6e2da", { rough: 0.6 }), c = 0.1, cz = RZ1 - 0.02;   // 開口の部屋側の枠
    nc(box(g, c, DH - 0.01, 0.04, FR2, EX - DW - c / 2 + 0.01, 0, cz)); nc(box(g, c, DH - 0.01, 0.04, FR2, EX + DW + c / 2 - 0.01, 0, cz)); nc(box(g, 2 * DW + 2 * c, c, 0.04, FR2, EX, DH - 0.01, cz)); }   // 壁の開口の面から 1cm 内へ（面を重ねない）
  // 奥の壁：同じ形の縦長の窓が5つ。どれもすりガラス。3つ目（x=4.0）の窓が外への出口（ほかと同じ形・同じ大きさ）
  const WX = [-1.6, 1.2, 4.0, 6.8, 9.6], WW = 1.4, WS = 0.75, WT = 3.9, ZW = RZ0 - T / 2, EXIT = 2;
  nc(box(g, DX, WS + 0.05, T, wall, CX, -0.05, ZW)); nc(box(g, DX, H + 0.05 - WT, T, wall, CX, WT, ZW));
  { const ed = [RX0, ...WX.flatMap(x => [x - WW / 2, x + WW / 2]), RX1]; for (let i = 0; i < ed.length; i += 2) nc(box(g, ed[i + 1] - ed[i], WT - WS, T, wall, (ed[i] + ed[i + 1]) / 2, WS, ZW)); }
  const FR = M("#e6e2da", { rough: 0.6 }), GL = M("#f6f8f7", { e: 0.95, rough: 0.3 }), f = 0.06, SH = WT - WS - 2 * f, SW = (WW - 2 * f) / 2;
  const sashes = [];
  WX.forEach((x, i) => {
    // 窓の枠（壁の開口の内側。壁より少しだけ厚い）
    nc(box(g, WW, f, T + 0.04, FR, x, WS, ZW)); nc(box(g, WW, f, T + 0.04, FR, x, WT - f, ZW));
    nc(box(g, f, WT - WS - 2 * f, T + 0.04, FR, x - WW / 2 + f / 2, WS + f, ZW)); nc(box(g, f, WT - WS - 2 * f, T + 0.04, FR, x + WW / 2 - f / 2, WS + f, ZW));
    // 両開きの戸（外へ開く）。蝶番は外側の縦の枠。戸の框と、すりガラス
    for (const s of [-1, 1]) {
      const hg = grp(g, x + s * (WW / 2 - f), WS + f, ZW), d = -s, k = 0.045;
      nc(box(hg, SW, k, 0.05, FR, d * SW / 2, 0, 0)); nc(box(hg, SW, k, 0.05, FR, d * SW / 2, SH - k, 0));
      nc(box(hg, k, SH - 2 * k, 0.05, FR, d * k / 2, k, 0)); nc(box(hg, k, SH - 2 * k, 0.05, FR, d * (SW - k / 2), k, 0));
      nc(box(hg, SW - 2 * k, SH - 2 * k, 0.018, GL, d * SW / 2, k, 0));
      if (i === EXIT) sashes.push({ hg, s });
    }
  });
  // 天井の灯り（細長い光の帯）と幅木
  for (const x of [0.2, 4.4, 8.6]) nc(box(g, 0.18, 0.04, 12, M("#ffffff", { basic: true }), x, H - 0.06, 1.2));
  nc(box(g, DX, 0.08, 0.02, "#d9d2c6", CX, 0, RZ0 + 0.01)); nc(box(g, 0.02, 0.08, DZ - 0.04, "#d9d2c6", RX0 + 0.01, 0, CZ + 0.02)); nc(box(g, 0.02, 0.08, DZ - 0.04, "#d9d2c6", RX1 - 0.01, 0, CZ + 0.02));
  // 平らなスライドが3枚（話の3つ）。白い板に、上の細い色の帯と、文字の代わりの淡い形だけ。斜めに奥へ並ぶ
  const slide = (x, z, ry, acc, kind) => {
    const t = grp(g, x, 0, z, ry), BW = 1.8, BH = BW * 9 / 16, B0 = 0.82;
    box(t, 0.9, 0.04, 0.45, "#2c2e33", 0, 0, 0); cyl(t, 0.025, 0.025, B0 + 0.1, "#2c2e33", 0, 0.04, -0.06, 10);
    box(t, BW + 0.04, BH + 0.04, 0.03, "#2c2e33", 0, B0 - 0.02, -0.035);   // うしろの薄い縁（板の裏面 z=-0.02 と重ならない）
    box(t, BW, BH, 0.02, "#fbfbf9", 0, B0, -0.01);                         // 板（前の面 z=0）
    const fl = (w2, h2, col, x2, y2) => nc(box(t, w2, h2, 0.006, col, x2, B0 + y2, 0.004));
    fl(BW, 0.08, acc, 0, BH - 0.08);
    if (kind === 0) [0.78, 0.62, 0.7].forEach((L, i) => fl(BW * L - 0.2, 0.045, "#d6d8db", -BW * (1 - L) / 2, BH - 0.3 - i * 0.17));           // 台本（行）
    if (kind === 1) { fl(BW * 0.46, BH * 0.52, "#cfe3ec", BW * 0.2, 0.14); fl(BW * 0.3, 0.045, "#d6d8db", -BW * 0.28, BH - 0.3); fl(BW * 0.24, 0.045, "#d6d8db", -BW * 0.31, BH - 0.45); }   // 見た目（絵の枠）
    if (kind === 2) { [[-0.55, 0], [-0.1, 0.04], [0.35, -0.02]].forEach(q => fl(0.34, 0.3, "#fbe7a6", q[0] + 0.1, 0.2 + q[1])); fl(BW * 0.4, 0.045, "#d6d8db", -BW * 0.24, BH - 0.3); }   // 指摘（メモ）
    return t;
  };
  slide(6.2, -2.8, -0.3, "#58b7e8", 0); slide(8.4, -4.1, -0.3, "#ff8a5c", 1); slide(10.6, -5.4, -0.3, "#9b7fd6", 2);   // 目の道（x 4.0）から 1m 以上はなす
  { const p = grp(g, 12.2, 0, 7.6); cyl(p, 0.22, 0.17, 0.42, "#e8e2d6", 0, 0, 0, 16); ico(p, 0.42, M("#6a9a5a", { flat: true }), 0, 0.85, 0, 1); }   // 右の手前の隅の鉢植え
  at(69, EX, 1.72, 6, "cmRoom");

  // ================= 70 外：窓を出た先の広場と、会場の入口・看板。p70 は、窓の z が目の道の真ん中になる所（69 の目 z=6、70 の目 z=2*ZW-6）
  const P70Z = 2 * ZW - 6 - 6;
  // 空と地面は、部屋の手前の壁（z 12.25）より手前（+z、B の建物の中）へ出さない
  skyBox(g, 130, 70, 97, "#fbe3c8", "#7aa6dc", 4, -3, -36.3);
  box(g, 120, 0.3, 92.2, "#cdc7bc", 4, -0.33, -33.9).castShadow = false;                                         // 地面（上面 y=-0.03。部屋の床より少し低い。建物は丘の斜面に建っていて、この側の地面は中2階の高さ）
  { const pv = M("#dcd6cb", { rough: 0.95 }); for (let i = 0; i < 6; i++) nc(box(g, 26, 0.02, 0.12, pv, 5, -0.03, -10 - i * 5)); }   // 広場の石の目地
  nc(box(g, DX + 2 * T, 0.6, DZ + 2 * T, "#e6e0d4", CX, H + 0.3, CZ));                                             // 部屋のある建物の屋根（ふだんは見えない）
  // 会場の建物（奥）。入口のガラス戸と庇、入口の上の帯は文字のない看板
  const VZ = -48, V = grp(g, 0, 0, VZ), DOOR = 10.5;
  box(V, 40, 7, 12, "#ece7df", 5, 0, -6);                                                                    // 本体（前の面 z=VZ）
  nc(box(V, 40.4, 0.4, 12.4, "#c9c1b5", 5, 7, -6));                                                           // 屋上の縁
  for (let i = 0; i < 9; i++) nc(box(V, 2.6, 1.3, 0.08, M("#9fb9cf", { rough: 0.2, e: 0.12 }), -12 + i * 4.3, 5.0, 0.04));   // 2階の窓
  nc(box(V, 6.2, 3.0, 0.1, "#3a2a20", DOOR, 0, 0.05));                                                        // 入口の枠
  nc(box(V, 5.8, 2.7, 0.06, M("#ffd9a0", { e: 0.55 }), DOOR, 0.05, 0.13));                                    // 中の灯りが透けるガラス戸
  for (const dx of [-1.45, 0, 1.45]) nc(box(V, 0.06, 2.7, 0.04, "#3a2a20", DOOR + dx, 0.05, 0.18));
  box(V, 7.6, 0.25, 2.4, "#4a4f57", DOOR, 3.2, 1.2);                                                          // 庇
  for (const sx of [-1, 1]) cyl(V, 0.06, 0.06, 3.2, "#4a4f57", DOOR + sx * 3.6, 0, 2.2, 10);
  nc(box(V, 9.5, 1.0, 0.12, "#d97757", DOOR, 3.65, 0.06));                                                     // 入口の上の看板（文字なし）
  nc(box(g, 6.0, 0.03, 3.0, "#7b6f62", DOOR, -0.03, VZ + 1.6));                                               // 入口の前のマット
  // 立て看板（入口の右手前。文字なしの板）
  { const s = grp(g, 10.2, 0, -31.0, -0.15); for (const sx of [-1, 1]) box(s, 0.06, 2.1, 0.06, "#3a3d44", sx * 0.62, 0, 0);
    box(s, 1.36, 1.0, 0.05, "#3a3d44", 0, 1.08, -0.01); nc(box(s, 1.26, 0.9, 0.02, "#fbf6ec", 0, 1.13, 0.025)); nc(box(s, 1.26, 0.16, 0.012, "#d97757", 0, 1.87, 0.041)); }
  // 広場のまわり：植え込み、木、街灯（左下の登壇者の場所と、目の道はあける）
  for (const [x, z] of [[-8, -30], [-10, -36], [-6, -40], [20, -32], [22, -38], [-12, -24]]) tree(g, x, z, 2.2, "#5f8a4e");
  for (const [x, z] of [[-5, -34], [17, -34]]) { box(g, 4.0, 0.5, 1.2, "#9a9184", x, 0, z); nc(box(g, 3.8, 0.12, 1.0, M("#6f8f55", { flat: true }), x, 0.5, z)); }
  for (const [x, z] of [[-2.5, -28], [18.5, -28]]) { cyl(g, 0.06, 0.08, 3.6, "#3a3d44", x, 0, z, 8); nc(sph(g, 0.2, M("#ffe2b0", { e: 1.3 }), x, 3.75, z)); }
  { const r = rng(70); for (let i = 0; i < 16; i++) { const h = 6 + r() * 10; nc(box(g, 5.5, h, 5, M("#cbd0dc", { basic: true }), -45 + i * 6.5, 0, -64 - r() * 4)); } }   // 遠くの町の影
  at(70, EX, 1.72, P70Z + 6, "cmGate");

  // ================= 69→70：窓から外へ。戸は遷移の始めに外へ開き、戻るときは同じ動きの逆で閉じる
  const Y = Yax;
  let openV = -1;
  const setOpen = v => { if (openV === v) return; openV = v; const a = smooth(v) * 100 * RAD; for (const q of sashes) q.hg.rotation.y = q.s < 0 ? a : -a; };   // 左の戸は +a、右の戸は -a で外（-z）へ
  w.idles.push(() => { const tr = w.tr; if (tr && tr.F === 69 && tr.T === 70) setOpen(clamp(((w.u ?? 0) - 0.14) / 0.3)); else setOpen(w.id === 70 ? 1 : 0); });
  const WC = W(WX[EXIT], 0, ZW);
  // uiArr：70 の文字と QR は、カメラが窓を抜けるころ（u 0.5〜0.8）に濃くなる（窓が開き始めたころから窓の中に小さく浮いて見えないように）
  w.FX["69>70"] = { uiWorld: 1, hop: 0, flat: 1, dur: 3400, uiArr: [0.5, 0.3], cam: (S, e, w2, tr) => {
    const CA = camAt(tr.SA), CB = camAt(tr.SB), cy = O.y + Math.max(WS + 0.5, Math.min(WT - 0.45, (CA.y + CB.y) / 2 - O.y));
    const Wc = new V3(WC.x, cy, WC.z), P = Wc.clone().multiplyScalar(2).sub(CA.clone().add(CB).multiplyScalar(0.5));
    const C = CA.clone().multiplyScalar((1 - e) * (1 - e)).add(P.multiplyScalar(2 * e * (1 - e))).add(CB.clone().multiplyScalar(e * e));
    S.sig = 1; S.yaw = tr.SA.yaw; S.pitch = lerp(tr.SA.pitch, tr.SB.pitch, e); S.o.copy(tr.SA.o).lerp(tr.SB.o, e);
    S.p.copy(C).sub(new V3(-S.o.x, 1.72 - S.o.y, 6 - S.o.z).applyAxisAngle(Y, S.yaw));
  } };
  w.cmC = { WC, ZW, WS, WT, WW, f, P70Z, EX, DW, DH, W };   // 確認スクリプト用
}

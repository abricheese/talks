// 12/19 Claude Meetup（ns cm1219）の区画 B。場所 65, 66, 67, 68。owcm.js から呼ばれる。O は区画の原点（世界の座標）
// 区画の中を全部包む1つの大きなスタジオの建物。北半分が台本の世界のセット（白い紙の世界、天井なし）、南は低い天井のスタジオの床、その上の中2階に副調整室と作業場。
//   65 台本の世界（05 台本のDocを正にした）：前のページのモニター（チャット画面）から入った先。白いDocの紙の上に、行が大・中・小の看板で立ち並ぶ
//        なぜ：台本のDocにセリフと画面の文字を大・中・小で書いた話なので、Docの中そのものに入る
//   66 クロマキーのスタジオ（06 例えで伝えた）：その場で180度振り返ると、台本の世界はスタジオのセットで、こちらを撮るカメラ、緑の背景、天気予報の合成モニターがある
//        なぜ：話が台本（テキスト）から見た目（例え）に変わる所。例えの1つ「天気予報のクロマキー合成」の現場。振り返りはこの発表で1回だけ
//   67 副調整室（07 指摘はObsidianに残した）：天井のないセットの上を真上へクレーンアップ。中2階の副調整室に、メモがつながった壁と、スキルの本の棚
//        なぜ：撮れた絵を見てダメ出しをする部屋＝指摘を残す所。66 からは中2階の床に隠れて見えない
//   68 作業場（08 話の中身3割、3D空間7割！）：右へまっすぐ横移動。仕切りの機材ラックの陰から、隣の作業場へ。3Dの部材が山積み、話の机は隅に小さく
//        なぜ：3D空間を作る手間の多さを、部材の山と小さな机の対比で見せる。67 からは仕切りの壁とラックに隠れて見えない
//   68→69：作業場の奥の壁に貼った工程表のポスターに入る（行き先 69 は区画C）。止まっているあいだは工程表の絵のまま、入っていく途中から 69 を映す
// 決まり：Obsidian Skills/3d-presentation/SKILL.md。文字は置かない（看板・メモの札・本の背表紙・紙は線と帯だけ。実在の文面は描かない）。
import * as THREE from "three";
import { V3, PI, TAU, RAD, smooth, rng, M, box, cyl, cone, sph, plane, grp, tree, windowsTex } from "./owkit.js";
import { MOODS } from "./owbuild.js";

const nc = o => { o.castShadow = false; return o; };   // 影を落とさない（壁・天井・床の板）
/** 絵（canvas）。draw(ctx, w, h)。document がない所（node の確認）では null */
function canvasTex(w, h, draw) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); draw(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
const screenMat = (tex, col = "#ffffff") => new THREE.MeshBasicMaterial({ map: tex, color: tex ? "#ffffff" : col, toneMapped: false });
const paperMat = (tex, col = "#ffffff") => new THREE.MeshStandardMaterial({ map: tex, color: tex ? "#ffffff" : col, roughness: 0.9 });
/** 2点のあいだの細い棒（線）。a,b は同じ組の座標 */
function rod(g, a, b, r, mat) {
  const d = new V3().subVectors(b, a), L = d.length(), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 6), mat);
  m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new V3(0, 1, 0), d.normalize()); m.castShadow = false; g.add(m); return m;
}

/** 作業場に置くメガネの部材（黒いレンズ、グレーの細い縁、太いつる）。s: 横幅(m)。原点はレンズの真ん中 */
function glasses(g, s, x, y, z, ry = 0) {
  const t = grp(g, x, y, z, ry), F = M("#6a6c73", { rough: 0.55 }), D = "#17181c", L = M("#121a24", { rough: 0.15 });
  for (const sx of [-1, 1]) {
    nc(box(t, 0.4 * s, 0.3 * s, 0.02 * s, L, sx * 0.24 * s, -0.17 * s, 0));
    box(t, 0.46 * s, 0.05 * s, 0.045 * s, F, sx * 0.24 * s, 0.125 * s, 0); box(t, 0.44 * s, 0.028 * s, 0.04 * s, F, sx * 0.24 * s, -0.195 * s, 0);
    box(t, 0.03 * s, 0.34 * s, 0.045 * s, F, sx * 0.455 * s, -0.19 * s, 0); box(t, 0.028 * s, 0.3 * s, 0.04 * s, F, sx * 0.035 * s, -0.17 * s, 0);
    box(t, 0.04 * s, 0.07 * s, 0.66 * s, D, sx * 0.48 * s, 0.09 * s, -0.33 * s); box(t, 0.04 * s, 0.12 * s, 0.16 * s, D, sx * 0.48 * s, -0.02 * s, -0.6 * s);
  }
  box(t, 0.11 * s, 0.085 * s, 0.06 * s, D, 0, 0.085 * s, 0);
  return t;
}

export function buildCmB(w, A, { O, camAt }) {
  const FX = w.FX, Y = new V3(0, 1, 0);
  // owbuild とは読み込みが循環するので、呼ばれたときに足す
  // 雰囲気（空・光・霧）。霧の色は hor
  MOODS.cmPaper = { top: "#e4e9f0", hor: "#fbfbf9", land: "#86b56e", sea: "#2f86c8", sun: 2.0, sunCol: "#ffffff", hemi: 1.65, star: 0, home: 0, fog: 0.02 };
  MOODS.cmStudio = { top: "#0b0d12", hor: "#171a21", land: "#86b56e", sea: "#2f86c8", sun: 1.7, sunCol: "#fff1dc", hemi: 1.05, star: 0, home: 0, fog: 0.006 };
  MOODS.cmSub = { top: "#0d1118", hor: "#1a2030", land: "#86b56e", sea: "#2f86c8", sun: 1.7, sunCol: "#eef2ff", hemi: 1.1, star: 0, home: 0, fog: 0.004 };
  MOODS.cmShop = { top: "#18150f", hor: "#2a251e", land: "#86b56e", sea: "#2f86c8", sun: 2.2, sunCol: "#fff0d8", hemi: 1.35, star: 0, home: 0, fog: 0.004 };
  const ids = [65, 66, 67, 68];
  const g = w.place(O.x, O.y, O.z, 0, { r: 320, only: ids });
  // 立ち位置は目の位置（区画の座標）と向き（度。0＝-z を見る、180＝+z を見る）で決める。ux:0 で、どの画面の形でも目の位置が同じ（振り返り・真上・横移動がずれない）
  const at = (id, ex, ey, ez, yaw, mood, px = 0) => {   // px：縦の画面だけ、目を横へずらす量（+ で画面の左へ）
    const p = new V3(ex, ey, ez).sub(new V3(0, 1.72, 6).applyAxisAngle(Y, yaw * RAD)).add(O);
    A(id, p, yaw, mood, { ux: 0, hz: -4, port: { ox: px, oy: 0 } });
  };
  const FLOOR2 = 5.0, CEIL2 = 9.0, EYE2 = FLOOR2 + 1.72;   // 中2階の床・天井の高さ、そこでの目の高さ
  const ZF = 3.2, ZB = 14.0;                                // 中2階の手前の縁、奥の壁（建物の南の壁の内側）
  const XP = -4.3, B = XP + 0.15;                           // 副調整室と作業場の仕切り（x -4.45..-4.15）。B は副調整室側の面
  const XR = -15.1;                                         // 作業場の右の壁
  const CX68 = -9.5;                                        // 作業場を見る目の x
  const ZSET = 2.5;                                         // セット（白い床）の南の端

  // ================= 建物（区画の中を全部包む）：x -26..26、z -42..14、高さ 22
  { const wall = "#2a2d34";
    nc(box(g, 0.4, 22, 56.4, wall, -26.2, 0, -14)); nc(box(g, 0.4, 22, 56.4, wall, 26.2, 0, -14));
    nc(box(g, 52.8, 22, 0.4, wall, 0, 0, ZB + 0.2)); nc(box(g, 52.8, 0.4, 56.8, "#1d2026", 0, 22, -14));
    nc(box(g, 52.8, 0.3, 56.8, "#202329", 0, -0.32, -14));
  }

  // ================= 65 台本の世界：白いセット（北の壁と左右の壁が白い、天井はない）。床はDocの薄い灰色の下地、その上に白い紙
  { const wh = M("#f3f4f6", { rough: 0.95 });
    nc(box(g, 52, 0.02, 42 + ZSET, "#e6e8ec", 0, 0, (-42 + ZSET) / 2));                       // Docの下地
    nc(box(g, 12, 0.03, 31, "#ffffff", 3.9, 0.02, -21));                                         // 白い紙（x -2.1..9.9, z -5.5..-36.5）
    nc(box(g, 52, 20, 0.3, wh, 0, 0, -41.85));                                                   // 北の壁（ホリゾント）
    for (const sx of [-1, 1]) { nc(box(g, 0.3, 20, 42 + ZSET, wh, sx * 24, 0, (-42 + ZSET) / 2));   // 左右の壁（セットの板）
      nc(box(g, 0.5, 20, 0.12, "#c9b48a", sx * 24, 0, ZSET + 0.06));                              // 板の端（木の枠）
      for (let z = -40; z < ZSET; z += 6) nc(box(g, 0.12, 19, 0.12, "#b39a72", sx * 24.3, 0.5, z)); }   // 裏の支え
    // 床と北の壁のつなぎ目の曲がり（ホリゾント）
    const pg = new THREE.PlaneGeometry(52, 1, 1, 12), pp = pg.attributes.position;
    for (let i = 0; i < pp.count; i++) { const f = (pp.getY(i) + 0.5) * PI / 2; pp.setY(i, 0.03 + 3 - 3 * Math.cos(f)); pp.setZ(i, -38.68 - 3 * Math.sin(f)); }
    pg.computeVertexNormals(); const cv = new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ color: "#f3f4f6", roughness: 0.95, side: THREE.DoubleSide })); nc(cv); g.add(cv);
  }
  // 行の看板：左をそろえた行（大・中・小）。黒い帯（言葉）の並び、左に大中小の色の札。帯の太さ＝文字の大きさ、帯の長さ＝行の長さ
  { const LV = { 大: { h: 0.45, b: 0.16, gap: 1.9, tag: "#f0a23a", wmin: 0.6, wmax: 1.6 }, 中: { h: 0.3, b: 0.15, gap: 1.45, tag: "#3fb8a6", wmin: 0.45, wmax: 1.2 }, 小: { h: 0.2, b: 0.14, gap: 1.1, tag: "#a3a9b2", wmin: 0.3, wmax: 0.9 } };
    const R = rng(1219), ink = M("#2e3238", { rough: 0.7 }), post = M("#8d939c", { metal: 0.3, rough: 0.5 }), X0 = -0.9, XMAX = 9.2;
    const doc = ["大", "中", "小", "小", "中", "小", "小", "小", "大", "中", "小", "小", "中", "小", "小", "大", "中", "小", "小", "中", "小", "大", "中", "小"];
    let z = -8.5, caret = null;
    for (let i = 0; i < doc.length && z > -35.6; i++) {
      const lv = doc[i], L = LV[lv], next = doc[i + 1], end = !next || next !== "小";
      const want = lv === "大" ? 3.5 + R() * 2 : end ? 2 + R() * 3 : 6 + R() * 3;
      let x = X0; const words = [];
      while (x < X0 + want && x < XMAX - 0.5) { const ww = Math.min(L.wmin + R() * (L.wmax - L.wmin), XMAX - x); words.push([x, ww]); x += ww + L.h * 0.42; }
      for (const [wx, ww] of words) box(g, ww, L.h, 0.06, ink, wx + ww / 2, L.b, z);
      box(g, L.h * 0.7, L.h * 0.7, 0.12, M(L.tag, { rough: 0.6 }), X0 - 0.3 - L.h * 0.35, L.b + L.h * 0.15, z);   // 大中小の札
      const xe = words[words.length - 1][0] + words[words.length - 1][1];
      for (const px of [X0 + 0.3, xe - 0.3]) box(g, 0.05, L.b - 0.05, 0.05, post, px, 0.05, z);                // 看板の脚
      if (i === 1) caret = { x: xe + 0.32, z, h: L.h * 1.5, yb: L.b - L.h * 0.25 };
      z -= L.gap * (next === "大" ? 1.35 : 1);
    }
    const c = nc(box(g, 0.08, caret.h, 0.08, M("#1a73e8", { e: 0.6 }), caret.x, caret.yb, caret.z));   // 入力中の点滅するカーソル
    w.idles.push(t => { c.visible = (t % 1.06) < 0.6; });
  }

  // ================= 66 スタジオの床（セットの南、z 2.5..14。上は中2階の床）
  { nc(box(g, 52, 0.02, ZB - ZSET, "#2b2e34", 0, 0, (ZB + ZSET) / 2));                         // コンクリートの床
    nc(box(g, 52, 0.4, ZB - ZF, "#3a3d45", 0, FLOOR2 - 0.4, (ZB + ZF) / 2));                    // 中2階の床（下面 4.6）
    nc(box(g, 52, 1.4, 0.1, "#3a3d45", 0, FLOOR2 - 1.8, ZF + 0.05));                              // 中2階の前の下がり壁（y 3.2..4.6。上の階から下のスタジオをのぞき込まない）
    nc(box(g, 52, 0.08, 0.04, "#5a5e68", 0, FLOOR2 - 1.8, ZF - 0.02));                              // 下がり壁の下の見切り
    for (const x of [-21, -13.6, 12, 20]) box(g, 0.4, FLOOR2 - 0.4, 0.4, "#4a4e57", x, 0, ZF + 0.35);   // 柱
    // 中2階の床の下のパイプと、つるしたライト
    const pipe = M("#5c6069", { metal: 0.5, rough: 0.45 });
    for (const z of [6.5, 10.5]) nc(box(g, 30, 0.06, 0.06, pipe, -3, 4.35, z));
    [[-1.5, 6.5], [-6.5, 6.5], [3.5, 6.5], [-8.5, 10.5], [-4, 10.5], [1.5, 10.5], [6, 10.5]].forEach(([x, z], i) => {
      const l = grp(g, x, 4.3, z); nc(box(l, 0.03, 0.3, 0.03, pipe, 0, -0.3, 0));
      const h = grp(l, 0, -0.42, 0); h.rotation.x = z < 8 ? -0.5 : 0.4; box(h, 0.34, 0.3, 0.4, "#1c1e22", 0, -0.15, 0);
      nc(cyl(h, 0.13, 0.13, 0.02, M(i % 3 === 0 ? "#ffe3b0" : "#fff4dc", { e: 0.9 }), 0, -0.01, z < 8 ? -0.21 : 0.21, 16)).rotation.x = PI / 2; });
    // 床のケーブル
    const cab = M("#15161a", { rough: 0.6 });
    [[new V3(-3.2, 0.03, 6.5), new V3(-3.0, 0.03, 8.6), new V3(-1.4, 0.03, 11), new V3(-2.5, 0.03, 13.6)], [new V3(-3.9, 0.03, 10.5), new V3(-3.4, 0.03, 11.8), new V3(-5.5, 0.03, 13.6)], [new V3(5.8, 0.03, 9.6), new V3(3.4, 0.03, 11.4), new V3(4.6, 0.03, 13.6)]].forEach(p => {
      const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 24, 0.025, 6), cab); nc(m); g.add(m); });
  }
  // こちら（セット）を撮っているスタジオカメラ。レンズはこちらの目を向く。上の赤いランプが点いている（撮影中）
  const studioCam = (x, z, aim, tally, hy = 1.05) => {
    const t = grp(g, x, 0, z, Math.atan2(-(aim.x - x), -(aim.z - z))), dk = M("#23252b", { rough: 0.5, metal: 0.3 }), gy = M("#6b6f78", { rough: 0.45, metal: 0.4 });
    for (let i = 0; i < 3; i++) { const lg = grp(t, 0, 0.12, 0, i * TAU / 3 + 0.3); box(lg, 0.1, 0.08, 0.5, gy, 0, 0, 0.25); nc(cyl(lg, 0.06, 0.06, 0.06, "#111", 0, -0.09, 0.48, 10)).rotation.z = PI / 2; }
    cyl(t, 0.12, 0.16, 0.25, gy, 0, 0.08, 0, 14); cyl(t, 0.07, 0.07, hy - 0.33, "#9aa0a8", 0, 0.33, 0, 12);   // 台と柱
    const hd = grp(t, 0, hy, 0); box(hd, 0.26, 0.08, 0.3, gy, 0, -0.08, 0);                                 // 雲台
    box(hd, 0.36, 0.36, 0.62, dk, 0, 0, 0.05);                                                             // 本体
    cyl(hd, 0.13, 0.12, 0.34, dk, 0, 0.01, -0.4, 20).rotation.x = PI / 2;                                  // レンズ
    nc(cyl(hd, 0.1, 0.1, 0.01, M("#26405a", { rough: 0.1, metal: 0.6 }), 0, 0.175, -0.575, 20)).rotation.x = PI / 2;
    box(hd, 0.22, 0.16, 0.2, dk, 0.05, 0.36, 0.12);                                                          // ビューファインダー
    for (const sx of [-1, 1]) { const b = box(hd, 0.035, 0.035, 0.75, gy, sx * 0.15, -0.12, 0.55); b.rotation.x = 0.35; }   // パン棒
    if (tally) nc(box(hd, 0.08, 0.05, 0.04, M("#ff2a2a", { e: 2.2 }), 0, 0.36, -0.2));
    return t;
  };
  studioCam(-3.2, 6.2, new V3(0, 1.72, 0), true);
  studioCam(5.8, 9.4, new V3(-7, 1.5, 12), false, 1.25);
  // クロマキーの角（緑の床と壁）、立ち位置の印、緑を照らすライト
  { const G = M("#27b24a", { rough: 0.9 });
    nc(box(g, 8.6, 0.03, 4.2, G, -7.8, 0.02, 11.75));                   // 緑の床（x -12.1..-3.5, z 9.65..13.85）
    nc(box(g, 8.6, 4.4, 0.12, G, -7.8, 0.05, 13.88));                   // 奥の緑の壁
    nc(box(g, 0.12, 4.4, 4.2, G, -12.16, 0.05, 11.75));                 // 右の緑の壁
    for (const s of [-1, 1]) { const b = nc(box(g, 0.5, 0.008, 0.07, "#f2f2f2", -8, 0.05, 11.9)); b.rotation.y = s * PI / 4; }   // 立ち位置の×
    const soft = (x, z, tx, tz) => { const sb = grp(g, x, 0, z, Math.atan2(x - tx, z - tz)); cyl(sb, 0.02, 0.02, 2.3, "#2a2c31", 0, 0, 0, 6);   // ソフトボックス（光る面が tx,tz を向く）
      for (let i = 0; i < 3; i++) { const a = i * TAU / 3, l = box(sb, 0.03, 0.03, 0.6, "#2a2c31", 0.25 * Math.sin(a), 0.03, 0.25 * Math.cos(a)); l.rotation.y = a; }
      box(sb, 0.8, 0.6, 0.35, "#1b1c20", 0, 2.1, 0); nc(box(sb, 0.72, 0.52, 0.02, M("#fff6e6", { e: 1.3 }), 0, 2.14, -0.18)); };
    soft(-3.0, 11.4, -8, 11.9); soft(4.4, 9.2, 0, 0); soft(9.5, 6.5, 0, -6);
  }
  // 天気予報の合成モニター：緑の前の人と、天気図が重なった絵（実在の地図・文字は描かない）
  { const tex = canvasTex(640, 360, (x, W, H) => {
      const sky = x.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, "#3d8fd6"); sky.addColorStop(1, "#2a6fb8"); x.fillStyle = sky; x.fillRect(0, 0, W, H);
      x.fillStyle = "#8cc76a"; const blob = (cx, cy, rx, ry, rot) => { x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, TAU); x.fill(); };
      blob(420, 150, 120, 46, -0.6); blob(330, 250, 70, 40, 0.3); blob(520, 80, 60, 28, -0.4); blob(250, 300, 34, 18, 0.2);
      const sun = (cx, cy) => { x.fillStyle = "#ffcf3a"; x.beginPath(); x.arc(cx, cy, 22, 0, TAU); x.fill(); x.strokeStyle = "#ffcf3a"; x.lineWidth = 5; for (let i = 0; i < 8; i++) { const a = i * TAU / 8; x.beginPath(); x.moveTo(cx + 30 * Math.cos(a), cy + 30 * Math.sin(a)); x.lineTo(cx + 40 * Math.cos(a), cy + 40 * Math.sin(a)); x.stroke(); } };
      const cloud = (cx, cy) => { x.fillStyle = "#f4f6f8"; [[0, 0, 22], [22, -8, 18], [-20, 4, 16], [36, 6, 14]].forEach(q => { x.beginPath(); x.arc(cx + q[0], cy + q[1], q[2], 0, TAU); x.fill(); }); };
      sun(430, 140); cloud(335, 238); sun(525, 70); cloud(560, 210); x.strokeStyle = "#7fc4ff"; x.lineWidth = 4; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(548 + i * 14, 236); x.lineTo(542 + i * 14, 252); x.stroke(); }
      x.fillStyle = "#1c2a44"; x.beginPath(); x.arc(120, 120, 34, 0, TAU); x.fill();                      // 合成された人（シルエット、指さし）
      x.beginPath(); x.moveTo(60, 360); x.quadraticCurveTo(62, 175, 120, 165); x.quadraticCurveTo(178, 175, 182, 360); x.fill();
      x.beginPath(); x.moveTo(168, 200); x.lineTo(270, 150); x.lineTo(276, 166); x.lineTo(176, 232); x.fill();
      x.fillStyle = "#e8ecf2"; x.fillRect(0, H - 34, W, 34); x.fillStyle = "#3d8fd6"; x.fillRect(16, H - 24, 140, 14); x.fillStyle = "#b9c3cf"; x.fillRect(170, H - 24, 220, 14);
    });
    const ex = -3.9, ez = 10.6, t = grp(g, ex, 0, ez, Math.atan2(-ex, -ez)), sw = 1.9, sh = sw * 9 / 16;   // 画面（+z 向き）をこちらの目へ
    for (const sx of [-1, 1]) { box(t, 0.06, 0.45, 0.06, "#3a3d44", sx * 0.4, 0, -0.08); box(t, 0.08, 0.05, 0.7, "#3a3d44", sx * 0.4, 0.05, -0.08); nc(cyl(t, 0.05, 0.05, 0.05, "#111", sx * 0.4, 0, 0.25, 8)); nc(cyl(t, 0.05, 0.05, 0.05, "#111", sx * 0.4, 0, -0.4, 8)); }
    box(t, sw + 0.1, sh + 0.1, 0.08, "#17181c", 0, 0.4, -0.04);
    nc(plane(t, sw, sh, screenMat(tex, "#3d8fd6"), 0, 0.45, 0.006));   // 床置きの返しモニター（文字の右下にのぞく）
  }
  // 手前左（登壇者のうしろ）：機材のケースとケーブルリール
  { box(g, 0.9, 0.6, 0.6, "#2c3038", 6.2, 0, 6.0); box(g, 0.9, 0.6, 0.6, "#3a3020", 6.2, 0.6, 6.0); nc(box(g, 0.92, 0.04, 0.62, "#b7bcc4", 6.2, 1.2, 6.0));
    const rl = grp(g, 8.2, 0.36, 7.2, 0.4); for (const s of [-1, 1]) nc(cyl(rl, 0.35, 0.35, 0.03, "#c84a2a", 0, s * 0.15 - 0.015, 0, 20)).rotation.x = PI / 2; cyl(rl, 0.22, 0.22, 0.3, "#15161a", 0, -0.15, 0, 16).rotation.x = PI / 2; }

  // ================= 中2階（z 3.2..14、床 5.0、天井 9.0）：副調整室（x B..14）と作業場（x XR..XP-0.15）。前は手すりだけで開いている
  { nc(box(g, 52, 0.3, ZB - ZF, "#4a4d55", 0, CEIL2, (ZB + ZF) / 2));                            // 中2階の天井
    nc(box(g, 52, 0.6, 0.25, "#3a3d45", 0, CEIL2 - 0.6, ZF + 0.125));                             // 前の上の梁
    nc(box(g, 0.3, CEIL2 - FLOOR2, ZB - ZF, "#3f444f", XP, FLOOR2, (ZB + ZF) / 2));               // 仕切り
    nc(box(g, 0.3, CEIL2 - FLOOR2, ZB - ZF, "#c9b89a", XR - 0.15, FLOOR2, (ZB + ZF) / 2));        // 作業場の右の壁
    nc(box(g, 0.3, CEIL2 - FLOOR2, ZB - ZF, "#3f444f", 14.15, FLOOR2, (ZB + ZF) / 2));            // 副調整室の左の壁
    const rail = M("#9aa0a8", { metal: 0.6, rough: 0.35 });
    for (const [x0, x1] of [[XR, XP - 0.15], [B, 14]]) {
      nc(box(g, x1 - x0, 0.05, 0.06, rail, (x0 + x1) / 2, FLOOR2 + 0.95, ZF + 0.12)); nc(box(g, x1 - x0, 0.04, 0.04, rail, (x0 + x1) / 2, FLOOR2 + 0.5, ZF + 0.12));
      nc(box(g, x1 - x0, 0.12, 0.04, "#2a2d33", (x0 + x1) / 2, FLOOR2, ZF + 0.12));
      for (let x = x0 + 0.1; x <= x1 - 0.05; x += 1.6) nc(box(g, 0.05, 0.95, 0.05, rail, x, FLOOR2, ZF + 0.12)); }
  }

  // ================= 67 副調整室：暗い絨毯と青みの灰色の壁。奥の壁に小さなモニターの並び、手前に卓、右の仕切りにラック・スキルの本の棚・メモがつながった壁
  { nc(box(g, 14 - B, 0.02, ZB - ZF, "#2b303b", (14 + B) / 2, FLOOR2, (ZB + ZF) / 2));
    for (const x of [-1.5, 3.5, 8.5]) for (const z of [6, 10.5]) nc(box(g, 1.4, 0.05, 0.3, M("#e8eeff", { e: 1.2 }), x, CEIL2 - 0.06, z));   // 天井の灯り
    // 卓（ミキサー）：斜めの天板にボタンとフェーダーの絵、上に小さなモニター
    const dtex = canvasTex(1024, 160, (x, W, H) => { x.fillStyle = "#1c1f26"; x.fillRect(0, 0, W, H); const R = rng(67), cols = ["#ff5a4e", "#ffd23f", "#4ee38a", "#58b7e8", "#b98fe6"];
      for (let i = 0; i < 46; i++) { const cx = 14 + i * 22; x.fillStyle = "#2c313b"; x.fillRect(cx, 14, 12, 120); x.fillStyle = "#d9dde4"; x.fillRect(cx - 3, 30 + R() * 90, 18, 8); }
      for (let i = 0; i < 46; i++) { x.fillStyle = R() < 0.5 ? cols[(R() * 5) | 0] : "#3a404c"; x.beginPath(); x.arc(20 + i * 22, 146, 5, 0, TAU); x.fill(); } });
    const desk = grp(g, 2.0, FLOOR2, 7.0);
    box(desk, 7.6, 0.82, 1.0, "#2a2e36", 0, 0, 0); const top = nc(plane(desk, 7.4, 0.9, screenMat(dtex, "#1c1f26"), 0, 0, 0)); top.rotation.x = -PI / 2 - 0.22; top.position.set(0, 0.88, -0.02);
    for (let i = 0; i < 4; i++) { const m = grp(desk, -2.7 + i * 1.8, 0.9, 0.38); box(m, 0.9, 0.5, 0.05, "#14161b", 0, 0.12, 0); nc(plane(m, 0.82, 0.42, M(["#f3f4f6", "#27b24a", "#3d8fd6", "#e6e8ec"][i], { e: 0.55 }), 0, 0.16, -0.03, PI)); box(m, 0.06, 0.14, 0.06, "#14161b", 0, 0, 0.04); }
    for (let i = 0; i < 3; i++) { const c = grp(g, -0.5 + i * 2.6, FLOOR2, 6.05, 0); cyl(c, 0.04, 0.04, 0.42, "#3a3d45", 0, 0, 0, 8); box(c, 0.5, 0.08, 0.5, "#30343d", 0, 0.42, 0); box(c, 0.5, 0.55, 0.08, "#30343d", 0, 0.5, -0.24); }
    // 奥の壁のまん中：小さなモニターの並び（スタジオの絵の色だけ。文字のうしろなので暗め）
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const x = -3.1 + c * 1.55, y = FLOOR2 + 1.4 + r * 0.95; box(g, 1.45, 0.86, 0.08, "#121418", x, y, ZB - 0.06);
      nc(plane(g, 1.35, 0.76, M(["#f3f4f6", "#27b24a", "#3d8fd6", "#2b2e34", "#e6e8ec", "#7a8494"][(r * 4 + c * 5) % 6], { e: 0.35 }), x, y + 0.05, ZB - 0.105, PI)); }
    // 右の仕切りの手前の端：機材ラック（前は副調整室の中を向く。LEDが点滅）。68 へはこの陰から右へ抜ける
    const leds = [];
    for (let i = 0; i < 2; i++) { const r = grp(g, B, FLOOR2, ZF + 0.15 + i * 0.92 + 0.46);
      box(r, 0.7, 2.3, 0.88, "#15171c", 0.35, 0, 0);
      for (let k = 0; k < 9; k++) { nc(box(r, 0.02, 0.16, 0.74, "#2a2e36", 0.71, 0.25 + k * 0.22, 0)); leds.push(nc(box(r, 0.02, 0.03, 0.03, M(["#4ee38a", "#ffd23f", "#58b7e8"][(i + k) % 3], { e: 1.8 }), 0.725, 0.3 + k * 0.22, -0.28 + ((i * 7 + k * 3) % 5) * 0.12))); } }
    w.idles.push(t => { leds.forEach((l, i) => { l.visible = ((t * (0.7 + (i % 5) * 0.23) + i * 0.37) % 1) < 0.72; }); });
    // スキルの本の棚（仕切りの壁ぞい、ラックの奥）：同じ帯の背表紙がそろって並ぶ
    { const z0 = 5.3, z1 = 10.7, L = z1 - z0, sh = grp(g, B, FLOOR2, 0), wd = "#5a4632";
      box(sh, 0.03, 2.4, L, wd, 0.015, 0, (z0 + z1) / 2); for (const z of [z0 + 0.015, (z0 + z1) / 2, z1 - 0.015]) box(sh, 0.42, 2.4, 0.03, wd, 0.21, 0, z);
      for (let k = 0; k < 5; k++) nc(box(sh, 0.4, 0.03, L - 0.06, "#7a6044", 0.22, 0.12 + k * 0.48, (z0 + z1) / 2));
      const R = rng(7), geo = new THREE.BoxGeometry(1, 1, 1), N = 700, im = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: 0.7 }), N), mt = new THREE.Matrix4(), q = new THREE.Quaternion(), cl = new THREE.Color();
      const band = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: "#f2e6c8", roughness: 0.6 }), N); let n = 0;
      const series = ["#7c5cff", "#7c5cff", "#7c5cff", "#e8743b", "#2f8f83", "#7c5cff", "#3d5a80"], zm = (z0 + z1) / 2;
      for (let k = 0; k < 4; k++) for (const [za, zb] of [[z0 + 0.04, zm - 0.02], [zm + 0.02, z1 - 0.04]]) { let z = za; while (n < N) { const th = 0.045 + R() * 0.03, h = 0.3 + R() * 0.08; if (z + th > zb) break;
          mt.compose(new V3(0.2, 0.155 + k * 0.48 + h / 2, z + th / 2), q, new V3(0.3, h, th)); im.setMatrixAt(n, mt); im.setColorAt(n, cl.set(series[(R() * series.length) | 0]));
          mt.compose(new V3(0.352, 0.155 + k * 0.48 + h * 0.72, z + th / 2), q, new V3(0.01, 0.035, th * 0.9)); band.setMatrixAt(n, mt); n++; z += th + 0.004; } }
      im.count = n; band.count = n; im.castShadow = true; im.receiveShadow = true; sh.add(im, band); }
    // メモがつながった壁（Obsidian のグラフのように、メモの札が線でつながる）：奥の壁の左側（画面の左上、文字の外）
    { const bd = M("#1d2130", { rough: 0.8 }), lineM = M("#a98bff", { e: 0.9 }), dotM = M("#c7b5ff", { e: 1.2 }), x0 = 2.6, x1 = 11.4, y0 = FLOOR2 + 1.2, y1 = FLOOR2 + 3.7;
      nc(box(g, x1 - x0, y1 - y0, 0.04, bd, (x0 + x1) / 2, y0, ZB - 0.02));                    // 板（面 z=ZB-0.04）
      const toP = (x, y, off) => new V3(x, y, ZB - 0.04 - off);
      const R = rng(42), cards = [];
      for (let i = 0; i < 30; i++) { const x = x0 + 0.4 + (i / 30) * (x1 - x0 - 0.8) + (R() - 0.5) * 0.3, y = y0 + 0.4 + R() * (y1 - y0 - 0.65); cards.push([x, y]); }
      const edges = []; cards.forEach((c, i) => { const d = cards.map((o, j) => [Math.hypot(o[0] - c[0], o[1] - c[1]), j]).filter(q => q[1] !== i).sort((a, b) => a[0] - b[0]); for (const q of d.slice(0, 2 + (i % 3 === 0 ? 1 : 0))) if (q[0] < 2.0 && !edges.some(e => e[0] === q[1] && e[1] === i)) edges.push([i, q[1]]); });
      for (const [a, b] of edges) rod(g, toP(cards[a][0], cards[a][1], 0.02), toP(cards[b][0], cards[b][1], 0.02), 0.009, lineM);
      const cardC = ["#f6f1e4", "#f6f1e4", "#f6f1e4", "#fff3c4", "#e4f0ff"];
      cards.forEach(([x, y], i) => { const cw = 0.34 + (i % 3) * 0.06, ch = 0.22, p = toP(x, y, 0.045);
        nc(box(g, cw, ch, 0.02, cardC[i % 5], p.x, p.y - ch / 2, p.z));                         // 札（前の面 z=ZB-0.095）
        for (let k = 0; k < 3; k++) { const Lw = (k === 2 ? 0.45 : 0.8) * cw * 0.8; nc(box(g, Lw, 0.018, 0.006, "#9aa0aa", p.x - cw * 0.4 + Lw / 2, p.y + 0.04 - k * 0.045, ZB - 0.098)); }
        nc(sph(g, 0.03, dotM, p.x, p.y + ch / 2 + 0.01, ZB - 0.09)); });   // 札の上の点（ノード）
    }
  }

  // ================= 68 作業場：部材の山（7割）と、隅の小さな机（3割）。奥の壁にいろいろな紙が貼ってあり、そのうちの1枚が工程表
  let poster = null, posterCover = null, posterPin = null;
  { const X0 = XR, X1 = XP - 0.15;   // x -15.1..-4.45
    nc(box(g, X1 - X0, 0.02, ZB - ZF, "#8f8a80", (X0 + X1) / 2, FLOOR2, (ZB + ZF) / 2));
    nc(box(g, X1 - 0.06 - X0, CEIL2 - FLOOR2, 0.06, "#cbbd9f", (X0 + X1 - 0.06) / 2, FLOOR2, ZB - 0.03));   // 奥の壁の板（木）
    nc(box(g, 0.06, CEIL2 - FLOOR2, ZB - ZF, "#bfb092", X1 - 0.03, FLOOR2, (ZB + ZF) / 2));                 // 仕切りの作業場の面
    for (const x of [-12.5, -7.5]) for (const z of [6, 10.5]) { nc(cyl(g, 0.01, 0.01, 0.9, "#222", x, CEIL2 - 0.9, z, 4)); const s = nc(cone(g, 0.3, 0.26, M("#ffe7a8", { e: 1.1 }), x, CEIL2 - 1.15, z, 16)); s.rotation.x = PI; }
    // 奥の壁に貼った紙：建物の図面、木のスケッチ、色見本、メガネの図。どれも同じくらいの大きさで並ぶ（工程表だけ目立たない）
    const sheet = (x, y, w0, h0, draw, col) => { const tx = canvasTex(256, Math.round(256 * h0 / w0), draw); nc(plane(g, w0, h0, paperMat(tx, col), x, y - h0 / 2, ZB - 0.075, PI));
      nc(sph(g, 0.025, "#e8452c", x, y + h0 / 2 - 0.06, ZB - 0.09)); };
    const blue = (x, W, H) => { x.fillStyle = "#2f5f9e"; x.fillRect(0, 0, W, H); x.strokeStyle = "#dfe9f7"; x.lineWidth = 3; x.strokeRect(W * 0.2, H * 0.3, W * 0.25, H * 0.6); x.strokeRect(W * 0.5, H * 0.15, W * 0.3, H * 0.75); for (let i = 0; i < 4; i++) { x.strokeRect(W * 0.55, H * (0.22 + i * 0.16), W * 0.08, H * 0.08); x.strokeRect(W * 0.68, H * (0.22 + i * 0.16), W * 0.08, H * 0.08); } x.beginPath(); x.moveTo(W * 0.1, H * 0.9); x.lineTo(W * 0.9, H * 0.9); x.stroke(); };
    const treeS = (x, W, H) => { x.fillStyle = "#f4efe2"; x.fillRect(0, 0, W, H); x.strokeStyle = "#4d6b3c"; x.lineWidth = 4; for (let i = 0; i < 3; i++) { const cx = W * (0.25 + i * 0.25); x.beginPath(); x.moveTo(cx, H * 0.9); x.lineTo(cx, H * 0.55); x.stroke(); x.beginPath(); x.arc(cx, H * 0.42, W * 0.09, 0, TAU); x.stroke(); } };
    const swatch = (x, W, H) => { x.fillStyle = "#f7f5ef"; x.fillRect(0, 0, W, H); ["#e8452c", "#ffd23f", "#4ee38a", "#58b7e8", "#7c5cff", "#ff7a59", "#2f8f83", "#3d5a80"].forEach((c, i) => { x.fillStyle = c; x.fillRect(W * (0.08 + (i % 4) * 0.22), H * (0.15 + ((i / 4) | 0) * 0.4), W * 0.18, H * 0.3); }); };
    const glassS = (x, W, H) => { x.fillStyle = "#f4efe2"; x.fillRect(0, 0, W, H); x.strokeStyle = "#2a2d33"; x.lineWidth = 5; x.strokeRect(W * 0.15, H * 0.35, W * 0.3, H * 0.3); x.strokeRect(W * 0.55, H * 0.35, W * 0.3, H * 0.3); x.beginPath(); x.moveTo(W * 0.45, H * 0.45); x.lineTo(W * 0.55, H * 0.45); x.stroke(); };
    const gantt = (x, W, H) => { x.fillStyle = "#fbfaf6"; x.fillRect(0, 0, W, H); x.strokeStyle = "#d6d2c8"; x.lineWidth = 1; for (let i = 0; i <= 12; i++) { x.beginPath(); x.moveTo(W * (0.22 + i * 0.065), H * 0.12); x.lineTo(W * (0.22 + i * 0.065), H * 0.94); x.stroke(); }
      x.fillStyle = "#c9c4b8"; x.fillRect(W * 0.04, H * 0.04, W * 0.92, H * 0.05); const cols = ["#58b7e8", "#7fe3c4", "#ffd23f", "#ff7a59", "#b98fe6", "#58b7e8", "#7fe3c4", "#ff7a59"];
      for (let r = 0; r < 8; r++) { const y = H * (0.16 + r * 0.1); x.fillStyle = "#b9b4a8"; x.fillRect(W * 0.04, y + 4, W * (0.1 + (r % 3) * 0.03), 8); x.fillStyle = cols[r]; const s = 0.22 + r * 0.055 + (r % 2) * 0.03; x.fillRect(W * s, y, W * (0.12 + (r % 3) * 0.06), H * 0.06); }
      x.strokeStyle = "#e8452c"; x.lineWidth = 3; x.beginPath(); x.moveTo(W * 0.58, H * 0.1); x.lineTo(W * 0.58, H * 0.96); x.stroke(); };
    sheet(-6.0, FLOOR2 + 3.3, 1.2, 0.85, blue, "#2f5f9e"); sheet(-7.5, FLOOR2 + 3.1, 0.9, 1.15, treeS, "#f4efe2"); sheet(-9.0, FLOOR2 + 3.35, 1.25, 0.85, blue, "#2f5f9e");
    sheet(-10.6, FLOOR2 + 3.2, 1.0, 0.8, swatch, "#f7f5ef"); sheet(-12.3, FLOOR2 + 3.3, 1.2, 0.85, glassS, "#f4efe2"); sheet(-13.9, FLOOR2 + 3.15, 1.0, 1.2, treeS, "#f4efe2");
    sheet(-6.9, FLOOR2 + 2.15, 1.0, 0.75, swatch, "#f7f5ef"); sheet(-8.5, FLOOR2 + 2.2, 1.15, 0.8, glassS, "#f4efe2"); sheet(-10.9, FLOOR2 + 2.1, 1.0, 0.7, blue, "#2f5f9e");
    // 工程表（69 への入口）。止まっているあいだは工程表の絵（posterCover）で、その奥の窓（poster）は見えない。入っていく途中で絵が薄れて 69 が映る
    { const PX = -12.9, PY = FLOOR2 + 2.15, PW = 1.36, PH = 0.85;
      nc(box(g, PW + 0.06, PH + 0.06, 0.02, "#e9e4d8", PX, PY - PH / 2 - 0.03, ZB - 0.065));   // 枠（前の面 ZB-0.075。窓の面 ZB-0.085 と 1cm 離す）
      poster = nc(plane(g, PW, PH, "#fbfaf6", PX, PY - PH / 2, ZB - 0.085, PI));
      const ct = canvasTex(512, 320, gantt);
      posterCover = nc(plane(g, PW, PH, new THREE.MeshStandardMaterial({ map: ct, color: ct ? "#ffffff" : "#fbfaf6", roughness: 0.9, transparent: true, opacity: 1, depthWrite: true }), PX, PY - PH / 2, ZB - 0.1, PI));
      posterCover.renderOrder = 2;
      posterPin = nc(sph(g, 0.025, "#e8452c", PX, PY + PH / 2 - 0.06, ZB - 0.11)); }
    // 隅の小さな机（話の中身）：ノートパソコンと台本の紙が1枚
    { const d = grp(g, -13.4, FLOOR2, 11.8, -PI / 2); box(d, 1.05, 0.04, 0.6, "#a88a62", 0, 0.7, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(d, 0.04, 0.7, 0.04, "#3a3a44", sx * 0.48, 0, sz * 0.26);
      box(d, 0.36, 0.015, 0.25, "#2a2d33", -0.15, 0.74, -0.02); const sc = grp(d, -0.15, 0.755, 0.1); sc.rotation.x = -0.2; box(sc, 0.36, 0.24, 0.012, "#2a2d33", 0, 0, 0); nc(plane(sc, 0.32, 0.2, M("#f6f7f9", { e: 0.6 }), 0, 0.02, -0.007, PI));
      const pa = grp(d, 0.25, 0.742, -0.05, 0.2); nc(box(pa, 0.21, 0.004, 0.3, "#fbfaf6", 0, 0, 0));
      for (let k = 0; k < 4; k++) nc(box(pa, k === 3 ? 0.09 : 0.15, 0.002, 0.012, "#8a8f98", k === 3 ? -0.03 : 0, 0.004, -0.09 + k * 0.05));
      const ch = grp(g, -12.7, FLOOR2, 11.8, -PI / 2); cyl(ch, 0.03, 0.03, 0.45, "#3a3a44", 0, 0, 0, 6); box(ch, 0.42, 0.05, 0.42, "#6a7480", 0, 0.45, 0); box(ch, 0.42, 0.4, 0.05, "#6a7480", 0, 0.5, -0.2); }
    // 部材の山（作業場の大部分）：組み立て途中の建物、窓のブロック、木、メガネ、モニター、移動の矢印（3軸）、針金の箱
    const bldM = new THREE.MeshStandardMaterial({ map: typeof document === "undefined" ? null : windowsTex(), roughness: 0.8 }), frame = M("#d7d9de", { metal: 0.3, rough: 0.5 }), wood = M("#c79a5e", { rough: 0.8 });
    { const b = grp(g, -6.4, FLOOR2, 10.6), W = 2.4, D = 2.2, H = 3.4;   // 組み立て途中の建物（骨組み、はめかけの壁、足場）
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(b, 0.1, H, 0.1, frame, sx * W / 2, 0, sz * D / 2);
      for (const y of [1.15, 2.3, H - 0.08]) { for (const sz of [-1, 1]) box(b, W, 0.08, 0.08, frame, 0, y, sz * D / 2); for (const sx of [-1, 1]) box(b, 0.08, 0.08, D - 0.1, frame, sx * W / 2, y, 0); }
      box(b, W - 0.12, 1.1, 0.08, bldM, 0, 0.05, -D / 2 + 0.07); box(b, 0.08, 1.1, D - 0.2, bldM, W / 2 - 0.07, 0.05, 0);
      const fl = box(b, 0.08, 1.05, W * 0.55, bldM, -W / 2 - 0.45, 0.02, 0.2); fl.rotation.z = -0.3;   // 立てかけた壁の板
      for (let i = 0; i < 4; i++) box(b, 0.04, 0.04, D + 0.6, "#e0a030", -W / 2 - 0.0 + W + 0.35, 0.6 + i * 0.75, 0); for (const sz of [-1, 1]) box(b, 0.05, H - 0.2, 0.05, "#e0a030", W / 2 + 0.35, 0, sz * (D / 2 + 0.25)); }
    [[-9.2, 11.8, 1.3, 1.1, 1.0, 0.2], [-9.0, 11.6, 1.0, 0.9, 0.8, -0.3, 1.1], [-10.6, 12.5, 1.1, 1.6, 1.0, 0.1], [-11.6, 11.2, 0.9, 0.8, 0.9, 0.5], [-8.1, 8.6, 0.9, 0.7, 0.9, -0.2], [-8.0, 8.6, 0.7, 0.6, 0.7, 0.4, 0.7]].forEach(q => {
      box(g, q[2], q[3], q[4], bldM, q[0], FLOOR2 + (q[6] || 0), q[1]).rotation.y = q[5]; });   // 窓のブロックの山
    tree(grp(g, -8.6, FLOOR2, 12.9), 0, 0, 1.25);   // 木（立てたもの・寝かせたもの）
    { const tl = grp(g, -10.2, FLOOR2 + 0.32, 7.6, 0.6); tl.rotation.z = PI / 2; tree(tl, 0, 0, 0.9); }
    { const tl = grp(g, -6.0, FLOOR2 + 0.3, 6.4, -0.4); tl.rotation.z = -PI / 2; tree(tl, 0, 0, 0.8, "#4f9f5a"); }
    box(g, 1.3, 0.55, 0.9, wood, -12.6, FLOOR2, 6.6);   // 木箱と、その上のメガネ（大きな模型）
    glasses(g, 0.9, -12.6, FLOOR2 + 0.74, 6.85, PI - 0.3);
    glasses(g, 0.45, -7.4, FLOOR2 + 0.98, 8.6, -0.6).rotation.z = 0.2;
    for (let i = 0; i < 3; i++) box(grp(g, -14.0 + i * 0.15, FLOOR2 + 0.02 + i * 0.09, 9.6 + i * 0.05, 1.4 + i * 0.1), 1.2, 0.08, 0.72, "#17181c", 0, 0, 0);   // 積んだモニターの部材
    { const m = grp(g, -8.9, FLOOR2 + 0.02, 6.1, -0.3); m.rotation.x = -0.25; box(m, 1.3, 0.78, 0.06, "#17181c", 0, 0, 0); nc(plane(m, 1.2, 0.68, M("#2b3b52", { e: 0.25 }), 0, 0.05, -0.035, PI)); }
    { const gz = grp(g, -10.6, FLOOR2 + 1.05, 12.5);   // 移動の矢印（3軸のハンドル）がついた部品
      box(gz, 0.5, 0.5, 0.5, "#ff7a59", 0, -0.25, 0);
      for (const [x, y, z, c] of [[1, 0, 0, "#e8452c"], [0, 1, 0, "#4ee38a"], [0, 0, -1, "#3d8ff0"]]) { const mt = M(c, { e: 0.8 }), dir = new V3(x, y, z); rod(gz, new V3(), dir.clone().multiplyScalar(0.9), 0.025, mt); const h = nc(cone(gz, 0.07, 0.2, mt, 0, 0, 0, 12)); h.position.copy(dir.clone().multiplyScalar(0.95)); h.quaternion.setFromUnitVectors(Y, dir); } }
    { const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.2, 1.2, 1.2)), new THREE.LineBasicMaterial({ color: "#58b7e8", toneMapped: false })); e.position.set(-7.6, FLOOR2 + 0.6, 12.4); e.rotation.y = 0.4; g.add(e);   // 針金の箱（まだ形だけ）
      cyl(g, 0.25, 0.25, 0.9, "#ff7a59", -9.7, FLOOR2, 10.4, 16); sph(g, 0.3, "#ffd23f", -7.0, FLOOR2 + 0.3, 7.6); cone(g, 0.35, 0.8, M("#b98fe6", { flat: true }), -13.6, FLOOR2, 11.6, 6); box(g, 0.6, 0.6, 0.6, "#7fe3c4", -11.0, FLOOR2, 6.4).rotation.y = 0.5; }
  }

  // ================= 立ち位置（目の位置）
  // 縦の画面は上下が広く、67 から吹き抜けの下（66 の文字の板）が見えてしまう。縦の画面だけ 67 の目を左へ 3.4m ずらし、66 の文字を画面の外へ（クレーンは縦の画面だけ少し斜め）
  at(65, 0, 1.72, 0, 0, "cmPaper");
  at(66, 0, 1.72, 0, 180, "cmStudio");
  at(67, 0, EYE2, 0, 180, "cmSub", 3.4);
  at(68, CX68, EYE2, 0, 180, "cmShop");

  // ================= つなぎ
  // 65→66：その場で180度振り返る（目の位置は動かない。ゆっくり、行き過ぎない）。話が台本から例えに変わる所で、この発表でただ1回の回転
  const stay = (S, e, W, tr) => { const C = camAt(tr.SA).lerp(camAt(tr.SB), e); S.p.copy(C).sub(new V3(-S.o.x, 1.72 - S.o.y, 6 - S.o.z).multiplyScalar(S.sig).applyAxisAngle(Y, S.yaw)); };
  FX["65>66"] = { hop: 0, dur: 3800, cam: stay, m0: 0.25, m1: 0.5, uiWorld: 1 };
  // 66→67：真上へクレーンアップ（セットの上は天井のない吹き抜け。中2階の床の縁から 3.2m 手前をまっすぐ上がる）
  FX["66>67"] = { hop: 0, dur: 3000, m0: 0.3, m1: 0.4, uiWorld: 1 };
  // 67→68：高さを変えずに右へまっすぐ横移動。仕切りの手前のラックの陰から、隣の作業場へ
  FX["67>68"] = { hop: 0, dur: 2800, m0: 0.35, m1: 0.3, uiWorld: 1 };
  // 68→69：奥の壁の工程表のポスターに入る（行き先は区画C）。止まっているあいだは工程表の絵のまま、寄っていく途中で絵が薄れて 69 が映る
  w.cmPosterP = w.makePortal(poster, [], 69, { k0: 0 });
  const setCover = a => { if (posterCover) { posterCover.material.opacity = a; posterCover.visible = a > 0.002; posterPin.visible = a > 0.5; } };   // 画びょうも絵と一緒に外れる
  FX["68>69"] = { type: "PORTAL", portal: w.cmPosterP, dur: 3200, fx: (u, W, tr, end) => setCover(end ? 1 : 1 - smooth((u - 0.22) / 0.3)) };
}

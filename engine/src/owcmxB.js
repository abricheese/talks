// 12/19 版 05〜08（場所 80〜83）。XR Kaigi のおわりの夜の浜（場所 24）に残り、その世界の物から次のページが生まれる。
// 絵コンテ：/mnt/project-files/claude-meetup-20261219/storyboard/gen.mjs（本人が承認した4つの遷移）
//   24>80  おわりの浜のちょうちんと月で 630：桜島のうしろからちょうちんが湧き、左へ寄り集まって「63」と「0」の輪になる。月は「0」の穴に収まる。ちょうちんは全部で 630 個
//   80>81  カメラは動かない。ドローン2機が横断幕「Claude Duetとやり取りした回数」を右から運んできて、630 の下で止まる
//   81>82  630 を組んでいたちょうちんが雨のように浜と海へ降り、カメラは下を向きながら波打ち際へ降りる。灯りの中に、砂で作った小さな桜島と足跡
//   82>83  右手前から波が寄せて砂の桜島を洗う。砂の山へ寄り切ると、波の通った所から本物の世界（一周した世界を上空から）。全部のスライドの板がちょうちんの道でつながる
// 05・06 の文字（630・横断幕の文）は世界の物そのものなので、エンジンが置く文字の板は 80・81 では出さない（uiAlpha を包む）
// 座標：浜の場所（世界 (-4,0,3)、東向き）と同じ向きの局所座標で作る。x＝浜にそって南が＋、-z＝東（海・桜島のほう）、y＝高さ
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { V3, PI, TAU, RAD, clamp01, lerp, smooth, outCubic, rng, KIT, M, box, cyl, sph, disc, grp, lantern } from "./owkit.js";
import { FONT } from "./common.js";
import { MOODS } from "./owbuild.js";

const EYE = new V3(0, 1.72, 6);
const L = (x, y, z) => new V3(-4 - z, y, 3 + x);   // 浜の局所座標 → 世界
const N = 630;
// 08（場所 83）：朝の全景を真上から見下ろす。P83＝画面の真ん中の真下の地面、SIG83＝縮尺（目の高さは 6×SIG83 m）
const P83 = [12.4, -29.5], SIG83 = 13, TAN83 = Math.tan(19 * RAD);
const bez2 = (out, a, c, b, q) => { const g = 1 - q; return out.set(g * g * a.x + 2 * g * q * c.x + q * q * b.x, g * g * a.y + 2 * g * q * c.y + q * q * b.y, g * g * a.z + 2 * g * q * c.z + q * q * b.z); };

export function buildCmxB(w, A) {
  const low = KIT.low, FX = w.FX, r = rng(630);
  if (!MOODS.cmxAsa) MOODS.cmxAsa = { top: "#5aa6e6", hor: "#ffe6c4", land: "#8cc070", sea: "#3f9bd8", sun: 2.5, sunCol: "#fff0d2", hemi: 1.3, star: 0, home: 0, fog: 0.0016 };
  // ---------------------------------------------------------------- 立ち位置
  const P80 = L(-12.5, 7, -8);   // おわりの浜から 7m 上・8m 前へ上がり、9度だけ上を向く（ヤシの上を越える。24 の文字と登壇者は下へ出ていく）
  A(80, P80, -90, "night", { hz: -3.6, pitch: -9 });
  A(81, P80.clone(), -90, "night", { hz: -3.6, pitch: -9 });
  A(82, L(-7.18, 0, -3.55), -90, "night", { hz: -3.6, sig: 0.54, pitch: 5 });   // 波打ち際。目の高さ 1.2m、砂の桜島まで 3.6m
  A(83, new V3(P83[0] - 1.72 * SIG83, 0, P83[1]), -90, "cmxAsa", { ux: 0, hz: -3, sig: SIG83, pitch: 90, sway: 0 });   // 朝の全景を真上から（画面の上が東＝桜島のほう、右が南）。目は P83 の真上 6×SIG83 m
  { const so = w.stateOf.bind(w); w.stateOf = id => { const S = so(id);   // 画面の形が変わっても、本物の桜島が右（文字の札の外、QR の下）に来るよう、真下の点を南北にずらす
      if (id === 83) { const v = w.view, a = v && v.aspect ? v.aspect : 16 / 9; if (!(v && v.portrait)) S.p.z = 3 - 0.68 * a * TAN83 * 6 * SIG83; } return S; }; }
  { const ua = w.uiAlpha.bind(w); w.uiAlpha = idx => { const id = w.pages[idx]; return id === 80 || id === 81 ? 0 : ua(idx); }; }

  // ---------------------------------------------------------------- 630 のちょうちん（05〜07）と、ドローンの横断幕（06）
  const gSky = w.place(-4, 0, 3, -90, { r: 1e5, smax: 1e5, only: [80, 81, 82, 83] });
  // 数字の線（1文字の箱は 幅6.2×高さ10、真ん中が原点）
  const ell = (cx, cy, rx, ry, a0, a1) => f => { const a = lerp(a0, a1, f) * RAD; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; };
  const bz3 = (p0, p1, p2, p3) => f => { const g = 1 - f, a = g * g * g, b = 3 * g * g * f, c = 3 * g * f * f, d = f * f * f; return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]]; };
  const chain = (...fs) => f => { const n = fs.length, x = Math.min(n - 1e-6, f * n), i = Math.floor(x); return fs[i](x - i); };
  const table = fn => { const K = 900, pts = [], len = [0]; for (let i = 0; i <= K; i++) { pts.push(fn(i / K)); if (i) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); } return { pts, len, K, Lt: len[K] }; };
  const strokes = [
    table(chain(bz3([2.1, 3.75], [-0.6, 4.8], [-2.65, 3.2], [-2.65, -1.9]), ell(0, -1.9, 2.65, 2.65, 180, 360), ell(0, -1.9, 2.65, 2.65, 0, 180))),   // 6
    table(chain(ell(-0.15, 2.3, 2.45, 2.25, 152, -90), ell(-0.15, -2.2, 2.7, 2.35, 90, -152))),                                                      // 3
    table(ell(0, 0, 2.65, 4.55, 0, 360)),                                                                                                              // 0（穴に月が収まる）
  ];
  const Ls = strokes.reduce((a, s) => a + s.Lt, 0), ROWS = 3, cnt = strokes.map(s => 3 * Math.round(N * s.Lt / Ls / 3)); cnt[2] = N - cnt[0] - cnt[1];
  const DX = [-28.6, -20.8, -13.0], DY = 18, DZ = -45, slot = [];
  strokes.forEach((s, di) => { const per = cnt[di] / ROWS;
    for (let rw = 0; rw < ROWS; rw++) for (let j = 0; j < per; j++) {
      const sl = ((j + 0.25 + 0.5 * (rw % 2)) / per) * s.Lt; let i = 1; while (i < s.K && s.len[i] < sl) i++;
      const f = (sl - s.len[i - 1]) / (s.len[i] - s.len[i - 1] || 1), tx = s.pts[i][0] - s.pts[i - 1][0], ty = s.pts[i][1] - s.pts[i - 1][1], tl = Math.hypot(tx, ty) || 1, off = (rw - 1) * 0.37;
      slot.push(new V3(DX[di] + lerp(s.pts[i - 1][0], s.pts[i][0], f) - ty / tl * off, DY + lerp(s.pts[i - 1][1], s.pts[i][1], f) + tx / tl * off, DZ + (r() - 0.5) * 0.5));
    } });
  for (let i = N - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)), t = slot[i]; slot[i] = slot[j]; slot[j] = t; }
  // 波打ち際の決まり（砂の帯・砂の桜島・波と同じ式）。C0：岸の線の上の点、D：岸にそう向き（北東）、Nn：海のほう
  const C0 = [-11, -8.86], D = [-0.854, -0.52], Nn = [0.52, -0.854];
  const sh = (t, s) => [C0[0] + D[0] * t + Nn[0] * s, C0[1] + D[1] * t + Nn[1] * s];
  const prof = s => (s <= 0.5 ? 0.03 : s <= 2.5 ? lerp(0.03, -0.62, (s - 0.5) / 2) : lerp(-0.62, -1.0, Math.min(1, (s - 2.5) / 1.5)));
  const TM = -7.9, MT = sh(TM, -0.6);   // 岸壁と「さくらじまハウス」の台地のあいだの小さな砂浜（ほかの場所の物にかぶらない所）
  const CAM82 = [MT[0] - 0.45, MT[1] + 3.9];   // ＝ A(82) の p ＋ (2.16, 3.21)（実測）   // 砂の桜島の場所と、82 のカメラの足元
  const zc = x => (x > -3 ? -4 - 0.216 * (x + 3) : x > -17.8 ? -4 + 0.608 * (x + 3) : -13 + 1.163 * (x + 17.8));   // 西の岸の線（これより -z が海）
  // 降りる先：砂の上（約170個）と、湾の水の上（灯籠流しのように浮かぶ）
  const land = [], wet = [];
  [[-0.85, 0.35], [0.95, 0.5], [-0.35, 1.05], [0.8, -0.6], [-1.0, -0.65]].forEach(q => { land.push(new V3(MT[0] + q[0], 0.03, MT[1] + q[1])); wet.push(false); });   // 砂の桜島を照らす5個
  { let guard = 0; while (land.length < 175 && guard++ < 9000) { const q = sh(TM - 6 + r() * 12, -6.5 + r() * 6.8), dm = Math.hypot(q[0] - MT[0], q[1] - MT[1]);
      const ax = MT[0] - CAM82[0], az = MT[1] - CAM82[1], k = clamp01(((q[0] - CAM82[0]) * ax + (q[1] - CAM82[1]) * az) / (ax * ax + az * az)), dc = Math.hypot(q[0] - CAM82[0] - ax * k, q[1] - CAM82[1] - az * k);
      if (dm < 1.25 || dc < 0.6 || Math.hypot(q[0] - CAM82[0], q[1] - CAM82[1]) < 2.3 || Math.hypot(q[0] - CAM82[0] + 1.34, q[1] - CAM82[1] + 2.32) < 1.2 || (q[1] > CAM82[1] - 3.6 && q[0] < CAM82[0] + 0.1 && q[0] > CAM82[0] - 3.4) || (Math.hypot(q[0] + 12, q[1] + 13) < 10.6 && q[0] < -9)) continue; land.push(new V3(q[0], 0.03, q[1])); wet.push(false); } }
  { let guard = 0; while (land.length < N && guard++ < 60000) { const x = -22 + r() * 31, z = -26 + r() * 24;
      if (z > zc(x) - 3.2 || (x > -4.5 && x < 8 && z > -15.5) || Math.hypot(x, z + 19) < 10.4 || Math.hypot(x + 12, z + 13) < 11.3) continue; land.push(new V3(x, -0.5, z)); wet.push(true); } }
  while (land.length < N) { const q = sh(TM - 10 + r() * 9, -8 + r() * 6.5); land.push(new V3(q[0], 0.03, q[1])); wet.push(false); }
  // 出どころ：桜島のうしろ（24 のカメラから山に隠れる所）。先頭の数個は、おわりの浜に浮かんでいたちょうちんそのもの
  const lans24 = w.end24Lans || [], moon = w.end24Moon, n24 = lans24.length;
  const start = [], cA = [], cB = [], dA = [], dB = [], ph = [];
  const order = slot.map((p, i) => i).sort((a, b) => slot[b].x - slot[a].x), rank = []; order.forEach((i, k) => { rank[i] = k / N; });
  for (let i = 0; i < N; i++) {
    const a = (r() - 0.5) * 5, s0 = new V3(1.8 + 0.954 * a, 0.3 + r() * 1.6, -24.7 + 0.304 * a + (r() - 0.5) * 2); start.push(s0);
    cA.push(new V3((s0.x + slot[i].x) / 2 + (r() - 0.5) * 6, Math.max(s0.y, slot[i].y) + 3 + r() * 5, (s0.z + slot[i].z) / 2 + (r() - 0.5) * 8));
    cB.push(new V3(land[i].x + (slot[i].x - land[i].x) * 0.22, slot[i].y * 0.55 + 3, land[i].z + (slot[i].z - land[i].z) * 0.3));
    dA.push(i < n24 ? 0.02 * i : 0.05 + 0.45 * (0.55 * rank[i] + 0.45 * r())); dB.push(0.3 * r()); ph.push(r() * TAU);
  }
  const R0 = 0.16;
  const lanGeo = (() => { const col = (g, c) => { const n = g.attributes.position.count, a = new Float32Array(n * 3), k = new THREE.Color(c); for (let i = 0; i < n; i++) a.set([k.r, k.g, k.b], i * 3); g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g; };
    return mergeGeometries([col(new THREE.SphereGeometry(1, low ? 8 : 12, low ? 6 : 8).scale(1, 1.25, 1), "#ffbe5c"), col(new THREE.CylinderGeometry(0.5, 0.5, 0.28, 8).translate(0, 1.3, 0), "#2a2222"), col(new THREE.CylinderGeometry(0.5, 0.5, 0.28, 8).translate(0, -1.3, 0), "#2a2222")]); })();
  const lanM = new THREE.InstancedMesh(lanGeo, new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, fog: false }), N); lanM.frustumCulled = false; gSky.add(lanM);
  const haloM = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshBasicMaterial({ color: "#ff9a3c", transparent: true, opacity: 0.13, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false }), N); haloM.frustumCulled = false; haloM.renderOrder = 2; gSky.add(haloM);
  const m4 = new THREE.Matrix4(), pv = new V3(), sv = new V3();
  const setLans = (f80, f82, t) => {
    for (let i = 0; i < N; i++) {
      let s = 1;
      if (f82 > 0) { const q = clamp01((f82 - dB[i]) / 0.66), qe = Math.pow(q, 1.7); bez2(pv, slot[i], cB[i], land[i], qe); s = lerp(1, 0.62, qe); pv.y += qe * s * R0 * 1.4 + (wet[i] ? 0.035 * Math.sin(TAU * t / 4 + ph[i]) * qe : 0); }
      else {
        const q = smooth(clamp01((f80 - dA[i]) / 0.45));
        if (i < n24) { const l = lans24[i]; sv.set(l.position.x, (l.userData.y0 ?? l.position.y) + 0.25 * Math.sin(TAU * t / (6 + (i % 4)) + i), l.position.z); s = lerp(0.14 / R0, 1, q); } else { sv.copy(start[i]); s = lerp(0.5, 1, q); }
        bez2(pv, sv, cA[i], slot[i], q); pv.y += 0.06 * Math.sin(TAU * t / 5 + ph[i]) * q;
      }
      s *= R0; m4.makeScale(s, s, s).setPosition(pv.x, pv.y, pv.z); lanM.setMatrixAt(i, m4);
      s *= 2.5; m4.makeScale(s, s, s).setPosition(pv.x, pv.y, pv.z); haloM.setMatrixAt(i, m4);
    }
    lanM.instanceMatrix.needsUpdate = true; haloM.instanceMatrix.needsUpdate = true;
  };
  // 月：「0」の穴に収まる形と場所
  const MOON0 = new V3(-21, 16, -46), MOON1 = new V3(DX[2], DY, DZ - 1.6), MS0 = new V3(2.6, 2.6, 2.6), MS1 = new V3(2.02, 3.92, 2.02);

  // ドローン2機と横断幕。止まる場所は 630 の下（カメラから 24m 先）。来る前は右へ 45m 先の空で待っている（24・80 の画面の外）
  const BW = 15.1, BH = 1.65, BX = -13.34, BY = 8.95, BZ = -25.8;
  const rig = grp(gSky, BX, BY, BZ), cloth = grp(rig, 0, BH / 2 + 0.55, 0);   // cloth：上の棒を軸に少しゆれる
  { const c = document.createElement("canvas"); c.width = 2048; c.height = 224; const x = c.getContext("2d"), TXT = "Claude Duetとやり取りした回数";
    x.fillStyle = "#f3efe2"; x.fillRect(0, 0, 2048, 224); x.strokeStyle = "#3fd1c4"; x.lineWidth = 10; x.strokeRect(5, 5, 2038, 214);
    x.fillStyle = "#1e2840"; x.textAlign = "center"; x.textBaseline = "middle"; let px = 138; x.font = `700 ${px}px ${FONT}`; const tw = x.measureText(TXT).width; if (tw > 1940) { px = Math.floor(px * 1940 / tw); x.font = `700 ${px}px ${FONT}`; }
    x.fillText(TXT, 1024, 118);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const mk = (mat, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(BW, BH), mat); m.position.set(0, -BH / 2 - 0.55, z); m.rotation.y = ry; cloth.add(m); return m; };
    mk(new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, fog: false }), 0.012, 0); mk(new THREE.MeshBasicMaterial({ color: "#d8d2c0", toneMapped: false, fog: false }), -0.012, PI);
    const rod = cyl(cloth, 0.035, 0.035, BW + 0.3, M("#c3cadb", { nofog: true }), 0, 0, 0, 8); rod.rotation.z = PI / 2; rod.position.set(0, -0.55, 0); }
  const drones = [-1, 1].map(sx => {
    const d = grp(rig, sx * BW / 2, BH / 2 + 1.25, 0), body = M("#3a4152", { nofog: true, rough: 0.5 }), arm = M("#20242e", { nofog: true }), prop = M("#c3cadb", { nofog: true });
    box(d, 0.78, 0.2, 0.44, body, 0, -0.1, 0); const top = sph(d, 1, M("#59627a", { nofog: true, rough: 0.4 }), 0, 0.1, 0); top.scale.set(0.3, 0.14, 0.2);
    sph(d, 0.07, M("#101216", { nofog: true, rough: 0.2 }), 0, -0.12, 0.26);
    const rot = [];
    for (const ax of [-1, 1]) for (const az of [-1, 1]) { const a = box(d, 0.74, 0.045, 0.07, arm, ax * 0.4, 0.0, az * 0.33); a.rotation.y = -ax * az * 0.69; cyl(d, 0.06, 0.07, 0.14, arm, ax * 0.72, 0.0, az * 0.58, 10);
      const rt = grp(d, ax * 0.72, 0.17, az * 0.58); box(rt, 0.74, 0.012, 0.07, prop, 0, 0, 0); box(rt, 0.07, 0.012, 0.74, prop, 0, 0, 0);
      const bl = disc(rt, 0.38, M("#dfe6f5", { op: 0.16, basic: true, nofog: true }), 0, 0.01, 0, 20); bl.material.side = THREE.DoubleSide; rot.push(rt); }
    for (const az of [-1, 1]) { box(d, 0.6, 0.03, 0.03, arm, 0, -0.36, az * 0.2); for (const ax of [-1, 1]) box(d, 0.03, 0.26, 0.03, arm, ax * 0.22, -0.36, az * 0.2); }
    sph(d, 0.045, M("#ff4a4a", { basic: true, nofog: true }), -0.3, -0.12, 0.23); sph(d, 0.045, M("#5aff8a", { basic: true, nofog: true }), 0.3, -0.12, 0.23);
    for (const az of [-1, 1]) cyl(d, 0.012, 0.012, 0.75, prop, 0, -1.05, az * 0.1, 5);
    d.userData.rot = rot; d.userData.y0 = d.position.y; return d; });
  rig.traverse(o => { o.castShadow = false; o.receiveShadow = false; });

  // ---------------------------------------------------------------- 波打ち際（07）：砂の帯・砂の桜島・足跡・ならされた跡・寄せる波
  const gShore = w.place(-4, 0, 3, -90, { r: 1e5, smax: 1e5, only: [82, 83] });
  const SAND = new THREE.MeshStandardMaterial({ color: "#8d8676", roughness: 1, flatShading: true, side: THREE.DoubleSide, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
  const coast = [];   // 岸の線：岸壁のきわ → 北東へ → 角をゆるく曲がって北へ
  { const P1 = [-17.8, -13], DB = [-0.652, -0.758], a0 = sh(1.96, 0), b1 = [P1[0] + DB[0] * 6, P1[1] + DB[1] * 6];
    for (let t = -8.6; t < 1.95; t += 0.7) { const q = sh(t, 0); coast.push([q[0], q[1], D[0], D[1]]); }
    for (let i = 0; i <= 10; i++) { const f = i / 10, g = 1 - f, x = g * g * a0[0] + 2 * g * f * P1[0] + f * f * b1[0], z = g * g * a0[1] + 2 * g * f * P1[1] + f * f * b1[1], tx = 2 * g * (P1[0] - a0[0]) + 2 * f * (b1[0] - P1[0]), tz = 2 * g * (P1[1] - a0[1]) + 2 * f * (b1[1] - P1[1]), tl = Math.hypot(tx, tz); coast.push([x, z, tx / tl, tz / tl]); }
    for (let d = 1; d <= 13; d += 1) coast.push([b1[0] + DB[0] * d, b1[1] + DB[1] * d, DB[0], DB[1]]); }
  const ribbon = (line, rows, yOf, mat) => { const pos = [], idx = [], R = rows.length;
    line.forEach(c => rows.forEach(s => pos.push(c[0] - c[3] * s, yOf(s), c[1] + c[2] * s)));
    for (let i = 0; i < line.length - 1; i++) for (let j = 0; j < R - 1; j++) { const a = i * R + j, b = a + R; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    const ge = new THREE.BufferGeometry(); ge.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); ge.setIndex(idx); ge.computeVertexNormals();
    const m = new THREE.Mesh(ge, mat); m.receiveShadow = true; m.frustumCulled = false; return m; };
  gShore.add(ribbon(coast, [-8.6, -7, -4.5, -2, 0.5, 1.5, 2.5, 4], s => (s < -8 ? -0.02 : prof(s)), SAND));
  // 砂の桜島（初版の比喩）。本物と同じ断面を小さくしたもの
  const mount = grp(gShore, MT[0], 0.03, MT[1]);
  { const pr = [[0.01, 5.55], [0.75, 5.6], [1.25, 6.0], [1.9, 5.5], [3.0, 3.9], [4.6, 2.2], [6.4, 0.95], [8.2, 0.22], [9.3, 0.0]].map(q => new THREE.Vector2(q[0] * 0.056, q[1] * 0.068));
    const ge = new THREE.LatheGeometry(pr, 20), p = ge.attributes.position, rr = rng(77);
    for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = 1 + (rr() - 0.5) * (y > 0.02 && y < 0.36 ? 0.2 : 0.03); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k * 0.92); }
    for (let j = 0; j < pr.length; j++) p.setXYZ(20 * pr.length + j, p.getX(j), p.getY(j), p.getZ(j));   // 回した面の合わせ目（最初と最後の列）を同じ点にそろえる（寄ったときに細いすき間から向こうが見えていた）
    ge.computeVertexNormals();
    const m = new THREE.Mesh(ge, new THREE.MeshStandardMaterial({ color: "#c9ad7e", emissive: "#c9ad7e", emissiveIntensity: 0.1, roughness: 1, flatShading: true, toneMapped: false, side: THREE.DoubleSide })); m.castShadow = m.receiveShadow = true; mount.add(m); mount.userData.mat = m.material; }
  { // バケツとスコップ（砂で作った物だと分かるように）
    const bk = grp(gShore, MT[0] + 0.78, 0.03, MT[1] + 0.42); const b = cyl(bk, 0.085, 0.065, 0.15, M("#e0523f", { rough: 0.6 }), 0, 0, 0, 14); b.material.side = THREE.DoubleSide; cyl(bk, 0.07, 0.07, 0.01, "#a8997a", 0, 0.125, 0, 14);
    const sv2 = grp(gShore, MT[0] + 0.58, 0.045, MT[1] + 0.62, 0.7); const hd = box(sv2, 0.07, 0.012, 0.11, "#3f8fd0", 0, 0, 0.14); hd.rotation.x = 0.12; const hs = cyl(sv2, 0.011, 0.011, 0.2, "#c9a877", 0, 0, 0, 6); hs.rotation.x = PI / 2; hs.position.set(0, 0.012, 0);
    // 足跡（作った人が右手前から歩いてきた）と、波にならされた前の山の跡
    const fm = new THREE.MeshStandardMaterial({ color: "#4d483c", roughness: 1, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 });
    for (let i = 0; i < 8; i++) { const f = i / 7, x = MT[0] + lerp(1.75, 0.72, f) + (i % 2 ? 0.07 : -0.07), z = MT[1] + lerp(2.7, 0.95, f); const d = disc(gShore, 1, fm, x, 0.034, z, 12); d.scale.set(0.05, 1, 0.1); d.rotation.y = 0.53; d.receiveShadow = false; }
    const wm = new THREE.MeshStandardMaterial({ color: "#6f6a5c", roughness: 1, flatShading: true, toneMapped: false });
    [[-1.85, 0.25, 0.62], [-1.2, -1.55, 0.5], [-0.3, 2.0, 0.45]].forEach(q => { const d = sph(gShore, 1, wm, MT[0] + q[0], 0.02, MT[1] + q[1]); d.scale.set(q[2], 0.035, q[2] * 0.85); d.castShadow = false; }); }
  // ちょうちんの灯り（07 のあいだだけ点く。数は変えずに明るさだけ変える）
  const glow = new THREE.PointLight("#ffb060", 0, 0, 2); glow.position.set(MT[0] - 0.45, 0.6, MT[1] + 0.85); gShore.add(glow);
  // 波：砂の斜面にそって上がる薄い水と、先頭の白い泡
  const WT = [...Array(21)].map((_, i) => -8.7 + i * 0.6), WROW = [0, 0.22, 0.75, 1.7, 3.4];
  const waterMat = new THREE.MeshBasicMaterial({ color: "#7fa6d6", transparent: true, opacity: 0.5, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }), foamMat = new THREE.MeshBasicMaterial({ color: "#eef6ff", transparent: true, opacity: 0.92, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
  const wline = WT.map(t => { const q = sh(t, 0); return [q[0], q[1], D[0], D[1]]; });
  const water = ribbon(wline, WROW.slice(1), () => 0, waterMat), foam = ribbon(wline, WROW.slice(0, 2), () => 0, foamMat); water.receiveShadow = foam.receiveShadow = false; water.renderOrder = 3; foam.renderOrder = 4; gShore.add(water, foam);
  const setWave = (t, wv) => { const pw = water.geometry.attributes.position, pf = foam.geometry.attributes.position;
    WT.forEach((tt, i) => { const idle = 1.55 + 0.38 * Math.sin(TAU * t / 4.5) + 0.1 * Math.sin(tt * 1.1 + t * 0.9), big = -2.0 + 0.3 * Math.sin(tt * 0.9 + 1) + Math.max(0, tt - TM - 1.2) * 0.9, e = lerp(idle, big, wv);
      WROW.forEach((dr, j) => { const s = Math.min(4, e + dr), x = wline[i][0] - wline[i][3] * s, z = wline[i][1] + wline[i][2] * s, y = prof(s) + 0.012 + (j < 2 ? 0.012 + 0.02 * wv : 0);
        if (j < 2) pf.setXYZ(i * 2 + j, x, y + 0.004, z); if (j >= 1) pw.setXYZ(i * 4 + j - 1, x, y, z); }); });
    pw.needsUpdate = pf.needsUpdate = true; };

  // ---------------------------------------------------------------- 08：一周した世界の全景。各場所に小さなスライドの板、ページの順にちょうちんの道
  const gTop = w.place(0, 0, 0, 0, { r: 1e6, smax: 1e6, only: [83, 84] });
  const toW83 = new THREE.Matrix4().makeRotationX(90 * RAD).multiply(new THREE.Matrix4().makeRotationY(90 * RAD)).multiply(new THREE.Matrix4().makeScale(1 / SIG83, 1 / SIG83, 1 / SIG83)).multiply(new THREE.Matrix4().makeTranslation(-(P83[0] - 1.72 * SIG83), 0, -P83[1])).invert();   // 83 の舞台の座標 → 世界
  const topLod = [];
  // 12/19 朝：08 の文字の札（画面の左〜中央）の真うしろには、スライドの板もちょうちんも置かない（背景はあくまで背景。札の後ろは静かに、道は札の外を通る）
  const M83 = toW83.clone().invert(), _b = new V3();
  const behind = (p, mg = 0) => { _b.copy(p).applyMatrix4(M83); const k = 6 / Math.max(0.5, 6 - _b.z), x = _b.x * k, y = 1.72 + (_b.y - 1.72) * k; return x > -2.05 - mg && x < 1.95 + mg && y > 0.42 - mg && y < 3.3 + mg; };
  { const seen = [], pts = [], frame = M("#1e2840", { nofog: true }), face = M("#eef1f8", { e: 0.85, nofog: true }), ink = M("#4b5778", { nofog: true }), ACC = ["#ff8a3d", "#3fd1c4", "#ffd23f", "#e6247d", "#58b7e8"];
    for (const id of w.pages) { const a = w.A[id]; if (id >= 60 || seen.includes(id) || !a || a.map || a.p.y < -5 || a.p.y > 12 || Math.abs(a.p.x - 15) > 75 || Math.abs(a.p.z + 5) > 110) continue; seen.push(id);
      const q = new V3(a.p.x, a.p.y + 3.4, a.p.z); let guard = 0; while (pts.some(o => Math.hypot(o.x - q.x, o.z - q.z) < 5.5) && guard++ < 12) q.z += 6;
      pts.push(q); if (behind(q, 0.25)) continue; const b = grp(gTop, q.x, q.y, q.z); b.rotation.order = "YXZ"; b.rotation.set(-1.25, -PI / 2, 0);   /* 真上から見るので、板は空のほうへ寝かせる */
      box(b, 4.6, 2.75, 0.08, frame, 0, -1.375, -0.05); box(b, 4.3, 2.45, 0.06, face, 0, -1.225, 0); box(b, 2.3, 0.3, 0.02, M(ACC[seen.length % ACC.length], { e: 0.5, nofog: true }), -0.8, 0.55, 0.035); box(b, 1.5, 0.16, 0.02, ink, -1.2, 0.2, 0.035); box(b, 1.9, 0.16, 0.02, ink, -1.0, -0.1, 0.035); box(b, 1.5, 1.0, 0.02, ink, 1.15, -0.85, 0.035);
      const pole = cyl(gTop, 0.05, 0.05, 2.2, frame, q.x, q.y - 3.4, q.z, 6); b.traverse(o => { o.castShadow = false; }); pole.castShadow = false; topLod.push(b, pole); }
    // ちょうちんの道（ページの順）。最後は、おわりの浜から手前（カメラの右下）へ続く
    const step = low ? 11 : 6.5, dotM = M("#ff9a2e", { e: 1.2, nofog: true }), put0 = (p, rad) => { const d = sph(gTop, rad * 0.62, dotM, p.x, p.y, p.z); d.castShadow = false; return d; }   /* 真上から見るので、道しるべは丸い灯りの点（ちょうちんは上から見ると黒いふたが目玉に見えた） */, put = (p, rad) => behind(p, 0.1) ? gTop : put0(p, rad);
    for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], d = a.distanceTo(b), n = Math.max(1, Math.round(d / step)); for (let j = 1; j < n; j++) { const f = j / n, p = a.clone().lerp(b, f); p.y += Math.sin(PI * f) * Math.min(5, d * 0.1) - 0.4; { const o = put(p, 0.75); if (o !== gTop) topLod.push(o); } } }



  }
  topLod.forEach(o => { o.userData.s0 = o.scale.clone(); });
  w.lods.push(sig => { const k = Math.max(1e-4, smooth((sig - 3) / 5)); for (const o of topLod) o.scale.copy(o.userData.s0).multiplyScalar(k); });

  // ---------------------------------------------------------------- つなぎ
  FX["24>80"] = { dur: 1500, hop: 0, flat: true, linear: true, keepItems: [24] };
  FX["80>81"] = { dur: 1500, hop: 0, flat: true };
  FX["81>82"] = { dur: 1200, hop: 0, flat: true };
  // 82>83（12/19 作り直し）：砂の桜島を画面に入れたまま、カメラが真上へ上がり、上がりながら下を向く。砂には寄らない。上がるほど朝になる（空と光は m0・m1 で夜→朝）
  const XA = new V3(1, 0, 0), YA = new V3(0, 1, 0), _e0 = new V3(), _e1 = new V3(), _d = new V3();
  const eyeOf = (S, out) => out.copy(EYE).sub(S.o).applyAxisAngle(XA, -S.pitch).applyAxisAngle(YA, S.yaw).multiplyScalar(S.sig).add(S.p);
  const MTW = L(MT[0], 0.12, MT[1]);   // 砂の桜島（世界の座標）
  FX["82>83"] = { dur: 1500, hop: 0, flat: true, m0: 0.12, m1: 0.7, uiWorld: 1, uiFade: [0.72, 0.97, 0.03, 0.3], keepDur: true,
    cam: (S, e, W, tr) => { const A0 = tr.SA, B0 = tr.SB; eyeOf(A0, _e0); eyeOf(B0, _e1);
      const up = e, side = e * e * (0.4 + 0.6 * e);   // 先に上がり、上がりきるころに全景の真ん中の上へ寄る（山なりではなく、ほぼ真上）
      _d.set(lerp(_e0.x, _e1.x, side), _e0.y + (_e1.y - _e0.y) * up * up * (3 - 2 * up) * 0.5 + (_e1.y - _e0.y) * up * 0.5, lerp(_e0.z, _e1.z, side));
      const look = Math.atan2(_d.y - MTW.y, Math.max(1e-3, MTW.x - _d.x));   // 砂の桜島を見つづける見下ろしの角度
      S.yaw = A0.yaw; S.pitch = lerp(lerp(A0.pitch, look, smooth(e / 0.25)), B0.pitch, smooth((e - 0.3) / 0.7));
      S.sig = Math.exp(lerp(Math.log(A0.sig), Math.log(B0.sig), e)); S.o.copy(A0.o).lerp(B0.o, e); S.hz = lerp(A0.hz, B0.hz, e); S.sway = 0;
      _e0.copy(EYE).sub(S.o).applyAxisAngle(XA, -S.pitch).applyAxisAngle(YA, S.yaw).multiplyScalar(S.sig); S.p.copy(_d).sub(_e0); } };

  // ---------------------------------------------------------------- いまどのページ（どのつなぎの途中）かから、物の状態を決める。戻るときは同じ動きの逆
  // 空の上の場所（雲・気球：高さ 40m と 70m）は、07→08・08・08→09 のあいだ描かない（上がるカメラの道と、真上からの全景の浜にかぶる）
  const SKY = [[-8, -13], [28.5, 10]], skyPl = () => w.places.filter(pl => SKY.some(q => Math.abs(pl.g.position.x - q[0]) < 0.01 && Math.abs(pl.g.position.z - q[1]) < 0.01));
  w.cmxHide83 = () => { for (const pl of skyPl()) pl.g.visible = false; };
  let dirty = false;
  w.idles.push(t => {
    const tr = w.tr, key = tr ? tr.F + ">" + tr.T : "", u = w.u ?? 0, id = w.id;
    let f80 = 1, f82 = 1, fD = 1, fX = 1, wv = 0, moonOn = 0, act = true, lit = 0;
    if (key === "24>80") { f80 = u; f82 = 0; fD = 0; fX = 0; moonOn = 1; }
    else if (key === "80>81") { f82 = 0; fD = outCubic(u); fX = 0; moonOn = 1; }
    else if (key === "81>82") { f82 = u; fX = u * u; moonOn = 1; lit = smooth((u - 0.5) / 0.5); }
    else if (key === "82>83") { moonOn = u < 0.75 ? 1 : 0; lit = 1 - smooth(u / 0.8); }
    else if (tr) { act = tr.F === 83 || tr.T === 83; }
    else if (id === 80) { f82 = 0; fD = 0; fX = 0; moonOn = 1; } else if (id === 81) { f82 = 0; fX = 0; moonOn = 1; } else if (id === 82) { moonOn = 1; lit = 1; } else if (id !== 83) act = false;
    if (!act) { if (dirty) { dirty = false; if (moon) { moon.position.x = MOON0.x; moon.position.z = MOON0.z; } const p = w.pres[24]; w.pres[24] = NaN; w.setP(24, p ?? 0); } return; }
    dirty = true;
    if (key === "82>83" || key === "83>84" || (!tr && id === 83)) w.cmxHide83();
    setLans(f80, f82, t);
    // 月とおわりの浜のちょうちん（24 の持ち物）を借りる
    if (moon) { const k = smooth((f80 - 0.12) / 0.75) * (1 - smooth(f82 / 0.5)); moon.visible = moonOn > 0; moon.position.lerpVectors(MOON0, MOON1, k); moon.scale.lerpVectors(MS0, MS1, k); }
    const own = key === "24>80" && u < 0.004; for (const l of lans24) l.visible = own;
    if (own) { m4.makeScale(0, 0, 0); for (let i = 0; i < n24; i++) { lanM.setMatrixAt(i, m4); haloM.setMatrixAt(i, m4); } }
    // ドローンと横断幕（右から来て、630 の下で止まる。来るあいだは前のめり。07 へ降りるあいだに、そのまま左へ飛び去る）
    rig.visible = moonOn > 0;   // 08 では砂の幕の裏で片づける（全景や 09 への遷移に写り込ませない）
    const sp = 1 - fD; rig.position.x = BX + 45 * sp - 60 * fX; rig.position.y = BY + 0.06 * Math.sin(TAU * t / 3.3) + 1.2 * sp * sp;
    cloth.rotation.x = 0.035 * Math.sin(TAU * t / 2.7);
    drones.forEach((d, i) => { d.rotation.z = (fD > 0 ? 0.32 * sp : 0) + 0.3 * Math.sin(PI * Math.min(1, fX * 1.6)); d.position.y = d.userData.y0 + 0.03 * Math.sin(TAU * t / 1.9 + i * 2); d.userData.rot.forEach((q, j) => { q.rotation.y = t * 38 * (j % 2 ? 1 : -1); }); });
    // 波と灯り
    if (gShore.visible) { setWave(t, wv); mount.scale.y = 1 - 0.2 * smooth((wv - 0.55) / 0.45); }
    glow.intensity = 2.6 * lit;
  });
}

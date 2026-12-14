// 登壇者のうしろの世界（背景セット）と、ページ間のつなぎ。
// 文字・数字・ロゴは一切置かない（文言は台本から world.js が別に描く）。図形と色と動きだけ。
// 座標は舞台（root）。原点＝登壇者の足もと、+z＝客席。ここで置くものは z ≤ -0.6（登壇者より奥）。
// つなぎのあいだだけ、セット全体が横や縦に滑って x・y の範囲を一時的に出る。
import "./order.js";
import * as THREE from "three";
import { DEEP, LOOK, SLAB, litMaterial } from "./look.js";
import { SplatMesh } from "@sparkjsdev/spark";

// ---------------------------------------------------------------- 小道具
const V3 = THREE.Vector3;
/* 11/29 本人「背景の3Dやスキャンが小さすぎてよく見えない」：横の画面では背景をこの倍率で大きく（見せたい物が文字や投稿にかかるときは guardKeeps が縮める） */
const BIG_L = 1.35;
/* 登壇者の頭の上の枠の下はし（画面の -1..1 で、頭のてっぺんからどれだけ下げるか）。12/1 物を肩の高さまで下げて、上に寄りすぎないように */
const SHOULDER = 0.3;
const PI = Math.PI, TAU = PI * 2;
const clamp01 = x => Math.max(0, Math.min(1, x));
const lerp = (a, b, u) => a + (b - a) * u;
const outBack = (u, s = 1.5) => 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2);
const outCubic = u => 1 - Math.pow(1 - u, 3);
const inCubic = u => u * u * u;
const inOut = u => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const smooth = x => { x = clamp01(x); return x * x * (3 - 2 * x); };
const bell = u => Math.sin(PI * clamp01(u));
function rng(seed) { let s = (seed * 7919 + 13) % 233280; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }

// 投影のカメラ（位置 0,1.72,6）から見て、点 p を z=zp の面へ写す
const CAM = new V3(0, 1.72, 6);
function proj(p, zp) { const k = (CAM.z - zp) / (CAM.z - p.z); return new V3(p.x * k, CAM.y + (p.y - CAM.y) * k, zp); }

// 共有の形
const GEO = new Map();
function geo(key, mk) { let g = GEO.get(key); if (!g) GEO.set(key, g = mk()); return g; }
const LIGHT = new V3(0.5, 0.75, 0.6).normalize();
// 面ごとに明るさを焼き込む（照明なしで立体に見せる）
function shade(g) {
  if (g.index) g = g.toNonIndexed();
  g.computeVertexNormals();
  const n = g.attributes.normal, c = new Float32Array(n.count * 3);
  for (let i = 0; i < n.count; i++) {
    const d = n.getX(i) * LIGHT.x + n.getY(i) * LIGHT.y + n.getZ(i) * LIGHT.z;
    c.fill(0.6 + 0.4 * clamp01(d * 0.5 + 0.5), i * 3, i * 3 + 3);
  }
  g.setAttribute("color", new THREE.BufferAttribute(c, 3));
  return g;
}
function shapeOf(pts) { const s = new THREE.Shape(); pts.forEach((p, i) => (i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1]))); s.closePath(); return s; }
function rrect(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2; r = Math.min(r, w / 2, h / 2);
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -PI / 2, 0, false);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, PI / 2, false);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, PI / 2, PI, false);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, PI, PI * 1.5, false);
  return s;
}
// 上の辺が波になった帯
function waveBand(w, h, amp, waves, ph = 0) {
  const pts = [[-w / 2, -h / 2], [w / 2, -h / 2]], n = 48;
  for (let i = n; i >= 0; i--) { const u = i / n; pts.push([-w / 2 + w * u, h / 2 + Math.sin(u * waves * TAU + ph) * amp]); }
  return shapeOf(pts);
}
function quad(a, c, b, u) { const v = 1 - u; return [v * v * a[0] + 2 * v * u * c[0] + u * u * b[0], v * v * a[1] + 2 * v * u * c[1] + u * u * b[1]]; }


// 立体の案（look=toon / clay）では、平らな形にも厚みをつける（光る形・半透明は平らのまま）
const thick = (o = {}) => DEEP && !o.add && (o.opacity ?? 1) >= 0.99;
function slab(shape, seg, bevel) {
  const b = bevel ? 0.014 : 0;
  const g = new THREE.ExtrudeGeometry(shape, { depth: SLAB - b * 2, curveSegments: seg, bevelEnabled: bevel, bevelThickness: b, bevelSize: b * 0.7, bevelSegments: 2 });
  g.translate(0, 0, -SLAB / 2 + b); return g;
}
function ringShape(k, a0, len) {
  const s = new THREE.Shape();
  if (len >= TAU - 1e-4) { s.absarc(0, 0, 1, 0, TAU, false); const h = new THREE.Path(); h.absarc(0, 0, Math.max(k, 1e-3), 0, TAU, true); s.holes.push(h); }
  else { s.absarc(0, 0, 1, a0, a0 + len, false); s.absarc(0, 0, Math.max(k, 1e-3), a0 + len, a0, true); s.closePath(); }
  return s;
}

// ---------------------------------------------------------------- 1つのセット
class SetCtx {
  constructor(k, pal, low) {
    this.k = k; this.pal = pal; this.low = low;
    this.nv = false;                     // 写真と文字を大きく置く型（背景の主役は写真の横の細い場所にまとめる）
    this.group = new THREE.Group(); this.group.visible = false;
    this.parts = []; this.mats = []; this.matMap = new Map(); this.idle = [];
    this.focus = new V3(0, 2.4, -4);     // 出ていくときの中心（次の世界へ変わる物）
    this.focusIn = null;                 // 入ってくるときの中心
    this.exit = null;                    // 出ていくときだけの動き (u 0..1)
    this.floorM = null; this.tIn = 0; this._a = -1; this._p = -1;
  }
  m(col, o = {}) {
    const key = col + "|" + (o.shaded ? 1 : 0) + "|" + (o.opacity ?? 1) + "|" + (o.add ? 1 : 0);
    let mat = this.matMap.get(key);
    if (!mat) {
      const tr = (o.opacity ?? 1) < 1 || !!o.add;
      mat = DEEP && !o.add
        ? litMaterial({ color: col, transparent: tr, opacity: o.opacity ?? 1, fog: true, side: THREE.DoubleSide, depthWrite: !tr, toneMapped: false })
        : new THREE.MeshBasicMaterial({ color: col, vertexColors: !!o.shaded, transparent: tr, opacity: o.opacity ?? 1, fog: false, side: o.shaded ? THREE.FrontSide : THREE.DoubleSide, depthWrite: !tr, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending, toneMapped: false });
      this.reg(mat); this.matMap.set(key, mat);
    }
    return mat;
  }
  reg(mat) { mat.userData.base = mat.opacity; mat.userData.tr = mat.transparent; this.mats.push(mat); return mat; }
  own(col, o) { const m = this.m(col, o).clone(); return this.reg(m); }     // 色や濃さを個別に動かす用
  at(mesh, x, y, z) { mesh.position.set(x, y, z); return mesh; }
  pl(w, h, col, x = 0, y = 0, z = 0, rz = 0, o) { const m = new THREE.Mesh(thick(o) ? geo("plS", () => new THREE.BoxGeometry(1, 1, SLAB)) : geo("pl", () => new THREE.PlaneGeometry(1, 1)), this.m(col, o)); m.scale.set(w, h, 1); m.rotation.z = rz; return this.at(m, x, y, z); }
  ci(r, col, x = 0, y = 0, z = 0, o) { const m = new THREE.Mesh(thick(o) ? geo("ciS", () => new THREE.CylinderGeometry(1, 1, SLAB, 56).rotateX(PI / 2)) : geo("ci", () => new THREE.CircleGeometry(1, 56)), this.m(col, o)); m.scale.set(r, r, 1); return this.at(m, x, y, z); }
  rg(ri, ro, col, x = 0, y = 0, z = 0, o = {}) {
    const seg = o.seg || 64, a0 = o.a0 || 0, len = o.len ?? TAU;
    const g = thick(o)
      ? geo(`rgS${(ri / ro).toFixed(4)}|${seg}|${a0.toFixed(3)}|${len.toFixed(3)}`, () => slab(ringShape(ri / ro, a0, len), seg, false))
      : geo(`rg${(ri / ro).toFixed(4)}|${seg}|${a0.toFixed(3)}|${len.toFixed(3)}`, () => new THREE.RingGeometry(ri / ro, 1, seg, 1, a0, len));
    const m = new THREE.Mesh(g, this.m(col, o)); m.scale.set(ro, ro, 1); return this.at(m, x, y, z);
  }
  po(pts, col, x = 0, y = 0, z = 0, o) { const sh = Array.isArray(pts) ? shapeOf(pts) : pts, g = thick(o) ? slab(sh, 10, LOOK === "clay") : new THREE.ShapeGeometry(sh, 10); return this.at(new THREE.Mesh(g, this.m(col, o)), x, y, z); }
  bx(w, h, d, col, x = 0, y = 0, z = 0, o) { const m = new THREE.Mesh(geo("bx", () => shade(new THREE.BoxGeometry(1, 1, 1))), this.m(col, { shaded: true, ...o })); m.scale.set(w, h, d); return this.at(m, x, y + h / 2, z); }
  cy(rt, rb, h, col, x = 0, y = 0, z = 0, seg = 10, o) {
    const g = geo(`cy${(rt / Math.max(rb, 1e-6)).toFixed(3)}|${seg}|${rb > 0 ? 1 : 0}`, () => shade(rb > 0 ? new THREE.CylinderGeometry(rt / rb, 1, 1, seg) : new THREE.CylinderGeometry(1, 0, 1, seg)));
    const m = new THREE.Mesh(g, this.m(col, { shaded: true, ...o })); const r = rb > 0 ? rb : rt; m.scale.set(r, h, r); return this.at(m, x, y + h / 2, z);
  }
  oc(r, col, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(geo("oc", () => shade(new THREE.OctahedronGeometry(1))), this.m(col, { shaded: true })); m.scale.setScalar(r); return this.at(m, x, y, z); }
  sp(r, col, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(geo("sp", () => shade(new THREE.IcosahedronGeometry(1, 1))), this.m(col, { shaded: true })); m.scale.setScalar(r); return this.at(m, x, y, z); }
  wire(g, col, x = 0, y = 0, z = 0) {
    let mat = this.matMap.get("ln" + col);
    if (!mat) { mat = this.reg(new THREE.LineBasicMaterial({ color: col, fog: false, toneMapped: false })); this.matMap.set("ln" + col, mat); }
    return this.at(new THREE.LineSegments(new THREE.EdgesGeometry(g), mat), x, y, z);
  }
  inst(g, col, n, o) { const m = new THREE.InstancedMesh(g, this.m(col, o), n); m.frustumCulled = false; return m; }
  pts(pos, col, size, opacity = 1) {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    const mat = this.reg(new THREE.PointsMaterial({ color: col, size, transparent: true, opacity, depthWrite: false, fog: false, toneMapped: false, map: dotTex() }));
    const p = new THREE.Points(g, mat); p.frustumCulled = false; return p;
  }
  G(x, y, z, ...kids) { const g = new THREE.Group(); g.position.set(x, y, z); for (const k of kids) g.add(k); return g; }
  flat(mesh, x, z, y = 0.012) { mesh.rotation.x = -PI / 2; mesh.position.set(x, DEEP && mesh.geometry.type !== "PlaneGeometry" && mesh.geometry.type !== "CircleGeometry" && mesh.geometry.type !== "RingGeometry" && mesh.geometry.type !== "ShapeGeometry" ? y - SLAB / 2 : y, z); return mesh; }
  put(obj) { this.group.add(obj); return obj; }
  /** 本人から届いた3Dスキャン（ガウシアンスプラット .spz、上が +y）。
   *  floor/cx/cz: 読み込んだままの床の高さと中心。face: 正面をカメラに向ける回転（度）。s: 大きさ */
  //  bb: 読み込んだままの範囲 [x0,y0,z0,x1,y1,z1]（見えない箱を置き、重なりよけで読み込み前から大きさが分かるように）
  splat(url, { s = 1, x = 0, z = 0, floor = 0, cx = 0, cz = 0, face = 0, bb = null, bk = 1 } = {}) {
    if (this.low || globalThis.__NOSPLAT) return null;
    const m = new SplatMesh({ url: new URL(url, document.baseURI).href }); m.position.set(-cx, -floor, -cz);
    const turn = new THREE.Group(); turn.rotation.y = face * PI / 180; turn.add(m);
    if (bb) {
      const box = new THREE.Mesh(new THREE.BoxGeometry((bb[3] - bb[0]) * bk, (bb[4] - bb[1]) * bk, (bb[5] - bb[2]) * bk), new THREE.MeshBasicMaterial({ visible: false }));
      box.position.set(m.position.x + (bb[0] + bb[3]) / 2, m.position.y + (bb[1] + bb[4]) / 2, m.position.z + (bb[2] + bb[5]) / 2); turn.add(box);
    }
    const g = new THREE.Group(); g.add(turn); g.position.set(x, 0, z); g.scale.setScalar(s);
    (this.splats || (this.splats = [])).push(m); return g;
  }
  /** 現れ方つきで置く。from: pop / grow（下から伸びる）/ down / left / right / up */
  add(obj, from = "pop", delay = 0) {
    this.group.add(obj);
    this.parts.push({ obj, from, delay: clamp01(delay), pos: obj.position.clone(), sc: obj.scale.clone() });
    return obj;
  }
  on(fn) { this.idle.push(fn); }
  /** そのページで見せたい物（写真や文字、QRに隠れないか確かめる。k: 外形を縮めて芯だけ見る） */
  /** 写真と文字を大きく置く型のときだけ、置き場所と大きさを変える。l: 横長、p: 縦長（なければ l）。{ x, y, z, s } の一部でよい */
  alt(obj, l, p, n) { if (obj) (this.alts || (this.alts = [])).push({ obj, l, p, n, pos: obj.position.clone(), sc: obj.scale.clone() }); return obj; }
  keep(name, obj, k = 1) { if (obj) (this.keeps || (this.keeps = [])).push({ name, obj, k }); return obj; }
  /** 窓：mesh に、dk ページ先（-1 は前）の世界を映す。cam: 映すときのカメラのずれ { pos, look }。k: 0 面いっぱいに全体 / 1 のぞき窓 */
  portal(mesh, dk, { cam = null, k = 0, name = null } = {}) {
    const mat = portalMat(); mat.uniforms.k.value = k; mesh.material = mat; mesh.castShadow = false;
    (this.portals || (this.portals = [])).push({ mesh, mat, dk, cam, k, name, rt: null }); return mesh;
  }
  stage(wall, floor) {
    this.wallHex = wall; this.floorHex = floor;      // 壁と床の外側（横長・縦長の画面で見える）も同じ色で埋めるため
    this.wallM = this.put(this.pl(26, 7.8, wall, 0, 3.4, -5.4));
    // 床は客席側（投影のカメラの足もと）まで伸ばす（画面の下に暗い帯が出ないように）
    this.floorM = this.put(this.flat(this.pl(26, 12.4, floor), 0, 0.8, 0.006));
  }
  // ---- 表示のしかた
  setAlpha(a) {
    if (a === this._a) return; this._a = a;
    if (this.splats) for (const m of this.splats) m.opacity = a;
    for (const m of this.mats) { m.opacity = m.userData.base * a; const tr = m.userData.tr || a < 0.999; if (m.transparent !== tr) { m.transparent = tr; m.needsUpdate = true; } }
  }
  setPresence(p) {
    if (p === this._p) return; this._p = p;
    for (const q of this.parts) {
      const u = clamp01((p - q.delay * 0.55) / 0.45), o = q.obj;
      o.visible = u > 0.001 && !o.userData.off;
      o.position.copy(q.pos); o.scale.copy(q.sc);
      if (q.from === "pop") o.scale.multiplyScalar(Math.max(0.0001, outBack(u)));
      else if (q.from === "grow") o.scale.y = q.sc.y * Math.max(0.0001, outBack(u, 1.1));
      else { const e = 1 - outCubic(u); if (q.from === "down") o.position.y += e * 7; else if (q.from === "up") o.position.y -= e * 5; else if (q.from === "left") o.position.x -= e * 12; else if (q.from === "right") o.position.x += e * 12; }
    }
  }
  /** ox,oy: ずらし。s: fx,fy を中心にした拡大（奥行きは変えない） */
  pose({ p = 1, a = 1, ox = 0, oy = 0, s = 1, fx = 0, fy = 0, rz = 0, pv = null } = {}) {
    this.group.visible = a > 0.002;
    this.setAlpha(a); this.setPresence(p);
    // vk: 16:9 より縦長の横画面（Mac の 16:10 など）では、空いた場所が狭いぶん主役を中心に少し縮める
    const k = this.vk || 1, hx = this.hx || 0;
    this.group.scale.set(s * k, s * k, 1);
    // sx, sy: 画面の形に合わせて、背景の主役（hero）を写真と文字の横の空いた場所に寄せるずらし
    this.group.position.set(k * (fx * (1 - s) + ox) + hx * (1 - k) + (this.sx || 0), k * (fy * (1 - s) + oy) + (this.sy || 0), 0);
    this.group.rotation.z = rz;
    if (rz) {   // 画面の中の一点（pv）を中心に回す
      const cx = pv ? pv.x : 0, cy = pv ? pv.y : 2.4, dx = this.group.position.x - cx, dy = this.group.position.y - cy, cs = Math.cos(rz), sn = Math.sin(rz);
      this.group.position.set(cx + cs * dx - sn * dy, cy + sn * dx + cs * dy, 0);
    }
    this.fv = oy < 0.4;
    if (this.floorM) this.floorM.visible = this.fv && !this.noFloor && !this.bareFloor && !this.hiFloor;
  }
  hide() { this.group.visible = false; if (this.exit) this.exit(0); }
}

// 12/1 本人「ポスターがそのまま拡大して3D空間そのものになる」「レンズの中に次のシーンがもう映っている」：
// 別のページの世界を毎フレーム小さな画像に描き、それを貼る面（窓）。k=0 は面いっぱいに画面全体を縮めて映す（ポスター・モニター）、
// k=1 は画面の同じ場所をそのまま映す（のぞき窓）。寄って画面いっぱいになると k=1 になり、本物の世界とぴったり重なる
function portalMat() {
  return new THREE.ShaderMaterial({
    uniforms: { map: { value: null }, res: { value: new THREE.Vector2(1, 1) }, k: { value: 0 }, dim: { value: 1 } }, toneMapped: false, fog: false,
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: "uniform sampler2D map; uniform vec2 res; uniform float k; uniform float dim; varying vec2 vUv; void main(){ vec2 uv = mix(vUv, gl_FragCoord.xy / res, k); gl_FragColor = vec4(texture2D(map, uv).rgb * dim, 1.0);\n#include <colorspace_fragment>\n}",
  });
}

let _dot = null;
function dotTex() {
  if (_dot) return _dot;
  const c = document.createElement("canvas"); c.width = c.height = 32;
  const x = c.getContext("2d"); x.fillStyle = "#fff"; x.beginPath(); x.arc(16, 16, 14, 0, TAU); x.fill();
  _dot = new THREE.CanvasTexture(c); return _dot;
}

// ---------------------------------------------------------------- くり返し使う物
// 抽象の列島（左下から右上へ並ぶ角ばった陸）。loc(u,v) で地図の上の点を返す
// 12/1 本人「三重の位置も実際と違う。正しくやって」：本物の緯度経度の海岸線を、地図の座標 (u,v) に写す（縦は少しつぶす）
const LL = (lon, lat) => [(lon - 137.7) * 0.105, (lat - 38.0) * 0.19];
// 鹿児島県の本土（大隅半島・錦江湾・薩摩半島）。県境は北から東へ。地図ではここだけ別の面にして、次のページの県の形に変わる
const KAGO_LL = [[131.15, 31.48], [131.05, 31.42], [130.98, 31.22], [130.84, 31.06], [130.66, 31.0], [130.7, 31.22], [130.8, 31.4], [130.76, 31.52], [130.67, 31.53], [130.72, 31.6], [130.76, 31.7], [130.72, 31.75], [130.62, 31.68], [130.56, 31.6], [130.6, 31.45], [130.64, 31.3], [130.59, 31.17], [130.45, 31.22], [130.3, 31.25], [130.2, 31.3], [130.27, 31.45], [130.28, 31.58], [130.24, 31.76], [130.18, 31.96], [130.2, 32.04], [130.25, 32.12], [130.45, 32.08], [130.6, 32.1], [130.75, 32.05], [130.85, 31.95], [130.95, 31.82], [131.03, 31.68], [131.07, 31.57]];
const LAND_LL = [
  // 九州（鹿児島県の本土をのぞく）
  [[130.95, 33.95], [131.2, 33.62], [131.55, 33.68], [131.72, 33.5], [131.68, 33.3], [132.05, 33.05], [131.9, 32.8], [131.72, 32.55], [131.5, 32.2], [131.45, 31.9], [131.4, 31.55], [131.35, 31.37], [131.2, 31.45], [131.15, 31.48], [131.07, 31.57], [131.03, 31.68], [130.95, 31.82], [130.85, 31.95], [130.75, 32.05], [130.6, 32.1], [130.45, 32.08], [130.25, 32.12], [130.4, 32.2], [130.58, 32.5], [130.62, 32.68], [130.6, 32.8], [130.45, 32.98], [130.3, 33.15], [130.1, 33.1], [130.05, 32.88], [130.3, 32.8], [130.37, 32.7], [130.25, 32.58], [130.12, 32.65], [129.95, 32.78], [129.8, 32.6], [129.72, 32.85], [129.65, 33.1], [129.55, 33.35], [129.95, 33.48], [130.35, 33.62], [130.5, 33.85]],
  // 四国
  [[132.0, 33.35], [132.4, 33.55], [132.7, 33.85], [133.0, 34.08], [133.5, 34.15], [134.05, 34.35], [134.62, 34.2], [134.62, 33.95], [134.75, 33.82], [134.5, 33.6], [134.18, 33.25], [133.9, 33.52], [133.55, 33.5], [133.25, 33.3], [133.0, 32.72], [132.7, 32.9], [132.5, 33.2]],
  // 本州（紀伊半島・伊勢湾・伊豆・東京湾・房総・能登まで）
  [[130.9, 33.95], [131.25, 33.93], [131.6, 34.02], [132.2, 34.12], [132.45, 34.33], [133.2, 34.38], [133.95, 34.58], [134.7, 34.75], [135.2, 34.67], [135.42, 34.6], [135.15, 34.25], [135.12, 33.9], [135.38, 33.65], [135.77, 33.45], [136.0, 33.7], [136.2, 34.05], [136.85, 34.3], [136.7, 34.5], [136.52, 34.7], [136.65, 34.98], [136.85, 35.05], [136.92, 34.72], [137.03, 34.58], [137.7, 34.68], [138.22, 34.6], [138.4, 34.95], [138.75, 34.65], [138.9, 35.05], [139.15, 35.25], [139.62, 35.15], [139.65, 35.45], [139.82, 35.66], [140.1, 35.58], [139.85, 34.92], [140.4, 35.15], [140.85, 35.72], [140.6, 36.4], [140.95, 37.0], [141.03, 38.25], [141.5, 38.35], [141.95, 39.4], [141.55, 40.5], [141.45, 41.4], [140.9, 41.52], [140.65, 41.15], [140.35, 41.25], [139.95, 40.65], [140.05, 39.75], [139.7, 39.95], [139.85, 38.95], [139.45, 38.4], [139.05, 37.92], [138.55, 37.38], [138.25, 37.17], [137.3, 36.78], [137.35, 37.48], [136.75, 37.28], [136.65, 36.6], [136.1, 36.2], [136.0, 35.65], [135.35, 35.5], [135.2, 35.75], [134.2, 35.55], [133.05, 35.55], [132.65, 35.42], [132.05, 34.9], [131.4, 34.42], [130.92, 34.3]],
  // 北海道
  [[140.75, 41.75], [140.1, 41.43], [139.85, 42.2], [140.35, 43.3], [141.0, 43.18], [141.65, 43.95], [141.7, 45.4], [142.0, 45.5], [142.6, 44.95], [144.25, 44.0], [145.3, 44.33], [145.2, 43.6], [145.8, 43.38], [144.4, 42.98], [143.25, 41.93], [141.65, 42.62], [140.97, 42.32], [140.4, 42.52], [140.58, 42.1], [141.18, 41.82]],
];
const LAND = LAND_LL.map(p => p.map(q => LL(...q))), KAGO_UV = KAGO_LL.map(q => LL(...q));
const KAGO = LL(130.56, 31.6), MIE = LL(136.51, 34.73), TOKYO = LL(139.75, 35.68), FUKUOKA = LL(130.4, 33.6), KUMAMOTO = LL(130.71, 32.8), MIYAZAKI = LL(131.42, 31.91);
function landMap(c, col, cx, cy, z, sx, sy) {
  const g = c.G(cx, cy, z);
  for (const poly of LAND) g.add(c.po(poly.map(p => [p[0] * sx, p[1] * sy]), col));
  const kg = c.po(KAGO_UV.map(p => [p[0] * sx, p[1] * sy]), col); kg.material = c.own(col); g.add(kg);
  g.userData.kago = kg;   // 鹿児島県の面（色を変えてつなぐ用）
  g.userData.loc = (u, v, dz = 0.03) => new V3(cx + u * sx, cy + v * sy, z + dz);
  return g;
}
// 地図のピン（先が原点）
function pin(c, col, inner, r = 0.22) {
  return c.G(0, 0, 0, c.po([[0, 0], [-r * 0.78, r * 1.25], [r * 0.78, r * 1.25]], col), c.ci(r, col, 0, r * 1.7, 0), c.ci(r * 0.42, inner, 0, r * 1.7, 0.01));
}
// 火山（底辺の真ん中が原点）
function volcano(c, col, cap, w, h) {
  const t = 0.16;
  return c.G(0, 0, 0, c.po([[-w / 2, 0], [-w * t, h], [w * t, h], [w / 2, 0]], col), c.po([[-w * t, h], [w * t, h], [w * t * 1.35, h * 0.8], [w * 0.04, h * 0.7], [-w * 0.07, h * 0.84], [-w * t * 1.5, h * 0.74]], cap, 0, 0, 0.01));
}
// のぼり（文字なし）。根もとが原点
function nobori(c, col, tab, h = 2.6) {
  const g = c.G(0, 0, 0, c.bx(0.05, h, 0.05, tab, 0, 0, 0), c.bx(0.5, 0.04, 0.04, tab, 0.24, h - 0.08, 0));
  const flag = c.pl(0.46, h * 0.72, col, 0.28, h * 0.6, 0.01); g.add(flag);
  for (let i = 0; i < 4; i++) g.add(c.pl(0.07, 0.07, tab, 0.04, h * 0.3 + i * h * 0.2, 0.02));
  g.userData.flag = flag; return g;
}
// ちょうちん（上が原点、ぶら下がる）
function lantern(c, body, cap, r = 0.2) {
  return c.G(0, 0, 0, c.bx(0.015, 0.14, 0.015, cap, 0, -0.14, 0), c.cy(r * 0.55, r * 0.55, 0.06, cap, 0, -0.2, 0, 8), c.cy(r, r * 0.8, r * 0.7, body, 0, -0.2 - r * 0.7, 0, 8), c.cy(r * 0.8, r, r * 0.7, body, 0, -0.2 - r * 1.4, 0, 8), c.cy(r * 0.55, r * 0.55, 0.06, cap, 0, -0.26 - r * 1.4, 0, 8));
}
// テント（地面の真ん中が原点）
function tent(c, roof, leg, w = 1.8, h = 1.5) {
  const g = c.G(0, 0, 0);
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(c.bx(0.06, h, 0.06, leg, x * w / 2, 0, z * w / 2));
  const top = c.cy(0.05, w * 0.78, 0.7, roof, 0, h, 0, 4); top.rotation.y = PI / 4; g.add(top);
  g.add(c.bx(w + 0.12, 0.16, w + 0.12, leg, 0, h - 0.1, 0));
  return g;
}
// 白紙の看板（足もとが原点）
function signboard(c, w, h, face, frame, legH = 0.8) {
  return c.G(0, 0, 0, c.bx(0.07, legH + 0.1, 0.07, frame, -w * 0.32, 0, -0.03), c.bx(0.07, legH + 0.1, 0.07, frame, w * 0.32, 0, -0.03),
    c.pl(w + 0.14, h + 0.14, frame, 0, legH + h / 2, 0), c.pl(w, h, face, 0, legH + h / 2, 0.012));
}
// 柱（根もとが原点）
function pillar(c, col, trim, h, w = 0.95) {
  const g = c.G(0, 0, 0, c.bx(w * 1.35, 0.22, w * 1.35, trim, 0, 0, 0), c.bx(w, h - 0.5, w, col, 0, 0.22, 0), c.bx(w * 1.25, 0.14, w * 1.25, trim, 0, h - 0.28, 0), c.bx(w * 1.45, 0.14, w * 1.45, col, 0, h - 0.14, 0));
  return g;
}
// 輪の線路（床に寝かせる）。4つの駅。dashed: 4つ目の区間を破線に
function ringTrack(c, { cx = 0, cz = -3.2, r = 2.2, track, station, cap, dashed = false, glow = null }) {
  const g = c.G(cx, 0.015, cz); g.rotation.x = -PI / 2;
  const w = 0.18, st = [PI * 0.25, -PI * 0.25, -PI * 0.75, PI * 0.75];   // 右奥→右手前→左手前→左奥
  if (dashed) {
    g.add(c.rg(r - w, r + w, track, 0, 0, 0, { seg: 72, a0: -PI * 0.75, len: PI * 1.5 }));
    for (let i = 0; i < 7; i++) g.add(c.rg(r - w, r + w, track, 0, 0, 0, { seg: 6, a0: PI * 0.75 + (i + 0.25) * (PI / 2 / 7), len: PI / 2 / 7 * 0.5 }));
  } else g.add(c.rg(r - w, r + w, track, 0, 0, 0, { seg: 96 }));
  if (glow) g.add(c.rg(r + w + 0.08, r + w + 0.16, glow, 0, 0, 0, { seg: 96 }));
  const posts = st.map((a, i) => {
    const x = cx + Math.cos(a) * r, z = cz - Math.sin(a) * r, h = i === 1 || i === 2 ? 1.75 : 2.5;
    const p = c.G(x, 0, z, c.cy(0.34, 0.4, 0.3, station, 0, 0, 0, 12), c.cy(0.36, 0.36, 0.05, cap, 0, 0.3, 0, 12), c.bx(0.06, h, 0.06, cap, 0, 0.3, 0), c.ci(0.34, station, 0, h + 0.5, 0), c.ci(0.2, cap, 0, h + 0.5, 0.012));
    p.userData.head = p.children[4]; return p;
  });
  return { g, posts, st, r, cx, cz };
}

// ---------------------------------------------------------------- 各ページのセット
const C = { cream: "#f4ead6", ink: "#121214", white: "#f5f7f6" };
// 12/1 本人「前のページに布石として置いてある物にズームすると次のページが現れる」：M1 は [前のページの物, 次のページの物]（keep の名前）
const SPEC_ALL = [
  { pal: ["#7fe3c4", "#ffc46b", "#ff7a59"] },
  { pal: ["#1cc4e8", "#f5f7f6", "#12245a"], tr: ["IRIS"] },
  { pal: ["#ffd21f", "#151515", "#fbf7ea"], tr: ["MATCH", "トロフィー", "柱の上のトロフィー"] },
  { pal: ["#e6247d", "#4b1f8a", "#f6ead2"], tr: ["MATCH", "柱2", "鹿児島の火山"] },   // 04→05 3本の柱から引くと、鹿児島の火山の上の小さな点になる
  { pal: ["#ffb02e", "#0d2a3a", "#f4ead6"], tr: ["MATCH", "東京のピン", "大都会"] },   // 05 地理的条件
  { pal: ["#e03a2f", "#141414", "#f3e6c8"], tr: ["T3", 1, 0, { rider: "plane" }] },
  { pal: ["#2ee6ff", "#0a1433", "#f5f7f6"], tr: ["MATCH", "地図の鹿児島", "県とピン", { tint: true }] },
  { pal: ["#ff8a1f", "#16130f", "#f6ecd6"], tr: ["DIVE", "南の海", "*", { R: 16 }] },   // 08→09 12/1 本人：薩摩半島の南端の海へ寄って、潜って海中へ
  { pal: ["#12a5a5", "#ff6f59", "#f4ead6"], tr: ["DIVE", "*", "鹿児島の火山", { up: true }] },   // 09→10 12/1 本人：海中から浮かんで鹿児島の海に出て、全国の地図へ
  { pal: ["#ffcf24", "#14204f", "#f4ead6"], tr: ["CITY", "東京", "*", { R: 14 }] },   // 10→11 12/1 本人：東京にズームインして、高層ビル群の谷間を抜けて、都会のすごいイベント会場へ
  { pal: ["#6a35b8", "#ffd23f", "#141216"], tr: ["MATCH", "作りかけ2", "駅1"] },
  { pal: ["#e8452c", "#f4ead6", "#141212"], tr: ["MATCH", "駅2", "机"] },   // 12→13 ループの「学んで作る」の駅に寄ると、もくもく会の机になる
  { pal: ["#29c5e6", "#101c44", "#f4ead6"], tr: ["MATCH", "画面", "*", { R: 7 }] },   // 12/1 本人：部屋のモニターに寄ると戦国ハロウィンが映っていて、その中へ入り込む
  { pal: ["#ff7a1a", "#3b1466", "#141014"], tr: ["NIGHT"] },   // 14→15 12/1 本人：さらに夜が更けて、怪しげな魔法陣が現れ、その中から展示のブースが出てくる
  { pal: ["#e0218a", "#f2b632", "#140a14"], tr: ["GALE"] },   // 15→16 12/1 本人：すごい強い風が吹いて全部をなぎ払い、ヨットが追い風で現れる。文字も風に乗って飛んでくる
  { pal: ["#2bd0f0", "#f5f7f6", "#10161c"], tr: ["MATCH", "帆", "丸い机", { tint: true }] },   // 16→17 ヨットの帆に寄ると、スポットライトの当たる丸い机になる
  { pal: ["#e2392e", "#f4ead6", "#151313"], tr: ["MATCH", "ルーレットの火山", "火山"] },
  { pal: ["#ffd426", "#141414", "#f5f7f6"], tr: ["T3", 1, 0, { rider: "none" }] },   // 17→18 同じ部屋の中で横へ振る
  { pal: ["#ff5fa2", "#141c4a", "#f4ead6"], tr: ["T3", 0, -1, { rider: "goggles" }] },
  { pal: ["#7fe3c4", "#0b1e30", "#f4ead6"], tr: ["LENS"] },   // 20 デバイス
  { pal: ["#58b7e8", "#e8472b", "#f4ead6"], tr: ["T4", "dusk"] },
  { pal: ["#ffd23a", "#0e1640", "#ea4b2d"], tr: ["T3", 0, 1, { rider: "none", exit: true }] },
  { pal: ["#6cc3ee", "#f4ead6", "#16181c"], tr: ["T5"] },
  { pal: ["#e6247d", "#4b1f8a", "#f2b632"], tr: ["DRIFT"] },   // 24 締め
  { pal: ["#7fe3c4", "#0f1e3c", "#f4ead6"], tr: ["T2"] },   // 25 おわり
  { pal: ["#ff6b4a", "#1a1430", "#f6ecd6"], tr: ["T3", 0, 1, { rider: "say" }] },   // 18→19 机の吹き出しが昇って、参加した人の声の世界へ   // 25 その場で次の日程を決める（12/1 台本で新しく入った18）
];

const BUILD_ALL = [
  null,

  // 1 自己紹介：大きなHMDのバイザーと丸い写真の枠
  c => {
    const [cy, wh, nv] = c.pal;
    // 12/1 本人「山の写真の開けた感じを背景に。霧島の池や山の地形を3Dで」：白鳥山から見た白紫池と、その奥の硫黄山の噴気と韓国岳を、くもり空の山の景色で（12/1 本人：大浪池ではなく白鳥山からの写真）
    c.stage("#9db3c6", "#5d5a35");
    [[-7.5, 5.6, 1.9], [-2.2, 6.3, 1.4], [3.4, 5.9, 2.2], [8.6, 6.4, 1.6]].forEach(([x, y, r], i) => {
      const cl = c.G(x, y, -5.36, c.ci(r, "#e6edf2", 0, 0, 0, { opacity: 0.55 }), c.ci(r * 0.7, "#e6edf2", r * 0.8, -0.15, 0.002, { opacity: 0.5 }), c.ci(r * 0.6, "#e6edf2", -r * 0.8, -0.2, 0.004, { opacity: 0.45 }));
      cl.scale.y = 0.42; c.add(cl, "left", 0.1 + i * 0.05);
    });
    // 奥の山並み（青くかすむ）
    c.add(c.po([[-13, 0], [-11, 1.3], [-9.2, 1.0], [-7, 2.1], [-5.1, 1.5], [-3, 1.9], [-1, 1.2], [1, 1.6], [6.5, 1.7], [8.4, 2.3], [10.5, 1.4], [13, 1.9], [13, 0]], "#7d93a8", 0, 0, -5.3), "up", 0.05);
    // 韓国岳：すそ野の広い山。頂上は平らで、火口のふちが少しのぞく
    const kara = c.G(3.6, 0, -5.15,
      c.po([[-5.4, 0], [-2.6, 2.2], [-1.1, 3.25], [-0.4, 3.45], [0.5, 3.4], [1.3, 3.15], [2.9, 2.1], [6.2, 0]], "#86705c"),
      c.po([[-0.4, 3.45], [0.5, 3.4], [1.3, 3.15], [0.9, 3.05], [0.1, 3.2], [-0.5, 3.3]], "#5e4c41", 0, 0, 0.004),
      c.po([[-2.6, 2.2], [-1.1, 3.25], [-0.4, 3.45], [-0.9, 3.1], [-2.0, 2.3], [-3.6, 1.2]], "#9a8269", 0, 0, 0.002));   // 日の当たる面
    c.add(kara, "up", 0.1);
    // 硫黄山：韓国岳のすその左に、白っぽい裸地と、立ちのぼる噴気
    c.add(c.po([[-1.6, 0], [-0.9, 0.55], [-0.1, 0.72], [0.8, 0.6], [1.5, 0]], "#c9c1a8", 1.7, 0.75, -5.0), "up", 0.12);
    const steam = [0, 1, 2, 3, 4].map(i => c.add(c.ci(0.32 + i * 0.09, "#f2f4f5", 1.2 + i * 0.32, 1.45 + i * 0.16, -4.95 + i * 0.002, { opacity: 0.62 - i * 0.08 }), "pop", 0.3 + i * 0.05));
    c.on(t => steam.forEach((m, i) => { const y0 = m.userData.y0 ?? (m.userData.y0 = m.position.y), x0 = m.userData.x0 ?? (m.userData.x0 = m.position.x); m.position.y = y0 + Math.sin(t * 0.5 + i) * 0.06; m.position.x = x0 + Math.sin(t * 0.3 + i * 1.3) * 0.05; }));
    // 手前の尾根（紅葉の茶色と常緑の緑）
    c.add(c.po([[-13, 0], [-12, 1.05], [-9.5, 1.25], [-7.4, 0.85], [-5.2, 1.15], [-2.6, 0.7], [0.4, 0.95], [2.4, 0.55], [5.2, 0.9], [7.6, 0.6], [10.4, 1.0], [13, 0.7], [13, 0]], "#9c7748", 0, 0, -4.7), "up", 0.15);
    c.add(c.po([[-13, 0], [-11, 0.55], [-8.6, 0.42], [-6, 0.62], [-3.4, 0.38], [-0.6, 0.5], [2.2, 0.3], [4.6, 0.52], [7.4, 0.36], [10, 0.58], [13, 0.4], [13, 0]], "#4f6a34", 0, 0, -4.2), "up", 0.2);
    // 白紫池：白鳥山のふもとの丸い火口湖（地面に寝かせる）
    const lake = c.flat(c.ci(1, "#6fa3b8"), 0.6, -2.6, 0.02); lake.scale.set(3.3, 1.5, 1);
    const shore = c.flat(c.ci(1, "#7a6a3e"), 0.6, -2.6, 0.014); shore.scale.set(3.75, 1.85, 1);
    const shine = c.flat(c.rg(0.82, 0.86, "#d9eef5", 0, 0, 0, { opacity: 0.6, seg: 48, a0: 0.4, len: 1.6 }), 0.6, -2.6, 0.026); shine.scale.set(3.3, 1.5, 1);
    c.add(c.G(0, 0, 0, shore, lake, shine), "pop", 0.2);
    // 池のまわりの木（紅葉）
    const trees = [];
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * TAU + 0.13 * Math.sin(i * 3.1), rx = 4.2 + 0.5 * Math.sin(i * 1.7), rz = 2.2 + 0.3 * Math.cos(i * 2.3);
      const x = 0.6 + Math.cos(a) * rx, z = -2.6 - Math.sin(a) * rz; if (z > -1.0) continue;
      const col = ["#c9822f", "#a3462e", "#3f6a3a", "#d6a23c", "#3f6a3a"][i % 5], h = 0.5 + 0.35 * ((i * 7) % 5) / 4;
      trees.push(c.add(c.cy(0, 0.22 + 0.06 * (i % 3), h, col, x, 0, z, 7), "grow", 0.3 + (i % 8) * 0.03));
    }
    const glow = c.ci(1.5, cy, 0, 0, -0.06, { opacity: 0.22, add: true });
    const lens = c.po(rrect(3.0, 1.1, 0.5), cy, 0, 0, 0.02);
    const visor = c.G(3.75, 2.75, -4.3, glow,
      c.pl(4.6, 0.34, "#0a143c", 0, 0.05, -0.02), c.po(rrect(3.6, 1.7, 0.78), wh), c.po(rrect(3.2, 1.3, 0.6), "#0a143c", 0, 0, 0.01), lens,
      c.po([[-0.3, -0.56], [0, -0.14], [0.3, -0.56]], "#0a143c", 0, 0, 0.03),
      c.pl(0.16, 0.9, wh, -0.75, 0.04, 0.04, -0.5, { opacity: 0.85 }), c.pl(0.07, 0.9, wh, -0.48, 0.04, 0.04, -0.5, { opacity: 0.85 }));
    visor.rotation.z = -0.06;
    c.add(visor, "pop", 0.25);
    const dash = c.G(0, 0, 0.02); for (let i = 0; i < 16; i++) dash.add(c.rg(1.42, 1.5, cy, 0, 0, 0, { seg: 4, a0: i * TAU / 16, len: TAU / 32 }));
    // 丸い枠の中は本人のアイコン（11/28 本人から）
    const iconTex = new THREE.TextureLoader().load("img/abricheese-icon.png"); iconTex.colorSpace = THREE.SRGBColorSpace;
    const iconMat = c.reg(new THREE.MeshBasicMaterial({ map: iconTex, transparent: true, toneMapped: false, fog: false }));
    const icon = new THREE.Mesh(new THREE.CircleGeometry(0.98, 48), iconMat); icon.position.z = DEEP ? 0.01 + SLAB / 2 + 0.015 : 0.03;
    const frame = c.G(-4.5, 2.25, -4.6, c.ci(1.3, wh), c.ci(1.08, wh, 0, 0, 0.01), icon, dash);
    c.add(frame, "pop", 0.1);
    const stand = c.add(c.G(-4.5, 0, -4.6, c.bx(0.08, 1.5, 0.08, wh, 0, 0, 0), c.bx(0.9, 0.08, 0.4, wh, 0, 0, 0)), "grow", 0.3);
    const tri = [[-2.4, 1.0, -3.2, cy], [2.2, 0.9, -2.6, wh], [-5.9, 1.4, -4, cy], [6.2, 5.2, -4.8, wh], [-2.6, 5.3, -5, cy]].map(([x, y, z, col], i) => c.add(c.oc(0.14, col, x, y, z), "pop", 0.5 + i * 0.08));
    // 写真と文字を大きく置く型：写真の横の細い場所にバイザーを置く
    c.alt(visor, { x: 3.75, y: 2.75, s: 0.52 }, { x: 4.6, y: 2.3, s: 0.36 });
    // アイコンは写真と同じ扱いでページの写真に出す（11/29 本人）。新しい型では背景の丸い枠は出さない
    c.mainHide = [stand, frame];
    c.keep("バイザー", visor);   // 机のスキャンは16.2で使うので、ここからは外した（11/29 本人）
    c.fixedL = true;   // 12/1 山の景色は動かさず、バイザーだけ登壇者の頭の上へ
    c.focus.set(3.75, 2.75, -4.3);
    c.on(t => {
      visor.position.y = (visor.userData.y0 ?? 2.75) + Math.sin(t * 0.7) * 0.07; visor.rotation.z = -0.06 + Math.sin(t * 0.45) * 0.02;
      glow.scale.setScalar(1.5 + Math.sin(t * 1.1) * 0.18); dash.rotation.z = t * 0.12;
      tri.forEach((m, i) => { m.rotation.y = t * 0.6 + i; m.position.y = m.userData.y0 ?? (m.userData.y0 = m.position.y); m.position.y = m.userData.y0 + Math.sin(t * 0.8 + i * 1.7) * 0.08; });
    });
  },

  // 2 受賞：放射の縞と、台の上の抽象トロフィー
  c => {
    const [ye, bk, wh] = c.pal;
    c.stage("#171717", "#0e0e0e");
    const fx = 3.9, fy = 3.3;
    const rays = c.G(fx, fy, -5.36); for (let i = 0; i < 12; i++) rays.add(c.rg(0, 3.7, "#2a2613", 0, 0, 0, { seg: 1, a0: i * TAU / 12, len: TAU / 24 }));
    c.put(rays);
    c.add(c.ci(2.05, ye, fx, fy, -5.3), "pop", 0);
    c.add(c.rg(2.3, 2.42, ye, fx, fy, -5.3), "pop", 0.1);
    const cupM = c.G(0, 1.25, 0, c.cy(0.34, 0.42, 0.12, "#2a2a2a", 0, 0, 0, 8), c.cy(0.07, 0.07, 0.34, "#2a2a2a", 0, 0.12, 0, 8), c.cy(0.5, 0.16, 0.62, "#2a2a2a", 0, 0.46, 0, 8), c.cy(0.54, 0.54, 0.07, wh, 0, 1.08, 0, 8));
    for (const s of [-1, 1]) cupM.add(c.rg(0.16, 0.22, "#2a2a2a", s * 0.56, 0.82, 0, { seg: 20, a0: s > 0 ? -PI / 2 : PI / 2, len: PI }));
    const gem = c.oc(0.2, wh, 0, 2.75, 0);
    const trophy = c.G(2.75, 0, -3.0, c.bx(1.0, 1.1, 1.0, wh, 0, 0, 0), c.bx(1.16, 0.15, 1.16, ye, 0, 1.1, 0), cupM, gem);
    c.add(trophy, "grow", 0.2);
    c.put(c.flat(c.ci(1.25, "#2a2613"), 2.75, -3.0));
    [[-5.9, 3.3, ye], [-4.75, 2.6, wh], [-3.6, 1.9, ye]].forEach(([x, len, col], i) => c.add(c.G(x, 6.2, -4.9, c.po([[-0.42, 0], [0.42, 0], [0.42, -len], [0, -len + 0.45], [-0.42, -len]], col)), "down", 0.15 + i * 0.12));
    [[-5.2, 0.6, 1.3], [-4.0, 0.95, 1.1], [-2.9, 0.4, 0.9]].forEach(([x, h, w], i) => c.add(c.G(x, 0, -3.6, c.bx(w, h, 0.9, i === 1 ? ye : wh, 0, 0, 0)), "grow", 0.35 + i * 0.1));
    const stars = [[1.5, 4.6, 0.2], [5.9, 4.9, 0.26], [5.6, 1.5, 0.16], [-1.9, 5.1, 0.14], [-6.3, 1.2, 0.18]].map(([x, y, r], i) => c.add(c.G(x, y, -4.8, c.pl(r * 2, r * 0.36, wh), c.pl(r * 0.36, r * 2, wh)), "pop", 0.55 + i * 0.07));
    c.keep("トロフィー", trophy);
    c.focus.set(2.75, 2.9, -3.0);
    c.on(t => {
      rays.rotation.z = t * 0.035; gem.rotation.y = t * 0.9; gem.position.y = 2.75 + Math.sin(t * 1.3) * 0.06; cupM.rotation.y = Math.sin(t * 0.4) * 0.35;
      stars.forEach((s, i) => { s.rotation.z = t * 0.3 + i; const k = 1 + Math.sin(t * 1.1 + i * 2.1) * 0.22; s.scale.set(k, k, 1); });
    });
  },

  // 3 続けるための3つ：3本の柱
  c => pillars(c, false),

  // 4.5 鹿児島の地理的条件（11/29 台本に追加）：日本列島の左下の端に鹿児島。福岡へは陸の短い線（新幹線）、東京へは長い空の弧（飛行機）
  c => {
    const [am, nv, cr] = c.pal;
    c.stage(nv, "#081c28");
    const MS = 3.1, map = c.put(landMap(c, "#1f5a6e", 0.5, 4.0, -5.36, MS, MS * 0.46)), loc = map.userData.loc;
    const K = loc(...KAGO), F = loc(...FUKUOKA), T = loc(...TOKYO);
    // 陸路の近い町（宮崎・熊本・福岡）は小さな点、鹿児島は火山と脈打つ輪
    const near = [MIYAZAKI, KUMAMOTO].map(([u, v]) => loc(u, v));
    near.forEach((n, i) => c.add(c.G(n.x, n.y, n.z, c.ci(0.08, cr)), "pop", 0.3 + i * 0.06));
    const vol = volcano(c, am, cr, 0.5, 0.32); vol.position.set(K.x, K.y - 0.06, K.z + 0.01); c.add(vol, "pop", 0.15);
    const hub = c.put(c.rg(0.82, 1, am, K.x, K.y + 0.08, K.z - 0.01)); hub.material = c.own(am, { opacity: 0.6 });
    // 福岡へ：陸の上の短い実線
    const rail = [];
    for (let i = 0; i <= 10; i++) { const u = i / 10; rail.push(c.put(c.ci(0.035, cr, K.x + (F.x - K.x) * u, K.y + 0.1 + (F.y - K.y - 0.1) * u, K.z))); }
    const PF = pin(c, cr, nv, 0.16); PF.position.copy(F); c.add(PF, "down", 0.35);
    // 東京へ：空を渡る長い点線の弧
    const q = MS / 6.3, ka = [K.x, K.y + 0.1], tb = [T.x, T.y + 0.1], cc = [(K.x + T.x) / 2 - 0.3 * q, Math.max(K.y, T.y) + 2.4 * q];
    for (let i = 1; i < 30; i++) if (i % 2) { const p = quad(ka, cc, tb, i / 30); c.put(c.ci(0.03, "#4f93a8", p[0], p[1], K.z)); }
    const PT = pin(c, am, nv, 0.22); PT.position.copy(T); c.add(PT, "down", 0.45);
    const plane = c.put(c.G(0, 0, K.z + 0.03, c.po([[0.16, 0], [-0.1, 0.06], [-0.06, 0], [-0.1, -0.06]], cr), c.po([[0.02, 0], [-0.05, 0.13], [-0.08, 0.13], [-0.04, 0]], cr), c.po([[0.02, 0], [-0.05, -0.13], [-0.08, -0.13], [-0.04, 0]], cr)));
    const train = c.put(c.pl(0.16, 0.08, am, 0, 0, K.z + 0.03));
    // 海の帯
    const waves = []; for (let i = 0; i < 5; i++) waves.push(c.put(c.flat(c.pl(2.2 + i * 0.5, 0.05, "#164a5c"), (i % 2 ? -1 : 1) * (2.4 + i * 0.7), -1.2 - i * 0.8)));
    c.keep("地図", map); c.keep("東京のピン", PT); c.keep("鹿児島の火山", vol);
    c.focus.copy(K).add(new V3(0, 0.2, 0)); c.focusIn = c.focus;
    c.hero = loc((KAGO[0] + TOKYO[0]) / 2, (KAGO[1] + TOKYO[1]) / 2 + 0.2);
    c.on((t, age) => {
      const u = (age * 0.5) % 1.4, uu = smooth(clamp01(u)); train.position.set(K.x + (F.x - K.x) * uu, K.y + 0.1 + (F.y - K.y - 0.1) * uu, K.z + 0.03); train.rotation.z = Math.atan2(F.y - K.y, F.x - K.x); train.visible = u < 1; train.scale.set(0.16 * smooth(u / 0.1) * (1 - smooth((u - 0.9) / 0.1)), 0.08, 1);
      const w = (age * 0.14) % 1.25, ww = smooth(clamp01(w)), p0 = quad(ka, cc, tb, ww), p1 = quad(ka, cc, tb, Math.min(1, ww + 0.02));
      plane.position.set(p0[0], p0[1], K.z + 0.03); plane.rotation.z = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]); plane.visible = w < 1; plane.scale.setScalar(Math.max(0.001, smooth(w / 0.08) * (1 - smooth((w - 0.92) / 0.08))));
      const pu = (t * 0.4) % 1; hub.scale.setScalar(0.3 + pu * 0.7); hub.material.opacity = (1 - pu) * 0.6 * c._a;
      PT.scale.setScalar(1 + bell((w - 1) / 0.12) * 0.25);
      waves.forEach((g, i) => { g.position.x += Math.sin(t * 0.5 + i) * 0.002; });
    });
  },

  // 4 活動の根源：遠くの角ばった大都会と白紙の看板3枚、手前に小さな鹿児島
  c => {
    const [rd, bk, cr] = c.pal;
    c.stage(rd, "#101010");
    c.add(c.ci(1.9, cr, 4.6, 1.6, -5.36), "up", 0);
    c.put(c.pl(14.6, 0.12, "#b92a22", 0, 4.9, -5.37)); c.put(c.pl(14.6, 0.3, "#b92a22", 0, 4.4, -5.37));
    const r = rng(4), sky = c.G(0, 0, -5.2);
    let x = -7.2;
    while (x < 7.2) {
      const w = 0.55 + r() * 0.75, near = Math.abs(x + w / 2) < 1.5;
      const h = near ? 2.75 : 1.3 + r() * 2.6, kind = near ? 0 : Math.floor(r() * 3);
      const pts = kind === 0 ? [[0, 0], [w, 0], [w, h], [0, h]] : kind === 1 ? [[0, 0], [w, 0], [w, h - w * 0.6], [0, h]] : [[0, 0], [w, 0], [w, h * 0.8], [w * 0.5, h], [0, h * 0.8]];
      sky.add(c.po(pts, bk, x, 0, 0));
      if (!near && r() > 0.45) for (let j = 0; j < 3; j++) sky.add(c.pl(0.1, 0.16, "#5a1a16", x + w * 0.3, 0.5 + j * 0.42, 0.01), c.pl(0.1, 0.16, "#5a1a16", x + w * 0.7, 0.5 + j * 0.42, 0.01));
      x += w + 0.04;
    }
    c.add(sky, "grow", 0.05); c.keep("大都会", sky);
    [[-4.9, 3.0, 2.3, 1.2], [3.4, 3.5, 1.9, 1.0], [5.9, 2.5, 1.5, 1.1]].forEach(([bx, by, w, h], i) => c.add(c.G(bx, by, -5.0, c.pl(0.08, 1.2, bk, -w * 0.3, -0.6, 0), c.pl(0.08, 1.2, bk, w * 0.3, -0.6, 0), c.pl(w + 0.16, h + 0.16, bk, 0, h / 2, 0.01), c.pl(w, h, cr, 0, h / 2, 0.02)), "pop", 0.3 + i * 0.12));
    // 手前の小さな鹿児島（島と火山とピン）
    const isle = c.G(-2.9, 0, -1.9, c.flat(c.po([[-0.9, -0.2], [-0.3, -0.55], [0.5, -0.4], [0.95, 0.1], [0.4, 0.5], [-0.5, 0.45]], cr), 0, 0), c.cy(0.1, 0.42, 0.42, rd, 0.2, 0.01, 0, 5), c.cy(0.12, 0.1, 0.05, cr, 0.2, 0.42, 0, 5));
    const kp = pin(c, rd, cr, 0.13); kp.position.set(-0.4, 0.05, 0.1); isle.add(kp);
    // 次のページ（三重）へ飛んでいく飛行機を、島に置いておく（12/1 本人「前のページに関連する要素を置いとく」）
    const pl = c.G(0.55, 0.32, 0.12, c.po([[0.3, 0], [-0.19, 0.1], [-0.11, 0], [-0.19, -0.1]], cr), c.po([[0.04, 0], [-0.09, 0.24], [-0.15, 0.24], [-0.07, 0]], rd, 0, 0, 0.01), c.po([[0.04, 0], [-0.09, -0.24], [-0.15, -0.24], [-0.07, 0]], rd, 0, 0, 0.01));
    pl.rotation.z = 0.35; isle.add(pl);
    c.add(isle, "pop", 0.5);
    const clouds = [[-3.2, 5.3, 1.7], [1.2, 5.6, 1.2], [5.2, 5.0, 1.5]].map(([x, y, w]) => c.put(c.G(x, y, -5.3, c.po(rrect(w, 0.22, 0.11), cr), c.po(rrect(w * 0.6, 0.22, 0.11), cr, w * 0.25, -0.26, 0))));
    c.alt(isle, { x: -3.35 });
    c.keep("手前の鹿児島", isle);
    c.focus.set(-3.3, 0.35, -1.8);
    c.on(t => { clouds.forEach((g, i) => { g.position.x = ((g.userData.x0 ?? (g.userData.x0 = g.position.x)) + t * 0.05 * (1 + i * 0.3) + 10) % 20 - 10; }); kp.position.y = 0.05 + Math.abs(Math.sin(t * 1.4)) * 0.07; });
  },

  // 5 三重で出会う：夜の海、光る点、鹿児島から来た2つの点がピンで出会う。絵はがきの枠
  c => {
    const [cy, nv, wh] = c.pal;
    c.stage("#0a1433", "#070e26");
    // 地図は、鹿児島と三重の両方が写真と文字の横の空いた場所に入る大きさに（hero を2つの真ん中に）
    const MS = 3.1, map = c.put(landMap(c, "#3358b8", 0.5, 4.0, -5.36, MS, MS * 0.46)), loc = map.userData.loc;
    const r = rng(5), sea = [];
    for (let i = 0; i < (c.low ? 60 : 150); i++) sea.push(-7 + r() * 14, 0.2 + r() * 5.6, -5.33);
    const seaP = c.put(c.pts(sea, cy, 0.07, 0.4));
    const K = loc(...KAGO), Mi = loc(...MIE);
    c.add(c.G(K.x, K.y, K.z, c.ci(0.2, wh), c.ci(0.11, "#0a1433", 0, 0, 0.01)), "pop", 0.2);
    const P = pin(c, wh, cy, 0.24); P.position.copy(Mi); c.add(P, "down", 0.3);
    const pulse = c.put(c.rg(0.86, 1, cy, Mi.x, Mi.y + 0.4, Mi.z - 0.005, { opacity: 0.8 })); pulse.material = c.own(cy, { opacity: 0.8 });
    const q = MS / 6.3, a = [K.x, K.y], b = [Mi.x, Mi.y + 0.1], c1 = [(K.x + Mi.x) / 2 - 0.4 * q, K.y + 2.9 * q], c2 = [(K.x + Mi.x) / 2 + 0.8 * q, K.y + 0.2 * q];
    for (const cc of [c1, c2]) for (let i = 1; i < 22; i++) { const q = quad(a, cc, b, i / 22); c.put(c.ci(0.035, "#3c62c4", q[0], q[1], K.z)); }
    const d1 = c.put(c.ci(0.15, cy, 0, 0, K.z + 0.02)), d2 = c.put(c.ci(0.15, wh, 0, 0, K.z + 0.02));
    const waves = []; for (let i = 0; i < 5; i++) waves.push(c.put(c.flat(c.pl(2.2 + i * 0.5, 0.05, "#1d3a8a"), (i % 2 ? -1 : 1) * (2.4 + i * 0.7), -1.2 - i * 0.8)));
    c.keep("地図", map); c.keep("三重のピン", P); c.keep("地図の鹿児島", map.userData.kago);
    c.focus.copy(Mi).add(new V3(0, 0.4, 0)); c.focusIn = c.focus;
    c.hero = loc((KAGO[0] + MIE[0]) / 2, (KAGO[1] + MIE[1]) / 2 + 0.15);
    c.on((t, age) => {
      const ph = (age % 9) / 9, s = smooth(ph / 0.42), out = 1 - smooth((ph - 0.9) / 0.1), k = Math.min(1, ph * 20) * out;
      const q1 = quad(a, c1, b, s), q2 = quad(a, c2, b, s);
      d1.position.set(q1[0], q1[1], K.z + 0.02); d2.position.set(q2[0], q2[1], K.z + 0.025); d1.scale.setScalar(0.15 * k); d2.scale.setScalar(0.15 * k);
      const pu = clamp01((ph - 0.42) / 0.4); pulse.scale.setScalar(0.3 + pu * 1.3); pulse.material.opacity = (pu > 0 ? (1 - pu) * 0.8 : 0) * c._a;
      P.scale.setScalar(1 + bell((ph - 0.42) / 0.15) * 0.25);
      seaP.material.opacity = (0.33 + Math.sin(t * 0.5) * 0.08) * c._a;
      waves.forEach((w, i) => { w.position.x += Math.sin(t * 0.5 + i) * 0.002; });
    });
  },

  // 6 第1回：県の形に3つのピンが順に灯る。大きな看板の枠
  c => {
    const [og, bk, cr] = c.pal;
    c.stage("#1d1712", "#120e0a");
    c.put(c.pl(14.6, 1.1, "#2a2018", 0, 0.55, -5.38));
    // 抽象の県：2つの半島と、あいだの湾に小さな火山の島
    // 県の大きさ：写真と文字の横の空いた場所に、上の端が切れずに入るように（S 倍）
    // 写真と文字を大きく置く型では、ずらしが端で止まるので、県そのものを右へ
    const S = c.nv ? 0.52 : 0.62, PX = c.nv ? -2.2 : -3.7, PY = c.nv ? 3.4 : 3.15;
    // 12/1 本人「地図の鹿児島がそのまま県になる」：前のページの地図と同じ、本物の県の形（大隅半島・錦江湾・薩摩半島）と桜島
    const PL = (lon, lat) => [(lon - 130.68) * 3.77, (lat - 31.57) * 4.42];
    const pref = c.G(PX, PY, -5.2, c.po(KAGO_LL.map(q => PL(...q)), og),
      c.po([[130.6, 31.57], [130.64, 31.62], [130.7, 31.62], [130.73, 31.58], [130.69, 31.54], [130.63, 31.54]].map(q => PL(...q)), bk, 0, 0, 0.01));
    pref.scale.setScalar(S); c.add(pref, "pop", 0.05);
    // 3か月連続の開催地（本人）：鹿児島市（湾の西岸、島の向かい）・日置市（その西）・国分（湾の奥）
    const pinsAt = [PL(130.53, 31.6), PL(130.38, 31.63), PL(130.77, 31.75)], rings = [];
    const pins = pinsAt.map(([x, y], i) => {
      const p = pin(c, cr, bk, 0.2); p.position.set(PX + x * S, PY + y * S, -5.15);
      if (i === 2) p.add(c.po(rrect(0.24, 0.1, 0.05), og, 0, 0.34, 0.02));
      const rgm = c.put(c.rg(0.8, 1, cr, PX + x * S, PY + y * S + 0.34, -5.17)); rgm.material = c.own(cr, { opacity: 0.7 }); rings.push(rgm);
      return c.add(p, "down", 0.3 + i * 0.12);
    });
    [[1.5, -2.2, 1.1], [6.0, -4.2, 1.5], [-6.3, -3.6, 1.3]].forEach(([x, z, h], i) => c.add(c.G(x, 0, z, c.bx(0.05, h, 0.05, cr, 0, 0, 0), c.po([[0, 0], [0.5, -0.16], [0, -0.32]], og, 0.03, h, 0)), "grow", 0.5 + i * 0.1));
    c.put(c.flat(c.pl(14.6, 0.35, og), 0, -4.6));
    // 12/1 本人「タツノオトシゴハウスがある薩摩半島の南端ぐらいの海」：次のページへはここへ寄って潜る（小さな波の輪）
    const seaAt = PL(130.5, 31.1), sea = c.G(PX + seaAt[0] * S, PY + seaAt[1] * S, -5.16, c.ci(0.11, "#1f8fb8", 0, 0, 0), c.rg(0.16, 0.19, "#7fe0f2", 0, 0, 0.003), c.rg(0.25, 0.27, "#7fe0f2", 0, 0, 0.003));
    // 12/1 本人「前のページでは関係ないので付けなくてよい。地図はピンが大事」：輪は見せず、寄る先の目印としてだけ置く
    sea.children.forEach(o => { o.visible = false; }); c.put(sea);
    c.keep("県とピン", pref); c.keep("南の海", sea, 0.4);
    c.focus.set(PX + pinsAt[2][0] * S, PY + pinsAt[2][1] * S + 0.34, -5.15);
    c.hero = new V3(PX, PY, -5.2);
    c.on((t, age) => {
      const ph = (age * 0.45) % 3;
      pins.forEach((p, i) => { const on = bell(ph - i); p.scale.setScalar(1 + on * 0.3); rings[i].scale.setScalar(0.25 + clamp01(ph - i) * 0.6); rings[i].material.opacity = (ph >= i && ph < i + 1 ? (1 - (ph - i)) * 0.7 : 0) * c._a; });
    });
  },

  // 7 タツノオトシゴXR：水の中の波の帯と泡、丸窓、まわる時計の輪
  c => {
    const [tl, co, cr] = c.pal;
    c.stage("#0b5f68", "#083f47");
    const bands = [["#0d6f78", 3.6, 0.9], ["#0f7f86", 2.3, 1.4], ["#0a505a", 0.9, 0.6]].map(([col, y, sp], i) => c.put(c.po(waveBand(14.6, 1.5, 0.16, 2.6, i * 2), col, 0, y, -5.37 + i * 0.01)));
    // 丸窓
    const port = c.G(-4.45, 2.9, -4.4, c.ci(1.65, cr), c.ci(1.32, "#083f47", 0, 0, 0.01), c.ci(1.2, tl, 0, 0, 0.02));
    for (let i = 0; i < 8; i++) port.add(c.ci(0.07, co, Math.cos(i * TAU / 8) * 1.48, Math.sin(i * TAU / 8) * 1.48, 0.02));
    // 窓の中のうず（抽象のしっぽ）
    const curl = c.G(0, -0.05, 0.03, c.rg(0.52, 0.7, co, 0.05, 0.25, 0, { seg: 32, a0: -PI * 0.3, len: PI * 1.3 }), c.rg(0.26, 0.42, co, -0.08, -0.38, 0, { seg: 32, a0: PI * 0.75, len: PI * 1.45 }), c.ci(0.2, co, 0.5, 0.66, 0), c.ci(0.07, "#083f47", 0.55, 0.7, 0.01));
    port.add(curl); c.add(c.G(0, 0, 0, port), "pop", 0.1);
    // 写真と文字を大きく置く型では、丸窓は文字のうしろに隠れてしまうので出さない（時計とブースの3Dスキャンで見せる）
    c.mainHide = [port];
    // 時計の輪（目盛りだけ、数字なし）
    const hand = c.G(0, 0, 0.03, c.pl(0.08, 0.95, co, 0, 0.42, 0)), hand2 = c.G(0, 0, 0.03, c.pl(0.1, 0.6, cr, 0, 0.26, 0));
    const clock = c.G(4.35, 3.15, -4.5, c.rg(1.28, 1.5, co), c.ci(1.28, "#083f47", 0, 0, -0.01), hand, hand2, c.ci(0.1, cr, 0, 0, 0.04));
    for (let i = 0; i < 12; i++) { const a = i * TAU / 12, m = c.pl(i % 3 ? 0.05 : 0.09, i % 3 ? 0.14 : 0.24, cr, Math.cos(a) * 1.08, Math.sin(a) * 1.08, 0.02, a - PI / 2); clock.add(m); }
    c.add(clock, "pop", 0.25);
    // 海藻とさんご
    const kelp = [[-6.4, 3.6, tl], [-5.9, 2.5, "#0f7f86"], [6.3, 3.2, tl], [5.7, 2.2, "#0f7f86"], [2.2, 1.2, tl], [-2.2, 1.0, "#0f7f86"]].map(([x, h, col], i) => c.add(c.G(x, 0, -3.9 + (i % 2) * 0.5, c.po([[-0.16, 0], [0.16, 0], [0.22, h * 0.5], [0, h], [-0.1, h * 0.5]], col)), "grow", 0.35 + i * 0.05));
    const corals = [[-3.3, -2.3], [3.0, -2.6], [5.0, -3.4]].map(([x, z], i) => c.add(c.G(x, 0, z, c.cy(0, 0.2, 0.55, co, 0, 0, 0, 5), c.cy(0, 0.15, 0.4, co, 0.26, 0, 0.05, 5), c.cy(0, 0.13, 0.34, co, -0.22, 0, 0.1, 5)), "grow", 0.5 + i * 0.06));
    // 泡（登壇者のうしろは通らない）
    const n = c.low ? 14 : 30, r = rng(7), bub = c.inst(geo("rgb", () => new THREE.RingGeometry(0.78, 1, 20)), cr, n), seed = [];
    for (let i = 0; i < n; i++) seed.push([(r() < 0.5 ? -1 : 1) * (1.5 + r() * 5), r() * 6, -1.5 - r() * 3.4, 0.05 + r() * 0.1, 0.25 + r() * 0.3]);
    c.put(bub); const mt = new THREE.Matrix4();
    // 一昨年（2024年）のXR KaigiでのXR Meetup Kagoshimaのブースを撮った3Dスキャン（11/28 本人から）。海の底に置く
    const booth = c.splat("scans/xrkaigi2024-booth-v2.spz", { s: 0.75, z: -3.4, floor: -1.08, cx: -0.13, cz: 0.24, face: 335 });
    if (booth) { c.add(booth, "pop", 0.2); c.on(t => { booth.rotation.y = Math.sin(t * 0.22) * (c.nv ? 0.16 : 0.3); }); }
    // 写真と文字を大きく置く型：写真の横の細い場所に、上に時計、下にブースの3Dスキャン（手前のさんごはブースを隠すので、横へ）
    c.alt(clock, { x: 3.35, y: 4.45, s: 0.6 }); c.alt(booth, { x: 3.15, z: -3.0, s: 0.74 / 0.75 });
    c.alt(corals[1], { x: 1.75, z: -2.4, s: 0.8 }); c.alt(corals[2], { x: 4.75, z: -3.6, s: 0.8 });
    if (c.nv) c.hero = new V3(3.2, 2.6, -3.8);
    c.keep("時計", clock); c.keep("ブースのスキャン", booth, 0.7);
    c.focus.set(3.2, 5.4, -4.2);
    c.on(t => {
      bands.forEach((b, i) => { b.position.y = [3.6, 2.3, 0.9][i] + Math.sin(t * 0.4 * (i * 0.3 + 1) + i * 2) * 0.12; b.scale.y = 1 + Math.sin(t * 0.3 + i) * 0.06; });
      hand.rotation.z = -t * 0.5; hand2.rotation.z = -t * 0.5 / 12; curl.rotation.z = Math.sin(t * 0.6) * 0.12; port.position.y = 2.9 + Math.sin(t * 0.5) * 0.05;
      kelp.forEach((k, i) => { k.rotation.z = Math.sin(t * 0.7 + i * 1.3) * 0.07; });
      seed.forEach((s, i) => { const y = (s[1] + t * s[4]) % 6.2, bk = s[3] * smooth(y / 0.5) * (1 - smooth((y - 5.6) / 0.6)); mt.makeScale(bk, bk, 1); mt.setPosition(s[0] + Math.sin(t * 0.8 + i) * 0.12, y, s[2]); bub.setMatrixAt(i, mt); });
      bub.instanceMatrix.needsUpdate = true;
    });
  },

  // 8 他地域と一緒に：各地のピンから箱が線に乗って鹿児島へ集まる。白紙の看板の列
  c => {
    const [ye, nv, cr] = c.pal;
    c.stage("#14204f", "#0c1436");
    // 写真と文字を大きく置く型：地図ごと小さくして、写真の横に全部入るように（主役は地図の真ん中）
    const N = c.nv, Q = N ? 0.62 : 1;
    const map = c.put(N ? landMap(c, "#22357c", 0.4, 3.7, -5.36, 1.4, 0.64) : landMap(c, "#22357c", 0.4, 3.0, -5.36, 6.2, 2.8)), loc = map.userData.loc;
    const K = loc(...KAGO), T = loc(...TOKYO);
    if (N) c.hero = new V3(0.4, 3.7, -5.36);
    // 12/1 本人「実際にどこと一緒にやったかを調べてピンを」：共同で開いた地域（長崎＝ぷちコンゲームジャム、大阪・福岡・出雲＝PLATEAUハッカソン、大阪・札幌＝Xグラスハッカソン）
    const from = [LL(129.87, 32.75), LL(130.4, 33.6), LL(132.75, 35.37), LL(135.5, 34.69), LL(141.35, 43.06)].map(p => loc(p[0], p[1]));
    const vol = volcano(c, ye, cr, 0.26 * Q, 0.17 * Q); vol.position.set(K.x, K.y - 0.03 * Q, K.z + 0.01); c.add(vol, "pop", 0.2);
    const hub = c.put(c.rg(0.82, 1, ye, K.x, K.y + 0.1 * Q, K.z - 0.01)); hub.material = c.own(ye, { opacity: 0.6 }); hub.userData.q = Q;
    const curves = from.map((f, i) => ({ a: [f.x, f.y], b: [K.x, K.y + 0.15 * Q], cc: [(f.x + K.x) / 2 + 0.3 * Q, Math.max(f.y, K.y) + (0.5 + (i % 3) * 0.3) * Q] }));
    curves.forEach(cv => { for (let j = 1; j < 16; j++) { const q = quad(cv.a, cv.cc, cv.b, j / 16); c.put(c.ci(0.028 * (N ? 0.8 : 1), "#5a6dc0", q[0], q[1], K.z)); } });
    from.forEach((f, i) => { const p = pin(c, cr, nv, 0.16 * Q); p.position.copy(f); c.add(p, "down", 0.25 + i * 0.05); });
    const boxes = curves.map(() => c.put(c.pl(0.2 * Q, 0.2 * Q, ye, 0, 0, K.z + 0.03, PI / 4)));
    // 白紙の看板の列
    [[2.0, -1.9, 1.15], [3.25, -2.5, 1.3], [4.5, -3.1, 1.45], [5.75, -3.7, 1.6], [-2.2, -2.0, 1.1], [-3.6, -2.7, 1.3], [-5.0, -3.4, 1.5]].forEach(([x, z, w], i) => {
      const s = signboard(c, w, w * 0.62, cr, i % 2 ? ye : "#0c1436", 0.55); s.position.set(x, 0, z); s.rotation.y = x > 0 ? -0.3 : 0.3; c.add(s, "grow", 0.4 + i * 0.06);
    });
    c.put(c.flat(c.pl(14.6, 0.25, ye), 0, -4.9));
    const tok = c.G(T.x, T.y, T.z + 0.02, c.ci(0.07 * Q, ye, 0, 0, 0), c.rg(0.11 * Q, 0.14 * Q, ye, 0, 0, 0.002)); c.add(tok, "pop", 0.35);   // 東京（次のページはここへ寄る）
    c.keep("地図", map); c.keep("鹿児島の火山", vol); c.keep("東京", tok, 0.4);
    c.focus.copy(T).add(new V3(0, 0.3, 0)); c.focusIn = new V3(K.x, K.y, K.z);
    c.on((t, age) => {
      boxes.forEach((b, i) => { const u = (age * 0.16 + i * 0.37) % 1, q = quad(curves[i].a, curves[i].cc, curves[i].b, smooth(u)); b.position.x = q[0]; b.position.y = q[1]; const k = bell(u) > 0.2 ? 1 : bell(u) * 5; b.scale.set(0.2 * k, 0.2 * k, 1); });
      const pu = (t * 0.4) % 1; hub.scale.setScalar(0.3 + pu * 0.7); hub.material.opacity = (1 - pu) * 0.6 * c._a;
    });
  },

  // 9 LODGEの持ち寄り展示：長い机に、作りかけ（半分ワイヤー）の物
  c => {
    const [pu, ye, bk] = c.pal;
    c.stage("#2a1460", "#2c1260");   // 12/1 本人「東京のすごい高層ビル群」「都会のすごいイベントがあるみたいな感じ」：夜の大都会の会場
    // 奥の壁いっぱいに高層ビル群（窓が灯る）
    { const r = rng(9), city = c.G(0, 0, -5.3); let x = -13; const wins = [];
      while (x < 13) { const w = 0.5 + r() * 0.8, h = 1.6 + r() * 3.6; city.add(c.pl(w, h, r() < 0.5 ? "#170a36" : "#1d0e44", x + w / 2, h / 2, 0)); for (let yy = 0.35; yy < h - 0.2; yy += 0.32) for (let xx = 0.12; xx < w - 0.1; xx += 0.2) if (r() < 0.42) wins.push([x + xx + 0.04, yy]); x += w + 0.03; }
      const wm = c.inst(geo("pl", () => new THREE.PlaneGeometry(1, 1)), ye, wins.length, { opacity: 0.85 }), mt = new THREE.Matrix4();
      wins.forEach(([wx, wy], i) => { mt.makeScale(0.09, 0.13, 1); mt.setPosition(wx, wy, 0.01); wm.setMatrixAt(i, mt); }); city.add(wm);
      c.add(city, "grow", 0); }
    // 空にサーチライトの光の筋（ゆっくり振れる）
    const beams = [[-4.8, 0.3], [1.2, -0.25], [5.6, 0.2]].map(([x, a0], i) => { const g = c.G(x, 0.2, -5.32), b = c.po([[-0.06, 0], [0.06, 0], [0.55, 8], [-0.55, 8]], "#c9b8ff"); b.material = c.own("#c9b8ff", { opacity: 0.16 }); g.add(b); g.rotation.z = a0; c.add(g, "up", 0.3 + i * 0.1); g.userData.a0 = a0; return g; });
    c.on(t => beams.forEach((g, i) => { g.rotation.z = g.userData.a0 + Math.sin(t * 0.35 + i * 2.1) * 0.28; }));
    c.put(c.pl(14.6, 0.5, "#3a1a78", 0, 0.25, -5.37));
    const table = c.G(0, 0, -2.8, c.bx(11.6, 0.1, 1.1, bk, 0, 0.82, 0), c.bx(11.3, 0.3, 0.9, "#221026", 0, 0.52, 0));
    for (const x of [-5.5, -1.9, 1.9, 5.5]) table.add(c.bx(0.1, 0.82, 0.9, bk, x, 0, 0));
    c.add(table, "grow", 0.05);
    const shapes = [() => new THREE.BoxGeometry(0.75, 0.75, 0.75), () => new THREE.IcosahedronGeometry(0.5, 0), () => new THREE.ConeGeometry(0.45, 0.9, 6), () => new THREE.TorusGeometry(0.36, 0.14, 6, 10), () => new THREE.OctahedronGeometry(0.5), () => new THREE.CylinderGeometry(0.35, 0.35, 0.8, 8)];
    const xs = [-5.0, -3.6, -2.2, 2.0, 3.4, 4.8], objs = xs.map((x, i) => {
      const g0 = geo("lodge" + i, shapes[i]);
      const wire = c.wire(g0, i % 2 ? ye : C.cream), solid = new THREE.Mesh(geo("lodgeS" + i, () => shade(shapes[i]())), c.m(i % 2 ? pu : ye, { shaded: true }));
      solid.scale.setScalar(0.62); wire.scale.setScalar(1.05);
      const o = c.G(x, 1.52, -2.8, wire, solid); o.userData.solid = solid;
      const base = c.add(c.G(x, 0.92, -2.8, c.cy(0.3, 0.34, 0.07, ye, 0, 0, 0, 10)), "pop", 0.3 + i * 0.06); o.userData.base = base;
      return c.add(o, "pop", 0.35 + i * 0.07);
    });
    [[-6.2, 4.3], [6.2, 3.9], [-2.6, 5.2]].forEach(([x, y], i) => c.add(c.G(x, 7.0, -4.4, c.pl(0.03, 7 - y, bk, 0, -(7 - y) / 2, 0), c.cy(0.1, 0.45, 0.4, ye, 0, -(7 - y) - 0.4, 0, 8)), "down", 0.4 + i * 0.1));
    for (let i = 0; i < 9; i++) c.put(c.po([[0, 0], [0.5, 0], [0.25, -0.42]], i % 2 ? ye : bk, 2.3 + i * 0.52, 5.95 - Math.sin(i / 8 * PI) * 0.3, -5.3));
    // 写真と文字を大きく置く型：文字の横の細い場所に入るよう、右の3つを詰めて並べる（左の3つは文字のうしろになるので出さない）
    c.mainHide = [];
    objs.forEach((o, i) => {
      if (i < 3) { c.mainHide.push(o, o.userData.base); return; }
      const x = 2.5 + (i - 3) * 0.76, n = { x: 2.62 + (i - 3) * 0.64, s: 0.64 };   // n: 16:10 は右の投稿の列にかからないよう詰める
      c.alt(o, { x, s: 0.72 }, null, n); c.alt(o.userData.base, { x, s: 0.72 }, null, n);
      c.keep("作りかけ" + (i - 2), o);
    });
    c.focus.set(3.4, 1.5, -2.8);
    c.on(t => { objs.forEach((o, i) => { o.rotation.y = t * 0.35 * (i % 2 ? 1 : -1) + i; o.rotation.x = Math.sin(t * 0.3 + i) * 0.2; o.position.y = (o.userData.y0 ?? 1.52) + Math.sin(t * 0.8 + i * 1.1) * 0.05; o.userData.solid.scale.setScalar(0.56 + Math.sin(t * 0.6 + i * 2) * 0.1); }); });
  },

  // 10 ループ：4つの駅の輪の線路（4つ目の区間は破線）、矢印が流れる
  c => {
    const [vm, cr, bk] = c.pal;
    c.stage("#191614", "#eadfc6");
    c.add(c.rg(4.3, 5.0, cr, 0, 0, -5.36, { seg: 64, a0: 0, len: PI }), "up", 0);
    for (let i = 0; i < 9; i++) c.put(c.rg(4.3, 5.0, "#191614", 0, 0, -5.355, { seg: 3, a0: PI * 0.5 + (i + 0.3) * PI * 0.5 / 9, len: PI * 0.5 / 9 * 0.45 }));
    c.add(c.rg(0, 2.2, vm, 0, 0, -5.35, { seg: 40, a0: 0, len: PI }), "up", 0.1);
    c.put(c.pl(14.6, 0.14, cr, 0, 5.75, -5.37));
    const tk = ringTrack(c, { track: bk, station: vm, cap: bk, dashed: true });
    c.add(tk.g, "pop", 0.15); tk.posts.forEach((p, i) => c.add(p, "grow", 0.35 + i * 0.1));
    const n = 10, arrows = c.inst(geo("arr", () => { const g = new THREE.ConeGeometry(0.11, 0.3, 3); g.rotateX(PI / 2); g.rotateY(PI / 2); g.scale(1, 0.25, 1); return g; }), vm, n); c.put(arrows);
    const mt = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new V3(0, 1, 0), sc = new V3(1, 1, 1), ps = new V3();
    [[-5.6, 2.2], [-6.5, 1.5], [5.4, 2.4], [6.4, 1.6]].forEach(([x, h], i) => c.add(c.G(x, 0, -4.6, c.bx(0.5, h, 0.5, i % 2 ? vm : cr, 0, 0, 0)), "grow", 0.5 + i * 0.07));
    c.keep("輪の線路", tk.g); c.keep("駅1", tk.posts[0]); c.keep("駅2", tk.posts[1]);
    c.focus.set(tk.cx + Math.cos(tk.st[1]) * tk.r, 0.5, tk.cz - Math.sin(tk.st[1]) * tk.r); c.focusIn = new V3(0, 0.6, -3.1);
    c.on(t => {
      for (let i = 0; i < n; i++) { const a = PI * 0.75 - ((i / n + t * 0.05) % 1) * TAU; ps.set(tk.cx + Math.cos(a) * tk.r, 0.05, tk.cz - Math.sin(a) * tk.r); q.setFromAxisAngle(up, a - PI / 2); mt.compose(ps, q, sc); arrows.setMatrixAt(i, mt); }
      arrows.instanceMatrix.needsUpdate = true;
      tk.posts.forEach((p, i) => { const k = 1 + bell(((t * 0.2 - i * 0.25) % 1 + 1) % 1 * 3) * 0.2; p.userData.head.scale.set(0.34 * k, 0.34 * k, 1); });
    });
  },

  // 11 もくもく会：作業机とモニター3台（画面は色だけ）
  c => {
    const [cy, nv, cr] = c.pal;
    c.stage("#122050", "#0b1538");
    const win = c.G(0, 3.9, -5.36); for (const [x, y] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) win.add(c.po(rrect(2.5, 1.5, 0.2), "#182a66", x * 1.35, y * 0.85, 0));
    c.add(win, "pop", 0);
    c.put(c.pl(14.6, 0.6, "#0e1a44", 0, 0.3, -5.37));
    const screens = [];
    const monitor = (x, w, col) => { const s = c.pl(w - 0.12, w * 0.58 - 0.12, col, 0, 0.4 + w * 0.29, 0.045); s.material = c.own(col); screens.push(s); return c.G(x, 0.98, 0, c.bx(0.3, 0.04, 0.22, cr, 0, 0, 0), c.bx(0.06, 0.4, 0.05, cr, 0, 0, -0.03), c.bx(w, w * 0.58, 0.07, cr, 0, 0.4, 0), s); };
    const desk = (x, w, kids) => { const g = c.G(x, 0, -2.6, c.bx(w, 0.09, 1.0, cr, 0, 0.89, 0), c.bx(0.09, 0.89, 0.9, "#c9bfa8", -w / 2 + 0.15, 0, 0), c.bx(0.09, 0.89, 0.9, "#c9bfa8", w / 2 - 0.15, 0, 0), ...kids); return g; };
    const d1 = desk(-3.5, 4.0, [monitor(-1.05, 1.45, cy), monitor(0.75, 1.25, "#7fe0f2"), c.bx(0.6, 0.03, 0.2, nv, -1.0, 0.98, 0.34), c.cy(0.08, 0.07, 0.16, cy, 1.65, 0.98, 0.2, 8)]);
    const lamp = c.G(1.05, 0.98, -0.1, c.cy(0.12, 0.14, 0.04, nv, 0, 0, 0, 8), c.bx(0.035, 0.6, 0.035, nv, 0, 0, 0), c.cy(0.07, 0.2, 0.22, cy, -0.12, 0.56, 0, 8));
    const d2 = desk(3.3, 3.0, [monitor(-0.35, 1.5, "#b8f0fa"), lamp, c.bx(0.6, 0.03, 0.2, nv, -0.3, 0.98, 0.34)]);
    c.add(d1, "grow", 0.1); c.add(d2, "grow", 0.2);
    // いすの背
    const chairs = [[-4.5, cy], [-2.7, cr], [3.0, cy]].map(([x, col], i) => c.add(c.G(x, 0, -1.7, c.bx(0.06, 0.55, 0.06, nv, 0, 0, 0), c.bx(0.62, 0.07, 0.5, nv, 0, 0.5, 0), c.po(rrect(0.62, 0.62, 0.16), col, 0, 1.0, 0.05)), "grow", 0.4 + i * 0.08));
    // つり下げの明かり
    const cones = [-5.2, 5.4].map((x, i) => { const beam = c.cy(0.2, 1.3, 3.4, cy, 0, -3.9, 0, 16, { opacity: 0.07, add: true }); c.add(c.G(x, 7, -3.6, c.pl(0.03, 1.6, cr, 0, -0.8, 0), c.cy(0.08, 0.36, 0.3, cr, 0, -1.9, 0, 10), beam), "down", 0.3 + i * 0.1); return beam; });
    c.put(c.flat(c.ci(1.5, "#13245c"), 0, -2.4)); c.put(c.flat(c.po(rrect(4.4, 1.5, 0.5), "#13245c"), -3.5, -1.9));
    const cols = [cy, "#7fe0f2", "#b8f0fa", "#f4ead6"].map(x => new THREE.Color(x));
    // 写真と文字を大きく置く型：写真の横の細い場所に、机を前後2列に（左の机は奥へ下げて小さく）
    c.alt(d1, { x: 3.95, z: -4.4, s: 0.55 }, null, { x: 4.05, s: 0.44 }); c.alt(d2, { x: 3.4, s: 0.68 }, null, { x: 3.55, s: 0.52 }); c.alt(chairs[2], { x: 3.3, z: -1.95, s: 0.7 }, null, { x: 3.45, s: 0.54 });
    c.mainHide = [chairs[0], chairs[1]];
    // 12/1 本人：部屋は本人の立つ床の高さに実寸で（合成した本人のうしろに部屋がある。Aura で振り返っても机が床にある）。
    // 壁の大きなモニターには戦国ハロウィンが映っていて、次のページへはこのモニターに寄って中へ入る
    c.ground = true; c.fixedL = true;
    const tvS = c.own("#3b1466");
    const tv = c.G(-2.6, 3.3, -5.25, c.bx(3.1, 1.85, 0.1, "#0a0d1a", 0, 0, 0), (() => { const m = c.pl(2.9, 1.66, "#3b1466", 0, 0, 0.056); m.material = tvS; return m; })());
    { const og = "#ff7a1a", z = 0.062;
      tv.add(c.ci(0.3, og, -0.95, 0.38, z), c.ci(0.3, "#3b1466", -0.82, 0.45, z + 0.002));            // 欠けた月
      tv.add(c.pl(2.9, 0.42, "#170a2a", 0, -0.62, z), c.pl(2.9, 0.22, "#2a0d4c", 0, -0.32, z - 0.001));   // 地面と屋根の影
      [[-0.2, 0.62, og], [0.15, 0.7, "#141014"], [0.5, 0.62, og], [0.85, 0.7, "#141014"], [1.18, 0.58, og]].forEach(([x, h, col]) => tv.add(c.pl(0.012, h + 0.08, "#f4ead6", x - 0.09, -0.41 + (h + 0.08) / 2, z + 0.002), c.pl(0.16, h, col, x, -0.41 + h / 2 + 0.06, z + 0.003)));   // のぼり
      for (let i = 0; i < 7; i++) { const u = i / 6; tv.add(c.ci(0.045, og, -1.25 + u * 2.5, 0.68 - Math.sin(u * PI) * 0.12, z + 0.004)); }   // ちょうちん
    }
    tv.scale.setScalar(0.8); c.add(tv, "pop", 0.15);
    c.keep("画面", tv); c.keep("机", d2);
    c.focus.set(3.3, 1.4, -2.6); c.focusIn = new V3(1.7, 0.5, -1.5);
    c.on(t => { tvS.color.set("#3b1466"); screens.forEach((s, i) => { const f = (t * 0.12 + i * 0.9) % cols.length, a = Math.floor(f); s.material.color.copy(cols[a]).lerp(cols[(a + 1) % cols.length], smooth(f - a)); }); });
  },

  // 12 戦国ハロウィン：のぼりの列とちょうちん、テント
  c => {
    const [og, pu, bk] = c.pal;
    c.stage("#3b1466", "#170a2a");
    const moon = c.add(c.ci(1.7, og, -4.3, 4.2, -5.36), "up", 0);
    const moonCut = c.add(c.ci(1.7, "#3b1466", -3.6, 4.5, -5.355), "up", 0.02);
    // 遠くの屋根の影（段になった台形）
    const roofs = c.G(0, 0, -5.3); [[-5.6, 2.6, 1.7], [-3.2, 1.9, 1.2], [2.9, 2.2, 1.4], [5.5, 3.0, 2.0]].forEach(([x, w, h]) => { roofs.add(c.pl(w, h, "#2a0d4c", x, h / 2, 0), c.po([[-w * 0.75, 0], [w * 0.75, 0], [w * 0.4, 0.4], [-w * 0.4, 0.4]], "#2a0d4c", x, h, 0), c.po([[-w * 0.5, 0], [w * 0.5, 0], [w * 0.22, 0.36], [-w * 0.22, 0.36]], "#2a0d4c", x, h + 0.55, 0), c.pl(w * 0.5, 0.2, "#2a0d4c", x, h + 0.47, 0)); });
    roofs.add(c.pl(14.6, 0.9, "#2a0d4c", 0, 0.45, 0)); c.add(roofs, "grow", 0.05);
    const flags = [];
    [[-1.9, -1.5], [-2.9, -2.4], [-3.9, -3.3], [-4.9, -4.2], [1.9, -1.5], [2.9, -2.4], [3.9, -3.3]].forEach(([x, z], i) => { const nb = nobori(c, i % 2 ? bk : og, i % 2 ? og : C.cream, 2.5 + (i % 3) * 0.25); nb.position.set(x, 0, z); if (x > 0) nb.scale.x = -1; flags.push(nb); c.add(nb, "grow", 0.2 + i * 0.06); });
    const tn = tent(c, og, bk, 2.0, 1.5); tn.position.set(4.7, 0, -3.9); c.add(tn, "grow", 0.3);
    tn.add(c.bx(1.9, 0.75, 0.5, "#2a0d4c", 0, 0, 0.6), c.bx(2.0, 0.06, 0.6, og, 0, 0.75, 0.6));
    // ちょうちんの列（左右の上、つるした線）
    const lans = [];
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) {
      const u = i / 4, x = s * (6.3 - u * 3.1), y = 5.6 - Math.sin(u * PI) * 0.5 - u * 0.5;
      const l = lantern(c, og, bk, 0.2); l.position.set(x, y, -4.6); lans.push(l); c.add(l, "down", 0.4 + i * 0.05);
      if (i < 4) { const x2 = s * (6.3 - (i + 1) / 4 * 3.1), y2 = 5.6 - Math.sin((i + 1) / 4 * PI) * 0.5 - (i + 1) / 4 * 0.5; c.put(c.pl(Math.hypot(x2 - x, y2 - y), 0.025, bk, (x + x2) / 2, (y + y2) / 2, -4.6, Math.atan2(y2 - y, x2 - x))); }
    }
    c.put(c.flat(c.pl(1.6, 4.8, "#231040"), 0, -3.0));
    // 戦国ハロウィンの屋外ブースを撮った3Dスキャン（11/28 本人から）。のぼりの列の奥に置く
    const scan = c.splat("scans/sengoku-halloween.spz", { s: 0.62, z: -3.9, floor: -0.53, cx: -0.17, cz: -0.41, face: 311.9, bb: [-4, -0.75, -4.5, 3.996, 3.199, 4] });
    // 12/1 本人「3Dスキャンを背景としてでっかく等身大ぐらいでババーンと全体に。回転しながら置けば多少見切れても見える」：
    // 写真と文字のうしろ一面に等身大で置き、同じ向きにゆっくり回し続ける（景色は動かさない fixedL）
    if (scan) { c.add(scan, "pop", 0.2); c.on(t => { scan.rotation.y = t * 0.12; }); }
    c.alt(scan, { x: 0.6, z: -4.6, s: 1.05 / 0.62 }); c.alt(moon, { x: 3.4, y: 4.75, s: 0.5 }); c.alt(moonCut, { x: 3.75, y: 4.9, s: 0.5 });
    c.fixedL = true;
    // 手前ののぼり2本はスキャンを隠すので出さず、残りの1本はスキャンの奥へ
    if (c.nv) { c.hero = new V3(3.2, 2.4, -4.0); c.mainHide = [tn, flags[4], flags[5]]; c.alt(flags[6], { x: 4.55, z: -4.5, s: 0.8 }); }
    c.focus.set(-4.3, 4.2, -5.3);
    c.on(t => { lans.forEach((l, i) => { l.rotation.z = Math.sin(t * 0.9 + i * 0.8) * 0.07; }); flags.forEach((f, i) => { f.userData.flag.scale.x = 0.46 * (1 + Math.sin(t * 1.2 + i) * 0.05); f.rotation.z = Math.sin(t * 0.5 + i) * 0.012; }); });
  },

  // 13 TSUKA FES：床でまわる同心の円（図形だけの抽象の魔法陣）
  c => {
    const [mg, gd, bk] = c.pal;
    c.stage("#160a16", "#0d060d");
    const wallC = c.G(0, 3.3, -5.36, c.rg(2.9, 3.0, "#3c0f2c"), c.rg(2.3, 2.38, "#3c0f2c", 0, 0, 0, { seg: 6 }), c.rg(3.4, 3.44, "#3c0f2c"));
    const wallT = c.G(0, 0, 0.005, c.rg(2.55, 2.63, "#3c0f2c", 0, 0, 0, { seg: 3 }), c.rg(2.55, 2.63, "#3c0f2c", 0, 0, 0, { seg: 3, a0: PI })); wallC.add(wallT);
    c.add(wallC, "pop", 0);
    c.put(c.pl(14.6, 0.5, mg, 0, 0.25, -5.37));
    // 床の円
    const fl = c.G(0, 0.015, -2.9); fl.rotation.x = -PI / 2;
    const r1 = c.G(0, 0, 0, c.rg(2.0, 2.12, mg), c.rg(1.78, 1.82, gd)); for (let i = 0; i < 12; i++) r1.add(c.ci(0.07, gd, Math.cos(i * TAU / 12) * 1.9, Math.sin(i * TAU / 12) * 1.9, 0.004));
    const r2 = c.G(0, 0, 0.004, c.rg(1.5, 1.58, gd, 0, 0, 0, { seg: 3 }), c.rg(1.5, 1.58, gd, 0, 0, 0, { seg: 3, a0: PI }));
    const r3 = c.G(0, 0, 0.008, c.rg(0.82, 0.9, mg, 0, 0, 0, { seg: 4 }), c.rg(0.82, 0.9, mg, 0, 0, 0, { seg: 4, a0: PI / 4 }), c.rg(0.5, 0.54, gd));
    fl.add(c.ci(2.12, "#220a1c", 0, 0, -0.004), r1, r2, r3); c.add(fl, "pop", 0.1);
    // 両わきの出展ブース
    for (const s of [-1, 1]) {
      const tn = tent(c, s < 0 ? mg : gd, bk === "#140a14" ? "#2a1228" : bk, 1.9, 1.5); tn.position.set(s * 4.6, 0, -3.8); c.add(tn, "grow", 0.25); (c.rise || (c.rise = [])).push(tn);
      tn.add(c.bx(1.8, 0.7, 0.5, "#2a1228", 0, 0, 0.6), c.bx(1.9, 0.06, 0.6, s < 0 ? gd : mg, 0, 0.7, 0.6));
      const nb = nobori(c, s < 0 ? gd : mg, "#2a1228", 2.9); nb.position.set(s * 2.9, 0, -3.2); if (s > 0) nb.scale.x = -1; c.add(nb, "grow", 0.4);
      const nb2 = nobori(c, s < 0 ? mg : gd, "#2a1228", 3.3); nb2.position.set(s * 6.3, 0, -4.4); if (s > 0) nb2.scale.x = -1; c.add(nb2, "grow", 0.45);
    }
    const gems = [[-2.2, 1.7, -2.6], [2.2, 1.9, -2.6], [-1.5, 2.4, -3.8], [1.6, 2.5, -3.8]].map(([x, y, z], i) => c.add(c.oc(0.15, i % 2 ? mg : gd, x, y, z), "pop", 0.5 + i * 0.07));
    // 今年のTSUKA FESのブースを撮った3Dスキャン（11/28 本人から）。床の円の上でゆっくり向きを変える
    const booth = c.splat("scans/tsukafes2026.spz", { s: 1.0, z: -2.9, floor: -1.29, cx: -0.06, cz: 0.21, face: 54.2, bb: [-1.344, -1.359, -1.413, 1.345, 1.6, 1.393] });
    // 12/1 本人「スカフェスも同じぐらい等身大で、左側が空いてるからそこに」：等身大で左に置き、同じ向きにゆっくり回し続ける
    if (booth) { c.add(booth, "pop", 0.2); c.on(t => { booth.rotation.y = t * 0.14; }); }
    // 写真と文字を大きく置く型：魔法陣は小さくして写真の横へ
    c.alt(booth, { x: -3.5, z: -3.4, s: 1.0 }); c.alt(fl, { x: 3.1, s: 0.5 }); c.alt(wallC, { x: 3.35, y: 3.9, s: 0.5 });
    if (c.nv) c.hero = new V3(3.2, 1.2, -2.9);
    c.keep("床の円", fl);
    if (booth) { c.rise.push(booth); c.keep("ブース", booth); }   // 前のページからのつなぎで、魔法陣の中からせり上がる物
    c.focus.set(0, 0.2, -2.9);
    c.on(t => { r1.rotation.z = t * 0.12; r2.rotation.z = -t * 0.2; r3.rotation.z = t * 0.3; wallC.rotation.z = -t * 0.03; wallT.rotation.z = t * 0.08; gems.forEach((g, i) => { g.rotation.y = t * 0.8 + i; g.position.y += Math.sin(t * 0.9 + i * 1.6) * 0.0012; }); });
  },

  // 14 AIが追い風に：全部灯った輪、風の線、線路に新しい点、大きな帆
  c => {
    const [cy, wh, bk] = c.pal;
    c.stage("#10202a", "#0b2e40");   // 12/1 本人「ヨットが追い風で」：床は海
    c.put(c.po([[-7.3, -0.5], [-2.5, -0.5], [1.5, 7.3], [-3.3, 7.3]], "#14303e", 0, 0, -5.38));
    const wv = [], rw = rng(41); for (let i = 0; i < 9; i++) { const m = c.put(c.flat(c.pl(1.2 + rw() * 2.4, 0.045, "#2b6f8a"), 0, -1.2 - rw() * 4)); wv.push([m, rw() * 20, 0.15 + rw() * 0.25]); }
    c.on(t => wv.forEach(([m, x0, sp], i) => { m.position.x = ((x0 + t * sp) % 20) - 10; m.position.y = 0.012 + 0.004 * Math.sin(t * 1.3 + i); }));
    c.put(c.po([[0.5, -0.5], [2.2, -0.5], [6.2, 7.3], [4.5, 7.3]], "#14303e", 0, 0, -5.38));
    const N = c.nv;
    const tk = ringTrack(c, { track: wh, station: cy, cap: "#0a141a", glow: cy, ...(N ? { r: 1.2, cz: -3.1 } : {}) });
    c.add(tk.g, "pop", 0.1); tk.posts.forEach((p, i) => c.add(p, "grow", 0.3 + i * 0.08));
    // 帆
    const sail = c.po([[0, 0], [2.3, 0.25], [1.9, 1.6], [1.1, 2.9], [0, 4.1]], wh), sail2 = c.po([[0, 0.3], [-1.3, 0.45], [-0.9, 1.6], [0, 3.2]], cy, -0.12, 0, 0);
    const boat = c.G(4.3, 0, -4.3, c.pl(0.09, 4.6, "#0a141a", -0.06, 2.6, -0.01), c.G(0, 0.75, 0, sail), c.G(0, 0.75, 0, sail2), c.po([[-1.9, 0.6], [2.6, 0.6], [2.0, 0], [-1.3, 0]], cy, 0, 0, 0.01), c.pl(4.2, 0.1, wh, 0.3, 0.52, 0.02));
    boat.children[1].add(c.pl(1.7, 0.16, cy, 0.95, 1.2, 0.01, -0.06));
    // 写真と文字を大きく置く型：小さくした輪のうしろに帆
    if (N) { boat.position.set(0.55, 0, -4.7); boat.scale.setScalar(0.55); c.hero = new V3(0.85, 1.45, -3.8); }
    c.add(boat, "grow", 0.2);
    // 風の線（登壇者のうしろは通らない高さだけ）
    const n = c.low ? 8 : 16, r = rng(14), wind = c.inst(geo("pl", () => new THREE.PlaneGeometry(1, 1)), wh, n, { opacity: 0.8 }), ws = []; c.put(wind);
    for (let i = 0; i < n; i++) ws.push([r() * 20, 2.5 + r() * 3.4, -3.5 - r() * 1.7, 0.8 + r() * 2.2, 0.5 + r() * 0.7, r() < 0.3 ? 0.07 : 0.03]);
    const dots = []; for (let i = 0; i < 10; i++) dots.push(c.put(c.cy(0.11, 0.11, 0.14, i % 3 ? wh : cy, 0, 0.02, 0, 8)));
    const mt = new THREE.Matrix4();
    c.keep("帆", boat); c.keep("輪の線路", tk.g);
    c.gust = [boat];   // 前のページからのつなぎで、追い風に乗って左から入ってくる物
    c.focus.set(-5.5, 3.2, -4.8); c.focusIn = new V3(0, 0.4, -3.1);
    c.on((t, age) => {
      ws.forEach((w, i) => { const x = ((w[0] + t * w[4]) % 20) - 10; mt.makeScale(w[3], w[5], 1); mt.setPosition(x, w[1], w[2]); wind.setMatrixAt(i, mt); }); wind.instanceMatrix.needsUpdate = true;
      sail.scale.x = 1 + Math.sin(t * 0.9) * 0.05; sail2.scale.x = 1 + Math.sin(t * 0.9 + 0.6) * 0.07; boat.rotation.z = Math.sin(t * 0.5) * 0.015;
      dots.forEach((d, i) => { const born = clamp01((age - 0.8 - i * 0.9) / 0.5), a = PI * 0.75 - ((i * 0.618 + t * 0.02) % 1) * TAU, k = outBack(born) * (1 + Math.sin(t * 1.5 + i) * 0.08); d.visible = born > 0; d.position.set(tk.cx + Math.cos(a) * tk.r, 0.03, tk.cz - Math.sin(a) * tk.r); d.scale.set(0.11 * k, 0.14 * k, 0.11 * k); });
    });
  },

  // 15 鹿児島を候補に：色だけのルーレットが火山の印の区画で止まる
  c => {
    const [rd, cr, bk] = c.pal;
    c.stage("#efe2c6", "#1a1616");
    c.put(c.pl(14.6, 1.0, rd, 0, 0.5, -5.37)); c.put(c.pl(14.6, 0.12, bk, 0, 1.06, -5.365));
    // 写真と文字を大きく置く型：ルーレットを小さくして、その上に小さな地図（鹿児島がルーレットの左上に来るように）
    const N = c.nv, HX = 3.45, HY = N ? 2.55 : 2.95, HS = N ? 0.47 : 0.92;
    const map = c.put(N ? landMap(c, "#e4d3ae", 2.75 - KAGO[0] * 1.2, 4.35 - KAGO[1] * 0.58, -5.36, 1.2, 0.58) : landMap(c, "#e4d3ae", -1.2, 3.3, -5.36, 5.0, 2.4)), K = map.userData.loc(...KAGO);
    const kv = N ? volcano(c, rd, bk, 0.5, 0.32) : volcano(c, rd, bk, 0.8, 0.5); kv.position.set(K.x, K.y - 0.05, K.z); c.add(kv, "pop", 0.3);
    const p0 = N ? [HX + 0.35, HY + 2.36 * HS + 0.1] : [3.0, 3.3], pc = N ? [HX + 0.4, K.y + 0.7] : [0, 5.8];
    for (let i = 0; i < 14; i++) { const q = quad(p0, pc, [K.x + 0.1, K.y + (N ? 0.4 : 0.6)], i / 13); c.put(c.ci(N ? 0.035 : 0.045, bk, q[0], q[1], K.z)); }
    const NS = 8, wheel = c.G(0, 0, 0), cols = [rd, cr, bk, cr, rd, bk, cr, bk];
    for (let i = 0; i < NS; i++) wheel.add(c.rg(0.5, 2.15, cols[i], 0, 0, 0, { seg: 8, a0: PI / 2 - PI / NS + i * TAU / NS, len: TAU / NS }));
    const mark = volcano(c, bk, cr, 0.62, 0.42); mark.position.set(0, 1.25, 0.012); wheel.add(mark);
    for (let i = 0; i < NS; i++) wheel.add(c.ci(0.06, bk, Math.cos(i * TAU / NS + PI / NS + PI / 2) * 2.02, Math.sin(i * TAU / NS + PI / NS + PI / 2) * 2.02, 0.012));
    const hubW = c.G(HX, HY, -4.5, c.ci(2.36, bk, 0, 0, -0.012), wheel, c.ci(0.5, bk, 0, 0, 0.014), c.ci(0.2, cr, 0, 0, 0.02), c.po([[-0.24, 2.62], [0.24, 2.62], [0, 2.12]], bk, 0, 0, 0.03));
    hubW.scale.setScalar(HS); c.add(hubW, "pop", 0.15);
    const SH = HY - 2.36 * HS * 0.5;
    c.add(c.G(HX, 0, -4.5, c.po([[-0.9 * HS / 0.92, 0], [0.9 * HS / 0.92, 0], [0.16, SH], [-0.16, SH]], bk, 0, 0, -0.03)), "grow", 0.1);
    [[-5.6, 1.9], [-4.8, 1.3], [1.9, 0.9]].forEach(([x, h], i) => c.add(c.G(x, 0, -3.9, c.bx(0.6, h, 0.6, i % 2 ? rd : bk, 0, 0, 0)), "grow", 0.45 + i * 0.08));
    c.keep("ルーレット", hubW); c.keep("鹿児島の火山", kv); c.keep("ルーレットの火山", mark);
    c.focus.set(3.45, 2.95, -4.5);
    c.on((t, age) => { const a = age % 16, e = clamp01(a / 4.5), e1 = lerp(e, smooth(e), 1 - e); wheel.rotation.z = -TAU * 3 * Math.pow(1 - e1, 3) + (e >= 1 ? Math.sin(t * 0.8) * 0.012 : 0); mark.scale.setScalar(1 + (e >= 1 ? bell((a - 4.5) / 0.6) * 0.3 : 0)); });
  },

  // 16 やりたい人が企画する：丸い机、まわりの点、1つの点にスポットライト（ほかの点へ移る）
  c => {
    const [ye, bk, wh] = c.pal;
    c.stage("#181818", "#0d0d0d");
    c.put(c.pl(14.6, 0.08, "#3a3520", 0, 4.6, -5.37)); c.put(c.pl(14.6, 0.3, "#24211a", 0, 5.2, -5.37));
    c.add(c.ci(1.5, ye, 5.1, 3.3, -5.36), "pop", 0); c.add(c.rg(1.75, 1.85, ye, 5.1, 3.3, -5.36), "pop", 0.05); c.add(c.ci(0.5, "#181818", 5.1, 3.3, -5.35), "pop", 0.1);
    for (let i = 0; i < 7; i++) c.add(c.po([[0, 0], [0.62, 0], [0.31, -0.6]], i % 2 ? wh : ye, -6.9 + i * 0.7, 5.5 - Math.sin(i / 6 * PI) * 0.5 - i * 0.12, -5.3), "down", 0.1 + i * 0.04);
    const crowd = []; const r = rng(16);
    for (let j = 0; j < 2; j++) for (let i = 0; i < 26; i++) crowd.push(-7 + i * 0.56 + j * 0.28, 0.45 + j * 0.42, -5.3 + j * 0.01);
    c.put(c.pts(crowd, "#3b382f", 0.42));
    // 写真と文字を大きく置く型：机とまわりの人を小さな模型のようにまとめて、文字の横へ
    const N = c.nv, TS = N ? 0.5 : 1, TZ = -3.1;
    const tb = c.G(0, 0, TZ, c.cy(0.5, 0.7, 0.62, "#2a2822", 0, 0, 0, 12), c.cy(2.1, 2.1, 0.1, ye, 0, 0.62, 0, 28), c.cy(1.5, 1.5, 0.02, "#e0b810", 0, 0.72, 0, 28));
    tb.scale.setScalar(TS); c.add(tb, "grow", 0.05);
    const seats = [0.16, 0.3, 0.44, 0.56, 0.7, 0.84, -0.1, 1.1].map(u => u * PI), pegs = seats.map((a, i) => {
      const x = Math.cos(a) * 2.85 * TS, z = TZ + (-Math.sin(a) * 1.9 + (a < 0 || a > PI ? 0.5 : 0)) * TS;
      const body = c.cy(0.1, 0.22, 0.55, wh, 0, 0, 0, 8), head = c.sp(0.17, wh, 0, 0.72, 0);
      body.material = head.material = c.own(wh, { shaded: true });
      const g = c.G(x, (a < 0 || a > PI ? 0 : 0.2) * TS, z, body, head); g.scale.setScalar(N ? 0.62 : 1); g.userData.s = g.scale.x;
      return c.add(g, "pop", 0.25 + i * 0.05);
    });
    const beam = c.cy(0.12, 0.62, 5.6, ye, 0, 0, 0, 20, { opacity: 0.16, add: true }); beam.material = c.own(ye, { opacity: 0.16, add: true });
    const pool = c.flat(c.ci(0.62, ye, 0, 0, 0, { opacity: 0.35, add: true }), 0, 0, 0.03); pool.material = c.own(ye, { opacity: 0.35, add: true });
    pool.scale.setScalar(N ? 0.6 : 1); beam.scale.set(N ? 0.6 : 1, 1, N ? 0.6 : 1);
    const spot = c.put(c.G(0, 0, 0, beam, pool));
    if (N) c.hero = new V3(0, 0.8, TZ);
    const lampG = c.add(c.G(0, 6.4, -3.6, c.cy(0.2, 0.36, 0.4, ye, 0, -0.4, 0, 10), c.pl(0.04, 1.2, "#3a3520", 0, 0.4, 0)), "down", 0.3);
    const order = [1, 4, 0, 5, 2, 3], white = new THREE.Color(wh), yel = new THREE.Color(ye);
    c.keep("丸い机", tb);   // 明かりの元は天井（画面の外）にあるのが正しいので数えない
    c.focus.set(4.5, 2.4, -4);
    c.on((t, age) => {
      const f = age / 4.5, i = Math.floor(f) % order.length, u = f - Math.floor(f), mv = smooth((u - 0.82) / 0.18);
      const A = pegs[order[i]].position, B = pegs[order[(i + 1) % order.length]].position;
      const dim = 1 - bell(mv) * 0.85;
      spot.position.set(lerp(A.x, B.x, mv), A.y, lerp(A.z, B.z, mv)); beam.material.opacity = 0.16 * dim * c._a; pool.material.opacity = 0.35 * dim * c._a;
      lampG.position.x = spot.position.x * 0.9;
      pegs.forEach((p, j) => { const on = j === order[i] ? 1 - mv : j === order[(i + 1) % order.length] ? mv : 0; p.children[0].material.color.copy(white).lerp(yel, on); p.scale.setScalar(p.userData.s * (1 + on * 0.25 + Math.sin(t * 1.2 + j) * 0.02)); });
    });
  },

  // 17 嬉しかったこと：客席の点から、白紙の吹き出しが3つ上がる
  c => {
    const [pk, nv, cr] = c.pal;
    c.stage("#162056", "#0d1438");
    for (const s of [-1, 1]) { const pts = [[0, 0], [1.5, 0], [1.5, -5.6]]; for (let i = 3; i >= 0; i--) pts.push([i * 0.375 + 0.19, -5.3 - (i % 2) * 0.25], [i * 0.375, -5.6]); const cu = c.po(pts.map(p => [p[0] * s, p[1]]), pk, s * -7.2, 7, -5.0); c.add(cu, "down", 0.05); }
    c.put(c.pl(14.6, 0.34, "#1c2a6c", 0, 6.2, -5.37));
    const heads = c.G(0, 0, -4.9); const r = rng(17), hp = [];
    for (let i = 0; i < 22; i++) { const x = -6.6 + i * 0.63; if (Math.abs(x) < 1.15) continue; const col = [cr, pk, "#2b3c8c"][Math.floor(r() * 3)], h = 0.5 + r() * 0.35; heads.add(c.ci(0.2, col, x, h + 0.2, 0), c.po(rrect(0.5, h + 0.5, 0.24), col, x, h / 2 - 0.25, -0.005)); hp.push([x, h + 0.2]); }
    c.add(heads, "grow", 0.1);
    const bubble = (w, h, col, flip) => c.G(0, 0, 0, c.po(rrect(w, h, Math.min(w, h) * 0.34), col), c.po([[-0.16, -h / 2 + 0.03], [0.26, -h / 2 + 0.03], [flip * -0.3, -h / 2 - 0.42]], col, flip * w * 0.18, 0, 0));
    // 写真と文字を大きく置く型：3つの吹き出しを文字の横に小さく重ねて
    const N = c.nv, BP = N ? [[2.7, 4.3, 0.58], [3.75, 3.05, 0.62], [2.75, 1.9, 0.9]] : null;
    const bs = [[-4.5, 3.45, 2.5, 1.7, cr, -1], [4.4, 3.0, 2.2, 1.5, pk, 1], [-2.4, 1.35, 1.25, 0.85, pk, 1]].map(([x, y, w, h, col, fl], i) => { const b = bubble(w, h, col, fl); if (N) { [x, y] = BP[i]; b.scale.setScalar(BP[i][2]); } b.position.set(x, y, -4.5 + i * 0.3); b.userData.y = y; return c.add(b, "pop", 0.35 + i * 0.15); });
    if (N) c.hero = new V3(3.2, 3.0, -4.5);
    c.put(c.flat(c.pl(14.6, 0.3, pk), 0, -4.5));
    [[2.3, 1.2, cr], [5.9, 1.0, cr], [-6.0, 5.4, cr]].forEach(([x, y, col], i) => c.add(c.oc(0.12, col, x, y, -4.3), "pop", 0.6 + i * 0.05));
    bs.forEach((b, i) => c.keep("吹き出し" + (i + 1), b));
    c.focus.set(5.2, 0.8, -4.9);
    c.on(t => { bs.forEach((b, i) => { b.position.y = b.userData.y + Math.sin(t * 0.7 + i * 2) * 0.09; b.rotation.z = Math.sin(t * 0.5 + i) * 0.03; }); heads.children.forEach((h, i) => { h.position.y += Math.sin(t * 1.1 + i * 0.7) * 0.0006; }); });
  },

  // 16.2 一番困っているのはデバイス（台本で承認待ち）：本人がデバイスを並べた机の3Dスキャンを、写真の代わりに大きく、ゆっくり回す（11/29 本人）
  // 机の上のデバイスが一番大きく見えるよう、回っても天板とデバイスが入る見えない円柱を「見せたい物」にして、文字の下の空き全部に収める（shift の fitMain）
  c => {
    const [mt, nv, cr] = c.pal;
    c.stage("#123048", "#0b1e30");
    c.add(c.ci(3.2, "#16395a", 0.6, 3.1, -5.34), "pop", 0);
    const ring = c.G(0.6, 3.1, -5.33); for (let i = 0; i < 24; i++) ring.add(c.rg(3.35, 3.45, mt, 0, 0, 0, { seg: 4, a0: i * TAU / 24, len: TAU / 48 }));
    c.add(ring, "pop", 0.05);
    // 机の上のデバイスが見えるよう、上から見下ろす向きに。傾けると手前が床に埋もれるので、このページは床を描かず、少し浮かせる（11/29 本人）
    c.bareFloor = true;
    const tilt = c.G(0, 0.45, -2.6); tilt.rotation.x = 0.62;
    const gad = c.splat("scans/gadgets.spz", { s: 1, floor: -0.43, cx: -0.04, cz: 0.08, face: 87.5 });
    if (gad) { gad.scale.multiplyScalar(2); tilt.add(gad); }   // 12/1 本人「あと2倍ぐらいでかく」（収める大きさは天板の円柱のまま測るので、見える机だけが2倍）
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.26, 24), new THREE.MeshBasicMaterial({ visible: false }));
    top.position.y = 0.8; tilt.add(top);   // 天板（読み込んだままで y 0.28〜0.43 → 床からおよそ 0.71〜0.86）
    c.add(tilt, "pop", 0.2);
    const sparks = [[-5.6, 4.6, -4.6, mt], [5.8, 5.0, -4.8, cr], [-5.2, 1.4, -4.2, cr], [5.4, 1.2, -4.2, mt]].map(([x, y, z, col], i) => c.add(c.oc(0.16, col, x, y, z), "pop", 0.4 + i * 0.08));
    c.keep("デバイスの机", top, 0.82);   // 円柱の外箱の角のぶんを引く
    c.fitMain = true; c.kMax = 4;
    c.focus.set(0, 0.8, -2.6);
    // 12/1 本人「回転の速度は今のまま、ずっと同じ方向にぐるぐる。回りながら画面内を好きに動いて、泡がバウンドするスクリーンセーバーみたいに」
    // 位置は「進み具合（位相）」から三角波で決める。端で向きが変わるだけで、位置が飛ぶことはない。
    // 動ける幅は画面に合わせて測り直すが、急に変えずにゆっくり寄せる（文字の組み直しや投稿が増えても、ガクッと動かない）
    const T0 = tilt.position.clone(), BO = { x: 0, y: 0, px: 0.25, py: 0.6, ax: null, ay: null, t: null }, w = p => { const k = c.vk || 1, hx = c.hx || 0; return [hx + (p.x - hx) * k + (c.sx || 0), p.y * k + (c.sy || 0), p.z]; };
    const tri = p => { const f = ((p % 1) + 1) % 1; return f < 0.5 ? f * 4 - 1 : 3 - f * 4; };
    c.rest = on => tilt.position.set(T0.x + (on ? 0 : BO.x), T0.y + (on ? 0 : BO.y), T0.z);
    c.on(t => {
      if (gad) gad.rotation.y = t * 0.2;
      const v = c.view, dt = BO.t == null ? 0 : Math.min(0.1, Math.max(0, t - BO.t)); BO.t = t;
      if (v && v.proj) {
        const C0 = new V3(T0.x, T0.y + 1.31, T0.z + 0.93), R = 0.95;
        const [px, py] = v.proj(...w(C0)), [qx] = v.proj(...w(new V3(C0.x + R, C0.y, C0.z))), [, qy] = v.proj(...w(new V3(C0.x, C0.y + R, C0.z)));
        const kx = Math.max(1e-3, Math.abs(qx - px)) / R, ky = Math.max(1e-3, Math.abs(qy - py)) / R;
        const lx = Math.max(0.05, 1 - kx * R), ly = Math.max(0.05, 1 - ky * R);
        // 動ける範囲（世界の座標で）：真ん中と半分の幅
        const x0 = (-lx - px) / kx, x1 = (lx - px) / kx, y0 = (-ly - py) / ky, y1 = (ly - py) / ky;
        const tg = { mx: (x0 + x1) / 2, hx: Math.max(0, (x1 - x0) / 2), my: (y0 + y1) / 2, hy: Math.max(0, (y1 - y0) / 2) };
        if (BO.ax == null) BO.ax = { ...tg };
        const e = Math.min(1, dt * 0.8); for (const key in tg) BO.ax[key] += (tg[key] - BO.ax[key]) * e;
        const A = BO.ax;
        BO.px += dt * 0.42 / Math.max(0.3, 4 * A.hx); BO.py += dt * 0.3 / Math.max(0.3, 4 * A.hy);
        BO.x = A.mx + A.hx * tri(BO.px); BO.y = A.my + A.hy * tri(BO.py);
        tilt.position.set(T0.x + BO.x, T0.y + BO.y, T0.z); c.focus.set(C0.x + BO.x, C0.y + BO.y, C0.z);
      }
      ring.rotation.z = t * 0.05;
      sparks.forEach((m, i) => { m.rotation.y = t * 0.6 + i; });
    });
  },

  // 18 さくらじまハウス：三角の火山と海の帯、大きなアーチ、白紙の旗4本
  c => {
    const [sk, vm, cr] = c.pal;
    c.stage("#63bdea", "#2b86c6");
    c.put(c.pl(14.6, 2.6, "#7ccbf0", 0, 1.3, -5.38));
    c.add(c.ci(0.95, cr, -5.5, 4.9, -5.36), "pop", 0);
    // 写真と文字を大きく置く型：火山とアーチを小さくして、写真の横に前後に重ねる
    const N = c.nv, VX = N ? 3.45 : 2.6, VS = N ? 0.5 : 1, VT = 0.5 + 2.7 * VS;
    const vol = volcano(c, "#2f6f9e", cr, 7.2 * VS, 2.7 * VS); vol.position.set(VX, 0.5, -5.3); c.add(vol, "grow", 0.05);
    const puffs = [0, 1, 2].map(i => c.put(c.ci((0.26 + i * 0.1) * (N ? 0.6 : 1), cr, VX, VT + 0.2, -5.28)));
    c.put(c.pl(14.6, 0.55, "#2b86c6", 0, 0.27, -5.25)); c.put(c.pl(14.6, 0.07, cr, 0, 0.55, -5.24));
    const arch = c.G(-3.6, 0, -3.5, c.rg(1.35, 1.85, vm, 0, 1.7, 0, { seg: 32, a0: 0, len: PI }), c.pl(0.5, 1.7, vm, -1.6, 0.85, 0), c.pl(0.5, 1.7, vm, 1.6, 0.85, 0), c.rg(1.2, 1.3, cr, 0, 1.7, 0.01, { seg: 32, a0: 0, len: PI }), c.pl(0.62, 0.16, cr, -1.6, 0.08, 0.01), c.pl(0.62, 0.16, cr, 1.6, 0.08, 0.01));
    if (N) { c.alt(arch, { x: 2.75, y: 0, z: -3.5, s: 0.52 }, null, { x: 2.95, s: 0.42 }); c.alt(vol, {}, null, { x: 3.15 }); c.hero = new V3(3.0, 1.8, -4.3); }
    c.add(arch, "grow", 0.2);
    const flags = [[-6.2, -4.3, vm], [-1.7, -2.2, cr], [2.0, -2.4, vm], [3.4, -3.3, cr]].map(([x, z, col], i) => { const nb = nobori(c, col, col === cr ? vm : cr, 2.5 + (i % 2) * 0.3); nb.position.set(x, 0, z); if (x > 0) nb.scale.x = -1; return c.add(nb, "grow", 0.35 + i * 0.08); });
    const wv = []; for (let i = 0; i < 8; i++) wv.push(c.put(c.flat(c.pl(0.9 + (i % 3) * 0.4, 0.05, cr), -6 + i * 1.75, -1.2 - (i % 4) * 0.95)));
    const clouds = [[-1.5, 5.6, 1.8], [5.0, 5.2, 1.4]].map(([x, y, w]) => c.put(c.G(x, y, -5.34, c.po(rrect(w, 0.26, 0.13), cr), c.po(rrect(w * 0.55, 0.26, 0.13), cr, -w * 0.2, 0.26, 0))));
    c.keep("火山", vol, 0.6); c.keep("アーチ", arch);
    c.focus.set(2.6, 3.2, -5.3); c.focusIn = new V3(2.6, 1.2, -5.3);
    c.on(t => {
      puffs.forEach((p, i) => { const u = ((t * 0.07 + i / 3) % 1); p.position.set(VX + u * 1.5 * VS, VT + 0.1 + u * 1.2 * VS, -5.28 + i * 0.002); p.scale.setScalar(Math.max(0.001, (0.2 + u * 0.4) * smooth(u / 0.12) * (u > 0.85 ? (1 - u) / 0.15 : 1))); });
      wv.forEach((w, i) => { w.position.x = ((-6 + i * 2.25 + t * 0.12 + 9) % 18) - 9; });
      flags.forEach((f, i) => { f.userData.flag.scale.x = 0.46 * (1 + Math.sin(t * 1.3 + i) * 0.06); });
      clouds.forEach((g, i) => { g.position.x = (((g.userData.x0 ?? (g.userData.x0 = g.position.x)) + t * 0.05 * (i + 1) + 10) % 20) - 10; });
    });
  },

  // 19 ロケット研究会と展示交流会：夜の机とちょうちん、発射台とローポリのロケット
  c => {
    const [ye, nv, vm] = c.pal;
    c.stage("#0e1640", "#080d28");
    const r = rng(19), st = []; for (let i = 0; i < (c.low ? 40 : 90); i++) st.push(-7 + r() * 14, 1.4 + r() * 4.6, -5.36);
    const stars = c.put(c.pts(st, C.cream, 0.06, 0.6));
    c.add(c.ci(0.8, ye, -5.4, 4.9, -5.35), "pop", 0); c.add(c.ci(0.72, "#0e1640", -5.05, 5.1, -5.345), "pop", 0.02);
    c.put(c.po(waveBand(14.6, 1.0, 0.2, 2.5, 1), "#141f56", 0, 0.5, -5.33));
    // 前のページ（さくらじまハウス）と同じ場所・同じ大きさの火山を夜の色で（同じ場所で日が暮れて懇親会になった、と分かるように）
    { const N = c.nv, VX = N ? 3.45 : 2.6, VS = N ? 0.5 : 1;
      const vol = volcano(c, "#18225e", "#2c3c88", 7.2 * VS, 2.7 * VS); vol.position.set(VX, 0.5, -5.34); c.add(vol, "grow", 0.05); c.keep("火山", vol, 0.6); }
    // 机とちょうちん
    const table = c.G(-3.7, 0, -2.9, c.bx(3.6, 0.09, 1.0, C.cream, 0, 0.82, 0), c.bx(3.4, 0.5, 0.9, vm, 0, 0.32, 0), c.bx(0.08, 0.82, 0.08, C.cream, -1.7, 0, 0), c.bx(0.08, 0.82, 0.08, C.cream, 1.7, 0, 0),
      c.bx(0.4, 0.4, 0.4, ye, -1.1, 0.91, 0), c.cy(0, 0.22, 0.5, C.cream, -0.2, 0.91, 0, 6), c.bx(0.7, 0.2, 0.4, "#141f56", 0.9, 0.91, 0));
    // 写真と文字を大きく置く型：机とちょうちんを小さくして、発射台の左手前へ
    const N = c.nv, LX = N ? 1.95 : -5.9, LW = N ? 1.5 : 4.4, LY = N ? 2.05 : 3.3, LZ = N ? -2.1 : -3.3, LR = N ? 0.13 : 0.19, LS = N ? 0.2 : 0.35;
    if (N) { table.position.set(3.0, 0, -1.6); table.scale.setScalar(0.42); }
    c.add(table, "grow", 0.1);
    const lans = []; for (let i = 0; i < 5; i++) { const u = i / 4, x = LX + u * LW, y = LY - Math.sin(u * PI) * LS; const l = lantern(c, ye, vm, LR); l.position.set(x, y, LZ); lans.push(l); c.add(l, "down", 0.3 + i * 0.05); if (i < 4) { const x2 = LX + (i + 1) / 4 * LW, y2 = LY - Math.sin((i + 1) / 4 * PI) * LS; c.put(c.pl(Math.hypot(x2 - x, y2 - y), 0.02, C.cream, (x + x2) / 2, (y + y2) / 2, LZ, Math.atan2(y2 - y, x2 - x))); } }
    c.add(c.G(LX - 0.1, 0, LZ, c.bx(0.06, LY + 0.05, 0.06, C.cream, 0, 0, 0)), "grow", 0.25); c.add(c.G(LX + LW + 0.05, 0, LZ, c.bx(0.06, LY + 0.05, 0.06, C.cream, 0, 0, 0)), "grow", 0.25);
    // 発射台とロケット
    const pad = c.G(3.5, 0, -3.4, c.bx(2.2, 0.22, 1.6, "#1c2a6c", 0, 0, 0), c.bx(1.2, 0.12, 1.0, vm, 0, 0.22, 0));
    for (let i = 0; i < 4; i++) pad.add(c.bx(0.07, 3.0, 0.07, vm, 1.0 + (i % 2) * 0.4, 0.22, -0.2 + Math.floor(i / 2) * 0.4));
    for (let j = 0; j < 5; j++) pad.add(c.bx(0.5, 0.05, 0.5, vm, 1.2, 0.6 + j * 0.6, 0), c.pl(0.72, 0.05, vm, 1.2, 0.9 + j * 0.6, 0.21, (j % 2 ? 1 : -1) * 0.98));
    pad.add(c.bx(0.7, 0.07, 0.1, vm, 0.65, 2.3, 0));
    const RS = N ? 0.72 : 1, RX = N ? 3.5 : 3.5;
    if (N) { pad.position.x = RX; pad.scale.setScalar(RS); c.hero = new V3(3.3, 1.6, -3.0); }
    c.add(pad, "grow", 0.15);
    const flame = c.cy(0.16, 0, 0.5, ye, 0, -0.5, 0, 6);
    const rocket = c.G(3.5, 0.5, -3.4, c.cy(0.3, 0.34, 1.7, C.cream, 0, 0.2, 0, 8), c.cy(0, 0.3, 0.62, vm, 0, 1.9, 0, 8), c.cy(0.34, 0.26, 0.2, vm, 0, 0, 0, 8), c.ci(0.13, nv, 0, 1.35, 0.33), c.rg(0.13, 0.17, ye, 0, 1.35, 0.331), c.cy(0.345, 0.345, 0.12, ye, 0, 0.75, 0, 8), flame);
    for (let i = 0; i < 3; i++) { const f = c.po([[0, 0], [0.42, -0.25], [0.42, 0.25], [0, 0.75]], vm); const h = c.G(0, 0.1, 0, f); f.position.x = 0.3; h.rotation.y = i * TAU / 3 + 0.3; rocket.add(h); }
    if (N) { rocket.position.set(RX, 0.5 * RS, -3.4); rocket.scale.setScalar(RS); }
    c.add(rocket, "grow", 0.35);
    const steam = [0, 1, 2, 3].map(i => c.put(c.ci(0.2 * RS, "#27367c", RX + (i - 1.5) * 0.5 * RS, 0.42 * RS, -3.0 + (i % 2) * 0.1)));
    flame.visible = false;
    c.keep("ロケットと発射台", pad); c.keep("机とちょうちん", table);
    c.focus.set(3.5, 5.3, -3.4);
    c.exit = u => { const e = Math.pow(clamp01(u / 0.45), 2); rocket.position.y = 0.5 * RS + e * 7; flame.visible = u > 0.01; flame.scale.y = 0.5 + e * 1.2; };
    c.on(t => {
      lans.forEach((l, i) => { l.rotation.z = Math.sin(t * 0.8 + i) * 0.06; });
      steam.forEach((s, i) => { s.scale.setScalar(0.2 + Math.sin(t * 0.9 + i * 1.4) * 0.05); });
      stars.material.opacity = (0.5 + Math.sin(t * 0.6) * 0.1) * c._a; rocket.rotation.y = Math.sin(t * 0.3) * 0.25;
    });
  },

  // 20 2つのポスト：おだやかな空（world.js が手前に画像を2枚かける）
  c => {
    const [sk, cr, bk] = c.pal;
    c.stage("#6cc3ee", "#f4ead6");
    c.put(c.pl(14.6, 2.2, "#85cff2", 0, 1.1, -5.38)); c.put(c.pl(14.6, 1.6, "#5ab6e6", 0, 6.3, -5.38));
    const scallop = c.G(0, 0, -5.3); for (let i = 0; i < 13; i++) scallop.add(c.ci(0.7 + (i % 3) * 0.12, cr, -6.6 + i * 1.1, 0.33, 0)); c.add(scallop, "grow", 0);
    const cloud = (w) => c.G(0, 0, 0, c.po(rrect(w, 0.34, 0.17), cr), c.po(rrect(w * 0.6, 0.34, 0.17), cr, -w * 0.12, 0.32, 0), c.po(rrect(w * 0.45, 0.34, 0.17), cr, w * 0.2, -0.32, 0));
    const cl = [[-5.2, 4.6, 2.2, -5.2], [5.0, 3.6, 1.9, -5.1], [-4.6, 1.7, 1.4, -5.0], [3.6, 5.6, 1.5, -5.25], [0.4, 6.1, 1.1, -5.3]].map(([x, y, w, z], i) => { const g = cloud(w); g.position.set(x, y, z); g.userData.x = x; return c.add(g, i % 2 ? "right" : "left", i * 0.12); });
    const birds = [[4.8, 5.0], [5.4, 4.75], [-5.9, 3.3]].map(([x, y]) => c.put(c.G(x, y, -5.0, c.pl(0.26, 0.04, bk, -0.1, 0, 0, 0.5), c.pl(0.26, 0.04, bk, 0.1, 0, 0, -0.5))));
    c.focus.set(0, 0.5, -4.5);
    c.on(t => { cl.forEach((g, i) => { g.position.x = g.userData.x + Math.sin(t * 0.08 + i * 1.9) * 0.5; g.position.y += Math.sin(t * 0.3 + i) * 0.0003; }); birds.forEach((b, i) => { b.position.x = ((((b.userData.x0 ?? (b.userData.x0 = b.position.x)) + t * 0.07 * (i === 2 ? 1 : -1)) % 20 + 30) % 20) - 10; b.children[0].rotation.z = 0.5 + Math.sin(t * 2.2 + i) * 0.22; b.children[1].rotation.z = -0.5 - Math.sin(t * 2.2 + i) * 0.22; }); });
  },

  // 24 締め：夜の桜島に、花火が上がる（「3つ」の柱は出さない）
  c => {
    const [mg, pu, gold] = c.pal, cr = C.cream;
    c.stage("#24104e", "#170a36");
    const r = rng(23), st = []; for (let i = 0; i < (c.low ? 40 : 90); i++) st.push(-7 + r() * 14, 2.0 + r() * 4.2, -5.36);
    const stars = c.put(c.pts(st, cr, 0.06, 0.6));
    c.put(c.po(waveBand(14.6, 1.2, 0.18, 2, 0.5), "#33176a", 0, 0.6, -5.34));
    const N = c.nv, VX = 2.6, VS = N ? 0.5 : 0.85, VT = 0.5 + 2.7 * VS;
    const vol = volcano(c, "#4b1f8a", cr, 7.2 * VS, 2.7 * VS); vol.position.set(VX, 0.5, -5.3); c.add(vol, "grow", 0.05);
    c.put(c.pl(14.6, 0.55, "#1d0c40", 0, 0.27, -5.25)); c.put(c.pl(14.6, 0.06, gold, 0, 0.55, -5.24));
    const refl = []; for (let i = 0; i < 7; i++) refl.push(c.put(c.flat(c.pl(0.8 + (i % 3) * 0.35, 0.05, i % 2 ? mg : gold), -6 + i * 2.1, -1.3 - (i % 3) * 1.0)));
    // 花火：細い光の筋を放射状に並べて、広がっては消える
    const burst = (x, y, col, n, R, ph) => {
      const g = c.G(x, y, -5.32);
      for (let i = 0; i < n; i++) { const a = i * TAU / n; g.add(c.pl(R * 0.42, 0.05, col, Math.cos(a) * R * 0.62, Math.sin(a) * R * 0.62, 0, a)); }
      g.add(c.ci(R * 0.1, cr, 0, 0, 0.005)); g.userData.ph = ph; g.scale.setScalar(0.01); return c.put(g);
    };
    const B = [[VX - 1.5, VT + 2.0, gold, 18, 1.2, 0], [VX + 0.5, VT + 1.7, mg, 14, 0.9, 0.35], [VX - 0.4, VT + 2.9, cr, 12, 0.7, 0.65], [VX - 2.8, VT + 1.0, mg, 12, 0.6, 0.85]]
      .map(([x, y, col, n, R, ph]) => burst(x, y, col, n, R * (N ? 0.6 : 1), ph));
    c.keep("火山", vol, 0.6); c.burstAt = B[0].position.clone();
    c.focus.set(VX, 3.0, -5.3); c.focusIn = new V3(VX, 1.4, -5.3);
    c.on(t => {
      B.forEach(g => { const u = (t * 0.22 + g.userData.ph) % 1, e = u < 0.7 ? outCubic(u / 0.7) : 1; g.scale.setScalar(u > 0.85 ? Math.max(0.01, e * (1 - u) / 0.15) : Math.max(0.01, e)); g.rotation.z = u * 0.3; });
      refl.forEach((w, i) => { w.position.x = ((-6 + i * 2.57 + t * 0.1 + 9) % 18) - 9; });
      stars.material.opacity = (0.5 + Math.sin(t * 0.6) * 0.1) * c._a;
    });
  },

  // 25 おわり：静かな夜の桜島と、大きな月
  c => {
    const [mt, nv, cr] = c.pal;
    c.stage("#0f1e3c", "#0a1530");
    const r = rng(24), st = []; for (let i = 0; i < (c.low ? 40 : 90); i++) st.push(-7 + r() * 14, 1.8 + r() * 4.4, -5.36);
    const stars = c.put(c.pts(st, cr, 0.06, 0.6));
    const moon = c.add(c.ci(0.9, cr, -4.8, 4.7, -5.35), "pop", 0); c.add(c.ci(0.8, "#0f1e3c", -4.45, 4.9, -5.345), "pop", 0.02);
    const N = c.nv, VX = 2.8, VS = N ? 0.45 : 0.7, VT = 0.5 + 2.7 * VS;
    const vol = volcano(c, "#1d3a66", cr, 7.2 * VS, 2.7 * VS); vol.position.set(VX, 0.5, -5.3); c.add(vol, "grow", 0.05);
    const puffs = [0, 1, 2].map(i => c.put(c.ci(0.22 + i * 0.08, mt, VX, VT + 0.2, -5.28)));
    c.put(c.pl(14.6, 0.55, "#0a1530", 0, 0.27, -5.25)); c.put(c.pl(14.6, 0.06, mt, 0, 0.55, -5.24));
    const wv = []; for (let i = 0; i < 7; i++) wv.push(c.put(c.flat(c.pl(0.9 + (i % 3) * 0.4, 0.05, i % 3 ? cr : mt), -6 + i * 2.1, -1.2 - (i % 3) * 1.0)));
    c.keep("火山", vol, 0.6);
    c.focus.set(VX, 2.6, -5.3); c.focusIn = new V3(VX, 1.2, -5.3);
    c.on(t => {
      puffs.forEach((p, i) => { const u = ((t * 0.05 + i / 3) % 1); p.position.set(VX + u * 1.2 * VS, VT + 0.1 + u * 1.0 * VS, -5.28 + i * 0.002); p.scale.setScalar(Math.max(0.001, (0.08 + u * 0.16) * smooth(u / 0.12) * (u > 0.85 ? (1 - u) / 0.15 : 1))); });
      wv.forEach((w, i) => { w.position.x = ((-6 + i * 2.57 + t * 0.06 + 9) % 18) - 9; });
      stars.material.opacity = (0.5 + Math.sin(t * 0.5) * 0.1) * c._a; moon.rotation.z = 0;
    });
  },
  // 25 その場で次の日程を決める（12/1 台本で新しく入った18。文字だけのページ）：壁の大きなカレンダーの1日に、その場で丸がつく。手前に机を囲む3人と吹き出し
  c => {
    const [rd, nv, cr] = c.pal;
    c.stage("#1a1430", "#0f0b1e");
    c.put(c.pl(14.6, 0.3, "#241c42", 0, 5.6, -5.37));
    const N = c.nv, CX = N ? 3.25 : 2.0, CY = N ? 2.7 : 3.4, CS = N ? 0.5 : 1;
    // カレンダー：上に赤い帯と綴じ輪、7×5のます
    const cal = c.G(CX, CY, -5.2, c.pl(3.9, 3.4, cr), c.pl(3.9, 0.62, rd, 0, 1.39, 0.004));
    for (let i = 0; i < 5; i++) cal.add(c.ci(0.07, nv, -1.3 + i * 0.65, 1.62, 0.008));
    const cells = [];
    for (let r = 0; r < 5; r++) for (let q = 0; q < 7; q++) { const m = c.pl(0.42, 0.4, r === 0 && q === 0 ? cr : "#e4d6bc", -1.55 + q * 0.517, 0.75 - r * 0.5, 0.006); cal.add(m); cells.push(m); }
    const pick = cells[2 * 7 + 4], ring = c.rg(0.27, 0.33, rd, pick.position.x, pick.position.y, 0.012); ring.material = c.own(rd); cal.add(ring);
    const tick = c.G(pick.position.x + 0.3, pick.position.y + 0.26, 0.014, c.ci(0.13, rd)); cal.add(tick);
    cal.scale.setScalar(CS); c.add(cal, "pop", 0.05);
    // 手前：丸い机を囲む3人と、まんなかに上がる吹き出し（前のページの「言う」とつながる）
    const TX = N ? 3.0 : -2.6, TZ = -3.3, TS = N ? 0.5 : 0.9;
    const tb = c.G(TX, 0, TZ, c.cy(0.35, 0.5, 0.6, "#2a2240", 0, 0, 0, 12), c.cy(1.3, 1.3, 0.08, rd, 0, 0.6, 0, 24)); tb.scale.setScalar(TS); c.add(tb, "grow", 0.1);
    const pegs = [-0.85, 0, 0.85].map((dx, i) => { const g = c.G(TX + dx * 1.7 * TS, 0, TZ - 0.9 * TS + (i === 1 ? -0.3 : 0.1) * TS, c.cy(0.1, 0.24, 0.6, cr, 0, 0, 0, 8), c.sp(0.18, cr, 0, 0.78, 0)); g.scale.setScalar(TS * 1.1); return c.add(g, "pop", 0.2 + i * 0.06); });
    const say = c.G(TX, 2.1 * TS + 0.6, TZ, c.po(rrect(1.1, 0.7, 0.26), cr), c.po([[-0.1, -0.33], [0.2, -0.33], [-0.05, -0.6]], cr), c.ci(0.08, rd, -0.28, 0, 0.004), c.ci(0.08, rd, 0, 0, 0.004), c.ci(0.08, rd, 0.28, 0, 0.004));
    say.scale.setScalar(TS * 1.2); say.userData.y = say.position.y; c.add(say, "pop", 0.35);
    [[-5.8, 4.8, rd], [5.9, 1.2, cr], [-1.0, 5.1, cr]].forEach(([x, y, col], i) => c.add(c.oc(0.13, col, x, y, -4.6), "pop", 0.5 + i * 0.05));
    if (N) c.hero = new V3(CX + 0.9, CY - 0.6, -5.0);
    c.keep("カレンダー", cal, 0.9);
    c.focus.set(CX, CY, -5.2);
    c.on((t, age) => {
      // 丸が描かれる→少し待つ→消えて、また描かれる（4.5秒ごと）
      const u = (age % 4.5) / 4.5, d = smooth(u / 0.3), out = 1 - smooth((u - 0.88) / 0.12);
      ring.scale.setScalar(0.33 * (0.4 + 0.6 * outBack(clamp01(d)))); ring.material.opacity = d * out * c._a; ring.rotation.z = -u * 0.6;
      tick.scale.setScalar(Math.max(0.0001, smooth((u - 0.3) / 0.12) * out));
      say.position.y = say.userData.y + Math.sin(t * 1.3) * 0.06; say.children.slice(2).forEach((d2, i) => d2.position.y = Math.max(0, Math.sin(t * 5 - i * 0.8)) * 0.06);
      pegs.forEach((g, i) => { g.position.y = Math.max(0, Math.sin(t * 2.2 + i * 1.7)) * 0.04; });
    });
  },
];
// 台本で承認待ちのページは content.js で外してある（DECK.sceneIdx：見せるページが元の何番目か）。セットも同じように外す
const IDX = (typeof window !== "undefined" && window.DECK && window.DECK.sceneIdx) || [...Array(28).keys()];
// 12/1 台本Docの確定で後半の順番が変わり全26ページに。セットは上の並び（旧01〜25）のまま、ここで新しい並びに組み替える。
// 新17 企画（旧18）／18 嬉しかった（旧19）／19 デバイス（旧20）／20 移住（旧17）／23 振り返り＝04と同じ3本の柱（新規）／24〜26 は旧23〜25
// 12/1 本人「全部同じパターンにしないで」：23（振り返り）は04と同じセットなので、つなぎだけ別に（外へ引いて、2つのポストの空に入る）
// 12/1 さらに台本で27ページに：18 その場で次の日程を決める（新規セット25）が入り、旧18〜23 は1つずつ後ろへ（24 振り返り）
const TR_PAGE = { 23: ["MATCH", "*", null] };
const DUR = { PORTAL: 2600, DIVE: 2600, NIGHT: 2800, GALE: 2600, CITY: 2800, T1: 1150, T2: 1350, T3: 1450, T4: 1450, T5: 1350, M1: 1650, MATCH: 1750, IRIS: 1700, CIRCLE: 1900, SPIN: 1500, DRIFT: 1900, LENS: 1900 };
const ORDER = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 25, 18, 19, 16, 20, 21, 3, 22, 23, 24, 1];
const SPEC = IDX.map(i => SPEC_ALL[ORDER[i]]), BUILD = IDX.map(i => BUILD_ALL[ORDER[i]]);

function pillars(c, closing) {
  const [mg, pu, cr] = [c.pal[0], c.pal[1], "#f6ead2"], gold = "#f2b632";
  c.stage("#3a1670", "#260e50");
  c.add(c.rg(0, 5.2, "#44198a", 0, 0, -5.38, { seg: 48, a0: 0, len: PI }), "up", 0);
  c.add(c.rg(0, 3.4, "#4f1f9c", 0, 0, -5.375, { seg: 48, a0: 0, len: PI }), "up", 0.06);
  c.put(c.pl(14.6, 0.16, mg, 0, 5.95, -5.37));
  if (closing) {
    const ring = c.G(0, 2.75, -5.3, c.rg(2.82, 3.12, gold, 0, 0, 0, { seg: 96 }), c.rg(3.26, 3.32, gold, 0, 0, 0, { seg: 96 }));
    const beads = c.G(0, 0, 0.01); for (let i = 0; i < 4; i++) beads.add(c.ci(0.34, mg, Math.cos(i * PI / 2 + PI / 4) * 2.97, Math.sin(i * PI / 2 + PI / 4) * 2.97, 0), c.ci(0.2, cr, Math.cos(i * PI / 2 + PI / 4) * 2.97, Math.sin(i * PI / 2 + PI / 4) * 2.97, 0.01));
    ring.add(beads); ring.userData.ring = true; c.add(ring, "pop", 0.05);
    c.put(c.flat(c.rg(2.3, 2.5, gold, 0, 0, 0, { seg: 96 }), 0, -3.15, 0.014));
    c.on(t => { beads.rotation.z = -t * 0.06; });
  }
  const PZ = -5.0;
  // 3本が写真・文字の横の空いた場所に並んで入るよう、間隔を詰めて細めに
  const P = [[-1.4, 3.3, cr, mg], [0, 4.1, mg, cr], [1.4, 3.3, cr, mg]].map(([x, h, col, trim], i) => {
    const g = pillar(c, col, trim, h, 0.75); g.position.set(x, 0, PZ);
    g.userData.sh = c.put(c.flat(c.po([[-0.6, 0], [0.6, 0], [1.3, -2.4], [0.1, -2.4]], "#1c0a3c"), x, PZ + 0.5, 0.012));
    g.userData.h = h;
    // 12/1 本人：前のページのトロフィーが、引いていくと真ん中の柱の上に載っている（04のみ）
    if (!closing && i === 1) { const tp = c.G(0, h, 0, c.bx(0.9, 0.9, 0.9, cr, 0, 0, 0), c.bx(1.04, 0.13, 1.04, gold, 0, 0.9, 0), c.cy(0.07, 0.07, 0.3, gold, 0, 1.03, 0, 8), c.cy(0.46, 0.15, 0.56, gold, 0, 1.33, 0, 8), c.cy(0.49, 0.49, 0.06, cr, 0, 1.9, 0, 8)); tp.scale.setScalar(0.2); g.add(tp); c.keep("柱の上のトロフィー", tp); }
    return c.add(g, "grow", 0.15 + i * 0.14);
  });
  const gems = P.map((p, i) => c.add(c.oc(0.24, closing ? gold : i === 1 ? cr : mg, p.position.x, (i === 1 ? 4.1 : 3.3) + 0.6, PZ), "pop", 0.55 + i * 0.1));
  const beams = [-1, 1].map(s => { const b = c.cy(0.1, 1.5, 6.2, closing ? gold : cr, 0, -6.2, 0, 16, { opacity: 0.07, add: true }); const g = c.G(s * 5.6, 7.0, -4.6, b); c.put(g); return g; });
  [[-6.1, 1.3], [6.1, 1.3], [-5.2, 0.7], [5.2, 0.7]].forEach(([x, h], i) => c.add(c.G(x, 0, -4.7, c.bx(0.8, h, 0.8, i < 2 ? pu : mg, 0, 0, 0)), "grow", 0.5 + i * 0.05));
  // 写真と文字を大きく置く型：文字とXのポストのあいだに3本が入るよう、少し小さく詰める
  const SQ = closing ? 0.52 : 0.55, SS = closing ? 0.66 : 0.68;
  P.forEach((p, i) => {
    const x = p.position.x * SQ + (closing ? 0 : 0.05);   // 【大】の3行の右に入るよう、少し右へ
    c.alt(p, { x, s: SS }); c.alt(p.userData.sh, { x, s: SS }); c.alt(gems[i], { x, y: p.userData.h * SS + 0.55 });
    c.keep("柱" + (i + 1), p);
  });
  if (closing) c.alt(c.group.children.find(o => o.userData.ring), { y: 2.75 * SS + 0.1, s: 0.82 });
  c.focus.set(0, 2.2, PZ); c.focusIn = new V3(0, 3.0, PZ);
  c.on(t => { gems.forEach((g, i) => { g.rotation.y = t * 0.7 + i * 2; g.position.y = (g.userData.y0 ?? (i === 1 ? 4.1 : 3.3) + 0.6) + 0.02 + Math.sin(t * 0.9 + i * 1.5) * 0.08; }); beams.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * (0.32 + Math.sin(t * 0.3 + i * 2) * 0.1); }); });
}

// ---------------------------------------------------------------- つなぎの演出（共有）
class Fx {
  constructor(root, low) {
    this.g = new THREE.Group(); root.add(this.g); this.low = low;
    const basic = (o = {}) => new THREE.MeshBasicMaterial({ color: "#fff", fog: false, toneMapped: false, side: THREE.DoubleSide, transparent: true, depthWrite: false, ...o });
    const plane = geo("pl", () => new THREE.PlaneGeometry(1, 1));
    // スピード線
    this.nLines = low ? 28 : 64;
    this.lines = new THREE.InstancedMesh(plane, basic(), this.nLines); this.lines.frustumCulled = false; this.lines.renderOrder = 6;
    const r = rng(77); this.lineSeed = []; for (let i = 0; i < this.nLines; i++) this.lineSeed.push([r(), r() * 2 - 1, r(), 1.5 + r() * 4.5, r() < 0.25 ? 0.09 : 0.03, Math.floor(r() * 3)]);
    this.lines.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(this.nLines * 3), 3);
    // しぼり（円が広がり、穴が開く）
    const circle = geo("ci", () => new THREE.CircleGeometry(1, 56));
    this.disc = new THREE.Mesh(circle, basic({ transparent: false, depthWrite: true }));
    this.iris = [0, 1].map(() => new THREE.Mesh(geo("iris", () => new THREE.RingGeometry(1, 40, 72, 1)), basic({ transparent: false, depthWrite: true })));
    // 色の面のワイプ
    this.wipe = [0, 1, 2].map(() => new THREE.Mesh(plane, basic({ transparent: false, depthWrite: true })));
    this.sun = new THREE.Mesh(circle, basic({ transparent: false, depthWrite: true }));
    // 光の筋と粒
    this.rays = new THREE.Group(); this.rayM = [basic({ transparent: false, depthWrite: true }), basic({ transparent: false, depthWrite: true })];
    const wg = geo("wedge", () => { const g = new THREE.BufferGeometry(), w = Math.tan(PI / 16) * 1.02; g.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0, w, 1, 0, -w, 1, 0], 3)); return g; });
    for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(wg, this.rayM[i % 2]); m.rotation.z = i * TAU / 16; m.frustumCulled = false; this.rays.add(m); }
    this.nP = low ? 90 : 260;
    const pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(this.nP * 3), 3)); pg.setAttribute("color", new THREE.BufferAttribute(new Float32Array(this.nP * 3), 3));
    this.burst = new THREE.Points(pg, new THREE.PointsMaterial({ size: 0.2, vertexColors: true, transparent: true, depthWrite: false, fog: false, toneMapped: false, map: dotTex() })); this.burst.frustumCulled = false; this.burst.renderOrder = 7;
    const r2 = rng(5); this.pSeed = []; for (let i = 0; i < this.nP; i++) { const a = r2() * TAU, v = 2 + r2() * 9; this.pSeed.push([Math.cos(a) * v, Math.sin(a) * v, r2()]); }
    // 道の線と、乗っていく点
    this.nDash = 36; this.dash = new THREE.InstancedMesh(plane, basic({ transparent: false, depthWrite: true }), this.nDash); this.dash.frustumCulled = false;
    this.rider = new THREE.Group(); this.riderA = new THREE.Mesh(circle, basic({ transparent: false, depthWrite: true })); this.riderB = new THREE.Mesh(circle, basic({ transparent: false, depthWrite: true })); this.riderB.position.z = 0.005; this.riderB.scale.setScalar(0.45); this.rider.add(this.riderA, this.riderB);
    // 12/1 本人「前のページに置いた物でつなぐ」：線に乗っていく物の形（飛行機・泡・箱・吹き出し・ゴーグル・星）
    const shp = (pts, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(pts.map(q => new THREE.Vector2(q[0], q[1])))), m); o.position.set(x, y, z); return o; };
    const ring = (r0, r1, m, seg = 48, z = 0, rot = 0) => { const o = new THREE.Mesh(new THREE.RingGeometry(r0, r1, seg, 1), m); o.position.z = z; o.rotation.z = rot; return o; };
    const rr = (w, h, r, n = 4) => { const pts = []; for (let i = 0; i < 4; i++) { const cx = (i === 0 || i === 3 ? 1 : -1) * (w / 2 - r), cy = (i < 2 ? 1 : -1) * (h / 2 - r), a0 = i * PI / 2; for (let j = 0; j <= n; j++) { const a = a0 + j / n * PI / 2; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } } return pts; };
    this.riders = {};
    const mkR = (name, build) => { const A = basic({ transparent: false, depthWrite: true }), B = basic({ transparent: false, depthWrite: true }), g = new THREE.Group(); build(g, A, B); g.userData.A = A; g.userData.B = B; this.riders[name] = g; };
    mkR("plane", (g, A, B) => g.add(shp([[1.0, 0], [-0.62, 0.34], [-0.38, 0], [-0.62, -0.34]], A), shp([[0.12, 0], [-0.3, 0.8], [-0.5, 0.8], [-0.24, 0]], B, 0, 0, 0.01), shp([[0.12, 0], [-0.3, -0.8], [-0.5, -0.8], [-0.24, 0]], B, 0, 0, 0.01)));
    mkR("bubble", (g, A, B) => g.add(ring(0.82, 1, A), shp(rr(0.3, 0.3, 0.15), B, -0.38, 0.38, 0.01)));
    mkR("box", (g, A, B) => g.add(shp([[0, 1], [1, 0], [0, -1], [-1, 0]], A), shp([[0, 0.55], [0.55, 0], [0, -0.55], [-0.55, 0]], B, 0, 0, 0.01)));
    mkR("say", (g, A, B) => g.add(shp(rr(2.0, 1.3, 0.42), A), shp([[-0.2, -0.6], [0.3, -0.6], [-0.4, -1.15]], A), shp(rr(1.2, 0.16, 0.08), B, 0, 0.2, 0.01), shp(rr(0.8, 0.16, 0.08), B, -0.2, -0.15, 0.01)));
    mkR("goggles", (g, A, B) => g.add(shp(rr(2.2, 1.0, 0.45), A), shp(rr(0.8, 0.6, 0.28), B, -0.5, 0, 0.01), shp(rr(0.8, 0.6, 0.28), B, 0.5, 0, 0.01)));
    mkR("star", (g, A, B) => { const pts = []; for (let i = 0; i < 10; i++) { const a = PI / 2 + i * PI / 5, r = i % 2 ? 0.42 : 1; pts.push([Math.cos(a) * r, Math.sin(a) * r]); } g.add(shp(pts, A), ring(0, 0.25, B, 24, 0.01)); });
    // 魔法陣（同心の円と、2つの三角の星）と、立ちのぼる光
    this.mcM = basic({ blending: THREE.AdditiveBlending, opacity: 1 });
    this.mc = new THREE.Group();
    this.mc.add(ring(0.95, 1.0, this.mcM, 96), ring(0.8, 0.83, this.mcM, 96), ring(0.42, 0.45, this.mcM, 64), ring(0.78, 0.81, this.mcM, 3, 0, PI / 2), ring(0.78, 0.81, this.mcM, 3, 0, -PI / 2));
    for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + PI / 6, o = ring(0, 0.07, this.mcM, 16); o.position.set(Math.cos(a) * 0.885, Math.sin(a) * 0.885, 0); this.mc.add(o); }
    // 12/1 本人「XREALのレンズにぐわっと拡大して、レンズの中に次のワールド」：ゴーグルの枠（レンズが穴）と、レンズのガラス
    { const fr = new THREE.Shape(rr(2.3, 1.08, 0.48, 6).map(q => new THREE.Vector2(q[0] + 0.55, q[1])));
      for (const x of [0, 1.1]) fr.holes.push(new THREE.Path(rr(0.86, 0.64, 0.28, 6).map(q => new THREE.Vector2(q[0] + x, q[1]))));
      this.lensFrM = basic({ transparent: false, depthWrite: true }); this.lensGlM = basic({ opacity: 0.85 });
      this.lens = new THREE.Group();
      this.lens.add(new THREE.Mesh(new THREE.ShapeGeometry(fr, 6), this.lensFrM));
      for (const x of [0, 1.1]) { const gl = shp(rr(0.86, 0.64, 0.28, 6), this.lensGlM, x, 0, -0.005); this.lens.add(gl); }
      const shine = shp([[-0.3, 0.2], [-0.12, 0.26], [-0.32, -0.12], [-0.4, -0.05]], basic({ opacity: 0.35 }), 0, 0, 0.004); this.lens.add(shine); }
    this.beamM = basic({ blending: THREE.AdditiveBlending, opacity: 0.4 });
    this.beam = new THREE.Mesh(plane, this.beamM);
    // 12/1 本人「海に向かってズームインして、海に入って海中に」：水面（深い色の面と、波打つ明るい縁）
    this.waterM = basic({ opacity: 1, depthTest: false }); this.foamM = basic({ opacity: 0.9, depthTest: false });   // 床より手前に出すため、奥行きで隠さない
    { const W = 40, n = 80, pts = [], fp = [];
      for (let i = 0; i <= n; i++) { const x = -W / 2 + W * i / n, y = Math.sin(i * 0.9) * 0.28 + Math.sin(i * 0.37) * 0.18; pts.push([x, y]); fp.push([x, y + 0.32 + Math.sin(i * 1.7) * 0.08]); }
      const body = [...pts, [W / 2, -30], [-W / 2, -30]], foam = [...fp, ...pts.slice().reverse()];
      const mk = (q, m) => new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(q.map(v => new THREE.Vector2(v[0], v[1])))), m);
      this.water = new THREE.Group(); this.water.add(mk(body, this.waterM), mk(foam, this.foamM)); this.water.children[1].position.z = 0.004; this.water.children.forEach(m => { m.renderOrder = 6; m.frustumCulled = false; }); }
    // 12/1 本人「東京にズームインして、すごい高層ビル群」：両わきを流れていく高層ビル（暗い箱と、灯った窓の帯）
    { const bg = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), r3 = rng(77); this.nB = low ? 10 : 18; this.nBand = 5;
      this.bld = new THREE.InstancedMesh(bg, basic({ transparent: false, depthWrite: true }), this.nB); this.bld.frustumCulled = false;
      this.bldW = new THREE.InstancedMesh(bg, basic({ opacity: 0.95, blending: THREE.AdditiveBlending }), this.nB * this.nBand); this.bldW.frustumCulled = false;
      this.bSeed = []; for (let i = 0; i < this.nB; i++) { const sd = i % 2 ? 1 : -1; this.bSeed.push([sd * (1.7 + r3() * 2.4), 0.9 + r3() * 0.9, 0.9 + r3() * 1.0, 3.5 + r3() * 7, i / this.nB + r3() * 0.05]); } }
    // 12/1 本人「さらに夜が更けていって」：画面全体にかぶせる夜の暗さ
    this.darkM = basic({ opacity: 0, depthTest: false }); this.dark = new THREE.Mesh(plane, this.darkM); this.dark.renderOrder = 4; this.dark.frustumCulled = false;
    this.all = [this.lines, this.disc, ...this.iris, ...this.wipe, this.sun, this.rays, this.burst, this.dash, this.rider, ...Object.values(this.riders), this.mc, this.beam, this.lens, this.water, this.dark, this.bld, this.bldW];
    for (const o of this.all) { o.visible = false; this.g.add(o); }
    this.mt = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.v = new V3(); this.s = new V3(); this.col = new THREE.Color();
  }
  off() { for (const o of this.all) o.visible = false; }
  speed(u, dx, dy, pal, strength = 1) {
    const k = bell(u) * strength; this.lines.visible = k > 0.02; if (!this.lines.visible) return;
    const ang = Math.atan2(dy, dx); this.q.setFromAxisAngle(new V3(0, 0, 1), ang);
    for (let i = 0; i < this.nLines; i++) {
      const s = this.lineSeed[i], along = (((s[0] + u * (1.6 + s[2] * 1.6)) % 1) - 0.5) * 22, across = s[1] * 5.2;
      const z = -0.66 - s[2] * 1.6;
      this.v.set(-dx * along - dy * across, 2.2 + -dy * along + dx * across, z);
      if (Math.abs(this.v.x) < 0.75 && this.v.y < 2.2 && this.v.y > 0.4 && Math.abs(dx) > 0.5) this.v.y += 2.2;
      this.s.set(s[3] * (0.3 + k), s[4] * k, 1); this.mt.compose(this.v, this.q, this.s); this.lines.setMatrixAt(i, this.mt);
      this.lines.setColorAt(i, this.col.set(pal[s[5]]));
    }
    this.lines.instanceMatrix.needsUpdate = true; this.lines.instanceColor.needsUpdate = true;
  }
}

// ---------------------------------------------------------------- 本体
export class Sets {
  /** root: 舞台の Group。opts.quality: "high" | "low"（low はスマホ向けに粒や物を減らす） */
  constructor(root, { quality = "high" } = {}) {
    this.root = root; this.low = quality === "low";
    this.holder = new THREE.Group(); this.holder.name = "sets"; root.add(this.holder);
    this.sets = new Array(SPEC.length).fill(null);
    this.fx = new Fx(this.holder, this.low);
    this.k = 0; this.cur = null; this.tr = null; this.now = 0; this.pending = null;
    this.cam = { pos: new V3(), look: new V3(), roll: 0 };
  }

  /** 床（各ページの大きな床の板）を描くかどうか。Aura の立体表示は false（目の前の机と Mac が見えるように。投影の映像を作るときだけ戻す） */
  setFloor(on) { this.noFloor = !on; for (const c of this.sets) if (c) { c.noFloor = !on; if (c.floorM) c.floorM.visible = on && c.fv !== false && !c.bareFloor; } }
  /** 投影の画面の割り振り（world.js の frameOf）。null なら前の版（ずらさない） */
  setView(v) { this.view = v; for (const c of this.sets) if (c) this.shift(c); if (this.cur && !this.tr) this.cur.pose({ p: 1, a: 1 }); }
  /** 縦の画面：ページごとの文字と写真の一番下（world.js の contentBottom）。下の空きが広いページは、背景をそこへ大きめに */
  setBottoms(a, r) { this.bottoms = a; this.rights = r || null; for (const c of this.sets) if (c) this.shift(c); if (this.cur && !this.tr) this.cur.pose({ p: 1, a: 1 }); }
  /** 12/1 本人「ガクッとワープするのはダメ」：動いている物（バウンドなど）は、測るあいだだけ元の位置に戻してから測る（動いた先で測ると寄せ方が変わって飛ぶ） */
  shift(c) { if (c.rest) c.rest(true); try { this._shift(c); } finally { if (c.rest) c.rest(false); } }
  _shift(c) {
    c.hiFloor = false;
    const v = this.view; c.view = v;
    /* 12/1 本人「合成した自分のうしろにその部屋があるように」：床に立つ世界（ground）は、横の画面では物を縮めも持ち上げもせず、実寸で床に置いたまま */
    // 12/1 本人「ページによって床の高さが違うのはおかしい。床が高すぎる」：横の画面では、どのページも床に立つ世界として実寸のまま
    // （持ち上げ・縮め・寄せをしない）。例外は、写真の代わりに机のスキャンを大きく見せるページ（fitMain）だけ
    const gnd = Boolean(v && !v.portrait && (c.ground || !c.fitMain));
    for (const o of c.mainHide || []) { o.userData.off = Boolean(v) && !gnd; o.visible = !o.userData.off; }
    for (const a of c.alts || []) {
      // n: 16:9 より縦長の横画面（Mac の 16:10 など）だけの置き場所（l に上書き）
      const t = !v || gnd ? null : v.portrait ? (a.p || a.l) : (a.n && v.aspect < 1.7 ? { ...a.l, ...a.n } : a.l), o = a.obj;
      o.position.set(t && t.x != null ? t.x : a.pos.x, t && t.y != null ? t.y : a.pos.y, t && t.z != null ? t.z : a.pos.z);
      if (t && t.s != null) o.scale.copy(a.sc).multiplyScalar(t.s); else o.scale.copy(a.sc);
      o.userData.y0 = o.position.y;
      const q = c.parts.find(q => q.obj === o); if (q) { q.pos.copy(o.position); q.sc.copy(o.scale); }
    }
    if (!v) { c.sx = c.sy = 0; c.vk = 1; return; }
    if (gnd && !c.fixedL) { c.sx = c.sy = 0; c.vk = 1; c.hx = 0; return; }
    /* 12/1 景色を動かさないページ（fixedL）：横の画面では背景の景色はそのまま。見せたい物（keep）だけを登壇者の頭の上の真ん中へ動かす */
    if (c.fixedL && !v.portrait && v.proj && v.frame.stand) {
      c.sx = c.sy = 0; c.vk = 1; c.hx = 0;
      const f = v.frame, H = v.top - v.bottom, ny = y => (y - (v.top + v.bottom) / 2) / (H / 2);
      const tx = (f.scene.x0 + f.scene.x1) / 2 / v.halfW, ty = (ny(f.stand.y1) - SHOULDER * 0.5 + ny(v.top - f.m * 1.1)) / 2;
      for (const kp of c.keeps || []) {
        const o = kp.obj, p = o.position;
        for (let it = 0; it < 8; it++) { const [px, py] = v.proj(p.x, p.y, p.z), dd = v.eyeZ - p.z; p.x += (tx - px) * dd * v.tanH * v.aspect; p.y += (ty - py) * dd * v.tanH; }
        o.userData.y0 = p.y; const q = c.parts.find(q => q.obj === o); if (q) q.pos.copy(p);
      }
      c.hiFloor = false; return;
    }
    const h = c.hero || c.focus, d = v.eyeZ - h.z;
    // 縦：下の空き（文字と写真の下から画面の下まで）。空きが広いページほど背景を大きく（最大 1）
    let sc = null;
    if (v.portrait) {
      const f = v.frame, cb = this.bottoms && this.bottoms[c.k];
      const y1 = cb != null ? Math.min(f.main.y0 + (f.main.y1 - f.main.y0) * 0.5, Math.max(f.scene.y1, cb - f.m * 0.6)) : f.scene.y1;
      sc = { y0: f.scene.y0, y1, g: (y1 - f.scene.y0) / (f.scene.y1 - f.scene.y0) };
    }
    c.vk = v.portrait ? Math.min(1, 0.8 * Math.sqrt(sc.g)) * (c.vkP || 1) : Math.max(0.8, Math.min(1, v.aspect / (16 / 9))) * (c.bigL || BIG_L); c.hx = h.x;
    // 横：主役が背景の場所（frame.u）に来るように。縦は各セットの lift（なければ動かさない）
    const want = v.frame.u * d * v.tanH * v.aspect;
    c.sx = Math.max(-6, Math.min(6, want - h.x));
    // 縦：主役が文字と写真の下の空き（frame.scene）の真ん中に来るように下げる（liftP で微調整）
    if (v.portrait && v.proj && c.keeps && c.keeps.length && this.fitKeeps(c, v, sc)) return;
    // 横：写真の代わりに背景の物を大きく見せるページ（fitMain）は、文字の下から画面の下まで、投稿の列の手前までに収める
    if (!v.portrait && c.fitMain && v.proj && c.keeps && this.bottoms && this.bottoms[c.k] != null) {
      const f = v.frame, cb = this.bottoms[c.k];
      if (this.fitKeeps(c, v, { y0: f.main.y0, y1: cb - f.m * 0.6, x0: f.main.x0, x1: v.halfW - (v.feedL || 0) - f.m * 0.6 })) return;
    }
    if (v.portrait && v.eyeY != null && v.dist) {
      const ys = (sc.y0 + sc.y1) / 2;
      c.sy = v.eyeY + (ys - v.eyeY) * d / v.dist - h.y * c.vk + (c.liftP || 0);
    } else c.sy = v.portrait ? (c.liftP || 0) : (c.lift || 0);
    if (!v.portrait && v.proj && c.keeps && c.keeps.length) this.guardKeeps(c, v);
    /* 11/29 登壇者の頭の上へ持ち上げたとき、床が目の高さより上に来ると床の裏が背景の物を隠すので、床を出さない */
    c.hiFloor = !v.portrait && v.eyeY != null && (c.sy || 0) > v.eyeY - 0.1;
  }
  /** 見せたい物（keep）を、対象の座標（セットの中）で集める */
  keepPts(c) {
    const g = c.group;
    g.position.set(0, 0, 0); g.scale.set(1, 1, 1); g.updateMatrixWorld(true);
    const inv = g.matrixWorld.clone().invert(), pts = [], q = new V3();
    for (const kp of c.keeps) kp.obj.traverse(o => {
      if (!(o.isMesh || o.isLine || o.isPoints) || !o.geometry) return;
      for (let a = o; a && a !== g; a = a.parent) if (a.visible === false) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      const bb = o.geometry.boundingBox; if (!bb || !isFinite(bb.min.x)) return;
      const ck = kp.k || 1, cx = (bb.min.x + bb.max.x) / 2, cy = (bb.min.y + bb.max.y) / 2, cz = (bb.min.z + bb.max.z) / 2;
      for (let i = 0; i < 8; i++) {
        q.set(cx + ((i & 1 ? bb.max.x : bb.min.x) - cx) * ck, cy + ((i & 2 ? bb.max.y : bb.min.y) - cy) * ck, cz + ((i & 4 ? bb.max.z : bb.min.z) - cz) * ck);
        pts.push(q.clone().applyMatrix4(o.matrixWorld).applyMatrix4(inv));
      }
    });
    return pts;
  }
  /** 横の画面：見せたい物が、右の投稿の列（上のQRも）や文字・写真にかかるときだけ、
   *  背景の場所（写真と文字の右、または文字と写真の下）に入るまで小さくしてずらす。かからなければ置いたまま（11/29 QRを右上へ） */
  guardKeeps(c, v) {
    const pts = this.keepPts(c); if (!pts.length) return;
    /* 投影の舞台の座標で測る（holder の置き方は見せ方だけ。Aura は背景を手前に寄せるので、それに左右されないように） */
    const PM = null, w = new V3(), hx = c.hx || 0;
    const rect = (k, sx, sy) => {
      let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
      for (const p of pts) { w.set(hx + (p.x - hx) * k + sx, p.y * k + sy, p.z); if (PM) w.applyMatrix4(PM); const [x, y] = v.proj(w.x, w.y, w.z); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      return { x0, x1, y0, y1 };
    };
    const f = v.frame, H = v.top - v.bottom, ny = y => (y - (v.top + v.bottom) / 2) / (H / 2), nx = x => x / v.halfW;
    /* 12/1 本人「床や地平線が高すぎ・上が切れている」：上は少し余白をあけ、登壇者の頭の上の枠は肩の高さまで下げる（物が上に寄りすぎない） */
    const feedX = nx(v.halfW - (v.feedL || 0) - f.m * 0.4), yb = ny(v.bottom + f.m * 0.3), yt = ny(v.top - f.m * 1.1);
    const cb = this.bottoms && this.bottoms[c.k];
    const cr = this.rights && this.rights[c.k], xr = cr != null ? Math.max(cr, f.main.x1 - f.m * 2) : f.main.x1;
    const R = [{ x0: nx(xr + f.m * 0.3), x1: feedX, y0: yb, y1: yt }];
    // 登壇者が左下に立つ投影：登壇者の頭の上（左の列）を先に。文字と写真の下は、登壇者の右だけ
    if (f.stand) R.unshift({ x0: nx(-v.halfW + f.m * 0.3), x1: nx(f.stand.x1), y0: ny(f.stand.y1) - SHOULDER, y1: yt });
    if (cb != null) R.push({ x0: nx((f.stand ? f.stand.x1 : -v.halfW) + f.m * 0.3), x1: feedX, y0: yb, y1: ny(cb - f.m * 0.5) });
    /* カメラのゆれ（screenview の a≈0.035/0.075rad）で奥のスキャンが左右に動くぶん、枠を内側に寄せておく */
    const swx = DEEP ? 0.11 : 0.055, swy = DEEP ? 0.05 : 0.025;
    for (const T of R) { T.x0 += swx; T.x1 -= swx; T.y0 += swy; T.y1 -= swy; }
    /* 元の大きさ（BIG_L をかける前）で測る。そこから空きに入るぶんだけ大きくする */
    const BIG = c.bigL || BIG_L, k0 = (c.vk || 1) / BIG, r0 = rect(k0, c.sx, c.sy);
    const inside = (r, T) => r.x0 >= T.x0 - 1e-3 && r.x1 <= T.x1 + 1e-3 && r.y0 >= T.y0 - 1e-3 && r.y1 <= T.y1 + 1e-3;
    /* 11/29：かかっていなければ、置き場所は動かさずに、その空きに入る大きさまで大きくする（GROW 倍まで） */
    const GROW = c.growL || BIG * 1.45, home = R.find(T => inside(r0, T));
    if (home) {
      const zc0 = pts.reduce((a, p) => a + p.z, 0) / pts.length, per0 = (v.eyeZ - zc0) / v.dist, T = home;
      let k = k0, sx = c.sx, sy = c.sy;
      for (let it = 0; it < 10; it++) {
        let r = rect(k, sx, sy);
        k = Math.max(k0, Math.min(k0 * GROW, k * Math.min(0.92 * (T.x1 - T.x0) / Math.max(1e-4, r.x1 - r.x0), 0.92 * (T.y1 - T.y0) / Math.max(1e-4, r.y1 - r.y0))));
        r = rect(k, sx, sy);
        const dx = r.x0 < T.x0 ? T.x0 - r.x0 : r.x1 > T.x1 ? T.x1 - r.x1 : 0, dy = r.y0 < T.y0 ? T.y0 - r.y0 : r.y1 > T.y1 ? T.y1 - r.y1 : 0;
        sx += dx * v.halfW * per0; sy = Math.max(c.sy, sy + dy * (H / 2) * per0);   // 下へは動かさない（地面より下に沈まないように）
      }
      if (inside(rect(k, sx, sy), T)) { c.vk = k; c.sx = sx; c.sy = sy; } else c.vk = k0;
      return;
    }
    const zc = pts.reduce((a, p) => a + p.z, 0) / pts.length, per = (v.eyeZ - zc) / v.dist;
    let best = null;
    for (const T of R) {
      if (T.x1 - T.x0 < 0.05 || T.y1 - T.y0 < 0.05) continue;
      let k = k0, sx = c.sx, sy = c.sy;
      for (let it = 0; it < 8; it++) {
        let r = rect(k, sx, sy);
        k = Math.max(k0 * 0.25, k * Math.min(1, (T.x1 - T.x0) / Math.max(1e-4, r.x1 - r.x0), (T.y1 - T.y0) / Math.max(1e-4, r.y1 - r.y0)));
        r = rect(k, sx, sy);
        const dx = r.x0 < T.x0 ? T.x0 - r.x0 : r.x1 > T.x1 ? T.x1 - r.x1 : 0, dy = r.y0 < T.y0 ? T.y0 - r.y0 : r.y1 > T.y1 ? T.y1 - r.y1 : 0;
        sx += dx * v.halfW * per; sy += dy * (H / 2) * per;
      }
      const r = rect(k, sx, sy), cost = (inside(r, T) ? 0 : 10) - k + (Math.abs(sx - c.sx) + Math.abs(sy - c.sy)) * 0.01;
      if (!best || cost < best.cost) best = { k, sx, sy, cost, r };
    }
    if (best) { c.vk = best.k; c.sx = best.sx; c.sy = best.sy; }
  }
  /** 縦の画面：見せたい物（keep）が全部、下の空き sc に入る大きさと位置を、実際の見え方で探す */
  fitKeeps(c, v, sc) {
    const g = c.group;
    g.position.set(0, 0, 0); g.scale.set(1, 1, 1); g.updateMatrixWorld(true);
    const inv = g.matrixWorld.clone().invert(), pts = [], b = new THREE.Box3(), q = new V3();
    for (const kp of c.keeps) kp.obj.traverse(o => {
      if (!(o.isMesh || o.isLine || o.isPoints) || !o.geometry) return;
      for (let a = o; a && a !== g; a = a.parent) if (a.visible === false) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      const bb = o.geometry.boundingBox; if (!bb || !isFinite(bb.min.x)) return;
      const ck = kp.k || 1, cx = (bb.min.x + bb.max.x) / 2, cy = (bb.min.y + bb.max.y) / 2, cz = (bb.min.z + bb.max.z) / 2;
      for (let i = 0; i < 8; i++) {
        q.set(cx + ((i & 1 ? bb.max.x : bb.min.x) - cx) * ck, cy + ((i & 2 ? bb.max.y : bb.min.y) - cy) * ck, cz + ((i & 4 ? bb.max.z : bb.min.z) - cz) * ck);
        pts.push(q.clone().applyMatrix4(o.matrixWorld).applyMatrix4(inv));
      }
    });
    if (!pts.length) return false;
    const PM = null, w = new V3();   // 投影の舞台の座標で（guardKeeps と同じ）
    const rect = (k, tx, ty) => {
      let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
      for (const p of pts) { w.set(p.x * k + tx, p.y * k + ty, p.z); if (PM) w.applyMatrix4(PM); const [x, y] = v.proj(w.x, w.y, w.z); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      return { x0, x1, y0, y1 };
    };
    const H = v.top - v.bottom, ndc = y => (y - (v.top + v.bottom) / 2) / (H / 2);
    const T = { x0: sc.x0 != null ? sc.x0 / v.halfW + 0.03 : -0.9, x1: sc.x1 != null ? sc.x1 / v.halfW - 0.03 : 0.9, y0: ndc(sc.y0) + 0.05, y1: ndc(sc.y1) - 0.03 };
    const zc = pts.reduce((a, p) => a + p.z, 0) / pts.length, per = (v.eyeZ - zc) / v.dist;   // 画面の 1（-1..1 の半分）が、その奥行きで何 m か
    let k = 0.8, tx = 0, ty = 0;
    for (let it = 0; it < 6; it++) {
      let r = rect(k, tx, ty);
      const f = Math.min((T.x1 - T.x0) / Math.max(1e-4, r.x1 - r.x0), (T.y1 - T.y0) / Math.max(1e-4, r.y1 - r.y0));
      k = Math.max(0.3, Math.min(c.kMax || 1.6, k * f));
      r = rect(k, tx, ty);
      tx += ((T.x0 + T.x1) / 2 - (r.x0 + r.x1) / 2) * v.halfW * per;
      ty += ((T.y0 + T.y1) / 2 - (r.y0 + r.y1) / 2) * (H / 2) * per;
    }
    c.vk = k; c.hx = 0; c.sx = tx; c.sy = ty;
    return true;
  }
  /** 窓（portal）に映す世界を描く。毎フレーム、本番の描画の前に screenview から呼ぶ。basePos/baseLook: つなぎのずれを足す前のカメラ */
  portalPass(renderer, camera, basePos, baseLook) {
    let scene = this.root; while (scene.parent) scene = scene.parent;
    const hosts = this.tr ? [this.tr.from, this.tr.to] : [this.cur], t = this.now / 1000;
    for (const c of hosts) {
      if (!c || !c.group.visible || !c.portals) continue;
      for (const p of c.portals) {
        const T = this.get(c.k + p.dk); if (!T || T.group.visible) continue;
        const size = renderer.getDrawingBufferSize(this._v2 || (this._v2 = new THREE.Vector2()));
        const w = Math.min(1280, Math.max(320, Math.round(size.x * 0.6))), h = Math.max(2, Math.round(w * size.y / size.x));
        if (!p.rt || p.rt.width !== w || p.rt.height !== h) { if (p.rt) p.rt.dispose(); p.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType }); p.mat.uniforms.map.value = p.rt.texture; }
        p.mat.uniforms.res.value.copy(size);
        if (!T._pl) { T.group.traverse(o => o.layers.enable(2)); T._pl = true; }
        if (!this._plit) { scene.traverse(o => { if (o.isLight) o.layers.enable(2); }); this._plit = true; }
        const rc = this._pc || (this._pc = new THREE.PerspectiveCamera()), lk = this._v3 || (this._v3 = new V3());
        rc.fov = camera.fov; rc.aspect = camera.aspect; rc.near = camera.near; rc.far = camera.far; rc.updateProjectionMatrix();
        rc.position.copy(basePos); lk.copy(baseLook); if (p.cam) { rc.position.add(p.cam.pos); lk.add(p.cam.look); }
        rc.lookAt(lk); rc.layers.set(2); rc.updateMatrixWorld(true);
        T.pose({ p: 1, a: 1 }); if (T.exit) T.exit(0); if (T.hold) T.hold(0);
        for (const f of T.idle) f(t, Math.max(0, t - T.tIn));
        const fog = scene.fog, fc = fog && fog.color.clone(); if (fog && T.wallHex) fog.color.set(T.wallHex);
        const prev = renderer.getRenderTarget(), cc = renderer.getClearColor(this._cc || (this._cc = new THREE.Color())), ca = renderer.getClearAlpha();
        renderer.setRenderTarget(p.rt); renderer.setClearColor(T.wallHex || "#000000", 1); renderer.clear(); renderer.render(scene, rc);
        renderer.setRenderTarget(prev); renderer.setClearColor(cc, ca); if (fog) fog.color.copy(fc);
        T.group.visible = false;
      }
    }
  }
  /** セットの中の点を、ずらしを足した舞台の座標に */
  wpos(c, p) { const k = c.vk || 1, hx = c.hx || 0; return new V3(hx + (p.x - hx) * k + (c.sx || 0), p.y * k + (c.sy || 0), p.z); }

  get(k) {
    if (!BUILD[k]) return null;
    if (!this.sets[k]) { const c = new SetCtx(k, SPEC[k].pal, this.low); c.noFloor = Boolean(this.noFloor); c.nv = Boolean(this.view); BUILD[k](c); if (DEEP && !this.low) c.group.traverse(o => { if (o.isMesh && !o.material.isMeshBasicMaterial) { o.castShadow = true; o.receiveShadow = true; } }); /* 置き終えた形で測ってから寄せる */ c.pose({ p: 1, a: 1 }); this.shift(c); c.pose({ p: 1, a: 1 }); for (const f of c.idle) f(0, 0); c.group.visible = false; this.holder.add(c.group); this.sets[k] = c; }
    return this.sets[k];
  }

  /** k（0..21）へ。instant: 動きなしで切り替え。戻るときは速い横送り */
  /** 12/1 本人：ページ i → i+1 のつなぎ方（同じセットを2回使うページは TR_PAGE で別に） */
  trOf(i) { return TR_PAGE[i] || (SPEC[i] && SPEC[i].tr) || null; }

  /** 12/1 本人「何ページも一気に移動するときも、途中のつなぎを順に」：1ページずつ速めにたどる */
  go(k, { instant = false } = {}) {
    k = Math.max(0, Math.min(SPEC.length - 1, k | 0));
    this.queue = null;
    if (this.tr) this.finish();
    const prev = this.k, n = Math.abs(k - prev);
    if (!instant && n > 1 && prev > 0 && k > 0 && this.cur) {
      this.queue = k; this.qdur = Math.max(380, Math.min(900, 5200 / n));
      return this._go(prev + Math.sign(k - prev), { fast: true });
    }
    return this._go(k, { instant });
  }

  _go(k, { instant = false, fast = false } = {}) {
    if (this.tr) this.finish();
    if (k === this.k && !instant) return;
    const prev = this.k, from = this.cur, to = this.get(k);
    this.k = k;
    if (instant || (!from && !to)) {
      if (from && from !== to) from.hide();
      this.cur = to; if (to) { to.pose({ p: 1, a: 1 }); if (to.exit) to.exit(0); to.tIn = this.now / 1000 - 1; }
      this.fx.off(); this.tr = null; return;
    }
    // 12/1 本人「前のページに戻すときはアニメーション逆再生」：戻るときは、同じつなぎを後ろから再生する
    const fwd = k === prev + 1, back = k === prev - 1, spec = from && to ? (fwd ? this.trOf(prev) : back ? this.trOf(k) : null) : null;
    let type, a1 = 0, a2 = 0, opt = null, dur, rev = false;
    if (!from) { type = "IN"; dur = 1700; }
    else if (!to) { type = "OUT"; dur = 500; }
    else if (spec) { [type, a1, a2, opt] = spec; rev = back; dur = DUR[type] || 1400; }
    else { type = "T1"; a1 = k > prev ? 1 : -1; a2 = 0; dur = 800; }
    if (fast) dur = Math.min(dur, this.qdur || dur);
    if (to) { if (type !== "PORTAL" || !to._pl) to.tIn = this.now / 1000 + dur / 2000; if (to.exit) to.exit(0); }
    const F = rev ? to : from, T = rev ? from : to;   // F → T が前向きの順
    this.tr = { type, a1, a2, opt: opt || {}, dur, t0: null, from: F, to: T, dest: to, src: from, rev, quick: dur === 800 };
    if (type === "M1") { this.tr.m = this.matchPts(F, T, a1, a2); }
    if (type === "MATCH" || type === "DIVE" || type === "CITY") {
      const m = this.tr.m = this.matchPts(F, T, a1, a2);
      m.R = Math.max(1 / 30, Math.min(30, m.B.r / m.A.r));
      if (opt && opt.R) m.R = opt.R;   // 寄る強さを決め打ち（例：壁のモニターの中へ入り込む）
      if (opt && opt.tint) {   // 前の物の色を、次の物の色へ（例：地図の鹿児島だけ、県のオレンジに）
        const obj = (c, nm) => { const kp = c.keeps && c.keeps.find(x => x.name === nm); return kp && kp.obj; };
        const mat = o => { let r = null; if (o) o.traverse(x => { if (!r && x.isMesh && x.material && x.material.color) r = x.material; }); return r; };
        const mA = mat(obj(F, a1)), mB = mat(obj(T, a2));
        if (mA && mB) this.tr.tint = { mat: mA, c0: mA.color.clone(), c1: mB.color.clone() };
      }
    }
    if (type === "PORTAL") {   // 窓のある世界（H）と、窓の中の世界（I）。窓が画面いっぱいになる拡大率と、画面の真ん中へ寄せるずれ
      const H = opt && opt.out ? T : F, t = this.now / 1000;
      if (H.hold) { H.hold(1); for (const f of H.idle) f(t, Math.max(0, t - H.tIn)); }   // 止まった姿で測る
      const A = this.matchPts(H, H, a1, a1).A, v = this.view, a = v ? v.aspect : 16 / 9, th = v && v.tanH ? v.tanH : 0.344;
      if (H.hold) H.hold(0);
      const lookY = 1.85 - Math.max(0, Math.min(0.35, (1 / a - 0.8) * 0.25)), Hs = 2 * (CAM.z + 0.62) * th;
      const pt = H.portals && (H.portals.find(x => x.name === a1) || H.portals[0]);
      this.tr.m = { A, S: Math.max(1.5, 1.12 * Hs * Math.max(a, 1) * ((opt && opt.sk) || 1) / A.r), Pc: new V3(0, CAM.y + (lookY - CAM.y) * (CAM.z + 0.62) / CAM.z, -0.62), pt };
    }
    if (type === "GALE") {    // 吹き飛ぶ物（前の世界の物を左から順に）と、追い風で入ってくる物
      const big = o => o === F.wallM || o === F.floorM || (o.isMesh && o.geometry.parameters && (o.geometry.parameters.width || 0) * o.scale.x > 10);
      const kids = F.group.children.filter(o => !big(o));   // 壁と床と横いっぱいの帯は残す（物だけ飛ぶ）
      const wx = o => o.getWorldPosition(new V3()).x, r = rng(31);
      this.tr.blow = kids.map(o => ({ o, p: o.position.clone(), s: o.scale.clone(), x: wx(o), j: r(), h: 0.4 + r() * 1.6 })).sort((a, b) => a.x - b.x);
      this.tr.blow.forEach((b, i, all) => { b.rank = all.length > 1 ? i / (all.length - 1) : 0; });
      this.tr.sails = (T.gust || []).map(o => ({ o, p: o.position.clone() }));
    }
    if (type === "NIGHT") {   // 次のページの床の円の場所に魔法陣を出し、そこから物がせり上がる
      const kp = T.keeps && (T.keeps.find(x => x.name === (a1 || "ブース")) || T.keeps.find(x => x.name === "床の円"));
      this.tr.cB = kp ? this.wpos(T, new V3(kp.obj.position.x, 0, kp.obj.position.z)) : this.wpos(T, new V3(T.focus.x, 0, T.focus.z));   // 物の足もとの床
      this.tr.rise = (T.rise || []).map(o => [o, o.position.y]);
    }
    if (type === "CIRCLE") {
      const kp = F.keeps && F.keeps.find(x => x.name === "魔法陣");
      this.tr.cA = kp ? this.wpos(F, kp.obj.getWorldPosition(new V3()).sub(new V3())) : this.wpos(F, new V3(F.focus.x, 0, F.focus.z));
    }
    this.step(this.tr, rev ? 1 : 0);
  }

  finish() {
    const tr = this.tr; if (!tr) return;
    if (tr.src && tr.src !== tr.dest) tr.src.hide();
    if (tr.dest) tr.dest.pose({ p: 1, a: 1 });
    if (tr.tint) tr.tint.mat.color.copy(tr.tint.c0);
    if (tr.rise) for (const [o, y] of tr.rise) o.position.y = y;
    if (tr.blow) for (const b of tr.blow) { b.o.position.copy(b.p); b.o.scale.copy(b.s); }
    if (tr.sails) for (const b of tr.sails) b.o.position.copy(b.p);
    if (tr.from && tr.from.exit && tr.from !== tr.dest) tr.from.exit(0);
    if (tr.type === "PORTAL") for (const c of [tr.from, tr.to]) { if (c.hold) c.hold(0); for (const p of c.portals || []) p.mat.uniforms.k.value = p.k; }
    this.cur = tr.dest; this.fx.off(); this.tr = null;
    this.cam.pos.set(0, 0, 0); this.cam.look.set(0, 0, 0); this.cam.roll = 0;
  }

  /** 毎フレーム。now は performance.now() の ms */
  tick(now) {
    this.now = now;
    const t = now / 1000, tr = this.tr;
    if (tr) {
      if (tr.t0 == null) tr.t0 = now;
      const u = clamp01((now - tr.t0) / tr.dur);
      this.step(tr, tr.rev ? 1 - u : u);
      if (u >= 1) { this.finish(); if (this.queue != null && this.k !== this.queue) this._go(this.k + Math.sign(this.queue - this.k), { fast: true }); else this.queue = null; }
    } else if (this.k + 1 < SPEC.length && !this.sets[this.k + 1]) this.get(this.k + 1);   // 止まっているあいだに次のセットを作っておく
    for (const s of tr ? [tr.from, tr.to] : [this.cur]) if (s && s.group.visible) for (const f of s.idle) f(t, Math.max(0, t - s.tIn));
  }

  /** 12/1 本人「布石の物にズームすると次のページが現れる」：前の物と次の物の、置き場所（holder の中）・まわる中心（set の中）・見かけの大きさ */
  matchPts(from, to, nA, nB) {
    const one = (c, name, def) => {
      c.pose({ p: 1, a: 1 }); c.group.updateMatrixWorld(true);
      const kp = name && c.keeps && c.keeps.find(k => k.name === name), inv = this.holder.matrixWorld.clone().invert();
      let ctr, size;
      const b = kp && new THREE.Box3().setFromObject(kp.obj);
      if (b && !b.isEmpty() && isFinite(b.min.x)) {
        b.applyMatrix4(inv); const sz = b.getSize(new V3());
        ctr = b.getCenter(new V3()); size = Math.max(0.3, Math.max(sz.x, sz.y) * (kp.k || 1));
      } else { ctr = new V3().copy(def).applyMatrix4(c.group.matrixWorld).applyMatrix4(inv); size = 1.4; }
      const loc = c.group.worldToLocal(ctr.clone().applyMatrix4(this.holder.matrixWorld)), P = proj(ctr, -0.62);
      return { ctr, loc, P, r: size * (CAM.z + 0.62) / Math.max(0.5, CAM.z - ctr.z) };   // r：z=-0.62 の面での大きさ
    };
    const A = one(from, nA === "*" ? null : nA, from.hero || from.focus), B = one(to, nB === "*" ? null : nB, nB === "*" ? (to.hero || to.focus) : (to.focusIn || to.focus));
    const v = this.view, H = 2 * (CAM.z + 0.62) * (v && v.tanH ? v.tanH : 0.33), want = H * 1.9;
    if (nA === "*") A.r = H; if (nB === "*") B.r = H;
    return { A, B, sA: Math.max(2.5, Math.min(14, want / A.r)), sB: Math.max(2, Math.min(14, want / B.r)) };
  }

  step(tr, u) {
    const { from, to, type } = tr, fx = this.fx, cam = this.cam, pal = to ? to.pal : SPEC[0].pal;
    cam.pos.set(0, 0, 0); cam.look.set(0, 0, 0); cam.roll = 0;
    const zf = -0.62;
    if (type === "IN") {                              // 12/1 本人：表紙が粒になって消えていく裏に、2枚目の空間がもう全部ある（組み上がりは見せない）
      to.pose({ p: 1, a: 1 });
    } else if (type === "OUT") {
      from.pose({ p: 1, a: 1 - smooth(u) });
    } else if (type === "T1" || type === "T3") {      // 横・縦へ流す（T1は速く、スピード線。T3は線に乗っていく）
      const dx = tr.a1, dy = tr.a2, D = dx ? 14.6 : 7.8;
      const e = type === "T1" ? inOut(u) : smooth(smooth(u));
      const a = dy ? 0.35 : 0;                          // 縦のときは床が見えすぎないよう少し薄める
      from.pose({ p: 1, a: 1 - a * smooth(u * 2), ox: -dx * D * e, oy: -dy * D * e });
      to.pose({ p: type === "T3" ? 0.55 + 0.45 * smooth((u - 0.45) / 0.5) : 0.6 + 0.4 * smooth((u - 0.4) / 0.5), a: 1 - a * (1 - smooth(u * 2 - 1)), ox: dx * D * (1 - e), oy: dy * D * (1 - e) });
      const b = bell(u);
      if (type === "T1") {
        fx.speed(u, dx, dy, pal, tr.quick ? 0.7 : 1);
        const k = tr.quick ? 0.5 : 1;
        cam.pos.set(dx * 0.7 * b * k, dy * 0.45 * b * k, 0); cam.look.set(dx * 1.1 * b * k, dy * 0.8 * b * k, 0); cam.roll = dx * 0.07 * Math.sin(TAU * u) * k;
      } else {
        fx.speed(u, dx, dy, pal, 0.35);
        const op = tr.opt || {};
        if (op.exit && from.exit) from.exit(u);
        cam.pos.set(dx * 0.55 * b, dy * 0.4 * b, 0.25 * b); cam.look.set(dx * 0.55 * b, dy * 0.4 * b, 0); cam.roll = dx * 0.03 * Math.sin(TAU * u);
        // 道の線：出ていく世界の点から、入ってくる世界の点へ
        const A = proj(this.wpos(from, from.focus), -0.7), B = proj(this.wpos(to, to.focusIn || to.focus), -0.7);
        A.x += -dx * D * e; A.y += -dy * D * e; B.x += dx * D * (1 - e); B.y += dy * D * (1 - e);
        const L = Math.hypot(B.x - A.x, B.y - A.y), ang = Math.atan2(B.y - A.y, B.x - A.x), show = smooth(u / 0.12) * (1 - smooth((u - 0.86) / 0.14));
        fx.dash.visible = show > 0.01 && op.rider !== "none"; fx.dash.material.color.set(pal[0]);
        fx.q.setFromAxisAngle(fx.v.set(0, 0, 1), ang);
        for (let i = 0; i < fx.nDash; i++) { const f = (i + 0.5) / fx.nDash; fx.v.set(lerp(A.x, B.x, f), lerp(A.y, B.y, f) + Math.sin(f * PI) * (dx ? 0.9 : 0), -0.7); fx.s.set(L / fx.nDash * 0.55, 0.09 * show, 1); fx.mt.compose(fx.v, fx.q, fx.s); fx.dash.setMatrixAt(i, fx.mt); }
        fx.dash.instanceMatrix.needsUpdate = true;
        const f = smooth(u), rd = op.rider && fx.riders[op.rider], ri = rd || fx.rider;
        ri.visible = show > 0.01 && op.rider !== "none"; ri.position.set(lerp(A.x, B.x, f), lerp(A.y, B.y, f) + Math.sin(f * PI) * (dx ? 0.9 : 0), -0.66);
        if (rd) {
          const f2 = Math.min(1, f + 0.02), dyy = (lerp(A.y, B.y, f2) + Math.sin(f2 * PI) * (dx ? 0.9 : 0)) - ri.position.y, dxx = lerp(A.x, B.x, f2) - ri.position.x;
          ri.rotation.z = op.rider === "plane" ? Math.atan2(dyy, dxx) : Math.sin(u * 9) * 0.12;
          ri.scale.setScalar(0.34 * show * (1 + Math.sin(u * 30) * 0.04)); rd.userData.A.color.set(op.rider === "bubble" ? "#e6fbff" : pal[2]); rd.userData.B.color.set(pal[0]);
        } else { fx.rider.scale.setScalar(0.3 * show * (1 + Math.sin(u * 30) * 0.06)); fx.riderA.material.color.set(pal[2]); fx.riderB.material.color.set(pal[0]); }
      }
    } else if (type === "T2") {                       // 飛び込む：物の光が広がって画面を満たし、次の世界の物から開く
      const F = from.focus, T = to.focusIn || to.focus, h = 0.5;
      if (u < h) {
        const v = u / h, A = proj(this.wpos(from, F), zf);
        from.pose({ p: 1, a: 1, s: 1 + 0.9 * inCubic(v), fx: F.x, fy: F.y });
        to.group.visible = false;
        fx.disc.visible = true; fx.disc.material.color.set(pal[0]); fx.disc.position.copy(A); fx.disc.scale.setScalar(0.001 + 13 * inCubic(v));
        fx.iris[0].visible = fx.iris[1].visible = false;
      } else {
        const v = (u - h) / (1 - h), B = proj(this.wpos(to, T), zf);
        from.group.visible = false; fx.disc.visible = false;
        to.pose({ p: 0.35 + 0.65 * smooth(v * 1.3), a: 1, s: 1.5 - 0.5 * outCubic(v), fx: T.x, fy: T.y });
        fx.iris.forEach((m, i) => { const w = clamp01(v * 1.25 - i * 0.2); m.visible = w < 1; m.material.color.set(pal[i ? 2 : 0]); m.position.copy(B); m.position.z = zf - i * 0.02; m.scale.setScalar(0.001 + 13 * outCubic(w)); });
      }
      cam.pos.set(0, 0, -0.9 * bell(u)); cam.roll = 0.03 * Math.sin(TAU * u);
    } else if (type === "M1") {                       // 前のページの物に寄っていき、同じ場所・同じ大きさで次のページの物に入れかわり、引いて次のページになる
      const m = tr.m, mid = 0.5, Pm = new V3().lerpVectors(m.A.P, m.B.P, 0.5);
      const e1 = Math.pow(clamp01(u / mid), 2.2), e2 = outCubic(clamp01((u - mid) / (1 - mid))), cf = smooth((u - 0.43) / 0.14);
      const off = (Q, R, zc, k) => { const d = (CAM.z - zc) / (CAM.z + 0.62) / (k || 1); return [(R.x - Q.x) * d, (R.y - Q.y) * d]; };
      if (cf < 1) {
        const sA = u < mid ? 1 + (m.sA - 1) * e1 : m.sA * (1 + 0.6 * (u - mid) / (1 - mid)), [ox, oy] = off(m.A.P, Pm, m.A.ctr.z, from.vk), w = smooth(u / mid);
        from.pose({ p: 1, a: 1 - cf, s: sA, fx: m.A.loc.x, fy: m.A.loc.y, ox: ox * w, oy: oy * w });
        if (from.floorM) from.floorM.visible = !from.noFloor && !from.bareFloor && !from.hiFloor;
      } else from.group.visible = false;
      if (cf > 0) {
        const sB = 1 + (m.sB - 1) * (1 - e2), [ox, oy] = off(m.B.P, Pm, m.B.ctr.z, to.vk), w = 1 - smooth((u - mid) / (1 - mid));
        to.pose({ p: 1, a: cf, s: sB, fx: m.B.loc.x, fy: m.B.loc.y, ox: ox * w, oy: oy * w });
        if (to.floorM) to.floorM.visible = !to.noFloor && !to.bareFloor && !to.hiFloor;
      } else to.group.visible = false;
      cam.pos.set(0, 0, -0.5 * bell(u)); cam.roll = 0.02 * Math.sin(TAU * u);
    } else if (type === "MATCH") {                    // 12/1 本人：前の物に寄って（または引いて）、そのまま次のページの物になる。1つの空間の中の連続したズーム
      const m = tr.m, R = m.R, zin = R >= 1, e = inOut(u);
      const sA = Math.pow(R, e), sB = Math.pow(R, e - 1), P = new V3().lerpVectors(m.A.P, m.B.P, e);
      const off = (Q, Rr, zc, k) => { const d = (CAM.z - zc) / (CAM.z + 0.62) / (k || 1); return [(Rr.x - Q.x) * d, (Rr.y - Q.y) * d]; };
      const aF = zin ? 1 - smooth((e - 0.55) / 0.35) : 1 - smooth((e - 0.5) / 0.4), aT = zin ? smooth((e - 0.35) / 0.4) : smooth((e - 0.02) / 0.4);
      if (aF > 0.003) { const [ox, oy] = off(m.A.P, P, m.A.ctr.z, from.vk); from.pose({ p: 1, a: aF, s: sA, fx: m.A.loc.x, fy: m.A.loc.y, ox, oy }); if (from.floorM) from.floorM.visible = !from.noFloor && !from.bareFloor && !from.hiFloor; } else from.group.visible = false;
      if (aT > 0.003) { const [ox, oy] = off(m.B.P, P, m.B.ctr.z, to.vk); to.pose({ p: 1, a: aT, s: sB, fx: m.B.loc.x, fy: m.B.loc.y, ox, oy }); if (to.floorM) to.floorM.visible = !to.noFloor && !to.bareFloor && !to.hiFloor; } else to.group.visible = false;
      if (tr.tint) tr.tint.mat.color.copy(tr.tint.c0).lerp(tr.tint.c1, smooth((u - 0.06) / 0.4));
      cam.pos.set(0, 0, (zin ? -0.35 : 0.35) * bell(u)); cam.roll = 0.015 * Math.sin(TAU * u);
    } else if (type === "DIVE") {                     // 12/1 本人：海へ寄って水面を抜けて海中へ（up：海中から浮かんで水面に出て、地図へ引く）
      const m = tr.m, up = Boolean(tr.opt.up), R = m.R, sea = "#0d4f6e", foam = "#bff3ff";
      // 寄る・引くは MATCH と同じ式。潜るときは前半で寄り、浮かぶときは後半で引く
      const e = up ? inOut(clamp01((u - 0.45) / 0.55)) : inOut(clamp01(u / 0.55));
      const sA = Math.pow(R, e), sB = Math.pow(R, e - 1), P = new V3().lerpVectors(m.A.P, m.B.P, e);
      const off = (Q, zc, k) => { const d = (CAM.z - zc) / (CAM.z + 0.62) / (k || 1); return [(P.x - Q.x) * d, (P.y - Q.y) * d]; };
      // 水面：潜るときは下から上へ抜け（画面が水の色になり、海中の世界が出る）、浮かぶときは上から下へ抜ける
      const w = up ? clamp01((u - 0.08) / 0.4) : clamp01((u - 0.3) / 0.32), yTop = up ? lerp(5.4, -1.8, inOut(w)) : lerp(-1.8, 5.4, inOut(w));   // 画面に見えるのは水面の高さ -1〜4.3 ぐらい
      const cover = up ? 1 - smooth((u - 0.42) / 0.22) : smooth((u - 0.5) / 0.08) * (1 - smooth((u - 0.62) / 0.25));
      const wv = up ? u < 0.66 : u > 0.25 && u < 0.88;
      fx.water.visible = wv; if (wv) {
        fx.waterM.color.set(sea); fx.foamM.color.set(foam);
        // 水の面の上の端（水面）が通りすぎたあとは、画面いっぱいの水の色を薄めていく
        const full = up ? u > 0.48 : u > 0.62;
        fx.water.position.set(Math.sin(u * 9) * 0.3, full ? 40 : yTop, zf + 0.02); fx.water.children[1].visible = !full;
        fx.waterM.opacity = up ? (u < 0.12 ? smooth(u / 0.12) : 1) * (1 - smooth((u - 0.48) / 0.18)) : (u < 0.62 ? 1 : 1 - smooth((u - 0.62) / 0.24));
      }
      const fromUnder = up, aF = fromUnder ? 1 - smooth((u - 0.2) / 0.15) : 1 - smooth((u - 0.48) / 0.1), aT = fromUnder ? smooth((u - 0.4) / 0.2) : smooth((u - 0.56) / 0.12);
      if (aF > 0.003) {
        if (up) from.pose({ p: 1, a: aF, oy: -3.5 * inCubic(clamp01(u / 0.45)) });   // 海中の世界は下へ流れる（自分が上へ昇る）
        else { const [ox, oy] = off(m.A.P, m.A.ctr.z, from.vk); from.pose({ p: 1, a: aF, s: sA, fx: m.A.loc.x, fy: m.A.loc.y, ox, oy }); }
        if (from.floorM) from.floorM.visible = !from.noFloor && !from.bareFloor && !from.hiFloor;
      } else from.group.visible = false;
      if (aT > 0.003) {
        if (!up) to.pose({ p: 1, a: aT, oy: -2.2 * (1 - outCubic(clamp01((u - 0.55) / 0.45))) });   // 海の底の世界が下からせり上がる
        else { const [ox, oy] = off(m.B.P, m.B.ctr.z, to.vk); to.pose({ p: 1, a: aT, s: sB, fx: m.B.loc.x, fy: m.B.loc.y, ox, oy }); }
        if (to.floorM) to.floorM.visible = !to.noFloor && !to.bareFloor && !to.hiFloor;
      } else to.group.visible = false;
      // 泡（下から上へ。浮かぶときは自分を追い越して上へ）
      const pv = up ? clamp01(u / 0.55) : clamp01((u - 0.42) / 0.5), pos = fx.burst.geometry.attributes.position, col = fx.burst.geometry.attributes.color;
      fx.burst.visible = pv > 0 && pv < 1; fx.burst.material.opacity = 0.85 * bell(pv); fx.burst.material.size = 0.07;
      for (let i = 0; i < fx.nP; i++) { const sd = fx.pSeed[i], f = (sd[2] + pv * (1.2 + sd[2])) % 1; pos.setXYZ(i, sd[0] * 0.38 + Math.sin(pv * 8 + i) * 0.05, lerp(-1.4, 5, f), zf + 0.03); fx.col.set(i % 3 ? foam : "#ffffff"); col.setXYZ(i, fx.col.r, fx.col.g, fx.col.b); }
      pos.needsUpdate = true; col.needsUpdate = true;
      cam.pos.set(0, (up ? 0.4 : -0.4) * bell(u), (up ? 0.25 : -0.3) * bell(u)); cam.roll = 0.02 * Math.sin(TAU * u);
    } else if (type === "PORTAL") {                   // 12/1 本人：窓（ポスター・モニター・グラスのレンズ）へ寄ると、中に映っていた世界がそのまま本物になる。切れ目なし
      const m = tr.m, op = tr.opt, out = Boolean(op.out), H = out ? to : from, I = out ? from : to, v = out ? 1 - u : u, vc = op.vc || 0.58, z0 = op.z0 || 0;
      if (H.hold) H.hold(clamp01(v / Math.max(0.05, z0 || vc * 0.5)));
      if (v < vc) {
        const x = clamp01((v - z0) / (vc - z0)), e = lerp(x * x, inOut(x), 0.25), sc = Math.pow(m.S, e), w = (sc - 1) / (m.S - 1);
        const d = (CAM.z - m.A.ctr.z) / (CAM.z + 0.62) / (H.vk || 1);
        H.pose({ p: 1, a: 1, s: sc, fx: m.A.loc.x, fy: m.A.loc.y, ox: (m.Pc.x - m.A.P.x) * d * w, oy: (m.Pc.y - m.A.P.y) * d * w });
        if (H.floorM) H.floorM.visible = !H.noFloor && !H.bareFloor && !H.hiFloor;
        I.group.visible = false;
        if (m.pt) m.pt.mat.uniforms.k.value = Math.max(m.pt.k, smooth((e - 0.5) / 0.42));
      } else {
        H.group.visible = false; I.pose({ p: 1, a: 1 });
        const q = 1 - outCubic(clamp01((v - vc) / (1 - vc))), ca = m.pt && m.pt.cam;
        if (ca) { cam.pos.copy(ca.pos).multiplyScalar(q); cam.look.copy(ca.look).multiplyScalar(q); }
      }
    } else if (type === "IRIS") {                     // スポットライト：まわりが暗くなって光の輪だけ残り、輪の中が次のページになって広がる
      const A = proj(this.wpos(from, from.focus), zf), B = proj(this.wpos(to, to.focusIn || to.focus), zf), small = 0.62;
      const r = u < 0.42 ? lerp(15, small, inOut(u / 0.42)) : u < 0.56 ? small : lerp(small, 15, inOut((u - 0.56) / 0.44));
      const P = new V3().lerpVectors(A, B, smooth((u - 0.4) / 0.18)), half = u < 0.49;
      fx.iris.forEach((m, i) => { m.visible = r < 14.5; m.material.color.set(i ? pal[0] : "#08080d"); m.position.set(P.x, P.y, zf - i * 0.01); m.scale.setScalar(r * (i ? 0.94 : 1)); });
      from.pose({ p: 1, a: half ? 1 : 0, s: 1 + 0.06 * smooth(u / 0.45), fx: from.focus.x, fy: from.focus.y });
      to.pose({ p: 1, a: half ? 0 : 1, s: 1.06 - 0.06 * smooth((u - 0.5) / 0.5), fx: (to.focusIn || to.focus).x, fy: (to.focusIn || to.focus).y });
      cam.roll = 0.012 * Math.sin(TAU * u);
    } else if (type === "CIRCLE") {                   // 12/1 本人「魔法陣でワープ」：床に魔法陣が光り、光の柱に包まれて、次のページの魔法陣から出てくる
      const A = proj(tr.cA, zf), B = proj(this.wpos(to, new V3((to.focusIn || to.focus).x, 0, (to.focusIn || to.focus).z)), zf);
      const g1 = smooth(u / 0.3), half = u < 0.5;
      fx.mcM.color.set(half ? pal[0] : pal[0]); fx.beamM.color.set(pal[2] === "#141014" ? pal[1] : pal[2]);
      const Pc = half ? A : B, sc = half ? 0.25 + g1 * 1.1 + Math.pow(clamp01((u - 0.3) / 0.2), 3) * 9 : lerp(10, 1.0, outCubic(clamp01((u - 0.5) / 0.3)));
      fx.mc.visible = u < 0.97; fx.mc.position.set(Pc.x, Pc.y, zf + 0.01); fx.mc.rotation.set(-1.15, 0, u * 7); fx.mc.scale.setScalar(sc);
      fx.mcM.opacity = half ? 0.35 + 0.65 * g1 : 1 - smooth((u - 0.75) / 0.22);
      const bw = half ? g1 * (1 - smooth((u - 0.38) / 0.12)) : bell((u - 0.5) / 0.4) * 0.7;
      fx.beam.visible = bw > 0.01; fx.beam.position.set(Pc.x, Pc.y + 6, zf + 0.005); fx.beam.scale.set(Math.max(0.01, sc * 1.6), 12, 1); fx.beamM.opacity = 0.45 * bw;
      const fl = clamp01((u - 0.36) / 0.14), op = clamp01((u - 0.5) / 0.28);
      fx.disc.visible = fl > 0 && u < 0.5; fx.disc.material.color.set(pal[0]); fx.disc.position.set(A.x, A.y, zf - 0.02); fx.disc.scale.setScalar(0.001 + 14 * inCubic(fl));
      fx.iris[0].visible = !half && op < 1; fx.iris[0].material.color.set(pal[0]); fx.iris[0].position.set(B.x, B.y, zf - 0.02); fx.iris[0].scale.setScalar(0.001 + 15 * outCubic(op));
      from.pose({ p: 1, a: half ? 1 : 0, s: 1 + 0.35 * inCubic(u / 0.5), fx: tr.cA.x, fy: tr.cA.y });
      to.pose({ p: 1, a: half ? 0 : 1, s: 1.3 - 0.3 * outCubic(clamp01((u - 0.5) / 0.5)), fx: (to.focusIn || to.focus).x, fy: 0 });
      cam.pos.set(0, -0.3 * bell(u), -0.6 * bell(u)); cam.roll = 0.04 * Math.sin(TAU * u);
    } else if (type === "CITY") {                     // 12/1 本人：全国の地図から東京にズームインして、高層ビル群の谷間を抜け、都会の夜のイベント会場へ
      const m = tr.m, R = m.R, e = inOut(clamp01(u / 0.42));
      const sA = Math.pow(R, e), P = new V3().lerpVectors(m.A.P, m.B.P, e);
      const off = (Q, zc, k) => { const d = (CAM.z - zc) / (CAM.z + 0.62) / (k || 1); return [(P.x - Q.x) * d, (P.y - Q.y) * d]; };
      const aF = 1 - smooth((u - 0.3) / 0.14), aT = smooth((u - 0.62) / 0.2);
      if (aF > 0.003) { const [ox, oy] = off(m.A.P, m.A.ctr.z, from.vk); from.pose({ p: 1, a: aF, s: sA, fx: m.A.loc.x, fy: m.A.loc.y, ox, oy }); } else from.group.visible = false;
      if (aT > 0.003) to.pose({ p: 1, a: aT, s: 1.3 - 0.3 * outCubic(clamp01((u - 0.6) / 0.4)) }); else to.group.visible = false;
      // ビルの谷間：奥から手前へ流れる（窓の灯りは光の帯になる）
      const show = u > 0.26 && u < 0.86;
      fx.bld.visible = fx.bldW.visible = show;
      if (show) {
        fx.bld.material.color.set("#0e0820"); fx.bldW.material.color.set(pal[1]);
        let j = 0;
        for (let i = 0; i < fx.nB; i++) {
          const [x, w, d, h, ph] = fx.bSeed[i], v = clamp01((u - 0.26 - ph * 0.32) / 0.3), z = lerp(-34, 9, v), on = v > 0 && v < 1;
          fx.v.set(x, -0.2, z); fx.s.set(on ? w : 0.0001, h, d); fx.q.identity(); fx.mt.compose(fx.v, fx.q, fx.s); fx.bld.setMatrixAt(i, fx.mt);
          for (let b = 0; b < fx.nBand; b++) { fx.v.set(x, -0.2 + h * (0.18 + b * 0.16), z); fx.s.set(on ? w * 1.02 : 0.0001, 0.05, d * 1.02); fx.mt.compose(fx.v, fx.q, fx.s); fx.bldW.setMatrixAt(j++, fx.mt); }
        }
        fx.bld.instanceMatrix.needsUpdate = true; fx.bldW.instanceMatrix.needsUpdate = true;
      }
      cam.pos.set(0, -0.6 * bell((u - 0.25) / 0.6), -0.4 * bell(u)); cam.roll = 0.03 * Math.sin(TAU * u) * bell(u);
    } else if (type === "GALE") {                     // 12/1 本人：すごい強い風が吹いて全部をなぎ払い、ヨットが追い風で現れる（文字も風に乗って飛んでくる：world.js）
      fx.speed(clamp01(u / 0.8), -1, 0, [pal[1], "#ffffff", pal[0]], 1.5);   // 左から右へ吹く風の線
      // (1) 前の世界の物が、左の物から順に右へ吹き飛ぶ（くるくる舞い上がりながら）
      for (const b of tr.blow || []) {
        const v = clamp01((u - 0.04 - b.rank * 0.2) / 0.3), e = inCubic(v);
        b.o.position.set(b.p.x + 20 * e, b.p.y + b.h * Math.sin(PI * 0.5 * v) + 0.25 * Math.sin(v * 9 + b.j * 6) * v, b.p.z);
        b.o.scale.copy(b.s).multiplyScalar(1 - 0.35 * e);
      }
      const aF = 1 - smooth((u - 0.3) / 0.2), aT = smooth((u - 0.42) / 0.22);
      if (aF > 0.003) from.pose({ p: 1, a: aF }); else from.group.visible = false;
      // (2) 追い風に乗ってヨットが左から滑り込む
      const r = outBack(clamp01((u - 0.4) / 0.5), 1.1);
      for (const b of tr.sails || []) b.o.position.set(b.p.x - 16 * (1 - r), b.p.y, b.p.z);
      if (aT > 0.003) to.pose({ p: 1, a: aT, s: 1.04 - 0.04 * smooth((u - 0.4) / 0.6) }); else to.group.visible = false;
      cam.pos.set(0.35 * bell(u / 0.6), 0.1 * bell(u), 0); cam.roll = -0.045 * bell(u / 0.55) + 0.02 * Math.sin(u * 30) * bell(u / 0.5);
    } else if (type === "NIGHT") {                    // 12/1 本人：夜が更けて、怪しげな魔法陣が現れ、その中から展示のブースが出てくる
      const B = proj(tr.cB, zf), vio = "#9b3dff", mag = pal[0];
      // (1) 夜が更ける：画面全体が暗くなり、星がまたたき出す
      const dk = smooth(u / 0.38) * (1 - smooth((u - 0.62) / 0.33));
      fx.dark.visible = dk > 0.002; fx.darkM.color.set("#05020c"); fx.darkM.opacity = 0.82 * dk;
      fx.dark.position.set(0, CAM.y, zf - 0.03); fx.dark.scale.set(30, 20, 1);
      const pos = fx.burst.geometry.attributes.position, col = fx.burst.geometry.attributes.color, sv = smooth((u - 0.08) / 0.3) * (1 - smooth((u - 0.7) / 0.3));
      fx.burst.visible = sv > 0.01; fx.burst.renderOrder = 5; fx.burst.material.opacity = sv; fx.burst.material.size = 0.05;
      for (let i = 0; i < fx.nP; i++) { const sd = fx.pSeed[i], tw = 0.55 + 0.45 * Math.sin(u * 30 + i * 2.3); pos.setXYZ(i, sd[0] * 0.42, CAM.y - 0.2 + Math.abs(sd[1]) * 0.27, zf - 0.02); fx.col.set(i % 4 ? "#ffffff" : "#c9a7ff"); col.setXYZ(i, fx.col.r * tw, fx.col.g * tw, fx.col.b * tw); }
      pos.needsUpdate = true; col.needsUpdate = true;
      // (2) 怪しげな魔法陣：外の輪から順に描かれ、ゆらめきながら回る
      const g = smooth((u - 0.26) / 0.26), sc = 0.02 + 1.0 * outCubic(clamp01((u - 0.26) / 0.3));
      fx.mc.visible = g > 0.01 && u < 0.98; fx.mc.position.set(B.x, B.y, zf + 0.01); fx.mc.rotation.set(-1.2, 0, u * 5); fx.mc.scale.setScalar(sc);
      fx.mc.children.forEach((m, i) => { m.renderOrder = 5; m.visible = i < 2 + Math.floor(clamp01((u - 0.3) / 0.22) * (fx.mc.children.length - 1)); });
      fx.mcM.color.set(u < 0.55 ? vio : mag); fx.mcM.opacity = g * (0.78 + 0.22 * Math.sin(u * 47)) * (1 - smooth((u - 0.82) / 0.16));
      // 光の柱は細く、ブースがせり上がるあいだだけ
      const bw = bell((u - 0.48) / 0.45);
      fx.beam.visible = bw > 0.01; fx.beam.renderOrder = 5; fx.beamM.color.set(vio); fx.beam.position.set(B.x, B.y + 6, zf + 0.005); fx.beam.scale.set(sc * 1.25, 12, 1); fx.beamM.opacity = 0.32 * bw;
      // (3) 前の世界は闇に沈み、次の世界が闇の中から出てくる。物は魔法陣の中からせり上がる
      const aF = 1 - smooth((u - 0.4) / 0.14), aT = smooth((u - 0.46) / 0.14), r = outBack(clamp01((u - 0.5) / 0.42));
      if (aF > 0.003) from.pose({ p: 1, a: aF, s: 1 + 0.05 * u }); else from.group.visible = false;
      if (aT > 0.003) to.pose({ p: 1, a: aT }); else to.group.visible = false;
      for (const [o, y] of tr.rise || []) o.position.y = y - 2.4 * (1 - r);
      cam.pos.set(0, 0.25 * bell(u), 0.35 * bell(u)); cam.roll = 0.015 * Math.sin(TAU * u);
    } else if (type === "SPIN") {                     // ルーレットのように世界ごと回って、次のページへ
      const e = inOut(u), dir = tr.a1 || 1, ang = PI * 0.8, pv = { x: 0, y: 2.6 };
      const aF = 1 - smooth((u - 0.32) / 0.26), aT = smooth((u - 0.42) / 0.26);
      if (aF > 0.003) from.pose({ p: 1, a: aF, s: 1 - 0.3 * smooth(u / 0.6), rz: -dir * ang * e, pv }); else from.group.visible = false;
      if (aT > 0.003) to.pose({ p: 1, a: aT, s: 0.7 + 0.3 * smooth((u - 0.4) / 0.6), rz: dir * ang * (1 - e), pv }); else to.group.visible = false;
      cam.roll = -dir * 0.05 * bell(u); cam.pos.set(0, 0, 0.4 * bell(u));
    } else if (type === "LENS") {                     // グラスのレンズへ寄っていき、レンズの中が次のページの世界になって、枠が画面の外へ抜ける
      const A = proj(this.wpos(from, from.focus), zf), C = new V3(0, CAM.y + 0.35, zf), half = u < 0.46;
      const z = clamp01(u / 0.5), sc = 0.4 * Math.pow(70, Math.min(1.25, Math.pow(u / 0.5, 1.6)));
      const P = new V3().lerpVectors(A, C, smooth(z));
      fx.lens.visible = u < 0.9; fx.lens.position.set(P.x, P.y, zf + 0.02); fx.lens.scale.setScalar(sc); fx.lens.rotation.z = 0.12 * (1 - smooth(z));
      fx.lensFrM.color.set("#1b1c22"); fx.lensGlM.color.set(to.wallHex || pal[1]);
      fx.lensGlM.opacity = half ? 0.25 + 0.75 * smooth((u - 0.15) / 0.3) : 1 - smooth((u - 0.46) / 0.16);
      from.pose({ p: 1, a: half ? 1 : 0, s: 1 + 2.2 * inCubic(z), fx: from.focus.x, fy: from.focus.y });
      to.pose({ p: 1, a: half ? 0 : 1, s: 1.3 - 0.3 * outCubic(clamp01((u - 0.46) / 0.54)) });
      cam.pos.set(0, 0, -0.5 * bell(u));
    } else if (type === "DRIFT") {                    // 同じ場所のまま時間が進む（花火が消えて、月がのぼる）
      from.pose({ p: 1, a: 1 - smooth((u - 0.1) / 0.7), s: 1 + 0.04 * u });
      to.pose({ p: 1, a: smooth(u / 0.65), s: 0.96 + 0.04 * smooth(u) });
      cam.pos.set(0, 0.12 * bell(u), 0.35 * bell(u));
    } else if (type === "T4") {                       // 色の面が横切る（夕日→朝日、夕暮れ）
      const e = lerp(u, inOut(u), 0.4), x = lerp(-17, 17, e), cols = tr.a1 === "dusk" ? [pal[2], pal[1], pal[0]] : [pal[0], pal[2], pal[1]];
      const widths = [23.6, 20, 21.8];
      fx.wipe.forEach((m, i) => { m.visible = true; m.material.color.set(cols[i]); m.scale.set(widths[i], 16, 1); m.rotation.z = -0.24; m.position.set(x, 2, zf - 0.04 + (i === 1 ? 0.03 : i * 0.005)); });
      const half = u < 0.5;
      from.pose({ p: 1, a: half ? 1 : 0 }); to.pose({ p: half ? 0 : 0.3 + 0.7 * smooth((u - 0.5) / 0.4), a: half ? 0 : 1 });
      fx.sun.visible = true; fx.sun.material.color.set(tr.a1 === "dusk" ? pal[0] : pal[1]); fx.sun.scale.setScalar(1.1);
      const sy = tr.a1 === "dusk" ? lerp(4.6, 0.9, smooth(u)) : 2.4 + Math.cos(u * TAU) * 1.7;
      fx.sun.position.set(x + (tr.a1 === "dusk" ? 2.6 : -2.6), sy, zf);
      cam.roll = -0.025 * bell(u);
    } else if (type === "T5") {                       // 光の筋が広がって、粒がはじける
      // 行き先に最初の花火の位置（burstAt）があれば、はじける粒をそこに（粒がそのまま1発目の花火になる）
      const F = proj(this.wpos(to.burstAt ? to : from, to.burstAt || from.focus), zf), h = 0.5, half = u < h;
      from.pose({ p: half ? 1 - 0.7 * inCubic(u / h) : 0, a: half ? 1 : 0 });
      to.pose({ p: half ? 0 : 0.2 + 0.8 * smooth((u - h) / 0.4), a: half ? 0 : 1 });
      if (from.exit) from.exit(u);
      const start = from.exit ? 0.34 : 0, g = clamp01((u - start) / (h - start)), len = 15 * outCubic(g), wd = half ? 1 : 1 - smooth((u - h) / 0.45);
      fx.rays.visible = g > 0 && wd > 0.01; fx.rays.position.copy(F); fx.rays.rotation.z = u * 1.2;
      fx.rayM[0].color.set(pal[0]); fx.rayM[1].color.set(pal[2] === pal[0] ? pal[1] : pal[2]);
      fx.rays.children.forEach(m => m.scale.set(Math.max(0.001, wd * len), Math.max(0.001, len), 1));
      const pv = clamp01((u - start - 0.1) / (1 - start - 0.1)), pos = fx.burst.geometry.attributes.position, col = fx.burst.geometry.attributes.color;
      fx.burst.visible = pv > 0 && pv < 1; fx.burst.material.opacity = 1 - smooth((pv - 0.6) / 0.4); fx.burst.material.size = 0.22 * (1 - pv * 0.5);
      const ep = outCubic(pv);
      for (let i = 0; i < fx.nP; i++) { const s = fx.pSeed[i]; pos.setXYZ(i, F.x + s[0] * ep * (0.4 + s[2]), F.y + s[1] * ep * (0.4 + s[2]) - pv * pv * 1.5 * s[2], zf + 0.01); fx.col.set(pal[i % 3]); col.setXYZ(i, fx.col.r, fx.col.g, fx.col.b); }
      pos.needsUpdate = true; col.needsUpdate = true;
      cam.pos.set(0, 0, 0.6 * bell(u)); cam.roll = 0.04 * Math.sin(TAU * u) * (1 - u);
    }
  }

  /** いま見えているセットの壁と床の色（切り替え中は行き先）。なければ null */
  colors() { const c = this.tr ? this.tr.dest : this.cur; return c && c.wallHex ? { wall: c.wallHex, floor: c.floorHex } : null; }

  /** k の色。文字の札やドックの色づけ用 */
  palette(k) { const p = SPEC[Math.max(0, Math.min(SPEC.length - 1, k | 0))].pal; return { a: p[0], b: p[1], c: p[2] }; }

  /** つなぎのあいだだけ投影のカメラに足すずれ（落ち着いたらゼロ） */
  cameraOffset(now) {
    const tr = this.tr;
    if (!tr || tr.t0 == null) { this.cam.pos.set(0, 0, 0); this.cam.look.set(0, 0, 0); this.cam.roll = 0; return this.cam; }
    if (now != null && now !== this.now) {            // tick と違う時刻で聞かれたら、その時刻で計算し直す
      const u0 = clamp01((now - tr.t0) / tr.dur), u = tr.rev ? 1 - u0 : u0, b = bell(u), dx = tr.a1, dy = tr.a2, k = tr.quick ? 0.5 : 1, c = this.cam;
      if (!["T1", "T2", "T3", "M1", "T4", "T5"].includes(tr.type)) return this.cam;
      c.pos.set(0, 0, 0); c.look.set(0, 0, 0); c.roll = 0;
      if (tr.type === "T1") { c.pos.set(dx * 0.7 * b * k, dy * 0.45 * b * k, 0); c.look.set(dx * 1.1 * b * k, dy * 0.8 * b * k, 0); c.roll = dx * 0.07 * Math.sin(TAU * u) * k; }
      else if (tr.type === "T3") { c.pos.set(dx * 0.55 * b, dy * 0.4 * b, 0.25 * b); c.look.set(dx * 0.55 * b, dy * 0.4 * b, 0); c.roll = dx * 0.03 * Math.sin(TAU * u); }
      else if (tr.type === "T2") { c.pos.set(0, 0, -0.9 * b); c.roll = 0.03 * Math.sin(TAU * u); }
      else if (tr.type === "M1") { c.pos.set(0, 0, -0.5 * b); c.roll = 0.02 * Math.sin(TAU * u); }
      else if (tr.type === "T4") c.roll = -0.025 * b;
      else if (tr.type === "T5") { c.pos.set(0, 0, 0.6 * b); c.roll = 0.04 * Math.sin(TAU * u) * (1 - u); }
    }
    return this.cam;
  }
}

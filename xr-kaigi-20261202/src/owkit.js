// ひとつながりの世界（oneworld.js）の部品。光の当たる立体だけで作る。文字・数字・ロゴは置かない。
import * as THREE from "three";

export const V3 = THREE.Vector3, PI = Math.PI, TAU = PI * 2, RAD = PI / 180;
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const lerp = (a, b, u) => a + (b - a) * u;
export const smooth = x => { x = clamp01(x); return x * x * (3 - 2 * x); };
export const inOut = u => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
export const outBack = (u, s = 1.4) => 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2);
export const outCubic = u => 1 - Math.pow(1 - u, 3);
export function rng(seed) { let s = (seed * 7919 + 13) % 233280; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }

export const KIT = { low: false };
const MATS = new Map(), GEOS = new Map();
/** 色ごとに使い回す材質。o.e: 自分で光る強さ / o.op: 透け / o.basic: 光を受けない / o.add: 加算 / o.flat: 面ごとの陰 */
export function M(col, o = {}) {
  const key = col + "|" + (o.e || 0) + "|" + (o.op ?? 1) + "|" + (o.basic ? 1 : 0) + "|" + (o.add ? 1 : 0) + "|" + (o.flat ? 1 : 0) + "|" + (o.nofog ? 1 : 0) + "|" + (o.rough ?? "");
  let m = MATS.get(key);
  if (!m) {
    const tr = (o.op ?? 1) < 1 || !!o.add;
    const base = { color: col, transparent: tr, opacity: o.op ?? 1, depthWrite: !tr, toneMapped: false, fog: !o.nofog, side: o.side ?? THREE.FrontSide };
    m = o.basic || o.add
      ? new THREE.MeshBasicMaterial({ ...base, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending })
      : new THREE.MeshStandardMaterial({ ...base, roughness: o.rough ?? 0.8, metalness: o.metal ?? 0, flatShading: !!o.flat, emissive: o.e ? col : "#000000", emissiveIntensity: o.e || 0 });
    MATS.set(key, m);
  }
  return m;
}
export function geo(key, mk) { let g = GEOS.get(key); if (!g) GEOS.set(key, g = mk()); return g; }
function mesh(g, geom, mat, x, y, z) {
  const m = new THREE.Mesh(geom, mat); m.position.set(x, y, z);
  if (mat.isMeshStandardMaterial && !mat.transparent) { m.castShadow = true; m.receiveShadow = true; }
  if (g) g.add(m); return m;
}
const mm = c => (c && c.isMaterial ? c : M(c));
/** 箱。y は底 */
export function box(g, w, h, d, col, x = 0, y = 0, z = 0) { const m = mesh(g, geo("box", () => new THREE.BoxGeometry(1, 1, 1)), mm(col), x, y + h / 2, z); m.scale.set(w, h, d); return m; }
/** 円柱（上の半径, 下の半径, 高さ）。y は底 */
export function cyl(g, rt, rb, h, col, x = 0, y = 0, z = 0, seg = 20) { return mesh(g, geo("cy" + [rt / (rb || 1e-9), seg].join(), () => new THREE.CylinderGeometry(rt / (rb || 1), 1, 1, seg)), mm(col), x, y + h / 2, z).scl(rb || 1, h, rb || 1); }
THREE.Mesh.prototype.scl = function (x, y, z) { this.scale.set(x, y ?? x, z ?? x); return this; };
export function cone(g, r, h, col, x = 0, y = 0, z = 0, seg = 16) { return mesh(g, geo("cone" + seg, () => new THREE.ConeGeometry(1, 1, seg)), mm(col), x, y + h / 2, z).scl(r, h, r); }
export function sph(g, r, col, x = 0, y = 0, z = 0) { return mesh(g, geo("sph", () => new THREE.SphereGeometry(1, 20, 14)), mm(col), x, y, z).scl(r); }
export function ico(g, r, col, x = 0, y = 0, z = 0, d = 0) { return mesh(g, geo("ico" + d, () => new THREE.IcosahedronGeometry(1, d)), mm(col), x, y, z).scl(r); }
export function tor(g, R, r, col, x = 0, y = 0, z = 0, seg = 48) { return mesh(g, geo("tor" + [(r / R).toFixed(3), seg].join(), () => new THREE.TorusGeometry(1, r / R, 12, seg)), mm(col), x, y, z).scl(R); }
/** 平らな板（床に寝かせる円盤）。y は面の高さ */
export function disc(g, r, col, x = 0, y = 0, z = 0, seg = 48) { const m = mesh(g, geo("disc" + seg, () => new THREE.CircleGeometry(1, seg).rotateX(-PI / 2)), mm(col), x, y, z).scl(r, 1, r); m.castShadow = false; return m; }
export function ring(g, ri, ro, col, x = 0, y = 0, z = 0, seg = 64) { const m = mesh(g, geo("ring" + [(ri / ro).toFixed(3), seg].join(), () => new THREE.RingGeometry(ri / ro, 1, seg).rotateX(-PI / 2)), mm(col), x, y, z).scl(ro, 1, ro); m.castShadow = false; return m; }
/** 立てた板（壁・ポスター）。y は底 */
export function plane(g, w, h, col, x = 0, y = 0, z = 0, ry = 0) { const m = mesh(g, geo("pl", () => new THREE.PlaneGeometry(1, 1)), mm(col), x, y + h / 2, z).scl(w, h, 1); m.rotation.y = ry; return m; }
export function grp(parent, x = 0, y = 0, z = 0, ry = 0) { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; if (parent) parent.add(g); return g; }

/** 低い山（面ごとの陰）。r: すその半径, h: 高さ */
export function hill(g, r, h, col, x, y, z, seed = 1) {
  const ge = new THREE.ConeGeometry(1, 1, 9, 3), p = ge.attributes.position, rr = rng(seed);
  for (let i = 0; i < p.count; i++) { const yy = p.getY(i); if (yy < 0.49) { const k = 1 + (rr() - 0.5) * 0.35; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); p.setY(i, yy + (rr() - 0.5) * 0.08); } }
  ge.computeVertexNormals();
  return mesh(g, ge, M(col, { flat: true }), x, y + h / 2, z).scl(r, h, r);
}
/** 木（幹と葉の玉） */
export function tree(g, x, z, s = 1, leaf = "#3f8f5a") { const t = grp(g, x, 0, z); cyl(t, 0.07 * s, 0.1 * s, 0.9 * s, "#6b4a32", 0, 0, 0, 8); ico(t, 0.55 * s, M(leaf, { flat: true }), 0, 1.25 * s, 0, 1); ico(t, 0.38 * s, M(leaf, { flat: true }), 0.2 * s, 1.75 * s, 0.1 * s, 1); return t; }
/** 雲（玉のかたまり） */
export function cloud(g, x, y, z, s = 1, col = "#ffffff") { const c = grp(g, x, y, z); const m = M(col, { rough: 1 }); [[0, 0, 0, 1], [0.9, 0.1, 0.1, 0.75], [-0.85, -0.05, 0.05, 0.7], [0.35, 0.4, -0.1, 0.65], [-0.3, 0.3, 0.2, 0.55]].forEach(q => { const b = sph(c, q[3] * s, m, q[0] * s, q[1] * s, q[2] * s); b.scale.y *= 0.72; b.castShadow = false; }); return c; }
/** 机（天板と4本の脚）。原点は床の真ん中 */
export function desk(g, w, d, x, z, ry = 0, top = "#c9a877", leg = "#3a3a44") { const t = grp(g, x, 0, z, ry); box(t, w, 0.06, d, top, 0, 0.72, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(t, 0.05, 0.72, 0.05, leg, sx * (w / 2 - 0.08), 0, sz * (d / 2 - 0.08)); return t; }
export function chair(g, x, z, ry = 0, col = "#e8452c") { const t = grp(g, x, 0, z, ry); box(t, 0.42, 0.05, 0.42, col, 0, 0.44, 0); box(t, 0.42, 0.45, 0.05, col, 0, 0.5, 0.2); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(t, 0.04, 0.44, 0.04, "#2a2a30", sx * 0.18, 0, sz * 0.18); return t; }
/** モニター（脚つき）。画面の板を返す（screen） */
export function monitor(g, w, x, y, z, ry = 0, col = "#29c5e6") { const t = grp(g, x, y, z, ry), h = w * 9 / 16; box(t, w + 0.08, h + 0.08, 0.05, "#17181c", 0, 0.2, 0); box(t, 0.08, 0.2, 0.05, "#17181c", 0, 0, -0.02); box(t, 0.4, 0.02, 0.22, "#17181c", 0, 0, 0); t.userData.screen = plane(t, w, h, M(col, { basic: true }), 0, 0.24, 0.03); return t; }
/** のぼり旗 */
export function nobori(g, x, z, col, h = 2.6, ry = 0) { const t = grp(g, x, 0, z, ry); cyl(t, 0.02, 0.02, h, "#d8d2c4", 0, 0, 0, 6); box(t, 0.5, 0.02, 0.02, "#d8d2c4", 0.25, h - 0.06, 0); const f = box(t, 0.46, h * 0.68, 0.015, col, 0.26, h * 0.27, 0); t.userData.flag = f; return t; }
export function lantern(g, x, y, z, col = "#ffb347", r = 0.17) { const t = grp(g, x, y, z); const b = sph(t, r, M(col, { e: 1.4 }), 0, 0, 0); b.scale.y = r * 1.25; b.castShadow = false; cyl(t, r * 0.5, r * 0.5, 0.05, "#2a2222", 0, r * 1.2, 0, 10); cyl(t, r * 0.5, r * 0.5, 0.05, "#2a2222", 0, -r * 1.3, 0, 10); return t; }
/** テント（4本脚と屋根） */
export function tent(g, x, z, w = 2, col = "#f4ead6", ry = 0) { const t = grp(g, x, 0, z, ry); for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(t, 0.03, 0.03, 1.9, "#cfd3d6", sx * w / 2, 0, sz * w / 2, 6); const r = cone(t, w * 0.78, 0.7, M(col, { flat: true }), 0, 1.9, 0, 4); r.rotation.y = PI / 4; return t; }
/** 街灯・スポットライトの光の円すい（加算） */
export function beam(g, r, h, col, x, y, z, op = 0.12) { const m = mesh(g, geo("beam", () => new THREE.ConeGeometry(1, 1, 24, 1, true).translate(0, -0.5, 0)), M(col, { add: true, op, side: THREE.DoubleSide }), x, y, z).scl(r, h, r); m.castShadow = false; return m; }
/** 線（細い管）を点の列から */
export function tube(g, pts, r, col, closed = false) { const m = mesh(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed), Math.max(16, pts.length * 8), r, 6, closed), mm(col), 0, 0, 0); m.castShadow = false; return m; }
/** 押し出しの板（形を XZ に寝かせる）。pts: [[x,z]...]、上面が y=0、厚み 1（下へ） */
export function slabXZ(pts) {
  const s = new THREE.Shape(); pts.forEach((p, i) => (i ? s.lineTo(p[0], -p[1]) : s.moveTo(p[0], -p[1]))); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }); g.rotateX(-PI / 2); g.translate(0, -1, 0); return g;
}
/** 窓の灯りの模様（ビル用） */
let winTex = null;
export function windowsTex() {
  if (winTex) return winTex;
  const c = document.createElement("canvas"); c.width = 64; c.height = 128; const x = c.getContext("2d"), r = rng(5);
  x.fillStyle = "#20242e"; x.fillRect(0, 0, 64, 128);
  for (let j = 0; j < 16; j++) for (let i = 0; i < 6; i++) { const v = r(); x.fillStyle = v < 0.45 ? "#ffd98a" : v < 0.6 ? "#bfe6ff" : "#2c3340"; x.fillRect(4 + i * 10, 3 + j * 8, 6, 5); }
  winTex = new THREE.CanvasTexture(c); winTex.colorSpace = THREE.SRGBColorSpace; winTex.wrapS = winTex.wrapT = THREE.RepeatWrapping; return winTex;
}

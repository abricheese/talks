// ひとつながりの世界の地面・海・桜島・東京・日本の地図と、ページごとの見る場所（アンカー）。
// 座標：X 東、Z 南、Y 上。鹿児島市が原点。1 は地面に立つ場面では 1m、地図としては約600m（ジオラマ）。
import * as THREE from "three";
import { V3, PI, TAU, RAD, clamp01, lerp, smooth, rng, KIT, M, geo, box, cyl, cone, sph, ico, tor, disc, ring, grp, hill, cloud, tube, slabXZ, windowsTex } from "./owkit.js";
import { buildPlaces } from "./owplaces.js";
import { buildInsha } from "./owinsha.js";

export const XZ = (lon, lat) => [(lon - 130.56) * 150, -(lat - 31.6) * 185];
// 空と光。top: 空の上 / hor: 地平線と霧 / land・sea: 地面と海 / sun・hemi: 光の強さ / star: 星 / home: 鹿児島県を色で目立たせる
export const MOODS = {
  day: { top: "#3d8fdc", hor: "#c4e6f6", land: "#86b56e", sea: "#2f86c8", sun: 2.5, sunCol: "#fff3dc", hemi: 1.25, star: 0, home: 0 },
  hill: { top: "#2f7fd0", hor: "#d6ecd8", land: "#7fb060", sea: "#2f86c8", sun: 2.6, sunCol: "#fff0d0", hemi: 1.2, star: 0, home: 0, fog: 0.011 },
  dusk: { top: "#2b2f78", hor: "#ff9d6c", land: "#5d6a58", sea: "#3b4d92", sun: 1.9, sunCol: "#ffb27a", hemi: 0.95, star: 0.25, home: 0 },
  night: { top: "#060a1f", hor: "#2a3a78", land: "#22303a", sea: "#12245a", sun: 0.95, sunCol: "#a9c0ff", hemi: 0.75, star: 1, home: 0 },
  city: { top: "#0a1030", hor: "#3a2f6a", land: "#2a2e3c", sea: "#101c44", sun: 0.9, sunCol: "#c8d0ff", hemi: 0.9, star: 0.6, home: 0 },
  fest: { top: "#1a0b36", hor: "#7a2f5e", land: "#3a2a3a", sea: "#1a1440", sun: 0.9, sunCol: "#ffb080", hemi: 0.95, star: 0.7, home: 0 },
  magic: { top: "#0b0420", hor: "#4a1466", land: "#241630", sea: "#150a30", sun: 0.6, sunCol: "#d09cff", hemi: 0.8, star: 1, home: 0 },
  room: { top: "#4f8fd0", hor: "#cfe4ee", land: "#86b56e", sea: "#2f86c8", sun: 2.3, sunCol: "#ffeccc", hemi: 1.6, star: 0, home: 0 },
  map: { top: "#0c2738", hor: "#123d54", land: "#f1e6cf", sea: "#12405a", sun: 2.3, sunCol: "#ffffff", hemi: 1.05, star: 0, home: 1, fog: 0.012 },
  mapN: { top: "#070d26", hor: "#0f1c44", land: "#d9dcec", sea: "#0c1a44", sun: 1.9, sunCol: "#dfe6ff", hemi: 0.95, star: 0.6, home: 1, fog: 0.012 },
  mapK: { top: "#16130f", hor: "#2a241c", land: "#efe2c6", sea: "#1d3a4a", sun: 2.3, sunCol: "#ffffff", hemi: 1.05, star: 0, home: 1, fog: 0.012 },
  under: { top: "#0d6f96", hor: "#0b4a6e", land: "#d9c79a", sea: "#39b6d6", sun: 1.5, sunCol: "#bfefff", hemi: 1.3, star: 0, home: 0, fog: 0.06 },
  space: { top: "#02030a", hor: "#070a1c", land: "#8fe6c8", sea: "#113a70", sun: 2.2, sunCol: "#ffffff", hemi: 0.8, star: 1.6, home: 1, fog: 0.0 },
  strato: { top: "#040a26", hor: "#3f7fe0", land: "#86b56e", sea: "#2f86c8", sun: 2.2, sunCol: "#fff6e0", hemi: 1.1, star: 0.9, home: 0, fog: 0.012 },
  sky: { top: "#2f80d8", hor: "#a8d8f4", land: "#86b56e", sea: "#2f86c8", sun: 2.6, sunCol: "#fff6e0", hemi: 1.35, star: 0, home: 0, fog: 0.02 },
};
// ページ（セット）ごとの色（文字の札やドックの色づけ。前の版と同じ）
export const PAL = [["#7fe3c4", "#ffc46b", "#ff7a59"], ["#1cc4e8", "#f5f7f6", "#12245a"], ["#ffd21f", "#151515", "#fbf7ea"], ["#e6247d", "#4b1f8a", "#f6ead2"], ["#ffb02e", "#0d2a3a", "#f4ead6"], ["#e03a2f", "#141414", "#f3e6c8"], ["#2ee6ff", "#0a1433", "#f5f7f6"], ["#ff8a1f", "#16130f", "#f6ecd6"], ["#12a5a5", "#ff6f59", "#f4ead6"], ["#ffcf24", "#14204f", "#f4ead6"], ["#6a35b8", "#ffd23f", "#141216"], ["#e8452c", "#f4ead6", "#141212"], ["#29c5e6", "#101c44", "#f4ead6"], ["#ff7a1a", "#3b1466", "#141014"], ["#e0218a", "#f2b632", "#140a14"], ["#2bd0f0", "#f5f7f6", "#10161c"], ["#e2392e", "#f4ead6", "#151313"], ["#ffd426", "#141414", "#f5f7f6"], ["#ff5fa2", "#141c4a", "#f4ead6"], ["#7fe3c4", "#0b1e30", "#f4ead6"], ["#58b7e8", "#e8472b", "#f4ead6"], ["#ffd23a", "#0e1640", "#ea4b2d"], ["#6cc3ee", "#f4ead6", "#16181c"], ["#e6247d", "#4b1f8a", "#f2b632"], ["#7fe3c4", "#0f1e3c", "#f4ead6"], ["#ff6b4a", "#1a1430", "#f6ecd6"]];

const KAGO_LL = [[131.15, 31.48], [131.05, 31.42], [130.98, 31.22], [130.84, 31.06], [130.66, 31.0], [130.7, 31.22], [130.8, 31.4], [130.76, 31.52], [130.67, 31.53], [130.72, 31.6], [130.76, 31.7], [130.72, 31.75], [130.62, 31.68], [130.56, 31.6], [130.6, 31.45], [130.64, 31.3], [130.59, 31.17], [130.45, 31.22], [130.3, 31.25], [130.2, 31.3], [130.27, 31.45], [130.28, 31.58], [130.24, 31.76], [130.18, 31.96], [130.2, 32.04], [130.25, 32.12], [130.45, 32.08], [130.6, 32.1], [130.75, 32.05], [130.85, 31.95], [130.95, 31.82], [131.03, 31.68], [131.07, 31.57]];
const LAND_LL = [
  [[130.95, 33.95], [131.2, 33.62], [131.55, 33.68], [131.72, 33.5], [131.68, 33.3], [132.05, 33.05], [131.9, 32.8], [131.72, 32.55], [131.5, 32.2], [131.45, 31.9], [131.4, 31.55], [131.35, 31.37], [131.2, 31.45], [131.15, 31.48], [131.07, 31.57], [131.03, 31.68], [130.95, 31.82], [130.85, 31.95], [130.75, 32.05], [130.6, 32.1], [130.45, 32.08], [130.25, 32.12], [130.4, 32.2], [130.58, 32.5], [130.62, 32.68], [130.6, 32.8], [130.45, 32.98], [130.3, 33.15], [130.1, 33.1], [130.05, 32.88], [130.3, 32.8], [130.37, 32.7], [130.25, 32.58], [130.12, 32.65], [129.95, 32.78], [129.8, 32.6], [129.72, 32.85], [129.65, 33.1], [129.55, 33.35], [129.95, 33.48], [130.35, 33.62], [130.5, 33.85]],
  [[132.0, 33.35], [132.4, 33.55], [132.7, 33.85], [133.0, 34.08], [133.5, 34.15], [134.05, 34.35], [134.62, 34.2], [134.62, 33.95], [134.75, 33.82], [134.5, 33.6], [134.18, 33.25], [133.9, 33.52], [133.55, 33.5], [133.25, 33.3], [133.0, 32.72], [132.7, 32.9], [132.5, 33.2]],
  [[130.9, 33.95], [131.25, 33.93], [131.6, 34.02], [132.2, 34.12], [132.45, 34.33], [133.2, 34.38], [133.95, 34.58], [134.7, 34.75], [135.2, 34.67], [135.42, 34.6], [135.15, 34.25], [135.12, 33.9], [135.38, 33.65], [135.77, 33.45], [136.0, 33.7], [136.2, 34.05], [136.85, 34.3], [136.7, 34.5], [136.52, 34.7], [136.65, 34.98], [136.85, 35.05], [136.92, 34.72], [137.03, 34.58], [137.7, 34.68], [138.22, 34.6], [138.4, 34.95], [138.75, 34.65], [138.9, 35.05], [139.15, 35.25], [139.62, 35.15], [139.65, 35.45], [139.82, 35.66], [140.1, 35.58], [139.85, 34.92], [140.4, 35.15], [140.85, 35.72], [140.6, 36.4], [140.95, 37.0], [141.03, 38.25], [141.5, 38.35], [141.95, 39.4], [141.55, 40.5], [141.45, 41.4], [140.9, 41.52], [140.65, 41.15], [140.35, 41.25], [139.95, 40.65], [140.05, 39.75], [139.7, 39.95], [139.85, 38.95], [139.45, 38.4], [139.05, 37.92], [138.55, 37.38], [138.25, 37.17], [137.3, 36.78], [137.35, 37.48], [136.75, 37.28], [136.65, 36.6], [136.1, 36.2], [136.0, 35.65], [135.35, 35.5], [135.2, 35.75], [134.2, 35.55], [133.05, 35.55], [132.65, 35.42], [132.05, 34.9], [131.4, 34.42], [130.92, 34.3]],
  [[140.75, 41.75], [140.1, 41.43], [139.85, 42.2], [140.35, 43.3], [141.0, 43.18], [141.65, 43.95], [141.7, 45.4], [142.0, 45.5], [142.6, 44.95], [144.25, 44.0], [145.3, 44.33], [145.2, 43.6], [145.8, 43.38], [144.4, 42.98], [143.25, 41.93], [141.65, 42.62], [140.97, 42.32], [140.4, 42.52], [140.58, 42.1], [141.18, 41.82]],
  // 12/2 本人「沖縄とか奄美とかも表示」：種子島・屋久島・奄美大島・徳之島・沖縄本島（粗い形）
  [[131.07, 30.83], [131.08, 30.6], [130.97, 30.36], [130.86, 30.37], [130.95, 30.65]],
  [[130.5, 30.46], [130.62, 30.43], [130.67, 30.32], [130.6, 30.23], [130.47, 30.23], [130.38, 30.33], [130.42, 30.42]],
  [[129.72, 28.5], [129.6, 28.42], [129.45, 28.3], [129.32, 28.12], [129.15, 28.1], [129.2, 28.25], [129.37, 28.42], [129.6, 28.53]],
  [[129.03, 27.9], [129.03, 27.75], [128.95, 27.67], [128.88, 27.75], [128.9, 27.88]],
  [[128.26, 26.87], [128.33, 26.75], [128.12, 26.52], [127.97, 26.45], [127.87, 26.3], [127.8, 26.13], [127.65, 26.08], [127.65, 26.22], [127.72, 26.42], [127.88, 26.5], [127.95, 26.7], [128.1, 26.8]],
];
// もんそ：東京の街のうしろの建物（owmonso.js）と、05 からそこへの通り道にかかるビルは出さない（乱数の順番は変えない）
const IS_MONSO = typeof window !== "undefined" && window.DECK && /^(monso|furikaeri1215)$/.test(window.DECK.ns);
// 12/15 振り返り会：カメラの立ち位置が もんそ と違う（画面の縦横比で横にずれる）。地図から降りる道と、通りから会場の建物へ向かう道の上のビルをどける（壁を突き抜けない）
const IS_FURI = typeof window !== "undefined" && window.DECK && window.DECK.ns === "furikaeri1215";
const FURI_PATHS = [[[53.7, 42.2], [23, 10.9], [13.3, 1.7], [8, -3], [12, -10], [19.9, -24], [26.7, -36]], [[35.3, 42.2], [15.5, 10.9], [9.1, 1.7], [5.6, -3], [9.8, -10], [18.1, -24], [25.3, -36]]];
function furiBlocks(x, z, s) {
  for (const L of FURI_PATHS) for (let i = 1; i < L.length; i++) {
    const [ax, az] = L[i - 1], [bx, bz] = L[i], dx = bx - ax, dz = bz - az, u = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    if (Math.hypot(x - ax - dx * u, z - az - dz * u) < s * 0.85 + 2.2) return true;
  }
  return false;
}
function monsoBlocks(x, z, s) {
  const lx = x - 22, lz = z + 42, m = s * 0.7 + 2;
  if ((lx > -9 - m && lx < 18 + m && lz > -8 - m && lz < 8 + m) || (lx > 18 - m && lx < 134 + m && lz > -8 - m && lz < 56 + m)) return true;
  const dx = 22, dz = -33, u = Math.max(0, Math.min(1, (x * dx + (z + 3) * dz) / (dx * dx + dz * dz)));
  return u > 0.12 && Math.hypot(x - dx * u, z + 3 - dz * u) < s * 0.75 + 2.6;
}
export const TOKYO = new V3(...[XZ(139.6, 35.8)].map(q => [q[0], 0, q[1]])[0]);
const P3 = (lon, lat, y = 0) => { const q = XZ(lon, lat); return new V3(q[0], y, q[1]); };
export const CITY = { kago: new V3(0, 0, 0), fukuoka: P3(130.4, 33.6), kumamoto: P3(130.71, 32.8), miyazaki: P3(131.42, 31.91), mie: P3(136.51, 34.73), tokyo: TOKYO.clone(), osaka: P3(135.5, 34.75), sapporo: P3(141.35, 43.06), nagasaki: P3(129.87, 32.75), izumo: P3(132.75, 35.37) };
const JP = new V3(1063, 0, -1230);

export function buildWorld(w) {
  const W = w.W;
  /** 場所：p に置いて向き yaw（度。0 で北向き、-90 で東向き、90 で西向き）。この中では、主役が x=0、奥が -z、床が y=0 */
  w.place = (x, y, z, yaw = 0, o = {}) => { const g = grp(W, x, y, z, yaw * RAD); w.places.push({ g, ...o }); return g; };
  /** ページのときだけ出る物（d: 出はじめの遅れ 0..1、f: 自前の出方） */
  w.item = (id, o, d = 0, f = null) => { (w.items[id] || (w.items[id] = [])).push({ o, s0: o.scale.clone(), d, f }); return o; };
  if (typeof window !== "undefined" && window.DECK && window.DECK.ns === "insha") { w.homeCol = () => {}; w.lastSig = 1; buildInsha(w); return; }   // 単体HTMLの版：日本地図などは作らず、この資料の場所だけ
  const mapF = sig => smooth((sig - 10) / 70);

  // ---- 海と陸（遠くから見ると厚みのある立体の地図になる）
  w.seaM.side = THREE.DoubleSide;
  // 海は平らな円盤ではなく、丸い地球。日本のまわり（半径3000）だけ平らで、その外は丸く落ちていく
  const RF = 3000, RHO = 9000, prof = [new THREE.Vector2(0.01, 0), new THREE.Vector2(RF, 0)]; for (let i = 1; i <= 20; i++) { const th = PI * i / 20; prof.push(new THREE.Vector2(Math.max(0.01, RF * (i < 20 ? 1 : 0) + RHO * Math.sin(th)), -RHO * (1 - Math.cos(th)))); }
  const sea = new THREE.Mesh(new THREE.LatheGeometry(prof, 72), w.seaM); sea.position.set(JP.x, -0.5, JP.z); W.add(sea);
  { // ほかの大陸。宇宙から見たときだけ。12/1 本人「丸い大陸がたくさんある謎のもの。地球に見えない」：本物の大陸の形（粗い海岸線）を、日本を真ん中にした図法で絵にして、丸い海の面に貼る
    const C0 = [137.65, 38.25], D2R = PI / 180, SMAX = RF + PI * RHO;
    const az = (lon, lat) => { const p1 = C0[1] * D2R, p2 = lat * D2R, dl = (lon - C0[0]) * D2R, d = Math.acos(Math.max(-1, Math.min(1, Math.sin(p1) * Math.sin(p2) + Math.cos(p1) * Math.cos(p2) * Math.cos(dl)))), b = Math.atan2(Math.sin(dl) * Math.cos(p2), Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl)); return [d / D2R * 170, b]; };   // 日本の真ん中からの道のり（地図の単位）と方角
    const POLY = [
      [[-9,37],[-9,43],[-1,44],[-4,48],[2,51],[8,54],[8,57],[12,56],[10,59],[5,60],[12,66],[25,71],[40,67],[60,69],[70,73],[105,78],[140,73],[160,70],[178,68],[178,64],[163,59],[160,53],[156,51],[156,58],[142,58],[140,48],[135,43],[130,42],[128,38],[126,34],[122,31],[121,25],[110,21],[108,16],[109,11],[105,9],[100,13],[99,7],[103,1],[98,8],[94,16],[90,22],[80,15],[77,8],[72,20],[66,25],[57,25],[52,16],[43,13],[35,28],[32,31],[35,36],[27,37],[23,38],[19,42],[13,45],[18,40],[12,38],[8,44],[3,43],[-1,37]],
      [[-6,35],[10,37],[20,32],[32,31],[37,20],[43,12],[51,11],[40,-3],[40,-15],[35,-24],[27,-34],[18,-34],[12,-17],[9,1],[-8,4],[-17,14],[-17,21],[-10,30]],
      [[114,-22],[122,-17],[130,-12],[137,-12],[142,-11],[146,-19],[153,-27],[150,-37],[144,-38],[135,-34],[124,-33],[115,-34]],
      [[-168,66],[-156,71],[-125,70],[-95,72],[-80,73],[-78,62],[-65,60],[-56,52],[-66,45],[-75,38],[-81,31],[-80,25],[-90,30],[-97,26],[-97,19],[-87,21],[-83,10],[-78,8],[-85,11],[-96,16],[-105,20],[-110,23],[-114,30],[-124,40],[-124,48],[-135,58],[-150,60],[-165,55],[-166,62]],
      [[-78,8],[-62,10],[-50,0],[-35,-7],[-40,-22],[-55,-34],[-65,-41],[-68,-54],[-74,-50],[-71,-30],[-70,-18],[-80,-5]],
      [[-45,60],[-22,70],[-20,81],[-60,82],[-70,77],[-52,68]],
      [[109,1],[117,7],[118,1],[114,-4]], [[95,5],[104,-5],[106,-6],[100,0]], [[131,-1],[141,-3],[150,-10],[141,-9],[138,-8]], [[120,18],[122,18],[126,7],[122,7]], [[166,-46],[174,-41],[178,-38],[173,-35],[170,-44]],
    ];
    const N = 1024, cv = document.createElement("canvas"); cv.width = cv.height = N; const x = cv.getContext("2d");
    const pt = (lon, lat) => { const [d, b] = az(lon, lat), r = d / SMAX * N / 2; return [N / 2 + r * Math.sin(b), N / 2 - r * Math.cos(b)]; };
    const fillLL = (ll, col) => { x.fillStyle = col; x.beginPath(); ll.forEach((q, i) => { const n2 = ll[(i + 1) % ll.length]; for (let k = 0; k < 6; k++) { const [px, py] = pt(q[0] + (n2[0] - q[0]) * k / 6, q[1] + (n2[1] - q[1]) * k / 6); if (i === 0 && k === 0) x.moveTo(px, py); else x.lineTo(px, py); } }); x.closePath(); x.fill(); };
    POLY.forEach(ll => fillLL(ll, "#6fb36a"));
    fillLL([...Array(24)].map((_, i) => [-179 + i * 15, -70 + 3 * Math.sin(i * 1.7)]), "#f2f6fa");   // 南極
    fillLL(POLY[5], "#f2f6fa");
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const RN = 36, SN = 96, pos = [], uv = [], idx = [];
    for (let i = 0; i <= RN; i++) { const sI = SMAX * (0.02 + 0.98 * i / RN), th = Math.max(0, (sI - RF) / RHO), r = sI < RF ? sI : RF + RHO * Math.sin(th), y = sI < RF ? 0 : -RHO * (1 - Math.cos(th)), nx = sI < RF ? 0 : Math.sin(th), ny = sI < RF ? 1 : Math.cos(th);
      for (let j = 0; j <= SN; j++) { const b = TAU * j / SN, k = 28; pos.push((r + nx * k) * Math.sin(b), y + ny * k, -(r + nx * k) * Math.cos(b)); uv.push(0.5 + 0.5 * sI / SMAX * Math.sin(b), 0.5 + 0.5 * sI / SMAX * Math.cos(b)); } }
    for (let i = 0; i < RN; i++) for (let j = 0; j < SN; j++) { const a0 = i * (SN + 1) + j, b0 = a0 + SN + 1; idx.push(a0, b0, a0 + 1, a0 + 1, b0, b0 + 1); }
    const ge = new THREE.BufferGeometry(); ge.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); ge.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); ge.setIndex(idx); ge.computeVertexNormals();
    const cont = new THREE.Mesh(ge, new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.5, roughness: 0.9, side: THREE.DoubleSide })); cont.position.set(JP.x, -0.5, JP.z); cont.layers.enable(2); cont.castShadow = false; W.add(cont);
    w.lods.push(sig => { cont.visible = sig > 1500; });
  }
  const lands = LAND_LL.map(ll => { const m = new THREE.Mesh(slabXZ(ll.map(q => XZ(...q))), w.landM); m.receiveShadow = true; W.add(m); return m; });
  const home = new THREE.Mesh(slabXZ(KAGO_LL.map(q => XZ(...q))), w.homeM); home.receiveShadow = true; W.add(home);
  // 12/2 本人「日本地図のページの背景が全部青で地味。空に雲を。日本にはかからない位置で、文字や写真の裏あたり」：日本の東と南の海の上に雲を浮かべる（丸い海の面に沿わせる。地図の高さまで上がったときだけ見える）
  { let cm = null; const cg = grp(W, JP.x, 0, JP.z), cs = [[2600, -2300, 300], [11000, 3000, 260], [9000, -3600, 360], [9000, 600, 300], [9800, 1500, 400]]   /* 12/2：11ページ目の見出しの札の裏に来る雲はやめ、東の海（見出しの右・写真の上）に寄せた */.map((q, i) => {
      const r = Math.hypot(q[0], q[1]), th = Math.asin(Math.min(1, Math.max(0, r - RF) / RHO)), y = -RHO * (1 - Math.cos(th)) + 330;
      const c = cloud(cg, q[0], y, q[1], q[2] * 0.85, "#8ea4ba"); c.traverse(o => { o.castShadow = false; o.receiveShadow = false; if (o.isMesh) { if (!cm) { cm = o.material.clone(); cm.depthWrite = false; } o.material = cm; o.renderOrder = 1; } });   /* 雲は奥行きを書かない：文字の札・写真・QR は必ず雲の手前に描かれる */ c.userData.x0 = q[0]; c.scale.y = 0.55; return c; });
    w.mapClouds = cs;
    w.lods.push(sig => { const f = smooth((sig - 350) / 500); cg.visible = f > 0.001; const k = Math.max(0.001, f); for (const c of cs) c.scale.set(k, 0.55 * k, k); });
    w.idles.push(t => { if (cg.visible) cs.forEach((c, i) => { c.position.x = c.userData.x0 + 130 * Math.sin(TAU * t / (40 + i * 6) + i * 1.9); }); }); }
  w.lods.push(sig => { const f = mapF(sig), H = 55 * f; for (const m of lands) { m.scale.y = 0.5 + H; m.position.y = H; } home.scale.y = 0.5 + H * 1.3 + 0.012; home.position.y = H * 1.3 + 0.012; w.lastSig = sig; });
  const HOME = new THREE.Color("#ff8a1f");
  // 12/1 本人：三重のページは、三重だけを空から見た地図。三重県の形の板を、鹿児島と同じオレンジで少し持ち上げる（そのページのあいだだけ）
  const MIE_LL = [[136.58, 35.25], [136.72, 35.04], [136.65, 34.95], [136.6, 34.85], [136.53, 34.72], [136.55, 34.6], [136.72, 34.52], [136.88, 34.5], [136.93, 34.42], [136.9, 34.3], [136.8, 34.27], [136.65, 34.27], [136.45, 34.22], [136.3, 34.15], [136.2, 34.07], [136.1, 33.9], [136.0, 33.73], [135.88, 33.85], [135.95, 34.05], [136.05, 34.25], [136.0, 34.45], [136.1, 34.62], [135.98, 34.73], [136.05, 34.87], [136.28, 34.9], [136.4, 35.05], [136.45, 35.2]];
  const mieM = w.landM.clone(), mie = new THREE.Mesh(slabXZ(MIE_LL.map(q => XZ(...q))), mieM); mie.receiveShadow = true; W.add(mie); w.item(6, grp(W));   // （ページ6にいるかどうかを w.pres[6] で知るための、見えない目印）
  w.idles.push(() => { const k = (w.pres[6] || 0) * mapF(w.lastSig || 1), H = 55 * mapF(w.lastSig || 1); mie.visible = k > 0.01; mieM.color.copy(w.mood.landC).lerp(HOME, k); mie.scale.y = 0.5 + H * (1 + 0.3 * k) + 0.012; mie.position.y = H * (1 + 0.3 * k) + 0.012; });
  w.homeCol = sig => { w.homeM.color.copy(w.mood.landC).lerp(HOME, (w.mood.home || 0) * mapF(sig || 1)); };
  w.idles.push(() => w.homeCol(w.lastSig));

  // ---- 桜島（どのページも同じ1つの山）。湾の向こうに立つ
  {
    const g = w.place(15, 0, 3, 0, { far: true }); w.sakura = g;
    const prof = [[0.01, 5.55], [0.75, 5.6], [1.25, 6.0], [1.9, 5.5], [3.0, 3.9], [4.6, 2.2], [6.4, 0.95], [8.2, 0.22], [9.3, 0.02], [9.6, -0.5]].map(q => new THREE.Vector2(q[0], q[1]));
    const ge = new THREE.LatheGeometry(prof, 22), p = ge.attributes.position, r = rng(77), col = new Float32Array(p.count * 3), c0 = new THREE.Color("#4f463f"), c1 = new THREE.Color("#8b7b6c"), c2 = new THREE.Color("#5f8a55"), c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i), k = 1 + (r() - 0.5) * (y > 0.3 && y < 5.4 ? 0.2 : 0.03); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k * 0.92);
      c.copy(y < 1.1 ? c2 : c0).lerp(y < 1.1 ? c0 : c1, y < 1.1 ? smooth(y / 1.1) : smooth((y - 2.4) / 3)); col.set([c.r, c.g, c.b], i * 3);
    }
    ge.setAttribute("color", new THREE.BufferAttribute(col, 3)); ge.computeVertexNormals();
    const m = new THREE.Mesh(ge, new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.95, toneMapped: false, side: THREE.DoubleSide })); m.castShadow = m.receiveShadow = true; g.add(m);
    // 噴煙：火口からゆっくり昇って薄れる玉（位相で動くので継ぎ目なし）
    const puffs = [...Array(KIT.low ? 4 : 7)].map((_, i) => { const s = sph(g, 1, M("#e9e4dc", { op: 0.85, rough: 1 }).clone(), 0, 0, 0); s.castShadow = false; return s; });
    w.idles.push(t => puffs.forEach((s, i) => { const ph = (t / 14 + i / puffs.length) % 1, a = Math.sin(PI * ph); s.position.set(1.1 + ph * 3.2 + Math.sin(i * 2.1) * 0.3, 6.0 + ph * 4.2, Math.cos(i * 1.7) * 0.4); s.scale.setScalar(0.5 + ph * 1.5); s.material.opacity = 0.8 * a; s.visible = a > 0.02; }));
    // ふもとの木と家（遠くからは点に見える）
    const rr = rng(9); for (let i = 0; i < (KIT.low ? 8 : 18); i++) { const a = rr() * TAU, d = 7.4 + rr() * 1.6; ico(g, 0.35 + rr() * 0.3, M("#3f7f4f", { flat: true }), Math.cos(a) * d, 0.5, Math.sin(a) * d * 0.92, 1); }
  }
  // ---- 湾のまわりの丘と街（地面に立つ場面の遠景。遠近が分かるように手前から奥へ）
  {
    const g = w.place(0, 0, 0, 0, { r: 600 }), r = rng(21);
    for (let i = 0; i < 16; i++) { const z = i < 10 ? -178 + i * 9 + r() * 5 : 62 + (i - 10) * 8, x = i < 10 ? -44 + r() * 30 : -40 + r() * 36; hill(g, 7 + r() * 7, 3 + r() * 5, i % 2 ? "#5e9160" : "#6ea069", x, 0, z, i + 3); }
    for (let i = 0; i < 12; i++) hill(g, 6 + r() * 7, 3 + r() * 5, "#628f66", 30 + r() * 30, 0, -40 + i * 8 + r() * 4, i + 40);
    // 市街地：小さな家とビル（インスタンス）
    const n = KIT.low ? 60 : 170, im = new THREE.InstancedMesh(geo("box", () => new THREE.BoxGeometry(1, 1, 1)), new THREE.MeshStandardMaterial({ roughness: 0.85, toneMapped: false }), n), d = new THREE.Object3D(), cc = new THREE.Color(), cols = ["#f1ece0", "#d9d2c4", "#c9d6de", "#e9c9a8", "#b9c2c9"];
    for (let i = 0; i < n; i++) {
      let x, z; do { x = -40 + r() * 38; z = -34 + r() * 68; } while ((x > -30 && x < -11 && z < -15) || ((x > -22 && z > -2 && z < 50)) || Math.hypot(x + 24, z - 38) < 13 || Math.hypot(x + 8, z + 13) < 8 || (x > -19 && Math.abs(z - 2) < 10) || (x > -13 && z < -21));
      const h = 0.8 + r() * r() * 5, s = 1 + r() * 1.6; d.position.set(x, h / 2, z); d.scale.set(s, h, s * (0.7 + r() * 0.6)); d.rotation.y = r() * 0.4; d.updateMatrix(); im.setMatrixAt(i, d.matrix); im.setColorAt(i, cc.set(cols[i % cols.length]));
    }
    im.castShadow = im.receiveShadow = true; g.add(im);
    for (let i = 0; i < (KIT.low ? 10 : 26); i++) { let x, z; do { x = -42 + r() * 40; z = -30 + r() * 60; } while ((x > -30 && x < -11 && z < -15) || (x > -22 && z > -2 && z < 50) || Math.hypot(x + 8, z + 13) < 8 || (x > -19 && Math.abs(z - 2) < 10) || (x > -13 && z < -21)); ico(g, 0.5 + r() * 0.5, M(i % 2 ? "#3f8f5a" : "#4f9c5f", { flat: true }), x, 0.9, z, 1); cyl(g, 0.06, 0.09, 0.7, "#6b4a32", x, 0, z, 6); }
    // 海の上の小舟と波のきらめき（湾の中。ゆっくり揺れる）
    const boats = [[22, -24], [9, 14], [6.5, 22]].map(q => { const b = grp(g, q[0], -0.5, q[1]); box(b, 0.9, 0.22, 0.34, "#f5f1e6", 0, 0, 0); box(b, 0.3, 0.2, 0.24, "#e8452c", -0.1, 0.22, 0); return b; });
    w.idles.push(t => boats.forEach((b, i) => { b.position.y = -0.5 + 0.03 * Math.sin(t * 1.3 + i * 2); b.rotation.z = 0.05 * Math.sin(t * 1.1 + i); }));
  }
  // ---- 東京：高いビルの街（窓の灯り）。受賞の舞台・大都会・LODGE はこの中
  {
    const g = w.place(TOKYO.x, 0, TOKYO.z, 0, { r: 140, smax: 500 }), r = rng(3), tex = windowsTex();
    const n = KIT.low ? 70 : 190, im = new THREE.InstancedMesh(geo("box", () => new THREE.BoxGeometry(1, 1, 1)), new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: "#ffffff", emissiveIntensity: 0.9, roughness: 0.6, toneMapped: false }), n), d = new THREE.Object3D(), cc = new THREE.Color();
    for (let i = 0; i < n; i++) {
      let x, z; do { const a = r() * TAU, q = 13 + r() * 85; x = Math.cos(a) * q; z = Math.sin(a) * q; } while (Math.hypot(x - 30, z - 6) < 10 || (Math.abs(x) < 7 && z < 0 && z > -40) || (x > 22 && Math.abs(z - 6) < 8 && x < 60));
      const h = 5 + r() * r() * 30, s = 2.5 + r() * 3.5; d.position.set(x, h / 2, z); d.scale.set(s, h, s * (0.7 + r() * 0.6)); if (IS_MONSO && monsoBlocks(x, z, s) || IS_FURI && furiBlocks(x, z, s)) d.scale.set(0, 0, 0); d.updateMatrix(); im.setMatrixAt(i, d.matrix); im.setColorAt(i, cc.setHSL(0.6 + r() * 0.1, 0.25, 0.5 + r() * 0.3));
    }
    im.castShadow = false; im.receiveShadow = true; g.add(im);
    // 主役のビル群（大都会）：真北に並ぶ高い塔と、赤い鉄塔
    const tw = (x, z, wd, h, hue) => { const m = box(g, wd, h, wd, new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: "#ffffff", emissiveIntensity: 1.1, color: new THREE.Color().setHSL(hue, 0.35, 0.7), roughness: 0.5, toneMapped: false }), x, 0, z); box(g, wd * 0.5, h * 0.12, wd * 0.5, "#2b3350", x, h, z); return m; };
    tw(-2.4, -24, 3.2, 17, 0.6); tw(1.6, -27, 3.6, 23, 0.58); tw(5.2, -23, 2.8, 14, 0.63); tw(-5.5, -31, 4, 20, 0.66); tw(9.5, -32, 4.2, 26, 0.6);
    const tower = grp(g, 0.2, 0, -20); cone(tower, 1.5, 9, M("#e8452c", { flat: true }), 0, 0, 0, 4); cone(tower, 0.45, 6, M("#f5f1e6", { flat: true }), 0, 8, 0, 4); box(tower, 1.3, 0.35, 1.3, "#f5f1e6", 0, 4.2, 0); sph(tower, 0.14, M("#ff5a4a", { e: 2 }), 0, 14.1, 0);
    // 道（明るい帯）と街灯
    disc(g, 11, "#3a3f52", 0, 0.02, 0); box(g, 5, 0.03, 44, "#3a3f52", 0, 0, -30); box(g, 40, 0.03, 5, "#3a3f52", 30, 0, 6);
    for (let i = 0; i < 6; i++) for (const sx of [-1, 1]) { cyl(g, 0.04, 0.05, 2.6, "#8a90a6", sx * 3.1, 0, -9 - i * 6, 6); sph(g, 0.13, M("#ffe7a8", { e: 2 }), sx * 3.1, 2.65, -9 - i * 6); }
    w.tokyo = g;
  }

  // ---- 地図の上の印（遠くから見るときだけ。大きさは見かけで一定）
  const pin = (pos, col, s = 1) => { const o = grp(W, pos.x, 0, pos.z), g = grp(o); cyl(g, 0.012, 0.012, 0.22, "#f5f1e6", 0, 0, 0, 6); const b = sph(g, 0.06 * s, M(col, { e: 1.2 }), 0, 0.26, 0); g.userData.ball = b; w.lods.push(sig => { g.scale.setScalar(sig); g.position.y = 55 * mapF(sig); }); return o; };
  const arc = (a, b, lift, col, n = 24) => { const pts = []; for (let i = 0; i <= n; i++) { const u = i / n; pts.push(new V3(lerp(a.x, b.x, u), 75 + Math.sin(PI * u) * lift, lerp(a.z, b.z, u))); } return pts; };
  const mover = (id, pts, col, T, ph0, size = 0.045) => { const o = grp(W), b = sph(o, 1, M(col, { e: 1.5 })); b.castShadow = false; w.item(id, o); w.idles.push(t => { if (!o.visible) return; const ph = ((t / T + ph0) % 1 + 1) % 1, x = ph * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(x)); b.position.copy(pts[i]).lerp(pts[i + 1], x - i); b.scale.setScalar(size * (w.lastSig || 1) * Math.sin(PI * ph)); }); return o; };
  const line = (id, pts, col, rad) => { const o = grp(W); tube(o, pts, rad, M(col, { e: 0.8 })); return w.item(id, o); };
  // 4 地理的条件：左下の端に鹿児島。福岡へ新幹線、東京へ飛行機
  // 12/10 本人：もんその04は東京のイベントの話なので、福岡のピンと線は出さない（鹿児島と東京だけ）。XR Kaigi のページはそのまま
  const NO_FUK = typeof window !== "undefined" && window.DECK && /^(monso|furikaeri1215)$/.test(window.DECK.ns);
  w.item(4, pin(CITY.kago, "#ff8a1f", 1.5)); if (!NO_FUK) w.item(4, pin(CITY.fukuoka, "#ffd23f"), 0.2); w.item(4, pin(CITY.tokyo, "#ffd23f"), 0.3);
  { const a = arc(CITY.kago, CITY.fukuoka, 10), b = arc(CITY.kago, CITY.tokyo, 260); if (!NO_FUK) line(4, a, "#ffd23f", 14); line(4, b, "#8fd8ff", 11); if (!NO_FUK) mover(4, a, "#ffffff", 3.2, 0); mover(4, b, "#ffffff", 5.5, 0.4, 0.05); }
  // 6 三重で出会う：鹿児島から来た2つの光が、三重のピンで出会う
  // （三重は owplaces.js の独立した場所へ）
  // 7 第1回：県の形に3つのピンが順に灯る
  { /* 12/1 本人：会場は鹿児島市・日置市伊集院・霧島市国分 */ const ps = [P3(130.55, 31.59), P3(130.40, 31.63), P3(130.76, 31.74)].map((p, i) => w.item(7, pin(p, "#ffd23f", 1.3), i * 0.2)); w.idles.push(t => ps.forEach((o, i) => { const b = o.children[0].userData.ball; b.scale.setScalar(0.078 * (1 + 0.35 * Math.max(0, Math.sin(TAU * (t / 3.6 - i / 3))))); })); }
  // 9 他地域と一緒に：各地のピンから、光の箱が線に乗って鹿児島へ集まる
  w.item(9, pin(CITY.kago, "#ff6f59", 1.6));
  // いっしょに開いた地域だけ：PLATEAU XR＆デジタルツインハッカソン2024（大阪・福岡・出雲と4拠点同時）、長崎（ぷちコンゲームジャム）
  [CITY.fukuoka, CITY.nagasaki, CITY.izumo, CITY.osaka, CITY.sapporo].forEach((c, i) => { w.item(9, pin(c, "#12d5c5"), 0.1 + i * 0.1); const a = arc(c, CITY.kago, 30 + c.length() * 0.14); line(9, a, "#12d5c5", 11); mover(9, a, "#ffffff", 3.6 + i * 0.5, i * 0.17, 0.04); });

  // ---- 宇宙から見た軌道（11 ループ）：世界の円盤のまわりを回る輪と小さな衛星
  {
    // 12/1 本人「地球を中心に回るのではなく、太陽を中心に惑星が回る」：太陽を奥に置き、その周りの軌道の輪の上を、金星・地球・火星が回る（地球はその輪の上にいる）。地球の周りを回るのは月だけ
    const g = grp(W, JP.x, -9000, JP.z), moonO = grp(g); moonO.rotation.set(0.45, 0, 0.2); g.name = "space";
    { const m = tor(moonO, 17000, 70, M("#cfd6e6", { e: 0.8, op: 0.7 }), 0, 0, 0, 120); m.rotation.x = PI / 2; }
    const moonS = grp(moonO); sph(moonS, 1300, M("#d9d9e6", { flat: true }), 17000, 0, 0);
    // 12/2 本人「軌道の線がループと言葉の後ろを横切る。太陽がループの隣。背景はひかえめに」：太陽は地球のすぐ上（少し左）へ小さく。軌道の面はほぼ真横から見る向き（細い輪が地球の上下にのびるだけで、ループの後ろを通らない）。線は細く暗く
    const SV = new V3(-13600, 21200, -29900), RE = SV.length(), e1 = SV.clone().multiplyScalar(-1 / RE), n0 = e1.clone().cross(new V3(0, -0.82, -0.58)).normalize(), n = n0.clone().multiplyScalar(Math.cos(0.28)).addScaledVector(e1.clone().cross(n0), Math.sin(0.28)).normalize();
    const sunG = grp(g, SV.x, SV.y, SV.z); sunG.quaternion.setFromUnitVectors(new V3(0, 1, 0), n);
    sph(sunG, 4600, M("#ffd27a", { basic: true, nofog: true }), 0, 0, 0).castShadow = false; sph(sunG, 6600, M("#ffb347", { add: true, op: 0.22, nofog: true }), 0, 0, 0).castShadow = false;
    const orbs = [[0.56, "#ffc46b", 2400, "#e8c48a", 19], [1, "#7fe3c4", 0, null, 0], [1.42, "#e8452c", 2000, "#e8452c", 41]].map((q, i) => { const m = tor(sunG, RE * q[0], 80, M(q[1], { e: 0.5, op: 0.45, nofog: true }), 0, 0, 0, 160); m.rotation.x = PI / 2; m.castShadow = false; const sp = grp(sunG); if (q[2]) sph(sp, q[2], M(q[3], { flat: true, e: 0.3 }), RE * q[0], 0, 0); return { sp, T: q[4], i }; });
    w.lods.push(sig => { const f = smooth((sig - 1500) / 4000); g.visible = f > 0.001; g.scale.setScalar(Math.max(0.001, f)); });
    w.idles.push(t => { if (!g.visible) return; moonS.rotation.y = TAU * t / 26; orbs.forEach(q => { if (q.T) q.sp.rotation.y = TAU * t / q.T + q.i * 2; }); });
  }

  // ---- 見る場所（map: 地図として傾けて、左の列に置く。hz: 主役の奥行き）
  const A = (id, p, yaw, mood, o = {}) => { w.A[id] = { p, yaw, mood, ...o }; };
  const KYU = [P3(129.55, 33.3), P3(129.7, 32.6), P3(130.15, 31.25), P3(130.65, 31.0), P3(130.56, 31.6), P3(131.0, 33.9)];   // 九州のふち（西・南・北）。地図のページで、ここが画面から出ないようにする（oneworld.js の keep）
  A(4, JP.clone().add(new V3(-330, 0, 260)), 0, "map", { map: true, sig: 1080, pitch: 70, hz: -3, oy: 2.95, sway: 0.7, keep: KYU });
  A(7, new V3(-8, 0, 6), 0, "mapK", { map: true, sig: 122, pitch: 66, hz: -3, oy: 2.6, sway: 1.6, keep: [P3(130.2, 31.4), P3(130.15, 32.1), P3(130.3, 31.2)] });
  A(6, P3(136.45, 34.55), 0, "mapK", { map: true, sig: 85, pitch: 66, hz: -3, oy: 2.6, sway: 1.6, keep: [P3(136.0, 34.0), P3(136.0, 34.9), P3(136.1, 33.8)] });
  A(9, JP.clone().add(new V3(-640, 0, 260)), -35, "map", { map: true, sig: 1250, pitch: 62, hz: -3, oy: 2.9, sway: 0.7, keep: KYU });
  A(11, JP.clone(), 0, "space", { map: true, sig: 22000, pitch: 56, hz: -3.4, oy: 2.5, sway: 2.2, keep: KYU });
  buildPlaces(w, A);
}

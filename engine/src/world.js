// プレゼンの空間（v5）。投影・Aura・参加者の3Dで同じ空間を使う。WebGLだけで描く（WebXRでも出る）。
// 単位は m。原点は登壇者の足もと、+z が客席（投影のカメラ）の向き。
//
// 文字（見出し・札・写真）は登壇者の「前」、客席の頭の上の帯（z=2.6、高さ1.8〜2.9m）に並べる。
//   - Aura をかけた登壇者が客席を向いたまま読めて、指させる（振り返らなくてよい）
//   - 投影では、カメラから見て登壇者の頭の上に文字が並ぶ。指さした向きと文字の位置が左右そろう
//   - 客席の顔の高さの真ん中には何も置かない
// 文字の板は、投影（客席側）からは表、Aura（登壇者側）からも表に見えるよう、その場で裏返す（face）。
// 背景の世界（ページごとの空間）は登壇者のうしろ（z<0）に sets.js が作る。Aura では出さない（lite）。
import * as THREE from "three";
import { DEEP, addLights } from "./look.js";
import { layoutPhotos } from "./photolayout.js";
import { scenes, N, deck, loopIds, lvOf, xPostUrl } from "./common.js";
import qrcode from "qrcode-generator";
import { Loop3D } from "./loop3d.js";
import { VC, vidTex, vidShow, vidOn } from "./videos.js";
import { textMesh, fitText, textDry } from "./textmesh.js";

const DECK_NO_WOB = () => typeof window !== "undefined" && window.DECK && window.DECK.noUiWob;
export const COLORS = { teal: "#7fe3c4", warm: "#ffc46b", coral: "#ff7a59", ink: "#eef7f5", bg: "#05090f" };

const clamp01 = x => Math.max(0, Math.min(1, x));
const outBack = (u, s = 1.25) => 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2);
const inCubic = u => u * u * u;
const inOut = u => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);

import { BAND, SPOT, standZone } from "./stand.js";
export { BAND, SPOT };

// 12/2 本人「画像は切ってもいいが、縦横比は絶対に変えない」：切り出しは、読み込んだ画像の本当の大きさと、貼る板の形から決め直す
// （content.js の ar が実物とずれていても、板の形と切り出しの形が必ず同じになる＝引きのばされない）
function cropTex(t, crop, plateAr) {
  let [cx, cy, cw, ch] = crop; const im = t.image, ar = im && (im.naturalWidth || im.width) ? (im.naturalWidth || im.width) / (im.naturalHeight || im.height) : 0;
  if (ar > 0 && plateAr > 0) { const a = cw * ar / ch; if (a > plateAr * 1.0005) { const w = cw * plateAr / a; cx += (cw - w) / 2; cw = w; } else if (a < plateAr / 1.0005) { const h = ch * a / plateAr; cy += (ch - h) / 2; ch = h; } }
  t.repeat.set(cw, ch); t.offset.set(cx, 1 - cy - ch);
}
// 写真のテクスチャは1回だけ読む（並べ直しても読み直さない）
const TEX = new Map();
const isVideo = src => /\.(mp4|webm|mov)(\?|#|$)/i.test(src);
function photoTex(src, cb) {
  let e = TEX.get(src);
  if (!e) {
    e = { tex: null, cbs: [] }; TEX.set(src, e);
    const done = t => { t.colorSpace = THREE.SRGBColorSpace; e.tex = t; for (const f of e.cbs) f(t); e.cbs = []; };
    // "qr:" で始まるものは写真ではなく、その場で描くQR（白地に黒、まわりに余白。X投稿お願いしますのページ）
    if (src.startsWith("qr:")) { const qr = qrcode(0, "M"); qr.addData(src === "qr:@public" ? deck.publicUrl : src.slice(3)); qr.make(); const n = qr.getModuleCount(), k = 12, m = 3, c = document.createElement("canvas"); c.width = c.height = (n + m * 2) * k;
      const o = c.getContext("2d"); o.fillStyle = "#fff"; o.fillRect(0, 0, c.width, c.height); o.fillStyle = "#000"; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.isDark(y, x)) o.fillRect((x + m) * k, (y + m) * k, k, k);
      const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; done(t); cb(t); return; }
    if (isVideo(src)) {
      const v = document.createElement("video"); v.muted = true; v.loop = true; v.playsInline = true; v.preload = "auto"; v.crossOrigin = "anonymous"; v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
      VC.vids.set(src, v);
      // 12/14 本人：動画は自分のページに着いたら頭から再生。それまでは頭のコマで止めておく（videos.js）
      const play = () => { if (!vidOn(src)) return; const q = v.play(); if (q && q.catch) q.catch(() => {}); };
      v.addEventListener("loadeddata", () => { const t = vidTex(new THREE.VideoTexture(v)); done(t); vidShow(v); play(); }, { once: true });
      v.addEventListener("seeked", () => vidShow(v));
      // 12/14 本人「動画は再生し終わったら最初からループ。最後で止まるのはダサい」：loop が効かない環境（埋め込みの動画など）でも、終わったら頭から流し直す
      v.addEventListener("ended", () => { v.currentTime = 0; play(); });
      setInterval(() => { if (vidOn(src) && v.readyState >= 2 && (v.ended || (v.duration && v.currentTime >= v.duration - 0.05))) { v.currentTime = 0; play(); } }, 500);
      // 自動で始まらないブラウザでは、最初の操作で始める
      if (typeof addEventListener !== "undefined") for (const ev of ["pointerdown", "keydown"]) addEventListener(ev, () => { if (v.paused) play(); });
      v.src = src; v.load(); play();
      e.cbs.push(cb); return;
    }
    const start = img => { if (img && img.naturalWidth) { const t = new THREE.Texture(img); t.needsUpdate = true; done(t); } else new THREE.TextureLoader().load(src, done); };
    // 参加者のスマホ：写真は今のページに近い順に読む（audience.js の XRK_PHOTO_GATE が順番を決めて、届いた画像を渡す）
    const gate = typeof window !== "undefined" && window.XRK_PHOTO_GATE;
    if (gate) gate(src).then(start, () => start(null)); else start(null);
  }
  if (e.tex) cb(e.tex); else e.cbs.push(cb);
}
// 縦横比を知らないとき（Aura・参加者の3D）：帯の中だけを使う
const DEFAULT_VIEW = { halfW: BAND.half + 0.17, top: BAND.top + 0.1, portrait: false };
// ?layout=old で、写真と文字を帯に小さく並べていた前の版（比べる用）
export const UI3D = typeof location === "undefined" || new URLSearchParams(location.search).get("ui") !== "hud";   // ?ui=hud で、これまでの出入り（画面の上で動く）に戻せる
export const OLD_LAYOUT = typeof location !== "undefined" && new URLSearchParams(location.search).get("layout") === "old";

/**
 * 投影の画面の割り振り（帯の奥行き z=BAND.z での m）。
 *   横長：左の約6割が主役（写真と文字）、右の約4割は背景の主役が見える場所（右上に QR、その下に投稿の列）
 *   縦長：上の約6割が主役、下が背景
 * 返り値： { main: {x0,x1,y0,y1}, scene: {x0,x1,y0,y1}, u, v（背景の主役を置きたい画面の位置 -1..1）}
 */
// 投影の文字の大きさ（m）。どのページも階層ごとに同じ。縦長の画面だけ少し大きく
export /** 見出し「ラベル：本体」を分ける（表示だけ。content.js の言葉はそのまま） */
function splitTitle(t) { const i = String(t || "").indexOf("："); return i > 0 && i < t.length - 1 ? { kick: t.slice(0, i), main: t.slice(i + 1) } : { kick: null, main: t }; }
function typeScale(v) {
  // 台本の【大】【中】【小】。【大】＝ H。比は content.js の textLevels
  const f = v && v.portrait ? 1.3 : 1, L = { 大: 1, 中: 0.6, 小: 0.4, ...(deck.textLevels || {}) }, H = 0.2 / (L.大 || 1);
  const t = { big: H * L.大 * f, mid: H * L.中 * f, small: H * L.小 * f };
  return { ...t, title: t.big * 1.12, chip: t.mid };   // 12/1 本人：見出しは全ページ同じ大きさで、本文の【大】より少し大きく
}

// 縦長の画面で、文字と写真に使う上からの割合（残りの下が背景）
export const PORTRAIT_MAIN = 0.76;
export function frameOf(v) {
  const H = v.top - v.bottom, m = H * 0.045;
  if (v.portrait) {
    const y0 = v.top - m - (H - 2 * m) * PORTRAIT_MAIN;
    const main = { x0: -v.halfW + m, x1: v.halfW - m, y0, y1: v.top - m };
    const scene = { x0: -v.halfW, x1: v.halfW, y0: v.bottom, y1: y0 };
    return { main, scene, m, u: 0, v: ((y0 + v.bottom + (v.qrH || 0)) / 2 - (v.top + v.bottom) / 2) / (H / 2) };
  }
  if (v.stand) {
    // 投影（と Aura）：左下は登壇者の場所。文字と写真はその右から投稿の列の手前まで。背景の主役は登壇者の頭の上（左の列）
    const S = v.stand, mx0 = S.x1 + m * 0.4, mx1 = v.halfW - (v.feedL || 0) - m * 0.6;
    const main = { x0: mx0, x1: mx1, y0: v.bottom + m, y1: v.top - m };
    const scene = { x0: -v.halfW, x1: S.x1, y0: S.y1, y1: v.top };
    return { main, scene, m, stand: S, u: ((scene.x0 + scene.x1) / 2) / v.halfW, v: ((scene.y0 + scene.y1) / 2 - (v.top + v.bottom) / 2) / (H / 2) };
  }
  // 12/1 本人「背景のために場所を空ける必要はない。それやるぐらいなら写真を大きく」：文字と写真は右の列（なければ右はし）まで使う。
  // 背景の主役は今までどおり右寄りに置くが、写真の後ろから少しのぞく程度でよい
  const x1 = -v.halfW + 2 * v.halfW * 0.63;
  const main = { x0: -v.halfW + m, x1: Math.min(v.feedL ? v.halfW - v.feedL - m * 0.6 : v.halfW - m, -v.halfW + H * 16 / 9 - m), y0: v.bottom + m, y1: v.top - m };   // 12/14 横長の窓でも16:9と同じ組み方
  // 右はしの列（上にハッシュタグのQR、その下にXのポストが下から積み上がる）は背景の主役を置かない。写真と文字とその列のあいだが背景の場所
  const sx1 = v.feedL ? Math.max(x1 + H * 0.25, v.halfW - v.feedL - m * 0.4) : v.halfW;
  const scene = { x0: x1, x1: sx1, y0: v.bottom + m, y1: v.top };
  return { main, scene, m, u: ((x1 + sx1) / 2) / v.halfW, v: ((scene.y0 + scene.y1) / 2 - (v.top + v.bottom) / 2) / (H / 2) };
}

class Item {
  constructor(obj, { delay = 0, spin = 0.5, pushable = false, center = null, halo = null, enterLift = 0.2 } = {}) {
    this.obj = obj;
    this.home = obj.position.clone();
    this.homeRotY = obj.rotation.y;
    this.homeScale = obj.scale.x;
    this.mats = [];
    obj.traverse(o => { if (o.material) for (const m of [].concat(o.material)) { m.transparent = true; if (m.userData.base == null) m.userData.base = m.opacity; this.mats.push(m); } });
    // 文字と写真は、背景の物（3D）や姿より手前に必ず描く（背景を大きく・寄せても隠れないように）
    obj.traverse(o => { if (o.isMesh && o.userData.read) { o.renderOrder = Math.max(o.renderOrder, 6); for (const m of [].concat(o.material)) m.depthTest = false; } });
    this.delay = delay; this.spin = spin; this.pushable = pushable; this.enterLift = enterLift;
    this.center = center || new THREE.Vector3();
    this.halo = halo;
    this.push = new THREE.Vector3(); this.glow = 0;
    this.state = "hidden"; this.t0 = 0; this.dir = 1; this.phase = Math.random() * 6.28;
    obj.visible = false;
  }
  alpha(a) { for (const m of this.mats) if (m !== (this.halo && this.halo.material)) m.opacity = m.userData.base * a; }
}

const smooth = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const PLATE = {
  chip: { fill: ["rgba(22,58,68,.94)", "rgba(10,24,32,.84)"], stroke: "rgba(127,227,196,.55)", pad: 0.05, radius: 0.04 },
  big: { fill: ["rgba(60,44,18,.95)", "rgba(24,16,8,.88)"], stroke: "rgba(255,196,107,.8)", pad: 0.07, radius: 0.05 },
  // 見出しの下にうすく敷く暗い板（明るい壁の世界でも読めるように）
  title: { fill: ["rgba(6,14,20,.66)", "rgba(6,14,20,.52)"], stroke: null, pad: 0.06, radius: 0.06 },
};

/**
 * 文字の板を半透明でなくする（12/2 本人「Aura のミラーリングや録画だと UI が薄すぎて見えない。半透明じゃないバージョンを」）。
 * 板を作る前（World を作る前）に呼ぶ。黒に近い色は、光を足して見せる眼鏡や、その録画では何も出ないのと同じなので、板の色も少し明るくしてある
 */
export function solidUI(on) {
  if (!on) return;
  Object.assign(PLATE.chip, { fill: ["#1f5866", "#17444f"], stroke: "#7fe3c4" });
  Object.assign(PLATE.big, { fill: ["#7a5418", "#5a3c10"], stroke: "#ffc46b" });
  Object.assign(PLATE.title, { fill: ["#184957", "#123a46"], stroke: null });
}

export class World {
  /**
   * wipes: 切り替えのときに手前を横切る色の帯（投影だけ）
   * lite: Aura 用。床の格子・足もとの円・背景の世界を出さず、粒も少なく
   * face: "audience"（投影・参加者）か "presenter"（Aura）。文字の板をどちらから読めるようにするか
   * Sets: 背景の世界（sets.js の Sets クラス）。渡したときだけ作る
   * fill: 背景の色で空と遠くの床を塗る（投影）。Aura は false（目の前の客席が透けて見えるように）
   */
  constructor({ wipes = true, background = true, lite = false, face = "audience", Sets = null, quality = "high", fill = true, rayLine = false } = {}) {
    this.rayLine = rayLine;   // 12/1 本人：レーザーの棒は Aura だけ。Mac の合成は当たった点にポインターだけ
    this.fill = fill;
    this.scene = new THREE.Scene();
    if (background) this.scene.fog = new THREE.FogExp2(COLORS.bg, 0.045);
    this.root = new THREE.Group();          // 舞台（登壇者の足もとが原点）
    this.scene.add(this.root);
    this.k = 0;
    this.lite = lite;
    this.pushers = [];                      // 手の位置（world座標）{ p: Vector3, r }
    this.pointers = [];                     // 指している向き（舞台の座標）{ o: Vector3, d: Vector3 }
    this.wipesOn = wipes;
    this.flips = [];                        // 裏返して読む板
    this.buildBackdrop();
    // Aura（と客席のグラス）は background:false で作る（lite は使われていない）。初版の漂う星はそこでは出さない（客席が見づらい）
    if (!background && this.dust) this.dust.visible = false;
    this.sets = Sets && !lite ? new Sets(this.root, { quality }) : null;
    if (this.sets && DEEP) { addLights(this.scene); this.lit = true; }
    if (this.sets) {
      this.bgCol = new THREE.Color(COLORS.bg); this.tmpCol = new THREE.Color();
      this.farFloor = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), new THREE.MeshBasicMaterial({ color: COLORS.bg, fog: false, toneMapped: false }));
      this.farFloor.rotation.x = -Math.PI / 2; this.farFloor.position.y = 0.002;
      this.root.add(this.farFloor);
    }
    this.loop = new Loop3D({ labelHeight: 0.17 });
    this.loop.group.scale.setScalar(0.001);
    this.root.add(this.loop.group);
    this.loop.group.traverse(o => { if (o.isMesh && o.material && o.material.map) o.userData.read = true; });
    this.loopTarget = { pos: new THREE.Vector3(), scale: 0.001 };
    this.clusters = scenes.map((s, i) => this.buildCluster(s, i));
    if (wipes) this.buildWipes();
    this.buildCover();
    this.person = null;
    this.last = 0;
    this.root.traverse(o => { if (o.isMesh && o.userData.read) this.flips.push(o); });
    this.face = "audience";
    this.setFacing(face);
    this.go(0, { instant: true });
  }

  /** 文字の板を、客席（audience）と登壇者（presenter）のどちらから読める向きにするか */
  setFacing(face) {
    if (face === this.face) return;
    this.face = face;
    const on = face === "presenter";
    for (const m of this.flips) {
      if (m.userData.cx == null) {
        m.geometry.computeBoundingBox();
        const b = m.geometry.boundingBox;
        m.userData.cx = (b.min.x + b.max.x) / 2;
        m.userData.baseX = m.position.x;
        m.userData.baseRY = m.rotation.y;
      }
      m.rotation.y = m.userData.baseRY + (on ? Math.PI : 0);
      m.position.x = m.userData.baseX + (on ? 2 * m.userData.cx * Math.cos(m.userData.baseRY) : 0);
    }
  }

  // ---- 背景：漂う粒（星）。投影で背景の世界がないとき（参加者の3Dなど）だけ床の格子と円
  buildBackdrop() {
    const n = this.lite ? 1400 : 3200, pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
    const cs = [new THREE.Color(COLORS.teal), new THREE.Color("#9fb8ff"), new THREE.Color("#ffffff"), new THREE.Color(COLORS.warm)];
    for (let i = 0; i < n; i++) {
      // Aura では客席の顔の高さより上と遠くにだけ
      if (this.lite) pos.set([(Math.random() - 0.5) * 30, 2.4 + Math.random() * 8, -14 + Math.random() * 30], i * 3);
      else pos.set([(Math.random() - 0.5) * 26, -1 + Math.random() * 9, -16 + Math.random() * 21], i * 3);
      const c = cs[i % 4]; col.set([c.r, c.g, c.b], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    this.dust = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.028, vertexColors: true, transparent: true, opacity: this.lite ? 0.4 : 0.6, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.scene.add(this.dust);
    // 12/2 本人：Aura で客席側を見るとキラキラの星が残っていて、お客さんが見づらい → Aura では出さない
    if (this.lite) this.dust.visible = false;
    const grid = new THREE.GridHelper(40, 80, "#1e3b47", "#11232c");
    grid.material.transparent = true; grid.material.opacity = 0.55; grid.material.depthWrite = false;
    this.grid = grid;
    const spot = new THREE.Mesh(new THREE.CircleGeometry(1.1, 64), new THREE.MeshBasicMaterial({ color: COLORS.teal, transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false }));
    spot.rotation.x = -Math.PI / 2; spot.position.y = 0.005;
    this.spot = spot;
    this.floorOn = false;
  }
  /** 床の格子と足もとの円（参加者の3D・再体験だけ。登壇用の Aura と背景の世界がある投影では出さない） */
  showFloor(on) {
    if (on === this.floorOn) return;
    this.floorOn = on;
    for (const o of [this.grid, this.spot]) on ? this.root.add(o) : this.root.remove(o);
  }

  // ---- 1ページ分の要素（文字の帯）
  // 12/1 本人「UI自体もその3D空間内にある」：ページごとの文字と写真を1つの組にまとめる（移動のあいだは、そのページの立ち位置に置いたまま世界と一緒に動かす）
  buildCluster(s, i) {
    const g = new THREE.Group(); g.matrixAutoUpdate = false; this.root.add(g); this._cg = g;
    const cl = this._buildCluster(s, i); this._cg = null; cl.g = g; return cl;
  }
  _buildCluster(s, i) {
    // kind: "xpost"（X投稿お願いします）：投稿画面の見本の画像と、その本文が入った投稿画面を開くQRを並べる（どちらも切り抜かない・縦横比そのまま）。ほかは普通のページと同じ
    const xp = s.kind === "xpost"; if (xp && !(s.photos && s.photos.length)) s = { ...s, photos: [{ src: deck.xpostImage || "img/x-post-compose.png", ar: deck.xpostImageAr || 1176 / 500, keep: [0, 0, 1, 1], beside: true }, { src: "qr:" + xPostUrl(s), ar: 1, keep: [0, 0, 1, 1] }] };
    const items = [], kind = xp ? "page" : s.kind || "page";
    const add = (obj, opt) => { (this._cg || this.root).add(obj); const it = new Item(obj, opt); items.push(it); return it; };
    if (kind === "cover" || kind === "slide2d") return { s, items, kind };   // slide2d：表紙と同じ板に描く普通の2Dスライド（12/19 本人「2枚目までは普通の2Dプレゼン感」）
    const hasLoop = loopIds(s).length > 0 && kind !== "loop";
    const photos = (s.photos || []).map(p => (typeof p === "string" ? { src: p } : p));
    if (this.view && this.view.bottom != null && !OLD_LAYOUT) return this.buildMain(s, i, items, add, photos, kind, hasLoop);
    if (kind === "shots") return this.buildShots(s, i, items, add, photos);

    const W = BAND.half * 2;
    let y = BAND.top;
    const showTitle = !s.hideTitle && s.title;
    const nPhoto = Math.max(photos.length, s.photoSlots || 0);   // 届いていない写真も場所はあけておく
    // 写真の置き場所は画面の縦横比しだい（ScreenView が setView で教える）。
    //   横長：文字の右。帯の外まで画面が広ければ、そこまで使う
    //   縦長：文字の上（縦長の画面は帯の上が空いている）
    const view = this.view || DEFAULT_VIEW;
    const photoTop = nPhoto && view.portrait && view.top - 0.12 - (BAND.top + 0.1) > 0.45;
    const sideW = nPhoto && !photoTop ? 1.0 : hasLoop ? 0.55 : 0;     // 写真・小さな輪のぶん右をあける
    const colW = W - sideW;
    const colX = -BAND.half;
    // 台本の【大】【中】【小】（Aura と ?layout=old の並べ方）。比は content.js の textLevels
    const TL = { 大: 1, 中: 0.6, 小: 0.4, ...(deck.textLevels || {}) }, LC = { big: 0.15 * TL.大 / TL.大, mid: 0.15 * TL.中 / TL.大, small: 0.15 * TL.小 / TL.大 };

    // 見出し
    if (showTitle) {
      const title = fitText(s.title, { size: kind === "loop" ? 0.2 : LC.big * 1.13 * 1.12, min: 0.08, maxWidth: kind === "loop" ? W : colW, weight: 900, glow: "rgba(127,227,196,.45)", plate: PLATE.title });
      title.mesh.userData.read = true;
      const tg = new THREE.Group(); tg.add(title.mesh);
      const x = kind === "loop" ? -title.width / 2 : colX + (colW - title.width) / 2;
      tg.position.set(x, y, BAND.z);
      add(tg, { delay: 0.1, spin: 0.35, pushable: true, center: new THREE.Vector3(title.width / 2, -title.height / 2, 0), halo: halo(title.width, title.height, tg) });
      y -= title.height + 0.05;
    }

    // 画面の文字（札）。左をそろえて縦に並べ、帯に入りきらなければ全体を縮める
    const many = s.screen.length > 3;
    const chips = s.screen.map((t, j) => (lvOf(s, j) === "big"
      ? fitText(t, { size: LC.big, min: 0.08, maxWidth: colW, weight: 900, color: COLORS.warm, plate: PLATE.big })
      : fitText(t, { size: LC[lvOf(s, j)] * (many ? 0.85 : 1), min: 0.05, maxWidth: colW, weight: 700, plate: PLATE.chip })));
    const gap = many ? 0.025 : 0.04;
    const need = chips.reduce((a, c) => a + c.height + gap, 0) - gap;
    const fit = Math.min(1, (y - BAND.bottom) / Math.max(0.01, need));
    const maxW = Math.max(0, ...chips.map(c => c.width)) * fit;
    const left = colX + (colW - maxW) / 2;
    chips.forEach((c, j) => {
      c.mesh.userData.read = true;
      const g = new THREE.Group(); g.add(c.mesh);
      g.scale.setScalar(fit);
      g.position.set(left, y, BAND.z + 0.02 + j * 0.01);
      add(g, { delay: 0.22 + j * 0.09, spin: 0.5, pushable: true, center: new THREE.Vector3(c.width / 2, -c.height / 2, 0), halo: halo(c.width, c.height, g) });
      y -= (c.height + gap) * fit;
    });

    // 写真（content.js の photos）。主役（focus）を残して、置き場所の形に合わせて切り出す
    if (nPhoto) {
      const ps = [];
      for (let j = 0; j < nPhoto; j++) ps.push(photos[j] ? { ar: photos[j].ar || 4 / 3, keep: photos[j].keep || photos[j].focus, src: photos[j].src, beside: photos[j].beside, small: photos[j].small } : { ar: 4 / 3, src: null });
      let box;
      if (photoTop) {
        const hw = Math.min(view.halfW - 0.1, BAND.half + 0.05), y1 = Math.min(view.top - 0.12, BAND.top + 1.5);
        box = { x: -hw, y: y1, w: hw * 2, h: y1 - (BAND.top + 0.1) };
      } else {
        const x0 = BAND.half - sideW + 0.06, x1 = Math.max(BAND.half + 0.05, Math.min(view.halfW - 0.12, BAND.half + 0.95));
        const y1 = hasLoop ? BAND.top - 0.42 : BAND.top + 0.05;
        box = { x: x0, y: y1, w: x1 - x0, h: y1 - (BAND.bottom - 0.08) };
      }
      const rects = layoutPhotos(ps, { x: 0, y: 0, w: box.w, h: box.h }, 0.05);
      rects.forEach((r, j) => {
        const p = ps[j], g = new THREE.Group();
        const mat = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: p.src ? 1 : 0.06, depthWrite: Boolean(p.src), toneMapped: false, side: THREE.DoubleSide });
        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
        mesh.userData.read = true;
        mesh.scale.set(r.w, r.h, 1);
        g.add(mesh);
        if (p.src) photoTex(p.src, tex => { const t = vidTex(tex.clone()); cropTex(t, r.crop, r.w / r.h); t.needsUpdate = true; mat.map = t; mat.needsUpdate = true; });
        else g.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(r.w, r.h)), new THREE.LineBasicMaterial({ color: COLORS.teal, transparent: true, opacity: 0.45 })));
        g.position.set(box.x + r.x + r.w / 2, box.y - r.y - r.h / 2, BAND.z - 0.05 - j * 0.01);
        add(g, { delay: 0.3 + j * 0.1, spin: 0.8, pushable: true });
      });
    }

    // 3Dモデル（content.js の models に glb を入れたときだけ）。帯の端
    for (const [j, m] of (s.models || []).entries()) {
      const g = new THREE.Group();
      g.position.set(...(m.pos || [BAND.half + 0.2, 2.2, BAND.z - 0.2]));
      g.scale.setScalar(m.scale || 0.5);
      g.rotation.y = m.rotY || 0;
      g.userData.spin = m.spin ?? 0.2;
      import("three/examples/jsm/loaders/GLTFLoader.js").then(({ GLTFLoader }) => new GLTFLoader().load(m.src, gltf => {
        g.add(gltf.scene);
        const it = items.find(x => x.obj === g);
        if (it) { it.mats = []; g.traverse(o => { if (o.material) for (const mm of [].concat(o.material)) { mm.transparent = true; mm.userData.base = mm.opacity; it.mats.push(mm); } }); }
      }));
      if (!this.lit) { this.scene.add(new THREE.HemisphereLight("#dff", "#203038", 1.4)); const d = new THREE.DirectionalLight("#fff", 1.6); d.position.set(2, 4, 3); this.scene.add(d); this.lit = true; }
      add(g, { delay: 0.35 + j * 0.1, spin: 1.2, pushable: true });
    }

    return { s, items, kind, hasLoop };
  }

  // ---- 投影の新しい型：写真と文字を画面の主役に（frameOf の main の中に、どのページも同じ組み方で）
  //   見出しは main の左上。写真があるページは「左に文字の列、右に写真を高さいっぱい」、
  //   写真がないページは文字を大きく。ループの輪は文字の列の下。スクショのページは画像を main いっぱい
  buildMain(s, i, items, add, photos, kind, hasLoop) {
    const v = this.view, F = frameOf(v), Z = BAND.z;
    // 参加者用ページのQRを左下に出すページは、そのぶん下をあける
    const M = (deck.pageQrPages || []).includes(i) && !v.portrait ? { ...F.main, y0: F.main.y0 + (v.qrH || 0) + F.m * 0.6 } : F.main;
    // textW：文字の列の幅の上限（12/14 週ページ：文字を細い列で組んで、右の動画を高さいっぱいに大きくする）
    const cw = s.textW && !v.portrait ? Math.min(M.x1 - M.x0, s.textW) : M.x1 - M.x0, ch = M.y1 - M.y0, gap = F.m * 0.55;
    const nPhoto = Math.max(photos.length, s.photoSlots || 0);
    const tw = (w, opt) => fitText(w, opt);
    const dbg = globalThis.__layDbg ? { id: s.id, i, aspect: v.aspect, M, stand: F.stand || null, halfW: v.halfW, halfH: v.halfH, main: F.main, t: [], p: [] } : null;   // 確かめ用（配置の数字を出す。ふだんは何もしない）
    const tRects = [];   // 置いた文字の範囲（vidBig で写真を文字に重ねないため）
    const placeText = (c, x, y, j, delay) => {
      if (dbg) dbg.t.push({ x, y, w: c.width, h: c.height, lines: c.lines, size: c.size, big: !!c.big });
      tRects.push({ x0: x, x1: x + c.width, y0: y - c.height, y1: y });
      c.mesh.userData.read = true;
      const g = new THREE.Group(); g.add(c.mesh); g.position.set(x, y, Z + 0.02 + j * 0.01);
      add(g, { delay, spin: 0.5, pushable: true, center: new THREE.Vector3(c.width / 2, -c.height / 2, 0), halo: halo(c.width, c.height, g) });
    };
    const putPhotos = (ps, box, d0 = 0.3) => {
      const rects = box.rects || layoutPhotos(ps, { x: 0, y: 0, w: box.w, h: box.h, top: Boolean(v.portrait) }, gap * 0.8);
      rects.forEach((r, j) => {
        const p = ps[j], g = new THREE.Group();
        const mat = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: p.src ? 1 : 0.06, depthWrite: Boolean(p.src), toneMapped: false, side: THREE.DoubleSide });
        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
        mesh.userData.read = true; mesh.scale.set(r.w, r.h, 1); g.add(mesh);
        // 写真の縁（ページの世界の色にはしない。白い細い縁で、背景から浮かせる）
        g.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(r.w, r.h)), new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: p.src ? 0.5 : 0.45 })));
        if (p.src) photoTex(p.src, tex => { const t = vidTex(tex.clone()); cropTex(t, r.crop, r.w / r.h); t.needsUpdate = true; mat.map = t; mat.needsUpdate = true; });
        g.position.set(box.x + r.x + r.w / 2, box.y - r.y - r.h / 2, Z - 0.05 - j * 0.01);
        if (dbg) dbg.p.push({ x: box.x + r.x, y: box.y - r.y, w: r.w, h: r.h, src: p.src, crop: r.crop });
        add(g, { delay: d0 + j * 0.1, spin: 0.8, pushable: true });
      });
      return rects;
    };

    // スクショを主役に（X のポスト）。見出しは台本に（見出し）の印があるときだけ、上に出す。札は出さない
    if (kind === "shots") {
      const ps = photos.map(p => ({ src: p.src, ar: p.ar || 0.8, focus: [0, 0, 1, 1] }));
      if (!ps.length) for (let j = 0; j < nPhoto; j++) ps.push({ src: null, ar: 0.8 });
      // 縦横比を読んでから並べ直す（スクショは切らない）
      // スクショのページは、横長ならポストの列（なければQR）の左まで画面の幅を使う（背景は空だけなので、主役を大きく）
      const X0 = M.x0, X1 = v.portrait ? M.x1 : v.halfW - F.m - (v.feedL || ((v.qrW || 0) + F.m)), W2 = X1 - X0;
      let Y1 = M.y1;
      if (!s.hideTitle && s.title) {
        const tz = typeScale(v).title;
        const t = tw(s.title, { size: tz, min: tz * 0.55, oneLine: tz * (s.titleOneLine || 0.74), balance: false, maxLines: 2, maxWidth: v.portrait && v.qrW ? W2 - v.qrW - F.m * 0.6 : W2, weight: 900, glow: "rgba(127,227,196,.45)", plate: PLATE.title });
        placeText(t, X0, M.y1, 0, 0.1); Y1 = M.y1 - t.height - gap;
      }
      const CH = Y1 - M.y0, BL = CH * 0.26;   // BL: 上にあける風船のぶん（12/1 本人：スクショを風船に吊るして浮かせる）
      const lay = () => {
        const sz = ps.map(p => p.ar), tot = sz.reduce((a, b) => a + b, 0), hh = Math.min(CH - BL, (W2 - gap * 2 * (ps.length - 1)) / tot);
        let x = X0 + (W2 - (tot * hh + gap * 2 * (ps.length - 1))) / 2;
        return ps.map((p, j) => { const w = p.ar * hh, r = { x: x + w / 2, y: Y1 - BL - (CH - BL - hh) / 2 - hh / 2, w, h: hh }; x += w + gap * 2; return r; });
      };
      const groups = ps.map((p, j) => {
        const g = new THREE.Group();
        const mat = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: p.src ? 1 : 0.07, toneMapped: false, depthWrite: false, side: THREE.DoubleSide });
        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat); mesh.userData.read = true;
        const frame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(1, 1)), new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.4 }));
        // 風船と2本のひも。中身（スクショ・枠・風船）はまとめてゆっくり浮き沈みする（つなぎ目のない周期）
        const fl = new THREE.Group(), bal = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshStandardMaterial({ color: ["#e8472b", "#ffd23f", "#7fe3c4"][j % 3], roughness: 0.55 }));
        const knot = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 8), bal.material), str = new THREE.Group(), sm = new THREE.MeshBasicMaterial({ color: "#7a4a22", transparent: true, toneMapped: false });   // 12/1 本人：ひもは茶色で、2倍の太さに
        for (let q = 0; q < 2; q++) str.add(new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 6), sm));
        fl.add(mesh, frame, bal, knot, str); g.add(fl); g.userData.mesh = mesh; g.userData.frame = frame; g.userData.bal = { bal, knot, str };
        (this.floats || (this.floats = [])).push({ fl, j });
        if (p.src) photoTex(p.src, tex => { mat.map = tex; mat.needsUpdate = true; p.ar = tex.image.width / tex.image.height; queueMicrotask(() => relay()); });   // 読み込み済みの写真はすぐ呼ばれるので、relay ができてから
        return g;
      });
      const relay = () => lay().forEach((r, j) => {
        const g = groups[j]; g.userData.mesh.scale.set(r.w, r.h, 1); g.userData.frame.scale.set(r.w, r.h, 1);
        g.position.set(r.x, r.y, Z - 0.04 - j * 0.01);
        { const B = g.userData.bal, R = BL * 0.34, by = r.h / 2 + BL * 0.64; /* 12/1 本人：風船とスクショのあいだをもう少しあける */ B.bal.scale.set(R, R * 1.12, R * 0.9); B.bal.position.set(0, by, 0); B.knot.scale.set(R * 0.16, R * 0.2, R * 0.16); B.knot.position.set(0, by - R * 1.17, 0);
          B.str.children.forEach((c, q) => { const x1 = (q ? 1 : -1) * r.w * 0.42, y0 = by - R * 1.2, y1 = r.h / 2, L = Math.hypot(x1, y0 - y1); c.position.set(x1 / 2, (y0 + y1) / 2, 0); c.scale.set(0.007, L, 0.007); c.rotation.z = Math.atan2(x1, y0 - y1); }); }
        const it = items.find(x => x.obj === g); if (it) it.home.copy(g.position);
      });
      relay();
      groups.forEach((g, j) => add(g, { delay: 0.15 + j * 0.14, spin: 0.7, pushable: true }));
      relay();
      return { s, items, kind, hasLoop: false };
    }

    const showTitle = !s.hideTitle && s.title;
    const big = s.big || [];
    const isLoop = kind === "loop";
    const kill = c => { if (!c || !c.mesh) return; c.mesh.geometry.dispose(); c.mesh.material.map && c.mesh.material.map.dispose(); c.mesh.material.dispose(); };
    // 文字の大きさは階層ごとに全ページで同じ（見出し＞強調＞札＞小）。ページの都合で変えるのは、どうしても入らないときだけ
    const TY = typeScale(v);
    const tsz = TY.title;
    // 見出しは、少し小さくすれば1行に入るなら1行に。2行になるときは1行目を横いっぱいまで使って、文節の切れ目で折る
    // 12/1 本人「タイトルが長いとバランスが悪い」：「ラベル：本体」の形の見出しは、ラベルを小さい1行（見出しと【中】のあいだの大きさ）にして、本体をいつもの見出しの大きさで出す。言葉は変えない
    const tp = splitTitle(s.title), tmw = v.portrait && v.qrW ? cw - v.qrW - F.m * 0.6 : cw;
    const kick = showTitle && tp.kick ? tw(tp.kick, { size: tsz * 0.62, min: tsz * 0.5, maxLines: 1, maxWidth: tmw, weight: 800, plate: PLATE.title }) : null;
    // 12/1 本人：19ページ（p15）だけ、見出しは台本どおり【中】の大きさで2行（参加する人にしてもらって／嬉しかったこと・しんどかったこと）。【大】の3つがこのページでいちばん大きい
    const midT = s.id === "p15" && s.titleLv === "mid", mz = TY.mid;
    const title = !showTitle ? null : midT ? tw(tp.main, { size: mz, min: mz * 0.7, maxLines: 2, maxWidth: Math.min(tmw, mz * 17.6), weight: 900, glow: "rgba(127,227,196,.45)", plate: PLATE.title })
      : tw(tp.main, { size: tsz, min: tsz * 0.7, oneLine: tsz * (s.titleOneLine || 0.74), balance: false, maxLines: 2, maxWidth: tmw, weight: 900, glow: "rgba(127,227,196,.45)", plate: PLATE.title });
    const head = [];
    // 見出しと、見出しと同じ大きさで出す「内容」（見出しを隠したページの名前など）は main の幅いっぱいで上に
    const tops = title ? (kick ? [kick, title] : [title]) : [];
    const topsH = tops.length ? tops.reduce((a, c) => a + c.height, 0) + gap * 0.5 * (tops.length - 1) + gap : 0;
    const placeTops = y0 => { let yy = y0; tops.forEach((c, j) => { placeText(c, M.x0, yy, 0, 0.1 + j * 0.06); yy -= c.height + gap * 0.5; }); };
    let y = M.y1 - topsH;
    const bodyTop = y, bodyH = bodyTop - M.y0;
    const rest = s.screen.map((t, j) => ({ t, j })).filter(x => !head.includes(x.j));
    // 札の組み方：列の幅 colW、使える高さ availH に入る一番大きな大きさで（候補を上から試す）
    // 12/14 本人「左下は登壇者のカメラ画像を合成するから開けといた方がいいんじゃなかったっけ」「5ページ目も左下の登壇者領域がなくなってしまってるから、写真2つをもうちょっと右にずらしたり」：
    //   deck.standKeep のときは、左下の登壇者の場所（standZone）に文字も写真も置かない。左上は文字に使い、その下に来る札は登壇者の場所の右へずらす
    const KO = deck.standKeep && !v.portrait && !v.stand ? (() => { const z = standZone(0, v.halfW * 2 / (v.top - v.bottom)), f = typeof deck.standKeep === "number" ? deck.standKeep : 1, x1 = -v.halfW + (z.x1 + v.halfW) * f, y1 = v.bottom + (z.y1 - v.bottom) * f; return { x1, y1, ind: Math.max(0, x1 + gap * 0.6 - M.x0) }; })() : null;   // 12/14 本人「登壇者合成の一応の左下も開けつつ」：standKeep が数なら、登壇者の場所をその割合に（画面の左下の角から）
    const koHit = r => KO && r.x < KO.x1 && (-r.y - r.h) < KO.y1;   // 写真の枠（y は上はしの負）が登壇者の場所にかかるか
    const sizes = [1, 0.92, 0.85, 0.78, 0.7, 0.62, 0.55];
    // 12/14 本人「文字がやたらと小さいくせに下にスペースが余ってる…なんで文字を大きくしないのか」：文字と写真の場所が細い画面（4:3・5:4の投影で左に登壇者の列があるとき）は、
    //   写真が1枚までのページは、札の行数の上限を2行ゆるめて（言葉の途中で縮んだ札も85%までなら認めて）、行数を増やしてでも文字を大きくする（16:9の組み方は変わらない）
    const XL = !v.portrait && nPhoto <= 1 && cw < TY.big * 9 ? 2 : 0;
    const layChips = (colW, availH, list = sizes) => {
      for (const k of list) {
        const pk = Math.max(0.7, k);
        const cg = TY.chip * 0.38 * pk;
        /* 11/29 縦の画面：右上のQRと同じ高さに来る札は、QRの左までの幅で折る（【大】がQRの下に隠れていた） */
        const qrBot = v.portrait && v.qrW ? v.top - (v.qrH || 0) - F.m * 0.8 : 1e9;
        let yy = bodyTop;
        // 12/14 本人「右寄せの文字と左寄せの文字が混在してるのがキモい」「作る前と作った後がちょっとずれてる」：登壇者の場所を避けるときは、1行だけずらさず、そのページの文字を全部同じ左はしにそろえる（日本語の横書きは左寄せでそろえる）
        const build = force => { yy = bodyTop; return rest.map(({ t, j }, i) => { const l = lvOf(s, j), z = TY[l];
          const cg0 = i === 0 ? 0 : cg, top = yy - cg0;
          // colW は数か、札の上の高さ → 幅（写真の横だけ細くする）か、{ full, narrow, line }（下はしが line より下に出る札だけ細く）
          const mk = cW => { const sub = !!(s.sub && s.sub[j]), w = yy > qrBot ? Math.min(cW, cw - v.qrW - F.m * 0.6) : cW;
          const c = l === "big"
            ? tw(t, { size: z * k, min: z * k * 0.9, maxLines: s.bigOneLine ? 1 : 3 + XL, maxWidth: w,   /* 12/19：長いタイトルは1行に（本人の決まり）。s.bigOneLine のページは【大】を1行で入る大きさまで縮める */ weight: 900, color: COLORS.warm, plate: { ...PLATE.big, pad: z * 0.32 * pk } })
            : tw(t, { size: z * k, min: z * k * 0.9, maxLines: (l === "small" ? 3 : 4) + XL, maxWidth: w, weight: 700, plate: { ...PLATE.chip, pad: z * 0.45 * pk } });
          c.sub = sub; c.big = l === "big"; c.want = z * k; return c; };
          const mkK = cW => { if (deck.noIndent) { const c = mk(cW); c.ko = KO ? Math.max(0, KO.y1 - (top - c.height)) : 0; return c; } if (force) { const c = mk(Math.max(0.6, cW - KO.ind)); c.ind = KO.ind; return c; } let c = mk(cW); if (KO && top - c.height < KO.y1) { kill(c); c = mk(Math.max(0.6, cW - KO.ind)); c.ind = KO.ind; } return c; };
          let c;
          if (colW && typeof colW === "object") { c = mkK(colW.full); if (top - c.height < colW.line) { kill(c); c = mkK(colW.narrow); } }
          else c = mkK(typeof colW === "function" ? colW(top) : colW);
          yy -= (i === 0 ? 0 : c.sub ? cg * 0.3 : cg) + c.height; return c; }); };
        let chips = build(false);
        if (KO && chips.some(c => c.ind) && chips.some(c => !c.ind)) { chips.forEach(kill); chips = build(true); }
        const gapOf = (c, i) => (i === 0 ? 0 : c.sub ? cg * 0.3 : cg);
        const need = chips.reduce((a, c, i) => a + c.height + gapOf(c, i), 0);
        if (need <= availH || k === list[list.length - 1]) return { chips, cg, gapOf, need, k, w: Math.max(0, ...chips.map(c => c.width + (c.ind || 0))) };
        chips.forEach(kill);
      }
    };
    const ps = [], psLow = [], psUnder = [];
    // 12/1 本人「2枚目の下が余っている」：手元QRのあるページの横の画面では、place: "bottom" の写真をQRの右の下の帯に横長で出す
    const lowBand = M !== F.main && !v.portrait;
    for (let j = 0; j < nPhoto; j++) {
      const q = photos[j] ? { ar: photos[j].ar || 4 / 3, keep: photos[j].keep || photos[j].focus, src: photos[j].src, beside: photos[j].beside, small: photos[j].small, label: photos[j].label, head: photos[j].head } : { ar: 4 / 3, src: null };
      if (photos[j] && photos[j].under) { psUnder.push(q); continue; }   // 12/14 本人：4週目の山の名前・標高・距離の画像は「おまけ」。左の文字の下に小さく
      (lowBand && photos[j] && photos[j].place === "bottom" ? psLow : ps).push(q);
    }
    const pairQR = !v.portrait && !hasLoop && ps.length >= 2 && ps.length <= 3 && ps.every(p => p.label);   // 最後のページ：何のQRかを下に書いた2つのQRを、左右に離して置く
    const area = (box) => layoutPhotos(ps, { x: 0, y: 0, w: box.w, h: box.h }, gap * 0.8).reduce((a, r) => a + r.w * r.h, 0);
    let best, photoBox = null;
    const L = hasLoop ? Math.min(cw * 0.3, bodyH * 0.42) : 0;
    let dy = 0;
    // 12/13 本人「背景が見せたいんじゃなくて文字と写真を見せたい。それがちゃんと大きくなるような並びに」「余白が大きすぎる」：
    //   deck.fillLayout のときは、文字と写真が main をできるだけ埋める組み方を選ぶ（文字は【大】【中】【小】の比を保ったまま、1倍より大きくもする）
    const FILL = Boolean(deck.fillLayout) && !v.portrait && !hasLoop && !pairQR && !psLow.length;
    // 12/14 本人「無限にでかくしろと言ってるわけじゃなくて…もともとサイズの決まりはあったはず」：kMax のページは決まりの大きさ（1倍）まで。kFix は文字の大きさをそのままに固定（山歩きの各週）
    let KS = [2.1, 1.95, 1.8, 1.7, 1.6, 1.5, 1.4, 1.3, 1.2, 1.1, 1, ...sizes.slice(1)];
    if (s.kFix) KS = [s.kFix]; else if (s.kMax) KS = KS.filter(k => k <= s.kMax);
    const nlOf = c => (c.lines ? (Array.isArray(c.lines) ? c.lines.length : c.lines) : 1);
    const tCap = XL && !nPhoto && title ? title.size * 0.98 : 1e9;   // 細い画面で札を大きくしても、見出しより大きくはしない
    const tornF = t => t.chips.some(c => (c.shrunk && !(XL && c.size >= c.want * 0.85)) || c.size > tCap || (c.big && nlOf(c) > 2 + XL) || (!c.big && nlOf(c) > 3 + XL));
    const textArea = t => t.chips.reduce((a, c) => a + c.width * c.height, 0);
    // 幅 colW・高さ availH に、言葉の途中で崩れずに入るいちばん大きな文字で組む
    const fitK = (colW, availH, list = KS) => { let last = null; for (const k of list) { if (last) last.chips.forEach(kill); last = layChips(colW, availH, [k]); if (last.need <= availH && !tornF(last)) return last; } return last; };
    if (FILL && nPhoto && rest.length) {
      const MA = cw * bodyH, cands = [];
      // 写真を置き場所に並べて、絶対の座標の枠に（side・wrap は右上に、below は左上に寄せる）
      const placeP = (box, align) => {
        if (box.w < 0.25 || box.h < 0.25) return [];
        const rs = layoutPhotos(ps, { x: 0, y: 0, w: box.w, h: box.h }, gap * 0.8);
        const L0 = Math.min(...rs.map(r => r.x)), R0 = Math.max(...rs.map(r => r.x + r.w)), T0 = Math.min(...rs.map(r => r.y));
        const dx = align === "left" ? -L0 : box.w - R0, B0 = Math.max(...rs.map(r => r.y + r.h)), dy = align === "rightBottom" ? box.h - B0 : -T0;
        return rs.map(r => ({ ...r, x: box.x + r.x + dx, y: -(box.y - (r.y + dy)) }));
      };
      const judge = (t, rects, recipe) => {
        const pa = rects.reduce((a, r) => a + r.w * r.h, 0), ta = textArea(t);
        let sc = (pa + ta) / MA;
        if (pa < MA * 0.3) sc *= Math.pow(Math.max(0.01, pa / (MA * 0.3)), 1.5);   // 写真が小さくなりすぎる組み方は選ばない
        if (ta < MA * 0.18) sc *= ta / (MA * 0.18);                                  // 文字が小さくなりすぎる組み方も
        if (t.k < 1) sc *= 0.3 * t.k;
        if (tornF(t)) sc *= 0.2;
        if (t.need > bodyH + 1e-6) sc *= 0.05;
        // 札と写真が重なる組み方は使わない（札は左はしから、上から順に積む）
        let yy = bodyTop; const hit = t.chips.some((c, i) => { yy -= t.gapOf(c, i); const r0 = { x: M.x0 + (c.ind || 0), y: yy, w: c.width, h: c.height }; yy -= c.height; return rects.some(r => r0.x < r.x + r.w && r.x < r0.x + r0.w && r0.y > -r.y - r.h && -r.y > r0.y - r0.h); });
        if (hit) sc *= 0.01;
        if (rects.some(koHit)) sc *= 0.01;   // 登壇者の場所にかかる写真の置き方は使わない
        { const ko = Math.max(0, ...t.chips.map(c => c.ko || 0)); if (ko > 0) sc *= ko < 0.15 ? 0.5 : 0.02; }   // 12/14 本人「全部9ページ目みたいに左詰めがいい」：文字は左はしにそろえたまま、登壇者の場所に入らない組み方を選ぶ
        // 12/14 本人「山登りのタイムラプス…それを一番右下に表示して」：photoBR のページは、写真を右下に寄せた置き方だけ
        if (s.photoBR && rects.length && (Math.min(...rects.map(r => -r.y - r.h)) > M.y0 + gap * 1.5 || Math.max(...rects.map(r => r.x + r.w)) < M.x1 - gap)) sc *= 0.01;
        cands.push({ score: sc, rects, recipe: { ...recipe, k: t.k } });
      };
      textDry.on = true;
      try {
        // 左に文字の列・右に写真（高さいっぱい）
        for (const f of [0.3, 0.36, 0.42, 0.48, 0.54, 0.6, 0.66]) {
          const t = fitK(cw * f, bodyH), x = M.x0 + Math.min(cw * f, t.w + 0.02) + gap;
          judge(t, placeP({ x, y: bodyTop, w: M.x1 - x, h: bodyH }, "right"), { colW: cw * f });
        }
        // 上に文字・下に写真
        for (const k of KS.filter(k => k >= 1)) {
          const t = layChips(cw, bodyH * 0.8, [k]), top = bodyTop - t.need - gap;
          const bx = KO ? Math.max(M.x0, KO.x1 + gap) : M.x0;
          judge(t, placeP({ x: bx, y: top, w: M.x1 - bx, h: top - M.y0 }, "left"), { colW: cw });
        }
        // 写真は右上。写真より下に来る札は、画面の幅いっぱいまで使う（回り込み）
        for (const fw of [0.42, 0.52, 0.62, 0.72]) for (const hf of [0.48, 0.62, 0.78]) {
          const rects = placeP({ x: M.x1 - cw * fw, y: bodyTop, w: cw * fw, h: bodyH * hf }, "right");
          if (!rects.length) continue;
          const pL = Math.min(...rects.map(r => r.x)), pB = Math.min(...rects.map(r => -r.y - r.h));
          const colW = y => (y > pB - gap * 0.3 ? pL - gap - M.x0 : cw);
          judge(fitK(colW, bodyH), rects, { colW });
        }
        // 写真は右下。写真より上の札（【大】など）は画面の幅いっぱい、写真の横に来る札は細く
        for (const fw of [0.36, 0.46, 0.56, 0.66]) for (const hf of [0.5, 0.62, 0.74, 0.86]) {
          const rects = placeP({ x: M.x1 - cw * fw, y: M.y0 + bodyH * hf, w: cw * fw, h: bodyH * hf }, "rightBottom");
          if (!rects.length) continue;
          const pL = Math.min(...rects.map(r => r.x)), pT = Math.max(...rects.map(r => -r.y));
          const colW = { full: cw, narrow: pL - gap - M.x0, line: pT + gap * 0.5 };
          judge(fitK(colW, bodyH), rects, { colW });
        }
      } finally { textDry.on = false; }
      cands.sort((p, q) => q.score - p.score);
      const win = cands[0];
      best = layChips(win.recipe.colW, bodyH, [win.recipe.k]);
      photoBox = { x: 0, y: 0, rects: win.rects };
    } else if (nPhoto && rest.length) {
      // 写真があるページ：「左に札、右に写真」と「札の下に写真」のうち、写真が大きく見えるほう（札が小さくなりすぎない範囲で）
      const cands = [];
      const longest = Math.max(...rest.map(x => [...x.t].length * TY[lvOf(s, x.j)]));
      if (!v.portrait && !pairQR) {
        // 列の幅：1行で入るならその幅、入らなければ2行に折れる幅（写真に場所を残す）
        const one = longest * 1.02 + TY.chip * 1.1;
        // 【大】は2行に収まる幅を確保（文節で折るので半分より広めに。3行に崩れないように）
        const bigOne = Math.max(0, ...rest.filter(x => lvOf(s, x.j) === "big").map(x => [...x.t].length * TY.big));
        const colW0 = Math.min(cw * 0.6, Math.max(cw * 0.26, bigOne * 0.66 + TY.big * 0.5, one <= cw * 0.6 ? one : one / 2 + TY.chip * 0.6));
        // 12/1 本人「背景のためにスペースを取るぐらいなら写真を大きく」：文字の列を細くして（文字の大きさはそのまま、行を折る）写真を大きくできるなら、そちらも候補に
        const colWs = [colW0, ...[0.46, 0.38].map(f => cw * f).filter(w => w < colW0 - cw * 0.04 && w >= Math.max(cw * 0.26, bigOne * 0.55 + TY.big * 0.5))];
        for (const colW of colWs) {
          const t = layChips(colW, bodyH - (hasLoop ? L + gap : 0));
          const box = { x: M.x0 + Math.max(Math.min(colW, t.w + 0.02), L * 1.3) + gap, y: bodyTop, w: 0, h: bodyH };
          box.w = M.x1 - box.x;
          cands.push({ t, box, score: area(box) * Math.pow(t.k, 0.6), narrow: colW !== colW0 });
        }
      }
      if (!hasLoop || v.portrait) {
        const t = layChips(cw, v.portrait ? bodyH * 0.45 : s.photoBelow ? bodyH * 0.75 : bodyH * 0.36);
        const top = bodyTop - t.need - gap, box = { x: M.x0, y: top, w: cw, h: top - M.y0 - (hasLoop ? L + gap : 0) };   // 12/1 縦の画面：隅のループ図を写真の下にあける（写真に隠れていた）
        cands.push({ t, box, score: area(box) * Math.pow(t.k, 0.6), below: true });
      }
      // 文字を小さくしない組み方を先に（どのページも同じ大きさの文字に）。そのうえで写真が大きいほう
      // 【大】が3行以上に崩れる組み方は避ける（文節の途中で細かく折れて読みにくい）
      const torn = t => t.chips.some(c => c.shrunk || (c.big && (c.lines ? (Array.isArray(c.lines) ? c.lines.length : c.lines) : 1) > 2));   // shrunk：言葉の途中で折れないように小さくした札（11/29）
      // 細くした列で札が4行以上に崩れる組み方は使わない（固有名詞の途中で折れて読みにくい）
      const nl = c => (c.lines ? (Array.isArray(c.lines) ? c.lines.length : c.lines) : 1);
      cands.forEach(c => { c.score = area(c.box) * (c.t.k < 1 ? 0.3 * c.t.k : 1) * (torn(c.t) ? 0.2 : 1) * (c.narrow && c.t.chips.some(x => nl(x) > 3) ? 0.1 : 1); });
      cands.sort((p, q) => q.score - p.score);
      // 12/13 本人「AURAの大きな文字の下に写真を持ってくれば、もう少し大きく写真表示できそう」：photoBelow のページは、文字を小さくせずに札の下に写真（"right" なら右寄せ。3D の見せ物を左にあける）
      if (s.photoBelow && !v.portrait) { const i = cands.findIndex(c => c.below && c.t.k === 1); if (i > 0) cands.unshift(cands.splice(i, 1)[0]); }
      best = cands[0].t; photoBox = cands[0].box;
      // 12/1 本人「2枚目の下がめちゃくちゃ余っている」：手元QRのあるページでも、QRより右の写真は画面の下まで使う
      if (lowBand && !psLow.length && photoBox.w > 0) {
        const qrR = (F.stand ? F.stand.x1 + 0.04 : -v.halfW + F.m) + (v.qrW || 0) + gap;
        if (photoBox.x >= qrR) photoBox = { ...photoBox, h: photoBox.y - F.main.y0 };
      }
      for (const c of cands.slice(1)) c.t.chips.forEach(kill);
    } else if (nPhoto) {
      best = { chips: [], cg: 0, gapOf: () => 0, need: 0 }; photoBox = { x: M.x0, y: bodyTop, w: cw, h: bodyH };
    } else {
      best = FILL ? fitK(cw, bodyH) : layChips(hasLoop ? cw - L - gap : cw, bodyH);
      if (!hasLoop && !isLoop && !s.textTop) dy = Math.max(0, (bodyH - best.need) * 0.4);
      if (KO && dy > 0) { let yy = bodyTop; best.chips.forEach((c, j) => { yy -= best.gapOf(c, j) + c.height; if (!c.ind) dy = Math.min(dy, yy - KO.y1); }); dy = Math.max(0, dy); }   // 下げても登壇者の場所に入らない分だけ   // 写真がないページは、見出しごと少し上寄りの真ん中に（textTop：写真の代わりに背景の物を下に大きく出すページは上に寄せる）
    }
    placeTops(M.y1 - dy); y -= dy;
    best.chips.forEach((c, j) => { y -= best.gapOf(c, j); placeText(c, M.x0 + (c.ind || 0), y, j + 1, 0.22 + j * 0.09); y -= c.height; });
    const textBottom = y;
    const loopBox = hasLoop ? { L } : null;

    // ループの図の場所（World.go がここへ動かす）。輪の大きさは半径1＋札で、幅およそ2.8
    let loopAt = null;
    if (isLoop) {
      let top = textBottom - gap, h = top - M.y0;
      // 輪のまわりの言葉（「体験した人がまた作る」など）まで含めた幅と高さで、main に収める（11/29 左の言葉が切れていた）
      // 12/2 本人「輪の言葉をほかの UI の文字（中）と同じ大きさに。輪はもっと大きく」：言葉を【中】の大きさに固定して、残りいっぱいに輪を広げる（言葉の大きさが輪の大きさで変わるので、数回くり返して決める）
      // 横は main の幅（右の QR と X の欄・左の登壇者の場所はあけたまま）。長い言葉は2行にして、輪をできるだけ大きく
      const xR = M.x1;
      // loopSide: true のページ：言葉の列の右に、残りの高さいっぱいで輪を置く（言葉が3つ並ぶページ。下に置くと輪が小さくなりすぎる）
      const side = !!s.loopSide && best.chips.length > 0, sx0 = side ? M.x0 + Math.max(...best.chips.map(c => c.width)) + gap * 2 : M.x0;
      if (side) { top = M.y1 - topsH; h = top - M.y0; }
      const cwL = xR - sx0, fit = e0 => Math.min(cwL / (e0.l + e0.r), h / (e0.t + e0.b));
      let sc = 1; if (this.loop.setLabelK) for (let q = 0; q < 14; q++) { this.loop.setLabelK((side ? TY.small : TY.mid) * 1.3 / (this.loop.labelH * sc), true, true); sc = Math.max(0.05, (sc + fit(this.loop.ext)) / 2); }
      const e = this.loop.ext; sc = fit(e);
      loopAt = { pos: new THREE.Vector3(sx0 + (cwL - (e.l + e.r) * sc) / 2 + e.l * sc, top - (h - (e.t + e.b) * sc) / 2 - e.t * sc, Z), scale: sc };
    } else if (false) {
      loopAt = { pos: new THREE.Vector3(M.x0 + (cw - (e.l + e.r) * sc) / 2 + e.l * sc, top - (h - (e.t + e.b) * sc) / 2 - e.t * sc, Z), scale: sc };
    } else if (hasLoop) {
      const L = loopBox.L, e = this.loop.ext, sc = Math.min(L / (1.2 + this.loop.miniB), cw * 0.5 / (e.l + e.r));
      // 隅の小さな輪も、まわりの言葉が main の外（画面の端）に出ないように
      const x = Math.min(M.x1 - e.r * sc, Math.max(M.x0 + e.l * sc, M.x0 + L * (nPhoto ? 0.72 : 0.95)));
      loopAt = { pos: new THREE.Vector3(x, M.y0 + this.loop.miniB * sc, Z), scale: sc };   // 小さい輪は、下に今の段階の言葉を大きく1つ出す（そのぶん上げる）
    }

    // 12/2 本人「X投稿のスクショをもっと大きく、もう少し上に。左が余っている。カメラ映像とは被らない位置に」：
    // 投影では、見本の画像を登壇者の頭より上の段に置き、左の余白まで使って大きくする（縦横比そのまま）。QRは右（縦長の画面では下）に大きいまま
    if (F.stand && !v.portrait && ps.length === 2 && ps[0].beside && photoBox) {
      const B = photoBox, ar = ps[0].ar, g2 = gap * 0.8, L0 = -v.halfW + F.m, R = B.x + B.w, hmax = B.y - F.stand.y1;   /* 登壇者の場所（頭の上の余白こみ）の上端まで */
      if (B.w > B.h) {
        const q = Math.min(B.h, B.w * 0.46), w = Math.min(R - q - g2 - L0, hmax * ar), h = w / ar;
        if (h > 0.2) photoBox = { x: 0, y: 0, rects: [{ x: R - q - g2 - w, y: -(B.y - Math.max(0, (q - h) * 0.12)), w, h, crop: [0, 0, 1, 1] }, { x: R - q, y: -B.y, w: q, h: q, crop: [0, 0, 1, 1] }] };
      } else {
        const w = Math.min(R - L0, hmax * ar), h = w / ar, q = Math.min(B.w, B.h - h - g2), cx = B.x + B.w / 2;
        if (h > 0.2 && q > 0.5) photoBox = { x: 0, y: 0, rects: [{ x: Math.max(L0, Math.min(R - w, cx - w / 2)), y: -B.y, w, h, crop: [0, 0, 1, 1] }, { x: cx - q / 2, y: -(B.y - h - g2), w: q, h: q, crop: [0, 0, 1, 1] }] };
      }
    }
    if (pairQR && photoBox) {
      // 12/2 本人「間違って読み取らないように、左右にできるだけ離して、余白を広めに。カメラの映像とは重ならないように」：文字の下の段の左はしと右はし（登壇者の場所の右〜投稿の列の左）に置く
      const B = photoBox, g2 = gap * 0.6, QW = ps.length === 3 ? 0.25 : 0.36, labs = ps.map(p => tw(p.label, { size: TY.small, min: TY.small * 0.8, maxLines: 2, maxWidth: B.w * Math.max(QW, 0.31), weight: 700, plate: PLATE.chip }));
      // 12/14 本人「文字サイズで大・中・小を揃える」：QRの下の説明は、いちばん小さくなったものに大きさを揃える（5:4で片方だけ小さくなっていた）
      { const zs = labs.map(c => c.size || TY.small), z = Math.min(...zs); if (Math.max(...zs) - z > 1e-4) labs.forEach((c, j) => { if ((c.size || TY.small) - z > 1e-4) { kill(c); labs[j] = textMesh(ps[j].label, { size: z, maxWidth: B.w * Math.max(QW, 0.31), weight: 700, plate: PLATE.chip, loose: true }); } }); }
      const lh = Math.max(...labs.map(c => c.height)), q = Math.min(B.h - lh - g2, B.w * QW), top = B.y - Math.max(0, (B.h - (q + g2 + lh)) / 2), xs = ps.map((p, j) => B.x + j * (B.w - q) / (ps.length - 1));   // 3つのとき（登壇のあと）は、左はし・真ん中・右はしに等間隔
      if (ps.every(p => (p.ar || 1) === 1)) {
      photoBox = { x: 0, y: 0, rects: xs.map(x => ({ x, y: -top, w: q, h: q, crop: [0, 0, 1, 1] })) };
      labs.forEach((c, j) => placeText(c, Math.max(B.x, Math.min(B.x + B.w - c.width, xs[j] + q / 2 - c.width / 2)), top - q - g2, 6 + j, 0.4 + j * 0.1));
      } else {   // 12/19：名前つきの写真（初版と本番など）は、縦横比のまま左右に並べ、名前をその下に（正方形に切らない）
        const n = ps.length, R2 = Math.max(B.x + B.w, v.halfW - (F.m || gap)), BW = R2 - B.x, ws = ps.map(p => Math.min((BW - gap * (n - 1)) / n, (B.h - lh - g2) * (p.ar || 1))), hs = ws.map((w, j) => w / (ps[j].ar || 1)), hm = Math.max(...hs);
        const tot = ws.reduce((a, b) => a + b, 0), sp = n > 1 ? Math.min(gap * 1.5, (BW - tot) / (n - 1)) : 0; let x = R2 - tot - sp * (n - 1);   /* 右上のQRより下なら、写真は画面の右はしまで使う */
        const top2 = B.y - Math.max(0, (B.h - (hm + g2 + lh)) / 2);
        photoBox = { x: 0, y: 0, rects: ws.map((w, j) => { const r = { x, y: -top2, w, h: hs[j], crop: [0, 0, 1, 1] }; x += w + sp; return r; }) };
        labs.forEach((c, j) => { const r = photoBox.rects[j]; placeText(c, r.x + r.w / 2 - c.width / 2, top2 - hs[j] - g2, 6 + j, 0.4 + j * 0.1); });
      }
    }
    if (s.photoK && photoBox && !photoBox.rects) photoBox = { ...photoBox, w: photoBox.w * s.photoK[0], h: photoBox.h * s.photoK[1] };   // もんそ：写真の場所を左上に寄せて小さくする（右と下を、空間の物のために空ける）
    if (s.photoBelow === "right" && !v.portrait && ps.length && photoBox && !photoBox.rects && photoBox.x === M.x0) {
      const B = photoBox, rs = layoutPhotos(ps, { x: 0, y: 0, w: B.w, h: B.h }, gap * 0.8), dx = B.w - Math.max(...rs.map(r => r.x + r.w)), dy = Math.min(...rs.map(r => r.y));
      photoBox = { x: 0, y: 0, rects: rs.map(r => ({ ...r, x: B.x + r.x + dx, y: r.y - dy - B.y })) };
    }
    // 12/14 本人「11ページ目は動画が小さすぎる。12ページ目ももっと動画でかくするはずだったじゃん」：vidBig のページは、
    // 最後の写真（動画）を右下いっぱいに、文字に重ならない最大の高さで置き、残りの写真をその左に下揃えで置く（縦横比そのまま、登壇者の場所はあける）
    if (s.vidBig && !v.portrait && ps.length && photoBox) {
      const g2 = gap * 0.8, hitT = (x0, x1, y0, y1) => tRects.some(t => x0 < t.x1 + g2 && x1 > t.x0 - g2 && y0 < t.y1 + g2 && y1 > t.y0 - g2);
      const hitK = (x0, y0) => KO && x0 < KO.x1 + g2 * 0.5 && y0 < KO.y1;
      const fit = (ar, xR, yB) => { let lo = 0, hi = M.y1 - yB; for (let q = 0; q < 30; q++) { const h = (lo + hi) / 2, w = h * ar, x0 = xR - w; if (x0 >= M.x0 && !hitT(x0, xR, yB, yB + h) && !hitK(x0, yB)) lo = h; else hi = h; } return lo; };
      const rects = new Array(ps.length); let xR = M.x1, ok = true;
      for (let j = ps.length - 1; j >= 0; j--) { const h = fit(ps[j].ar, xR, M.y0); if (h < 0.3) { ok = false; break; } const w = h * ps[j].ar; rects[j] = { x: xR - w, y: -(M.y0 + h), w, h, crop: [0, 0, 1, 1] }; xR -= w + g2; }
      if (ok) photoBox = { x: 0, y: 0, rects };
    }
    if (ps.length && photoBox) putPhotos(ps, photoBox);
    if (psUnder.length) {
      // 文字の下・登壇者の場所の右・主役の写真の左。縦横比そのまま、大きくしすぎない
      const top = textBottom - gap, x0 = KO && top - 0.3 < KO.y1 ? Math.max(M.x0, KO.x1 + gap) : M.x0;
      const rs = photoBox && photoBox.rects ? photoBox.rects : [];
      const x1 = rs.length ? Math.min(...rs.map(r => r.x)) - gap : M.x1, h0 = Math.min(top - M.y0, 0.95), p = psUnder[0];
      const w = Math.min(x1 - x0, h0 * p.ar), h = w / p.ar;
      if (w > 0.2) putPhotos(psUnder, { x: x0, y: top, w, h, rects: [{ x: 0, y: 0, w, h, crop: [0, 0, 1, 1] }] }, 0.6);
    }
    if (psLow.length) {
      const qrR = (F.stand ? F.stand.x1 + 0.04 : -v.halfW + F.m) + (v.qrW || 0) + gap * 0.6;
      putPhotos(psLow, { x: qrR, y: M.y0 - gap * 0.2, w: M.x1 - qrR, h: M.y0 - gap * 0.2 - F.main.y0 }, 0.5);
    }
    if (dbg) { dbg.k = best && best.k; globalThis.__layDbg.push(dbg); }
    return { s, items, kind, hasLoop, loopAt };
  }

  // ---- 切り替えのときに手前を横切る色の帯（投影だけ）
  buildWipes() {
    this.wipes = [[0.32, COLORS.teal, 3.6], [0.6, COLORS.warm, 3.3], [0.18, COLORS.coral, 3.9]].map(([w, c, z], i) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 7), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.92, depthWrite: false, toneMapped: false }));
      m.rotation.z = 0.32; m.position.set(0, 1.8, z); m.visible = false; m.userData.i = i;
      this.root.add(m); return m;
    });
    this.wipeT0 = -1e9;
  }
  setWipeColors(pal) {
    if (!this.wipes || !pal) return;
    [pal.a, pal.b, pal.c].forEach((c, i) => c && this.wipes[i].material.color.set(c));
  }

  // ---- スクショを大きく吊るすページ（見出しと札は出さず、写真そのものに語らせる）
  buildShots(s, i, items, add, photos) {
    const n = Math.max(photos.length, s.photoSlots || 0), H = 1.0, gap = 0.16;
    const slots = [];
    for (let j = 0; j < n; j++) {
      const g = new THREE.Group(), p = photos[j];
      const mat = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: p ? 1 : 0.07, toneMapped: false, depthWrite: false, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
      mesh.userData.read = true;
      const frame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(1, 1)), new THREE.LineBasicMaterial({ color: COLORS.teal, transparent: true, opacity: p ? 0.35 : 0.6 }));
      g.add(mesh, frame);
      const slot = { g, w: H * 0.95 };
      const fitSize = a => { slot.w = H * a; mesh.scale.set(slot.w, H, 1); frame.scale.set(slot.w, H, 1); place(); };
      fitSize(0.95);
      if (p) photoTex(p.src, tex => { mat.map = tex; mat.needsUpdate = true; fitSize(tex.image.width / tex.image.height); });
      slots.push(slot);
      add(g, { delay: 0.15 + j * 0.14, spin: 0.7, pushable: true });
    }
    // 帯の中に、少し内向きに並べる（幅が足りなければ縮める）
    function place() {
      const total = slots.reduce((a, sl) => a + sl.w, 0) + gap * (slots.length - 1);
      const sc = Math.min(1, (BAND.half * 2 + 0.3) / total);
      let x = -total * sc / 2;
      slots.forEach((sl, j) => {
        sl.g.scale.setScalar(sc);
        sl.g.position.set(x + sl.w * sc / 2, BAND.bottom + 0.02 + H * sc / 2, BAND.z - Math.abs(j - (slots.length - 1) / 2) * 0.12);
        sl.g.rotation.y = (j - (slots.length - 1) / 2) * 0.12;
        const it = items.find(x => x.obj === sl.g); if (it) { it.home.copy(sl.g.position); it.homeRotY = sl.g.rotation.y; it.homeScale = sc; }
        x += (sl.w + gap) * sc;
      });
    }
    place();
    return { s, items, kind: "shots", hasLoop: false };
  }

  // ---- 表紙：はじめは普通のスライド。次へ進むと粒になってほどけ、空間が現れる
  buildCover() {
    const canvas = document.createElement("canvas");
    const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace;
    // 12/1 本人「粒子は Mac で処理落ちするのでダメ。板がパッと消えて、その奥に3D空間が出るおしゃれさ」：
    // 粒はやめて、表紙の板そのものを横の帯に分け、上から順に帯が細い光の線へ閉じて消える（板1枚・画素の計算だけなので軽い）
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
      uniforms: { uMap: { value: tex }, uT: { value: 0 }, uLine: { value: new THREE.Color("#7fe3c4") } },
      vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `
        uniform sampler2D uMap; uniform float uT; uniform vec3 uLine; varying vec2 vUv;
        void main() {
          const float N = 9.0;
          float yy = (1.0 - vUv.y) * N, row = floor(yy), f = fract(yy);
          float d = clamp((uT - row / N * 0.35) / 0.55, 0.0, 1.0), e = d * d * (3.0 - 2.0 * d);
          float hw = 0.5 * (1.0 - e);
          float sx = (mod(row, 2.0) * 2.0 - 1.0) * 0.06 * e;
          vec2 uv = vec2(vUv.x - sx, vUv.y);
          vec4 c = texture2D(uMap, uv);
          float inside = (hw > 0.001 ? step(abs(f - 0.5), hw) : 0.0) * step(0.0, uv.x) * step(uv.x, 1.0);
          // 12/11 本人「最後の線になった部分が残ってる」：線は両はしから真ん中へ縮みながら薄くなり、板が閉じきる前に消えきる（どの帯も時間の 3/4 までに消える）
          float lx = 0.5 * (1.0 - smoothstep(0.5, 0.9, e)), lineX = 1.0 - smoothstep(lx - 0.03, lx, abs(vUv.x - 0.5));
          float line = (1.0 - smoothstep(0.0, 0.06, abs(abs(f - 0.5) - hw))) * smoothstep(0.0, 0.08, e) * (1.0 - smoothstep(0.55, 0.88, e)) * lineX;
          vec3 col = mix(c.rgb, uLine, line * 0.9);
          float a = max(inside * c.a, line * 0.9);
          if (a < 0.003) discard;
          gl_FragColor = vec4(col, a);
        }`,
      transparent: true, depthWrite: false, depthTest: false, toneMapped: false,
    }));
    plane.renderOrder = 10;
    const group = new THREE.Group(); group.add(plane);
    const mat = new THREE.ShaderMaterial({
      uniforms: { uT: { value: 0 }, uSize: { value: 4 }, uW: { value: 1 } },
      vertexShader: `
        attribute vec3 aColor; attribute vec4 aRand; attribute float aInk;
        uniform float uT, uSize, uW;
        varying vec3 vColor; varying float vA;
        void main() {
          float d = clamp(uT * 1.65 - aRand.x * 0.35 - (position.x / uW + 0.5) * 0.3, 0.0, 1.0);
          float e = d * d;
          vec3 p = position;
          p += vec3((aRand.y - 0.5) * 2.4, (aRand.z - 0.35) * 1.8, -0.4 - aRand.w * 4.0) * e * 2.2;
          p.x += sin(d * 5.0 + aRand.w * 30.0) * 0.18 * d;
          p.y += cos(d * 4.0 + aRand.y * 30.0) * 0.18 * d;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          // 地の白は早めに青緑へ溶けて消え、文字や色の粒は長く残って光る
          float bg = 1.0 - aInk;
          gl_PointSize = uSize * (1.0 + bg * 0.5 + d * (0.8 + aInk * 1.2) - bg * smoothstep(0.05, 0.5, d) * 0.7) / -mv.z;
          vColor = mix(aColor, vec3(0.5, 0.89, 0.77), bg * smoothstep(0.0, 0.35, d) * 0.85);
          vA = mix(1.0 - smoothstep(0.55, 1.0, d), 1.0 - smoothstep(0.08, 0.55, d), bg);
        }`,
      fragmentShader: `
        varying vec3 vColor; varying float vA;
        void main() {
          float r = length(gl_PointCoord - 0.5);
          if (r > 0.5) discard;
          gl_FragColor = vec4(vColor, vA * (1.0 - smoothstep(0.32, 0.5, r)));
        }`,
      transparent: true, depthWrite: false, depthTest: false,
    });
    const points = new THREE.Points(new THREE.BufferGeometry(), mat);
    points.renderOrder = 11; points.frustumCulled = false; points.visible = false;
    group.add(points);
    this.cover = { group, plane, points, canvas, tex, state: "slide", t: 0, t0: 0, w: 0, h: 0 };
  }

  /** 表紙の大きさ（m）。投影ではカメラの前に置いて画面いっぱいに */
  layoutCover(w, h) {
    const c = this.cover;
    if (Math.abs(c.w - w) < 1e-4 && Math.abs(c.h - h) < 1e-4) return;
    // 開いた直後は画面の幅や高さがほぼ0のことがある。極端な縦横比では作らず、大きさが決まってから作る
    // （1920×数万pxの画像になって表紙が空になっていた。11/29 Mac のローカル版で表紙が出なかった件）
    if (!(w > 0 && h > 0) || w / h > 5 || w / h < 0.2) return;
    c.w = w; c.h = h;
    const W = 1920, H = Math.round(W * h / w);
    c.canvas.width = W; c.canvas.height = H;
    drawCover(c.canvas.getContext("2d"), W, H, scenes[c.k || 0]);
    // 大きさが変わったら板の画像を作り直す。前の大きさ（作る前の空の画像）のまま WebGL に固定されて、表紙が空になっていた（11/29 Mac で確認）
    c.tex.dispose();
    c.tex = new THREE.CanvasTexture(c.canvas); c.tex.colorSpace = THREE.SRGBColorSpace;
    c.plane.material.uniforms.uMap.value = c.tex;
    c.plane.scale.set(w, h, 1);
    c.cols = 1; return;   // 粒は使わない（下は使わなくなった粒の組み立て）
    // 粒：表紙の画素を拾う
    // 12/1 本人：粒が粗くてモザイクに見える → 画素を細かく拾い、粒も小さく（Aura は軽くするため少し粗め）
    const step = this.lite ? 5 : 3, img = c.canvas.getContext("2d").getImageData(0, 0, W, H).data;
    const pos = [], col = [], rnd = [], ink = [];
    const bgc = [img[0], img[1], img[2]];
    for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) {
      const o = (y * W + x) * 4;
      const dd = Math.abs(img[o] - bgc[0]) + Math.abs(img[o + 1] - bgc[1]) + Math.abs(img[o + 2] - bgc[2]);
      const k = Math.min(1, dd / 90);
      // 地の粒は3つに1つだけ（白い板はしばらく薄れながら残るので、粒は少なくてよい）
      if (k < 0.5 && Math.random() > (this.lite ? 0.33 : 0.16)) continue;
      ink.push(k);
      pos.push((x / W - 0.5) * w, (0.5 - y / H) * h, 0);
      col.push(img[o] / 255, img[o + 1] / 255, img[o + 2] / 255);
      rnd.push(Math.random(), Math.random(), Math.random(), Math.random());
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("aColor", new THREE.Float32BufferAttribute(col, 3));
    g.setAttribute("aRand", new THREE.Float32BufferAttribute(rnd, 4));
    g.setAttribute("aInk", new THREE.Float32BufferAttribute(ink, 1));
    c.points.geometry.dispose(); c.points.geometry = g;
    c.points.material.uniforms.uW.value = w;
    c.cols = W / step;
  }
  /** 画面1pxが何mか（粒の大きさを合わせる）。viewportH: 画素、fov: 度 */
  setViewport(viewportH, fov) {
    const c = this.cover; if (!c.cols) return;
    const pxPerM = viewportH / (2 * Math.tan(THREE.MathUtils.degToRad(fov) / 2));
    c.points.material.uniforms.uSize.value = (c.w / c.cols) * pxPerM * (this.lite ? 1.5 : 1.25);
  }
  /** 表紙の板に k ページ目を描き直す（板のページどうしの切り替え） */
  redrawCover(k) {
    const c = this.cover; c.k = k; const sc = scenes[k];
    if (sc && sc.kind === "slide2d" && sc.photos && sc.photos[0] && !sc.slideImg) { sc.slideImgs = sc.photos.map(p => { const im = new Image(); im.onload = () => { if (this.cover.k === k) this.redrawCover(k); }; im.src = typeof p === "string" ? p : p.src; return im; }); sc.slideImg = sc.slideImgs[0]; }   // 12/19：2Dの2枚目は写真を何枚でも（左の1枚を縦長に、残りを右に縦に積む）
    if (!c.w) return;
    const W = c.canvas.width, H = c.canvas.height; drawCover(c.canvas.getContext("2d"), W, H, scenes[k]); c.tex.needsUpdate = true;
  }
  get coverShown() { return this.cover.state !== "gone"; }

  // ---- ページ送り
  go(k, { instant = false } = {}) {
    const prev = this.k, now = performance.now();
    if (k === prev && !instant) return;
    this.k = k;
    const dir = k >= prev ? 1 : -1;
    const c = this.cover; let gust = false;
    let base = 0.22;
    // 12/19：表紙の板に描くページ（deck.coverPages 枚。2枚目からは kind slide2d の普通の2Dスライド）。板のページどうしはパッと切り替える
    const CP = deck.coverPages || 1, cv = i => i < CP;
    if (cv(k) && (c.k || 0) !== k) this.redrawCover(k);
    if (instant) {
      c.state = cv(k) ? "slide" : "gone"; c.t = cv(k) ? 0 : 1;
    } else if (cv(prev) && cv(k)) { c.state = "slide"; c.t = 0; }
    else if (cv(prev) && !cv(k)) { c.state = "reveal"; c.t0 = now; base = 1.0; this.revealSnap = true; }   // 12/1 本人：粒の裏にもう2枚目の空間があるように、背景の色も最初から2枚目に
    else if (cv(k)) { c.state = "reform"; c.t0 = now; }
    else if (this.wipes && !this.sets) this.wipeT0 = now, this.wipeDir = dir;
    if (this.sets) {
      this.sets.go(k, { instant });
      this.palette = this.sets.palette(k);
      this.setWipeColors(this.palette);
      if (!instant && k > 0 && prev > 0) base = 0.45;   // 背景が入れ替わってから文字が入る
      if (!instant && this.sets.tr && this.sets.tr.type === "GALE") { gust = true; base = 1.15; }
      if (!instant && this.sets.tr && this.sets.tr.textDelay) base = this.sets.tr.textDelay;   // 12/1 本人：魔法陣が先。文字はあとから   // 12/1 本人「文字も風に飛んでやってくる」
    }

    // 文字と写真を世界の中に置いたまま動く遷移か（表紙・風・何ページも飛ぶときは、これまでの出入り）
    const ui3 = UI3D && !instant && this.sets && this.sets.uiPose && this.sets.tr && this.sets.uiIn && this.sets.uiIn();
    if (UI3D && this.sets && !this.sets.uiRef) this.sets.uiRef = (idx, show) => {   // show：窓の中の絵を描くあいだだけ、まだ出していないページの文字と写真を見せる（true）／戻す（false）
      const cl = this.clusters[idx]; if (!cl || !cl.g) return null;
      if (show != null) for (const it of cl.items) if (it.state === "hidden") { it.obj.visible = show; if (show) { it.obj.position.copy(it.home); it.obj.rotation.y = it.homeRotY; it.obj.scale.setScalar(it.homeScale); it.alpha(1); } }
      return cl.g;
    };
    const under = !!deck.coverUnder && !instant;   // 表紙の板の裏に、2枚目の文字と写真がもう置いてある（後から出てこない）
    if (under && cv(k) && !cv(prev)) this.hideOnSlide = true;
    // 12/14 本人「UI は空間上にあってずっとそこにある」：表紙の板のほかは、どのページの文字と写真も、そのページの立ち位置にずっと置いたまま（出し入れしない）。
    // 世界の物と同じく奥行きで隠れる（壁や物の裏にあるあいだは見えない）
    const alw = !!(UI3D && this.sets && this.sets.uiAll);
    if (alw && !this._alwDT) { this._alwDT = true; this.clusters.forEach((cl, i) => { if (i === 0) return; cl.items.forEach(it => it.obj.traverse(o => { if (!o.isMesh) return; for (const m of [].concat(o.material)) { m.depthTest = true; if (o.userData.read) { m.polygonOffset = true; m.polygonOffsetFactor = -1; m.polygonOffsetUnits = -4; } m.needsUpdate = true; } })); }); }
    this.clusters.forEach((cl, i) => cl.items.forEach(it => {
      if (alw && !cv(i)) { it.state = "idle"; it.obj.visible = true; it.wob0 = null; it.wobArm = null; return; }
      if (instant) { it.state = i === k ? "idle" : "hidden"; it.obj.visible = i === k; it.t0 = now; return; }
      if (under && cv(prev) && !cv(k)) { if (i === k) { it.state = "idle"; it.obj.visible = true; it.t0 = now; it.wob0 = null; } else if (!cv(i)) { it.state = "hidden"; it.obj.visible = false; } return; }
      if (under && cv(k) && !cv(prev) && i === prev) { if (it.state !== "hidden") it.state = "idle"; return; }   // 戻るときは板が閉じてから片づける
      // 12/2 本人「関係ないスライドの UI が見える」：前の遷移の途中で次へ進んだとき、置いてきた組（leave）がカメラに付いたまま残っていた。いまの遷移の出発と行き先の2ページ以外は、ここで必ずしまう
      const tr0 = this.sets && this.sets.tr, pair = tr0 && (i === tr0.kF || i === tr0.kT);
      if (ui3) { if (i === k) { it.state = "idle"; it.obj.visible = true; it.t0 = now; it.wobArm = now; it.wob0 = null; } else if (it.state !== "hidden") { if (pair) it.state = "leave"; else { it.state = "hidden"; it.obj.visible = false; } } return; }
      if (i !== k && it.state === "leave") { it.state = "hidden"; it.obj.visible = false; return; }
      if (i === k) { it.state = "in"; it.t0 = now + (base + it.delay * (gust ? 1.6 : 1)) * 1000; it.dir = dir; it.gust = gust; }
      // 12/2 本人「一気に何ページもめくると UI がどんどん画面に貼り付いていく」：出ていく動きをするのは、ちゃんと出そろっていた直前のページだけ。それ以外（まだ入りかけ・出かけの古いページ）はここですぐしまう
      else if (it.state !== "hidden") { if (i === prev && it.state === "idle") { it.state = "out"; it.t0 = now + it.delay * 300; it.dir = dir; it.gust = gust; } else { it.state = "hidden"; it.obj.visible = false; } }
    }));

    // ループ図（08は帯の真ん中に大きく、09〜12は帯の右上に小さく）
    const s = scenes[k], cl = this.clusters[k];
    this.loop.setActive(loopIds(s)); this.loopMini = cl.kind !== "loop";
    if (cl.loopAt) this.loopTarget = { pos: cl.loopAt.pos.clone(), scale: cl.loopAt.scale };
    else if (cl.kind === "loop") this.loopTarget = { pos: new THREE.Vector3(0, 2.2, BAND.z), scale: 0.33 };
    else if (cl.hasLoop) this.loopTarget = { pos: new THREE.Vector3(BAND.half - 0.22, 2.62, BAND.z), scale: 0.17 };
    else this.loopTarget = { pos: new THREE.Vector3(0, 2.3, BAND.z - 2), scale: 0.001 };
    if (instant) { this.loop.group.position.copy(this.loopTarget.pos); this.loop.group.scale.setScalar(Math.max(0.001, this.loopTarget.scale)); }
  }

  /**
   * 投影の画面で見えている範囲（帯の奥行きでの半分の幅・上端、縦長か）。
   * 写真のあるページだけ、置き方とトリミングを作り直す
   */
  setView(v) {
    const key = [v.halfW.toFixed(2), v.top.toFixed(2), (v.bottom ?? 0).toFixed(2), (v.qrH ?? 0).toFixed(2), v.portrait, v.stand ? v.stand.x1.toFixed(2) : "-"].join("|");
    if (key === this.viewKey) return;
    this.viewKey = key; this.view = v;
    const now = performance.now();
    const all = v.bottom != null && !OLD_LAYOUT;     // 新しい型はどのページも画面の形で組み直す
    if (this.sets && this.sets.setView) this.sets.setView(all ? { ...v, frame: frameOf(v) } : null);
    scenes.forEach((s, i) => {
      if ((s.kind || "page") === "cover" || s.kind === "slide2d") return;
      if (!all && (!(s.photos && s.photos.length) || (s.kind || "page") === "shots")) return;
      const old = this.clusters[i];
      if (old.g) this.root.remove(old.g);
      for (const it of old.items) { if (it.obj.parent) it.obj.parent.remove(it.obj); it.obj.traverse(o => { if (o.isMesh) { const n = this.flips.indexOf(o); if (n >= 0) this.flips.splice(n, 1); } }); }
      const cl = this.buildCluster(s, i);
      for (const it of cl.items) it.obj.traverse(o => { if (o.isMesh && o.userData.read) this.flips.push(o); });
      for (const it of cl.items) { it.state = i === this.k ? "idle" : "hidden"; it.obj.visible = i === this.k; it.t0 = now; }
      this.clusters[i] = cl;
    });
    const cl = this.clusters[this.k];
    if (cl && cl.loopAt) { this.loopTarget = { pos: cl.loopAt.pos.clone(), scale: cl.loopAt.scale }; }
    // 縦の画面：ページごとに、文字と写真がどこまで下に来ているか（その下を背景に回す）
    if (this.sets && this.sets.setBottoms) this.sets.setBottoms(all ? this.clusters.map(c => this.contentBottom(c)) : null, all ? this.clusters.map(c => this.contentRight(c)) : null);
  }

  /** ページの文字と写真の一番下（帯の座標の y）。ループの図やスクショのページは決めない（null） */
  contentBottom(cl) {
    if (!cl || !cl.items || cl.kind === "loop" || cl.kind === "shots" || cl.hasLoop) return null;
    const b = new THREE.Box3(), t = new THREE.Box3(); let y = Infinity;
    for (const it of cl.items) {
      it.obj.updateMatrixWorld(true);
      it.obj.traverse(o => { if (o.isMesh && o.userData.read) { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); t.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld); y = Math.min(y, t.min.y - it.obj.position.y + it.home.y); } });
    }
    return isFinite(y) ? y : null;
  }

  /** ページの文字と写真の右はし（帯の座標の x）。背景の見せたい物をこれより右に置くため */
  contentRight(cl) {
    if (!cl || !cl.items) return null;
    const t = new THREE.Box3(); let x = -Infinity;
    for (const it of cl.items) {
      it.obj.updateMatrixWorld(true);
      it.obj.traverse(o => { if (o.isMesh && o.userData.read) { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); t.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld); x = Math.max(x, t.max.x - it.obj.position.x + it.home.x); } });
    }
    return isFinite(x) ? x : null;
  }

  /** 背景の世界をあとから足す（参加者のスマホ：文字と写真を先に出し、背景はあとで読む） */
  attachSets(Sets, { quality = "high" } = {}) {
    if (this.sets || this.lite || !Sets) return;
    this.sets = new Sets(this.root, { quality });
    if (DEEP && !this.lit) { addLights(this.scene); this.lit = true; }
    this.bgCol = new THREE.Color(COLORS.bg); this.tmpCol = new THREE.Color();
    this.farFloor = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), new THREE.MeshBasicMaterial({ color: COLORS.bg, fog: false, toneMapped: false }));
    this.farFloor.rotation.x = -Math.PI / 2; this.farFloor.position.y = 0.002;
    this.root.add(this.farFloor);
    const v = this.view, all = v && v.bottom != null && !OLD_LAYOUT;
    if (v) { this.sets.setView(all ? { ...v, frame: frameOf(v) } : null); this.sets.setBottoms(all ? this.clusters.map(c => this.contentBottom(c)) : null, all ? this.clusters.map(c => this.contentRight(c)) : null); }
    this.sets.go(this.k, { instant: false });
    this.palette = this.sets.palette(this.k); this.setWipeColors(this.palette);
  }

  /** 登壇者の姿（板）。null で消す */
  setPerson(mesh) {
    if (this.person) this.root.remove(this.person);
    if (this.person2) { this.root.remove(this.person2); this.person2 = null; }
    this.person = mesh;
    if (mesh) this.root.add(mesh);
  }

  /** 投影のカメラに足す揺れ（背景の世界の切り替え中だけ） */
  cameraOffset(now) { return this.sets && this.sets.cameraOffset ? this.sets.cameraOffset(now) : null; }

  /** 払う動きの手元のキラキラ（舞台の座標）。progress 0〜1。burst: ページを送った瞬間に弾ける */
  sparkle(p, progress = 0.5, burst = 0) {
    if (!this.sp) {
      const N = 160, g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
      g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
      const cv = document.createElement("canvas"); cv.width = cv.height = 64; const x = cv.getContext("2d");
      const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.25, "rgba(255,255,255,.8)"); gr.addColorStop(1, "rgba(255,255,255,0)");
      x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
      const tex = new THREE.CanvasTexture(cv);
      const pts = new THREE.Points(g, new THREE.PointsMaterial({ size: this.sparkSize || 0.13, map: tex, vertexColors: true, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }));
      pts.frustumCulled = false; pts.renderOrder = 32; this.root.add(pts);
      this.sp = { N, g, pts, list: [], acc: 0, cols: [new THREE.Color(COLORS.teal), new THREE.Color(COLORS.warm), new THREE.Color("#ffffff")] };
    }
    const S = this.sp;
    const add = (n, speed) => {
      for (let i = 0; i < n; i++) {
        if (S.list.length >= S.N) S.list.shift();
        const a = Math.random() * Math.PI * 2, b = Math.acos(Math.random() * 2 - 1), v = speed * (0.4 + Math.random() * 0.6);
        S.list.push({ p: new THREE.Vector3(p.x, p.y, p.z).add(new THREE.Vector3((Math.random() - 0.5) * 0.06, (Math.random() - 0.5) * 0.06, (Math.random() - 0.5) * 0.06)),
          v: new THREE.Vector3(Math.sin(b) * Math.cos(a) * v, Math.cos(b) * v + 0.05, Math.sin(b) * Math.sin(a) * v), life: 0, max: 0.5 + Math.random() * 0.6, c: S.cols[(Math.random() * 3) | 0] });
      }
    };
    if (burst) add(60, 0.9);
    else { S.acc += 0.8 + progress * 2.4; const n = Math.floor(S.acc); S.acc -= n; add(n, 0.25); }
  }
  tickSparkle(dt) {
    const S = this.sp; if (!S) return;
    const pos = S.g.attributes.position.array, col = S.g.attributes.color.array;
    S.list = S.list.filter(q => (q.life += dt) < q.max);
    S.list.forEach((q, i) => {
      q.v.multiplyScalar(Math.exp(-dt * 2.2)); q.v.y -= dt * 0.15; q.p.addScaledVector(q.v, dt);
      const k = 1 - q.life / q.max, tw = 0.6 + 0.4 * Math.sin(q.life * 30 + i);
      pos[i * 3] = q.p.x; pos[i * 3 + 1] = q.p.y; pos[i * 3 + 2] = q.p.z;
      col[i * 3] = q.c.r * k * tw; col[i * 3 + 1] = q.c.g * k * tw; col[i * 3 + 2] = q.c.b * k * tw;
    });
    S.g.setDrawRange(0, S.list.length);
    S.g.attributes.position.needsUpdate = true; S.g.attributes.color.needsUpdate = true;
  }
  /** 要素の外形（自分の座標で）。光の縁取りは外す。一度測ったら覚える */
  itemBox(it) {
    if (it.box) return it.box;
    const o = it.obj, b = new THREE.Box3(), keep = o.matrix.clone(), hv = it.halo ? it.halo.visible : null;
    if (it.halo) it.halo.visible = false;
    o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); o.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(o.matrixWorld).invert();
    o.traverseVisible(m => { if (m.isMesh && m.geometry) { m.geometry.computeBoundingBox && !m.geometry.boundingBox && m.geometry.computeBoundingBox(); const bb = m.geometry.boundingBox.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld)); b.union(bb); } });
    keep.decompose(o.position, o.quaternion, o.scale); o.updateMatrixWorld(true);
    if (it.halo) it.halo.visible = hv;
    it.box = b.isEmpty() ? { c: it.center.clone(), hx: Math.abs(it.center.x), hy: Math.abs(it.center.y) } : { c: b.getCenter(new THREE.Vector3()), hx: (b.max.x - b.min.x) / 2, hy: (b.max.y - b.min.y) / 2 };
    return it.box;
  }
  /** 手から出るレイ（舞台の座標）が当たる要素を探す。レイごとに一番手前の1つ。当たった点も覚えて線を描く */
  pickPointed(now) {
    const picks = new Set(), rays = this.pointers || [];
    this.rayHits = [];
    const mid = new THREE.Vector3(), hit = new THREE.Vector3();
    // 12/17：Aura が当てた要素（組の番号・要素の番号・その中のどこか）をそのまま受け取ったとき（投影）。
    // レイを自分のカメラの空間で当て直すと、Aura と Mac の置き方の小さな違いで別の文字が光るので、同じ物の同じ場所を光らせる
    if (Array.isArray(this.pointHits)) {
      for (const h of this.pointHits) {
        const cl = this.clusters[h.ci], it = cl && cl.items[h.ii];
        const ok = it && it.pushable && it.state === "idle" && it.obj.visible && this.itemBox(it);
        if (ok) {
          const sc = it.homeScale;
          mid.copy(it.box.c).multiplyScalar(sc).add(it.home);
          const at = new THREE.Vector3(mid.x + h.u * (it.box.hx * sc + 0.03), mid.y + h.v * (it.box.hy * sc + 0.03), mid.z);
          picks.add(it); if (!this.lastPicks || !this.lastPicks.has(it)) it.hopT0 = now;
          this.rayHits.push({ at, hit: true, ci: h.ci, ii: h.ii });
        } else if (h.p) this.rayHits.push({ at: h.p, hit: true });   // 要素がまだ見つからない（形を測る前など）：Aura の点にそのまま
      }
      this.lastPicks = picks;
      return picks;
    }
    for (const p of rays) {
      let best = null, bestT = Infinity, bestCi = -1, bestIi = -1;
      for (let ci = 0; ci < this.clusters.length; ci++) for (let ii = 0; ii < this.clusters[ci].items.length; ii++) {
        const it = this.clusters[ci].items[ii];
        if (!it.pushable || it.state !== "idle" || !it.obj.visible) continue;
        this.itemBox(it);
        const sc = it.homeScale;
        mid.copy(it.box.c).multiplyScalar(sc).add(it.home);
        const hx = it.box.hx * sc + 0.03, hy = it.box.hy * sc + 0.03;
        if (Math.abs(p.d.z) < 1e-3) continue;
        const tz = (mid.z - p.o.z) / p.d.z;
        if (tz < 0.15 || tz > 12) continue;
        hit.copy(p.o).addScaledVector(p.d, tz);
        if (Math.abs(hit.x - mid.x) <= hx && Math.abs(hit.y - mid.y) <= hy && tz < bestT) { bestT = tz; best = it; bestCi = ci; bestIi = ii; }
      }
      if (best) { picks.add(best); if (!this.lastPicks || !this.lastPicks.has(best)) best.hopT0 = now; }
      const e = { o: p.o, d: p.d, len: best ? bestT : 2.2, hit: Boolean(best) };
      if (best) {   // 当たった要素と、その中の場所（-1..1）。Mac へ送る（pointHits）
        const sc = best.homeScale; mid.copy(best.box.c).multiplyScalar(sc).add(best.home);
        hit.copy(p.o).addScaledVector(p.d, bestT);
        e.ci = bestCi; e.ii = bestIi; e.u = (hit.x - mid.x) / (best.box.hx * sc + 0.03); e.v = (hit.y - mid.y) / (best.box.hy * sc + 0.03); e.p = hit.clone();
      }
      this.rayHits.push(e);
    }
    this.lastPicks = picks;
    return picks;
  }
  /** レイの線（Aura でも、投影でも同じように見える）。当たっていれば当たった点に丸 */
  drawRays() {
    const hits = this.rayHits || [];
    if (!this.rays) {
      this.rays = [];
      this.rayGeo = new THREE.CylinderGeometry(1, 1, 1, 8, 1, true).translate(0, 0.5, 0).rotateX(Math.PI / 2);
      this.dotGeo = new THREE.CircleGeometry(1, 24);
    }
    while (this.rays.length < hits.length) {
      const line = new THREE.Mesh(this.rayGeo, new THREE.MeshBasicMaterial({ color: COLORS.teal, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, toneMapped: false, fog: false }));
      const dot = new THREE.Mesh(this.dotGeo, new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.95, depthTest: false, depthWrite: false, toneMapped: false, fog: false }));
      line.renderOrder = 30; dot.renderOrder = 31;
      this.root.add(line, dot); this.rays.push({ line, dot });
    }
    const end = new THREE.Vector3();
    this.rays.forEach((r, i) => {
      const h = hits[i];
      r.line.visible = r.dot.visible = Boolean(h);
      if (!h) return;
      if (!this.rayLine || h.at) r.line.visible = false;
      if (h.at) { r.dot.visible = true; r.dot.position.copy(h.at); r.dot.position.z += 0.02; r.dot.scale.setScalar(this.rayLine ? 0.03 : 0.045); r.dot.rotation.set(0, 0, 0); return; }
      const w = 0.006;
      r.line.position.copy(h.o); r.line.scale.set(w, w, h.len);
      r.line.lookAt(end.copy(h.o).add(h.d).applyMatrix4(this.root.matrixWorld));
      r.line.material.opacity = h.hit ? 0.85 : 0.45;
      r.dot.visible = h.hit;
      if (h.hit) { r.dot.position.copy(h.o).addScaledVector(h.d, h.len - 0.02); r.dot.scale.setScalar(this.rayLine ? 0.03 : 0.045); r.dot.rotation.set(0, 0, 0); }
    });
  }

  tick(now) {
    const dt = Math.min(0.1, (now - (this.last || now)) / 1000); this.last = now;
    const t = now / 1000;
    const kf = 1 - Math.exp(-dt * 10);

    // 表紙
    const c = this.cover;
    if (c.state === "reveal") { c.t = clamp01((now - c.t0) / 1100); if (c.t >= 1) c.state = "gone"; }
    else if (c.state === "reform") { c.t = 1 - clamp01((now - c.t0) / 900); if (c.t <= 0) { c.state = "slide"; if (this.hideOnSlide) { this.hideOnSlide = false; const CP = deck.coverPages || 1; this.clusters.forEach((cl, i) => { if (i >= CP) cl.items.forEach(it => { it.state = "hidden"; it.obj.visible = false; }); }); } } }
    // 板が帯に分かれて、上から順に光の線へ閉じて消える（戻るときは逆に開く）
    c.plane.visible = c.state !== "gone";
    c.plane.material.uniforms.uT.value = c.state === "slide" ? 0 : c.t;
    c.points.visible = false;
    c.group.visible = c.state !== "gone";

    if (this.sets) {
      this.sets.tick(now);
      // セットの壁と床の外側も同じ色に（どんな縦横比でも端が黒く抜けない）
      const col = this.sets.colors(), f = this.revealSnap ? 1 : 1 - Math.exp(-dt * 6); this.revealSnap = false;
      this.bgCol.lerp(this.tmpCol.set(col ? col.wall : COLORS.bg), f);
      this.farFloor.material.color.lerp(this.tmpCol.set(col ? col.floor : COLORS.bg), f);
      // 縦の画面では背景の世界を下の空きへ下げるので、外側の床も一緒に下げる（床の下に物が隠れないように）
      const cg = this.sets.cur && this.sets.cur.group;
      this.farFloor.position.y = this.view && this.view.portrait && cg ? Math.min(0, cg.position.y) + 0.002 : 0.002;
      if (this.fill) this.scene.background = this.bgCol;
      this.farFloor.visible = this.fill && !(this.sets.cur && this.sets.cur.bareFloor);
      if (this.scene.fog) this.scene.fog.color.copy(this.bgCol);
    }

    // 要素の動き
    const tmp = new THREE.Vector3(), wp = new THREE.Vector3(), local = new THREE.Vector3(), toC = new THREE.Vector3();
    // 指さし：手から出るレイが最初に当たった要素を1つだけ選ぶ（その1つだけがピョンと動いて光る）
    const picks = this.pickPointed(now);
    this.clusters.forEach((cl, i) => { cl.ga = UI3D && this.sets && this.sets.uiAlpha ? this.sets.uiAlpha(i) : 1; });   // 置いてきた文字は移動の後半で静かに消える。窓へ寄っていくときは、手前の文字を先に消す（カメラが文字の板を突き抜けて大きく見えるのを防ぐ）
    for (const cl of this.clusters) for (const it of cl.items) {
      if (it.state === "hidden") continue;
      const o = it.obj;
      const u = (now - it.t0) / 1000;
      let off = 0, lift = 0, rot = 0, a = 1, sc = 1, z = 0;
      if (it.state === "in") {
        if (u < 0) { o.visible = false; continue; }
        o.visible = true;
        const e = outBack(clamp01(u / 0.95));
        off = it.dir * 3.2 * (1 - e); lift = it.enterLift * (1 - e); rot = it.dir * it.spin * (1 - e); z = -0.8 * (1 - e);
        if (it.gust) { const g = outBack(clamp01(u / 0.95), 0.9); off = -it.dir * 9 * (1 - g); lift = 0.5 * Math.sin(Math.PI * clamp01(u / 0.95)) * (1 - g); rot = it.dir * 0.5 * (1 - g); }   // 風に乗って左から飛んでくる
        a = clamp01(u / 0.3); sc = 0.7 + 0.3 * Math.min(1, e);
        if (u >= 0.95) it.state = "idle";
      } else if (it.state === "out") {
        const e = inCubic(clamp01(u / 0.55));
        off = -it.dir * 3.6 * e; lift = 0.3 * e; rot = -it.dir * it.spin * e; z = -0.5 * e; a = 1 - e;
        if (it.gust) { off = it.dir * 9 * e; lift = 0.9 * e; rot = -it.dir * 1.2 * e; }   // 強い風で右へ吹き飛ぶ
        if (u >= 0.55) { it.state = "hidden"; o.visible = false; continue; }
      } else {
        if (it.state === "leave" && !(this.sets && this.sets.tr)) { it.state = "hidden"; o.visible = false; continue; }
        // 12/2 本人「ふわふわが1枚だけ動いていない」：揺れのずれを乱数でなく並び順で決める（隣どうしが必ず違う動きになる。毎回同じ）
        const ph = it.ph ?? (it.ph = cl.items.indexOf(it) * 2.4);
        // 12/13 本人「文字のふわふわが早すぎる。今の10分の1ぐらい、よく見ると動いてるかぐらい」：速さを10分の1に（幅はそのまま。つなぎ目のない往復）
        lift = Math.sin(t * 0.07 + ph) * 0.011; off = Math.sin(t * 0.045 + ph * 1.7) * 0.004;
      }

      // 指したもの1つだけ：光って、ピョンと跳ねて、少し手前へ
      let target = 0;
      tmp.set(0, 0, 0);
      if (picks.has(it)) {
        target = 1;
        const hu = (now - (it.hopT0 || 0)) / 320;
        tmp.y = hu < 1 ? Math.sin(Math.PI * hu) * 0.07 : 0;
        tmp.z = 0.08;
      }
      it.push.lerp(tmp, kf);
      it.glow += (target - it.glow) * kf;

      o.position.set(it.home.x + off + it.push.x, it.home.y + lift + it.push.y, it.home.z + z + it.push.z);
      // 12/2 本人「UI は質量のある3Dの物。着いたときや画面に入ってきたときに、1つずつ少し違う揺れ方で生き生きと」：ばねの揺れ（すぐ収まる。文字は0.5秒で読める）
      let wz = 0, wy = 0, ws = 1;
      if (it.wob0 != null) {
        const tau = (now - it.wob0) / 1000;
        if (tau > 1.6) it.wob0 = null;
        else if (tau > 0) { const mm = it.wobM || (it.wobM = 0.55 + 0.75 * ((it.phase * 7.13) % 1)), kk = (it.wobK || 1) * mm * Math.exp(-(3.2 + 1.6 * mm) * tau), f = 9 + 5 * mm; wz = 0.045 * kk * Math.sin(f * tau + it.phase); wy = 0.035 * kk * Math.sin(f * 0.8 * tau); ws = 1 + 0.07 * kk * Math.cos(f * tau) ; rot += 0.09 * kk * Math.sin(f * 0.7 * tau + it.phase * 2); }
      }
      o.position.y += wy; o.rotation.z = wz;
      o.rotation.y = it.homeRotY + rot + (o.userData.spin ? t * o.userData.spin : 0);
      o.scale.setScalar(it.homeScale * sc * ws * (1 + it.glow * 0.07));
      it.alpha(a * (cl.ga ?? 1));
      if (it.halo) it.halo.material.opacity = it.glow * 0.5 * a;
    }

    // 世界の中に置いたままの文字と写真：そのページの立ち位置での置き方を、いまの世界の動きに合わせる
    this.clusters.forEach((cl, i) => {
      if (!cl.g) return; const m = UI3D && this.sets && this.sets.uiPose ? this.sets.uiPose(i) : null;
      cl.g.visible = m !== false && (cl.ga ?? 1) > 0.002; if (m) cl.g.matrix.copy(m); else cl.g.matrix.identity(); cl.g.matrixWorldNeedsUpdate = true;
      // 画面に入ってきた瞬間に、1つずつポンと揺れる（世界の中の場所は動かさない）。動き出しからもう画面にいる物は、着いたときに揺れる
      // 12/2 本人「UI も移動してたから揺れても自然だけど、UI 動かないなら揺れると不自然」：世界に置いたままの物は揺らさない。画面の外から自分で動いて入ってきた組だけ、落ち着くところで小さく揺れる
      { const T = this.sets && this.sets.tr; if (m && i === this.k && T && T.uiFlew && T.uiLanded && !T.uiWob && !(DECK_NO_WOB())) { T.uiWob = true; cl.items.forEach((it, j) => { it.wob0 = now + 30 * (j % 5); it.wobK = 0.5; }); } }
      if (m && i === this.k && this.sets.inView) for (const it of cl.items) if (it.wobArm != null) {
        if (it.wob0 == null && now - it.wobArm > 250 && !it.wobSeen) { tmp.copy(it.home).applyMatrix4(m); if (this.sets.inView(tmp)) { const sc2 = Math.hypot(m.elements[0], m.elements[1], m.elements[2]) * 6 / Math.max(0.3, 6 - tmp.z); it.wobSeen = true;   /* 画面に入ってきたときの揺れもやめた（着いたあとまで揺れが残るため） */ } }
        else if (now - it.wobArm <= 250) { tmp.copy(it.home).applyMatrix4(m); if (this.sets.inView(tmp)) it.wobSeen = "start"; }
      }
    });
    { const trOn = !!(this.sets && this.sets.tr); if (this._trOn && !trOn) { const cl = this.clusters[this.k]; if (cl) cl.items.forEach((it, j) => { if (it.wobArm != null) { /* 12/2 本人「遷移が終わったあとに UI がわざとらしく揺れるのは不自然」：着いたときの揺れはやめた。そのまま止まる（動いて入ってきた組の揺れは上で始めていて、ここでは切らない） */ it.wobArm = null; it.wobSeen = false; } }); } this._trOn = trOn; }
    this.clusters.forEach(() => {
    });
    this.drawRays();
    this.tickSparkle(Math.min(0.1, dt));

    // 帯
    if (this.wipes) {
      const u = (now - this.wipeT0) / 1000;
      this.wipes.forEach(m => {
        const v = (u - m.userData.i * 0.07) / 0.85;
        m.visible = v > 0 && v < 1;
        if (m.visible) m.position.x = this.wipeDir * (5.5 - inOut(v) * 12);
      });
    }

    if (this.floats) for (const f of this.floats) { f.fl.position.y = 0.012 * Math.sin(6.2832 * t / 50 + f.j * 2.1); f.fl.position.x = 0.006 * Math.sin(6.2832 * t / 75 + f.j * 1.3); f.fl.rotation.z = 0.012 * Math.sin(6.2832 * t / 60 + f.j);   /* 12/13 本人：写真のふわふわも文字と同じく10分の1の速さ */ }
    // 登壇者の切り抜き：背景の世界が動くあいだは、世界の中に立っている（もとの場所に残り、行き先にも先に立っている）
    if (this.person) {
      const P = this.person, pp = this.sets && this.sets.personPose ? this.sets.personPose() : null;
      // 指先のキラキラも姿と同じ場所に（ページが変わるあいだ、姿だけ世界に残ってキラキラが置いていかれないように）
      if (this.sp) { const q = this.sp.pts; q.matrixAutoUpdate = false; if (pp) q.matrix.copy(pp[0]); else q.matrix.identity(); q.matrixWorldNeedsUpdate = true; }
      if (!pp) { P.matrixAutoUpdate = true; if (this.person2) this.person2.visible = false; }
      else {
        if (!this.person2) { this.person2 = new THREE.Mesh(P.geometry, P.material); this.person2.renderOrder = P.renderOrder; this.person2.matrixAutoUpdate = false; this.person2.frustumCulled = false; this.root.add(this.person2); }
        const base = (this._pb || (this._pb = new THREE.Matrix4())).compose(P.position, P.quaternion, P.scale), P2 = this.person2;
        if (this.sets && !this.sets.personRef) this.sets.personRef = () => this.person ? { P: this.person, P2: this.person2, base: this._pb } : null;
        P.matrixAutoUpdate = false; P.matrix.multiplyMatrices(pp[0], base); P.matrixWorldNeedsUpdate = true; P.frustumCulled = false;
        P2.visible = P.visible && pp.length > 1; if (pp[1]) { P2.matrix.multiplyMatrices(pp[1], base); P2.matrixWorldNeedsUpdate = true; }
      }
    }

    // ループ図
    const LG = this.loop.group, own = this.sets && this.sets.loopCtl, LC = own ? this.sets.loopCtl(this.loopTarget) : null;
    if (LC) {   // 背景の世界が、つなぎのあいだだけ輪を持っていく（輪になる・モニターの中に残る）
      LG.position.copy(LC.pos); LG.scale.setScalar(Math.max(0.001, LC.scale)); this.loop.alpha = LC.alpha; this.loop.fade = 1; this.loop.mini = false;
    } else {
      this.loop.alpha = 1;
      // 置き場所が離れているときは、飛んでいかずに、その場で消えてから新しい場所に出る
      const far = own && LG.position.distanceTo(this.loopTarget.pos) > 0.25;
      if (far && LG.scale.x > 0.004) LG.scale.setScalar(Math.max(0.001, LG.scale.x * Math.exp(-dt * 14)));
      else {
        if (far) LG.position.copy(this.loopTarget.pos);
        this.loop.mini = !!this.loopMini;
        LG.position.lerp(this.loopTarget.pos, 1 - Math.exp(-dt * 5));
        const s2 = LG.scale.x + (this.loopTarget.scale - LG.scale.x) * (1 - Math.exp(-dt * 5));
        LG.scale.setScalar(Math.max(0.001, s2));
      }
      this.loop.fade = Math.min(1, LG.scale.x / 0.1);
    }
    this.loop.spin.rotation.z = -t * 0.08;
    this.loop.tick(now);

    this.dust.rotation.y = t * 0.006;
  }
}

// 光の縁（手が近づいたら光る）
function halo(w, h, parent) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.08, h + 0.08), new THREE.MeshBasicMaterial({ color: COLORS.warm, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  m.position.set(w / 2, -h / 2, -0.01);
  m.material.userData.base = 0;
  parent.add(m);
  return m;
}

// 普通のスライドに見える表紙。中身は台本の01（見出し・名前）と大会名だけ
function drawCover(ctx, W, H, s) {
  const font = '"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP",Meiryo,sans-serif';
  ctx.fillStyle = "#f6f5f1"; ctx.fillRect(0, 0, W, H);
  const u = Math.min(W / 1920, H / 1080);
  const x = W * 0.08;
  if (s && s.kind === "slide2d") return drawSlide2d(ctx, W, H, s, u, x, font);
  ctx.fillStyle = "#1f6f62"; ctx.fillRect(x, H * 0.2, 90 * u, 10 * u);
  ctx.fillStyle = "#6b6b66"; ctx.font = `700 ${40 * u}px ${font}`; ctx.textBaseline = "top";
  ctx.fillText(deck.event, x, H * 0.2 + 34 * u);
  if (s.coverLines) {   // 見出しをまるごと大きく出す表紙（coverLines は折る場所だけ。言葉は title のまま）
    let fz = 132 * u; ctx.fillStyle = "#14181c"; ctx.font = `900 ${fz}px ${font}`;
    const mw = Math.max(...s.coverLines.map(t => ctx.measureText(t).width)), rm = W - x * 2; if (mw > rm) { fz *= rm / mw; ctx.font = `900 ${fz}px ${font}`; }
    s.coverLines.forEach((t, j) => ctx.fillText(t, x - 4 * u, H * 0.2 + 112 * u + j * fz * 1.22));
  } else {
  const [a, ...rest] = s.title.split(/\s+/);
  ctx.fillStyle = "#14181c"; ctx.font = `900 ${150 * u}px ${font}`;
  ctx.fillText(a, x - 6 * u, H * 0.2 + 110 * u);
  ctx.font = `700 ${58 * u}px ${font}`; ctx.fillStyle = "#2c3338";
  ctx.fillText(rest.join(" "), x, H * 0.2 + 300 * u);
  }
  ctx.fillStyle = "#14181c";
  const names = s.screen.join("　／　");
  let fs = 46 * u; ctx.font = `700 ${fs}px ${font}`;
  const room = W - x * 2, nw = ctx.measureText(names).width;
  if (nw > room) { fs *= room / nw; ctx.font = `700 ${fs}px ${font}`; }
  // 名前は左下の「手元でスライドを見る」QR（dock.js）の上に（11/29 QRを左下へ移したので、重ならないよう少し上げた）
  const ny = H * 0.64;
  ctx.fillText(names, x, ny);
  if (deck.coverAffil) {   // 表紙に本名と所属（所属は名前の下に小さく1行）
    let fa = 30 * u; ctx.fillStyle = "#4a5056"; ctx.font = `700 ${fa}px ${font}`;
    const aw = ctx.measureText(deck.coverAffil).width; if (aw > room) { fa *= room / aw; ctx.font = `700 ${fa}px ${font}`; }
    ctx.fillText(deck.coverAffil, x, ny + fs * 1.5);
  }
  ctx.fillStyle = "#d9d6cc"; ctx.fillRect(x, ny - 30 * u, W - x * 2, 2 * u);
}

// 12/19 本人「2枚目までは普通の2Dプレゼン感を出す必要があり、それが後との対比になる」：表紙と同じ白い板に、普通のスライドとして文字を左寄せで描く。
// 大きさは台本の【大】【中】【小】（deck.textLevels と同じ比）。写真（s.photos[0]）があれば右に大きく、縦横比はそのまま（切り抜きで合わせる）
function drawSlide2d(ctx, W, H, s, u, x, font) {
  const LV = deck.textLevels || { 大: 1, 中: 0.6, 小: 0.4 }, big = 120 * u;
  const LJ = { big: "大", mid: "中", small: "小" };   // common.js が印を外して s.lv（big / mid / small）に入れてある
  const lines = (s.screen || []).map((t, j) => { const m = /^【(大|中|小)】/.exec(t); return { lv: m ? m[1] : LJ[s.lv && s.lv[j]] || "中", t: t.replace(/^【(大|中|小)】/, "") }; });
  const ph = s.slideImg && s.slideImg.complete && s.slideImg.naturalWidth ? s.slideImg : null;
  const right = ph ? W * 0.55 : W - x;   // 写真があるときは文字を左半分に
  // 12/19：左下は登壇者とQRの場所なので、文字は画面の上 68% までに収める（はみ出すなら全体を少しずつ縮める）
  const lay = (sc, draw) => {
    const top = H * 0.11; if (draw) { ctx.fillStyle = "#1f6f62"; ctx.fillRect(x, top, 90 * u, 10 * u); }
    let y = top + 46 * u; ctx.textBaseline = "top";
    for (const L of lines) {
      const fz = big * sc * (LV[L.lv] || 0.6), w8 = L.lv === "大" ? 900 : 700;
      ctx.font = `${w8} ${fz}px ${font}`; ctx.fillStyle = L.lv === "大" ? "#14181c" : "#2c3338";
      const parts = ctx.measureText(L.t).width > right - x && L.t.includes("：") ? [L.t.slice(0, L.t.indexOf("：") + 1), "　" + L.t.slice(L.t.indexOf("：") + 1)] : [L.t];
      for (const p of parts) { let f = fz; while (ctx.measureText(p).width > right - x && f > 20) { f -= 2; ctx.font = `${w8} ${f}px ${font}`; } if (draw) ctx.fillText(p, x - (L.lv === "大" ? 4 * u : 0), y); y += f * 1.3; ctx.font = `${w8} ${fz}px ${font}`; }
      y += L.lv === "大" ? fz * 0.4 : fz * 0.25;
    }
    return y;
  };
  let sc = 1; while (sc > 0.6 && lay(sc, false) > H * 0.68) sc -= 0.04;
  lay(sc, true);
  // 写真は枠に合わせて切り抜く（縦横比は変えない）。fy：縦に切るときに残す高さの位置（0＝上、0.5＝真ん中）
  const put = (im, bx, by, bw, bh, fy = 0.5) => { const ar = im.naturalWidth / im.naturalHeight, br = bw / bh;
    let sw = im.naturalWidth, sh = im.naturalHeight, sx = 0, sy = 0; if (ar > br) { sw = sh * br; sx = (im.naturalWidth - sw) / 2; } else { sh = sw / br; sy = (im.naturalHeight - sh) * fy; }
    ctx.save(); ctx.shadowColor = "rgba(0,0,0,.18)"; ctx.shadowBlur = 18 * u; ctx.shadowOffsetY = 6 * u; ctx.fillStyle = "#fff"; ctx.fillRect(bx, by, bw, bh); ctx.restore();
    ctx.drawImage(im, sx, sy, sw, sh, bx, by, bw, bh); };
  const ims = (s.slideImgs || []).filter(im => im.complete && im.naturalWidth), fyOf = i => (s.photos[i] && s.photos[i].fy != null ? s.photos[i].fy : 0.5);
  if (ims.length >= 2) {   // 右半分：左に1枚目を縦長、右に残りを縦に積む
    const bx = W * 0.575, by = H * 0.1, bw = W - x * 0.6 - bx, bh = H * 0.8, g = 16 * u, n = ims.length - 1, rh = (bh - g * (n - 1)) / n, rw = Math.min(bw * 0.52, rh * 1.15), lw = bw - rw - g;
    put(ims[0], bx, by, lw, bh, fyOf(0));
    for (let i = 1; i < ims.length; i++) put(ims[i], bx + lw + g, by + (i - 1) * (rh + g), rw, rh, fyOf(i));
  } else if (ph) {   // 12/19 本人「トリミングするな」：1枚のときは切り抜かず、右の枠に全体を収める
    const bx = W * 0.575, by = H * 0.08, bw = W - x * 0.6 - bx, bh = H * 0.84, ar = ph.naturalWidth / ph.naturalHeight;
    const w = Math.min(bw, bh * ar), h = w / ar; put(ph, bx + (bw - w) / 2, by + (bh - h) / 2, w, h);
  }
}

import { installProbe } from "./lighting.js";
// 投影ビュー（スクリーン）。World を客席側のカメラから映す。
// カメラは客席の真ん中から舞台を見る。登壇者（x=0）は画面の下の真ん中、文字の帯はその頭の上、
// 右はしに QR（右上）と X 投稿のドック。背景の世界（sets.js）は登壇者のうしろに広がる。
import * as THREE from "three";
import { World, COLORS, BAND } from "./world.js";
import { standZone, personAdj, setStandAspect } from "./stand.js";
import { store, scenes } from "./common.js";
import { Dock } from "./dock.js";
import { DEEP, shadowRenderer } from "./look.js";
import { SparkRenderer } from "@sparkjsdev/spark";

const FOV = 38;
const EYE = new THREE.Vector3(0, 1.72, 6.0), LOOK = new THREE.Vector3(0, 1.85, 0);

/**
 * 投影のカメラの形（縦横比 a で決まる）。Aura も同じ形を使って、同じ置き方の空間を作る
 * fov: 縦の画角、lookY: 見る高さ、th: tan(fov/2)、dist: カメラから帯まで、halfH: 帯の奥行きでの画面の半分の高さ、cy: その真ん中の高さ
 */
export function projectorGeom(a) {
  const dist = EYE.z - BAND.z, halfW = BAND.half + 0.3;
  const needH = 2 * Math.atan(Math.tan(Math.atan(halfW / dist)) / a) * 180 / Math.PI;
  const fov = Math.min(100, Math.max(FOV, needH));
  const lookY = LOOK.y - Math.max(0, Math.min(0.35, (1 / a - 0.8) * 0.25));
  const th = Math.tan(THREE.MathUtils.degToRad(fov) / 2);
  const halfH = th * dist, cy = EYE.y + (lookY - EYE.y) * dist / EYE.z;
  return { a, fov, lookY, th, dist, halfH, cy, eye: EYE.clone() };
}
/** 投影で World.setView に渡すもの。dock は QR と X の欄の大きさ（なければ欄なし） */
/** stand: 登壇者の場所を左下にあける（投影と Aura）。dx は発表者画面で合わせた左右のずれ */
export function projectorView(a, dock = null, stand = false) {
  const g = projectorGeom(a);
  const pc = new THREE.PerspectiveCamera(g.fov, a, 0.05, 80); pc.position.copy(EYE); pc.lookAt(0, g.lookY, 0); pc.updateMatrixWorld(true);
  const pv = new THREE.Vector3(), proj = (x, y, z) => { pv.set(x, y, z).project(pc); return [pv.x, pv.y]; };
  if (dock) dock.layout(a, g.fov);
  return { proj, halfW: g.halfH * a, top: g.cy + g.halfH, bottom: g.cy - g.halfH, portrait: a < 0.95, aspect: a, tanH: g.th,
    eyeZ: EYE.z, eyeY: EYE.y, dist: g.dist, qrW: dock ? dock.qrW * g.dist : 0, qrH: dock ? dock.qrH * g.dist : 0, feedL: dock ? (dock.pageMargin + dock.qrW * 1.25) * g.dist : 0,
    stand: stand && a >= 0.95 ? standZone(stand.dx != null ? stand.dx : (personAdj(store).dx || 0), a) : null };
}

export class ScreenView {
  constructor(host, { onCover, Sets = null, quality = "high", dock = true, maxDpr = 2, stand = false } = {}) {
    this.stand = stand;
    this.host = host;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: false });
    this.renderer.setPixelRatio(Math.min(maxDpr, devicePixelRatio, Sets && quality !== "low" ? 1.5 : 9));   // 3Dの世界つきの画面は、描く点の数をおさえる（Retina の 2倍は重い）
    this.renderer.setClearColor(COLORS.bg);
    this.renderer.domElement.className = "gl";
    if (quality !== "low") shadowRenderer(this.renderer);
    host.append(this.renderer.domElement);
    this.quality = quality;
    globalThis.__ONEWORLD = true;   // 投影と参加者の画面は、ひとつながりの世界（oneworld.js）。Aura は前の版のまま
    this.world = new World({ wipes: true, Sets, quality });
    installProbe(this.world,this.renderer);
    this.owShadows();
    if (Sets && quality !== "low") { try { this.world.scene.add(new SparkRenderer({ renderer: this.renderer, maxStdDev: Math.sqrt(5), minSortIntervalMs: 90, maxPixelRadius: 256 })); } catch (e) { console.warn("splat", e); } }   // 3Dスキャンを描く
    if (!Sets) this.world.showFloor(true);
    this.camera = new THREE.PerspectiveCamera(FOV, 16 / 9, 0.05, 80);
    this.world.scene.add(this.camera);
    this.camera.add(this.world.cover.group);
    this.dock = new Dock(this.camera);
    this.noDock = !dock;   // 参加者のスマホ：QR と X のカードは出さない（ページの外のボタンで投稿する）
    if (this.noDock) { this.dock.group.visible = false; this.dock.pageGroup.visible = false; }
    this.personOn = false;
    this.onCover = onCover;
    this.coverWas = null;
    this.t0 = -1e9;
    this.look = LOOK.clone();
    new ResizeObserver(() => this.resize()).observe(host);
    this.resize();
    const loop = now => { this.tick(now); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }

  resize() {
    const w = this.host.clientWidth || 1, h = this.host.clientHeight || 1;
    this.renderer.setSize(w, h, false);
    this.renderer.domElement.style.width = w + "px"; this.renderer.domElement.style.height = h + "px";
    const a = this.camera.aspect = w / h;
    // どんな縦横比でも見切れないように画角を決める（projectorGeom）。縦長の画面では見る高さを少し下げる
    const g = projectorGeom(a);
    this.camera.fov = g.fov; this.lookY = g.lookY;
    this.camera.updateProjectionMatrix();
    // 表紙は画面と同じ縦横比の板にして、画面にぴったり貼る（切れない・余白が出ない）
    const th = g.th;
    const ch = 0.5625, cw = ch * a;
    this.world.layoutCover(cw, ch);
    this.world.cover.group.position.set(0, 0, -ch / 2 / th);
    this.world.setViewport(h * this.renderer.getPixelRatio(), this.camera.fov);
    // 帯の奥行きで画面に見えている範囲・QR の欄の大きさ（新しい型ではこれを避けて写真と文字を置く）
    if (this.stand) setStandAspect(a);
    const pv = projectorView(a, this.noDock ? null : this.dock, this.stand);
    if (this.dock) this.dock.setStand(pv.stand ? (pv.stand.x1 + 0.04) / pv.dist : null);
    this.world.setView(pv);
    if (this.noDock) this.dock.layout(a, this.camera.fov);
    if (this.onResize) this.onResize(a);   // 登壇者の姿を、画面の下はしに合わせ直す（projector.js）
  }

  go(k, instant = false) {
    // 12/4 本人「ページめくったときはデフォの位置に戻ってほしい」：キーで動いた分と見回した向きを、ページの移動の動きの中でゆっくり戻す
    if (this.lk && this._gk != null && k !== this._gk) { const lk = this.lk; lk.yaw = lk.pitch = lk.zoom = 0; if (lk.mv) lk.mv.set(0, 0, 0); lk.slow = performance.now() + 1800; }   /* スマホの向き（ジャイロ）の基準は変えない */
    this._gk = k;
    this.world.go(k, { instant }); this.dock.setPage(k); this.t0 = performance.now(); }

  /** 3Dスキャンをあとから足す（参加者のページ：足りる端末だけ）。SPARK は本物の spark の部品 */
  enableScans(SPARK) {
    if (this.spark) return; globalThis.__SPARK = SPARK;
    try { this.spark = new SPARK.SparkRenderer({ renderer: this.renderer, maxStdDev: Math.sqrt(5), minSortIntervalMs: 90, maxPixelRadius: 256 }); this.world.scene.add(this.spark); } catch (e) { console.warn("splat", e); return; }
    this.scansWanted = true; if (this.world.sets && this.world.sets.enableScans) this.world.sets.enableScans();
  }
  /** 重くなったときに、スキャンをやめる */
  disableScans() { this.scansWanted = false; const s = this.world.sets; if (s) { s.scansOn = false; for (const r of s.scans) r.hide = true; } if (this.spark) this.spark.visible = false; }
  /** 背景の世界をあとから足す（参加者のスマホ） */
  attachSets(Sets) { globalThis.__ONEWORLD = true; this.world.attachSets(Sets, { quality: this.quality }); installProbe(this.world,this.renderer); this.world.showFloor(false); this.owShadows(); if (this.scansWanted && this.world.sets.enableScans) this.world.sets.enableScans(); }
  owShadows() { const s = this.world.sets; if (s && s.shadows) { this.renderer.shadowMap.enabled = true; this.renderer.shadowMap.type = THREE.PCFSoftShadowMap; if (this.world.dust) this.world.dust.visible = false; } }

  /**
   * 3Dで見る（参加者のスマホ）：スマホの向きに合わせて見る向きが動く。指でドラッグすると見回せて、2本指で寄れる。
   * ダブルタップで元の向き。カメラの映像は使わない
   */
  async setLook(on) {
    if (on && !this.lk) {
      const lk = this.lk = { yaw: 0, pitch: 0, zoom: 0, q: new THREE.Quaternion(), ref: null, dev: null, cur: new THREE.Quaternion(), dcur: new THREE.Quaternion(), tmp: new THREE.Quaternion(), eu: new THREE.Euler(), yr: null, zc: 0 };
      // iPhone は向きを読む前に許可がいる（ボタンを押したときに聞く）
      try { const D = window.DeviceOrientationEvent; if (D && typeof D.requestPermission === "function") await D.requestPermission(); } catch (e) { console.warn(e); }
      const eu = new THREE.Euler(), q1 = new THREE.Quaternion(-Math.sqrt(0.5), 0, 0, Math.sqrt(0.5)), qz = new THREE.Quaternion(), Z = new THREE.Vector3(0, 0, 1);
      lk.onOri = e => {
        if (e.alpha == null && e.beta == null) return;
        const d = THREE.MathUtils.DEG2RAD, ang = ((screen.orientation && screen.orientation.angle) || window.orientation || 0) * d;
        eu.set((e.beta || 0) * d, (e.alpha || 0) * d, -(e.gamma || 0) * d, "YXZ");
        const q = (lk.dev || (lk.dev = new THREE.Quaternion())).setFromEuler(eu).multiply(q1).multiply(qz.setFromAxisAngle(Z, -ang));
        if (!lk.ref || lk.reset) { lk.ref = q.clone(); lk.yr = null; lk.reset = false; }
      };
      const pts = new Map(); let pinch = 0, last = null, tap = 0;
      const el = this.host;
      lk.down = e => { lk.slow = 0; el.setPointerCapture && el.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); last = null; pinch = 0;
        if (pts.size === 1) { if (e.timeStamp - tap < 320) this.recenter(); tap = e.timeStamp; } };
      lk.move = e => {
        const p = pts.get(e.pointerId); if (!p) return;
        if (pts.size === 1) { lk.yaw = Math.max(-1.3, Math.min(1.3, lk.yaw + (e.clientX - p.x) * 0.004)); lk.pitch = Math.max(-0.9, Math.min(0.9, lk.pitch + (e.clientY - p.y) * 0.004)); }
        p.x = e.clientX; p.y = e.clientY;
        if (pts.size === 2) { const [a, b] = [...pts.values()], dd = Math.hypot(a.x - b.x, a.y - b.y); if (pinch) lk.zoom = Math.max(-1.5, Math.min(4, lk.zoom + (dd - pinch) * 0.012)); pinch = dd; }
      };
      lk.up = e => { pts.delete(e.pointerId); pinch = 0; };
      // パソコンのキーボードで移動（12/4 本人「PCで3Dで見るときは、WASDQEで移動できるようにして」）
      //  W/S：見ている向きへ前・後ろ、A/D：左・右、Q/E：下・上。Shift で速く。ダブルクリックで元の位置。矢印キーのページ送りはそのまま
      lk.keys = new Set(); lk.mv = new THREE.Vector3(); lk.mvc = new THREE.Vector3();
      const MOVE = ["KeyW", "KeyA", "KeyS", "KeyD", "KeyQ", "KeyE"];
      lk.kd = e => { if (!MOVE.includes(e.code) || e.ctrlKey || e.metaKey || e.altKey || (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName))) return; lk.keys.add(e.code); lk.fast = e.shiftKey; e.preventDefault(); };
      lk.ku = e => { lk.keys.delete(e.code); lk.fast = e.shiftKey; };
      lk.kb = () => lk.keys.clear();
      addEventListener("keydown", lk.kd); addEventListener("keyup", lk.ku); addEventListener("blur", lk.kb);
      addEventListener("deviceorientation", lk.onOri);
      el.addEventListener("pointerdown", lk.down); el.addEventListener("pointermove", lk.move);
      el.addEventListener("pointerup", lk.up); el.addEventListener("pointercancel", lk.up);
    } else if (!on && this.lk) {
      const lk = this.lk, el = this.host; this.lk = null;
      removeEventListener("deviceorientation", lk.onOri);
      removeEventListener("keydown", lk.kd); removeEventListener("keyup", lk.ku); removeEventListener("blur", lk.kb);
      el.removeEventListener("pointerdown", lk.down); el.removeEventListener("pointermove", lk.move);
      el.removeEventListener("pointerup", lk.up); el.removeEventListener("pointercancel", lk.up);
    }
  }
  recenter() { const lk = this.lk; if (!lk) return; lk.yaw = lk.pitch = lk.zoom = 0; lk.reset = true; if (lk.mv) lk.mv.set(0, 0, 0); }
  /** 3Dで見るのときの向きと寄り（tick の lookAt のあとに足す） */
  applyLook(dt) {
    const lk = this.lk; if (!lk) return;
    // 12/1 本人：スマホを同じ高さのまま左右に向けても、右下の地面が映って動きが合わない。
    // 前は「最初の向きから見た回り方」をカメラの手元の軸で足していたので、スマホを傾けて持つと
    // 左右に向ける回転が傾いた軸になっていた。今は回り方を世界の軸（上が y）で求め、最初にスマホが
    // 向いていた方位だけ合わせてからカメラに足す。左右に向ければ地平線は水平のまま回る
    const tq = lk.q.identity();
    if (lk.ref && lk.dev) {
      if (!lk.yr) {
        const fw = new THREE.Vector3(0, 0, -1).applyQuaternion(lk.ref);
        if (Math.hypot(fw.x, fw.z) < 0.2) fw.set(0, 1, 0).applyQuaternion(lk.ref);   // 真下・真上に向けて持ったとき
        lk.yr = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(-fw.x, -fw.z));
      }
      // 世界の軸での回り方（最初の向き→今の向き）を、最初の方位がカメラの正面になるように直す
      tq.copy(lk.dev).multiply(lk.tmp.copy(lk.ref).invert());
      tq.premultiply(lk.tmp.copy(lk.yr).invert()).multiply(lk.yr);
    }
    const dq = lk.dq || (lk.dq = new THREE.Quaternion());
    dq.setFromEuler(lk.eu.set(lk.pitch, lk.yaw, 0, "YXZ"));
    if (lk.slow && (performance.now() > lk.slow || (lk.keys && lk.keys.size))) lk.slow = 0;
    const f = 1 - Math.exp(-dt * (lk.slow ? 3.2 : 12));
    lk.cur.slerp(tq, f); lk.dcur.slerp(dq, f); lk.zc += (lk.zoom - lk.zc) * f;
    this.camera.quaternion.premultiply(lk.cur).multiply(lk.dcur);
    this.camera.translateZ(-lk.zc);
    if (lk.keys) {
      const k = lk.keys;
      if (k.size) {
        const fw = (k.has("KeyW") ? 1 : 0) - (k.has("KeyS") ? 1 : 0), rt = (k.has("KeyD") ? 1 : 0) - (k.has("KeyA") ? 1 : 0), up = (k.has("KeyE") ? 1 : 0) - (k.has("KeyQ") ? 1 : 0);
        const d = (lk.fd || (lk.fd = new THREE.Vector3())); this.camera.getWorldDirection(d); d.y = 0; if (d.lengthSq() < 1e-6) d.set(0, 0, -1); d.normalize();
        const v = 2.4 * (lk.fast ? 2.5 : 1) * dt, m = lk.mv;
        m.x += (d.x * fw - d.z * rt) * v; m.z += (d.z * fw + d.x * rt) * v; m.y += up * v;
        m.x = Math.max(-40, Math.min(40, m.x)); m.z = Math.max(-40, Math.min(40, m.z)); m.y = Math.max(-1.4, Math.min(12, m.y));
      }
      lk.mvc.lerp(lk.mv, f); this.camera.position.add(lk.mvc);
    }
  }

  /** 今見えている画面（3D）を画像にする。12/1 本人：保存・X投稿の画像が古い見た目だった → 今の画面そのものを使う */
  snapshot() { return new Promise(res => { this.snapReq = b => res(b); setTimeout(() => { if (this.snapReq) { this.snapReq = null; res(null); } }, 1500); }); }

  /** 登壇者の姿。null で消す */
  setPerson(mesh) { this.world.setPerson(mesh); this.personOn = Boolean(mesh); }

  /** 登壇者の姿の下はしを、画面の下はしにぴったり合わせる（カメラがゆっくり動いても浮かない・どの画面の形でも） */
  footPerson() {
    const P = this.world.person; if (!P || P.userData.foot == null) return;
    const c = this.camera; c.updateMatrixWorld(true);
    const v = (this._fv || (this._fv = new THREE.Vector3())).set(0, -1, 0.5).unproject(c).sub(c.position), n = (this._fr || (this._fr = new THREE.Vector3())).setFromMatrixColumn(c.matrixWorld, 0).cross(v);
    if (Math.abs(n.y) < 1e-6) return;
    P.position.y = c.position.y - (n.x * (P.position.x - c.position.x) + n.z * (P.position.z - c.position.z)) / n.y + P.userData.foot + (P.userData.oy || 0);
  }

  tick(now) {
    const t = now / 1000, dt = Math.min(0.1, (now - (this.last || now)) / 1000); this.last = now;
    // 12/2 絵の縦横比の番人：描く大きさと、画面に置かれている大きさがずれていたら（サイズ変更の知らせを取りこぼしたとき）、その場で合わせ直す。引きのばされたまま映さない
    { const hw = this.host.clientWidth || 1, hh = this.host.clientHeight || 1, cv = this.renderer.domElement; if (Math.abs(this.camera.aspect - hw / hh) > 0.002 || Math.abs(cv.clientWidth - hw) > 1 || Math.abs(cv.clientHeight - hh) > 1) this.resize(); }
    // ゆっくり漂う＋切り替えのときに背景の世界が足すカメラの動き
    const off = this.world.cameraOffset(now);
    // 立体の案では、奥行きが分かるように少し大きく回り込む（視差）
    const a = Math.sin(t * 0.11) * (DEEP ? 0.075 : 0.035);
    this.camera.position.set(EYE.x + Math.sin(a) * EYE.z, EYE.y + Math.sin(t * 0.17) * (DEEP ? 0.07 : 0.025), EYE.z * Math.cos(a));
    this.look.copy(LOOK); this.look.y = this.lookY ?? LOOK.y;
    const bp = (this._bp || (this._bp = new THREE.Vector3())).copy(this.camera.position), bl = (this._bl || (this._bl = new THREE.Vector3())).copy(this.look);
    if (off) { this.camera.position.add(off.pos); this.look.add(off.look); }
    this.camera.lookAt(this.look);
    if (off && off.roll) this.camera.rotateZ(off.roll);
    this.footPerson();
    this.applyLook(dt);
    this.world.tick(now);
    if (this.world.palette) this.dock.setAccent(this.world.palette.a);
    // 表紙のあいだは QR と X を出さない。表紙が粒になってほどけたあとに浮かび上がる
    const cs = this.world.cover;
    if (!this.noDock) this.dock.setShown(!(cs.state === "slide" || cs.state === "reform" || (cs.state === "reveal" && cs.t < 0.55)));
    if (!this.noDock) this.dock.tick(now, dt);
    // 「X投稿お願いします」のページ（kind: "xpost"）は、画面のQRをページの1つだけにする（右上のハッシュタグのQRと、手元で見るQRを出さない）
    { const sc = scenes[this.world.k], xp = !!(sc && (sc.kind === "xpost" || (sc.photos || []).some(q => q && typeof q.src === "string" && q.src.startsWith("qr:")))); /* ページ自身がQRを出すページ（最後のページのホームページのQRも） */ if (xp || this._xp) { this._xp = xp; if (this.dock.qrMesh) this.dock.qrMesh.visible = !xp && this.dock.qrOn !== false; if (xp) this.dock.pageGroup.visible = false; } }
    const cov = this.world.coverShown;
    if (cov !== this.coverWas) { this.coverWas = cov; this.onCover && this.onCover(cov); }
    // 窓（ポスター・モニター・レンズ）に映る別のページの世界を先に描く
    if (this.world.sets && this.world.sets.portalPass) this.world.sets.portalPass(this.renderer, this.camera, bp, bl);
    this.renderer.render(this.world.scene, this.camera);
    // 保存・X投稿の画像：描いた直後のこの絵をそのまま取る（描画の中身が消える前に）
    if (this.snapReq) { const r = this.snapReq; this.snapReq = null; this.renderer.domElement.toBlob(r, "image/png"); }
    if (this.grabCb) {
      // 描いた直後に小さく写す（preserveDrawingBuffer なしでも、同じフレームのうちなら読める）
      const src = this.renderer.domElement, c = this.grabCanvas || (this.grabCanvas = document.createElement("canvas"));
      const w = 640, h = Math.round(w * src.height / src.width);
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
      c.getContext("2d").drawImage(src, 0, 0, w, h);
      const cb = this.grabCb; this.grabCb = null;
      cb(c.toDataURL("image/jpeg", 0.6));
    }
  }

  /** 確認用：今のページで「見せたい物」（sets.js の c.keep）が、写真・文字・QR・Xのカードにどれだけ隠れているか */
  overlapReport() {
    const W = this.renderer.domElement.clientWidth, H = this.renderer.domElement.clientHeight, cam = this.camera;
    this.world.scene.updateMatrixWorld(true); cam.updateMatrixWorld(true);
    const shown = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
    const v = new THREE.Vector3();
    const rectOfBox = (b, m) => {
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      for (let i = 0; i < 8; i++) {
        v.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z);
        if (m) v.applyMatrix4(m);
        v.project(cam); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H;
        x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      }
      return [x0, y0, x1, y1];
    };
    const rectOf = (obj, k = 1) => {
      let r = null;
      const grow = q => { if (!r) r = q.slice(); else { r[0] = Math.min(r[0], q[0]); r[1] = Math.min(r[1], q[1]); r[2] = Math.max(r[2], q[2]); r[3] = Math.max(r[3], q[3]); } };
      obj.traverse(o => {
        if (!shown(o)) return;
        if (o.getBoundingBox && o.packedSplats !== undefined) { try { const b = o.getBoundingBox(true); if (isFinite(b.min.x)) grow(rectOfBox(b, o.matrixWorld)); } catch (e) {} return; }
        if (o.isMesh || o.isLine || o.isPoints) { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); grow(rectOfBox(o.geometry.boundingBox, o.matrixWorld)); }
      });
      if (r && k !== 1) { const cx = (r[0] + r[2]) / 2, cy = (r[1] + r[3]) / 2, hw = (r[2] - r[0]) / 2 * k, hh = (r[3] - r[1]) / 2 * k; r = [cx - hw, cy - hh, cx + hw, cy + hh]; }
      return r;
    };
    const occ = [];
    const w = this.world, cl = w.clusters && w.clusters[w.k];
    if (cl) for (const it of cl.items) it.obj.traverse(o => { if (o.isMesh && o.userData.read && shown(o)) { const r = rectOf(o); if (r) occ.push(["main", r]); } });
    const d = this.dock;
    if (d.group.visible && d.qrOn !== false && d.qrMesh && shown(d.qrMesh)) occ.push(["qr", rectOf(d.qrMesh)]);
    for (const c of d.cards || []) if (c.fade > 0 && c.mesh && shown(c.mesh)) occ.push(["x", rectOf(c.mesh)]);
    if (d.pageMesh && d.pageVis > 0.05 && shown(d.pageMesh)) occ.push(["pageqr", rectOf(d.pageMesh)]);
    const set = w.sets && w.sets.sets[w.k], out = [];
    for (const kp of (set && set.keeps) || []) {
      const r = rectOf(kp.obj, kp.k);
      if (!r) { out.push({ name: kp.name, hidden: true }); continue; }
      let n = 0, off = 0, hid = 0; const by = {};
      for (let i = 0; i < 24; i++) for (let j = 0; j < 24; j++) {
        const x = r[0] + (i + 0.5) / 24 * (r[2] - r[0]), y = r[1] + (j + 0.5) / 24 * (r[3] - r[1]); n++;
        if (x < 0 || y < 0 || x > W || y > H) { off++; continue; }
        const o = occ.find(([, q]) => x >= q[0] && x <= q[2] && y >= q[1] && y <= q[3]);
        if (o) { hid++; by[o[0]] = (by[o[0]] || 0) + 1; }
      }
      out.push({ name: kp.name, rect: r.map(Math.round), hidPct: Math.round(hid / n * 100), offPct: Math.round(off / n * 100), by });
    }
    return { W, H, k: w.k, occ: occ.map(([t, r]) => [t, r.map(Math.round)]), keeps: out };
  }

  /** 次に描いた画面を小さな JPEG（data URL）で返す */
  grab(cb) { this.grabCb = cb; }
}

// 参加者が見るプレゼンの空間（3Dモード・再体験モード）。投影と同じ World を、自分で好きな向きから見る。
// 画面：ドラッグで回る・ピンチ（ホイール）で寄る・ダブルタップで客席の位置に戻る。
// 空間（WebXR）：VR は目の前 6m に実物大の舞台、AR は机や床の上に模型サイズで置く。歩いて回り込める。つまむ・タップで onSelect。
import * as THREE from "three";
import { World, COLORS } from "./world.js";
import { xrSupport } from "./xr.js";
import { Sets } from "./sets.js";
import { SparkRenderer } from "@sparkjsdev/spark";

// スマホ・タブレットは軽い版（3Dスキャンを読まない・粒や物を減らす）。パソコンは投影と同じ背景（スキャンも）
const LOW = matchMedia("(pointer: coarse)").matches;

// 登壇者（原点）と文字の帯（z=2.6、頭の上）のあいだを見る
const TARGET = new THREE.Vector3(0, 1.85, 0.9);
const HOME = { yaw: 0.12, pitch: 0.04, r: 5.4 };
const _t = new THREE.Vector3();

export class Explore3D {
  constructor(host, { onSelect } = {}) {
    this.host = host; this.onSelect = onSelect;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    this.renderer.setClearColor(COLORS.bg, 1);
    this.renderer.xr.enabled = true;
    this.renderer.domElement.className = "gl3d";
    host.append(this.renderer.domElement);
    // 投影と同じ、ページごとの背景の世界（sets.js）
    this.world = new World({ wipes: false, background: true, Sets, quality: LOW ? "low" : "high" });
    if (!LOW) { try { this.world.scene.add(new SparkRenderer({ renderer: this.renderer })); } catch (e) { console.warn("splat", e); } }
    this.camera = new THREE.PerspectiveCamera(55, 1, 0.03, 80);
    // 表紙（普通のスライド）は投影と同じく目の前に貼る。空間で見るときは舞台の上に立てる
    this.world.scene.add(this.camera);
    this.cover = this.world.cover.group;
    this.camera.add(this.cover);
    this.world.layoutCover(1, 0.5625);
    this.view = { ...HOME };
    this.pan = new THREE.Vector3();   // WASDQE で動かした分（見ている中心ごと動く）
    this.bindPointer(); this.bindKeys();
    new ResizeObserver(() => this.resize()).observe(host);
    this.resize();
    this.onFrame = null;
    this.renderer.setAnimationLoop(now => this.frame(now));
  }

  bindPointer() {
    const el = this.renderer.domElement, pts = new Map();
    let pinch0 = null, lastTap = 0;
    el.style.touchAction = "none";
    el.addEventListener("pointerdown", e => {
      this.ret = null; el.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch0 = { d: Math.hypot(a.x - b.x, a.y - b.y), r: this.view.r }; }
      const now = performance.now(); if (now - lastTap < 300 && pts.size === 1) { this.view = { ...HOME }; this.pan.set(0, 0, 0); } lastTap = now;
    });
    el.addEventListener("pointermove", e => {
      const p = pts.get(e.pointerId); if (!p) return;
      if (pts.size === 1) {
        this.view.yaw -= (e.clientX - p.x) * 0.006;
        this.view.pitch = Math.max(-0.35, Math.min(1.2, this.view.pitch + (e.clientY - p.y) * 0.004));
      }
      p.x = e.clientX; p.y = e.clientY;
      if (pts.size === 2 && pinch0) { const [a, b] = [...pts.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); this.view.r = Math.max(1.2, Math.min(10, pinch0.r * pinch0.d / Math.max(20, d))); }
    });
    const up = e => { pts.delete(e.pointerId); if (pts.size < 2) pinch0 = null; };
    el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    el.addEventListener("wheel", e => { e.preventDefault(); this.ret = null; this.view.r = Math.max(1.2, Math.min(10, this.view.r * Math.exp(e.deltaY * 0.001))); }, { passive: false });
  }

  /** パソコンのキーボードで移動（12/4 本人「PCで3Dで見るときは、WASDQEで移動できるようにして」）。
   *  W/S：見ている向きへ前・後ろ、A/D：左・右、Q/E：下・上。Shift で速く。ダブルクリックで元の位置。矢印キーのページ送りはそのまま */
  bindKeys() {
    const keys = this.keys = new Set(), MOVE = ["KeyW", "KeyA", "KeyS", "KeyD", "KeyQ", "KeyE"];
    const shown = () => this.host.offsetParent !== null && !this.renderer.xr.isPresenting;
    addEventListener("keydown", e => {
      if (!MOVE.includes(e.code) || e.ctrlKey || e.metaKey || e.altKey || !shown()) return;
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      keys.add(e.code); this.fast = e.shiftKey; e.preventDefault();
    });
    addEventListener("keyup", e => { keys.delete(e.code); this.fast = e.shiftKey; });
    addEventListener("blur", () => keys.clear());
  }
  moveByKeys(now) {
    const dt = Math.min(0.1, (now - (this._kt ?? now)) / 1000); this._kt = now;
    const k = this.keys; if (!k || !k.size || this.host.offsetParent === null) { k && k.size && k.clear(); return; }
    const f = (k.has("KeyW") ? 1 : 0) - (k.has("KeyS") ? 1 : 0), r = (k.has("KeyD") ? 1 : 0) - (k.has("KeyA") ? 1 : 0), u = (k.has("KeyE") ? 1 : 0) - (k.has("KeyQ") ? 1 : 0);
    const v = 2.4 * (this.fast ? 2.5 : 1) * dt, yaw = this.view.yaw, p = this.pan;
    // カメラは中心から (sin yaw, cos yaw) の側にいる。前＝その逆向き
    p.x += (-Math.sin(yaw) * f + Math.cos(yaw) * r) * v; p.z += (-Math.cos(yaw) * f - Math.sin(yaw) * r) * v; p.y += u * v;
    p.x = Math.max(-40, Math.min(40, p.x)); p.z = Math.max(-40, Math.min(40, p.z)); p.y = Math.max(-1.5, Math.min(12, p.y));
  }

  resize() {
    if (this.renderer.xr.isPresenting) return;
    const w = this.host.clientWidth || 1, h = this.host.clientHeight || 1;
    this.renderer.setSize(w, h);
    const a = this.camera.aspect = w / h;
    this.camera.fov = a < 0.8 ? 68 : 55;   // 縦長のスマホでは少し広く
    this.camera.updateProjectionMatrix();
    this.portrait = a < 0.8;
    HOME.r = this.portrait ? 6.4 : 5.4;
    const th = Math.tan(THREE.MathUtils.degToRad(this.camera.fov) / 2);
    if (this.cover.parent === this.camera) this.cover.position.set(0, 0, -Math.max(0.5625 / 2 / th, 0.5 / (th * a)) * 1.04);
    this.world.setViewport(h * this.renderer.getPixelRatio(), this.camera.fov);
  }

  go(k, instant = false) {
    // ページが変わったら、見ている向きとキーで動いた分を、ページの移動の動きの中で元へ戻す
    if (this._gk != null && k !== this._gk) this.ret = { t0: performance.now(), v: { ...this.view }, p: this.pan.clone() };
    this._gk = k;
    this.world.go(k, { instant });
  }
  setPerson(mesh) { this.world.setPerson(mesh); }

  frame(now) {
    if (!this.renderer.xr.isPresenting) {
      this.moveByKeys(now);
      if (this.ret) {
        const R = this.ret, u = Math.min(1, (performance.now() - R.t0) / 1300), e = u * u * (3 - 2 * u);
        if (this.keys.size) this.ret = null;
        else { for (const n of ["yaw", "pitch", "r"]) this.view[n] = R.v[n] + (HOME[n] - R.v[n]) * e; this.pan.copy(R.p).multiplyScalar(1 - e); if (u >= 1) this.ret = null; }
      }
      const v = this.view, cp = Math.cos(v.pitch), T = _t.copy(TARGET).add(this.pan);
      this.camera.position.set(T.x + Math.sin(v.yaw) * cp * v.r, T.y + Math.sin(v.pitch) * v.r, T.z + Math.cos(v.yaw) * cp * v.r);
      this.camera.lookAt(T);
    }
    this.onFrame && this.onFrame(now);
    this.world.tick(now);
    this.renderer.render(this.world.scene, this.camera);
  }

  static support() { return xrSupport(); }

  /** 空間で見る。
   *  VR：目の前 6m に舞台を置く（実物大）。
   *  AR（Android の Chrome など）：机や床の上に、舞台を手のひらサイズの模型（約1/8）にして置く。
   *  見つかった面（hit-test）の上に置き、面が取れないときは目の前 0.9m・目の高さの 0.45m 下に置く。握る（squeeze）で置き直し */
  async enterXR(mode) {
    const r = this.renderer, ar = mode === "immersive-ar";
    const session = await navigator.xr.requestSession(mode, { optionalFeatures: ["local-floor", "hand-tracking", ...(ar ? ["hit-test"] : [])] });
    let floor = true;
    try { r.xr.setReferenceSpaceType("local-floor"); await r.xr.setSession(session); }
    catch { floor = false; r.xr.setReferenceSpaceType("local"); await r.xr.setSession(session); }
    const S = ar ? 0.125 : 1;
    this.world.root.add(this.cover); this.cover.position.set(0, 1.7, 0.4); this.cover.scale.setScalar(2);
    const fog = this.world.scene.fog;
    if (ar) { r.setClearColor(0x000000, 0); this.world.scene.fog = null; this.world.dust.visible = false; }
    let hitSrc = null, t0 = performance.now();
    if (ar && session.requestHitTestSource) {
      session.requestReferenceSpace("viewer").then(vs => session.requestHitTestSource({ space: vs })).then(h => { hitSrc = h; }).catch(() => {});
    }
    let placed = false;
    const root = this.world.root, p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3(), m = new THREE.Matrix4();
    const prevFrame = this.onFrame;
    this.onFrame = now => {
      prevFrame && prevFrame(now);
      if (placed) return;
      const f = r.xr.getFrame && r.xr.getFrame(), ref = r.xr.getReferenceSpace();
      const pose = f && f.getViewerPose(ref); if (!pose) return;
      m.fromArray(pose.transform.matrix); m.decompose(p, q, s);
      const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(q); fwd.y = 0; fwd.normalize();
      const yaw = Math.atan2(-fwd.x, -fwd.z);
      root.scale.setScalar(S); root.rotation.set(0, yaw, 0);
      if (!ar) { root.position.set(p.x + fwd.x * 6, floor ? 0 : p.y - 1.6, p.z + fwd.z * 6); placed = true; return; }
      const hits = hitSrc && f.getHitTestResults ? f.getHitTestResults(hitSrc) : [];
      const hp = hits.length && hits[0].getPose(ref);
      if (hp) { const t = hp.transform.position; root.position.set(t.x, t.y, t.z); placed = true; }
      else if (now - t0 > 2500 || !hitSrc && now - t0 > 600) { root.position.set(p.x + fwd.x * 0.9, p.y - 0.45, p.z + fwd.z * 0.9); placed = true; }
    };
    session.addEventListener("select", () => this.onSelect && this.onSelect());
    session.addEventListener("squeeze", () => { placed = false; t0 = performance.now(); });
    session.addEventListener("end", () => {
      this.onFrame = prevFrame; root.position.set(0, 0, 0); root.rotation.set(0, 0, 0); root.scale.setScalar(1);
      if (hitSrc) { try { hitSrc.cancel(); } catch {} }
      this.camera.add(this.cover); this.cover.scale.setScalar(1);
      r.setClearColor(COLORS.bg, 1); this.world.scene.fog = fog; this.world.dust.visible = true; this.resize();
    });
    return session;
  }
}

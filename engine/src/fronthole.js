// 空間（Aura）で、まわり（横とうしろ）には世界があり、正面（客席のほう）だけ現実が見える窓（12/10 本人）。
//   MR のセッションで背景の世界を出しているときだけ働く。はじめは切ってある（手首の「前透過」で入り切り。選んだ状態は覚える）
// 描き方：いつもどおり全部を描く → 窓の形で、描いた絵を消す（色も不透明度も 0。光を足す型のメガネでは黒＝現実が見える）→ 文字や写真の板だけを、その上にもう一度描く
//   窓は舞台（立ち位置と客席の向き）に固定。形は2通り：
//   ・標準：立ち位置の目の高さを中心にした球の一部で、正面（+z）を中心に左右と上下へ開く。ふちは少しぼかす。「窓 広く／狭く」で左右の広さ
//   ・自分で決める：「窓設定」を押してから、窓の角にしたい場所を右手か左手でつまんでいく（3点以上）。もう一度押すと、その点をつないだ形が窓になる
import * as THREE from "three";

const WIDTHS = [30, 40, 50, 60, 75, 90];   // 左右へ開く角度（片側、度）
const R = 4;                                // 窓までの距離（m）。客席あたり

export function makeFrontHole({ root, key, onChange }) {
  let on = false, wi = 2, dead = false, poly = null, setup = false, pts = [];
  try { const v = JSON.parse(localStorage.getItem(key) || "null"); if (v) { on = Boolean(v.on); if (v.wi >= 0 && v.wi < WIDTHS.length) wi = v.wi | 0; if (Array.isArray(v.poly) && v.poly.length >= 9 && v.poly.every(Number.isFinite)) poly = v.poly; } } catch {}
  const save = () => { try { localStorage.setItem(key, JSON.stringify({ on, wi, poly })); } catch {} };
  const mat = new THREE.ShaderMaterial({
    side: THREE.DoubleSide, depthTest: false, depthWrite: false, transparent: true, fog: false, toneMapped: false,
    blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.ZeroFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    blendEquationAlpha: THREE.AddEquation, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
    uniforms: { fx: { value: 0.08 }, fy: { value: 0.12 } },
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: "varying vec2 vUv; uniform float fx; uniform float fy; void main(){ float a = smoothstep(0.0, fx, vUv.x) * smoothstep(0.0, fx, 1.0 - vUv.x) * smoothstep(0.0, fy, vUv.y) * smoothstep(0.0, fy, 1.0 - vUv.y); gl_FragColor = vec4(0.0, 0.0, 0.0, a); }",
  });
  const scene = new THREE.Scene(), holder = new THREE.Group(); holder.matrixAutoUpdate = false; scene.add(holder);
  // 設定中の目印（つまんだ場所の小さな玉）。舞台に置く
  const marks = new THREE.Group(); marks.visible = false; root.add(marks);
  const markM = new THREE.MeshBasicMaterial({ color: "#ffc46b", fog: false, toneMapped: false, depthTest: false });
  let mesh = null;
  /** つまんだ点（舞台の座標の [x,y,z,…]）をつないだ形。点は、真ん中から見た角度の順に並べ直す（つまむ順はどうでもよい） */
  const polyGeo = arr => {
    const P = []; for (let i = 0; i + 2 < arr.length; i += 3) P.push(new THREE.Vector3(arr[i], arr[i + 1], arr[i + 2]));
    const c = new THREE.Vector3(); for (const p of P) c.add(p); c.multiplyScalar(1 / P.length);
    const n = c.clone().sub(new THREE.Vector3(0, 1.5, 0)); if (n.lengthSq() < 1e-6) n.set(0, 0, 1); n.normalize();
    const ux = new THREE.Vector3(0, 1, 0).cross(n); if (ux.lengthSq() < 1e-6) ux.set(1, 0, 0); ux.normalize(); const uy = n.clone().cross(ux);
    const ang = p => { const d = p.clone().sub(c); return Math.atan2(d.dot(uy), d.dot(ux)); };
    P.sort((a, b) => ang(a) - ang(b));
    const pos = [], uv = [];
    for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; pos.push(c.x, c.y, c.z, a.x, a.y, a.z, b.x, b.y, b.z); uv.push(0.5, 0.5, 0.5, 0.5, 0.5, 0.5); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    return g;
  };
  const build = () => {
    if (mesh) { holder.remove(mesh); mesh.geometry.dispose(); mesh = null; }
    if (poly) { try { mesh = new THREE.Mesh(polyGeo(poly), mat); } catch (e) { console.warn("fronthole poly", e); poly = null; } }
    if (!mesh) {
      const a = WIDTHS[wi] * Math.PI / 180, up = 38 * Math.PI / 180, down = 42 * Math.PI / 180;
      // SphereGeometry：x = -cos(phi)·sin(theta)、z = sin(phi)·sin(theta)。正面（+z）は phi = 90°
      mesh = new THREE.Mesh(new THREE.SphereGeometry(R, 48, 24, Math.PI / 2 - a, 2 * a, Math.PI / 2 - up, up + down), mat);
      mesh.position.set(0, 1.5, 0);
    }
    mesh.frustumCulled = false; holder.add(mesh);
  };
  build();
  const hidden = [], tell = () => { if (onChange) onChange(on); };
  const api = {
    ar: false,
    get on() { return on; },
    get setup() { return setup; },
    get count() { return pts.length / 3; },
    active(xrbg) { return on && !dead && !setup && this.ar && xrbg.on; },
    /** 入り切り。背景の世界が出ていないときに入れたら、世界も出す（世界がないと窓の意味がない） */
    toggle(xrbg, now) { if (!this.ar || dead) return; if (setup) { setup = false; marks.visible = false; } on = !on; save(); if (on && !xrbg.on) xrbg.toggle(now); tell(); },
    /** 標準の形に戻して、広さを変える */
    widen(d) { const n = Math.max(0, Math.min(WIDTHS.length - 1, wi + d)); if (n !== wi || poly) { wi = n; poly = null; build(); save(); } },
    /** 「窓設定」：はじめる（点を消して、いまは全部に世界を出す）／終える（3点以上あれば、その形を窓にして入れる。足りなければ前の形のまま） */
    setupToggle(xrbg, now) {
      if (!this.ar || dead) return;
      if (!setup) { setup = true; pts = []; marks.clear(); marks.visible = true; if (!xrbg.on) xrbg.toggle(now); }
      else { setup = false; marks.visible = false; if (pts.length >= 9) { poly = pts.slice(); build(); on = true; save(); } pts = []; }
      tell();
    },
    /** 設定中：つまんだ場所（world）を、頭から見たその向きの先（R m）の点として覚える */
    addPoint(p, head) {
      if (!setup || pts.length >= 36) return;
      root.updateMatrixWorld(true);
      const h = root.worldToLocal(head.clone()), q = root.worldToLocal(p.clone()), d = q.clone().sub(h);
      if (d.lengthSq() < 0.01) return;   // 顔のすぐそば（10cm以内）は数えない
      const v = h.clone().add(d.normalize().multiplyScalar(R)); pts.push(+v.x.toFixed(3), +v.y.toFixed(3), +v.z.toFixed(3));
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.012, 12, 8), markM); m.position.copy(q); m.renderOrder = 9000; marks.add(m);
      tell();
    },
    fail(e) { dead = true; on = false; setup = false; marks.visible = false; tell(); console.warn("fronthole", e); },
    render(renderer, stage, xrbg) {
      root.updateMatrixWorld(true); holder.matrix.copy(root.matrixWorld); holder.matrixWorldNeedsUpdate = true;
      const ac = renderer.autoClear; renderer.autoClear = false;
      try {
        renderer.render(scene, stage.camera);                         // 窓の形で消す
        // 板（文字・写真・手首のボタンなど）だけをもう一度：世界（holder・遠くの床）と覆いの球は描かない
        const ws = stage.world.sets, ff = stage.world.farFloor;
        hidden.length = 0;
        for (const o of [ws && ws.holder, ff, stage.mroot]) if (o && o.visible) { o.visible = false; hidden.push(o); }
        xrbg.hide(true);
        renderer.clearDepth();
        renderer.render(stage.scene, stage.camera);
      } finally {
        xrbg.hide(false); for (const o of hidden) o.visible = true; hidden.length = 0;
        renderer.autoClear = ac;
      }
    },
  };
  return api;
}

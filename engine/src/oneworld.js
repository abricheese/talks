// 12/1 本人「全部のスライドが、ひとつの共通の空間の中にある。カメラがその中を動いて、それぞれの場面が見えてくる」
// 世界は1つ（鹿児島の湾と桜島、街、部屋、祭りの広場、東京、日本の地図、海の中、空、宇宙）。ページを送ると、世界のほうが
// 止まったカメラの前を動く（＝カメラが世界の中を飛ぶ）。物はページごとに入れ替えない。戻るときは同じ道を逆に。
// 主役の物は画面の左（登壇者のうしろ）。文字のうしろには、場をにぎやかにする脇役だけ。
import "./order.js";
import * as THREE from "three";
import { V3, PI, TAU, RAD, clamp01, lerp, smooth, inOut, outBack, KIT, M } from "./owkit.js";
import { buildWorld, MOODS, PAL } from "./owbuild.js";
import { SPOT, spotX } from "./stand.js";
import { videoPage, videoStart } from "./videos.js";

const EYE = new V3(0, 1.72, 6), TAN = Math.tan(19 * RAD);
const IDX = (typeof window !== "undefined" && window.DECK && window.DECK.sceneIdx) || [...Array(28).keys()];
const ORDER = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 25, 18, 19, 16, 20, 21, 3, 22, 23, 24, 26];   // 最後の26＝X投稿お願いします（content.js では最後。見せる順は order.js が自己紹介の次へ移す）
const PAGES = (typeof window !== "undefined" && window.DECK && window.DECK.placeIds) || IDX.map(i => ORDER[i]);   // placeIds：場所の番号をじかに並べる（もんそ）
const bell = u => Math.sin(PI * clamp01(u));
const _m = new THREE.Matrix4(), _m3 = new THREE.Matrix4(), _m2 = new THREE.Matrix4(), _v = new V3(), _c = new THREE.Color(), _c2 = new THREE.Color();

function domeMat() {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false, toneMapped: false,
    uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, star: { value: 0 } },
    vertexShader: "varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `uniform vec3 top; uniform vec3 hor; uniform float star; varying vec3 vP;
      float h(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
      // 12/17：星はセルいっぱいの四角ではなく、セルの中の小さな丸い点にする
      void main(){ vec3 d = normalize(vP); float g = pow(clamp(abs(d.y) * 1.25, 0.0, 1.0), 0.6); vec3 c = mix(hor, top, g);
        if (star > 0.0) { vec3 gd = d * 110.0; vec3 q = floor(gd); vec3 o = (vec3(h(q + 3.0), h(q + 5.0), h(q + 9.0)) - 0.5) * 0.4; float s = step(0.9965, h(q)) * (0.4 + 0.6 * h(q + 7.0)) * smoothstep(0.2, 0.06, length(fract(gd) - 0.5 - o)); c += vec3(s) * star * smoothstep(0.02, 0.3, abs(d.y) + 0.12); }
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
  });
}
function portalMat() {
  return new THREE.ShaderMaterial({
    uniforms: { map: { value: null }, res: { value: new THREE.Vector2(1, 1) }, k: { value: 0 }, lens: { value: 0 }, crop: { value: new THREE.Vector2(1, 1) } }, toneMapped: false, fog: false,
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: "uniform sampler2D map; uniform vec2 res; uniform vec2 crop; uniform float k; uniform float lens; varying vec2 vUv; void main(){ if (lens > 0.5) { vec2 q = vUv - 0.5; q.x = abs(q.x) - 0.25; if (length(q / vec2(0.21, 0.42)) > 1.0) discard; } vec2 uv = mix(vec2(0.5) + (vUv - 0.5) * crop, gl_FragCoord.xy / res, k); gl_FragColor = vec4(texture2D(map, uv).rgb, 1.0);\n#include <colorspace_fragment>\n}",
  });
}

export class OneWorld {
  constructor(root, { quality = "high" } = {}) {
    this.root = root; this.low = quality === "low"; KIT.low = this.low; this.shadows = !this.low;
    this.holder = new THREE.Group(); this.holder.name = "oneworld"; root.add(this.holder);
    this.W = new THREE.Group(); this.W.matrixAutoUpdate = false; this.holder.add(this.W);
    this.carry = new THREE.Group(); this.holder.add(this.carry);
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(60, 24, 16), domeMat()); this.dome.renderOrder = -100; this.dome.frustumCulled = false; this.holder.add(this.dome);
    this.hemi = new THREE.HemisphereLight("#ffffff", "#6a5a50", 1.3); this.sun = new THREE.DirectionalLight("#fff3e0", 2.4);
    this.sun.position.set(-5, 9, 7); this.sun.target.position.set(0, 0, -4);
    if (this.shadows) { const s = this.sun.shadow, c = s.camera; this.sun.castShadow = true; s.mapSize.set(1024, 1024); c.left = -13; c.right = 13; c.top = 12; c.bottom = -8; c.near = 0.5; c.far = 40; s.bias = -0.0008; s.normalBias = 0.03; s.radius = 4; }
    this.holder.add(this.hemi, this.sun, this.sun.target);
    // 場所・物・アンカー（どのページがどこから見るか）
    this.A = {}; this.items = {}; this.idles = []; this.lods = []; this.portals = []; this.lazy = {}; this.scans = []; this.scanLater = []; this.scansOn = false; this.FX = {}; this.places = []; this.onP = {};
    this.pages = PAGES; this.landM = M("#7fae6a").clone(); this.seaM = M("#2f7fc0", { rough: 0.35 }).clone(); this.homeM = M("#7fae6a").clone();
    buildWorld(this);
    this.holder.traverse(o => o.layers.enable(2));
    this.k = 0; this.id = PAGES[0]; this.tr = null; this.now = 0; this.queue = null; this.view = null;
    this.cam = { pos: new V3(), look: new V3(), roll: 0 };
    this.cur = { group: { position: { y: 0 } }, bareFloor: true }; this.sets = PAGES.map(() => ({}));
    this.mood = { ...MOODS.day, topC: new THREE.Color(), horC: new THREE.Color(), landC: new THREE.Color(), seaC: new THREE.Color(), sunC: new THREE.Color() };
    this.S = this.stateOf(this.id); this.pres = {}; for (const id in this.items) this.setP(+id, 0);
    this.setP(this.id, 1); this.ensure(this.id); this.frame(0);
  }
  setFloor() {}
  setBottoms() {}
  setView(v) { this.view = v; }
  palette(k) { const p = PAL[PAGES[Math.max(0, Math.min(PAGES.length - 1, k | 0))]] || PAL[0]; return { a: p[0], b: p[1], c: p[2] }; }
  colors() { return { wall: this.mood.horC, floor: this.mood.horC }; }
  cameraOffset() { return this.cam; }

  /** 主役の物を置く横の位置（画面の左の列＝登壇者のうしろ）。z は舞台の奥行き */
  hx(z, ux = null) { const v = this.view, a = v && v.aspect ? v.aspect : 16 / 9, u = v && v.portrait ? 0 : ux != null ? ux : (v && v.frame && v.frame.stand ? v.frame.u : -0.77); return u * a * TAN * (EYE.z - z); }
  stateOf(id) {
    const a = this.A[id] || this.A[1], hz = a.hz ?? -4;
    const port = this.view && this.view.portrait;   // 縦の画面は、文字の下の空きに見えるよう世界を下げる
    const S = { p: a.p.clone(), yaw: a.yaw * RAD, pitch: (a.pitch || 0) * RAD, sig: a.sig || 1, o: port && a.port ? new V3(a.port.ox, a.port.oy, 0) : new V3(this.hx(hz, a.ux) + (a.ox || 0), (a.oy || 0) - (port ? (a.map ? 6.3 : 1.7) : 0), a.map ? hz : 0), hz, sway: typeof window !== "undefined" && window.DECK && window.DECK.noSway ? 0 : a.sway ?? 1 };   // 12/19 朝 本人「止まってるスライドのページで動く必要はない」：deck.noSway で止まっているあいだの揺れをなくす
    if (a.near) {   // 12/1 本人「横に動くとき、背景に比べてカメラ映像だけすごく速い」：世界をカメラの目を中心に縮めて近づける（止まった絵は同じまま、横に動く距離だけが短くなる）
      const k = a.near; S.sig /= k; S.o.set(k * S.o.x, (1 - k) * EYE.y + k * S.o.y, (1 - k) * EYE.z + k * S.o.z);
    }
    if (a.keep && !port) {   // 12/1 本人「鹿児島が切れる」：地図は、いちばん左へ揺れたときも keep の点（九州）が画面に入るように右へずらす。画面の形から毎回計算する
      const v = this.view, asp = v && v.aspect ? v.aspect : 16 / 9, th = v && v.tanH ? v.tanH : TAN, m = this.matOf(S, _m3); let need = 0;
      for (const q of a.keep) { _v.copy(q).applyMatrix4(m); const d = EYE.z - _v.z, hw = asp * th * d, mg = 0.085 * Math.abs(_v.z) + 0.13 * S.sway + 0.035 * hw; need = Math.max(need, -hw + mg - _v.x); }
      S.o.x += need;
    }
    return S;
  }
  matOf(S, out = _m) {
    out.makeTranslation(S.o.x, S.o.y, S.o.z);
    out.multiply(_m2.makeRotationX(S.pitch)).multiply(_m2.makeRotationY(-S.yaw)).multiply(_m2.makeScale(1 / S.sig, 1 / S.sig, 1 / S.sig)).multiply(_m2.makeTranslation(-S.p.x, -S.p.y, -S.p.z));
    return out;
  }
  /** 世界をこの見え方に置く。pre: その手前にかける行列（窓へ寄るとき） */
  fullMat(S, swayK = 1, out = _m) {
    const m = this.matOf(S, out), t = this.now / 1000;
    if (swayK > 0 && !this.low) {   // 止まっているあいだも、世界がゆっくり左右に振れる（奥行きが分かる）。つなぎ目のない往復
      const d = 0.028 * S.sway * swayK * Math.sin(TAU * t / 11), px = S.o.x, pz = S.hz;   // 12/1：回る中心は、いつも主役の奥行き（地図と場所のあいだのつなぎで、終わりに中心が飛んでガクッとしていた）
      _m2.makeTranslation(px, 0, pz).multiply(new THREE.Matrix4().makeRotationY(d)).multiply(new THREE.Matrix4().makeTranslation(-px + 0.12 * S.sway * swayK * Math.sin(TAU * t / 17), 0, -pz));
      m.premultiply(_m2);
    }
    return m;
  }
  apply(S, swayK = 1, pre = null) {
    const m = this.fullMat(S, swayK, this.W.matrix); if (!this._pid) { this.swK = swayK; this._sigNow = S.sig; }
    if (pre) m.premultiply(pre);
    this.W.matrixWorldNeedsUpdate = true;
    this.dome.rotation.set(S.pitch * 0.85, -S.yaw, 0, "XYZ");
    for (const l of this.lods) l(S.sig);
    // 場所は、近くにいるときだけ描く。地図の縮尺では消す。only: そのページ（とつなぎ）のときだけ
    const tr = this.tr, cur = this._pid ?? this.id, on = ids => ids.includes(cur) || (!!tr && (ids.includes(tr.F) || ids.includes(tr.T)));
    const sea = on([8]);   // 12/1：海の中（8）へ出入りするあいだは、地上の丘や木を描かない（地図の板の下から緑の山がポコッと見えていた）
    for (const pl of this.places) pl.g.visible = pl.far || (S.sig < (pl.smax || 45) && _v.copy(pl.g.position).sub(S.p).length() / S.sig < (pl.r || 60) && (!pl.only || on(pl.only)) && !(sea && !(pl.only && pl.only.includes(8))));
  }
  applyMood(A, B, u) {
    const m = this.mood, f = (k, col) => col.set(A[k]).lerp(_c.set(B[k]), u);
    f("top", m.topC); f("hor", m.horC); f("land", m.landC); f("sea", m.seaC); f("sunCol", m.sunC);
    const n = k => lerp(A[k] ?? 0, B[k] ?? 0, u);
    const U = this.dome.material.uniforms; U.top.value.copy(m.topC); U.hor.value.copy(m.horC); U.star.value = n("star");
    this.sun.intensity = n("sun"); this.sun.color.copy(m.sunC); this.hemi.intensity = n("hemi"); this.hemi.color.copy(m.topC).lerp(_c.set("#ffffff"), 0.75); this.hemi.groundColor.copy(m.landC).multiplyScalar(0.6);
    this.landM.color.copy(m.landC); this.seaM.color.copy(m.seaC); m.fog = lerp(A.fog ?? 0.028, B.fog ?? 0.028, u);
    m.home = n("home");
  }
  setP(id, p) {
    if (this.pres[id] === p) return; this.pres[id] = p;
    for (const it of this.items[id] || []) { const q = clamp01((p - it.d) / (1 - it.d)); if (it.f) it.f(q); else { const s = q <= 0 ? 0.0001 : outBack(q, 1.1); it.o.visible = q > 0.001; it.o.scale.copy(it.s0).multiplyScalar(s); } }
    if (this.onP[id]) this.onP[id](p);
  }
  /** 軽い版でも3Dスキャンを出す（参加者のページ：性能と通信速度が足りる端末だけ）。スキャンのファイルは、そのページの2つ前まで来てから読みにいく */
  enableScans() { this.scansOn = true; }
  ensure(id) { const f = this.lazy[id]; if (f) { this.lazy[id] = null; try { f(); } catch (e) { console.warn("lazy", id, e); } this.holder.traverse(o => o.layers.enable(2)); } }

  go(k, { instant = false } = {}) {
    k = Math.max(0, Math.min(PAGES.length - 1, k | 0)); this.queue = null;
    if (this.tr) this.finish();
    const n = Math.abs(k - this.k);
    if (!instant && n > 1 && this.k > 0 && k > 0) { this.queue = k; this.qdur = Math.max(420, Math.min(950, 5600 / n)); return this._go(this.k + Math.sign(k - this.k), true); }
    return this._go(k, false, instant);
  }
  _go(k, fast = false, instant = false) {
    if (this.tr) this.finish();
    if (k === this.k && !instant) return;
    const prev = this.k, a = PAGES[prev], b = PAGES[k]; this.k = k; this.ensure(b); if (PAGES[k + 1] != null) this.ensure(PAGES[k + 1]);
    if (instant || Math.abs(k - prev) !== 1 || a === b) {   /* 同じ場所のページどうし（表紙と02の2Dスライド）は動かない */ for (const id in this.items) this.setP(+id, +id === b ? 1 : 0); this.id = b; this.S = this.stateOf(b); this.tr = null; this.frame(0); videoPage(k); return; }
    const rev = k < prev, F = rev ? b : a, T = rev ? a : b, sp = this.FX[F + ">" + T] || {};
    const SA = this.stateOf(F), SB = this.stateOf(T), via = sp.via ? { ...SB, ...sp.via(SB, this) } : null;
    const d = _v.copy(SB.p).sub(SA.p).length() / Math.max(SA.sig, SB.sig), hop = sp.hop ?? (d < 45 ? 0 : Math.log(1 + (d - 45) / 8));   // 近くへの移動は、上がらずにまっすぐ動く
    let dur = sp.dur || Math.min(3400, 1500 + 420 * hop + 230 * Math.abs(Math.log(SB.sig / SA.sig)));
    const DS = typeof window !== "undefined" && window.DECK && window.DECK.durScale; if (DS && F < 60 && T < 60 && F !== 0 && !sp.keepDur) dur *= DS;   // 12/19：XR Kaigi の一周（場所 0〜59）は短く（表紙が崩れる 0→1 はそのまま）
    if (fast) dur = Math.min(dur, this.qdur || dur);
    const tr = this.tr = { F, T, SA, SB, via, sp, hop, dur, rev, t0: null, type: sp.gale ? "GALE" : sp.type || "FLY", textDelay: rev || fast ? 0 : sp.textDelay || 0, fast, kF: rev ? k : prev, kT: rev ? prev : k };
    // 12/1 本人「世界が遷移してから次のUIが出てこないといけない」：窓・枠・レンズをくぐる遷移は、くぐり終わってから文字と写真を出す（戻るときも同じ。先に今の文字が消え、くぐってから前のページの文字が出る）
    if (this.queue == null || k === this.queue) videoStart(k);   // 12/14 本人：動画は遷移が始まった段階で頭から再生
    tr.d = d * Math.max(SA.sig, SB.sig);
    tr.one = tr.type === "PORTAL" ? true : F === 0 || T === 0 ? false : null;   // null：はじめて聞かれたときに調べる（pairSeen）
    if (tr.type === "PORTAL" && !fast) { const pc = via ? 0.6 : 0.93, fi = sp.out ? 1 - pc : pc, tc = (rev ? 1 - fi : fi) * dur / 1000; if (tc > 0.45) tr.textDelay = Math.max(tr.textDelay, tc); }
    // 進む速さは、そのときの縮尺に比例（高く上がっているあいだに遠くへ動く）。積分して位置の割合の表にする
    const N = 48, tab = tr.tab = new Float32Array(N + 1); let acc = 0, s0 = this.sigAt(tr, 0);
    for (let i = 1; i <= N; i++) { const s1 = this.sigAt(tr, i / N); acc += (s0 + s1) / 2; tab[i] = acc; s0 = s1; }
    for (let i = 1; i <= N; i++) tab[i] /= acc;
    this.frame(rev ? 1 : 0);
  }
  sigAt(tr, e) { return Math.exp(lerp(Math.log(tr.SA.sig), Math.log(tr.SB.sig), e) + tr.hop * Math.sin(PI * e)); }
  mix(tr, e, SA = tr.SA, SB = tr.SB) {
    const N = 48, x = clamp01(e) * N, i = Math.min(N - 1, Math.floor(x)), f = lerp(tr.tab[i], tr.tab[i + 1], x - i), b = Math.sin(PI * clamp01(e));
    let dy = SB.yaw - SA.yaw; dy = ((dy + PI) % TAU + TAU) % TAU - PI;
    const hopP = Math.min(0.9, 0.2 * tr.hop) * b * (tr.sp.flat ? 0 : 1);
    return { p: SA.p.clone().lerp(SB.p, tr.sp.linear ? e : f), yaw: SA.yaw + dy * e, pitch: lerp(SA.pitch, SB.pitch, e) + hopP * (1 - Math.max(SA.pitch, SB.pitch) / 1.5), sig: this.sigAt(tr, e), o: SA.o.clone().lerp(SB.o, e), hz: lerp(SA.hz, SB.hz, e), sway: lerp(SA.sway, SB.sway, e) };
  }
  /** 窓（ポスター・モニター・レンズ）の真ん中と大きさを、舞台の座標で */
  portalBox(pt, S) {
    this.matOf(S, this.W.matrix); this.W.matrixWorldNeedsUpdate = true; this.W.updateMatrixWorld(true);
    const c = pt.off ? pt.mesh.localToWorld(pt.off.clone()) : pt.mesh.getWorldPosition(new V3()), sc = pt.mesh.getWorldScale(new V3());
    return { c, w: sc.x * (pt.w || 1), h: sc.y * (pt.h || 1) };
  }
  /** u: 前向きの順での進み（0..1）。戻るときは 1→0 */
  frame(u) {
    const tr = this.tr; this.u = u;
    if (!tr) { this.pbox = null; this.ppS = null; this.apply(this.S, 1); const m = MOODS[this.A[this.id].mood]; this.applyMood(m, m, 0); for (const p of this.portals) { p.mat.uniforms.k.value = p.k0 || 0; if (p.base) { p.mesh.scale.setScalar(p.base); p.mat.depthTest = true; } } this.cur.id = this.id; return; }
    const sp = tr.sp, A = MOODS[this.A[tr.F].mood], B = MOODS[this.A[tr.T].mood];
    if (tr.type === "PORTAL") {
      const pt = sp.portal, out = !!sp.out, v = out ? 1 - u : u, split = tr.via ? 0.6 : 0.999, SH = out ? tr.SB : tr.SA, SI = out ? tr.SA : tr.SB, a = this.view && this.view.aspect ? this.view.aspect : 16 / 9;
      const mH = out ? B : A, mI = out ? A : B;
      if (v <= split) {
        if (pt.base) pt.mesh.scale.setScalar(pt.base);
        const x1 = v / split, e1 = sp.flow ? x1 * x1 * (2 - x1) : inOut(x1), bx = this.portalBox(pt, SH), Hs = 2 * (EYE.z - bx.c.z) * TAN, fit = sp.fit ? sp.fit(this, bx, a) : null, S = fit ? fit.s : 1.03 * Math.max(Hs / bx.h, Hs * a / bx.w) * (sp.over || 1);
        // fit: 窓が画面いっぱいになるまで寄るかわりに、決めた場所と大きさに重なるまで寄り、そのあと窓が外へ広がる
        const ed = fit ? inOut(clamp01(v / split / 0.6)) : e1, ei = fit ? smooth((v / split - 0.62) / 0.38) : 0;
        const s = Math.exp(Math.log(S) * ed), Pc = fit ? fit.c : new V3(0, EYE.y + (0.13 / 6) * (EYE.z - bx.c.z), bx.c.z), sh = Pc.sub(bx.c).multiplyScalar(smooth(ed * 1.25));
        if (fit) { pt.mesh.scale.setScalar(pt.base * (1 + ei * ei * fit.G)); pt.mat.depthTest = ei <= 0; }
        const pre = new THREE.Matrix4().makeTranslation(bx.c.x + sh.x, bx.c.y + sh.y, bx.c.z).multiply(_m2.makeScale(s, s, s)).multiply(new THREE.Matrix4().makeTranslation(-bx.c.x, -bx.c.y, -bx.c.z));
        this.pbox = { c: new V3(bx.c.x + sh.x, bx.c.y + sh.y, bx.c.z), w: bx.w * s, h: bx.h * s, e1, pt }; pt.swayK = smooth(e1 * 1.6);
        this.apply(SH, 1 - smooth(e1 * 3), pre); this.ppS = [SH]; this.uiVis = [out ? tr.T : tr.F]; this.uiHostA = 1 - smooth((s - 1.25) / 1.5);   /* 12/2：窓へ寄るにつれて手前の文字は大きくなりながら外へ流れ、2倍を超えるあたりで薄れる（その場でパッと消さない・戻りは同じ動きの逆） */ this.applyMood(mH, mH, 0); pt.mat.uniforms.k.value = Math.max(pt.k0 || 0, smooth((e1 - 0.4) / 0.6)); pt.live = true;
        this.setP(out ? tr.T : tr.F, 1); this.setP(out ? tr.F : tr.T, 0); this.cur.id = out ? tr.T : tr.F;
      } else {
        const x2 = (v - split) / (1 - split), e2 = sp.flow ? 1 - (1 - x2) * (1 - x2) * (1 + x2 * 0) : inOut(x2);
        this.S2 = tr.via ? this.mix({ SA: tr.via, SB: SI, hop: 0, tab: tr.tab.map((x, i) => i / 48), sp: {} }, e2, tr.via, SI) : SI;
        this.apply(this.S2, tr.via ? smooth(e2) : 1); this.ppS = [SI]; this.uiVis = [out ? tr.F : tr.T]; this.applyMood(mI, mI, 0); this.setP(out ? tr.F : tr.T, 1); this.cur.id = out ? tr.F : tr.T;
      }
      if (sp.fx) sp.fx(u, this, tr);
      return;
    }
    const e = inOut(u), S = this.mix(tr, e);
    if (sp.cam) sp.cam(S, e, this, tr);
    this.apply(S, smooth(Math.abs(1 - 2 * u))); this.ppS = tr.F === 0 ? [tr.SB] : tr.T === 0 ? [tr.SA] : [tr.SA, tr.SB]; this.uiVis = null;   // 表紙の側には立たせない（表紙の板のうしろで、ほどけるときに大きく見えてしまう）
    this.applyMood(A, B, smooth((e - (sp.m0 ?? 0.25)) / (sp.m1 ?? 0.5)));
    if (tr.F !== tr.T) { const kp = sp.keepItems || []; this.setP(tr.F, kp.includes(tr.F) ? 1 : 1 - smooth(e / 0.35)); this.setP(tr.T, kp.includes(tr.T) ? 1 : smooth((e - (sp.in0 ?? 0.6)) / (1 - (sp.in0 ?? 0.6)))); }
    if (sp.fx) sp.fx(u, this, tr);
    this.cur.id = e < 0.5 ? tr.F : tr.T;
  }
  finish() {
    const tr = this.tr; if (!tr) return;
    const dest = tr.rev ? tr.F : tr.T, src = tr.rev ? tr.T : tr.F;
    if (tr.sp.fx) tr.sp.fx(tr.rev ? 0 : 1, this, tr, true);
    this.tr = null; this.id = dest; this.S = this.stateOf(dest);
    if (src !== dest) this.setP(src, 0); this.setP(dest, 1);
    for (const o of this.carry.children) o.visible = false;
    this.frame(0);
    if (this.queue == null || this.k === this.queue) videoPage(this.k);   // 12/14 本人：動画のページに着いたら頭から再生（途中のページを飛ばし再生中は流さない）
  }
  tick(now) {
    this.now = now; const t = now / 1000, tr = this.tr;
    if (tr) {
      if (tr.t0 == null) tr.t0 = now;
      const u = clamp01((now - tr.t0) / tr.dur);
      this.frame(tr.rev ? 1 - u : u);
      if (u >= 1) { this.finish(); if (this.queue != null && this.k !== this.queue) this._go(this.k + Math.sign(this.queue - this.k), true); else this.queue = null; }
    } else { this.S = this.stateOf(this.id); this.frame(0); }
    for (const f of this.idles) f(t, this);
    if (now > (this.nextWarm ?? (this.nextWarm = now + 5000))) { const id = this.pages.find(q => this.lazy[q]); if (id != null) this.ensure(id); this.nextWarm = now + 6000; }   // 3Dスキャンなどを、表紙のうちから少しずつ先に読んでおく
    if (this.scansOn && this.scanLater.length) { const ki = this.pages.indexOf(this.id); this.scanLater = this.scanLater.filter(p => { const d = this.pages.indexOf(p.id) - ki; if (d > 2 || d < -1) return true; p.make(); return false; }); }
    // あとから足したスキャンは、読み終わってからふわっと濃くする（パッと出さない）
    const dt = Math.min(0.1, (now - (this._ls ?? now)) / 1000); this._ls = now;
    for (const s of this.scans) if (s.fade != null && s.fade < 1 && s.o.isInitialized !== false && s.o.visible) { s.fade = Math.min(1, s.fade + dt / 1.4); s.o.opacity = s.fade * s.fade * (3 - 2 * s.fade); if (s.fade >= 1) s.fade = null; }
    const T2 = this.tr; for (const s of this.scans) s.o.visible = !s.hide && s.o.isInitialized !== false && (s.id === this.id || !!(T2 && (T2.F === s.id || T2.T === s.id)));   // 3Dスキャンは、そのページとつなぎのあいだだけ描く（軽く）
  }

  /** 登壇者の切り抜きを、世界の中に立たせる：つなぎのあいだ、もとの場所に立ったまま世界といっしょに動き、行き先にも先に立っている。
   *  返すのは、いつもの置き場所にかける行列（1つか2つ）。止まっているあいだは null（いつもの場所のまま） */
  /** この移動のどこかで、出発側と行き先側の切り抜きが同時に画面に入るか（入るなら、切り抜きは1つだけにしてカメラと一緒に進める） */
  pairSeen(tr) {
    const a = this.view && this.view.aspect ? this.view.aspect : 16 / 9, P = new V3(spotX(0, a), 1.0, SPOT.z), q = new V3(), mi = new THREE.Matrix4(), mw = new THREE.Matrix4(), t1 = new THREE.Matrix4();
    const vis = S0 => { q.copy(P).applyMatrix4(mi.copy(this.matOf(S0, t1)).invert()).applyMatrix4(mw); const dz = EYE.z - q.z; return dz > 0.3 && dz < 150 && Math.abs(q.x) < dz * TAN * a + 0.5 && Math.abs(q.y - EYE.y) < dz * TAN + 0.7; };
    for (let i = 0; i <= 30; i++) { mw.copy(this.matOf(this.mix(tr, inOut(i / 30)), t1)); if (vis(tr.SA) && vis(tr.SB)) return true; }
    return false;
  }
  /** ページ idx の文字と写真の濃さ（0..1） */
  uiAlpha(idx) {
    if (this.uiAll) {   // 12/14 本人「8ページ目の段階で後ろの UI はもう表示するな」「11ページ目で12ページ目の UI が見えるのはネタバレ」：まだ来ていないページの文字と写真は出さない。
      // そのページへ向かう遷移の途中（遠いうち）にフェードで出す。戻るときは同じ動きの逆（遷移の途中で薄くなって消える）。来たページの分は置いたまま
      const tr = this.tr;
      if (!tr || tr.kF == null) return idx <= this.k ? 1 : 0;
      if (idx > tr.kT) return 0;
      const pg = this.prog(), q = tr.rev ? 1 - pg : pg;
      const ua = tr.sp.uiArr;   // FX の uiArr：[始まり, 長さ]。行き先の文字が濃くなる時期をその遷移だけ遅らせる（窓・開口の奥に小さく浮いて見えないように）。無ければこれまでどおり
      let a = idx <= tr.kF ? 1 : ua ? smooth((q - ua[0]) / ua[1]) : smooth((q - 0.12) / 0.4);
      // 12/14 振り返り会：カメラが文字と写真の板の位置まで進む（くぐる）ときだけ、板の手前で薄くする（大きく迫って突き抜けるのを見せない）
      if (a > 0 && (idx === tr.kF || idx === tr.kT)) { const m = this.uiPose(idx); if (m) { _v.set(0, 1.7, 2.6).applyMatrix4(m); const sc = Math.hypot(m.elements[0], m.elements[1], m.elements[2]); a *= smooth((EYE.z - _v.z - 1.4 * sc) / (1.8 * sc)); /* 12/17：薄くし始めを早める（置いた距離 3.4 から少し進むと薄くなり始め、1.4 で消える） */ } }
      return a;
    }
    if (false) return 1;   // （もとの）12/14 本人「UI は空間上にあって、アニメーションで出現するんじゃなくてずっとそこにある」：薄くして出し入れしない（見えなくなるのは物の裏に隠れたときと、画面の外に出たときだけ）
    const tr = this.tr; if (!tr || !this.uiIn() || tr.kF == null || (idx !== tr.kF && idx !== tr.kT)) return 1;
    const id = idx === tr.kF ? tr.F : tr.T;
    if (tr.type === "PORTAL") return id === (tr.sp.out ? tr.T : tr.F) ? this.uiHostA ?? 1 : 1;
    if (tr.sp.uiFade) { const f = Array.isArray(tr.sp.uiFade) ? tr.sp.uiFade : [0.35, 0.7, 0.4, 0.8], arr = id === (tr.rev ? tr.F : tr.T), pg = this.prog(); return tr.rev ? (arr ? smooth((pg - (1 - f[3])) / (f[3] - f[2])) : 1 - smooth((pg - (1 - f[1])) / (f[1] - f[0]))) : (arr ? smooth((pg - f[0]) / (f[1] - f[0])) : 1 - smooth((pg - f[2]) / (f[3] - f[2]))); }   // もんそ：文字と写真は行き先の世界に置いたまま。壁の向こうにあるあいだは見せず、近づくあいだに濃くなる（横から入らない・着いてから出ない）
    if (id === (tr.rev ? tr.T : tr.F)) { const m = this.uiPose(idx); if (!m) return 1; if (tr.type === "FLY" && !tr.sp.uiWorld && (tr.sp.uiSlide || tr.uiFly && tr.uiFly.l)) return 1;   /* 下の縁から出ていく組は薄くしない */ _v.set(0, 1.7, 0).applyMatrix4(m); const sc = Math.hypot(m.elements[0], m.elements[1], m.elements[2]); return smooth((EYE.z - _v.z - 1.6 * sc) / (2.4 * sc)); }   // 12/2：置いてきた文字は消さない。カメラが突き抜けるほど近づいたときだけ、近さで薄くなる
    return 1;
  }
  /** いまの移動の進み（時間。0..1） */
  prog() { const tr = this.tr; return tr && tr.t0 != null ? clamp01((this.now - tr.t0) / tr.dur) : 0; }
  /** 文字と写真を世界に置いたまま動く遷移か */
  uiIn() { const tr = this.tr; return !!tr && !tr.fast && tr.type !== "GALE" && tr.F !== 0 && tr.T !== 0 && (tr.d > 0.5 || !!(tr.sp && tr.sp.uiFade)); }   // 同じ立ち位置のままのページ替えは、その場で文字が入れ替わる
  /** ページ idx の文字と写真の置き方。null：いつもの場所（画面に固定）。false：いまは見せない */
  uiPose(idx) {
    if (this.uiAll) {   // 12/14 本人：どのページの文字と写真も、そのページの立ち位置にずっと置いてある（表紙の板だけは別）
      const id = PAGES[idx];
      if (id != null && id !== 0 && this.A[id]) {
        if (!this.tr && idx === this.k) return null;
        const ua = this._ua || (this._ua = []), m = ua[idx] || (ua[idx] = new THREE.Matrix4());
        return m.copy(this.fullMat(this.stateOf(id), this.swK ?? 0, _m)).invert().premultiply(this.W.matrix);
      }
    }
    const tr0 = this.tr;
    // 12/19 本人「3ページ目の自己紹介のところも空間にあらかじめ UI 配置しといて、そこにこうカメラがアニメーションで移動する」：表紙の板が崩れるつなぎ（0→1、deck.coverUnder）では、
    // 行き先の文字と写真を行き先の立ち位置に置いたまま（世界と一緒に動く）、カメラがそこへ寄っていく。戻るときは同じ動きの逆
    if (tr0 && tr0.F === 0 && tr0.T !== 0 && tr0.kT != null && idx === tr0.kT && typeof window !== "undefined" && window.DECK && window.DECK.coverUnder) {
      if (!this._um) this._um = [new THREE.Matrix4(), new THREE.Matrix4(), new THREE.Matrix4()];
      return this._um[2].copy(this.fullMat(tr0.SB, this.swK ?? 0, _m)).invert().premultiply(this.W.matrix);
    }
    const tr = this.tr; if (!tr || !this.uiIn() || tr.kF == null) return null;
    if (idx !== tr.kF && idx !== tr.kT) return null;
    const id = idx === tr.kF ? tr.F : tr.T;
    if (!this._um) this._um = [new THREE.Matrix4(), new THREE.Matrix4(), new THREE.Matrix4()];
    if (this.uiVis && !this.uiVis.includes(id)) return false;
    // 12/2 本人「UI が画面の中に突然現れるのは絶対にダメ」：行き先の文字と写真は、はじめから行き先に置いてある（途中で合流させない）。
    // 動き出しの時点で画面に入ってしまう組は、画面のずっと奥（点にしか見えない遠さ）から自分の場所へ飛んでくる。置いてきた組が着いたとき画面に残るなら、同じように奥へ飛び去る
    const home = id === tr.F ? tr.SA : tr.SB, arr = id === (tr.rev ? tr.F : tr.T);
    const m = this._um[idx === tr.kF ? 0 : 1].copy(this.fullMat(home, this.swK ?? 0, _m)).invert().premultiply(this.W.matrix);
    if (!tr.uiFly) { const from = tr.rev ? tr.SB : tr.SA, to = tr.rev ? tr.SA : tr.SB; tr.uiFly = { a: this.uiSeen(to, from), l: this.uiSeen(from, to) }; }
    const fly = tr.type === "FLY" && !tr.sp.uiWorld && (arr ? tr.uiFly.a : tr.uiFly.l);
    // 12/2 本人「点から大きくなる・点まで小さくなるのもダメ」：奥へ飛ばすのをやめ、文字と写真は大きさを変えずに画面の下の縁から出入りする。
    // 出ていく組は動き出してすぐ下へ抜け、着く組はカメラが近づいてから下から上がってくる（遠くて小さいあいだは画面の外）。戻るときは同じ動きの逆
    // 12/2 本人「UI はあらかじめ世界に置いておく。出てくるところがカメラに映らないように。移動した後でスッと出てくるのはダメ」：
    // 着く組は、行き先の世界に置いたまま（遠くに見えていて、近づいてくる）。動き出しの時点でもう画面に入ってしまう組だけは、そのままだと動き出した瞬間にパッと出るので、
    // 行き先のある側の画面の外から、移動の途中（3割〜7割5分）でカメラと一緒に入ってきて、止まる前に自分の場所に落ち着く（大きさは着いたときと同じ）。
    // 出ていく組は、着いたとき画面に残ってしまうもの・カメラが突き抜けるものだけ、動き出してすぐ下の縁から出る
    if (!arr && (fly || tr.type === "FLY" && tr.sp.uiSlide)) {
      const pg = this.prog(), w0 = tr.sp.uiOut ?? 0.28, g = smooth(pg / w0);
      if (g > 0.0005) { _v.set(0, 1.7, 0).applyMatrix4(m); const sc = Math.hypot(m.elements[0], m.elements[1], m.elements[2]), dz = EYE.z - _v.z;
        if (dz > 0.3) { const need = _v.y + 1.9 * sc - (EYE.y - dz * TAN); if (need > 0) m.premultiply(_m2.makeTranslation(0, -need * g, 0)); } }
    } else if (arr && fly) {
      if (!tr.uiDir) { const from = tr.rev ? tr.SB : tr.SA, to = tr.rev ? tr.SA : tr.SB, M = new THREE.Matrix4().copy(this.matOf(to, new THREE.Matrix4())).invert().premultiply(this.matOf(from, new THREE.Matrix4())), q = new V3(0, 1.7, 0).applyMatrix4(M);
        let dx = q.x, dy = q.y - EYE.y; if (EYE.z - q.z < 0.3) { dy = 0; if (Math.abs(dx) < 0.01) dx = 1; } const L = Math.hypot(dx, dy); tr.uiDir = L < 0.3 ? { x: 0, y: -1 } : { x: dx / L, y: dy / L }; }
      const D = tr.uiDir, a = this.view && this.view.aspect ? this.view.aspect : 16 / 9, g = 1 - smooth((this.prog() - 0.3) / 0.45);
      m.identity(); tr.uiFlew = true; tr.uiLanded = g < 0.03;   // 自分で動いて入ってきた組だけ、落ち着くときに少し揺らす（world.js）
      if (g > 0.0005) { const dz = EYE.z, hw = dz * TAN * a + 3.1, hh = dz * TAN + 2.1, t = Math.min(hw / Math.max(1e-4, Math.abs(D.x)), hh / Math.max(1e-4, Math.abs(D.y))); m.premultiply(_m2.makeTranslation(D.x * t * g, D.y * t * g, 0)); }
    }
    if (tr.sp.uiThrow) {   // 12/19 本人「10ページ目の文字がこう手前から視聴者の方からバーンって飛んできて投げ込まれて、9ページ目の UI を吹き飛ばして10ページ目が前に表示される」：重さのある物の動き（投げ込まれ、当たった板は弾かれて落ちる）
      const pg = this.prog(), HIT = tr.sp.uiThrow, sc = Math.hypot(m.elements[0], m.elements[1], m.elements[2]); _v.set(0, 1.7, 0).applyMatrix4(m);
      const R = this._mR || (this._mR = new THREE.Matrix4()), Q = this._mQ || (this._mQ = new THREE.Matrix4());
      const spin = (ax, ay, az) => { R.makeRotationFromEuler(new THREE.Euler(ax, ay, az)); Q.makeTranslation(-_v.x, -_v.y, -_v.z); m.premultiply(Q).premultiply(R); Q.makeTranslation(_v.x, _v.y, _v.z); m.premultiply(Q); };
      if (arr) {   // 投げ込まれる側：お客（カメラ）の右下の手もとから、山なりに飛んで自分の場所に当たって止まる。着いた後に少しだけ揺れて落ち着く
        const k = Math.min(1, pg / HIT), s0 = new V3(EYE.x + 0.5, EYE.y - 0.5, EYE.z - 1.6);
        if (k < 1) { const e = k, dx = (s0.x - _v.x) * (1 - e), dz = (s0.z - _v.z) * (1 - e), dy = (s0.y - _v.y) * (1 - e) + 1.1 * sc * Math.sin(Math.PI * e) * (1 - e * 0.3);
          spin(0.5 * (1 - e), -0.6 * (1 - e), 0.9 * (1 - e)); m.premultiply(_m2.makeTranslation(dx, dy, dz)); }
        else { const q = (pg - HIT) / (1 - HIT), w = Math.exp(-5 * q) * Math.sin(14 * q); spin(0, 0, -0.06 * w); m.premultiply(_m2.makeTranslation(-0.05 * sc * w, 0, 0)); }
      } else {   // 弾かれる側：当たった瞬間から、左上へ弾かれて回りながら落ちていく
        const q = Math.max(0, pg - HIT * 0.92), t2 = q * (tr.dur / 1000);
        if (q > 0) { spin(0.8 * t2 * 3, 0.5 * t2 * 3, 2.6 * t2 * 3); m.premultiply(_m2.makeTranslation(-3.2 * sc * t2, (2.2 * t2 - 6.5 * t2 * t2) * sc, -1.2 * sc * t2)); }
      }
    }
    return m;
  }
  /** home に置いた文字と写真が、cam の見え方のとき画面に（点より大きく）入っているか */
  uiSeen(home, cam) {
    const a = this.view && this.view.aspect ? this.view.aspect : 16 / 9, M = new THREE.Matrix4().copy(this.matOf(home, new THREE.Matrix4())).invert().premultiply(this.matOf(cam, new THREE.Matrix4())), q = new V3();
    const sc = Math.hypot(M.elements[0], M.elements[1], M.elements[2]);
    for (const c of [[0, 1.7], [-2.6, 0.5], [2.6, 0.5], [-2.6, 3.1], [2.6, 3.1], [-1.3, 1.7], [1.3, 1.7]]) { q.set(c[0], c[1], 0).applyMatrix4(M); const dz = EYE.z - q.z; if (dz > 0.3 && sc * 6 / dz > 0.05 && Math.abs(q.x) < dz * TAN * a + 0.4 * sc && Math.abs(q.y - EYE.y) < dz * TAN + 0.4 * sc) return true; }
    return false;
  }
  /** 舞台の座標の点が画面に入っているか */
  inView(v, k = 0.94) { const a = this.view && this.view.aspect ? this.view.aspect : 16 / 9, dz = EYE.z - v.z; return dz > 0.3 && Math.abs(v.x) < dz * TAN * a * k && Math.abs(v.y - EYE.y) < dz * TAN * k; }
  personPose() {
    if (this.tr && this.tr.one == null) this.tr.one = this.pairSeen(this.tr);
    if (!this.tr || !this.ppS || (this.tr.one && !this.personStay)) return null;   // 12/19 本人「カメラに貼り付くんじゃなくて 3D 空間にもうカメラの映像が置かれてる」：窓・枠をくぐる遷移（PORTAL）でも、手前の登壇者は世界と一緒に寄って外へ流れ、行き先の登壇者は窓の中の絵に先に立っている   // personStay（12/14 本人「登壇者は3D空間に存在している。カメラの移動についてこず、移動先に最初からいる」）：出発の場所と行き先の両方に立たせたまま   // 12/1 本人「2つ見えて片方がパッと消えるのはダメ」：近くへの移動と、窓・枠をくぐる移動では、切り抜きは1つだけ。カメラと一緒に進む
    return this.ppS.map(S => new THREE.Matrix4().copy(this.fullMat(S, this.swK ?? 0, _m)).invert().premultiply(this.W.matrix));
  }
  /** ループの図（文字の層の輪）を、つなぎのあいだだけこちらで置く。T: そのページでの置き場所 */
  loopCtl(T) {
    const tr = this.tr, a = this.view && this.view.aspect ? this.view.aspect : 16 / 9;
    if (!tr) { if (this.id === 11) this.loopBig = { pos: T.pos.clone(), scale: T.scale }; return null; }
    if (tr.F === 10 && tr.T === 11) {   // 輪が飛んできて重なってから、節と言葉が出る
      const B = tr.rev ? this.loopBig : (this.loopBig = { pos: T.pos.clone(), scale: T.scale }); if (!B) return null;
      return { pos: B.pos, scale: B.scale, alpha: smooth(((this.u ?? 0) - 0.5) / 0.12) };
    }
    const pb = this.pbox, B = this.loopBig;
    if (tr.type === "PORTAL" && pb && B && pb.pt === this.monitorP) {   // モニターに映った絵の一部として、いっしょに小さくなる（モニターから出ない）
      const D = EYE.z - B.pos.z, Dq = EYE.z - pb.c.z, ty = 0.13 / 6, U = pb.pt.mat.uniforms, k = U.k.value, cr = [U.crop.value.x, U.crop.value.y];
      const n = [B.pos.x / (a * TAN * D), (B.pos.y - EYE.y - ty * D) / (TAN * D)], qn = [pb.c.x / (a * TAN * Dq), (pb.c.y - EYE.y - ty * Dq) / (TAN * Dq)], qh = [pb.w / 2 / (a * TAN * Dq), pb.h / 2 / (TAN * Dq)];
      const v = i => (n[i] - k * qn[i]) / ((1 - k) * cr[i] + k * qh[i]), sx = qn[0] + v(0) * qh[0], sy = qn[1] + v(1) * qh[1], sc = qh[1] / ((1 - k) * cr[1] + k * qh[1]);
      return { pos: new V3(sx * a * TAN * D, EYE.y + ty * D + sy * TAN * D, B.pos.z), scale: B.scale * sc, alpha: smooth(pb.e1 / 0.2) };
    }
    return null;
  }

  /** 窓に映る別の場所を先に描く。ついでに霧の色を今の空に合わせる */
  portalPass(renderer, camera) {
    (this.camPos || (this.camPos = new V3())).copy(camera.position);
    let scene = this.root; while (scene.parent) scene = scene.parent;
    if (scene.fog) { scene.fog.color.copy(this.mood.horC); if ("density" in scene.fog) scene.fog.density = this.mood.fog * (this.fogWorld ? this._sigNow || 1 : 1); }   // fogWorld：霧の濃さを世界の長さ（m）で決める（縮めて近づいた場所でも、遠くの物が急に霧から出てこない）
    const tr = this.tr, host = this.cur.id; this.pf = (this.pf || 0) + 1;
    if (!this.warm) {   // 最初に1回、全部の場所の材料を先に用意しておく（初めてそのページへ行ったときの引っかかりを減らす）
      this.warm = true; const hid = []; this.holder.traverse(o => { if (!o.visible) { hid.push(o); o.visible = true; } });
      try { renderer.compile(scene, camera); } catch (e) { console.warn("warm", e); }
      for (const o of hid) o.visible = false;
    }
    for (const p of this.portals) {
      const inTr = tr && tr.sp.portal === p;
      if (!(inTr ? p.live : p.host.includes(host) && !tr)) { p.live = false; p.n = 0; continue; }
      p.live = false;
      if (p.still) { if (inTr) p.n = 0; else if ((p.n = (p.n || 0) + 1) > 3 && p.rt) continue; }   // 貼ってある写真：止まった絵（最初の数回だけ描く）
      if (!inTr && this.pf % 3 && p.rt) continue;     // 止まっているあいだは3フレームに1回だけ描く（軽く）
      if (this.low && !inTr && p.rt) continue;
      const size = renderer.getDrawingBufferSize(this._v2 || (this._v2 = new THREE.Vector2())), q = inTr ? 0.75 : 0.4;
      const w = Math.min(1440, Math.max(256, Math.round(size.x * q))), h = Math.max(2, Math.round(w * size.y / size.x));
      if (!p.rt || p.rt.width !== w || p.rt.height !== h) { if (p.rt) p.rt.dispose(); p.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType }); p.mat.uniforms.map.value = p.rt.texture; }
      const U = p.mat.uniforms; U.res.value.copy(size);
      const sc = p.mesh.getWorldScale(_v), aq = (sc.x * (p.w || 1)) / (sc.y * (p.h || 1)), as = size.x / size.y; U.crop.value.set(Math.min(1, aq / as), Math.min(1, as / aq));
      // 映す側の見え方に世界を置きかえて描き、戻す
      const keepM = this.W.matrix.clone(), mood = { ...this.mood }, keepC = [this.mood.topC.clone(), this.mood.horC.clone(), this.mood.landC.clone(), this.mood.seaC.clone(), this.mood.sunC.clone()];
      const id = p.target, pp = this.pres[id], Si = inTr && tr.via ? tr.via : p.restVia ? { ...this.stateOf(id), ...p.restVia(this.stateOf(id)) } : this.stateOf(id), mi = MOODS[this.A[id].mood];
      this.setP(id, 1); if (p.hideP != null) this.setP(p.hideP, 0);
      const kk = inTr ? (tr.via ? 0 : p.still ? p.swayK ?? 1 : 1) : p.still ? 0 : 1; this._pid = id; this.apply(Si, kk); this._pid = null; this.applyMood(mi, mi, 0); const hc = this.homeM.color.clone(); if (this.homeCol) this.homeCol(Si.sig); p.mesh.visible = false;
      const fc = scene.fog && scene.fog.color.clone(), fd = scene.fog && scene.fog.density; if (scene.fog) { scene.fog.color.copy(this.mood.horC); scene.fog.density = this.mood.fog; }
      const mask = camera.layers.mask, prev = renderer.getRenderTarget(), bg = scene.background;
      // 12/1：窓の中の絵にも、行き先に立っている登壇者の切り抜きを描く（着いてからパッと出ない）。影は窓の絵では使わない（こちらの世界の影の地図が当たって、地面の色が変わって見えていた）
      const PR = inTr && this.personRef && (!tr.one || this.personStay) ? this.personRef() : null, pk = PR && PR.P ? { m: PR.P.matrix.clone(), a: PR.P.matrixAutoUpdate, v2: PR.P2 ? PR.P2.visible : false } : null;
      if (pk) { const P = PR.P; P.layers.enable(2); P.matrixAutoUpdate = false; P.matrix.copy(this.fullMat(this.stateOf(id), kk, _m3)).invert().premultiply(this.W.matrix).multiply(PR.base); P.matrixWorldNeedsUpdate = true; if (PR.P2) PR.P2.visible = false; }
      // 12/1：窓の中の絵に、行き先のページの文字と写真も描く（その世界に置いてあるものとして、窓ごしに見える）
      const jdx = !inTr && !tr && this.uiRef ? [this.k + 1, this.k - 1].find(j => j > 0 && PAGES[j] === id) : null;   // 止まっているあいだも、窓の向こうには次のページの文字と写真が置いてある
      const ug = jdx != null ? this.uiRef(jdx, true) : inTr && this.uiRef && this.uiIn() && tr.kF != null ? this.uiRef(id === tr.T ? tr.kT : tr.kF) : null, uk = ug ? { m: ug.matrix.clone(), v: ug.visible } : null;
      if (ug) { ug.traverse(o => o.layers.enable(2)); ug.visible = true; ug.matrix.copy(this.fullMat(this.stateOf(id), kk, _m3)).invert().premultiply(this.W.matrix); if (id === 11 && (inTr ? tr.F === 11 && tr.T === 12 : host === 12)) ug.matrix.multiply(_m2.makeTranslation(0, 2.4 * (inTr ? smooth((this.u ?? 0) / 0.3) : 1), 0));   /* 止まっているあいだも見出しはモニターの外（着いたあとで文字が戻ってこない） */ ug.matrixWorldNeedsUpdate = true; }   // 12/2 本人：12→13 では、輪のページの見出しは上へ動いて画面の外へ出ていく（戻るときは上から下りてくる）
      const sh = this.sun.castShadow;   /* 12/2 本人「着いた瞬間に急に影が出る」：窓の中の絵にも影を描く（着く前と着いたあとで見た目が変わらない）。影の地図はこの描画のたびに行き先の置き方で作り直される */
      camera.layers.set(2); scene.background = null; renderer.setRenderTarget(p.rt); renderer.clear(); renderer.render(scene, camera);
      renderer.setRenderTarget(prev); camera.layers.mask = mask; scene.background = bg; p.mesh.visible = true; this.sun.castShadow = sh;
      if (jdx != null) this.uiRef(jdx, false);
      if (ug) { ug.traverse(o => o.layers.disable(2)); ug.visible = uk.v; ug.matrix.copy(uk.m); ug.matrixWorldNeedsUpdate = true; }
      if (pk) { const P = PR.P; P.matrix.copy(pk.m); P.matrixAutoUpdate = pk.a; P.matrixWorldNeedsUpdate = true; if (PR.P2) PR.P2.visible = pk.v2; }
      this.homeM.color.copy(hc);
      if (scene.fog) { scene.fog.color.copy(fc); scene.fog.density = fd; }
      this.setP(id, pp ?? 0); if (p.hideP != null) this.setP(p.hideP, 1);
      this.W.matrix.copy(keepM); this.W.matrixWorldNeedsUpdate = true;
      // 空と光を戻す
      Object.assign(this.mood, mood); this.mood.topC.copy(keepC[0]); this.mood.horC.copy(keepC[1]); this.mood.landC.copy(keepC[2]); this.mood.seaC.copy(keepC[3]); this.mood.sunC.copy(keepC[4]);
      const D = this.dome.material.uniforms; D.top.value.copy(keepC[0]); D.hor.value.copy(keepC[1]); D.star.value = this._star ?? D.star.value;
      this.restoreLights = true;
    }
    if (this.restoreLights) { this.restoreLights = false; this.refreshMood(); }
  }
  /** 今のページ（つなぎの途中ならその進み）の空と光に戻す */
  refreshMood() { const tr = this.tr; if (tr && tr.t0 != null) { const u = clamp01((this.now - tr.t0) / tr.dur); this.frame(tr.rev ? 1 - u : u); } else this.frame(0); }
  makePortal(mesh, host, target, o = {}) { const mat = portalMat(); mat.uniforms.k.value = o.k0 || 0; mesh.material = mat; mesh.castShadow = false; if (o.top) mesh.renderOrder = 50; const p = { mesh, mat, host: [].concat(host), target, ...o }; this.portals.push(p); return p; }
}

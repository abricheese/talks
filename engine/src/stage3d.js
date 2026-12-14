// 投影ビューの空間。ページを1枚の板にせず、らせん状に並んだ「場所」をカメラが移動して見せる。
// 文字はHTML（CSS3D）なのでくっきり、背景・光・ループ図はWebGL。単位は px。
import * as THREE from "three";
import { CSS3DRenderer, CSS3DObject } from "three/examples/jsm/renderers/CSS3DRenderer.js";
import { scenes, N, deck, loopIds, el, FONT } from "./common.js";
import { Loop3D } from "./loop3d.js";

const PW = 1600, PH = 900;          // 1か所の大きさ
const R = 4600, STEP = 0.36, RISE = 230;
const VIEW = -0.22, TILT = 0.07;      // 斜め左・少し下から見る（奥行きが分かるように）

// 文字の幅（大きさ1pxあたり）。実際の字形で測る。字形がまだなら全角=1、半角=0.58で見積もる
const mctx = document.createElement("canvas").getContext("2d");
const units = (t, weight = 900) => {
  mctx.font = `${weight} 100px ${FONT}`;
  const w = mctx.measureText(t).width / 100;
  return (w > 0 ? w : [...t].reduce((n, c) => n + (/[ -~]/.test(c) ? 0.58 : 1), 0)) + [...t].length * 0.012;
};
// 見出しを入れる：1行に収まればその大きさ。収まらなければ2行にして、改行の位置はブラウザの
// 日本語の文節区切り（word-break: auto-phrase）と行の長さそろえ（text-wrap: balance）に任せる。
// これで「作ってみ／た」のような1文字だけの行が出ない。文言は変えない。
function fitTitle(h2, text, width, max, min) {
  h2.textContent = text;
  const one = width / units(text) * 0.97;
  if (one >= min) { h2.style.whiteSpace = "nowrap"; h2.style.fontSize = Math.floor(Math.min(max, one)) + "px"; return; }
  h2.style.whiteSpace = "normal";
  h2.style.fontSize = Math.floor(Math.min(max, width / (units(text) / 2 * 1.22))) + "px";
}
// 箇条の札：1行に収まる大きさに（下限より小さくなるなら折り返す）
function fitChip(li, text, width, max, min) {
  const one = (width - 76) / units(text, 700) * 0.97;
  li.style.whiteSpace = one >= min ? "nowrap" : "normal";
  li.style.fontSize = Math.floor(Math.max(min, Math.min(max, one))) + "px";
}
const ease = u => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);

export class Stage3D {
  constructor(host, { onReady } = {}) {
    this.host = host;
    this.k = 0;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    this.renderer.setClearColor("#05090f");
    this.renderer.domElement.className = "gl";
    this.css = new CSS3DRenderer();
    this.css.domElement.className = "css3d";
    host.append(this.renderer.domElement, this.css.domElement);

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2("#05090f", 0.000085);
    this.cssScene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(38, 16 / 9, 10, 60000);

    this.stations = scenes.map((s, i) => this.buildStation(s, i));
    this.buildBackdrop();
    // 字形が読み込めたら測り直す
    document.fonts && document.fonts.ready.then(() => this.fits.forEach(f => f()));

    this.loop = new Loop3D({ labelHeight: 0.2 });
    this.scene.add(this.loop.group);
    this.loopTarget = { pos: new THREE.Vector3(), scale: 0.001 };

    this.cam = { s: 0, d: 2000 };                 // 今のカメラ（らせんの上の位置 s と距離）
    this.from = null; this.t0 = 0;
    this.fitD = 2000;
    new ResizeObserver(() => this.resize()).observe(host);
    this.resize();
    this.go(0, true);
    const loop = now => { this.tick(now); this.raf = requestAnimationFrame(loop); };
    this.raf = requestAnimationFrame(loop);
    onReady && onReady();
  }

  pose(i) {
    const a = i * STEP;
    return { a, y: i * RISE, pos: new THREE.Vector3(R * Math.sin(a), i * RISE, -R * Math.cos(a)), rotY: -a };
  }

  buildStation(s, i) {
    const { pos, rotY } = this.pose(i);
    const group = new THREE.Group();
    group.position.copy(pos); group.rotation.y = rotY;
    this.cssScene.add(group);
    const kind = s.kind || "page";
    const hasLoop = loopIds(s).length > 0 && kind !== "loop";
    const cls = `st st-${kind}${hasLoop ? " has-loop" : ""}${s.photos && s.photos.length ? " has-photo" : ""}`;

    const back = el("div", { class: cls + " st-back" }, el("div", { class: "num", text: s.no }));
    let main, front;
    if (kind === "cover") {
      const [a, ...rest] = s.title.split(/\s+/);
      main = el("div", { class: cls + " st-main" },
        el("div", { class: "event", text: deck.event }),
        s.coverLines ? el("h1", {}, s.coverLines.map(t => el("span", { class: "big", style: "display:block", text: t }))) : el("h1", {}, el("span", { class: "big", text: a }), el("span", { class: "rest", text: rest.join(" ") })));
      front = el("div", { class: cls + " st-front" }, el("div", { class: "names" }, s.screen.map(n => el("span", {}, n.split(/(?=（)/).map(part => el("span", { style: "display:inline-block", text: part }))))));
    } else {
      const h2 = el("h2");
      const photo = s.photos && s.photos.length;
      const width = kind === "loop" ? 1500 : hasLoop ? 1000 : photo ? 760 : 1300;
      fitTitle(h2, s.title, width, 104, 72);
      this.fits = this.fits || [];
      this.fits.push(() => fitTitle(h2, s.title, width, 104, 72));
      main = el("div", { class: cls + " st-main" }, el("div", { class: "no", text: s.no }), h2);
      const chipW = hasLoop ? 820 : photo ? 760 : 1280;
      const many = s.screen.length > 3, cmax = many ? 38 : 50, cmin = many ? 30 : 36;
      front = el("div", { class: cls + " st-front" + (many ? " many" : "") }, el("ul", {}, s.screen.map((t, j) => { const li = el("li", { style: `--j:${j}` }, t); fitChip(li, t, chipW, cmax, cmin); (this.fits = this.fits || []).push(() => fitChip(li, t, chipW, cmax, cmin)); return li; })));
    }
    const layers = [[back, -340], [main, 0], [front, 130]];
    if (s.photos && s.photos.length) {
      const ph = el("div", { class: cls + " st-photo" }, s.photos.map(ph => el("img", { src: ph.src || ph, alt: "" })));
      layers.push([ph, -150]);
    }
    const objs = layers.map(([node, z]) => { const o = new CSS3DObject(node); o.position.z = z; group.add(o); return o; });

    // WebGL側：ガラス板と縁取り
    const glGroup = new THREE.Group();
    glGroup.position.copy(pos); glGroup.rotation.y = rotY;
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshBasicMaterial({ color: "#0f2430", transparent: true, opacity: 0.28, depthWrite: false }));
    glass.position.z = -40;
    const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(PW, PH)), new THREE.LineBasicMaterial({ color: "#7fe3c4", transparent: true, opacity: 0.15 }));
    edge.position.z = -40;
    glGroup.add(glass, edge);
    this.scene.add(glGroup);
    return { s, group, objs, nodes: layers.map(l => l[0]), glass, edge, hasLoop, kind };
  }

  buildBackdrop() {
    // 漂う粒
    const n = 2600, pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
    const c1 = new THREE.Color("#7fe3c4"), c2 = new THREE.Color("#9fb8ff"), c3 = new THREE.Color("#ffffff");
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, r = R * (0.35 + Math.random() * 1.4);
      pos.set([Math.sin(a) * r, -1500 + Math.random() * (N * RISE + 3000), -Math.cos(a) * r], i * 3);
      const c = [c1, c2, c3][i % 3]; col.set([c.r, c.g, c.b], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    this.dust = new THREE.Points(g, new THREE.PointsMaterial({ size: 7, vertexColors: true, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.scene.add(this.dust);

    // 場所どうしをつなぐ道
    const pts = [];
    for (let i = -1.5; i <= N + 0.5; i += 0.25) { const a = i * STEP; pts.push(new THREE.Vector3(R * 1.02 * Math.sin(a), i * RISE - PH * 0.62, -R * 1.02 * Math.cos(a))); }
    this.path = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(this.path, 600, 4, 6), new THREE.MeshBasicMaterial({ color: "#7fe3c4", transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.scene.add(tube);
    this.pulses = Array.from({ length: 6 }, (_, i) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(14, 12, 8), new THREE.MeshBasicMaterial({ color: "#ffc46b", transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending }));
      m.userData.o = i / 6; this.scene.add(m); return m;
    });

    // 足もとの格子
    const grid = new THREE.GridHelper(40000, 80, "#1e3b47", "#11232c");
    grid.position.y = -1600;
    grid.material.transparent = true; grid.material.opacity = 0.5;
    this.scene.add(grid);
  }

  resize() {
    const w = this.host.clientWidth || 1, h = this.host.clientHeight || 1;
    this.renderer.setSize(w, h, false);
    this.renderer.domElement.style.width = w + "px"; this.renderer.domElement.style.height = h + "px";
    this.css.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    const t = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    const m = 1.2;
    this.fitD = Math.max(PH * m / 2 / t, PW * m / 2 / (t * this.camera.aspect));
    this.host.classList.toggle("narrow", w / h < 1.2);
    if (!this.from) this.cam.d = this.fitD;
  }

  go(k, instant = false) {
    this.k = k;
    const p = this.pose(k);
    void p;
    this.from = instant ? null : { ...this.cam };
    this.to = { s: k };
    this.t0 = performance.now();
    if (instant) { this.cam.s = k; this.cam.d = this.fitD; }
    this.stations.forEach((st, i) => st.nodes.forEach(n => {
      n.classList.toggle("on", i === k);
      n.classList.toggle("past", i < k);
    }));

    // ループ図の置き場所
    const s = scenes[k], st = this.stations[k];
    this.loop.setActive(loopIds(s));
    if (st.kind === "loop") this.placeLoop(k, new THREE.Vector3(0, -120, 60), 235);
    else if (st.hasLoop) this.placeLoop(k, new THREE.Vector3(PW / 2 - 240, -90, 90), 150);
    else this.placeLoop(k, new THREE.Vector3(0, -40, -600), 0.001);
    if (instant) { this.loop.group.position.copy(this.loopTarget.pos); this.loop.group.scale.setScalar(Math.max(0.001, this.loopTarget.scale)); }
    if (this.camObj) this.placeCam();
  }

  placeLoop(k, local, scale) {
    const st = this.stations[k];
    st.group.updateMatrixWorld(true);
    this.loopTarget.pos.copy(local).applyMatrix4(st.group.matrixWorld);
    this.loopTarget.scale = scale;
    this.loopTarget.rotY = st.group.rotation.y;
  }

  // 登壇している姿（カメラ映像）を空間に置く
  setVideo(video) {
    if (this.camObj) { this.camObj.parent.remove(this.camObj); this.camObj = null; }
    if (!video) return;
    const box = el("div", { class: "cam3d" }); box.append(video);
    this.camObj = new CSS3DObject(box);
    this.cssScene.add(this.camObj);
    this.placeCam();
  }
  placeCam() {
    const st = this.stations[this.k];
    st.group.updateMatrixWorld(true);
    this.camObj.position.copy(new THREE.Vector3(-PW / 2 + 160, -PH / 2 + 120, 260).applyMatrix4(st.group.matrixWorld));
    this.camObj.rotation.y = st.group.rotation.y + 0.18;
  }

  tick(now) {
    const dt = Math.min(0.1, ((now - (this.last || now)) / 1000)); this.last = now;
    const k6 = 1 - Math.exp(-dt * 6);   // 毎秒の速さに合わせた追従（重い端末でも同じ時間で着く）
    // カメラ：らせんに沿って回り込みながら移る（途中で少し引く）
    if (this.from) {
      const u = Math.min(1, (now - this.t0) / 1500), e = ease(u);
      this.cam.s = this.from.s + (this.to.s - this.from.s) * e;
      const dist = Math.abs(this.to.s - this.from.s);
      this.cam.d = this.fitD + Math.sin(Math.PI * e) * Math.min(1.6, dist) * 700;
      if (u >= 1) { this.from = null; this.cam.d = this.fitD; }
    } else this.cam.d += (this.fitD - this.cam.d) * k6;

    const t = now / 1000;
    const a = this.cam.s * STEP, y = this.cam.s * RISE;
    const P = new THREE.Vector3(R * Math.sin(a), y, -R * Math.cos(a));
    const n = new THREE.Vector3(-Math.sin(a), 0, Math.cos(a)), r = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
    const th = VIEW + Math.sin(t * 0.21) * 0.035, ph = TILT + Math.sin(t * 0.17) * 0.02, d = this.cam.d + Math.sin(t * 0.13) * 40;
    this.camera.position.copy(P).addScaledVector(n, d * Math.cos(th) * Math.cos(ph)).addScaledVector(r, d * Math.sin(th)).add(new THREE.Vector3(0, d * Math.sin(ph), 0));
    this.camera.lookAt(P.addScaledVector(r, -60));

    // ループ図
    const L = this.loop.group;
    L.position.lerp(this.loopTarget.pos, k6);
    const sc = L.scale.x + (this.loopTarget.scale - L.scale.x) * k6;
    L.scale.setScalar(Math.max(0.001, sc));
    L.rotation.y = this.loopTarget.rotY || 0;
    this.loop.spin.rotation.z = -t * 0.08;
    this.loop.fade = Math.min(1, sc / 100);
    this.loop.tick(now);

    // 今の場所を光らせる
    this.stations.forEach((st, i) => {
      const on = i === this.k;
      st.edge.material.opacity += ((on ? 0.55 : 0.22) - st.edge.material.opacity) * k6;
      st.glass.material.opacity += ((on ? 0.42 : 0.2) - st.glass.material.opacity) * k6;
    });
    // 道を今の場所へ流れる光
    const target = (this.k + 1.5) / (N + 2);
    this.pulses.forEach(p => {
      const u = Math.max(0, target - 0.04 + ((p.userData.o + t * 0.15) % 1) * 0.04);
      p.position.copy(this.path.getPointAt(Math.min(1, u)));
    });
    this.dust.rotation.y = t * 0.004;

    this.renderer.render(this.scene, this.camera);
    this.css.render(this.cssScene, this.camera);
  }
}

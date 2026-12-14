// 録画の再体験：投影の Mac で撮った録画（動画＋JSON）を、参加者のページの3D空間で再生する。
// 動画は「上半分：カメラ／下半分：切り抜きの濃さ」。登壇者の姿を舞台に立たせ、
// ページの切り替えと手の押しのけを録画の時刻に合わせて動かす。
import * as THREE from "three";

/** 録画の読み込み。json: オブジェクト、video: URL か File */
export async function loadRecording({ jsonUrl, files }) {
  if (files && files.length) {
    const list = [...files];
    const jf = list.find(f => /\.json$/i.test(f.name));
    const vf = list.find(f => /\.(webm|mp4)$/i.test(f.name));
    if (!jf || !vf) throw new Error("動画（.webm）と記録（.json）の2つを一緒に選んでください");
    return { log: JSON.parse(await jf.text()), src: URL.createObjectURL(vf) };
  }
  const r = await fetch(jsonUrl, { cache: "no-cache" });
  if (!r.ok) throw new Error("録画の記録を読めませんでした（" + r.status + "）");
  const log = await r.json();
  return { log, src: new URL(log.video, new URL(jsonUrl, location.href)).href };
}

export class Replay {
  constructor(explore, { log, src }) {
    this.ex = explore; this.log = log;
    const v = this.video = document.createElement("video");
    v.src = src; v.playsInline = true; v.preload = "auto"; v.crossOrigin = "anonymous";
    // MediaRecorder の webm は長さが入っておらず、そのままだと好きな位置に飛べない。
    // 一度うんと先へ飛ばして長さを確定させてから、頭に戻す。
    this.ready = new Promise(res => {
      v.addEventListener("loadedmetadata", () => {
        if (isFinite(v.duration)) return res();
        const done = () => { if (!isFinite(v.duration)) return; v.removeEventListener("durationchange", done); v.currentTime = 0; res(); };
        v.addEventListener("durationchange", done);
        v.currentTime = 1e101;
      }, { once: true });
      setTimeout(res, 8000);
    });
    const tex = new THREE.VideoTexture(v); tex.colorSpace = THREE.SRGBColorSpace;
    this.tex = tex;
    const mat = new THREE.ShaderMaterial({
      uniforms: { uVideo: { value: tex }, uOn: { value: 0 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `
        uniform sampler2D uVideo; uniform float uOn; varying vec2 vUv;
        void main(){
          vec2 uv = vUv;   // 生のときと同じく鏡にしない
          float m = texture2D(uVideo, vec2(uv.x, uv.y * 0.5)).r;
          float a = smoothstep(0.42, 0.7, m) * uOn;
          if (a < 0.01) discard;
          vec3 c = texture2D(uVideo, vec2(uv.x, 0.5 + uv.y * 0.5)).rgb;
          float edge = smoothstep(0.42, 0.55, m) * (1.0 - smoothstep(0.55, 0.8, m));
          c = mix(c, vec3(0.5, 0.89, 0.77), edge * 0.35);
          gl_FragColor = vec4(c, a);
          #include <colorspace_fragment>
        }`,
      transparent: true, depthWrite: false,
    });
    this.mat = mat;
    const f = log.frame || { x: 0, y: 1.32, h: 1.15, z: 0.05 };
    const [w, h] = log.size || [16, 9];
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
    this.mesh.scale.set(f.h * w / h, f.h, 1); this.mesh.position.set(f.x, f.y, f.z); this.mesh.renderOrder = 5;
    explore.setPerson(this.mesh);
    // 手の印（小さな光）
    this.dots = [0, 1, 2, 3].map(() => {
      const d = new THREE.Mesh(new THREE.SphereGeometry(0.025, 12, 8), new THREE.MeshBasicMaterial({ color: 0x7fe3c4, transparent: true, opacity: 0.85 }));
      d.visible = false; explore.world.root.add(d); return d;
    });
    this.k = -1; this.hi = 0;
    const prev = explore.onFrame;
    explore.onFrame = now => { prev && prev(now); this.update(); };
  }

  get duration() { return this.video.duration && isFinite(this.video.duration) ? this.video.duration : this.log.duration || 0; }

  pageAt(t) {
    let k = this.log.pages[0] ? this.log.pages[0].k : 0;
    for (const p of this.log.pages) { if (p.t <= t) k = p.k; else break; }
    return k;
  }

  handsAt(t) {
    const hs = this.log.hands; if (!hs.length) return null;
    // 少しずつ進むので、前回の位置から探す
    let i = Math.min(this.hi, hs.length - 1);
    if (hs[i].t > t) i = 0;
    while (i + 1 < hs.length && hs[i + 1].t <= t) i++;
    this.hi = i;
    return t - hs[i].t < 0.4 && hs[i].t <= t ? hs[i] : null;
  }

  update() {
    const v = this.video, t = v.currentTime;
    if (v.readyState >= 2) this.mat.uniforms.uOn.value = Math.min(1, this.mat.uniforms.uOn.value + 0.05);
    const k = this.pageAt(t);
    if (k !== this.k) { const jump = this.k < 0 || Math.abs(k - this.k) > 1 || this.seeking; this.ex.go(k, jump); this.k = k; this.onPage && this.onPage(k); }
    this.seeking = false;
    const h = this.handsAt(t), pts = h && h.p, root = this.ex.world.root, w = this.ex.world;
    w.pushers = pts ? pts.map(a => ({ p: root.localToWorld(new THREE.Vector3(a[0], a[1], a[2])), r: 0.28 })) : [];
    // 指している向き（本番と同じく、当たった文字が大きくなり、当たった点にポインター）
    w.pointers = h && h.r ? h.r.map(r => ({ o: new THREE.Vector3(r[0], r[1], r[2]), d: new THREE.Vector3(r[3], r[4], r[5]).normalize() })) : [];
    // 払っている手元のキラキラ（記録1つにつき1回だけ）
    if (h && h.s && h !== this.lastSw && w.sparkle) { this.lastSw = h; for (let i = 0; i < 4; i++) w.sparkle(new THREE.Vector3(h.s[0], h.s[1], h.s[2]), h.s[3]); }
    this.dots.forEach((d, i) => { const a = pts && pts[i]; d.visible = !!a; if (a) d.position.set(a[0], a[1], a[2]); });
  }

  seek(t) { this.seeking = true; this.video.currentTime = Math.max(0, Math.min(this.duration, t)); }
  play() { return this.video.play(); }
  pause() { this.video.pause(); }
}

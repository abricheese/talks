// 12/1 本人「カメラの位置は会場で変わる。それに応じてうまいこと合わせられたりしないかな」：
// 会場での位置合わせ（Mac の投影ページで動く）。Aura の右手の人差し指の先と、Mac のカメラに映った同じ指先を、
// 指を止めたときに組にして集め、6か所そろったら本物のカメラの場所を求める（Mac は何も押さなくてよい）
import * as THREE from "three";
import { FilesetResolver, HandLandmarker } from "@mediapipe/tasks-vision";
import { fitMatrix, solveCamGeo } from "./camfit.js";

const BASE = new URL("vendor/mediapipe/", document.baseURI).href;
const NEED = 6, GAP = 0.15, HOLD = 450;   // 6か所、15cm 以上離して、0.45秒止める

let landP = null;
function lander() {
  landP = landP || (async () => {
    const files = await FilesetResolver.forVisionTasks(BASE.replace(/\/$/, ""));
    const make = delegate => HandLandmarker.createFromOptions(files, { baseOptions: { modelAssetPath: BASE + "hand_landmarker.task", delegate }, runningMode: "VIDEO", numHands: 2 });
    try { return await make("GPU"); } catch { return await make("CPU"); }
  })();
  return landP;
}
const spread = (arr, key) => { if (!arr.length) return Infinity; let m = 0; const a = arr[0][key]; for (const x of arr) m = Math.max(m, Math.hypot(...x[key].map((v, i) => v - a[i]))); return m; };

/** video: カメラ、frame(): 合成の板の置き方 {x,y,h,z}、onMsg(text)、onDone({ g, errDeg }) */
export function createCamCal({ video, frame, onMsg, onDone }) {
  let on = false, land = null, samples = [], aura = [], cam = [], lastT = -1, raf = 0, sx = null, curG = null;
  const tell = t => onMsg && onMsg(t);
  const say = () => tell(on ? `カメラの位置合わせ ${samples.length}/${NEED}：右手の人差し指を伸ばして、場所を変えながら1秒ずつ止めてください` : "");
  function loop() {
    if (!on) return;
    if (land && video && video.readyState >= 2 && video.currentTime !== lastT) {
      lastT = video.currentTime;
      try {
        const r = land.detectForVideo(video, performance.now());
        // カメラは本人と向き合うので、本人の右手は「Left」と判定される（左右を写したまま）。1本だけならそれを使う
        let i = (r.handedness || []).findIndex(h => h[0] && h[0].categoryName === "Left");
        if (i < 0 && r.landmarks && r.landmarks.length === 1) i = 0;
        if (i >= 0 && r.landmarks[i]) { const p = r.landmarks[i][8]; cam.push({ t: performance.now(), v: [p.x, p.y] }); }
      } catch (e) { console.warn("手の検出に失敗", e); }
    }
    const t = performance.now();
    aura = aura.filter(a => t - a.t < HOLD); cam = cam.filter(a => t - a.t < HOLD);
    if (aura.length >= 4 && cam.length >= 4 && spread(aura, "L") < 0.015 && spread(cam, "v") < 0.012) {
      const L = aura[aura.length - 1].L, v = cam[cam.length - 1].v;
      if (samples.every(s => Math.hypot(...s.L.map((x, j) => x - L[j])) > GAP)) {
        const f = frame(), a = (video.videoWidth || 16) / (video.videoHeight || 9);
        const B = [f.x + (v[0] - 0.5) * f.h * a, f.y + (0.5 - v[1]) * f.h, f.z];
        samples.push({ L, B }); aura = []; cam = []; say();
        if (samples.length >= NEED) {
          const res = solveCamGeo(samples, sx, curG || undefined);
          on = false; tell(""); onDone && onDone(res); return;
        }
      }
    }
    raf = requestAnimationFrame(loop);
  }
  return {
    get on() { return on; },
    async start() {
      if (on) return; if (!video) { tell("カメラを入れてから位置合わせをしてください"); setTimeout(() => tell(""), 4000); return; }
      on = true; samples = []; aura = []; cam = []; tell("カメラの位置合わせを準備しています");
      try { land = await lander(); } catch (e) { on = false; tell("手の検出を読み込めませんでした"); setTimeout(() => tell(""), 4000); return; }
      say(); loop();
    },
    stop() { on = false; cancelAnimationFrame(raf); tell(""); },
    /** Aura から届いた頭と手（舞台の座標）。右手の人差し指の先を、空間に掛ける前の座標に戻して覚える */
    pose(m) {
      if (!on || !m.hands) return;
      const pts = m.hands[1]; if (!Array.isArray(pts) || pts.length < 9) return;
      if (Number.isFinite(m.sx)) sx = m.sx; if (sx == null) return;
      curG = m.g || null;
      const L = new THREE.Vector3(pts[6], pts[7], pts[8]).applyMatrix4(fitMatrix(curG, sx).M).toArray();
      aura.push({ t: performance.now(), L });
    },
  };
}

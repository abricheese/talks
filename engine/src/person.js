// 天気予報のような合成：Mac のカメラから登壇者だけを切り抜いて、舞台の原点（登壇者の立ち位置）に立たせる。
// グリーンバックなしで、MediaPipe の人物切り抜き（selfie_segmenter）を使う。ファイルは vendor/mediapipe に同梱。
// 読み込めない・動かないときは null を返し、呼ぶ側で姿を出さない。
import * as THREE from "three";
import { FilesetResolver, ImageSegmenter } from "@mediapipe/tasks-vision";
import { store } from "./common.js";
import { SPOT, PERSON_TWEAK, personAdj, frustumAt, spotX } from "./stand.js";

const BASE = new URL("vendor/mediapipe/", document.baseURI).href;
const MW = 256, MH = 144;          // 切り抜きにかける大きさ（軽くするため小さく）

let segmenterP = null, SEGF = null;
/** 1つのHTMLに入れた版：切り抜きの作り方を外から渡す */
export function setSegmenter(f) { SEGF = f; }
function segmenter() {
  if (SEGF) { segmenterP = segmenterP || SEGF(); return segmenterP; }
  segmenterP = segmenterP || (async () => {
    const files = await FilesetResolver.forVisionTasks(BASE.replace(/\/$/, ""));
    const make = delegate => ImageSegmenter.createFromOptions(files, {
      baseOptions: { modelAssetPath: BASE + "selfie_segmenter.tflite", delegate },
      runningMode: "VIDEO", outputCategoryMask: false, outputConfidenceMasks: true,
    });
    try { return await make("GPU"); } catch { return await make("CPU"); }
  })();
  return segmenterP;
}

/** 姿の置き方。登壇当日にカメラの位置で合わせられるよう、発表者画面から変えられる */
// 板の大きさは「Mac のカメラが登壇者の立っている距離で写している範囲」（実物の大きさ）。
// 演台のカメラ（高さ約1.15m、登壇者まで約1.8m、縦の画角約42°）で 縦1.4m。Aura で立つ位置（SPOT）と同じ奥行きに置くので、
// Aura で指した文字と、合成された姿が指す文字がそろう。当日はカメラの位置に合わせて発表者画面から直す
export function personFrame() {
  // 12/1：下はしを画面の下はしにぴったり合わせる（どのページ・どの画面の形でも）。左右は左はしからの余白（stand.js の spotX）。
  // 発表者画面のボタン：左右（dx）と大きさ（h）はそのまま足す。上下は「下はしからのずれ」（oy、ふだん 0）。前の版の y は使わない
  const a = personAdj(store), dx = Number.isFinite(a.dx) ? a.dx : 0, oy = Number.isFinite(a.oy) ? Math.max(-0.4, Math.min(0.4, a.oy)) : 0;
  const h = (Number.isFinite(a.h) ? a.h : 1.4) * PERSON_TWEAK.s, fr = frustumAt(SPOT.z);
  return { x: spotX(dx), dx, oy, y: fr.bottom + h / 2 + oy, h, z: SPOT.z };
}

/**
 * video（再生中のカメラ）から切り抜いた姿の板を作る。
 * 戻り値 { mesh, maskCanvas, stop, setFrame } / 失敗したら null
 */
export async function makePerson(video, { onStats } = {}) {
  let seg;
  try { seg = await segmenter(); } catch (e) { console.warn("切り抜きを読み込めませんでした", e); return null; }

  const small = document.createElement("canvas"); small.width = MW; small.height = MH;
  const sctx = small.getContext("2d", { willReadFrequently: false });
  // 切り抜きの濃さ（録画にも使う）
  const maskCanvas = document.createElement("canvas"); maskCanvas.width = MW; maskCanvas.height = MH;
  const mctx = maskCanvas.getContext("2d");
  const maskImg = mctx.createImageData(MW, MH);
  const maskData = new Uint8Array(MW * MH);
  const maskTex = new THREE.DataTexture(maskData, MW, MH, THREE.RedFormat, THREE.UnsignedByteType);
  maskTex.magFilter = THREE.LinearFilter; maskTex.minFilter = THREE.LinearFilter; maskTex.flipY = true; maskTex.needsUpdate = true;
  const vtex = new THREE.VideoTexture(video); vtex.colorSpace = THREE.SRGBColorSpace;

  const mat = new THREE.ShaderMaterial({
    uniforms: { uVideo: { value: vtex }, uMask: { value: maskTex }, uCrop: { value: new THREE.Vector4(0, 0, 1, 1) }, uOn: { value: 0 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      uniform sampler2D uVideo, uMask; uniform vec4 uCrop; uniform float uOn; varying vec2 vUv;
      void main(){
        vec2 uv = vUv;   // 鏡にしない（客席から見た向きのまま。空間の文字と左右がそろう）
        uv = uCrop.xy + uv * uCrop.zw;
        float m = texture2D(uMask, uv).r;
        float a = smoothstep(0.42, 0.7, m) * uOn;
        if (a < 0.01) discard;
        vec3 c = texture2D(uVideo, uv).rgb;
        // 縁にうっすら青緑の光（空間に立っている感じ）
        float edge = smoothstep(0.42, 0.55, m) * (1.0 - smoothstep(0.55, 0.8, m));
        c = mix(c, vec3(0.5, 0.89, 0.77), edge * 0.35);
        gl_FragColor = vec4(c, a);
        #include <colorspace_fragment>
      }`,
    transparent: true, depthWrite: false,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
  mesh.renderOrder = 5;

  function setFrame(f = personFrame()) {
    const a = (video.videoWidth || 16) / (video.videoHeight || 9);
    mesh.scale.set(f.h * a, f.h, 1);
    mesh.position.set(f.x, f.y, f.z);
    mesh.userData.foot = f.h / 2; mesh.userData.oy = f.oy || 0;   // 下はしは ScreenView が毎コマ画面の下に合わせる
  }
  video.addEventListener("loadedmetadata", () => setFrame());
  setFrame();

  let running = true, last = -1, frames = 0, t0 = performance.now();
  const loop = () => {
    if (!running) return;
    if (video.readyState >= 2 && video.currentTime !== last) {
      last = video.currentTime;
      sctx.drawImage(video, 0, 0, MW, MH);
      try {
        const r = seg.segmentForVideo(small, performance.now());
        const m = r.confidenceMasks && r.confidenceMasks[0];
        if (m) {
          const f = m.getAsFloat32Array();
          for (let i = 0; i < f.length; i++) { const v = (f[i] * 255) | 0; maskData[i] = v; maskImg.data[i * 4 + 3] = v; maskImg.data[i * 4] = maskImg.data[i * 4 + 1] = maskImg.data[i * 4 + 2] = 255; }
          maskTex.needsUpdate = true; mctx.putImageData(maskImg, 0, 0);
          mat.uniforms.uOn.value = Math.min(1, mat.uniforms.uOn.value + 0.08);
          m.close && m.close();
        }
        r.close && r.close();
        frames++;
      } catch (e) { console.warn("切り抜きに失敗", e); }
      if (onStats && performance.now() - t0 > 2000) { onStats({ fps: frames / ((performance.now() - t0) / 1000) }); frames = 0; t0 = performance.now(); }
    }
    video.requestVideoFrameCallback ? video.requestVideoFrameCallback(loop) : requestAnimationFrame(loop);
  };
  loop();
  return { mesh, maskCanvas, setFrame, stop() { running = false; vtex.dispose(); maskTex.dispose(); } };
}

// 見た目。12/1 本人「アニメっぽすぎる。3D空間に見えるように」：光と影のある立体（clay）が標準。?look=flat で前の平らな切り絵、?look=toon でアニメ＋立体
import * as THREE from "three";
export const LOOK = (() => {
  try { const v = new URLSearchParams(location.search).get("look"); return v === "toon" || v === "clay" ? v : "flat"; } catch { return "flat"; }
})();
export const DEEP = LOOK !== "flat";
/** 板の厚み（m） */
export const SLAB = LOOK === "clay" ? 0.09 : 0.06;
/** 別のページを開くときに、同じ見た目の案を引き継ぐ */
export function withLook(url) {
  if (!DEEP) return url;
  const u = new URL(url, location.href); u.searchParams.set("look", LOOK);
  return u.pathname.split("/").pop() + u.search + u.hash;
}
let grad = null;
function toonGrad() {
  if (grad) return grad;
  const d = new Uint8Array([105, 175, 255]);
  grad = new THREE.DataTexture(d, 3, 1, THREE.RedFormat);
  grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.generateMipmaps = false; grad.needsUpdate = true;
  return grad;
}
/** 光の当たる材質（DEEP のときだけ使う） */
export function litMaterial(o) {
  if (LOOK === "toon") return new THREE.MeshToonMaterial({ ...o, gradientMap: toonGrad() });
  return new THREE.MeshStandardMaterial({ ...o, roughness: 0.82, metalness: 0.0 });
}
/** 舞台に光と影を足す */
export function addLights(scene) {
  const hemi = new THREE.HemisphereLight("#ffffff", LOOK === "clay" ? "#6a5a50" : "#8a8aa0", LOOK === "clay" ? 1.5 : 1.7);
  const sun = new THREE.DirectionalLight("#fff7ea", LOOK === "clay" ? 2.6 : 2.3);
  sun.position.set(-4, 7, 6); sun.target.position.set(0, 1, -3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const c = sun.shadow.camera; c.left = -9; c.right = 9; c.top = 7; c.bottom = -5; c.near = 0.5; c.far = 30;
  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02; sun.shadow.radius = LOOK === "clay" ? 5 : 2;
  scene.add(hemi, sun, sun.target);
  return { hemi, sun };
}
export function shadowRenderer(r) {
  if (!DEEP) return;
  r.shadowMap.enabled = true;
  r.shadowMap.type = LOOK === "clay" ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
}

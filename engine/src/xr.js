// Aura（Android XR の Chrome）で空間に入る。
// 右手でつまむ：次のページ / 左手でつまむ：前のページ / 握る（squeeze）：今向いている方向に置き直す
import * as THREE from "three";

const JOINTS = ["wrist", "thumb-tip", "index-finger-tip", "middle-finger-tip", "ring-finger-tip", "pinky-finger-tip"];

// 使える空間表示の種類と、使えないときの理由
export async function xrSupport() {
  const policy = document.permissionsPolicy || document.featurePolicy;
  const framed = window.top !== window;
  if (policy && policy.allowsFeature && !policy.allowsFeature("xr-spatial-tracking"))
    return { mode: null, reason: framed ? "このページの枠（claude.ai）が空間表示を許可していません" : "このページでは空間表示が許可されていません" };
  if (!navigator.xr) return { mode: null, reason: window.isSecureContext ? "このブラウザはWebXRに対応していません" : "https で開かないと空間表示は使えません" };
  let blocked = false;
  for (const mode of ["immersive-ar", "immersive-vr"]) {
    try { if (await navigator.xr.isSessionSupported(mode)) return { mode, reason: "" }; } catch { blocked = true; }
  }
  return { mode: null, reason: blocked && framed ? "このページの枠（claude.ai）が空間表示を止めています" : "この端末では空間表示が使えません" };
}

export async function enterXR(world, { mode, onStep, onPose, onEnd }) {
  const session = await navigator.xr.requestSession(mode, { optionalFeatures: ["hand-tracking", "local-floor"] });
  const r = world.renderer;
  r.xr.setReferenceSpaceType("local");
  await r.xr.setSession(session);
  let recenter = true, lastSend = 0;
  const inv = new THREE.Matrix4(), m = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3();

  session.addEventListener("select", e => onStep(e.inputSource && e.inputSource.handedness === "left" ? -1 : 1));
  session.addEventListener("squeeze", () => { recenter = true; });
  session.addEventListener("end", () => { r.setAnimationLoop(null); onEnd && onEnd(); });

  r.setAnimationLoop((now, frame) => {
    const ref = r.xr.getReferenceSpace();
    const viewer = frame && frame.getViewerPose(ref);
    if (viewer) {
      m.fromArray(viewer.transform.matrix);
      if (recenter) {
        m.decompose(p, q, s);
        const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(q);
        world.root.position.copy(p);
        world.root.rotation.set(0, Math.atan2(-fwd.x, -fwd.z), 0);
        world.root.updateMatrixWorld(true);
        recenter = false;
      }
      // 登壇モードのカンペは頭の向き（左右だけ）にゆっくりついてくる
      if (world.mode === "talk") {
        m.decompose(p, q, s);
        const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(q);
        const yaw = Math.atan2(-fwd.x, -fwd.z) - world.root.rotation.y;
        world.hud.rotation.y += (yaw - world.hud.rotation.y) * 0.04;
        world.hud.position.lerp(world.root.worldToLocal(p.clone()), 0.04);
      }
      // ミラー用に、頭と手の位置を root 基準で 30回/秒 送る
      if (now - lastSend > 33) {
        lastSend = now;
        inv.copy(world.root.matrixWorld).invert();
        const local = new THREE.Matrix4().multiplyMatrices(inv, m);
        local.decompose(p, q, s);
        const hands = [];
        for (const src of session.inputSources) {
          if (!src.hand) continue;
          const pts = [];
          for (const name of JOINTS) {
            const jp = frame.getJointPose(src.hand.get(name), ref);
            if (!jp) { pts.length = 0; break; }
            const v = new THREE.Vector3(jp.transform.position.x, jp.transform.position.y, jp.transform.position.z).applyMatrix4(inv);
            pts.push(+v.x.toFixed(3), +v.y.toFixed(3), +v.z.toFixed(3));
          }
          if (pts.length) hands[src.handedness === "left" ? 0 : 1] = pts;
        }
        onPose({ p: p.toArray().map(n => +n.toFixed(3)), q: q.toArray().map(n => +n.toFixed(4)), hands, mode: world.mode });
      }
    }
    world.tick(now);
    r.render(world.scene, world.camera);
  });
  return session;
}

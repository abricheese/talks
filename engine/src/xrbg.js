// 空間（Aura など）の中で、背景の世界を出す／消すの切り替え（12/2 本人「背景のオンオフ。パススルーとVRを切り替える」）。
//   あり：背景の世界を描く。MR のセッションでは、現実の映像が透けないように空の色の大きな球で覆う（VR と同じ見え方）
//   なし：背景の世界を描かない。MR では現実がそのまま見える（文字と写真だけが浮かぶ）
// 切り替えはパッと変えない：目の前を一度うす暗く閉じてから入れ替え、また開く（合わせて約0.8秒）
import * as THREE from "three";

const smooth = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const DARK = "#05090f", D = 400;

/** 文字の板を半透明でなくするか：?solid / ?solid=1 でくっきり、?solid=0 で半透明。なければ前に選んだもの（なければ半透明） */
export function solidStart() {
  const q = new URLSearchParams(location.search);
  if (q.has("solid")) return q.get("solid") !== "0";
  try { return localStorage.getItem("xrk26-ui-solid") === "1"; } catch { return false; }
}
export function solidSave(on) { try { localStorage.setItem("xrk26-ui-solid", on ? "1" : "0"); } catch {} }
/** 入る前のボタン。板は作り直しになるので、選んだらページを読み直す */
export function solidButton(el, on) {
  if (!el) return;
  el.textContent = "文字の板：" + (on ? "くっきり（録画・ミラー向き）" : "半透明");
  el.addEventListener("click", () => { solidSave(!on); const u = new URL(location.href); u.searchParams.delete("solid"); location.replace(u.href); });
}

/** はじめの状態：?bg / ?bg=1 であり、?bg=0 でなし。なければ前に選んだもの、それもなければ def */
export function bgStart(key, def) {
  const q = new URLSearchParams(location.search);
  if (q.has("bg")) return q.get("bg") !== "0";
  try { const v = localStorage.getItem(key); if (v === "1" || v === "0") return v === "1"; } catch {}
  return def;
}
export function bgSave(key, on) { try { localStorage.setItem(key, on ? "1" : "0"); } catch {} }

/** apply(on, ar)：世界の出し消し。color()：いまの空の色（THREE.Color） */
export function makeXrBg({ scene, apply, color }) {
  const mk = (r, o) => new THREE.Mesh(new THREE.SphereGeometry(r, 32, 16), new THREE.MeshBasicMaterial({ color: DARK, side: THREE.BackSide, fog: false, depthWrite: false, depthTest: false, toneMapped: false, ...o }));
  const back = mk(60, {}), veil = mk(0.25, { transparent: true, opacity: 0 });
  back.renderOrder = -1000; veil.renderOrder = 10000; back.visible = veil.visible = false; back.frustumCulled = veil.frustumCulled = false;
  scene.add(back, veil);
  let on = true, ar = false, active = false, t0 = null, pending = null, onChange = null;
  const commit = () => { apply(on, ar); back.visible = active && ar && on; if (onChange) onChange(on); };
  return {
    get on() { return on; },
    set onChange(f) { onChange = f; },
    start(isAr, startOn) { ar = isAr; active = true; on = startOn; t0 = null; pending = null; commit(); },
    stop() { active = false; back.visible = veil.visible = false; t0 = null; pending = null; },
    toggle(now) { if (!active || t0 != null) return false; pending = !on; t0 = now; return true; },
    /** 板に映す絵などを別のカメラで描くあいだは、覆いを外す */
    hide(h) { if (h) { this._v = [back.visible, veil.visible]; back.visible = veil.visible = false; } else if (this._v) { back.visible = this._v[0]; veil.visible = this._v[1]; } },
    tick(now, head) {
      if (!active) return;
      back.position.copy(head); veil.position.copy(head);
      const c = color && color(); if (c) back.material.color.copy(c);
      if (t0 == null) return;
      const u = (now - t0) / D;
      if (u >= 1 && pending != null) { on = pending; pending = null; commit(); }
      veil.visible = u < 2; veil.material.opacity = u < 1 ? smooth(u) : smooth(2 - u);
      if (u >= 2) t0 = null;
    },
  };
}

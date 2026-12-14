import * as THREE from "three";
import { OneWorld } from "../oneworld.js";
const ow = new OneWorld(new THREE.Group(), { quality: "low" });
ow.setView({ aspect: 16 / 9 });
console.log("anchors", Object.keys(ow.A).length, "uiAll", ow.uiAll, ow.personStay, "pages", ow.pages.join(","));
globalThis.__OW = ow; globalThis.__W = ow; export { ow };
const n = ow.pages.length, errs = [];
for (let k = 1; k < n; k++) for (const dir of [1, -1]) {
  const from = dir > 0 ? k - 1 : k, to = dir > 0 ? k : k - 1;
  try { ow.go(from, { instant: true }); ow._go(to); for (let i = 0; i <= 20; i++) { ow.frame(dir > 0 ? i / 20 : 1 - i / 20); for (let j = 0; j < n; j++) { ow.uiAlpha(j); ow.uiPose(j); } ow.idles.forEach(f => f(i * 0.1, ow)); } ow.finish && ow.finish(); }
  catch (e) { errs.push(`${from}->${to} (${ow.pages[from]}>${ow.pages[to]}): ${e.message} @ ${e.stack.split("\n")[1]}`); }
}
console.log("transitions ok", 2 * (n - 1) - errs.length, "errors", errs.length); errs.forEach(e => console.log(e));

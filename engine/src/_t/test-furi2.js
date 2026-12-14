import * as THREE from "three";
import { buildWorld } from "../owbuild.js";
import { grp } from "../owkit.js";
const w = { W: new THREE.Group(), A: {}, FX: {}, items: {}, idles: [], lods: [], places: [], pres: {}, lazy: {}, scans: [], scanLater: [], carry: new THREE.Group(), hx: hz => -0.77 * 16 / 9 * Math.tan(19 * Math.PI / 180) * (6 - hz), view: { aspect: 16 / 9 }, pages: [0, 1, 26, 4, 5, 30, 50, 33, 34, 35, 41, 51, 52, 53, 54, 55, 56] };
w.place = (x, y, z, yaw = 0, o = {}) => { const g = grp(w.W, x, y, z, yaw * Math.PI / 180); w.places.push({ g, ...o }); return g; };
w.item = (id, o, d = 0, f = null) => { (w.items[id] || (w.items[id] = [])).push({ o, d, f }); return o; };
const P = new Proxy(w, { get: (t, k) => k in t ? t[k] : (typeof k === "string" && !/^then$/.test(k) ? (t[k] = []) : undefined) });
try { buildWorld(P); } catch (e) { console.log("ERR", e.stack.split("\n").slice(0, 4).join(" | ")); }
console.log("anchors", Object.keys(w.A).join(","), "uiAll", w.uiAll, w.personStay);
globalThis.__W = w; export { w };

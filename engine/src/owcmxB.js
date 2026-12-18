// 12/19 版 05〜08（場所 80〜83）。仮：おわりの浜にそって並べただけ（作り直し中）
import { V3 } from "./owkit.js";
export function buildCmxB(w, A) {
  for (let i = 0; i < 4; i++) A(80 + i, new V3(-4, 0, -9.5 - 12.5 * (i + 1)), -90, "night", { hz: -3.6 });
}

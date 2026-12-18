// 12/19 版 09〜13（場所 84〜88）。仮：おわりの浜にそって並べただけ（作り直し中）
import { V3 } from "./owkit.js";
export function buildCmxC(w, A) {
  for (let i = 0; i < 5; i++) A(84 + i, new V3(-4, 0, -9.5 - 12.5 * (i + 5)), -90, "night", { hz: -3.6 });
}

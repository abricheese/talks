// 12/19 Claude Meetup（ns cm1219）の区画 B。場所 65, 66, 67, 68。owcm.js から呼ばれる。O は区画の原点（世界の座標）
import * as THREE from "three";
import { V3, PI, TAU, RAD, lerp, smooth, rng, M, box, cyl, cone, sph, ico, tor, disc, plane, grp } from "./owkit.js";

export function buildCmB(w, A, { O, camAt }) {
  // 仮：床と目印だけ（区画の担当が作り直す）
  const ids = [65, 66, 67, 68];
  const g = w.place(O.x, O.y, O.z, 0, { r: 400, only: ids });
  box(g, 60, 0.2, 60, "#8a9a7a", 0, -0.2, 0);
  ids.forEach((id, i) => { box(g, 1, 1 + i, 1, "#c8553d", 4 + i * 3, 0, -6); A(id, new V3(O.x + i * 3, O.y, O.z), 0, "day", { hz: -4 }); });
}

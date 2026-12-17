// 12/19 Kagoshima | Claude Meetup LT「Claude Duetで3Dのプレゼンシステムを作ってみた」（ns cm1219）の場所とつなぎ。
// 1つの世界（鹿児島の地図からは遠く離れた所）に、3つの区画を置く。区画は別々のファイルで作り、ここで呼ぶだけ。
//   A（owcmA.js）：61 山道（02 自己紹介）・62 尾根（03 LTのためにClaudeを始めた、承認待ち）・63 XR Kaigiに似た舞台（04）・64 舞台袖の制作机（05）。表紙（0）からのつなぎも A
//   B（owcmB.js）：65 台本の世界（06）・66 クロマキーのスタジオ（07）・67 副調整室（08）・68 作業場（09）。64 のモニターから 65 へは A が入口（ポータル）を作る
//   C（owcmC.js）：69 平らなスライドの部屋（10）・70 会場の看板（11 おわり）。69 は 68 の作業場の奥につづく同じ建物の一角（棚が開いて地続きで入る）
// 区画 A と B は離して置き（下の原点）、ポータルでつなぐ。C は B の作業場の奥（中2階と同じ床の高さ）に、180度回して置く。
// 決まり：Obsidian Skills/3d-presentation/SKILL.md（12/10〜12/15 の本人の指摘）。
import * as THREE from "three";
import { buildCmA } from "./owcmA.js";
import { buildCmB } from "./owcmB.js";
import { buildCmC } from "./owcmC.js";

const V3 = THREE.Vector3;
export const CM_A = new V3(0, 0, 4000), CM_B = new V3(1200, 0, 4000);
// C の原点：B の座標で (-5.5, 5.0, 26.65)。C の中の x=4（69 と 70 の目の道）が B の作業場の目の道 x=-9.5 に、C の手前の壁の外面が B の南の壁の外面 z=14.4 に重なる
export const CM_C = CM_B.clone().add(new V3(-5.5, 5.0, 26.65));

export function buildCm(w, A) {
  w.uiAll = true; w.personStay = true;   // まだ来ていないページの文字と写真は出さない／登壇者は行き先に最初から立っている
  // その見え方のときの目の位置（世界の座標）。owmonso.js と同じ
  const camAt = S => new V3(-S.o.x, 1.72 - S.o.y, 6 - S.o.z).multiplyScalar(S.sig).applyAxisAngle(new V3(0, 1, 0), S.yaw).add(S.p);
  const ctx = { camAt };
  buildCmA(w, A, { ...ctx, O: CM_A.clone() });
  buildCmB(w, A, { ...ctx, O: CM_B.clone() });
  buildCmC(w, A, { ...ctx, O: CM_C.clone() });
}

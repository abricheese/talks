// 12/19 Claude Meetup（ns cm1219x）の 05〜13：XR Kaigi のおわりの夜の浜（場所 24）につづく場所 80〜88 とつなぎ。
// 区画は別のファイル（owcmxB.js：80〜83＝05〜08、owcmxC.js：84〜88＝09〜13）。ここで呼ぶだけ
import { buildCmxB } from "./owcmxB.js";
import { buildCmxC } from "./owcmxC.js";

export function buildCmx(w, A) {
  w.personStay = true;   // 登壇者は行き先に最初から立っている
  buildCmxB(w, A);
  buildCmxC(w, A);
  // 12/19 朝 本人「自己紹介とその次のページくらいは、UIが３D空間にあらかじめ存在するのではなく、アニメーションの途中で横から出てくる」「これはダメだ」：
  // 行き先の文字が出発の時点で画面に入ってしまう遷移（03→04-1、04-3→04-4、04-18→04-19）は、横から入れずに行き先に置いたまま、近づくあいだに濃くする
  const FX = w.FX;
  for (const k of ["1>26", "3>4", "18>19"]) FX[k] = { ...(FX[k] || {}), uiWorld: 1, uiFade: 1, uiSlide: 0 };
}

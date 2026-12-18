// 12/19 Claude Meetup（ns cm1219x）の 05〜13：XR Kaigi のおわりの夜の浜（場所 24）につづく場所 80〜88 とつなぎ。
// 区画は別のファイル（owcmxB.js：80〜83＝05〜08、owcmxC.js：84〜88＝09〜13）。ここで呼ぶだけ
import { buildCmxB } from "./owcmxB.js";
import { buildCmxC } from "./owcmxC.js";

export function buildCmx(w, A) {
  w.personStay = true;   // 登壇者は行き先に最初から立っている
  buildCmxB(w, A);
  buildCmxC(w, A);
}

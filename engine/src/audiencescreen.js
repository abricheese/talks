// 参加者のスマホ用の3D（スクリーンと同じ見せ方）。文字と写真の部品だけを先に読み、
// 背景の世界（sets.js）は loadSets() で別に、あとから読む
import { ScreenView } from "./screenview.js";
export { ScreenView };
// 3Dスキャンの描画部品（本物の spark）。足りる端末だけ、あとから読む
export const loadSpark = () => import("@sparkjsdev/spark");
export const loadSets = () => import("./sets.js").then(m => m.Sets);

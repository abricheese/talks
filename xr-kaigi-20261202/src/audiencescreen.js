// 参加者のスマホ用の3D（スクリーンと同じ見せ方）。文字と写真の部品だけを先に読み、
// 背景の世界（sets.js）は loadSets() で別に、あとから読む
import { ScreenView } from "./screenview.js";
export { ScreenView };
export const loadSets = () => import("./sets.js").then(m => m.Sets);

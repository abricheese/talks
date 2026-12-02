// 参加者ページの3Dモードと録画の再体験。three.js が大きいので、使うときだけ読み込む別ファイルにしている。
import { Explore3D } from "./explore.js";
import { Replay, loadRecording } from "./replay.js";
window.XRK3D = { Explore3D, Replay, loadRecording };

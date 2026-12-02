// 背景の世界の入口。投影と参加者の画面は、ひとつながりの世界（oneworld.js）。Aura の立体表示と ?world=old は前の版（setsold.js）
import { Sets as OldSets } from "./setsold.js";
import { OneWorld } from "./oneworld.js";
export class Sets {
  constructor(root, o) {
    let old = !globalThis.__ONEWORLD;
    try { if (new URLSearchParams(location.search).get("world") === "old") old = true; } catch { /* そのまま */ }
    return old ? new OldSets(root, o) : new OneWorld(root, o);
  }
}

// 発表者キーを作る。表示されたハッシュを content.js の presenterKeyHash に貼る。
// キー本体はリポジトリに入れず、投影用Macと Aura のURLにだけ書く。
//   node tools/make-key.mjs          → ランダムなキーを作る
//   node tools/make-key.mjs 好きな文字 → その文字をキーにする
import { createHash, randomBytes } from "node:crypto";
const key = process.argv[2] || randomBytes(9).toString("base64url");
console.log("キー        :", key);
console.log("ハッシュ    :", createHash("sha256").update(key).digest("hex"));
console.log("投影（Mac） : http://localhost:8787/xr-kaigi-20261202/?stage=" + key);
console.log("Aura        : （公開URL）?xr=" + key);

// src/ を4つのページ用にまとめる。モジュールを使わないので、HTMLをダブルクリック（file://）でも開ける。
//   npm install   （初回だけ：three / qrcode-generator / esbuild）
//   node build.mjs
import { build } from "esbuild";
const pages = ["audience", "audience3d", "presenter", "projector", "aura"];
// 参加者の3D（スクリーンと同じ見せ方）は3Dスキャンを読まないので、spark を空の部品に差し替えて軽くする。
// 文字と写真の部品を先に、背景の世界（sets.js）をあとから読めるよう、分けて書き出す（build/aud/）
const noSpark = { name: "nospark", setup(b) { b.onResolve({ filter: /^@sparkjsdev\/spark$/ }, a => a.kind === "dynamic-import" ? undefined : ({ path: new URL("./src/nospark.js", import.meta.url).pathname })   /* あとから読む本物（loadSpark の import()）は差し替えない */); } };
const base = { bundle: true, format: "iife", minify: true, target: ["chrome110", "safari16"], legalComments: "eof", nodePaths: process.env.NODE_PATH ? [process.env.NODE_PATH] : [] };
for (const p of pages) {
  const plugins = [];
  await build({ ...base, plugins, entryPoints: [`src/${p}.js`], outfile: `build/${p}.js`, define: { __ARTIFACT__: "false" } });
  // claude.ai の非公開の確認用ページ向け（同期なし・X欄はテスト投稿）
  await build({ ...base, plugins, entryPoints: [`src/${p}.js`], outfile: `build-artifact/${p}.js`, define: { __ARTIFACT__: "true" } });
}
for (const [d, a] of [["build", "false"], ["build-artifact", "true"]])
  await build({ ...base, format: "esm", splitting: true, plugins: [noSpark], entryPoints: ["src/audiencescreen.js"], outdir: `${d}/aud`, chunkNames: "[name]-[hash]", define: { __ARTIFACT__: a } });
console.log("build/ と build-artifact/ に書き出しました");

// 12/19 Claude Meetup LT 用：talks/claude-meetup-20261219/build/ に書き出す（xr-kaigi・もんその build には触らない）
// 置き場：source-xr-kaigi の engine/ に置いて node build-cm.mjs（talks の main を engine/ の隣に置く）
import { build } from "esbuild";
const OUT = new URL("../claude-meetup-20261219/build", import.meta.url).pathname;   // engine/ の隣に talks の main を置いて使う
const pages = ["audience", "presenter", "projector", "aura", "seat"];
const noSpark = { name: "nospark", setup(b) { b.onResolve({ filter: /^@sparkjsdev\/spark$/ }, a => a.kind === "dynamic-import" ? undefined : ({ path: new URL("./src/nospark.js", import.meta.url).pathname })); } };
const base = { bundle: true, format: "iife", minify: true, target: ["chrome110", "safari16"], legalComments: "eof" };
for (const p of pages) await build({ ...base, entryPoints: [`src/${p}.js`], outfile: `${OUT}/${p}.js`, define: { __ARTIFACT__: "false" } });
await build({ ...base, format: "esm", splitting: true, plugins: [noSpark], entryPoints: ["src/audiencescreen.js"], outdir: `${OUT}/aud`, chunkNames: "[name]-[hash]", define: { __ARTIFACT__: "false" } });
console.log("ok");

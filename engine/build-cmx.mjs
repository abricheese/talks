// 12/19 Claude Meetup LT（XR Kaigiの続き版 ns cm1219x）用：talks/claude-meetup-20261219-xrk/build/ に書き出す（xr-kaigi・もんその build には触らない）
import { build } from "esbuild";
const OUT = process.env.CM_OUT || new URL("../../talks/claude-meetup-20261219-xrk/build", import.meta.url).pathname;   // CM_OUT で書き出し先を変えられる（作業用のコピーなど）
const pages = ["audience", "presenter", "projector", "aura", "seat"];
const noSpark = { name: "nospark", setup(b) { b.onResolve({ filter: /^@sparkjsdev\/spark$/ }, a => a.kind === "dynamic-import" ? undefined : ({ path: new URL("./src/nospark.js", import.meta.url).pathname })); } };
const base = { bundle: true, format: "iife", minify: true, target: ["chrome110", "safari16"], legalComments: "eof" };
for (const p of pages) await build({ ...base, entryPoints: [`src/${p}.js`], outfile: `${OUT}/${p}.js`, define: { __ARTIFACT__: "false" } });
await build({ ...base, format: "esm", splitting: true, plugins: [noSpark], entryPoints: ["src/audiencescreen.js"], outdir: `${OUT}/aud`, chunkNames: "[name]-[hash]", define: { __ARTIFACT__: "false" } });
console.log("ok");

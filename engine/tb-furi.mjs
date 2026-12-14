import { build } from "esbuild";
const noSpark = { name: "nospark", setup(b) { b.onResolve({ filter: /^@sparkjsdev\/spark$/ }, () => ({ path: "/home/user/eng/src/nospark.js" })); } };
await build({ absWorkingDir: "/home/user/eng", bundle: true, format: "esm", platform: "node", plugins: [noSpark], entryPoints: ["src/_t/test-furi.js"], outfile: "/home/user/furi/test.mjs", logLevel: "warning", banner: { js: 'globalThis.__NOSPLAT=1;globalThis.window={DECK:{ns:"furikaeri1215",placeIds:[0,1,26,4,5,30,50,33,34,35,41,51,52,53,54,55,56],scenes:[]}};globalThis.document=undefined;' } });

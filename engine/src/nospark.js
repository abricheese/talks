// audiencescreen.js 用：3Dスキャンの部品（spark）は大きいので、最初は入れない。
// 性能と通信速度が足りる端末だけ、あとから本物を読んで globalThis.__SPARK に置く（audience.js の判断）。届くまでに呼ばれたら止める
const real = () => { const S = globalThis.__SPARK; if (!S) throw new Error("3Dスキャンの部品はまだ読んでいません"); return S; };
export class SparkRenderer { constructor(o) { return new (real().SparkRenderer)(o); } }
export class SplatMesh { constructor(o) { return new (real().SplatMesh)(o); } }

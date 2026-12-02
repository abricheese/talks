// audiencescreen.js 用：3Dスキャンを使わない版で spark の代わりに入る空の部品（呼ばれたら分かるように止める）
export class SparkRenderer { constructor() { throw new Error("3Dスキャンはこの版では使えません"); } }
export class SplatMesh { constructor() { throw new Error("3Dスキャンはこの版では使えません"); } }

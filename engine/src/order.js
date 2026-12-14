// ページの並び：content.js では「X投稿お願いします」（id: p02x）を最後に置いてある（ほかのページの元の番号をずらさないため）。
// 見せる順番は scenes の並びそのものなので、ここで自己紹介（p02）のすぐ次へ移す。sceneIdx（元の何番目か）も一緒に移すので、背景のセットの対応はずれない。
// common.js・oneworld.js・setsold.js が最初に読む（どのページから開いても同じ並びになる）。2回呼んでも同じ
const D = typeof window !== "undefined" && window.DECK;
if (D && D.scenes) {
  const i = D.scenes.findIndex(s => s.id === "p02x"), j = D.scenes.findIndex(s => s.id === "p02");
  if (i >= 0 && j >= 0 && i !== j + 1) {
    const idx = D.sceneIdx || D.scenes.map((_, q) => q);
    const [s] = D.scenes.splice(i, 1), [q] = idx.splice(i, 1), at = D.scenes.findIndex(x => x.id === "p02") + 1;
    D.scenes.splice(at, 0, s); idx.splice(at, 0, q); D.sceneIdx = idx;
  }
}
export const ORDERED = true;

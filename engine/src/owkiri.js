// 12/19 Claude Meetup（ns cm1219x）の自己紹介：霧島（白鳥山から見た白紫池と韓国岳）。
// 本人「画面からきれいに見えればいいではなく、ちゃんと3dで作れよ」「自己紹介のページだけ、スクリーンからの見た目も変わらないように気をつけつつ、ちゃんと3dに作り直して」
// 投影（表紙0・自己紹介1・X投稿26）と、Aura の実寸の空間（aurastage.js の initPlaces）の両方がこの関数で作る。w は place・idles を持つもの、A(id, pos, yaw, mood, o)
import * as THREE from "three";
import { V3, PI, TAU, RAD, rng, KIT, M, box, cyl, cone, sph, ico, disc, grp, hill, tree, cloud } from "./owkit.js";

const bob = (o, t, amp = 0.08, T = 5, ph = 0) => { o.position.y = o.userData.y0 + amp * Math.sin(TAU * t / T + ph); };
const keepY = o => { o.userData.y0 = o.position.y; return o; };

export function buildKiri(w, A) {
  {
    const g = w.place(36, 0, -52, 0, { only: [0, 1, 26] }), r = rng(11), low = KIT.low;
    // 白鳥山から見た霧島：手前に池（白紫池）、その奥に韓国岳（頂上が火口でくぼんだ大きな山）
    { const rim = disc(g, 1, "#86b56c", -0.5, 0.03, -12); rim.scale.set(6.1, 1, 4.2); const pond = disc(g, 1, M("#3f9ec4", { rough: 0.2, e: 0.15 }), -0.5, 0.05, -12); pond.scale.set(5.3, 1, 3.5);
      const kara = grp(g, 1.5, 0, -33); cyl(kara, 9, 16, 5, M("#5f8a5c", { flat: true }), 0, 0, 0, 9); cyl(kara, 5, 9, 5.5, M("#7f8f9c", { flat: true }), 0, 5, 0, 9); cyl(kara, 4.2, 5, 0.7, M("#9a8468", { flat: true }), 0, 10.5, 0, 9); cyl(kara, 3.3, 3.3, 0.2, M("#4a3f3a", { flat: true }), 0, 11.05, 0, 9);
      hill(g, 13, 9, "#5f8f62", -19, 0, -43, 3); hill(g, 12, 8, "#77a070", 16, 0, -41, 4); }
    const orbs = [...Array(5)].map((_, i) => keepY(ico(g, 0.14 + (i % 3) * 0.05, M(["#7fe3c4", "#ffc46b", "#ff7a59"][i % 3], { flat: true, e: 0.3 }), 2.2 + i * 1.5, 1.6 + (i % 2) * 1.3, -5 - i * 1.4, 0)));
    for (let i = 0; i < 14; i++) hill(g, 9 + r() * 9, 6 + r() * 9, i % 3 ? "#5f8f62" : "#77a070", -42 + i * 7 + r() * 4, 0, -30 - r() * 26, 60 + i);
    hill(g, 16, 16, "#6a7f8a", -6, 0, -62, 5); hill(g, 14, 13, "#72889a", 14, 0, -66, 6);
    for (let i = 0; i < (low ? 10 : 26); i++) { const x = -9 + r() * 26, z = -7 - r() * 20; if (Math.hypot((x + 0.5) / 6.6, (z + 12) / 4.8) > 1) tree(g, x, z, 0.8 + r() * 0.7, i % 2 ? "#3f8f5a" : "#5aa35f"); }
    for (let i = 0; i < 5; i++) cloud(g, -16 + i * 9, 9 + (i % 2) * 3, -28 - i * 5, 2.2);
    box(g, 0.08, 1.1, 0.08, "#8a6a48", 3.4, 0, -3.2); box(g, 0.9, 0.3, 0.05, "#f1e6cf", 3.4, 0.85, -3.2);
    w.idles.push(t => { orbs.forEach((o, i) => { bob(o, t, 0.15, 4 + i, i); o.rotation.y = t * 0.4 + i; }); });
    A(1, new V3(36, 0, -52), 0, "hill", { fog: 0.011 });
    A(0, new V3(36, 0, -52), 0, "hill", { sig: 2.3, pitch: 14, fog: 0.011 });
    // 12/2 台本で追加「X投稿お願いします」（26）：同じ丘を少し先へ歩いたところ。赤いポストと、飛んでいく紙ひこうき（投稿）
    { const px = grp(g, 12.6, 0, -13.4); cyl(px, 0.34, 0.34, 1.05, "#e8452c", 0, 0, 0, 20); cyl(px, 0.4, 0.4, 0.14, "#c8362c", 0, 1.05, 0, 20); box(px, 0.36, 0.06, 0.04, "#2a1a1a", 0, 0.78, 0.33); cyl(px, 0.4, 0.42, 0.1, "#8a6a48", 0, 0, 0, 20);
      const pl = [...Array(5)].map((_, i) => { const c = keepY(cone(g, 0.11, 0.42, M(["#f5f7f6", "#7fe3c4", "#ffc46b"][i % 3], { flat: true, e: 0.25 }), 11.4 + i * 1.5, 2.6 + (i % 3) * 0.8, -15 - (i % 2) * 2.2, 4)); c.rotation.z = -1.25; return c; });
      w.idles.push(t => pl.forEach((c, i) => bob(c, t, 0.22, 5 + (i % 3), i * 1.3))); }
    A(26, new V3(45, 0, -60), 0, "hill", { fog: 0.011 });
  }
}

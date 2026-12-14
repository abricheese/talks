// WebGL が使えないときの投影（文字だけの平らな表示）。ScreenView と同じ形で呼べる。
// 改行は文節の切れ目（<wbr>）だけで入れる。
import { phrasesOf } from "./textmesh.js";
import { deck } from "./common.js";

const css = `
.flat { position: absolute; inset: 0; display: grid; align-content: center; padding: 0 7vw; background: radial-gradient(ellipse at 30% 40%, #0c1d22, #05090f 70%); color: #eef7f5; overflow: hidden; }
.flat .pg { position: absolute; inset: 0; display: grid; align-content: center; padding: 0 7vw; opacity: 0; transform: translateX(6vw); transition: opacity .5s ease, transform .7s cubic-bezier(.2,.9,.3,1.2); }
.flat .pg.on { opacity: 1; transform: none; }
.flat .pg.gone { opacity: 0; transform: translateX(-6vw); transition-duration: .35s; }
.flat .no { color: #ffc46b; font-weight: 800; font-size: 2.2vw; }
.flat h1 { margin: .4em 0 .6em; font-size: 5.6vw; line-height: 1.2; font-weight: 900; word-break: keep-all; overflow-wrap: anywhere; text-shadow: 0 0 2vw rgba(127,227,196,.35); max-width: 60vw; }
.flat ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 1.4vw; max-width: 62vw; }
.flat li { word-break: keep-all; overflow-wrap: anywhere; font-weight: 800; font-size: 2.4vw; line-height: 1.35; padding: .5em .9em; border-radius: .6em; border: 2px solid rgba(127,227,196,.35); background: linear-gradient(135deg, rgba(20,48,52,.9), rgba(10,24,30,.9)); justify-self: start; }
.flat .cover { background: #f4f2ee; color: #1b2226; }
.flat .cover h1 { color: #1b2226; text-shadow: none; max-width: 80vw; }
.flat h1 .sub { display: block; margin-top: .5em; font-size: .42em; font-weight: 800; color: #3c4a50; }
.flat .cover ul { display: flex; gap: 3vw; }
.flat .cover li { background: none; border: 0; padding: 0; color: #1b2226; font-size: 2vw; }
`;

function phrased(text) {
  const frag = document.createDocumentFragment();
  phrasesOf(text).forEach((p, i) => { if (i) frag.append(document.createElement("wbr")); frag.append(p); });
  return frag;
}

export class FlatView {
  constructor(host, { onCover } = {}) {
    const st = document.createElement("style"); st.textContent = css; document.head.append(st);
    this.root = document.createElement("div"); this.root.className = "flat"; host.append(this.root);
    this.pages = deck.scenes.map((s, i) => {
      const pg = document.createElement("div"); pg.className = "pg" + (i === 0 ? " cover" : "");
      const no = document.createElement("div"); no.className = "no"; no.textContent = i === 0 ? deck.event : "";
      const h = document.createElement("h1");
      // 表紙は投影の表紙と同じく、最初の語を大きく、残りを副題に
      const [a, ...rest] = i === 0 ? s.title.split(/\s+/) : [s.hideTitle ? "" : s.title];
      if (i === 0 && s.coverLines) { const em = t => [...t].reduce((n, c) => n + (c.charCodeAt(0) < 0x2000 ? 0.62 : 1), 0), mx = Math.max(...s.coverLines.map(em)); h.style.fontSize = Math.min(6.6, 84 / mx).toFixed(2) + "vw"; s.coverLines.forEach(t => { const ln = document.createElement("span"); ln.style.display = "block"; ln.style.whiteSpace = "nowrap";   // 12/10：幅が狭い画面で語の途中で折れないよう、1行が収まる大きさにする
        ln.textContent = t; h.append(ln); }); }
      else h.append(phrased(a));
      if (rest.length && !(i === 0 && s.coverLines)) { const sub = document.createElement("span"); sub.className = "sub"; sub.append(phrased(rest.join(" "))); h.append(sub); }
      const ul = document.createElement("ul");
      for (const t of s.screen || []) { const li = document.createElement("li"); li.append(phrased(t)); ul.append(li); }
      pg.append(no, h, ul); this.root.append(pg);
      return pg;
    });
    this.onCover = onCover; this.k = -1;
  }
  go(k) {
    this.pages.forEach((p, i) => { p.classList.toggle("on", i === k); p.classList.toggle("gone", i !== k && p.classList.contains("on")); });
    this.k = k;
    this.onCover && this.onCover(k === 0);
  }
  setPerson() {}
}

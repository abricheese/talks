// 文節の切れ目（BudouX＋こちらの決まり）。空間の文字とスマホの文字で同じものを使う
import { loadDefaultJapaneseParser } from "budoux";
const parser = loadDefaultJapaneseParser();

// BudouX の切れ目に、こちらの決まりを足す：英単語の間の空白でも切れる／漢字と漢字の間では切らない／
// 決まった言葉（もくもく会など）の中では切らない
// 名前（英字の空白をはさむもの）。投影の文字では、収まる限りこの中で折らない（収まらないときだけ loose で折る）。スマホの文字は loose
const NAMES = ["XR Kaigi AWARD 2025", "XR Meetup Kagoshima", "Iwaken Lab.", "LODGE XR Talk", "TSUKA FES", "さくらじまハウス2026", "XR Kaigi 2026"];
const KEEP = ["やり取り", "いる人", "日程まで決める", "XR Kaigi 2024", "XR Kaigi 2025", "もくもく会", "もくもく", "ゆるい", "追い風", "か月", "盛り上がる", "合いそうな", "おすそ分け", ...((window.DECK && window.DECK.keepWords) || [])];
const KANJI = /[\u3400-\u9fff々〆]/;
export function phrasesOf(text, loose = true) {
  const cut = new Set();
  let i = 0;
  for (const ph of parser.parse(text)) { i += ph.length; cut.add(i); }
  for (let j = 1; j < text.length; j++) if (text[j - 1] === " " && text[j] !== " ") cut.add(j);
  // 長い英字（4文字以上）のすぐ後ろに日本語が続くところでも切れる（SATSUMA｜ロケット研究会 など）
  text.replace(/[A-Za-z]{4,}(?=[^\x00-\x7f])/g, (m, at) => { cut.add(at + m.length); return m; });
  cut.delete(text.length);
  for (const j of [...cut]) {
    if (KANJI.test(text[j - 1]) && KANJI.test(text[j])) cut.delete(j);
  }
  // 漢字・数字からカタカナに変わるところでも切れる（2023年10月｜スタート）
  for (let j = 1; j < text.length; j++) if (/[\u3400-\u9fff々0-9０-９]/.test(text[j - 1]) && /[\u30a1-\u30fa]/.test(text[j])) cut.add(j);
  // 「：」のあとは切れる（目標にしたいイベント：｜LODGE XR Talk）
  for (let j = 1; j < text.length; j++) if ("：:".includes(text[j - 1]) && text[j] !== " ") cut.add(j);
  // 「・」のあとは切れる（体験会・｜ハッカソン・｜サテライト運営できます）
  for (let j = 2; j < text.length - 1; j++) if (text[j - 1] === "・") cut.add(j);
  for (const w of KEEP) { let at = text.indexOf(w); while (at >= 0) { for (let j = at + 1; j < at + w.length; j++) cut.delete(j); at = text.indexOf(w, at + 1); } }
  if (!loose) for (const w of NAMES) { let at = text.indexOf(w); while (at >= 0) {
    for (let j = at + 1; j < at + w.length; j++) cut.delete(j);
    if (at > 0) cut.add(at);
    // 名前のすぐ後ろの「の・も・は・が・を・に・で・と」は名前につなげる
    const e = at + w.length; if (e < text.length) { if ("のもはがをにでと".includes(text[e])) cut.delete(e); else cut.add(e); }
    at = text.indexOf(w, at + 1); } }
  // ページ集ごとの「この言葉の前では切れる」（content.js の cutBefore。長い見出しが語の途中で折れないように）
  for (const w of ((window.DECK && window.DECK.cutBefore) || [])) { let at = text.indexOf(w); while (at >= 0) { if (at > 0) cut.add(at); at = text.indexOf(w, at + 1); } }
  // 1文字だけの文節は前につなげる
  for (const j of [...cut].sort((x, y) => x - y)) { const nx = [...cut].filter(x => x > j).sort((x, y) => x - y)[0] ?? text.length; if (nx - j <= 1) cut.delete(j); }
  const out = []; let st = 0;
  for (const j of [...cut].sort((x, y) => x - y)) { out.push(text.slice(st, j)); st = j; }
  out.push(text.slice(st));
  return out;
}


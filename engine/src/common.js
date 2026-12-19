// 4つのページ（参加者・発表者・投影・Aura）で共通に使うもの。
import "./order.js";
import { createSync, createLink, createLan, checkKey, online } from "./sync.js";

export const ART = typeof __ARTIFACT__ !== "undefined" && __ARTIFACT__;
export const deck = window.DECK;
// 手元だけの中身（content.local.js、公開しない）。掲載の許可待ちの写真など
if (window.DECK_LOCAL && window.DECK_LOCAL.photos)
  for (const s of deck.scenes) if (window.DECK_LOCAL.photos[s.id]) s.photos = window.DECK_LOCAL.photos[s.id];
// 台本の大きさの印（【大】【中】【小】）を読む。印は文から外し、s.lv に段（big / mid / small）、
// s.sub に「前の文に添える1組の後ろ側か」を入れる。（見出し）があれば s.titleLv、なければ見出しを出さない
export const LV = { "大": "big", "中": "mid", "小": "small" };
for (const s of deck.scenes) {
  if (!s.screen || !s.screen.some(t => /^【[大中小]】/.test(t))) continue;
  const screen = [], lv = [], sub = [];
  let titleLv = null;
  for (const raw of s.screen) raw.split(/\s*→\s*(?=【[大中小]】)/).forEach((part, i) => {
    const m = part.match(/^【([大中小])】\s*/), l = m ? LV[m[1]] : "mid", t = m ? part.slice(m[0].length) : part;
    if (t === "（見出し）") { titleLv = l; return; }
    screen.push(t); lv.push(l); sub.push(i > 0);
  });
  Object.assign(s, { screen, lv, sub, titleLv });
  if (!titleLv && s.kind !== "cover") s.hideTitle = true;
  s.big = lv.flatMap((l, j) => (l === "big" ? [j] : []));     // ?layout=old 用
}
export const lvOf = (s, j) => (s.lv && s.lv[j]) || "mid";
export const scenes = deck.scenes;
// 講演ごとに分けるもの（同じ Mac・同じブラウザで別の講演のページを開いても混ざらないように）：ページ位置の記憶と、同じ Mac の中の同期
export const NS = deck.ns ? "-" + deck.ns : "";
export const N = scenes.length;
export const clampK = k => Math.max(0, Math.min(N - 1, k | 0));
export const loopIds = s => (s && s.loop ? (s.loop === "all" ? deck.loopSteps.map(x => x.id) : s.loop.split("-")) : []);
export const params = new URLSearchParams(location.search);

export const FONT = '"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Noto Sans CJK JP", "Noto Sans JP", "BIZ UDPGothic", Meiryo, sans-serif';

export function store(name, value) {
  try { if (value === undefined) return localStorage.getItem(name); localStorage.setItem(name, value); } catch {}
  return null;
}

// 発表者キー：?k= か #k= で一度開けば端末に残る。キーを作っていない間は開発用 "dev"。
export async function presenterKey() {
  const hashK = new URLSearchParams(location.hash.slice(1)).get("k");
  const fromUrl = params.get("k") || hashK;
  if (fromUrl) {
    if (await checkKey(fromUrl, deck.presenterKeyHash)) store("xrk26-key", fromUrl);
    const u = new URL(location.href); u.searchParams.delete("k"); if (hashK) u.hash = "";
    history.replaceState(null, "", u);
  }
  const saved = store("xrk26-key");
  if (saved && await checkKey(saved, deck.presenterKeyHash)) return saved;
  if (!deck.presenterKeyHash) return "dev";
  return "";
}

// 残り時間を別の端末へ送る形（端末ごとの時計のずれが出ないよう、経過ミリ秒と動いているかだけ送る）
export function timerToWire(t, now = Date.now()) { return { e: (t.elapsed || 0) + (t.startedAt ? now - t.startedAt : 0), r: Boolean(t.startedAt) }; }
export function timerFromWire(w, now = Date.now()) { return w && "e" in w ? { elapsed: w.e, startedAt: w.r ? now : null } : (w || { elapsed: 0, startedAt: null }); }

// 経過時間（発表者のMacが持ち主。Auraと投影に配る）
export function timerText(t, now = Date.now()) {
  const ms = (t.elapsed || 0) + (t.startedAt ? now - t.startedAt : 0);
  const left = deck.talkMinutes * 60000 - ms;
  const f = v => { const a = Math.abs(v), m = Math.floor(a / 60000), s = Math.floor(a / 1000) % 60; return (v < 0 ? "-" : "") + m + ":" + String(s).padStart(2, "0"); };
  return { elapsed: f(ms), left: f(left), ratio: Math.min(1, ms / (deck.talkMinutes * 60000)), over: left < 0, running: Boolean(t.startedAt) };
}

/**
 * ページ位置などの受け渡し。
 * - 同じMacの中（発表者ビュー⇄投影ウィンドウ）：BroadcastChannel
 * - Mac⇄Aura：ntfy の署名付き＋WebRTC（sync.js）
 * - 参加者：ntfy で受け取るだけ
 * role: "console" | "projector" | "aura" | "audience"
 */
export function createBus({ role, key, onGo, onMessage, onStatus }) {
  const me = role + "-" + Math.random().toString(36).slice(2, 8);
  let lastAt = 0, lastK = -1, n = 0;
  const status = { local: false, ntfy: "off", aura: "off", lan: "off", lanAura: 0 };
  const report = () => onStatus && onStatus({ ...status });
  const bc = "BroadcastChannel" in window ? new BroadcastChannel("xrk26" + NS) : null;
  const id = () => me + "-" + (++n);
  // 同じ知らせが複数の道（同じMacの中・WebRTC・有線）で届くので、2回目以降は捨てる
  const seen = new Set();
  const fresh = m => { if (!m.id) return true; if (seen.has(m.id)) return false; seen.add(m.id); if (seen.size > 400) seen.delete(seen.values().next().value); return true; };

  function applyGo(k, at, from, m) {
    if (at && at < lastAt) return;
    lastAt = at || Date.now();
    k = clampK(k);
    // Mac の発表者画面に Aura から届いたページは、投影にも渡す。
    // Aura がネットに出られないとき（有線だけ）は、参加者への配信も Mac が代わりにする。
    if (role === "console" && from !== "local" && k !== lastK) {
      bc && bc.postMessage({ type: "go", k, at: lastAt, from: me, id: id() });
      if (sync && from === "lan" && m && m.net === false) sync.publish(k);
    }
    lastK = k;
    onGo(k, from);
  }
  function handle(m, via) {
    if (!m || m.from === me || !fresh(m)) return;
    if (m.type === "aura-hello") {
      if (role !== "console") return;
      status.lanAura = Date.now(); report();
      if (m.first) onMessage && onMessage({ type: "peer" }, "lan");
      return;
    }
    if (via === "lan" && role === "console") status.lanAura = Date.now();
    if (m.type === "go") applyGo(m.k, m.at, via, m);
    else onMessage && onMessage(m, via);
  }
  if (bc) bc.onmessage = e => { status.local = true; report(); handle(e.data, "local"); };

  const remoteRole = { console: "stage", aura: "xr", audience: "audience" }[role];
  let sync = null, link = null, lan = null;
  if (!ART && remoteRole && online() && deck.ntfy && (role === "audience" || key)) {
    sync = createSync({
      base: deck.ntfy, role: remoteRole, key: role === "audience" ? "" : key,
      onRemote: (k, o, x) => {
        if (x && x.only) { if (role !== "audience" && x.msg) handle(x.msg, "remote"); return; }
        applyGo(k, Date.now(), "remote");
      },
      onStatus: s => { status.ntfy = s.ntfy; report(); },
    });
    sync.subscribe();
    if (role !== "audience") {
      link = createLink({
        base: deck.ntfy, role: remoteRole, key,
        onMessage: m => handle(m, "link"),
        onState: s => { status.aura = s; report(); if (s === "connected") onMessage && onMessage({ type: "peer" }, "link"); },
      });
    }
  }
  // 有線（Mac の localhost を通す）。ネットの道とは別に、いつも両方使う
  if (!ART && (role === "console" || role === "aura")) {
    let first = true;
    lan = createLan({
      onMessage: m => handle(m, "lan"),
      onState: s => {
        status.lan = s; report();
        if (s === "ok" && role === "aura") { lan.send({ type: "aura-hello", first, from: me, id: id() }); first = false; }
      },
    });
    if (lan && role === "aura") setInterval(() => lan.send({ type: "aura-hello", from: me, id: id() }), 4000);
  }

  return {
    me,
    // ページを動かして皆に知らせる
    go(k) {
      const at = Date.now(); lastAt = at; lastK = clampK(k);
      const msg = { type: "go", k: lastK, at, from: me, id: id(), net: status.ntfy === "ok" };
      bc && bc.postMessage(msg);
      if (link) link.send(msg);
      if (lan) lan.send(msg);
      if (sync && role !== "audience") sync.publish(msg.k);
    },
    // 同じMacの中だけ
    local(msg) { msg.from = me; bc && bc.postMessage(msg); },
    // Mac⇄Aura（WebRTC と有線の両方。届かなければ false）
    remote(msg) {
      msg.from = me; msg.id = id();
      // 12/19 本番「AURAに映るMacの映像がフリーズ」：スクリーンの画像は、有線（USB）がつながっていれば有線だけで送る（会場の Wi-Fi で WebRTC が詰まると止まって見えるため）。
      // 有線がないときだけ WebRTC。頭と手の位置は小さいので両方で送る（2回目は受け側で捨てる）
      const lanFirst = msg.type === "frame" && lan && lan.open && Date.now() - (status.lanAura || 0) < 10000;   // Aura が有線で届いているときだけ
      const viaLink = Boolean(!lanFirst && link && link.send(msg));
      const viaLan = Boolean(lan && !(viaLink && msg.type === "frame") && lan.send(msg));
      return viaLink || viaLan;
    },
    // Mac⇄Aura の大事な知らせ（残り時間など）。WebRTC・有線に加えて ntfy でも送る
    wide(msg) {
      this.remote(msg);
      if (sync && role !== "audience") sync.publish(lastK < 0 ? 0 : lastK, { only: 1, msg });
    },
    get auraOpen() { return Boolean((link && link.open) || (lan && lan.open)); },
    status,
  };
}

// 人に見せる見出し（作業用の見出しは出さない）
export function shownTitle(s) { return s.hideTitle || s.kind === "cover" ? "" : s.title; }
// 通し番号（1から）。台本の管理番号（no）は人に見せない
export function pageNo(i) { return String(i + 1); }

// ハッシュタグ（2つ）を並べた文字。画面に出すときも投稿に入れるときもこれ
export function tagText() { return deck.hashtags.map(t => "#" + t).join(" "); }

// X の投稿画面。ハッシュタグだけを入れる（題名などを入れると、実況する人が消す手間になる）
export function xIntentUrl() {
  const u = new URL("https://x.com/intent/post");
  u.searchParams.set("text", deck.postFull || tagText() + " ");   // postFull：投稿画面に入れる文をまるごと決める講演（ハッシュタグ込み）
  return u.toString();
}

// 「X投稿お願いします」のページ（kind: "xpost"）のQR：本文を入れた投稿画面。読み込んだら投稿ボタンを押すだけ
// 本文は見本の画像（img/x-post-compose.png）と同じ。ハッシュタグは tagText() から（ずれないように）。ページに postText があればそれを1行目に使う
export function xPostUrl(s) {
  const u = new URL("https://x.com/intent/post");
  const head = (s && s.postText) ?? deck.postText ?? "「地方も企業も -XRコミュニティを続ける工夫と生まれた変化-」のセッションを聞きます！";
  u.searchParams.set("text", deck.postFull && !(s && s.postText) ? deck.postFull : head ? head + "\n" + tagText() : tagText() + " ");
  return u.toString();
}

export function qrTargetUrl() {
  if (deck.qrTarget === "page") return deck.publicUrl;
  return xIntentUrl();
}

export function el(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") e.className = v; else if (k === "text") e.textContent = v; else if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v);
  }
  for (const kid of kids.flat()) if (kid != null) e.append(kid);
  return e;
}

// ← → / スペース / PageUp・PageDown（プレゼンター用リモコン）
export function stepKeys(e) {
  if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return 0;
  if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(e.key)) return 1;
  if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(e.key)) return -1;
  return 0;
}

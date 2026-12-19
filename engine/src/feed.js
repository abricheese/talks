// ハッシュタグ付きX投稿を Mac の中継（wired.mjs / server.mjs）から受け取る。GitHub Pages から開いていても localhost:8787 に聞く。
import { relayBase } from "./sync.js";
import { deck, params, tagText } from "./common.js";

// この講演のハッシュタグを全部含む投稿だけ（イベント全体の投稿は出さない）
const ours = p => (deck.feedTags || deck.hashtags).every(t => (p.text || "").toLowerCase().includes("#" + t.toLowerCase()));
// うまく取れないときは「使えない」と知らせて、画面からは消してもらう。

// sample: 取れないときに隠さず見本の投稿を出す（調整中の確認用。本番は content.js の xSampleWhenDown を false に）
export function createFeed({ endpoint, mock, sample, onPosts, onHealth, onInfo }) {
  if (endpoint && endpoint.startsWith("/")) { const b = relayBase(); endpoint = b === null ? "" : b + endpoint; }
  if (params.has("mockx")) mock = true;   // ?mockx：X が取れないときの代わりに、見本の投稿を流す（ライブデモの保険）
  const seen = new Set();
  let fails = 0, okRuns = 0, healthy = null, sinceId = "", timer = null;

  function setHealthy(value) {
    if (value === healthy) return;
    healthy = value;
    onHealth(value);
  }

  async function poll() {
    try {
      const posts = mock ? fakePosts() : await fetchPosts();
      fails = 0; okRuns++;
      if (okRuns >= (healthy === false || healthy === "sample" ? 2 : 1)) setHealthy(true);   // 一度消えたら2回続けて取れたら戻す
      const fresh = posts.filter(p => !seen.has(p.id) && ours(p));
      fresh.forEach(p => seen.add(p.id));
      if (fresh.length) onPosts(fresh);
    } catch {
      okRuns = 0;
      if (++fails >= 3) {
        if (!sample) { setHealthy(false); return; }
        setHealthy("sample");
        const fresh = fakePosts().filter(p => !seen.has(p.id));
        fresh.forEach(p => seen.add(p.id));
        if (fresh.length) onPosts(fresh);
      }
    }
  }

  async function fetchPosts() {
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), 8000);
    try {
      const r = await fetch(endpoint + (sinceId ? (endpoint.includes("?") ? "&" : "?") + "since_id=" + sinceId : ""), { cache: "no-store", signal: controller.signal });
      if (!r.ok) throw new Error("status " + r.status);
      const data = await r.json();
      if (!data.ok) throw new Error(data.error || "feed error");
      if (data.newest) sinceId = data.newest;
      if (data.replay && onInfo) onInfo(data.replay);   // 再生モード（撮り直し用）の中継につながっている
      return data.posts || [];
    } finally { clearTimeout(t); }
  }

  let fakeN = 0;
  function fakePosts() {
    const names = ["さめ", "mirai", "にしん", "おおえび", "Takumi"];
    const n = Math.random() < 0.6 ? 1 : 0;
    return Array.from({ length: n }, () => {
      fakeN++;
      return { id: "mock" + fakeN, name: names[fakeN % names.length], user: "user" + fakeN, text: "（テスト投稿 " + fakeN + "） " + tagText(), image: "" };
    });
  }

  return {
    start(interval = 10000) { if (timer) return; poll(); timer = setInterval(poll, interval); },
    stop() { clearInterval(timer); timer = null; },
    get healthy() { return healthy; },
  };
}

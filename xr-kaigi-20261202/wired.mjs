// Mac で動かす小さな中継（Node 18 以降、追加のインストール不要）。
// GitHub Pages の発表者画面・投影・Aura のページは、開いたままこの中継にもつながる。
//   - 有線：Aura を USB-C でつなぐと、ネットがなくてもページ送りが届く（adb reverse を自動でかける）
//   - X 投稿：トークンをブラウザに渡さずに、ハッシュタグ付きの投稿を取ってくる
//
//   node wired.mjs                      有線だけ
//   X_BEARER_TOKEN=xxxx node wired.mjs  有線と X 投稿
//   X_MOCK=1 node wired.mjs             X はテスト投稿
//   X_REPLAY=1 node wired.mjs           X は登壇の日の投稿を、もう一度順番に1つずつ出す（撮り直し用。下の X投稿の再生）
//
// 環境変数
//   X_BEARER_TOKEN   X API の Bearer Token（なければ ~/.xrk-x-token を読む。どちらもなければ X欄は出ない）
//   X_QUERY          検索条件（既定：#XRKaigi #XRm鹿児島 -is:retweet　＝両方を含む投稿だけ）
//   X_INTERVAL       Xに問い合わせる間隔（秒、既定 15）
//   X_MAX_POSTS      読み取る投稿数の上限（既定 1500。超えたら止める＝費用の上限）
//
//   X_REPLAY         1 で、登壇の日の投稿を順番に出し直す（新しい投稿は取りに行かない。読むだけで、投稿はしない）
//   X_REPLAY_FROM / X_REPLAY_TO   出し直す投稿の時間帯（既定 2026-12-02T11:30:00+09:00 〜 14:30:00+09:00）
//   X_REPLAY_MIN / X_REPLAY_MAX   投稿と投稿の間隔の下限・上限（秒、既定 5 と 30。もとの間隔をこの範囲に収める）
//   X_REPLAY_SPEED   もとの間隔に掛ける倍率（既定 1。0.5 で倍の速さ）
//   X_REPLAY_CACHE   1 で、取ってきた投稿を ~/.xrk-x-replay.json（このリポジトリの外、この Mac の中だけ）に置き、次の起動からは X に問い合わせない。
//                    既定は置かない（投稿の中身はメモリの中だけ。起動のたびに一度だけ取り直す）
//
// - Mac の 127.0.0.1:8787 だけで待ち受け、abricheese.github.io と localhost のページにだけ答える
// - 止めるときは Control + C
import { createServer } from "node:http";
import { execFile, spawn } from "node:child_process";
import { pathToFileURL } from "node:url";
import { readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

export const port = Number(process.env.PORT || 8787);
// トークンは環境変数か、ホームフォルダの .xrk-x-token（このリポジトリの外。1行でトークンだけ）から読む。画面・ログには出さない
const token = (process.env.X_BEARER_TOKEN || readTokenFile()).trim();
function readTokenFile() {
  try { return readFileSync(join(homedir(), ".xrk-x-token"), "utf8"); } catch { return ""; }
}
const query = process.env.X_QUERY || "#XRKaigi #XRm鹿児島 -is:retweet";   // 2つを両方含む投稿だけ（この講演の実況だけを拾う）
const interval = Number(process.env.X_INTERVAL || 15) * 1000;
const maxPosts = Number(process.env.X_MAX_POSTS || 1500);
const mock = process.env.X_MOCK === "1";
// 12/2 本人：古い投稿（昨日など）は出さない。登壇の12:00（日本時間）より前に開いたときは開いた時刻以降、
// 12:00を過ぎてから開いたときは12:00以降の投稿を出す（会場の事前ネットワークテストでも届くか見られるように）
const startAt = Date.parse(process.env.X_START || "2026-12-02T12:00:00+09:00");
const startedAt = Date.now();
// X の投稿IDは時刻から作られている（snowflake）。時刻をIDに直して「この時刻より後」を比べる
const idAt = ms => String((BigInt(Math.floor(ms)) - 1288834974657n) << 22n);

export const okOrigin = o => /^https:\/\/abricheese\.github\.io$/.test(o || "") || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o || "");
const cors = req => okOrigin(req.headers.origin)
  ? { "access-control-allow-origin": req.headers.origin, vary: "origin", "access-control-allow-private-network": "true", "access-control-allow-local-network": "true", "access-control-allow-headers": "content-type", "access-control-allow-methods": "GET, POST, OPTIONS" }
  : {};

// ---- X 投稿の取得（ブラウザから見られている間だけ問い合わせる）
// 講演ごとの検索条件。ページが /api/x?talk=monso のように名乗る（content.js の feedEndpoint）。名乗らなければ XR Kaigi。Mac で環境変数を変えなくてよい
const TALKS = {
  "": { query, startAt, tags: "#XRKaigi #XRm鹿児島" },
  monso: { query: "#立ち飲み屋もんそ -is:retweet", startAt: Date.parse("2026-12-10T18:30:00+09:00"), tags: "#立ち飲み屋もんそ" },   // 12/10 エンジニア立ち飲み屋 もんそ
  cm1219: { query: "#claudecommunity #ClaudeCommunityKagoshima -is:retweet", startAt: Date.parse("2026-12-19T16:30:00+09:00"), tags: "#claudecommunity #ClaudeCommunityKagoshima" },   // 12/19 Claude Meetup 鹿児島 LT
  furikaeri: { query: "#テックカンファレンス振り返り会 -is:retweet", startAt: Date.parse("2026-12-15T18:30:00+09:00"), tags: "#テックカンファレンス振り返り会" },   // 12/15 テックイベント振り返り会
};
// 中継の版。中身を変えたら上げる。発表者画面はこれより古い中継に「起動し直して」と出す
const RELAY_REV = "20261219";
const states = new Map();
const stateOf = name => { if (!Object.hasOwn(TALKS, name)) name = ""; let st = states.get(name); if (!st) states.set(name, st = { name, ...TALKS[name], posts: [], newest: "", lastAsked: 0, lastError: "", timer: null, mockN: 0 }); return st; };
let readCount = 0;

async function pull(st) {
  if (Date.now() - st.lastAsked > 60000) { clearInterval(st.timer); st.timer = null; return; }   // 誰も見ていなければ止める
  if (readCount >= maxPosts) { st.lastError = "上限に達したので取得を止めました"; return; }
  if (mock) { addMock(st); return; }
  const url = new URL("https://api.x.com/2/tweets/search/recent");
  url.searchParams.set("query", st.query);
  url.searchParams.set("max_results", "50");
  url.searchParams.set("tweet.fields", "created_at,attachments");
  url.searchParams.set("expansions", "author_id,attachments.media_keys");
  url.searchParams.set("user.fields", "name,username,profile_image_url");
  url.searchParams.set("media.fields", "url,preview_image_url,type");
  if (st.newest) url.searchParams.set("since_id", st.newest);
  else url.searchParams.set("start_time", new Date(Math.min(startedAt - 30 * 60000, st.startAt)).toISOString());   // 初回だけ。昨日などは取りに行かない
  try {
    const r = await fetch(url, { headers: { authorization: "Bearer " + token } });
    if (!r.ok) { st.lastError = "X API " + r.status; return; }
    const data = await r.json();
    const users = new Map((data.includes?.users || []).map(u => [u.id, u]));
    const media = new Map((data.includes?.media || []).map(m => [m.media_key, m]));
    const fresh = (data.data || []).reverse().map(t => {
      const u = users.get(t.author_id) || {};
      const m = (t.attachments?.media_keys || []).map(k => media.get(k)).find(Boolean);
      return { id: t.id, name: u.name || "", user: u.username || "", icon: u.profile_image_url || "", text: t.text.replace(/\s*https:\/\/t\.co\/\S+$/g, ""), image: m ? (m.url || m.preview_image_url || "") : "" };
    });
    readCount += fresh.length;
    if (data.meta?.newest_id) st.newest = data.meta.newest_id;
    st.posts.push(...fresh);
    while (st.posts.length > 100) st.posts.shift();
    st.lastError = "";
    if (fresh.length) console.log(`X${st.name ? "（" + st.name + "）" : ""}: ${fresh.length}件（累計 ${readCount}件、概算 $${(readCount * 0.015).toFixed(2)} 以下）`);
  } catch (e) { st.lastError = "X API に届かない: " + e.message; }
}

function addMock(st) {
  if (Math.random() < 0.5) return;
  st.mockN++;
  st.posts.push({ id: String(BigInt(idAt(Date.now())) + BigInt(st.mockN)), name: "テスト" + st.mockN, user: "test" + st.mockN, icon: "", text: `（テスト投稿 ${st.mockN}） ${st.tags}`, image: "" });
  st.newest = st.posts[st.posts.length - 1].id;
}

// ---- X投稿の再生（12/2 本人：登壇の日の投稿を順番に拾って、1つずつポンポン出す。ホテルでの撮り直し用）
//   起動して最初に X欄が開かれたとき、時間帯の投稿を一度だけまとめて取る。あとは X に問い合わせない
//   発表者が「計る」を押すか、最初にページを送ると、もとの順番・もとの間合い（詰めすぎ・空きすぎは直す）で1つずつ出す
//   もう一度撮るとき：残り時間を0に戻して「計る」を押し直す。または  curl http://127.0.0.1:8787/api/x/restart
const replayOn = process.env.X_REPLAY === "1";
const RP = {
  from: process.env.X_REPLAY_FROM || "2026-12-02T11:30:00+09:00", to: process.env.X_REPLAY_TO || "2026-12-02T14:30:00+09:00",
  min: Number(process.env.X_REPLAY_MIN || 5) * 1000, max: Number(process.env.X_REPLAY_MAX || 30) * 1000, speed: Number(process.env.X_REPLAY_SPEED || 1),
  cache: process.env.X_REPLAY_CACHE === "1" ? join(homedir(), ".xrk-x-replay.json") : "",
  all: null, loading: null, error: "", out: [], i: 0, take: 0, running: false, timer: null, seq: 0, timerOn: false,
};
async function replayLoad() {
  if (RP.all) return RP.all;
  if (RP.loading) return RP.loading;
  return RP.loading = (async () => {
    try {
      if (mock) { RP.all = Array.from({ length: 12 }, (_, n) => ({ at: n * 9000 * (1 + n % 3), name: "テスト" + (n + 1), user: "test" + (n + 1), icon: "", text: `（再生のテスト投稿 ${n + 1}） #XRKaigi #XRm鹿児島`, image: "" })); return RP.all; }
      if (RP.cache) { try { const c = JSON.parse(readFileSync(RP.cache, "utf8")); if (c && c.query === query && c.from === RP.from && c.to === RP.to && Array.isArray(c.posts)) { RP.all = c.posts; console.log(`X再生：この Mac に置いてある ${c.posts.length}件を使います`); return RP.all; } } catch {} }
      const all = []; let next = "";
      for (let page = 0; page < 30; page++) {
        const url = new URL("https://api.x.com/2/tweets/search/recent");
        url.searchParams.set("query", query); url.searchParams.set("max_results", "100");
        url.searchParams.set("start_time", new Date(RP.from).toISOString()); url.searchParams.set("end_time", new Date(RP.to).toISOString());
        url.searchParams.set("tweet.fields", "created_at,attachments"); url.searchParams.set("expansions", "author_id,attachments.media_keys");
        url.searchParams.set("user.fields", "name,username,profile_image_url"); url.searchParams.set("media.fields", "url,preview_image_url,type");
        if (next) url.searchParams.set("next_token", next);
        const r = await fetch(url, { headers: { authorization: "Bearer " + token } });
        if (!r.ok) throw new Error("X API " + r.status);
        const data = await r.json();
        const users = new Map((data.includes?.users || []).map(u => [u.id, u])), media = new Map((data.includes?.media || []).map(m => [m.media_key, m]));
        for (const t of data.data || []) {
          const u = users.get(t.author_id) || {}, m = (t.attachments?.media_keys || []).map(k => media.get(k)).find(Boolean);
          all.push({ oid: t.id, at: Date.parse(t.created_at) || 0, name: u.name || "", user: u.username || "", icon: u.profile_image_url || "", text: t.text.replace(/\s*https:\/\/t\.co\/\S+$/g, ""), image: m ? (m.url || m.preview_image_url || "") : "" });
        }
        next = data.meta?.next_token || ""; if (!next) break;
      }
      all.sort((a, b) => (BigInt(a.oid) < BigInt(b.oid) ? -1 : 1));
      RP.all = all.map(({ oid, ...p }) => p);
      RP.error = "";
      console.log(`X再生：${RP.all.length}件を読み込みました（概算 $${(RP.all.length * 0.015).toFixed(2)} 以下。このあとは X に問い合わせません）`);
      if (RP.cache) { try { writeFileSync(RP.cache, JSON.stringify({ query, from: RP.from, to: RP.to, posts: RP.all }), { mode: 0o600 }); } catch (e) { console.log("X再生：この Mac に置けませんでした（" + e.code + "）"); } }
      return RP.all;
    } catch (e) { RP.error = "X再生：投稿を取れませんでした（" + e.message + "）"; console.log(RP.error); RP.loading = null; return null; }
  })();
}
/** 頭から出し直す（テイクの始まり） */
export async function replayStart(why) {
  if (!replayOn) return;
  clearTimeout(RP.timer); RP.out = []; RP.i = 0; RP.running = true; const take = ++RP.take;
  const all = await replayLoad();
  if (!all || take !== RP.take) return;
  console.log(`X再生：頭から出します（${why}、${all.length}件、${take}回目）`);
  const next = () => {
    if (take !== RP.take) return;
    if (RP.i >= all.length) { RP.running = false; console.log("X再生：最後まで出しました"); return; }
    const gap = RP.i === 0 ? 8000 : Math.max(RP.min, Math.min(RP.max, (all[RP.i].at - all[RP.i - 1].at) * RP.speed));
    RP.timer = setTimeout(() => {
      if (take !== RP.take) return;
      const { at, ...p } = all[RP.i++];
      // 出すたびに新しい番号を振る（ページは番号で「もう出した」を見分けるので、撮り直しでも同じ投稿がまた出る）
      RP.out.push({ id: String(BigInt(idAt(Date.now())) + BigInt(++RP.seq)), ...p });
      next();
    }, gap);
  };
  next();
}
/** 発表者画面と Aura の知らせを見て、始まりを決める：「計る」を押した／最初のページ送り */
function replayWatch(m) {
  if (!replayOn || !m) return;
  if (m.type === "timer" && m.w) {
    const on = Boolean(m.w.r);
    if (on && !RP.timerOn) { if ((m.w.e || 0) < 3000 || !RP.take) replayStart("計るを押した"); }
    RP.timerOn = on;
  } else if (m.type === "go" && !RP.take) replayStart("ページを送った");
}
function replayFeed(req, res) {
  const u = new URL(req.url, "http://x");
  if (u.pathname.endsWith("/restart")) { replayStart("restart"); return json(res, 200, { ok: true, replay: { on: true, take: RP.take } }, req); }
  if (!token && !mock) return json(res, 503, { ok: false, error: "X_BEARER_TOKEN がありません" }, req);
  replayLoad();
  if (RP.error && !RP.all) return json(res, 502, { ok: false, error: RP.error }, req);
  const since = u.searchParams.get("since_id") || "", from = /^\d+$/.test(since) ? since : "0";
  const list = RP.out.filter(p => BigInt(p.id) > BigInt(from)).slice(-50);
  const last = RP.out.length ? RP.out[RP.out.length - 1].id : "";
  json(res, 200, { ok: true, posts: list, newest: last && BigInt(last) > BigInt(from) ? last : since, replay: { on: true, total: RP.all ? RP.all.length : null, released: RP.out.length, running: RP.running, take: RP.take } }, req);
}

function feed(req, res) {
  const q = new URL(req.url, "http://x").searchParams, st = stateOf(q.get("talk") || "");
  if (replayOn && !st.name) return replayFeed(req, res);
  st.lastAsked = Date.now();
  const since = q.get("since_id") || "";
  if (!token && !mock) return json(res, 503, { ok: false, error: "X_BEARER_TOKEN がありません" }, req);
  if (!st.timer) { pull(st); st.timer = setInterval(() => pull(st), interval); }
  if (st.lastError && !st.posts.length) return json(res, 502, { ok: false, error: st.lastError }, req);
  // since_id がない＝ページを開いた（読み込み直した）ところ。始まる前ならその時刻、始まりを過ぎていれば始まりの時刻から
  const from = /^\d+$/.test(since) ? since : idAt(Math.min(Date.now(), st.startAt));
  const list = st.posts.filter(p => BigInt(p.id) > BigInt(from)).slice(-50);
  const last = st.posts.length ? st.posts[st.posts.length - 1].id : "";
  json(res, 200, { ok: true, posts: list, newest: last && BigInt(last) > BigInt(from) ? last : from, warning: st.lastError || undefined }, req);
}

function json(res, status, body, req) {
  res.writeHead(status, { ...cors(req), "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
  res.end(JSON.stringify(body));
}


// ---- 有線の同期（発表者画面と Aura のあいだ）
const clients = new Set();
let auraSeen = 0;
function busEvents(req, res) {
  res.writeHead(200, { ...cors(req), "content-type": "text/event-stream; charset=utf-8", "cache-control": "no-store", connection: "keep-alive" });
  res.write("retry: 1000\n\n");
  clients.add(res);
  const ping = setInterval(() => res.write(": ping\n\n"), 15000);
  req.on("close", () => { clearInterval(ping); clients.delete(res); });
}
function busSend(req, res) {
  let body = "";
  req.setEncoding("utf8");
  req.on("data", c => { body += c; if (body.length > 2e6) req.destroy(); });
  req.on("end", () => {
    let m;
    try { m = JSON.parse(body); } catch { res.writeHead(400); return res.end(); }
    if (m && m.type === "aura-hello") auraSeen = Date.now();
    replayWatch(m);
    const line = "data: " + body.replace(/\n/g, " ") + "\n\n";
    for (const c of clients) c.write(line);
    res.writeHead(204, { ...cors(req), "cache-control": "no-store" }); res.end();
  });
}

// Aura のミラーリング（scrcpy）を Mac で起動する。発表者画面のボタンから「起動して」とだけ頼める。
//   - 起動するコマンドと引数はここに固定（ページからは何も渡せない。届いた中身は読まない）
//   - この Mac の中から届いた POST で、発表者画面のページ（abricheese.github.io か localhost）からのものだけ受ける
//   - ウィンドウ名は「Aura Mirror」（発表者画面の「Auraの画面を選ぶ」で、この名前のウィンドウを選ぶ）
const MIRROR_ARGS = ["--window-title=Aura Mirror"];
const BIN_ENV = { ...process.env, PATH: [process.env.PATH, "/opt/homebrew/bin", "/usr/local/bin"].filter(Boolean).join(":") };
let mirrorProc = null;
const mirrorRunning = () => Boolean(mirrorProc && mirrorProc.exitCode === null && !mirrorProc.killed);
function mirrorApi(req, res, start) {
  const ra = req.socket.remoteAddress || "", inside = ra === "127.0.0.1" || ra === "::1" || ra === "::ffff:127.0.0.1";
  if (!inside || (start && !okOrigin(req.headers.origin))) { res.writeHead(403); res.end(); return; }
  if (!start) return json(res, 200, { ok: true, running: mirrorRunning() }, req);
  if (mirrorRunning()) return json(res, 200, { ok: true, running: true, state: "already", msg: "Aura Mirror はもう開いています" }, req);
  execFile("adb", ["devices"], { timeout: 4000, env: BIN_ENV }, (err, out) => {
    if (err && err.code === "ENOENT") return json(res, 200, { ok: false, state: "noadb", msg: "adb が見つかりません（brew install --cask android-platform-tools）" }, req);
    const rows = String(out || "").split("\n").slice(1).map(l => l.trim()).filter(Boolean);
    if (!rows.some(l => /\tdevice$/.test(l))) return json(res, 200, { ok: false, state: "noaura", msg: rows.some(l => /unauthorized/.test(l)) ? "Aura で「USB デバッグを許可」を押してください" : "Aura が USB でつながっていません" }, req);
    let done = false; const say = body => { if (!done) { done = true; json(res, 200, body, req); } };
    let pr;
    try { pr = spawn("scrcpy", MIRROR_ARGS, { stdio: "ignore", env: BIN_ENV }); } catch (e) { return say({ ok: false, state: "failed", msg: "scrcpy を起動できませんでした" }); }
    mirrorProc = pr;
    pr.on("error", e => { if (mirrorProc === pr) mirrorProc = null; say(e.code === "ENOENT" ? { ok: false, state: "noscrcpy", msg: "scrcpy が見つかりません（brew install scrcpy）" } : { ok: false, state: "failed", msg: "scrcpy を起動できませんでした" }); });
    pr.on("exit", code => { if (mirrorProc === pr) mirrorProc = null; console.log("Aura Mirror（scrcpy）：終わりました"); say({ ok: false, state: "failed", msg: "scrcpy がすぐ終わりました（終了コード " + code + "）。Aura の接続を確かめてください" }); });
    setTimeout(() => { if (!done) console.log("Aura Mirror（scrcpy）：起動しました"); say({ ok: true, running: true, state: "started", msg: "Aura Mirror を起動しました" }); }, 1800);
  });
}

// /api/ で始まる道を受け持つ。受け持ったら true
export function handleApi(req, res) {
  const path = new URL(req.url, "http://x").pathname;
  if (!path.includes("/api/")) return false;
  if (req.headers.origin && !okOrigin(req.headers.origin)) { res.writeHead(403); res.end(); return true; }
  if (req.method === "OPTIONS") { res.writeHead(204, cors(req)); res.end(); return true; }
  if (path.endsWith("/api/x") || (replayOn && path.endsWith("/api/x/restart"))) { feed(req, res); return true; }
  if (path.endsWith("/api/bus/events")) { busEvents(req, res); return true; }
  if (path.endsWith("/api/bus") && req.method === "POST") { busSend(req, res); return true; }
  if (path.endsWith("/api/mirror/start") && req.method === "POST") { mirrorApi(req, res, true); return true; }
  if (path.endsWith("/api/mirror") && req.method === "GET") { mirrorApi(req, res, false); return true; }
  // 発表者画面の「本番前の確認」が、中継が動いているか・この講演を知っている版かを見る（12/14）
  if (path.endsWith("/api/hello") && req.method === "GET") { json(res, 200, { ok: true, rev: RELAY_REV, talks: Object.keys(TALKS).filter(Boolean) }, req); return true; }
  return false;
}

// adb reverse を数秒ごとにかけ直す（抜き差ししても戻る）
export function keepAdbReverse() {
  let state = "";
  const run = () => execFile("adb", ["reverse", `tcp:${port}`, `tcp:${port}`], { timeout: 4000 }, (err, _out, errOut) => {
    let s;
    if (err && err.code === "ENOENT") s = "adb が見つかりません（Aura を有線でつなぐなら brew install --cask android-platform-tools）";
    else if (err) s = /unauthorized/.test(errOut) ? "Aura で「USB デバッグを許可」を押してください" : /no devices|not found/.test(errOut) ? "Aura はまだ USB でつながっていません" : "adb：" + (errOut || err.message).trim().split("\n")[0];
    else s = "Aura と USB でつながっています";
    if (s !== state) { state = s; console.log(s); }
    if (!(err && err.code === "ENOENT")) setTimeout(run, 3000);
  });
  run();
  let shown = "";
  setInterval(() => {
    const s = Date.now() - auraSeen < 10000 ? "Aura のページ：届いています" : "Aura のページ：まだ届いていません";
    if (s !== shown) { shown = s; console.log(s); }
  }, 2000);
}

export function xStatus() { return replayOn ? (token || mock ? "X投稿：再生モード（登壇の日の投稿を順番に出し直す。発表者画面で 計る を押すと頭から始まる）" : "X投稿：再生モードですが、トークンがないので出せません") : token ? "X投稿：取得する" : mock ? "X投稿：テスト投稿" : "X投稿：トークンがないので出さない"; }

// 直接動かした時だけ待ち受ける（server.mjs から読み込まれた時は何もしない）
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  createServer((req, res) => {
    if (handleApi(req, res)) return;
    res.writeHead(200, { ...cors(req), "content-type": "text/plain; charset=utf-8" });
    res.end("XR Kaigi の中継：動いています\n");
  }).on("error", e => {
    console.log(e.code === "EADDRINUSE" ? "8787 番がもう使われています。server.mjs か、もう一つの wired.mjs が動いていないか確認してください。" : "止まりました：" + e.message);
    process.exit(1);
  }).listen(port, "127.0.0.1", () => {
    console.log("中継：動いています（このウィンドウは閉じずに置いておく。止めるときは Control + C）");
    console.log(xStatus());
    console.log("Mac：Chrome で https://abricheese.github.io/talks/xr-kaigi-20261202/presenter.html");
    console.log("Aura：Aura の Chrome で https://abricheese.github.io/talks/xr-kaigi-20261202/aura.html");
    keepAdbReverse();
  });
}

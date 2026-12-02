// 登壇の録画（投影の Mac で撮る）。あとで参加者が観客目線で空間を歩きながら見返すためのもの。
// 映像は「上半分：カメラ／下半分：切り抜きの濃さ」を縦に重ねた1本の動画＋マイクの音声。
// ページの切り替えと Aura の手の位置は、時刻つきで別の JSON に書く。止めると2つのファイルを保存する。
const W = 640, H = 360;

export class Recorder {
  constructor() { this.on = false; }

  /** person: makePerson の戻り値（video と maskCanvas を使う） */
  async start(person, video, { frame, k }) {
    if (this.on) return;
    const canvas = document.createElement("canvas"); canvas.width = W; canvas.height = H * 2;
    const ctx = canvas.getContext("2d");
    let audio = null;
    try { audio = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true }, video: false }); }
    catch (e) { console.warn("マイクが使えないので音なしで録画します", e); }
    const stream = canvas.captureStream(30);
    // 12/2：音が割れないように整える（音量をそろえる → 頭を抑える → 上限 -3dB）。整えられないときはマイクの音をそのまま録る
    const tidy = audio ? await tidyAudio(audio) : null, tracks = tidy ? tidy.out.getAudioTracks() : audio ? audio.getAudioTracks() : [];
    for (const t of tracks) stream.addTrack(t);
    const type = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm", "video/mp4"].find(t => MediaRecorder.isTypeSupported(t)) || "";
    const rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 900_000, audioBitsPerSecond: 64_000 });
    const chunks = [];
    rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
    // 12/2 本人「あとで使う素材なら、切り抜き前の動画でいい」：カメラの映像そのもの（切り抜きなし・カメラの解像度のまま）も、同じ音声つきで別のファイルに録る。
    // 再生（replay.js）は今までどおり、上半分カメラ／下半分切り抜きの濃さの動画を使う
    let raw = null;
    try {
      const vt = video.srcObject && video.srcObject.getVideoTracks ? video.srcObject.getVideoTracks()[0] : null;
      if (vt) {
        const rs = new MediaStream([vt, ...tracks]);
        const rtype = ["video/webm;codecs=vp8,opus", "video/webm;codecs=vp9,opus", "video/webm", "video/mp4"].find(t => MediaRecorder.isTypeSupported(t)) || "";
        const rrec = new MediaRecorder(rs, { mimeType: rtype, videoBitsPerSecond: 3_000_000, audioBitsPerSecond: 96_000 }), rchunks = [];
        rrec.ondataavailable = e => { if (e.data && e.data.size) rchunks.push(e.data); };
        raw = { rec: rrec, chunks: rchunks, type: rtype };
      }
    } catch (e) { console.warn("切り抜き前の映像は録れません", e); raw = null; }
    this.t0 = performance.now();
    this.log = { version: 2, startedAt: new Date().toISOString(), size: [W, H], frame, pages: [{ t: 0, k }], hands: [] };
    this.lastHands = 0;
    this.state = { canvas, ctx, audio, rec, chunks, type, person, video, raw, tidy };
    rec.start(1000);
    if (raw) { try { raw.rec.start(1000); } catch (e) { console.warn("切り抜き前の映像は録れません", e); this.state.raw = null; } }
    this.on = true;
    const draw = () => {
      if (!this.on) return;
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H * 2);
      if (video.readyState >= 2) ctx.drawImage(video, 0, 0, W, H);
      ctx.drawImage(person.maskCanvas, 0, H, W, H);
      this.raf = requestAnimationFrame(draw);
    };
    draw();
  }

  get seconds() { return this.on ? (performance.now() - this.t0) / 1000 : 0; }
  page(k) { if (this.on) this.log.pages.push({ t: +this.seconds.toFixed(2), k }); }
  /** 手の位置・指している向き・払う手元（舞台の座標）。15回/秒まで。
   * 12/1 本人：指したときのポインターや、指すと文字が大きくなる動きも再生で再現したい → 向き（r）と払い（s）も書く */
  hands(pts, rays, sw) {
    if (!this.on) return;
    const t = this.seconds;
    if (t - this.lastHands < 0.066) return;
    this.lastHands = t;
    const f = n => +n.toFixed(3);
    const e = { t: +t.toFixed(2), p: pts.map(v => [f(v.x), f(v.y), f(v.z)]) };
    const r = (rays || []).filter(a => Array.isArray(a) && a.length === 6 && a.every(Number.isFinite));
    if (r.length) e.r = r.map(a => a.map(f));
    if (Array.isArray(sw) && sw.length === 4 && sw.every(Number.isFinite)) e.s = sw.map(f);
    this.log.hands.push(e);
  }

  /** 止めて保存する。ファイル名の頭を返す */
  async stop() {
    if (!this.on) return null;
    this.on = false; cancelAnimationFrame(this.raf);
    const { rec, chunks, audio, type, raw, tidy } = this.state, ms = performance.now() - this.t0;
    const stopRec = r => new Promise(res => { if (r.state === "inactive") return res(); r.onstop = res; try { r.stop(); } catch { res(); } });
    await Promise.all([stopRec(rec), raw ? stopRec(raw.rec) : null]);
    if (audio) audio.getTracks().forEach(t => t.stop());
    if (tidy) tidy.close();
    this.log.duration = +(ms / 1000).toFixed(2);
    const d = new Date(), pad = n => String(n).padStart(2, "0");
    const name = `xrkaigi-rec-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}`;
    const ext = type.includes("mp4") ? "mp4" : "webm";
    this.log.video = `${name}.${ext}`;
    // 動画の長さを書き入れてから保存する（ふつうの再生ソフトで好きな位置へ飛べるように）
    const blobOf = async (ch, ty) => new Blob(/webm/.test(ty) || !ty ? await withDuration(ch, ms) : ch, { type: ty.split(";")[0] || "video/webm" });
    if (raw && raw.chunks.length) { const rext = raw.type.includes("mp4") ? "mp4" : "webm"; this.log.raw = `${name}-camera.${rext}`; save(await blobOf(raw.chunks, raw.type), this.log.raw); }
    save(await blobOf(chunks, type), `${name}.${ext}`);
    save(new Blob([JSON.stringify(this.log)], { type: "application/json" }), `${name}.json`);
    return name;
  }
}

function save(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}

/** マイクの音を整える：音量をそろえ（圧縮）、頭を抑え（リミッター）、最後に -3dB を超えないように丸める。使えなければ null */
async function tidyAudio(mic) {
  try {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    const ac = new AC();
    if (ac.state !== "running") { try { await Promise.race([ac.resume(), new Promise(r => setTimeout(r, 600))]); } catch { /* 下で確かめる */ } }
    if (ac.state !== "running") { ac.close(); return null; }   // 音が出せない状態（操作がまだ無い）では、無音にならないようマイクをそのまま使う
    const src = ac.createMediaStreamSource(mic), comp = ac.createDynamicsCompressor(), lim = ac.createDynamicsCompressor(), trim = ac.createGain(), shape = ac.createWaveShaper(), out = ac.createMediaStreamDestination();
    comp.threshold.value = -24; comp.knee.value = 12; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.25;
    lim.threshold.value = -8; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.002; lim.release.value = 0.12;
    trim.gain.value = 0.9;
    const C = 0.708, n = 2049, curve = new Float32Array(n);   // 0.708 ＝ -3dB。そこへ向かってなめらかに丸める（小さい音はそのまま）
    for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1, a = Math.abs(x), k = 0.5; curve[i] = Math.sign(x) * (a <= k ? a : k + (C - k) * Math.tanh((a - k) / (C - k))); }
    shape.curve = curve; shape.oversample = "2x";
    src.connect(comp); comp.connect(lim); lim.connect(trim); trim.connect(shape); shape.connect(out);
    return { out: out.stream, close: () => { try { ac.close(); } catch { /* もう閉じている */ } } };
  } catch (e) { console.warn("音の調整が使えないので、マイクの音をそのまま録ります", e); return null; }
}

/** MediaRecorder の webm には長さが入っていない。先頭の情報（Info）に Duration を書き足した断片の並びを返す。直せなければ元のまま */
export async function withDuration(chunks, ms) {
  try {
    if (!chunks.length) return chunks;
    const all = new Blob(chunks);                               // 先頭のかたまりが細かく分かれて届くことがあるので、つないでから読む
    const head = new Uint8Array(await all.slice(0, 4096).arrayBuffer()), fixed = webmDuration(head, ms);
    return fixed ? [fixed, all.slice(head.length)] : chunks;
  } catch (e) { console.warn("動画の長さを書けませんでした", e); return chunks; }
}
function webmDuration(b, ms) {
  const idAt = p => { const l = b[p] >= 0x80 ? 1 : b[p] >= 0x40 ? 2 : b[p] >= 0x20 ? 3 : b[p] >= 0x10 ? 4 : 0; if (!l || p + l > b.length) return null; let v = 0; for (let i = 0; i < l; i++) v = v * 256 + b[p + i]; return { v, l }; };
  const szAt = p => { let l = 1, m = 0x80; while (l <= 8 && !(b[p] & m)) { l++; m >>= 1; } if (l > 8 || p + l > b.length) return null; let v = b[p] & (m - 1), ones = v === m - 1; for (let i = 1; i < l; i++) { v = v * 256 + b[p + i]; if (b[p + i] !== 0xff) ones = false; } return { v, l, unknown: ones }; };
  let p = 0, id = idAt(p); if (!id || id.v !== 0x1a45dfa3) return null;
  let sz = szAt(p + id.l); if (!sz) return null; p += id.l + sz.l + sz.v;
  id = idAt(p); if (!id || id.v !== 0x18538067) return null;
  const segSizeAt = p + id.l, seg = szAt(segSizeAt); if (!seg) return null; p = segSizeAt + seg.l;
  while (p < b.length) {
    const e = idAt(p); if (!e) return null; const s = szAt(p + e.l); if (!s) return null; const d0 = p + e.l + s.l, d1 = d0 + s.v;
    if (e.v === 0x1f43b675) return null;                       // Cluster まで来た（Info が無い）
    if (e.v !== 0x1549a966) { if (s.unknown || d1 > b.length) return null; p = d1; continue; }
    if (s.unknown || d1 > b.length) return null;
    let scale = 1e6, q = d0;
    while (q < d1) { const c = idAt(q); if (!c) return null; const cs = szAt(q + c.l); if (!cs) return null; const c0 = q + c.l + cs.l;
      if (c.v === 0x2ad7b1) { scale = 0; for (let i = 0; i < cs.v; i++) scale = scale * 256 + b[c0 + i]; }
      if (c.v === 0x4489) { const dv = new DataView(b.buffer, b.byteOffset + c0, cs.v); if (cs.v === 8) dv.setFloat64(0, ms * 1e6 / scale); else if (cs.v === 4) dv.setFloat32(0, ms * 1e6 / scale); else return null; return b; }
      q = c0 + cs.v; }
    const dur = new Uint8Array(11); dur[0] = 0x44; dur[1] = 0x89; dur[2] = 0x88; new DataView(dur.buffer).setFloat64(3, ms * 1e6 / (scale || 1e6));
    const n = s.v + 11, hdr = new Uint8Array(e.l + 8); hdr.set(b.subarray(p, p + e.l)); hdr[e.l] = 0x01; for (let i = 0; i < 7; i++) hdr[e.l + 7 - i] = Math.floor(n / Math.pow(256, i)) % 256;
    const out = new Uint8Array(p + hdr.length + n + (b.length - d1));
    out.set(b.subarray(0, p)); out.set(hdr, p); out.set(b.subarray(d0, d1), p + hdr.length); out.set(dur, p + hdr.length + s.v); out.set(b.subarray(d1), p + hdr.length + n);
    if (!seg.unknown) { let v = seg.v + (out.length - b.length); for (let i = seg.l - 1; i >= 1; i--) { out[segSizeAt + i] = v % 256; v = Math.floor(v / 256); } }   // 全体の大きさが書いてあるときは、足したぶんを直す
    return out;
  }
  return null;
}

// 投影の右はしに浮かぶ「ドック」：右上にQR（ハッシュタグ入りの投稿画面）、その下の列にハッシュタグ付きのX投稿。
// 11/29 本人：QRは右上。投稿は一番下からきれいに収まって上へ積み、上の端は途中で切れてよい。
// 表紙から最後まで同じ場所にあり、カメラについてくる（切り替えで少し遅れて揺れる）。
// QRは白地に黒のまま（読み取れるように）。枠の色だけページの世界の色に染める。
// 文字は文節（BudouX）で折り、ハッシュタグは1行に収める。
import * as THREE from "three";
import qrcode from "qrcode-generator";
import { qrTargetUrl, tagText, FONT, deck } from "./common.js";
import { breakLines } from "./textmesh.js";

const PX = 1000;   // ドックの1単位（画面の高さ）あたりの画素

function plane(w, h, canvas) {
  const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }));
  m.renderOrder = 50;
  return m;
}

export class Dock {
  /** camera: 投影のカメラ。ドックはカメラの子として、画面の右はしの列に置く */
  constructor(camera) {
    this.camera = camera;
    this.group = new THREE.Group();     // 画面に対して止まっている場所
    this.body = new THREE.Group();      // 揺れるもの
    this.group.add(this.body);
    camera.add(this.group);
    this.accent = "#7fe3c4";
    this.posts = [];
    this.cards = [];
    this.feedOn = false; this.qrOn = true;
    this.shown = false; this.vis = 0;          // 表紙のあいだは隠す（vis: 0..1 で浮かび上がる）
    this.buildQr();
    this.buildPageQr();
    this.prevQ = new THREE.Quaternion(); this.sway = new THREE.Vector2(); this.swayV = new THREE.Vector2();
    this.layout(16 / 9, 38);
  }

  buildQr() {
    const qr = qrcode(0, "M"); qr.addData(qrTargetUrl()); qr.make();
    const n = qr.getModuleCount(), s = 10, m = 3, size = (n + m * 2) * s;
    // QRの下にハッシュタグ、その下に1行の案内（12/1 本人：写真撮影OK・SNS投稿大歓迎）。文字は1行ずつ（収まらなければ字を小さく）
    const W = 560, pad = 24, qrPx = W - pad * 2, capH = 128;
    const c = document.createElement("canvas"); c.width = W; c.height = W + capH;
    const ctx = c.getContext("2d");
    this.qrCanvas = c;
    this.drawQrCard = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.beginPath(); ctx.roundRect(4, 4, W - 8, c.height - 8, 30);
      ctx.fillStyle = "rgba(8,16,22,.9)"; ctx.fill();
      ctx.lineWidth = 6; ctx.strokeStyle = this.accent; ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.roundRect(pad, pad, qrPx, qrPx, 14); ctx.fill();
      ctx.imageSmoothingEnabled = false;
      const off = document.createElement("canvas"); off.width = off.height = size;
      const o = off.getContext("2d"); o.fillStyle = "#fff"; o.fillRect(0, 0, size, size); o.fillStyle = "#06121a";
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.isDark(y, x)) o.fillRect((x + m) * s, (y + m) * s, s, s);
      ctx.drawImage(off, pad, pad, qrPx, qrPx);
      const tag = tagText();
      let px = 46; ctx.font = `900 ${px}px ${FONT}`;
      while (ctx.measureText(tag).width > W - pad * 2 && px > 24) { px -= 2; ctx.font = `900 ${px}px ${FONT}`; }
      ctx.fillStyle = this.accent; ctx.textBaseline = "middle"; ctx.textAlign = "center";
      ctx.fillText(tag, W / 2, W + 34);
      // 12/1 本人：写真撮影はカメラの記号に「OK」、文字は「SNS投稿大歓迎」で1行
      const ok = "OK", note = "SNS投稿大歓迎";
      let np = 36, iw, gap, w1, w2, tot;
      const fit = () => { ctx.font = `800 ${np}px ${FONT}`; iw = np * 1.15; gap = np * 0.28; w1 = ctx.measureText(ok).width; w2 = ctx.measureText(note).width; tot = iw + gap * 0.6 + w1 + gap * 1.6 + w2; };
      fit(); while (tot > W - pad * 2 && np > 20) { np -= 2; fit(); }
      const cy = W + 86; let x = (W - tot) / 2;
      // カメラの記号（本体・上の出っ張り・レンズ）
      const ih = np * 0.82, top = cy - ih / 2 + np * 0.06;
      ctx.fillStyle = "#e8f2ee";
      ctx.beginPath(); ctx.roundRect(x + iw * 0.3, top - np * 0.13, iw * 0.34, np * 0.2, np * 0.05); ctx.fill();
      ctx.beginPath(); ctx.roundRect(x, top, iw, ih, np * 0.16); ctx.fill();
      ctx.fillStyle = "rgba(8,16,22,1)"; ctx.beginPath(); ctx.arc(x + iw / 2, top + ih * 0.53, ih * 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#e8f2ee"; ctx.beginPath(); ctx.arc(x + iw / 2, top + ih * 0.53, ih * 0.17, 0, Math.PI * 2); ctx.fill();
      x += iw + gap * 0.6;
      ctx.textAlign = "left"; ctx.fillStyle = this.accent; ctx.fillText(ok, x, cy); x += w1 + gap * 1.6;
      ctx.fillStyle = "#e8f2ee"; ctx.fillText(note, x, cy);
      ctx.textAlign = "left";
      this.qrMesh && (this.qrMesh.material.map.needsUpdate = true);
    };
    this.drawQrCard();
    this.qrMesh = plane(1, (W + capH) / W, c);
    this.body.add(this.qrMesh);
  }

  // 参加者用ページを開くQR。表紙と自己紹介のあいだだけ、ハッシュタグのQRと反対の左下に出す
  buildPageQr() {
    this.pageGroup = new THREE.Group(); this.camera.add(this.pageGroup);
    this.pageOn = false; this.pageVis = 0;
    const qr = qrcode(0, "M"); qr.addData(deck.publicUrl); qr.make();
    const n = qr.getModuleCount(), s = 10, m = 3, size = (n + m * 2) * s;
    const W = 560, pad = 24, qrPx = W - pad * 2, capH = 84;
    const c = document.createElement("canvas"); c.width = W; c.height = W + capH;
    const ctx = c.getContext("2d");
    this.drawPageCard = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.beginPath(); ctx.roundRect(4, 4, W - 8, c.height - 8, 30);
      ctx.fillStyle = "rgba(8,16,22,.9)"; ctx.fill();
      ctx.lineWidth = 6; ctx.strokeStyle = "#f3efe6"; ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.roundRect(pad, pad, qrPx, qrPx, 14); ctx.fill();
      ctx.imageSmoothingEnabled = false;
      const off = document.createElement("canvas"); off.width = off.height = size;
      const o = off.getContext("2d"); o.fillStyle = "#fff"; o.fillRect(0, 0, size, size); o.fillStyle = "#06121a";
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.isDark(y, x)) o.fillRect((x + m) * s, (y + m) * s, s, s);
      ctx.drawImage(off, pad, pad, qrPx, qrPx);
      ctx.font = `900 44px ${FONT}`; ctx.fillStyle = "#f3efe6"; ctx.textBaseline = "middle"; ctx.textAlign = "center";
      ctx.fillText("手元でスライドを見る", W / 2, W + capH / 2 - 6);
      ctx.textAlign = "left";
      this.pageMesh && (this.pageMesh.material.map.needsUpdate = true);
    };
    this.drawPageCard();
    this.pageMesh = plane(1, (W + capH) / W, c);
    this.pageGroup.add(this.pageMesh);
  }
  /** k ページ目で参加者用ページのQRを出すか */
  // どのページも左下（11/29 本人：2枚目と同じ左側に。右下はハッシュタグのQRの場所なので、カメラを向けたとき読み違えない）
  setPage(k) {
    this.pageOn = (deck.pageQrPages || []).includes(k);
    if (k !== this.pageK) { this.pageK = k; this.placePage(); }
    const right = false;
    if (right !== this.pageRight) { this.pageRight = right; this.pageVis = 0; this.placePage(); }
  }
  placePage() {
    if (!this.pageTw) return;
    const x = this.pageTw - this.pageMargin - this.qrW / 2;
    // 登壇者が左下に立つ投影では、表紙のあと（姿が出るページ）は登壇者の右に
    // 12/1 本人：表紙と2枚目でQRが動かないように、表紙も2枚目と同じ場所（登壇者の右）に置く
    const lx = this.standX != null ? Math.max(-x, this.standX + this.qrW / 2) : -x;
    this.pageGroup.position.set(this.pageRight ? x : lx, -this.pageTh + this.pageMargin + this.qrH / 2, -1);
  }
  /** 登壇者の場所の右はし（d=1 の面の x）。null なら左下は空けない */
  setStand(x) { if (x !== this.standX) { this.standX = x; this.placePage(); } }

  /** 画面の縦横比と画角（度）に合わせて、右はしの列（QRは右上）に置き直す */
  layout(aspect, fov) {
    this.aspect = aspect; this.fov = fov;
    const d = 1, th = Math.tan(THREE.MathUtils.degToRad(fov) / 2) * d, tw = th * aspect;
    this.H = th * 2;                         // 画面の高さ（d=1 の面で）
    const qrW = Math.min(this.H * 0.2, tw * 2 * 0.24), qrH = qrW * this.qrMesh.geometry.parameters.height;
    this.qrMesh.scale.set(qrW, qrW, 1);
    const margin = this.H * 0.03;
    this.group.position.set(tw - margin - qrW / 2, 0, -d);
    this.qrMesh.position.y = th - margin - qrH / 2;
    this.qrH = qrH; this.qrW = qrW;
    this.feedBottom = -th + margin; this.qrBottom = th - margin - qrH; this.th = th;
    this.pageMesh.scale.set(qrW, qrW, 1);
    this.pageTw = tw; this.pageTh = th; this.pageMargin = margin; this.placePage();
    this.placeCards(true);
  }

  // 12/1 本人：ページを切り替えた瞬間に枠・ハッシュタグ・名前の色がパッと変わると目が行く → 移動のあいだにじんわり変える
  setAccent(color) {
    if (!color) return;
    if (!this.accTgt) { this.accTgt = new THREE.Color(color); this.accCur = new THREE.Color(color); this.paintAccent(); return; }
    this.accTgt.set(color);
  }
  paintAccent() {
    const hex = "#" + this.accCur.getHexString();
    if (hex === this.accent) return;
    this.accent = hex; this.drawQrCard();
    this.cards.forEach(c => c.draw());
  }
  fadeAccent(dt) {
    if (!this.accTgt || this.accCur.equals(this.accTgt)) return;
    this.accCur.lerp(this.accTgt, 1 - Math.exp(-dt * 2.2));
    const d = Math.abs(this.accCur.r - this.accTgt.r) + Math.abs(this.accCur.g - this.accTgt.g) + Math.abs(this.accCur.b - this.accTgt.b);
    if (d < 0.006) this.accCur.copy(this.accTgt);
    this.accT = (this.accT || 0) + dt;
    if (this.accT < 0.05 && !this.accCur.equals(this.accTgt)) return;   // 描き直しは20回/秒まで
    this.accT = 0; this.paintAccent();
  }
  setShown(on) { this.shown = on; }
  setVisible({ qr, feed }) {
    if (qr != null) this.qrOn = qr;
    if (feed != null) this.feedOn = feed;
    this.qrMesh.visible = this.qrOn;
    this.placeCards(true);
  }

  /** 新しい投稿。画面の一番下から積み、古いものは上へ押し出され、QRの下で途中から切れて消える */
  addPosts(posts) {
    for (const p of posts) {
      const W = 560, c = document.createElement("canvas"); c.width = W;
      const lines = breakLines((p.text || "").replace(/\s+/g, " ").trim(), 28, 600, W - 56, false).lines.slice(0, 4);
      c.height = 70 + lines.length * 40 + 18;
      const ctx = c.getContext("2d");
      const card = {
        draw: () => {
          ctx.clearRect(0, 0, c.width, c.height);
          ctx.beginPath(); ctx.roundRect(3, 3, W - 6, c.height - 6, 22);
          ctx.fillStyle = "rgba(10,22,30,.88)"; ctx.fill();
          ctx.lineWidth = 3; ctx.strokeStyle = "rgba(255,255,255,.14)"; ctx.stroke();
          ctx.textBaseline = "top";
          ctx.font = `800 26px ${FONT}`; ctx.fillStyle = this.accent; ctx.fillText(p.name || "", 26, 20);
          const nw = ctx.measureText(p.name || "").width;
          ctx.font = `600 20px ${FONT}`; ctx.fillStyle = "#8aa2a8"; ctx.fillText(p.user ? "@" + p.user : "", 26 + nw + 12, 26);
          ctx.font = `600 28px ${FONT}`; ctx.fillStyle = "#eef7f5";
          lines.forEach((l, i) => ctx.fillText(l, 26, 64 + i * 40));
          mesh.material.map.needsUpdate = true;
        },
      };
      const mesh = plane(1, c.height / W, c);
      card.mesh = mesh; card.h = c.height / W; card.born = performance.now(); card.y = null;
      card.draw();
      this.body.add(mesh);
      this.cards.push(card);
    }
    while (this.cards.length > 14) { const old = this.cards.shift(); this.body.remove(old.mesh); old.mesh.material.map.dispose(); old.mesh.material.dispose(); }
    this.placeCards();
  }

  placeCards(instant = false) {
    if (this.feedBottom == null) return;
    const w = this.qrW * 1.25, gap = this.H * 0.012;
    // 上の切れ目：QRがあればその少し下、なければ画面の上の余白
    const top = this.qrOn ? this.qrBottom - gap * 2 : this.th - this.pageMargin;
    let y = this.feedBottom;
    for (let i = this.cards.length - 1; i >= 0; i--) {
      const c = this.cards[i], h = c.h * w;
      c.target = y + h / 2; c.hh = h; c.w = w; c.clip = top;
      c.mesh.position.x = this.qrW / 2 - w / 2;
      c.fade = this.feedOn && y < top - gap ? 1 : 0;
      if (instant || c.y == null) c.y = c.target - (instant ? 0 : h * 0.6);
      y += h + gap;
    }
  }

  tick(now, dt) {
    this.fadeAccent(dt);
    // カメラの向きが変わったぶん、少し遅れて揺れる（ばね）
    const q = this.camera.getWorldQuaternion(new THREE.Quaternion());
    const dq = this.prevQ.clone().invert().multiply(q); this.prevQ.copy(q);
    const e = new THREE.Euler().setFromQuaternion(dq, "YXZ");
    if (dt > 0) {
      this.swayV.x += -e.y / dt * 0.02; this.swayV.y += e.x / dt * 0.02;
      const k = 60, damp = 9;
      this.swayV.x += (-k * this.sway.x - damp * this.swayV.x) * dt;
      this.swayV.y += (-k * this.sway.y - damp * this.swayV.y) * dt;
      this.sway.addScaledVector(this.swayV, dt);
      this.sway.clampScalar(-0.05, 0.05);
    }
    this.vis += ((this.shown ? 1 : 0) - this.vis) * (1 - Math.exp(-dt * (this.shown ? 4 : 12)));
    const v = this.vis < 0.003 ? 0 : this.vis;
    this.group.visible = v > 0;
    this.pageVis += ((this.pageOn ? 1 : 0) - this.pageVis) * (1 - Math.exp(-dt * (this.pageOn ? 4 : 12)));
    const pv = this.pageVis < 0.003 ? 0 : this.pageVis;
    this.pageGroup.visible = pv > 0; this.pageMesh.material.opacity = pv;
    this.pageMesh.position.y = -(1 - pv) * this.H * 0.06;
    this.qrMesh.material.opacity = v;
    this.body.position.set(this.sway.x * 0.6, this.sway.y * 0.6 - (1 - v) * this.H * 0.06, 0);
    this.body.rotation.set(this.sway.y * 1.5, -0.18 + this.sway.x * 2, this.sway.x * 0.8);
    const kf = 1 - Math.exp(-dt * 8);
    for (const c of this.cards) {
      c.y += (c.target - c.y) * kf;
      // 上の切れ目より上にはみ出た分は切り落とす（下の部分だけ見せる）
      const bot = c.y - c.hh / 2, f = Math.max(0, Math.min(1, (c.clip - bot) / c.hh));
      c.mesh.scale.set(c.w, c.w * f, 1);
      c.mesh.position.y = bot + c.hh * f / 2;
      const tx = c.mesh.material.map; if (tx.repeat.y !== f) { tx.repeat.y = f; tx.offset.y = 0; }
      c.op = (c.op ?? 0) + ((c.fade ?? 1) - (c.op ?? 0)) * kf;
      const o = c.op * v;
      c.mesh.material.opacity = o; c.mesh.visible = o > 0.02 && f > 0.01;
    }
  }
}

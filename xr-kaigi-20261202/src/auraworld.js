// Aura（発表者）の空間。単位は m。立ち位置を中心に、まわりに板を並べる。
//   正面やや下：カンペ（話す内容）。顔の向きにゆっくりついてくる
//   その左右：残り時間の輪と、次のページ
//   頭より少し上の弧：全16ページのカード。今のページが手前にせり出す。指してつまむと飛べる
//   左奥：学びと体験のループ（立体）
//   右：ハッシュタグ付きの投稿が下から積み上がる
import * as THREE from "three";
import { scenes, N, deck, loopIds, timerText, FONT } from "./common.js";
import { canvasPanel, wrap, roundRect } from "./tex.js";
import { Loop3D } from "./loop3d.js";

const TEAL = "#7fe3c4", WARM = "#ffc46b", INK = "#e9f3f1", SUB = "#9db3b8";
const ARC_R = 2.1, ARC_Y = 0.42, ARC_SPAN = THREE.MathUtils.degToRad(124);

export class AuraWorld {
  constructor({ transparent = false } = {}) {
    this.scene = new THREE.Scene();
    this.root = new THREE.Group();
    this.scene.add(this.root);
    this.camera = new THREE.PerspectiveCamera(70, 1, 0.05, 100);
    this.k = 0; this.timer = { elapsed: 0, startedAt: null }; this.posts = [];
    this.mode = "talk";
    this.room = new THREE.Group();
    this.scene.add(this.room);
    this.buildRoom();
    this.setRoom(!transparent);

    // カンペ
    this.hud = new THREE.Group();
    this.root.add(this.hud);
    this.script = canvasPanel(1400, 900, 0.98, (ctx, w, h) => this.drawScript(ctx, w, h));
    this.script.mesh.position.set(0, -0.34, -0.88);
    this.script.mesh.rotation.x = -0.38;
    this.hud.add(this.script.mesh);

    this.timerPanel = canvasPanel(420, 420, 0.22, (ctx, w, h) => this.drawTimer(ctx, w, h));
    this.timerPanel.mesh.position.set(-0.66, -0.22, -0.82);
    this.timerPanel.mesh.rotation.set(-0.3, 0.42, 0);
    this.hud.add(this.timerPanel.mesh);

    this.nextPanel = canvasPanel(640, 420, 0.32, (ctx, w, h) => this.drawNext(ctx, w, h));
    this.nextPanel.mesh.position.set(0.7, -0.22, -0.8);
    this.nextPanel.mesh.rotation.set(-0.3, -0.45, 0);
    this.hud.add(this.nextPanel.mesh);

    // ページの弧
    this.cards = scenes.map((s, i) => {
      const p = canvasPanel(800, 480, 0.3, (ctx, w, h, state) => this.drawCard(ctx, w, h, s, state));
      p.redraw("future");
      p.mesh.userData.index = i;
      const a = -ARC_SPAN / 2 + (ARC_SPAN * i) / (N - 1);
      p.home = { a };
      p.cur = { r: ARC_R, y: ARC_Y, s: 1 };
      this.root.add(p.mesh);
      return p;
    });
    const arcPts = [];
    for (let i = 0; i <= 64; i++) { const a = -ARC_SPAN / 2 - 0.05 + (ARC_SPAN + 0.1) * i / 64; arcPts.push(new THREE.Vector3(Math.sin(a) * ARC_R, ARC_Y - 0.17, -Math.cos(a) * ARC_R)); }
    this.arcLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints(arcPts), new THREE.LineBasicMaterial({ color: TEAL, transparent: true, opacity: 0.45 }));
    this.root.add(this.arcLine);
    this.marker = new THREE.Mesh(new THREE.SphereGeometry(0.018, 16, 12), new THREE.MeshBasicMaterial({ color: WARM }));
    this.root.add(this.marker);

    // ループ
    this.loop = new Loop3D({ labelHeight: 0.16 });
    this.loop.group.scale.setScalar(0.2);
    this.loop.group.position.set(-1.0, 0.05, -1.3);
    this.loop.group.lookAt(0, 0.05, 0);
    this.root.add(this.loop.group);

    // 投稿
    this.feedGroup = new THREE.Group();
    this.feedGroup.position.set(Math.sin(0.95) * 1.35, -0.05, -Math.cos(0.95) * 1.35);
    this.feedGroup.lookAt(0, -0.05, 0);
    this.root.add(this.feedGroup);
    this.feedHead = canvasPanel(640, 110, 0.4, (ctx, w, h) => {
      ctx.font = `800 64px ${FONT}`; ctx.fillStyle = TEAL; ctx.textBaseline = "middle"; ctx.fillText("#" + deck.hashtag, 10, h / 2);
      ctx.font = `500 36px ${FONT}`; ctx.fillStyle = SUB; ctx.textAlign = "right"; ctx.fillText(this.posts.length ? this.posts.length + "件" : "まだ投稿なし", w - 10, h / 2 + 6);
    });
    this.feedHead.mesh.position.y = 0.42;
    this.feedGroup.add(this.feedHead.mesh);
    this.postPanels = [];

    // 手（ミラー表示用）
    this.hands = [0, 1].map(() => {
      const g = new THREE.Group();
      for (let j = 0; j < 6; j++) g.add(new THREE.Mesh(new THREE.SphereGeometry(j ? 0.009 : 0.016, 10, 8), new THREE.MeshBasicMaterial({ color: j ? WARM : TEAL })));
      g.visible = false; this.root.add(g); return g;
    });

    this.setScene(0, true);
    this.feedHead.redraw();
  }

  // ミラー表示・プレビュー用の部屋（Auraの中では出さない＝現実が見えるため）
  setRoom(on) {
    this.room.visible = on;
    this.scene.background = on ? new THREE.Color("#070c12") : null;
  }

  buildRoom() {
    const grid = new THREE.GridHelper(20, 40, "#1d3a44", "#10222a");
    grid.position.y = -1.55;
    this.room.add(grid);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(2.6, 64), new THREE.MeshBasicMaterial({ color: "#0d1f27", transparent: true, opacity: 0.6 }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = -1.54;
    this.room.add(floor);
  }

  setScene(k, instant = false) {
    this.k = k;
    this.cards.forEach((c, i) => c.redraw(i === k ? "now" : i < k ? "past" : "future"));
    this.loop.setActive(loopIds(scenes[k]));
    this.script.redraw(); this.nextPanel.redraw();
    if (instant || this.kc == null) this.kc = k;
  }

  setTimer(t) { this.timer = t; }

  addPosts(posts) {
    for (const p of posts) {
      this.posts.push(p);
      const panel = canvasPanel(760, 300, 0.4, (ctx, w, h) => this.drawPost(ctx, w, h, p));
      panel.redraw();
      panel.mesh.position.set(0, -0.45, 0.05);
      panel.mesh.material.opacity = 0;
      this.feedGroup.add(panel.mesh);
      this.postPanels.push(panel);
    }
    while (this.postPanels.length > 5) { const old = this.postPanels.shift(); this.feedGroup.remove(old.mesh); }
    this.feedHead.redraw();
  }

  // ---- 描画
  drawScript(ctx, w, h) {
    const s = scenes[this.k];
    roundRect(ctx, 0, 0, w, h, 40); ctx.fillStyle = "rgba(6,14,20,.78)"; ctx.fill();
    ctx.strokeStyle = "rgba(127,227,196,.55)"; ctx.lineWidth = 4; ctx.stroke();
    ctx.textBaseline = "top";
    ctx.font = `800 46px ${FONT}`; ctx.fillStyle = WARM; ctx.fillText(s.no + " / " + String(N).padStart(2, "0"), 50, 40);
    ctx.font = `800 52px ${FONT}`; ctx.fillStyle = INK;
    const title = wrap(ctx, s.title, w - 330)[0];
    ctx.fillText(title, 260, 36);
    let size = 44, lines;
    const body = s.talk.join("\n");
    for (; size >= 28; size -= 2) {
      ctx.font = `500 ${size}px ${FONT}`;
      lines = wrap(ctx, body, w - 100);
      if (lines.length * size * 1.5 < h - 210) break;
    }
    ctx.fillStyle = INK;
    lines.forEach((l, i) => ctx.fillText(l, 50, 130 + i * size * 1.5));
    const notes = [s.photo && "写真：" + s.photo, s.pending && "未確定：" + s.pending].filter(Boolean);
    ctx.font = `500 26px ${FONT}`; ctx.fillStyle = SUB;
    notes.slice(0, 2).forEach((n, i) => ctx.fillText(wrap(ctx, n, w - 100)[0], 50, h - 80 + i * 34 - (notes.length - 1) * 34));
  }

  drawTimer(ctx, w, h) {
    const t = timerText(this.timer);
    ctx.lineWidth = 26; ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(127,227,196,.18)"; ctx.beginPath(); ctx.arc(w / 2, h / 2, w / 2 - 30, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = t.over ? "#ff6b6b" : t.ratio > 0.85 ? WARM : TEAL;
    ctx.beginPath(); ctx.arc(w / 2, h / 2, w / 2 - 30, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * t.ratio); ctx.stroke();
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = `800 92px ${FONT}`; ctx.fillStyle = t.over ? "#ff8a8a" : INK; ctx.fillText(t.left, w / 2, h / 2 - 10);
    ctx.font = `500 34px ${FONT}`; ctx.fillStyle = SUB; ctx.fillText(t.running ? "残り" : "止まっています", w / 2, h / 2 + 70);
  }

  drawNext(ctx, w, h) {
    const s = scenes[this.k + 1];
    roundRect(ctx, 0, 0, w, h, 30); ctx.fillStyle = "rgba(6,14,20,.7)"; ctx.fill();
    ctx.textBaseline = "top"; ctx.font = `700 34px ${FONT}`; ctx.fillStyle = SUB; ctx.fillText("次", 34, 30);
    if (!s) { ctx.font = `700 44px ${FONT}`; ctx.fillStyle = INK; ctx.fillText("おわり", 34, 100); return; }
    ctx.font = `800 40px ${FONT}`; ctx.fillStyle = WARM; ctx.fillText(s.no, 90, 28);
    ctx.font = `800 44px ${FONT}`; ctx.fillStyle = INK;
    wrap(ctx, s.title, w - 68).slice(0, 2).forEach((l, i) => ctx.fillText(l, 34, 100 + i * 58));
    ctx.font = `500 28px ${FONT}`; ctx.fillStyle = SUB;
    wrap(ctx, s.talk[0], w - 68).slice(0, 3).forEach((l, i) => ctx.fillText(l, 34, 240 + i * 40));
  }

  drawCard(ctx, w, h, s, state) {
    roundRect(ctx, 6, 6, w - 12, h - 12, 30);
    ctx.fillStyle = state === "now" ? "rgba(12,34,42,.92)" : "rgba(8,18,24,.8)"; ctx.fill();
    ctx.lineWidth = state === "now" ? 8 : 3; ctx.strokeStyle = state === "now" ? WARM : "rgba(127,227,196,.5)"; ctx.stroke();
    ctx.textBaseline = "top";
    ctx.font = `900 120px ${FONT}`; ctx.fillStyle = "rgba(127,227,196,.16)"; ctx.textAlign = "right"; ctx.fillText(s.no, w - 30, 20); ctx.textAlign = "left";
    ctx.font = `800 52px ${FONT}`; ctx.fillStyle = state === "past" ? SUB : INK;
    wrap(ctx, s.title, w - 80).slice(0, 2).forEach((l, i) => ctx.fillText(l, 40, 50 + i * 66));
    ctx.font = `500 32px ${FONT}`; ctx.fillStyle = SUB;
    let y = 210;
    for (const line of s.screen) for (const l of wrap(ctx, "・" + line, w - 80)) { if (y > h - 60) break; ctx.fillText(l, 40, y); y += 44; }
  }

  drawPost(ctx, w, h, p) {
    roundRect(ctx, 4, 4, w - 8, h - 8, 26); ctx.fillStyle = "rgba(8,18,24,.86)"; ctx.fill();
    ctx.strokeStyle = "rgba(127,227,196,.35)"; ctx.lineWidth = 3; ctx.stroke();
    ctx.textBaseline = "top";
    ctx.font = `700 34px ${FONT}`; ctx.fillStyle = TEAL; ctx.fillText(p.name || "", 30, 24);
    ctx.font = `500 26px ${FONT}`; ctx.fillStyle = SUB; ctx.fillText(p.user ? "@" + p.user : "", 30 + ctx.measureText(p.name || "").width + 120, 30);
    ctx.font = `500 32px ${FONT}`; ctx.fillStyle = INK;
    wrap(ctx, p.text || "", w - 60).slice(0, 4).forEach((l, i) => ctx.fillText(l, 30, 80 + i * 46));
  }

  // ---- 配置
  // ページのカードは弧の上を流れる。今のページが正面にせり出し、前のページは左、次のページは右へ並ぶ
  placeCard(c, i, f) {
    const d = i - this.kc;                       // 今のページからの距離（なめらかに動く）
    const ad = Math.abs(d);
    const a = Math.sign(d) * Math.min(ad, 1) * 0.42 + d * 0.17 * (ad > 1 ? 1 : ad);   // 正面の左右は広めに空ける
    const near = Math.max(0, 1 - ad);
    const r = ARC_R - near * 0.62, y = ARC_Y + near * 0.04 - Math.min(ad, 6) * 0.015, sc = 1 + near * 1.0;
    c.mesh.position.set(Math.sin(a) * r, y, -Math.cos(a) * r);
    c.mesh.rotation.set(-0.12, -a, 0, "YXZ");
    c.mesh.scale.setScalar(sc);
    c.mesh.renderOrder = ad < 0.5 ? 2 : 1;
    const vis = Math.abs(a) < 1.35;
    c.mesh.visible = vis;
    c.mesh.material.opacity = vis ? Math.min(1, (1.35 - Math.abs(a)) * 3) * (d < -0.5 ? 0.55 : 1) : 0;
  }

  // 指した先のカード（なければ -1）
  pick(origin, dir) {
    const ray = new THREE.Raycaster(origin, dir, 0, 10);
    const hit = ray.intersectObjects(this.cards.map(c => c.mesh), false)[0];
    return hit ? hit.object.userData.index : -1;
  }

  // ミラー表示用：Auraから届いた頭と手を反映
  applyPose(pose) {
    if (!pose) return;
    this.camera.position.fromArray(pose.p);
    this.camera.quaternion.fromArray(pose.q);
    (pose.hands || []).forEach((pts, h) => {
      const g = this.hands[h]; if (!g) return;
      g.visible = Boolean(pts && pts.length);
      if (g.visible) g.children.forEach((m, j) => m.position.set(pts[j * 3], pts[j * 3 + 1], pts[j * 3 + 2]));
    });
  }

  tick(now) {
    const t = now / 1000;
    const dt = Math.min(0.1, (now - (this._last || now)) / 1000); this._last = now;
    this.kc += (this.k - this.kc) * (1 - Math.exp(-dt * 5));
    this.cards.forEach((c, i) => this.placeCard(c, i));
    this.marker.position.set(0, ARC_Y - 0.17 - 0.02, -(ARC_R - 0.62));
    this.loop.spin.rotation.z = -t * 0.15;
    this.loop.tick(now);
    this.postPanels.forEach((p, i) => {
      const ty = 0.22 - (this.postPanels.length - 1 - i) * 0.17;
      p.mesh.position.y += (ty - p.mesh.position.y) * 0.08;
      p.mesh.position.z = -(this.postPanels.length - 1 - i) * 0.04;
      p.mesh.material.opacity += ((i === this.postPanels.length - 1 ? 1 : 0.75) - p.mesh.material.opacity) * 0.08;
    });
    if (!this._lastTimer || now - this._lastTimer > 500) { this._lastTimer = now; this.timerPanel.redraw(); }
  }
}

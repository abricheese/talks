// Aura で見る舞台（v6）。投影（スクリーン）とまったく同じ空間（背景の世界・文字・写真）を、
// Mac の合成で姿を立たせている場所（world.js の SPOT）に本人が立つように置く。天気予報のクロマキーのように、
// 本人はその空間の中に入っている。11/29 本人：
//   - 文字は自分の約1m前に、客席の方を向いて出る（投影と同じ置き方なので、Aura で指した文字を合成の姿も指す）
//   - 背景の世界は自分のうしろ。Mac の映像（合成入り）は目の前の動かせるウィンドウの一つ
//   - 手元の板（スクリーンの映像・台本と残り時間・X投稿）は、文字より手前の低いところに置く
//   - 板は「移動モード」の時だけつまんで動かせる（位置は覚えておく）
// 座標：root＝本人の立ち位置が原点、顔の向き（客席）が +z。space（World.root）＝投影と同じ舞台の座標
import { fitMatrix } from "./camfit.js";
import * as THREE from "three";
import { World, COLORS, BAND, SPOT } from "./world.js";
import { EYE_Y, EYE_Z } from "./stand.js";
import { projectorGeom, projectorView } from "./screenview.js";
import { Dock } from "./dock.js";
import { SparkRenderer } from "@sparkjsdev/spark";
import { breakLines } from "./textmesh.js";
import { scenes, N, FONT, store, timerText, tagText, deck } from "./common.js";
import { buildMonso } from "./owmonso.js";
import { buildKiri, kiriLights } from "./owkiri.js";
import { M as kitM, box as kitBox, cyl as kitCyl, tor as kitTor, ico as kitIco } from "./owkit.js";

const EYE = new THREE.Vector3(0, 1.6, 0);
const PX = 1600;                       // 手元の板の 1m あたりの画素
const KEY = "xrk26-desk6-";            // 置き場所を変えたので、前に覚えた位置は使わない

// 手元の板の初期位置（本人の立ち位置が原点。正面＝+z、本人の右＝-x）。s は大きさ（画素はそのまま）
// 文字は約1m前なので、板はそれより手前（0.55〜0.65m）、目の高さ1.6mから 30〜40°下に置く
export const DESK = {
  mirror: { w: 0.6, h: 0.38, s: 0.62, pos: [-0.3, 1.18, 0.62] },
  notes: { w: 0.64, h: 0.48, s: 0.55, pos: [0.32, 1.18, 0.6] },
  feed: { w: 0.48, h: 0.5, s: 0.5, pos: [0.62, 1.35, 0.5] },
};

function roundRect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

class Panel {
  constructor(name, { w, h, s = 1, pos }, draw) {
    this.name = name; this.w = w; this.h = h; this.draw = draw; this.mode = "idle";
    this.canvas = document.createElement("canvas");
    this.canvas.width = Math.round(w * PX); this.canvas.height = Math.round(h * PX);
    this.tex = new THREE.CanvasTexture(this.canvas); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, depthWrite: false, toneMapped: false }));
    this.mesh.userData.panel = this;
    this.mesh.renderOrder = 20; this.mesh.scale.setScalar(s);
    const saved = store(KEY + name);
    let at = pos; this.q = null;
    // 保存は {p: 位置, q: 向き}（12/1 以前は位置の配列だけ）
    try { if (saved) { const v = JSON.parse(saved); if (Array.isArray(v)) at = v; else if (v && v.p) { at = v.p; this.q = v.q || null; } } } catch {}
    this.mesh.position.fromArray(at);
    this.face();
  }
  // 板の表を登壇者の目のほうへ（舞台の座標の目の位置を、いまの舞台の置き場所で world にして向ける）
  // 12/1 本人「座ったままMRにしたら、立って目線まで上げた板が下を向く。動かしたときの顔の向きを向いて、離したら固定」：
  //   head（world の頭の位置）を渡すと、いまの頭へ向けてその向きを覚える。渡さないときは、覚えた向き（なければ決まった目の位置へ）
  face(head) {
    const par = this.mesh.parent; if (par) par.updateMatrixWorld(true);
    if (head) { this.mesh.lookAt(head); this.q = this.mesh.quaternion.toArray().map(v => +v.toFixed(5)); return; }
    if (this.q) { this.mesh.quaternion.fromArray(this.q); return; }
    this.mesh.lookAt(par ? par.localToWorld(EYE.clone()) : EYE);
  }
  save() { store(KEY + this.name, JSON.stringify({ p: this.mesh.position.toArray().map(v => +v.toFixed(3)), q: this.q })); }
  reset(pos) { this.mesh.position.fromArray(pos); this.q = null; this.face(); store(KEY + this.name, ""); }
  setMode(m) { if (m !== this.mode) { this.mode = m; this.redraw(); } }
  redraw() {
    const ctx = this.canvas.getContext("2d"), W = this.canvas.width, H = this.canvas.height;
    ctx.clearRect(0, 0, W, H);
    roundRect(ctx, 6, 6, W - 12, H - 12, 28);
    ctx.fillStyle = "rgba(6,14,20,.58)"; ctx.fill();
    ctx.lineWidth = this.mode === "idle" ? 3 : 10;
    ctx.strokeStyle = this.mode === "hover" ? COLORS.warm : this.mode === "move" ? "rgba(127,227,196,.95)" : "rgba(127,227,196,.32)";
    ctx.stroke();
    this.draw(ctx, W, H);
    this.tex.needsUpdate = true;
  }
}

// 段落を幅に合わせて文節で折り、入りきらなければ字を小さくする
function drawParas(ctx, paras, x, y, maxW, maxH, size, color, weight = 600) {
  for (let px = size; px >= 18; px = Math.floor(px * 0.92)) {
    const blocks = paras.map(p => breakLines(p, px, weight, maxW, false).lines);
    const lh = px * 1.5, gap = px * 0.6;
    const total = blocks.reduce((a, b) => a + b.length * lh, 0) + gap * (blocks.length - 1);
    if (total <= maxH || px <= 20) {
      ctx.font = `${weight} ${px}px ${FONT}`; ctx.fillStyle = color; ctx.textBaseline = "top";
      let yy = y;
      for (const b of blocks) { for (const l of b) { if (yy + lh > y + maxH + lh * 0.2) return; ctx.fillText(l, x, yy); yy += lh; } yy += gap; }
      return;
    }
  }
}

// 小さな札（手首のボタン・払うときの目印）
function tag(w, h, draw) {
  const c = document.createElement("canvas"); c.width = Math.round(w * 2400); c.height = Math.round(h * 2400);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }));
  mesh.renderOrder = 40;
  return { mesh, redraw: (...a) => { const ctx = c.getContext("2d"); ctx.clearRect(0, 0, c.width, c.height); draw(ctx, c.width, c.height, ...a); tex.needsUpdate = true; } };
}

export class AuraStage {
  /** Sets: 背景の世界（投影と同じ）。quality: "low" で3Dスキャンなし。aspect: 投影の縦横比（Mac の映像が届けば合わせる） */
  constructor({ Sets = null, quality = "high", aspect = 16 / 9 } = {}) {
    this.world = new World({ wipes: false, background: false, Sets, quality, fill: false, rayLine: true });
    this.scene = this.world.scene;
    this.quality = quality;
    if (this.world.sets) this.world.sets.setFloor(false);   // Aura の立体表示では床を描かない
    // Aura の立体表示では、背景の世界を自分のすぐ後ろまで寄せる（振り返ったときに見えるように。11/29 本人）。
    // 文字・写真・自分の立ち位置は投影と同じ場所のまま（背景だけ。奥行きを縮め、大きさも少し小さく）。投影の映像を作るときは元に戻す
    // 12/10 本人「中から見たとき、押しつぶした山や板ではなく、本当の立体に」：ページの組（content.js の auraNear）で、縮めない置き方を選べる（もんそ：奥行きも大きさもそのまま）
    this.near = { s: 0.72, sz: 0.42, pz: 1.3, ...((deck && deck.auraNear) || {}) };
    this.squashOn = true;   // 背景を寄せる（fit のあとで squash が置き直す）
    this.initPlaces();
    this.space = this.world.root;            // 投影と同じ舞台の座標
    this.root = new THREE.Group();           // 本人の立ち位置。XRでは入った場所と向きに合わせて置く
    this.scene.remove(this.space); this.scene.add(this.root); this.root.add(this.space);
    this.spotX = SPOT.x;
    // 12/1 本人「Aura では文字が2、3m左前に見えるのに、Mac のカメラ合成では手を伸ばすとすぐ重なる。レイも合わない」：
    // 合成は投影のカメラ（EYE、登壇者から約4.8m）から見た絵、本物のカメラは演台（約1.8m）。本物のカメラの場所（発表者画面で入れる）に
    // 投影のカメラが重なるよう、舞台を「頭の位置」を中心に縮めて回して置く（頭から見た見え方は同じで、近く、本物のカメラから見ると合成と同じ並びになる）
    try { this.camGeo = JSON.parse(store("xrk26-camgeo") || "null"); } catch { this.camGeo = null; }
    this.fit();
    this.camera = new THREE.PerspectiveCamera(70, 1, 0.03, 80);
    this.k = 0; this.timer = { elapsed: 0, startedAt: null }; this.posts = [];
    this.feat = { mirror: false, cam: false, feed: "auto", qr: true };   // 発表者画面の切り替え（Macから届く）
    this.moveMode = false;
    this.dockSize = new Dock(new THREE.Object3D());    // QR と X の欄の大きさだけ使う（空間には出さない）
    this.space.add(this.world.cover.group);
    this.desk = new THREE.Group(); this.root.add(this.desk);
    // スクリーンの映像：Mac の投影から届いた画像（姿入り）。届かないときはここで描く
    this.rt = new THREE.WebGLRenderTarget(960, 540, { colorSpace: THREE.SRGBColorSpace });
    this.screenCam = new THREE.PerspectiveCamera(38, 16 / 9, 0.05, 80);
    this.frameTex = new THREE.Texture(); this.frameTex.colorSpace = THREE.SRGBColorSpace;
    this.frameAt = 0; this.frameImg = new Image();
    this.frameImg.onload = () => {
      // 12/19 本番「AURAに映るMacの映像がフリーズ」：届く画像の大きさが途中で変わると、最初に作ったテクスチャに収まらず書き込みに失敗し続けて（GL_INVALID_VALUE: Offset overflows texture dimensions）、最後の絵のまま止まっていた。
      // 大きさが変わったら、テクスチャを捨てて作り直す（three.js は同じテクスチャの大きさを後から変えられない）
      const fw = this.frameImg.naturalWidth, fh = this.frameImg.naturalHeight;
      if (this.frameTex.image && (fw !== this.frameW || fh !== this.frameH)) {
        const old = this.frameTex; this.frameTex = new THREE.Texture(); this.frameTex.colorSpace = THREE.SRGBColorSpace;
        if (this.scr.material.map === old) { this.scr.material.map = this.frameTex; this.scr.material.needsUpdate = true; }
        old.dispose();
      }
      this.frameW = fw; this.frameH = fh;
      this.frameTex.image = this.frameImg; this.frameTex.needsUpdate = true; if (this.mirrorLive) this.scr.material.map = this.frameTex;
      const a = this.frameImg.naturalWidth / Math.max(1, this.frameImg.naturalHeight);
      if (a > 0.3 && Math.abs(a - this.aspect) > 0.02) this.setAspect(a);    // 投影の画面の形に合わせて組み直す
    };
    this.panels = {
      notes: new Panel("notes", DESK.notes, (ctx, W, H) => this.drawNotes(ctx, W, H)),
      mirror: new Panel("mirror", DESK.mirror, (ctx, W, H) => {
        ctx.font = `700 24px ${FONT}`; ctx.fillStyle = "#9db3b8"; ctx.textBaseline = "top";
        ctx.fillText(this.mirrorLive ? "スクリーン（Macの映像）" : "スクリーン（Macの映像が届いていないので、ここで描いています）", 28, H - 42);
      }),
      feed: new Panel("feed", DESK.feed, (ctx, W, H) => this.drawFeed(ctx, W, H)),
    };
    const mw = DESK.mirror.w - 0.03, mh = mw * 9 / 16;
    this.scr = new THREE.Mesh(new THREE.PlaneGeometry(mw, mh), new THREE.MeshBasicMaterial({ map: this.rt.texture, toneMapped: false, transparent: true, opacity: 0.95, depthWrite: false }));
    this.scr.position.set(0, DESK.mirror.h / 2 - mh / 2 - 0.015, 0.002); this.scr.renderOrder = 21;
    this.panels.mirror.mesh.add(this.scr);
    this.mirrorLive = false;
    this.setAspect(aspect);
    for (const p of Object.values(this.panels)) { this.desk.add(p.mesh); p.face(); p.redraw(); }
    this.lastTimer = ""; this.lastMirror = 0;
    this.handGroup = new THREE.Group(); this.space.add(this.handGroup);   // ミラー表示用の手の点
    this.buildWrist();
    this.buildSwipe();
    this.buildFloorMark();
    this.placeInfo = null; this.ack = new Map();
  }
  // ---- 12/17 足もとの印：舞台の床（高さ 0）の、立ち位置の小さな輪と、床の決め方・床から目までの高さ。
  // 本物の床から浮いていたり沈んでいたら、置き場所の高さがずれている（チェックリストを見なくても、下を見れば分かる）。
  // 話している間（残り時間が動いている間）は出さない。置き直した直後の 5 秒だけは出す
  buildFloorMark() {
    const g = new THREE.Group(); g.visible = false; g.name = "floor-mark";
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.15, 0.162, 48), new THREE.MeshBasicMaterial({ color: COLORS.teal, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.004; ring.renderOrder = 19; g.add(ring);
    const t = tag(0.26, 0.05, (ctx, W, H, text, warn) => {
      ctx.fillStyle = warn ? COLORS.warm : "rgba(127,227,196,.9)"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      let px = H * 0.62; ctx.font = `800 ${px}px ${FONT}`;
      while (ctx.measureText(text).width > W * 0.96 && px > H * 0.3) { px -= 2; ctx.font = `800 ${px}px ${FONT}`; }
      ctx.fillText(text, W / 2, H / 2);
    });
    t.mesh.material.depthTest = true; t.mesh.material.opacity = 0.8; t.mesh.renderOrder = 19;
    const flat = new THREE.Group(); flat.rotation.y = Math.PI; flat.position.set(0, 0.005, 0.27);   // 客席側に寝かせて、登壇者から読める向き
    t.mesh.rotation.x = -Math.PI / 2; flat.add(t.mesh); g.add(flat);
    this.root.add(g);
    this.floorMark = { g, t, key: "" };
  }
  /** 置き場所の様子（auraplace.js の info）。null で消す */
  setPlaceInfo(info) {
    this.placeInfo = info;
    const fm = this.floorMark; if (!fm) return;
    if (!info) { fm.g.visible = false; return; }
    const recent = performance.now() - (info.changedAt || 0) < 5000;
    fm.g.visible = !this.timer.startedAt || recent || Boolean(info.front);
    const text = this.placeLine();
    const warn = info.eyeH != null && (info.eyeH < 1.0 || info.eyeH > 1.9);
    const key = text + warn;
    const t = performance.now();
    if (key !== fm.key && (t - (fm.at || 0) > 300 || info.front)) { fm.key = key; fm.at = t; fm.t.redraw(text, warn); this.panels.notes.redraw(); }
  }
  /** 足もとと台本の板に出す 1 行：床の決め方と、床から目までの高さ */
  placeLine() {
    const i = this.placeInfo; if (!i) return "";
    if (i.front) return `客席を向いてください ${i.front}`;
    return `床：${i.label}${i.measuring ? "（測っています）" : ""}　目 ${i.eyeH == null ? "?" : (Math.round(i.eyeH * 50) / 50).toFixed(2)}m`;   // 2cm きざみ（頭の小さな動きで書き直さない）
  }
  /** Mac の投影で光った要素（[組, 要素] の並び）。Aura の指した点の色を変える（届いている印） */
  setPointAck(h) { const t = performance.now(); for (const a of h) if (Array.isArray(a) && a.length === 2) this.ack.set(a[0] + "," + a[1], t); }
  /** 指した点：Mac で同じ文字が光っていれば緑、まだなら白 */
  tickAck(now) {
    const hits = this.world.rayHits || [], rays = this.world.rays || [];
    rays.forEach((r, i) => {
      const h = hits[i]; if (!h || !h.hit || !r.dot.material) return;
      const t = h.ci != null ? this.ack.get(h.ci + "," + h.ii) : null, ok = t != null && now - t < 900;
      r.dot.material.color.set(ok ? COLORS.teal : "#ffffff");
      if (ok) r.dot.scale.setScalar(0.04);
    });
  }
  /** 立ち位置の左右（Mac の合成で姿を置いている x）。そこに本人が立つように空間をずらす */
  /** 背景の世界（sets.js の holder）を手前へ寄せる／戻す。pz（舞台の奥行き）を中心に、奥行きは sz、大きさは s に */
  squash(on) {
    const ws = this.world.sets; if (!ws || !ws.holder) return;
    const n = this.near, h = ws.holder; this.squashOn = on;
    if (!on) { h.scale.set(1, 1, 1); h.position.set(0, 0, 0); h.quaternion.identity(); h.updateMatrixWorld(true); return; }
    // 12/1 本人「Aura で振り返ると背景の机がすごく高いところにあって、その空間にいるように見えない」：
    // カメラ合わせ（fit）で文字と写真の空間は頭を中心に縮めて回すが、背景の世界はそれを打ち消して、本物の床（高さ0）に実寸の向きで置く
    const sp = this.space, S = new THREE.Matrix4().compose(sp.position, sp.quaternion, sp.scale).invert()
      .multiply(new THREE.Matrix4().makeTranslation(-(this.spotX != null ? this.spotX : SPOT.x), 0, -SPOT.z))
      .multiply(new THREE.Matrix4().makeTranslation(0, 0, n.pz * (1 - n.sz)))
      .multiply(new THREE.Matrix4().makeScale(n.s, n.s, n.sz));
    S.decompose(h.position, h.quaternion, h.scale);
    h.updateMatrixWorld(true);
  }
  /** 本物のカメラの場所 {d: 立ち位置から前へ(m), h: 高さ(m), l: 左右(m、本人から見て左が＋)}。null なら縮めない（前の置き方） */
  /** MR（現実が見える表示）では、背景の世界を空間に描かない。現実の景色をさえぎるのは文字・写真・手元の板だけにする（12/2 本人：Aura の映像に現実が映らず VR のように見える） */
  /** 12/10 本人「Aura でも 3D の世界が横や後ろに出るように」：ページの組が投影用に作った空間（owmonso.js）を、Aura の立体表示にも同じものを実寸で置く。
   *  投影では世界のほうを動かして見せているので、ここでは今のページの場所（立ち位置と向き）が舞台の原点に来るよう、まるごと逆向きに置く */
  initPlaces() {
    this.mroot = null;
    if (!(deck && /^(monso|furikaeri1215|cm1219x)$/.test(deck.ns) && deck.placeIds && deck.auraBlank)) return;
    try {
      const root = new THREE.Group(); root.matrixAutoUpdate = false; root.visible = false; root.name = "monso-places";
      const states = {}, groups = [], idles = [], items = []; this.mItems = items;
      const w = { FX: {}, idles,
        place: (x, y, z, yaw = 0, o = {}) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = yaw * Math.PI / 180; g.userData.only = o.only || null; g.visible = false; root.add(g); groups.push(g); return g; },
        makePortal: mesh => ({ mesh }),
        item: (id, o) => { items.push([id, o]); return o; },
        mkTrophy: p => { const G = kitM("#ffd21f", { rough: 0.3, metal: 0.6, e: 0.25 }); kitBox(p, 0.5, 0.14, 0.5, "#151515", 0, 0, 0); kitCyl(p, 0.07, 0.16, 0.42, G, 0, 0.14, 0, 16); kitCyl(p, 0.36, 0.1, 0.5, G, 0, 0.56, 0, 20); kitTor(p, 0.2, 0.035, G, 0.38, 0.84, 0, 16); kitTor(p, 0.2, 0.035, G, -0.38, 0.84, 0, 16); kitIco(p, 0.12, kitM("#fff6c8", { e: 1.5, flat: true }), 0, 1.25, 0, 0); return p; } };
      (deck.ns === "cm1219x" ? buildKiri : buildMonso)(w, (id, pos, yaw, mood, o) => { const k = (o && o.sig) || 1; states[id] = new THREE.Matrix4().makeRotationY(yaw * Math.PI / 180).scale(new THREE.Vector3(k, k, k)).setPosition(pos.x, pos.y, pos.z).invert(); });
      root.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
      // 明かり（この空間が出ているあいだだけ効く。部屋の中の、やわらかい昼の明るさ）
      if (deck.ns === "cm1219x") {   // 12/19 霧島：外の昼の光。遠くの山（100m 前後）まで描けるよう、見える距離を伸ばす（カメラはこのあとで作られるので、最初の1回だけここで直す）
        kiriLights(root); idles.push((t, st) => { const c = st && st.camera; if (c && c.far < 260) { c.far = 260; c.updateProjectionMatrix(); } });
      } else {
      root.add(new THREE.HemisphereLight("#fff8ea", "#b99a78", 1.7)); root.add(new THREE.AmbientLight("#ffffff", 0.35)); { const d = new THREE.DirectionalLight("#ffffff", 1.3); d.position.set(3, 8, 6); root.add(d); root.add(d.target); }
      }
      this.mroot = root; this.mStates = states; this.mGroups = groups; this.mIdles = idles; this.scene.add(root);
    } catch (e) { console.warn("もんその空間を Aura に置けませんでした", e); this.mroot = null; }
  }
  tickPlaces(now) {
    const root = this.mroot; if (!root) return;
    const ws = this.world.sets, h = ws && ws.holder, k = this.world.k, pid = deck.placeIds[k], inv = this.mStates[(deck.auraPlace && deck.auraPlace[pid]) || pid];   // 寄りの場所（ポスター・スクリーン・メガネ）は、Aura ではその部屋の立ち位置のまま
    const show = Boolean(h && inv && deck.auraBlank.includes(k) && !this.worldHidden);
    root.visible = show; if (!show) return;
    for (const it of this.mItems || []) it[1].visible = it[0] === pid;
    h.updateWorldMatrix(true, false); root.matrix.copy(h.matrixWorld).multiply(inv); root.matrixWorldNeedsUpdate = true;
    for (const g of this.mGroups) g.visible = !g.userData.only || g.userData.only.includes(pid);
    for (const f of this.mIdles) { try { f(now / 1000, this); } catch { /* 飾りの動きだけ */ } }
  }
  hideWorld(on) { this.worldHidden = on; const ws = this.world.sets; if (ws && ws.holder) ws.holder.visible = !on; const ff = this.world.farFloor; if (ff && on) ff.visible = false; }
  setCamGeo(g) {
    if (g && !(g.d > 0.3 && g.d < 15)) g = null;
    this.camGeo = g; store("xrk26-camgeo", g ? JSON.stringify(g) : ""); this.fit();
  }
  fit() {
    const { M, s } = fitMatrix(this.camGeo, this.spotX);
    M.decompose(this.space.position, this.space.quaternion, this.space.scale); this.space.updateMatrixWorld(true);
    this.fitScale = s;
    if (this.squashOn) this.squash(true);
  }
  setSpot(x) {
    if (!Number.isFinite(x) || Math.abs(x) > 4) return; this.spotX = x; this.fit();
    // Mac で合わせた立ち位置に合わせて、左下の登壇者の場所と文字・写真の置き方も同じに
    const dx = +(x - SPOT.x).toFixed(3); if (dx !== this.standDx) { this.standDx = dx; if (this.aspect) this.setAspect(this.aspect); }
  }
  /** 3Dスキャンを描く（renderer が決まってから） */
  useRenderer(renderer) {
    if (this.spark || this.quality === "low" || !this.world.sets || globalThis.__NOSPLAT) return;
    try { this.spark = new SparkRenderer({ renderer }); this.scene.add(this.spark); } catch (e) { console.warn("splat", e); }
  }
  /** 投影の画面の形（縦横比）。文字・写真・背景の置き方を投影と同じにする */
  setAspect(a) {
    this.aspect = a;
    this.geom = projectorGeom(a);
    const g = this.geom, ch = 2 * g.halfH, cw = ch * a;
    this.world.setView(projectorView(a, this.dockSize, this.standDx != null ? { dx: this.standDx } : true));
    // 表紙：投影で画面いっぱいに見える大きさで、帯の奥行きに、客席へ向けて
    this.world.layoutCover(cw, ch);
    this.world.cover.group.position.set(0, g.cy, BAND.z); this.world.cover.group.rotation.set(0, 0, 0);
    this.world.setViewport(1200, 60);
    this.screenCam.fov = g.fov; this.screenCam.aspect = a; this.screenCam.updateProjectionMatrix();
    if (this.rt) this.rt.setSize(Math.round(540 * a), 540);
  }
  // ---- 左手首のボタン（左の手のひらを顔に向けると出る。右手の人差し指で押す）
  buildWrist() {
    this.wrist = new THREE.Group(); this.wrist.visible = false; this.scene.add(this.wrist);
    const S = 0.04;
    const btn = (name, x, y, label) => {
      const t = tag(S, S, (ctx, W, H, on, flash) => {
        roundRect(ctx, 4, 4, W - 8, H - 8, W * 0.22);
        ctx.fillStyle = flash ? "rgba(255,196,107,.95)" : on ? "rgba(127,227,196,.92)" : "rgba(6,14,20,.86)"; ctx.fill();
        ctx.lineWidth = 6; ctx.strokeStyle = on || flash ? "#fff" : "rgba(127,227,196,.8)"; ctx.stroke();
        ctx.fillStyle = on || flash ? "#06121a" : "#eef7f5"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        const text = label(); let px = W * 0.25; ctx.font = `900 ${px}px ${FONT}`;
        while (ctx.measureText(text).width > W * 0.8 && px > W * 0.12) { px -= W * 0.01; ctx.font = `900 ${px}px ${FONT}`; }
        ctx.fillText(text, W / 2, H / 2);
      });
      t.mesh.position.set(x, y, 0); this.wrist.add(t.mesh);
      return { name, ...t, near: false, flashUntil: 0, key: null };
    };
    const P = 0.048, f = this.feat;
    // 真ん中の段に一番使うもの（左から 戻す・計る・移動）。上の段に表示の切り替え。
    // 12/1 本人「ミラーを移動の下に、戻すはミラーの位置に（戻すがうっかり押されがち）」：ミラーは「移動」の真下、移動中だけ出る「戻す」は真ん中の段の左
    this.buttons = [
      btn("reset", -P, 0, () => "戻す"),
      btn("timer", 0, 0, () => (this.timer.startedAt ? "止める" : "計る")),
      btn("move", P, 0, () => (this.moveMode ? "移動中" : "移動")),
      btn("cam", -P, P, () => "映像"),
      btn("feed", 0, P, () => "X"),
      btn("qr", P, P, () => "QR"),
      btn("timer-reset", 0, -P, () => "0に戻す"),
      btn("mirror", P, -P, () => "ミラー"),
      btn("cal", -P, -P, () => "合わせ"),
      btn("bg", P, -2 * P, () => (this.bgOn ? "背景あり" : "背景なし")),
      // 12/10 本人「ボタンの右側が押しやすいと話したのに、よく使うボタンのさらに右側に配置したのが良くない」：本番中に押すもの（移動・ミラー・QR・背景、計る・X）がいちばん右と、そのとなり。
      // 位置や透過の直し（始まる前に合わせるもの）は、いちばん左の列へ。高さ＝今の頭の高さに舞台を合わせ直す、↑↓＝5cm ずつ、前透過＝正面（客席）だけ現実が見える窓
      btn("hole-set", -2 * P, 2 * P, () => (this.holeSetup ? "点" + (this.holePts || 0) + " 完了" : "窓設定")),   // 透過する範囲を自分で決める：押してから、窓の角にしたい場所を右手か左手でつまんでいく（3点以上）。もう一度押すと完了
      // 12/19 本人：床合わせは「ここを正面」にまとめた（押して2秒後の頭の場所・向き・高さで置き直す）。ボタンはなくした   // 12/17：立った状態で押す。今の頭（目 1.62m）と、測れたら現実の床で高さを決め直す
      btn("front", -P, 2 * P, () => (this.placeInfo && this.placeInfo.front ? "客席へ " + this.placeInfo.front : "ここを正面")),   // 12/17：押して 2 秒後（手首から目を離して客席を向いたところ）の場所と向きに舞台を置き直す
      btn("up", -2 * P, 0, () => "↑"),
      btn("down", -2 * P, -P, () => "↓"),
      btn("hole", -2 * P, -2 * P, () => (this.holeOn ? "前透過中" : "前透過")),
      btn("hole-w", 0, -2 * P, () => "窓 広く"),
      btn("hole-n", -P, -2 * P, () => "窓 狭く"),   // 12/2 本人：背景の世界を出す／消す（パススルーとVRの切り替え）   // 12/1 会場でのカメラの位置合わせ（移動中だけ出す。うっかり押さないように）
    ];
    this.tickWrist(0);
  }
  /** 手首のボタンを出す。pos: 置く場所（world）、q: 向き（顔へ向ける） */
  showWrist(on, pos, q) {
    this.wrist.visible = on;
    if (!on) { for (const b of this.buttons) b.near = false; return; }
    this.wrist.position.copy(pos); this.wrist.quaternion.copy(q);
    this.buttons.find(b => b.name === "reset").mesh.visible = this.moveMode;
    this.buttons.find(b => b.name === "cal").mesh.visible = this.moveMode;
    for (const n of ["hole-w", "hole-n"]) this.buttons.find(b => b.name === n).mesh.visible = Boolean(this.holeOn);   // 窓の広さは、前透過のあいだだけ        // 「戻す」は移動モードの時だけ
    this.wrist.updateMatrixWorld(true);
  }
  /** 押した指先（world）。押されたボタンの名前を返す（指を離してからでないと次は押せない） */
  pressAt(tip, now) {
    if (!this.wrist.visible || !tip) return null;
    let hit = null; const wp = new THREE.Vector3();
    for (const b of this.buttons) {
      if (!b.mesh.visible) continue;
      const d = b.mesh.getWorldPosition(wp).distanceTo(tip);
      if (d < 0.022 && !b.near && now > b.flashUntil + 350) { hit = b.name; b.flashUntil = now + 350; }
      if (d < 0.022) b.near = true; else if (d > 0.04) b.near = false;
    }
    return hit;
  }
  tickWrist(now) {
    for (const b of this.buttons) {
      const f = this.feat;
      const on = b.name === "move" ? this.moveMode : b.name === "timer" ? Boolean(this.timer.startedAt)
        : b.name === "mirror" ? f.mirror : b.name === "cam" ? f.cam : b.name === "feed" ? f.feed !== "off" : b.name === "qr" ? f.qr : b.name === "bg" ? Boolean(this.bgOn) : b.name === "hole" ? Boolean(this.holeOn) : b.name === "hole-set" ? Boolean(this.holeSetup) : false;
      const flash = now < b.flashUntil;
      const fr = b.name === "front" && this.placeInfo ? this.placeInfo.front : 0;
      const key = (on || Boolean(fr)) + "|" + flash + (b.name === "hole-set" ? "|" + this.holeSetup + this.holePts : "") + (b.name === "front" ? "|" + fr : "");
      if (key !== b.key) { b.key = key; b.redraw(on || Boolean(fr), flash); }
    }
  }

  // ---- 払っている手のそばの目印（どれだけ払えたか、離すと送るか）
  buildSwipe() {
    this.swipe = tag(0.16, 0.045, (ctx, W, H, p, dir, will) => {
      roundRect(ctx, 4, 4, W - 8, H - 8, H / 2); ctx.fillStyle = "rgba(6,14,20,.75)"; ctx.fill();
      const mid = W / 2, len = (W / 2 - 14) * p;
      ctx.fillStyle = will ? COLORS.teal : "rgba(127,227,196,.45)";
      // 登壇者から見て右へ払う＝次へ（目印も見たまま右へ伸びる）
      if (dir >= 0) ctx.fillRect(mid, H * 0.38, len, H * 0.24); else ctx.fillRect(mid - len, H * 0.38, len, H * 0.24);
      ctx.fillStyle = "#eef7f5"; ctx.font = `800 ${H * 0.42}px ${FONT}`; ctx.textBaseline = "middle"; ctx.textAlign = "center";
      if (will) ctx.fillText(dir > 0 ? "離すと次へ" : "離すと前へ", dir > 0 ? W * 0.27 : W * 0.73, H / 2);
    });
    this.swipe.mesh.visible = false;
    this.scene.add(this.swipe.mesh);
  }
  /** pos=null で消す */
  showSwipe(pos, q, p, dir, will) {
    const s = this.swipe;
    if (!pos) { s.mesh.visible = false; return; }
    s.mesh.visible = true; s.mesh.position.copy(pos); s.mesh.quaternion.copy(q);
    const key = Math.round(p * 20) + "|" + dir + "|" + will;
    if (key !== s.key) { s.key = key; s.redraw(p, dir, will); }
  }

  setMoveMode(on) {
    this.moveMode = on;
    for (const p of Object.values(this.panels)) p.setMode(on ? "move" : "idle");
  }
  /** 移動モード中に指している板を光らせる */
  setHover(panel) {
    for (const p of Object.values(this.panels)) p.setMode(!this.moveMode ? "idle" : p === panel ? "hover" : "move");
  }

  /** 舞台を置き直したあと、板を目のほうへ向け直す */
  faceDesk() { for (const p of Object.values(this.panels)) p.face(); }
  resetDesk() { for (const [n, p] of Object.entries(this.panels)) p.reset(DESK[n].pos); }
  get pickables() { return Object.values(this.panels).map(p => p.mesh); }

  setScene(k, instant = false) {
    this.k = k;
    this.world.go(k, { instant });
    this.panels.notes.redraw();
  }
  setTimer(t) { this.timer = t; }
  setFeat(f) { if (f) Object.assign(this.feat, f); }
  addPosts(posts) { this.posts.push(...posts); this.posts = this.posts.slice(-6); this.panels.feed.redraw(); }
  /** Mac の投影から届いた画面（data URL の JPEG） */
  setMirrorFrame(d) { if (typeof d === "string" && d.startsWith("data:image/")) { this.frameAt = performance.now(); this.frameImg.src = d; } }

  drawNotes(ctx, W, H) {
    const s = scenes[this.k], nx = scenes[this.k + 1];
    const t = timerText(this.timer);
    ctx.textBaseline = "top";
    ctx.font = `800 32px ${FONT}`; ctx.fillStyle = COLORS.warm; ctx.fillText(`${this.k + 1} / ${N}`, 36, 34);
    // 12/17：床の決め方と床から目までの高さ（ずれていたら、ここで気づける）
    const pl = this.placeLine && this.placeLine();
    if (pl) { const pi = this.placeInfo, bad = pi.eyeH != null && (pi.eyeH < 1.0 || pi.eyeH > 1.9); ctx.font = `600 22px ${FONT}`; ctx.fillStyle = bad || pi.front ? COLORS.warm : "#9db3b8"; ctx.fillText(pl, 36, 72); }
    // 残り時間（右上）
    ctx.textAlign = "right";
    ctx.font = `900 62px ${FONT}`; ctx.fillStyle = t.over ? COLORS.coral : t.ratio > 0.85 ? COLORS.warm : "#eef7f5";
    ctx.fillText(t.left, W - 36, 22);
    const lw = ctx.measureText(t.left).width;
    ctx.font = `600 24px ${FONT}`; ctx.fillStyle = "#9db3b8";
    ctx.fillText(t.running ? "残り" : "残り（止まっています）", W - 36 - lw - 14, 48);
    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(127,227,196,.25)"; ctx.fillRect(36, 98, W - 72, 4);
    ctx.fillStyle = t.over ? COLORS.coral : COLORS.teal; ctx.fillRect(36, 98, (W - 72) * t.ratio, 4);
    ctx.font = `900 42px ${FONT}`; ctx.fillStyle = COLORS.teal;
    ctx.fillText(breakLines(s.title, 42, 900, W - 72, false).lines[0] || "", 36, 120);
    const nextH = nx ? 62 : 0;
    drawParas(ctx, s.talk || [], 36, 184, W - 72, H - 184 - nextH - 28, 38, "#eef7f5");
    if (nx) {
      ctx.fillStyle = "rgba(127,227,196,.18)"; ctx.fillRect(36, H - nextH - 16, W - 72, 2);
      ctx.font = `700 26px ${FONT}`; ctx.fillStyle = "#9db3b8";
      ctx.fillText(`次　${breakLines(nx.title, 26, 700, W - 130, false).lines[0] || ""}`, 36, H - nextH + 2);
    }
  }
  drawFeed(ctx, W, H) {
    ctx.textBaseline = "top";
    const tagS = tagText();
    let px = 30; ctx.font = `800 ${px}px ${FONT}`;
    while (ctx.measureText(tagS).width > W - 60 && px > 18) { px -= 2; ctx.font = `800 ${px}px ${FONT}`; }
    ctx.fillStyle = COLORS.teal; ctx.fillText(tagS, 30, 28);
    if (!this.posts.length) { ctx.font = `600 24px ${FONT}`; ctx.fillStyle = "#9db3b8"; ctx.fillText("まだ投稿なし", 30, 80); }
    let y = 80;
    for (const p of [...this.posts].reverse()) {
      const lines = breakLines((p.text || "").replace(/\s+/g, " ").trim(), 26, 600, W - 70, false).lines.slice(0, 3);
      const h = 44 + lines.length * 36;
      if (y + h > H - 20) break;
      ctx.fillStyle = "rgba(127,227,196,.08)"; roundRect(ctx, 20, y, W - 40, h, 16); ctx.fill();
      ctx.font = `700 24px ${FONT}`; ctx.fillStyle = COLORS.teal; ctx.fillText(p.name || "", 36, y + 10);
      ctx.font = `600 26px ${FONT}`; ctx.fillStyle = "#eef7f5";
      lines.forEach((l, i) => ctx.fillText(l, 36, y + 44 + i * 36));
      y += h + 12;
    }
  }

  /** Mac のミラー表示用：Aura から届いた頭と手（舞台の座標）を当てる */
  applyPose(pose) {
    if (!pose) return;
    this.space.updateMatrixWorld(true);
    if (pose.p) this.camera.position.fromArray(pose.p).applyMatrix4(this.space.matrixWorld);
    if (pose.q) this.camera.quaternion.fromArray(pose.q).premultiply(this.space.getWorldQuaternion(new THREE.Quaternion()));
    if (!this.handDots) {
      const g = new THREE.SphereGeometry(0.012, 10, 8), mt = new THREE.MeshBasicMaterial({ color: COLORS.teal });
      this.handDots = [0, 1].map(() => { const h = new THREE.Group(); for (let j = 0; j < 6; j++) h.add(new THREE.Mesh(g, mt)); this.handGroup.add(h); return h; });
    }
    const pts = [];
    this.handDots.forEach((h, i) => {
      const a = (pose.hands || [])[i];
      h.visible = Boolean(a && a.length >= 18);
      if (!h.visible) return;
      h.children.forEach((m, j) => m.position.set(a[j * 3], a[j * 3 + 1], a[j * 3 + 2]));
      pts.push(h.children[2].position.clone().applyMatrix4(this.space.matrixWorld));
    });
    this.setHands(pts);
    this.setPointers(raysOf(pose));
  }

  /** 手の位置（world座標の配列）。近くの要素を押しのけて光らせる */
  setHands(points) { this.world.pushers = points.map(p => ({ p, r: 0.28 })); }
  /** 指している向き（舞台の座標の { o, d }）。帯の文字を光らせる */
  setPointers(rays) { this.world.pointers = rays; }

  /** スクリーンの映像を板に出す。Mac の画像が届いていればそれ、なければ投影のカメラの向きからここで描く。
   *  renderer.xr は呼ぶ側で外す */
  renderMirror(renderer, now) {
    const live = this.frameAt > 0 && now - this.frameAt < 2500;
    if (live !== this.mirrorLive) {
      this.mirrorLive = live;
      this.scr.material.map = live && this.frameTex.image ? this.frameTex : this.rt.texture;
      this.scr.material.needsUpdate = true;
      this.panels.mirror.redraw();
    }
    if (live || now - this.lastMirror < 80) return;
    this.lastMirror = now;
    const c = this.screenCam, t = now / 1000, g = this.geom, E = g.eye;
    const a = Math.sin(t * 0.11) * 0.035;
    c.position.set(E.x + Math.sin(a) * E.z, E.y, E.z * Math.cos(a));
    c.up.set(0, 1, 0); c.lookAt(0, g.lookY, 0);
    c.updateMatrix();
    c.matrix.premultiply(this.space.matrixWorld);   // 舞台の置き場所に合わせる
    c.matrix.decompose(c.position, c.quaternion, c.scale);
    c.updateMatrixWorld(true);
    const bg = this.scene.background;
    this.scene.background = this.world.bgCol ? this.world.bgCol.clone() : new THREE.Color(COLORS.bg);
    const ff = this.world.farFloor; if (ff) ff.visible = true;
    const ws = this.world.sets; if (ws) { ws.setFloor(true); this.squash(false); }
    const hv = ws && ws.holder ? ws.holder.visible : true; if (ws && ws.holder) ws.holder.visible = !this.blanked;   // MR では背景の世界を空間に描かない（hideWorld）。スクリーンの板の中には描く
    const wv = this.wrist.visible, sv = this.swipe.mesh.visible;
    const fmv = this.floorMark && this.floorMark.g.visible; if (this.floorMark) this.floorMark.g.visible = false;
    this.desk.visible = false; this.handGroup.visible = false; this.wrist.visible = false; this.swipe.mesh.visible = false;
    const old = renderer.getRenderTarget();
    try { renderer.setRenderTarget(this.rt); renderer.clear(); renderer.render(this.scene, c); }
    catch (e) { console.warn("スクリーンの板の描画", e); }
    finally { renderer.setRenderTarget(old); }
    if (ws && ws.holder) ws.holder.visible = hv;
    this.desk.visible = true; this.handGroup.visible = true; this.wrist.visible = wv; this.swipe.mesh.visible = sv; if (this.floorMark) this.floorMark.g.visible = fmv;
    if (ff) ff.visible = false;
    if (ws) { ws.setFloor(false); this.squash(true); }
    this.scene.background = bg;
  }
  tick(now) {
    const tt = timerText(this.timer).left + (this.timer.startedAt ? "r" : "");
    if (tt !== this.lastTimer) { this.lastTimer = tt; this.panels.notes.redraw(); }
    this.tickWrist(now);
    this.world.tick(now);
    if (this.ack && this.ack.size) this.tickAck(performance.now());
    // ページ集が「このページは前の版の背景を出さない」と決めているページ（content.js の auraBlank。内容と関係のない背景を出さない）
    const bl = deck && deck.auraBlank; if (bl) { const ws = this.world.sets, b = bl.includes(this.world.k); if (ws && ws.holder) { if (b) ws.holder.visible = false; else if (this.blanked) ws.holder.visible = !this.worldHidden; } this.blanked = b; }
    this.tickPlaces(now);
  }
}

/** pose.rays（[ox,oy,oz,dx,dy,dz] の並び）を { o, d } に */
export function raysOf(pose) {
  return (pose && pose.rays || []).filter(r => Array.isArray(r) && r.length === 6 && r.every(Number.isFinite))
    .map(r => ({ o: new THREE.Vector3(r[0], r[1], r[2]), d: new THREE.Vector3(r[3], r[4], r[5]).normalize() }));
}

// Aura（WebXR）で、舞台（文字・写真・手元の板）を現実のどこに置くかを決める。
// 12/15 振り返り会の本番「AURAのその時の状態でプレゼン空間の位置や高さが変わり、指差しなどがしづらくなる」への直し（12/17）。
//   これまで：入ったとき・握ったとき・本体の位置リセットのたびに「そのときの頭の場所と顔の向き」へ置き直していた。
//     手で握る形（マイクを持つ等）でも置き直しが走り、頭が 0.4m 飛んだだけでも舞台が頭について動いた。高さも置き直すたびに頭から決め直していた
//   これから：
//   ・高さは現実の床に合わせて一度決めたら動かさない。床は ①AURA が見つけた床（hit-test・平面）②本体の床（local-floor、頭が床から 1.15〜2.0m のとき）
//     ③どちらもないときだけ目の高さ（174cm の本人で 1.62m）から。③で入ったあと頭が 15cm 以上高いまま 2 秒続いたら（座って入って立った）、そこで上げ直す
//   ・場所と向きは、入ったときと手首の「ここを正面」を押した 2 秒後（手首から目を離して客席を向いたところ）だけで決める
//   ・本体が原点を動かしたとき（reset）は、その動きを打ち消して舞台を現実の同じ場所に残す
//   ・アンカー（anchors）が使えれば、舞台をアンカーにつないで現実に固定する。保存できれば（persistent anchor）、次に入ったときも同じ場所に出す
// three.js の計算だけで、XR の物（session・frame）は渡されたものを使う（node でまねて確かめられる）
import * as THREE from "three";

export const EYE_H = 1.62;                    // 本人（174cm）の目の高さ
export const HEAD_FLOOR = [1.0, 2.2];         // 頭から床までとしてありえる距離（座っている〜立っている）
export const LOCAL_FLOOR_OK = [1.15, 2.0];    // 本体の床（local-floor）を信じる、頭の高さの範囲
const RAISE = { dy: 0.15, ms: 2000 };         // 目の高さから決めたとき：これだけ高い頭がこれだけ続いたら上げ直す
export const SRC_LABEL = { floor: "AURAの床", hit: "床を測った", plane: "床を測った", head: "目の高さから", anchor: "前回の場所" };

const V = () => new THREE.Vector3();
const Y = new THREE.Vector3(0, 1, 0);

/** 頭の向き → 舞台の回転（y）。舞台の +z（客席）が顔の向き */
export function ryFromHead(q) {
  const f = V().set(0, 0, -1).applyQuaternion(q);
  return Math.atan2(-f.x, -f.z) + Math.PI;
}
/** 置き場所 { x, z, ry, floorY } ⇄ 行列 */
export function poseMatrix(p) {
  return new THREE.Matrix4().compose(V().set(p.x, p.floorY, p.z), new THREE.Quaternion().setFromAxisAngle(Y, p.ry), V().set(1, 1, 1));
}
export function poseFromMatrix(M) {
  const pos = V(), q = new THREE.Quaternion(), s = V();
  M.decompose(pos, q, s);
  const e = new THREE.Euler().setFromQuaternion(q, "YXZ");   // 立てたまま（左右の回りだけ）
  return { x: pos.x, z: pos.z, floorY: pos.y, ry: e.y };
}
/** 本体の原点が動いた（reset の transform：新しい原点の、古い座標での姿勢）。舞台を現実の同じ場所に残す */
export function applyReset(p, T) { return poseFromMatrix(T.clone().invert().multiply(poseMatrix(p))); }
/** 知らせのない原点の飛び：頭から見た舞台をそのまま保つ */
export function keepWithHead(p, prevHead, head) { return poseFromMatrix(head.clone().multiply(prevHead.clone().invert()).multiply(poseMatrix(p))); }
/** 床の候補（{ y, ny：面の上向きの成分 }）から床の高さ。頭から床としてありえる距離の、水平な面のうち一番低いもの */
export function floorFromCandidates(cands, headY) {
  let best = null;
  for (const c of cands || []) {
    if (!c || !Number.isFinite(c.y) || !(c.ny > 0.9)) continue;
    const d = headY - c.y;
    if (d < HEAD_FLOOR[0] || d > HEAD_FLOOR[1]) continue;
    if (best == null || c.y < best) best = c.y;
  }
  return best;
}
export function median(a) { const s = [...a].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : null; }

export class AuraPlacer {
  /** eye：目の高さを決めて使う（?eye=）。store：保存（common.js の store） */
  constructor({ eye = 0, store = null, key = "xrk26-aura-anchor", now = () => performance.now() } = {}) {
    this.eye = eye > 0.8 ? eye : EYE_H; this.eyeFixed = eye > 0.8;
    this.store = store; this.key = key; this.clock = now;
    this.pose = null; this.src = ""; this.adj = 0; this.ver = 0;
    this.prevHead = null; this.prevAt = 0;
    this.measureUntil = 0; this.samples = [];
    this.frontAt = 0; this.highSince = 0;
    this.anchor = null; this.anchorBusy = false; this.anchorTracked = false; this.anchorOk = true;
    this.restored = null; this.restorePending = false; this.restoreUntil = 0;
    this.hitSources = []; this.resetT = null; this.resetNoT = false;
    this.log = [];            // 何が起きたか（確かめる用。window.__aura.place に出す）
    this.changedAt = 0;
  }
  note(t) { this.log.push([Math.round(this.clock()), t]); if (this.log.length > 30) this.log.shift(); }

  /** 空間に入った直後に呼ぶ（待たなくてよい）。hit-test の源と、前回のアンカーの呼び戻しを始める */
  async start(session, { localFloor = false } = {}) {
    this.session = session; this.localFloor = localFloor;
    try {
      const id = this.store && this.store(this.key);
      if (id && session.restorePersistentAnchor) {
        this.restorePending = true;
        session.restorePersistentAnchor(id).then(a => { this.restored = a; this.note("前回のアンカーを呼び戻した"); }, () => { this.restorePending = false; this.note("前回のアンカーはない"); });
      }
    } catch { this.restorePending = false; }
    try {
      if (session.requestHitTestSource && typeof XRRay !== "undefined") {
        const viewer = await session.requestReferenceSpace("viewer");
        for (const d of [[0, -1, 0], [0, -1, -0.6], [0, -1, -1.4], [0.5, -1, -0.5], [-0.5, -1, -0.5]]) {
          const n = Math.hypot(...d);
          this.hitSources.push(await session.requestHitTestSource({ space: viewer, offsetRay: new XRRay({ x: 0, y: 0, z: 0, w: 1 }, { x: d[0] / n, y: d[1] / n, z: d[2] / n, w: 0 }) }));
        }
        this.note("床の当たり判定あり");
      }
    } catch (e) { this.note("床の当たり判定なし：" + (e && e.message || e)); }
  }
  stop() { for (const s of this.hitSources) { try { s.cancel(); } catch { /* もう終わっている */ } } this.hitSources = []; this.dropAnchor(); }

  /** 本体の原点が動いた（XRReferenceSpace の reset） */
  onReset(ev) {
    const t = ev && ev.transform;
    if (t && t.matrix) { this.resetT = new THREE.Matrix4().fromArray(t.matrix); this.note("本体が原点を動かした（動きを打ち消す）"); }
    else { this.resetNoT = true; this.note("本体が原点を動かした（動きの知らせなし）"); }
  }
  /** 手首の「ここを正面」：2秒後の頭の場所と向きで置く（押すときは手首を見ているので） */
  requestFront() { this.frontAt = this.clock() + 2000; this.note("ここを正面（2秒後）"); }
  /** 手首の「床合わせ」：立っている前提で、今の頭から決め直し、4秒のあいだ床を測れたらそちらにする */
  requestFloor(headY) {
    if (!this.pose) return;
    this.pose.floorY = headY - this.eye; this.src = "head"; this.adj = 0; this.samples = []; this.measureUntil = this.clock() + 4000; this.highSince = 0;
    this.changed("床合わせ（目の高さから。測れたら床へ）");
  }
  /** 手首の「↑」「↓」 */
  nudge(d) { if (!this.pose) return; this.pose.floorY += d; this.adj = +(this.adj + d).toFixed(3); this.measureUntil = 0; this.changed("高さを手で " + (d > 0 ? "+" : "") + d); }
  changed(why) { this.ver++; this.changedAt = this.clock(); this.dropAnchor(); if (why) this.note(why); }
  dropAnchor() {
    if (this.anchor) { try { this.anchor.delete && this.anchor.delete(); } catch { /* もう消えている */ } }
    this.anchor = null; this.anchorTracked = false;
  }

  /** 毎フレーム。headM：頭の姿勢（参照空間の座標）。置き場所が変わったら true */
  frame(frame, ref, headM, now = this.clock()) {
    const head = V(), q = new THREE.Quaternion(); headM.decompose(head, q, V());
    let moved = false;
    const ta = frame && frame.trackedAnchors;
    // 1. はじめて：頭の場所と向き。高さは本体の床（ありえる高さのとき）か、目の高さから
    if (!this.pose) {
      const trust = this.localFloor && !this.eyeFixed && head.y > LOCAL_FLOOR_OK[0] && head.y < LOCAL_FLOOR_OK[1];
      this.pose = { x: head.x, z: head.z, ry: ryFromHead(q), floorY: trust ? 0 : head.y - this.eye };
      this.src = trust ? "floor" : "head";
      this.measureUntil = now + 8000;
      if (this.restorePending) this.restoreUntil = now + 4000;
      this.ver++; this.changedAt = now; moved = true;
      this.note("入った：" + SRC_LABEL[this.src]);
    }
    // 2. 本体の原点の動き
    if (this.resetT) {
      if (!this.anchorTracked) { this.pose = applyReset(this.pose, this.resetT); moved = true; }
      this.resetT = null; this.resetNoT = false;
    } else if (this.prevHead && now - this.prevAt < 1000 && !this.anchorTracked) {
      // 知らせのない飛び：向きが 1 コマで 30°以上変わったら（人の動きではありえない＝原点の回し直し）頭から見た舞台を保つ。
      // 場所だけの飛び（追跡が戻ったとき等）は現実の側が正しいので、舞台は動かさない
      const qa = new THREE.Quaternion().setFromRotationMatrix(this.prevHead);
      if (this.resetNoT || qa.angleTo(q) > 0.5) { this.pose = keepWithHead(this.pose, this.prevHead, headM); moved = true; this.note("原点の飛び：頭から見た舞台を保った"); }
      this.resetNoT = false;
    }
    // 3. 前回のアンカー（呼び戻せて、現実の中で見つかったら、そこへ）
    if (this.restored && now < this.restoreUntil && !this.anchor) {
      const p = ta && ta.has(this.restored) && frame.getPose(this.restored.anchorSpace, ref);
      if (p) {
        this.anchor = this.restored; this.restored = null; this.src = "anchor"; this.measureUntil = 0; this.adj = 0;
        this.pose = poseFromMatrix(new THREE.Matrix4().fromArray(p.transform.matrix)); this.ver++; this.changedAt = now; moved = true;
        this.note("前回の場所に置いた");
      }
    }
    if (this.restored && now >= this.restoreUntil) { try { this.restored.delete && this.restored.delete(); } catch {} this.restored = null; this.note("前回の場所は見つからなかった"); }
    if (this.restorePending && now >= this.restoreUntil && this.restoreUntil) this.restorePending = false;
    // 4. アンカーについていく（現実に固定）
    this.anchorTracked = false;
    if (this.anchor && ta && ta.has(this.anchor)) {
      const p = frame.getPose(this.anchor.anchorSpace, ref);
      if (p) {
        this.anchorTracked = true;
        const P = poseFromMatrix(new THREE.Matrix4().fromArray(p.transform.matrix)), o = this.pose;
        if (Math.abs(P.x - o.x) + Math.abs(P.z - o.z) + Math.abs(P.floorY - o.floorY) > 0.001 || Math.abs(P.ry - o.ry) > 0.001) { this.pose = P; moved = true; }
      }
    }
    // 5. ここを正面（押してから 2 秒後）
    if (this.frontAt && now >= this.frontAt) {
      this.frontAt = 0;
      // 12/19 本人「床合わせは結局リセットで解決できるのでは？」：高さも今の頭（目の高さ）から決め直し、4秒のあいだ床を測れたらそちらにする（床合わせのボタンはなくした）
      this.pose = { ...this.pose, x: head.x, z: head.z, ry: ryFromHead(q), floorY: head.y - this.eye }; moved = true;
      this.src = "head"; this.adj = 0; this.samples = []; this.measureUntil = now + 4000; this.highSince = 0;
      // 12/19 本人「一瞬補正されるけど元の位置に戻る」：前の場所のアンカー（保存して呼び戻したものも）に引き戻されないよう、
      // 押したあとはこの回の間アンカーを使わず、保存した前の場所も消す（次に入ったときも前の場所に戻らない）
      if (this.restored) { try { this.restored.delete && this.restored.delete(); } catch {} this.restored = null; }
      this.restorePending = false; this.restoreUntil = 0; this.anchorOk = false;
      try { const old = this.store && this.store(this.key); if (old && this.session && this.session.deletePersistentAnchor) this.session.deletePersistentAnchor(old).catch(() => {}); if (this.store) this.store(this.key, ""); } catch { /* 保存なし */ }
      this.changed("正面と高さを置き直した");
    }
    // 6. 床を測る（入ってから 8 秒・床合わせから 4 秒）
    if (now < this.measureUntil && this.src !== "anchor") {
      const cands = [];
      for (const s of this.hitSources) {
        let rs = []; try { rs = frame.getHitTestResults(s) || []; } catch { /* 終わった源 */ }
        for (const r of rs) { const p = r.getPose(ref); if (!p) continue; const m = new THREE.Matrix4().fromArray(p.transform.matrix); cands.push({ y: p.transform.position.y, ny: V().set(0, 1, 0).transformDirection(m).y, k: "hit" }); }
      }
      try {
        for (const pl of frame.detectedPlanes || []) {
          if (pl.orientation && pl.orientation !== "horizontal") continue;
          const p = frame.getPose(pl.planeSpace, ref); if (!p) continue;
          cands.push({ y: p.transform.position.y, ny: 1, k: "plane", floor: pl.semanticLabel === "floor" });
        }
      } catch { /* 平面なし */ }
      const f = floorFromCandidates(cands, head.y);
      if (f != null) {
        this.samples.push(f); if (this.samples.length > 60) this.samples.shift();
        const m = median(this.samples);
        if (this.samples.length >= 3 && (Math.abs(m - this.pose.floorY) > 0.02 || this.src === "head" || this.src === "floor")) {
          const k = (cands.find(c => c.y === f) || {}).k || "hit";
          const big = Math.abs(m - this.pose.floorY) > 0.02;
          this.pose.floorY = m; this.adj = 0;
          if (this.src !== k) this.note("床を測った（" + (m - head.y).toFixed(2) + "m）");
          this.src = k; if (big) { moved = true; this.ver++; this.changedAt = now; this.dropAnchor(); }
        }
      }
    }
    // 7. 目の高さから決めたとき：座って入ってから立った（頭が高いまま 2 秒）なら上げ直す
    if (this.src === "head" && !this.adj) {
      if (head.y - this.pose.floorY > this.eye + RAISE.dy) { if (!this.highSince) this.highSince = now; else if (now - this.highSince > RAISE.ms) { this.pose.floorY = head.y - this.eye; this.highSince = 0; moved = true; this.changed("立ったので高さを上げ直した"); } }
      else this.highSince = 0;
    }
    // 8. 落ち着いたらアンカーを置く（使える本体だけ）。保存できれば次回も同じ場所に
    const settled = now >= this.measureUntil && !this.frontAt && !(this.restorePending && now < this.restoreUntil);
    if (settled && this.anchorOk && !this.anchor && !this.anchorBusy && frame && frame.createAnchor && typeof XRRigidTransform !== "undefined") {
      this.anchorBusy = true; const ver = this.ver, p = this.pose, qq = new THREE.Quaternion().setFromAxisAngle(Y, p.ry);
      let pr;
      try { pr = frame.createAnchor(new XRRigidTransform({ x: p.x, y: p.floorY, z: p.z, w: 1 }, { x: qq.x, y: qq.y, z: qq.z, w: qq.w }), ref); } catch (e) { pr = Promise.reject(e); }
      Promise.resolve(pr).then(async a => {
        this.anchorBusy = false;
        if (!a) return;
        if (ver !== this.ver || !this.anchorOk) { try { a.delete(); } catch {} return; }
        this.anchor = a; this.note("アンカーで現実に固定した");
        if (a.requestPersistentHandle && this.store) {
          try {
            const id = await a.requestPersistentHandle(), old = this.store(this.key);
            if (old && old !== id && this.session && this.session.deletePersistentAnchor) this.session.deletePersistentAnchor(old).catch(() => {});
            this.store(this.key, id); this.note("この場所を次回のために保存した");
          } catch { /* 保存できない本体 */ }
        }
      }, e => { this.anchorBusy = false; this.anchorOk = false; this.note("アンカーなし：" + (e && e.message || e)); });
    }
    this.prevHead = headM.clone(); this.prevAt = now;
    return moved;
  }

  /** 表示用：床の決め方・床から目までの高さ・アンカー・「ここを正面」の残り秒 */
  info(headY, now = this.clock()) {
    return {
      src: this.src, label: (SRC_LABEL[this.src] || "") + (this.adj ? `（手で${this.adj > 0 ? "+" : ""}${Math.round(this.adj * 100)}cm）` : ""),
      eyeH: this.pose ? headY - this.pose.floorY : null, fixed: this.anchorTracked, measuring: now < this.measureUntil,
      front: this.frontAt ? Math.max(1, Math.ceil((this.frontAt - now) / 1000)) : 0, changedAt: this.changedAt,
    };
  }
}

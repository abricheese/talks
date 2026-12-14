// 学びと体験のループ（台本08の図）。投影とAuraの両方で使う立体の輪。
// 大きさは半径1。置く側で scale する。
import * as THREE from "three";
import { deck } from "./common.js";
import { label } from "./tex.js";

const TEAL = new THREE.Color("#7fe3c4"), WARM = new THREE.Color("#ffc46b"), DIM = new THREE.Color("#3b5560");

export class Loop3D {
  constructor({ labelHeight = 0.17 } = {}) {
    this.group = new THREE.Group();
    this.spin = new THREE.Group();
    this.group.add(this.spin);
    this.active = new Set();
    this.fade = 1;

    const ringMat = new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0.55 });
    this.ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 8, 160), ringMat);
    this.spin.add(this.ring);
    const halo = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 8, 160), new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0.08, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.spin.add(halo);

    // 12/1 本人の図（img/loop）の節のアイコンをそのまま使う（色も形も変えない）。
    // 12/2 本人「3つのループが良い。アイコン3つだけ使って、矢印はおしゃれに作って」：節は段階の数だけ等間隔に置き（上から時計回り）、節と節のあいだの矢印はここで描く
    const U = 536, loader = new THREE.TextureLoader(), NR = 104 / U, n = deck.loopSteps.length;
    const ICON = { exp: "01_experience", make: "03_learn_create", show: "05_show", again: "07_next_creator" }, COL = { exp: "#ffd66b", make: "#7fe3c4", show: "#8fc1f0", again: "#c9a6f0" };
    const art = (name, x, y, w, h, order) => {
      const mat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
      loader.load("img/loop/png_trimmed/" + name + ".png", t => { t.colorSpace = THREE.SRGBColorSpace; mat.map = t; mat.needsUpdate = true; mat.userData.ok = true; });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w / U, h / U), mat); m.position.set(x, y, 0.001 * order); m.renderOrder = 3 + order; this.group.add(m); return m;
    };
    const angles = deck.loopSteps.map((_, i) => Math.PI / 2 - i * Math.PI * 2 / n);
    // 矢印：輪にそった帯。出発の節の色から行き先の節の色へ変わり、行き先へ向かって少し太くなって矢じりで終わる。うしろに同じ形の淡い光
    const ribbon = (a0, a1, c0, c1, w0, w1, head) => {
      const N2 = 48, pos = [], col = [], idx = [], ca = new THREE.Color(c0), cb = new THREE.Color(c1), c = new THREE.Color(), hl = head ? 0.15 : 0, aEnd = a1 + hl;   // 時計回り（角度は減る）。矢じりの長さぶん手前で帯を終える
      for (let i = 0; i <= N2; i++) { const u = i / N2, a = a0 + (aEnd - a0) * u, w = (w0 + (w1 - w0) * u) / 2; c.copy(ca).lerp(cb, u);
        pos.push(Math.cos(a) * (1 + w), Math.sin(a) * (1 + w), 0, Math.cos(a) * (1 - w), Math.sin(a) * (1 - w), 0); col.push(c.r, c.g, c.b, c.r, c.g, c.b);
        if (i < N2) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
      if (head) { const k = pos.length / 3, hw = w1 * 1.9; pos.push(Math.cos(aEnd) * (1 + hw), Math.sin(aEnd) * (1 + hw), 0, Math.cos(aEnd) * (1 - hw), Math.sin(aEnd) * (1 - hw), 0, Math.cos(a1) * 1.004, Math.sin(a1) * 1.004, 0); col.push(cb.r, cb.g, cb.b, cb.r, cb.g, cb.b, cb.r, cb.g, cb.b); idx.push(k, k + 1, k + 2); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); return g;
    };
    const gapA = Math.asin(Math.min(0.9, NR + 0.035));
    this.arcs = deck.loopSteps.map((st, i) => { const nx = deck.loopSteps[(i + 1) % n], low = n === 3 && i === 1 ? 0.62 - gapA : 0   /* 12/2 本人：下の2つの言葉は丸い記号の真下に置き、そのぶん下の矢印を短く */, a0 = angles[i] - gapA - low, a1 = angles[i] - Math.PI * 2 / n + gapA + low, c0 = COL[st.id] || "#7fe3c4", c1 = COL[nx.id] || "#7fe3c4";
      const m = new THREE.Mesh(ribbon(a0, a1, c0, c1, 0.014, 0.034, true), new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); m.position.z = 0.001; m.renderOrder = 4;
      const gl = new THREE.Mesh(ribbon(a0, a1 + 0.05, c0, c1, 0.07, 0.11, false), new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false })); gl.renderOrder = 3;
      m.userData.glow = gl; this.group.add(gl, m);
      // 下の矢印は、言葉の大きさが決まってから長さを決め直せるように（setLabelK）
      if (n === 3 && i === 1) this.lowArc = low2 => { const b0 = angles[i] - low2, b1 = angles[i] - Math.PI * 2 / n + low2; m.geometry.dispose(); m.geometry = ribbon(b0, b1, c0, c1, 0.014, 0.034, true); gl.geometry.dispose(); gl.geometry = ribbon(b0, b1 + 0.05, c0, c1, 0.07, 0.11, false); this.lowGap = low2; };
      return m; });
    this.orbit = null;
    this.ring.visible = false; halo.visible = false;
    this.nodes = deck.loopSteps.map((step, i) => {
      const a = angles[i];
      const pos = new THREE.Vector3(Math.cos(a), Math.sin(a), 0);
      const mat = new THREE.MeshBasicMaterial({ color: TEAL.clone(), transparent: true, opacity: 1 });
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.075, 24, 16), mat);
      ball.position.copy(pos);
      const glow = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 16), new THREE.MeshBasicMaterial({ color: WARM, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
      ball.add(glow);
      const text = label(step.label, labelHeight, { plate: "rgba(6,14,20,.62)" });
      const w = text.geometry.parameters.width;
      if (Math.abs(pos.x) < 0.01) text.position.set(0, pos.y + Math.sign(pos.y) * (NR + labelHeight * 0.85), 0);
      else text.position.set(pos.x + (NR + 0.06 + w / 2) * Math.sign(pos.x), pos.y, 0);
      ball.visible = false;
      const icon = art(ICON[step.id] || "01_experience", pos.x, pos.y, 208, 208, 2);
      // 小さい輪の下に並べる言葉の横に置く、同じアイコン（言葉と輪の節がつながって見える）
      const ic2 = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), icon.material.clone()); ic2.visible = false; ic2.renderOrder = 6; this.group.add(ic2);
      loader.load("img/loop/png_trimmed/" + (ICON[step.id] || "01_experience") + ".png", t => { t.colorSpace = THREE.SRGBColorSpace; ic2.material.map = t; ic2.material.needsUpdate = true; });
      // 小さく置くとき用：輪の下に、この段階の言葉を大きく1つ（小さい輪のまわりの4つの言葉は読めないので出さない）
      // 12/1 本人「展示すると学習するが重なって見える。該当しない段階もうっすら出したい」：輪の下に4つの段階を順に縦に並べる。今の段階は大きく、ほかは小さく薄く
      const cap = label(step.label, labelHeight * 4.2, { plate: "rgba(6,14,20,.62)" }); cap.visible = false;
      const capS = label(step.label, labelHeight * 2.4, { plate: "rgba(6,14,20,.5)" }); capS.visible = false;
      this.group.add(ball, text, cap, capS);
      return { id: step.id, ball, glow, text, cap, capS, icon, ic2, a, op: 1, gl: 0 };
    });
    // 言葉まで含めた外形（輪の半径1を単位に、中心からの左右上下）。world.js がこれで画面に収める
    // 12/2 本人「輪の言葉が小さい。ほかの文字と同じ大きさに」：言葉の大きさは輪の大きさと別に決められる（k 倍）。置き場所と外形もそれに合わせて出し直す
    // 長い言葉（「体験した人がまた作る」）は、大きな字にするとき2行に分けて置ける（輪を大きくする場所を残す）
    this.nodes.forEach(n => { const t = deck.loopSteps.find(q => q.id === n.id).label, cut = [...t].length > 7 ? Math.max(t.indexOf("が"), t.indexOf("を"), t.indexOf("で")) + 1 : 0;
      n.two = cut > 1 && cut < t.length ? [t.slice(0, cut), t.slice(cut)].map(x => { const m = label(x, labelHeight, { plate: "rgba(6,14,20,.62)" }); m.visible = false; this.group.add(m); return m; }) : null; n.useTwo = false; });
    this.setLabelK = (k = 1, two = false, inside = false) => {
      const lh = labelHeight * k, ws = this.nodes.map(q => (two && q.two ? Math.max(...q.two.map(m => m.geometry.parameters.width)) : q.text.geometry.parameters.width) * k);
      let L = 1.2, R = 1.2, T = 1 + NR + 0.04, B = 1 + NR + 0.04;
      this.nodes.forEach((q, i) => { q.text.scale.setScalar(k); q.useTwo = !!(two && q.two);
        const px = Math.cos(q.a), py = Math.sin(q.a), mid = Math.abs(px) < 0.01, sg = px > 0 ? 1 : -1, h = q.useTwo ? lh * 1.92 : lh;
        let x, y, left;   // left：言葉の左はし（2行のとき左そろえの基準）
        if (inside) {
          // 12/2 本人「輪が小さい。言葉を輪の中か上下に」：言葉はどれも輪の内がわ。上下の節はそのすぐ内がわ、左右の節は内がわの少し上か下（たがいに重ならないよう、右まわりの順に上・下とずらす）
          if (mid) { x = 0; y = py - Math.sign(py) * (NR + 0.07 + h / 2); }
          else if (n === 3) { x = px; y = py - (NR + 0.07 + h / 2); L = Math.max(L, -(x - ws[i] / 2) + 0.03); R = Math.max(R, x + ws[i] / 2 + 0.03); B = Math.max(B, -(y - h / 2) + 0.05); }   // 12/2 本人：丸い記号の真下に、中央をそろえて（上の節と同じ置き方）
          else { const up = n === 4 ? (i === 3 ? 0.62 : -1.0) : (sg > 0 ? 1.65 : 0.3)   /* 12/2：下の2つの節は、どちらも節のすぐ内がわの少し上（下には矢印が通る）。同じ段には並ばないので、右を1段上に */; x = px - sg * (NR + 0.06 + ws[i] / 2); y = py + up * lh; }
        } else if (mid) { x = 0; y = py + Math.sign(py) * (NR + lh * 0.85 + (h - lh) / 2); }
        else { x = px + sg * (NR + 0.06 + ws[i] / 2); y = py; }
        q.text.position.set(x, y, 0); left = x - ws[i] / 2;
        if (q.two) q.two.forEach((m, j) => { m.scale.setScalar(k); const w = m.geometry.parameters.width * k; m.position.set(mid || (inside && n === 3) ? x : (inside ? sg < 0 : sg > 0) ? left + w / 2 : left + ws[i] - w / 2, y + (j ? -0.5 : 0.5) * lh * 0.92, 0); });
        if (!inside) { L = Math.max(L, -(x - ws[i] / 2)); R = Math.max(R, x + ws[i] / 2); T = Math.max(T, y + h / 2 + lh * 0.3); B = Math.max(B, -(y - h / 2) + lh * 0.3); } });
      // 下の矢印は、下の2つの言葉の内がわのはしより少し内がわから始めて、内がわで終わる（言葉にかからない）
      if (inside && n === 3 && this.lowArc) { const wmax = Math.max(ws[1], ws[2]), xe = Math.cos(Math.PI / 6) - wmax / 2 - 0.07; this.lowArc(Math.max(0.5, Math.min(1.0, Math.acos(Math.max(0.05, Math.min(0.95, xe))) - Math.PI / 6))); }
      this.ext = { l: L, r: R, t: T, b: B }; this.labelK = k;
    };
    this.labelH = labelHeight; this.setLabelK(1);

    this.cones = [];
    this.halo = halo; this.alpha = 1; this.mini = false;
    this.lh = labelHeight; this.miniB = 1 + NR + 0.1 + (2 * 4.2 + Math.max(0, n - 2) * 2.4) * labelHeight * 1.22 + 0.1;   // 小さく置くときの、中心から下の高さ（world.js が使う）

    // 輪を流れる粒
    this.dots = [];
    const dotGeo = new THREE.SphereGeometry(0.022, 8, 6);
    for (let i = 0; i < 28; i++) {
      const d = new THREE.Mesh(dotGeo, new THREE.MeshBasicMaterial({ color: WARM, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false }));
      d.userData.t = i / 28;
      this.spin.add(d);
      this.dots.push(d);
    }
    this.setActive([]);
  }

  setActive(ids) {
    this.active = new Set(ids);
    this.all = ids.length === this.nodes.length;
  }

  tick(now) {
    const t = now / 1000, A = this.alpha;
    let capY = -1 - 104 / 536 - 0.1; const any = this.active.size > 0, F = this.fade * A;
    this.arcs.forEach((m, i) => { const n = this.nodes[i], on = n && this.active.has(n.id); m.userData.op = (m.userData.op ?? 1) + (((on || !any) ? 1 : 0.28) - (m.userData.op ?? 1)) * 0.12; m.material.opacity = m.userData.op * F; m.userData.glow.material.opacity = 0.2 * m.userData.op * (0.8 + 0.2 * Math.sin(t * 1.6 - i * 2.1)) * F; });
    for (const n of this.nodes) {
      const on = this.active.has(n.id);
      const pulse = on ? 1 + Math.sin(t * 3 + n.a) * 0.12 : 1;
      n.ball.scale.setScalar((on ? 1.45 : 0.9) * pulse);
      n.ball.material.color.lerp(on ? WARM : (this.active.size ? DIM : TEAL), 0.12);
      n.gl += ((on ? 0.35 : 0) - n.gl) * 0.1; n.glow.material.opacity = n.gl * A;
      n.op += ((on || !this.active.size ? 1 : 0.35) * this.fade - n.op) * 0.12;
      n.text.material.opacity = n.op * A; n.text.visible = !this.mini && !n.useTwo;
      if (n.two) n.two.forEach(m => { m.material.opacity = n.op * A; m.visible = !this.mini && n.useTwo; });
      const big = on && !this.all, hC = this.lh * (big ? 4.2 : 2.4), c = big ? n.cap : n.capS, c2 = big ? n.capS : n.cap;
      c.visible = this.mini; c2.visible = false; c.position.set(0, capY - hC / 2, 0); capY -= hC * 1.22; c.material.opacity = (big ? 1 : this.all ? 0.85 : 0.55) * this.fade * A;
      n.ball.material.opacity = A;
      n.icon.material.opacity = (n.icon.material.map ? (on || !any ? 1 : 0.3) : 0) * F; n.icon.scale.setScalar(on ? 1.08 + 0.05 * Math.sin(t * 3 + n.a) : 1);
      { const w = c.geometry.parameters.width, sh = hC * 0.5; c.position.x = sh; n.ic2.visible = this.mini; n.ic2.scale.setScalar(hC * 0.95); n.ic2.position.set(sh - w / 2 - hC * 0.5, c.position.y, 0.002); n.ic2.material.opacity = (n.ic2.material.map ? (big ? 1 : this.all ? 0.9 : 0.45) : 0) * F; }
    }
    for (const c of this.cones) c.material.opacity = 0.8 * A;
    this.halo.material.opacity = 0.08 * A; this.group.visible = A > 0.01;
    const speed = this.active.size ? 0.09 : 0.04;
    for (const d of this.dots) {
      const a = Math.PI / 2 - ((d.userData.t + t * speed) % 1) * Math.PI * 2;
      d.position.set(Math.cos(a), Math.sin(a), 0);
      // 下の言葉のところ（矢印を短くした区間）では粒を出さない
      let dk = 1; if (this.lowGap) { const g = this.lowGap, lo = -Math.PI / 6, hi = -Math.PI * 5 / 6, aa = a < -Math.PI * 1.5 + 0.001 ? a + Math.PI * 2 : a; if ((aa < lo + 0.12 && aa > lo - g) || (aa > hi - 0.12 && aa < hi + g)) dk = 0; }
      d.material.opacity = 0.7 * this.fade * A * dk;
    }
    this.ring.material.opacity = 0.55 * this.fade * A;
  }
}

import fs from "fs";
const rows = fs.readFileSync(process.argv[2], "utf8").split("\n").filter(l => l.startsWith("{")).map(l => JSON.parse(l));
const ov = (a, b) => Math.max(0, Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0)) * Math.max(0, Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0));
for (const d of rows) {
  const M = d.main, area = (M.x1 - M.x0) * (M.y1 - M.y0), st = d.stand ? { x0: -99, x1: d.stand.x1, y0: -99, y1: d.stand.y1 } : null;
  const T = d.t.map(t => ({ x0: t.x, x1: t.x + t.w, y0: t.y - t.h, y1: t.y, size: t.size, big: t.big, lines: t.lines }));
  const P = d.p.map(p => ({ x0: p.x, x1: p.x + p.w, y0: p.y - p.h, y1: p.y, src: (p.src || "").split("/").pop() }));
  const issues = [];
  for (const r of [...T, ...P]) { if (st && ov(r, st) > 1e-4) issues.push("登壇者の場所にかかる " + (r.src || "文字")); if (r.x0 < M.x0 - 0.02 || r.x1 > M.x1 + 0.02 || r.y0 < M.y0 - 0.02 || r.y1 > M.y1 + 0.02) issues.push("枠の外 " + (r.src || "文字") + ` (${r.x0.toFixed(2)},${r.y0.toFixed(2)})-(${r.x1.toFixed(2)},${r.y1.toFixed(2)})`); }
  for (const t of T) for (const p of P) if (ov(t, p) > 1e-3) issues.push("文字と写真が重なる " + p.src);
  const xs = [...new Set(T.map(t => t.x0.toFixed(2)))];
  if (xs.length > 1) issues.push("文字の左端がそろっていない " + xs.join(" / "));
  const used = T.reduce((s, r) => s + (r.x1 - r.x0) * (r.y1 - r.y0), 0) + P.reduce((s, r) => s + (r.x1 - r.x0) * (r.y1 - r.y0), 0);
  const minY = Math.min(...[...T, ...P].map(r => r.y0));
  console.log(`p${String(d.i + 1).padStart(2, "0")} ${d.id} 文字 ${T.map(t => (t.big ? "大" : "") + t.size.toFixed(3)).join(",")} 写真 ${P.map(p => `${p.src}:${(p.x1 - p.x0).toFixed(2)}x${(p.y1 - p.y0).toFixed(2)}`).join(" ")} 使った面積 ${(100 * used / area).toFixed(0)}% 一番下 ${(minY - M.y0).toFixed(2)}`);
  issues.forEach(s => console.log("   ! " + s));
}

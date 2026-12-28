/* 把一圈圈岸线按 10°×10° 切成格子。每圈：{ q: [[经,纬,级别]…] 首尾不重复, 陆地在左手边（外圈逆时针、洞顺时针） }
   返回 Map(格子名 → [圈…])，圈里每个点 [经,纬,级别,不描边]，首尾重复。
   做法：在格线上把线切断，一段段收进各自的格子，再沿着格子边（逆时针）把“出去的地方”接到下一个“进来的地方”，
   沿边补上的点两边的格子用同一套（整 5°；挨着细格子的边加整 1°，横的再加半度），两边才严丝合缝。 */
const S = 10, EPS = 1e-9; export const key = (i, j) => `${i * S}_${j * S}`; const cl = (v, a, b) => v < a ? a : v > b ? b : v;
export function cut(rings, opt = {}) {
  const C = new Map(), at = k => { if (!C.has(k)) C.set(k, { ch: [], cl: [] }); return C.get(k); };
  const edge = (a, b) => (Math.abs(Math.abs(a[0]) - 180) < EPS && a[0] === b[0]) || (a[1] <= -90 + EPS && b[1] <= -90 + EPS); /* 180 度线和南极点上那几条边不是岸 */
  for (const R of rings) {
    const p = R.q.map(([x, y, l]) => [Math.abs(x) < 180 && Math.abs(x / S - Math.round(x / S)) < 1e-9 ? x + 1e-6 : x, y > -90 && Math.abs(y / S - Math.round(y / S)) < 1e-9 ? y + 1e-6 : y, l]), n = p.length, seg = [];
    for (let i = 0; i < n; i++) {
      const a = p[i], b = p[(i + 1) % n]; if (edge(a, b)) { seg.push([a, b, null]); continue; }
      const T = []; for (const d of [0, 1]) { const lo = Math.min(a[d], b[d]), hi = Math.max(a[d], b[d]); for (let g = Math.ceil(lo / S) * S; g <= hi; g += S) if (g > lo + EPS && g < hi - EPS) T.push([(g - a[d]) / (b[d] - a[d]), d, g]); }
      T.sort((x, y) => x[0] - y[0]); let u = a; for (const [t, d, g] of [...T, [1, -1]]) { const v = d < 0 ? b : d ? [a[0] + (b[0] - a[0]) * t, g, 0] : [g, a[1] + (b[1] - a[1]) * t, 0], mx = (u[0] + v[0]) / 2, my = (u[1] + v[1]) / 2; if (d >= 0 && opt.snap) opt.snap(v, d, d ? b[1] > a[1] : b[0] > a[0]); seg.push([u, v, key(cl(Math.floor(mx / S), -18, 17), cl(Math.floor(my / S), -9, 8))]); u = v; }
    }
    const m = seg.length; let s = seg.findIndex((g, i) => g[2] !== seg[(i + m - 1) % m][2]); if (s < 0) { if (seg[0][2]) at(seg[0][2]).cl.push(p.map(a => [a[0], a[1], a[2], 0])); continue; }
    for (let k = 0; k < m;) { const c = seg[(s + k) % m][2]; const q = [seg[(s + k) % m][0]]; while (k < m && seg[(s + k) % m][2] === c) { q.push(seg[(s + k) % m][1]); k++; } if (c) { q[0] = [q[0][0], q[0][1], 0]; const e = q[q.length - 1]; q[q.length - 1] = [e[0], e[1], 0]; at(c).ch.push(q); } }
  }
  /* 沿格子边走一圈的里程：下边 0–10，右边 10–20，上边 20–30，左边 30–40 */
  const out = new Map(), per = (x, y, x0, y0) => { const a = x - x0, b = y - y0, e = 1e-7; return Math.abs(b) < e ? a : Math.abs(a - S) < e ? S + b : Math.abs(b - S) < e ? 3 * S - a : Math.abs(a) < e ? 4 * S - b : NaN; }, pos = (s, x0, y0) => { s = ((s % 40) + 40) % 40; return s <= 10 ? [x0 + s, y0] : s <= 20 ? [x0 + S, y0 + s - 10] : s <= 30 ? [x0 + 30 - s, y0 + S] : [x0, y0 + 40 - s]; };
  const lodOf = v => Math.abs(v / 5 - Math.round(v / 5)) < 1e-9 ? 0 : Math.abs(v - Math.round(v)) < 1e-9 ? 1 : 2;
  /* 沿边补点：整 5° 的一直有；dense 那几条（挨着细格子）加上整 1°，横着的（纬线是弯的）再加半度 */
  const walk = (s0, s1, x0, y0, dense, o) => { /* s0 → s1 逆时针，不含两头 */ if (s1 <= s0) s1 += 40; for (let q = Math.floor(s0 * 2 + 1e-7) + 1; q < s1 * 2 - 1e-7; q++) { const s = q / 2, l = lodOf(s), e = Math.floor((s % 40) / 10); if (l && !dense[e] || l === 2 && e % 2) continue; const [x, y] = pos(s, x0, y0); o.push([x, y, l, 1]); } };
  const land = opt.land; for (let i = -18; i < 18; i++) for (let j = -9; j < 9; j++) {
    const k = key(i, j), c = C.get(k), x0 = i * S, y0 = j * S, dense = opt.dense ? opt.dense(i, j) : [0, 0, 0, 0], L = c ? c.cl.map(r => [...r, [...r[0].slice(0, 3), 0]]) : [];
    if (!c || !c.ch.length) { if (land(x0 + 1e-5, y0 + 1e-5)) { const o = [[x0, y0, 0, 1]]; walk(0, 40, x0, y0, dense, o); o.push([x0, y0, 0, 1]); L.unshift(o); } }
    else { const E = c.ch.map(q => ({ q, a: per(q[0][0], q[0][1], x0, y0), b: per(q[q.length - 1][0], q[q.length - 1][1], x0, y0), used: false })); for (const e of E) if (Number.isNaN(e.a) || Number.isNaN(e.b)) throw Error(`${k} 有一段没落在格子边上 ${JSON.stringify([e.q[0], e.q[e.q.length - 1]])}`);
      for (const f of E) { if (f.used) continue; const o = []; let e = f; for (let g = 0; g < 1e4; g++) { e.used = true; e.q.forEach((a, t) => { o.push([a[0], a[1], a[2], t ? 0 : 1]); }); /* 下一个进来的地方 */ let b = null, bd = 99; for (const h of E) { let d = (h.a - e.b) % 40; if (d < 0) d += 40; if (d < 1e-9) d = h === e || E.length === 1 ? 40 : d; if (d < bd) { bd = d; b = h; } } walk(e.b, e.b + bd, x0, y0, dense, o); if (b === f) break; if (b.used) { (opt.bad ||= []).push(k); break; } e = b; } o.push([f.q[0][0], f.q[0][1], 0, 1]); L.push(o); } }
    if (L.length) out.set(k, L);
  }
  return out;
}

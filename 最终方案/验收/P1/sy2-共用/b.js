/* 糖浆浸泡酒这一组共用的两处改动：①铁丝扣的弯管不再拧扁（四瓶）；②旋盖瓶口补圆波浪螺纹（八瓶）。
   不要抄进自己的 b.js：出图、查瓶口、真实页面、旁边的东西，都把这份写在自己那份前面，逗号连着（sy2-common/b.js,自己的/b.js）。 */
(() => {
  const { sin, cos, PI, hypot, max, min, abs } = Math, put = (id, f) => { const d = BOT.DEF[id]; if (d) BOT.add(id, { ...d, ...f(d) }); };
  const WIRE = { mat: 'satin', col: '#b3b7b9' };
  const sub = (a, b) => a.map((v, i) => v - b[i]), add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), nor = v => { const l = hypot(...v) || 1; return v.map(q => q / l); }, crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const curve = (P, m = 6) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[max(0, i - 1)], b = P[i], c = P[i + 1], d = P[min(P.length - 1, i + 2)]; for (let j = 0; j < m; j++) { const t = j / m; o.push([0, 1, 2].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t))); } } o.push(P[P.length - 1]); return o; };
  const quad = (g, b, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = b + j * (w + 1) + i, c = a + w + 1; g.x.push(a, a + 1, c, a + 1, c + 1, c); } };
  const ell = (g, at, r, m = 12, n = 8) => { const b = g.p.length / 3; for (let j = 0; j <= n; j++) for (let i = 0; i <= m; i++) { const u = i / m * 2 * PI, v = j / n * PI, q = [sin(v) * sin(u), -cos(v), sin(v) * cos(u)]; g.p.push(at[0] + q[0] * r[0], at[1] + q[1] * r[1], at[2] + q[2] * r[2]); g.n.push(...nor([q[0] / r[0], q[1] / r[1], q[2] / r[2]])); g.t.push(i / m, j / n); } quad(g, b, m, n); };
  /* 弯管：截面的方向一路传下去，不半路换向 */
  const tub = (g, P, r, m = 10) => { const b = g.p.length / 3; let s = null; P.forEach((p, i) => { const t = nor(sub(P[min(P.length - 1, i + 1)], P[max(0, i - 1)])), z = s || crs(t, abs(t[1]) > .9 ? [1, 0, 0] : [0, 1, 0]), d = z[0] * t[0] + z[1] * t[1] + z[2] * t[2]; s = nor(add(z, t, -d)); const u = crs(s, t); for (let k = 0; k <= m; k++) { const a = k / m * 2 * PI, n = s.map((v, j) => v * cos(a) + u[j] * sin(a)); g.p.push(...add(p, n, r)); g.n.push(...n); g.t.push(k / m, i / (P.length - 1)); } }); quad(g, b, m, P.length - 1); };
  /* 铁丝扣：从颈箍两边的扣眼起来，插进瓷塞两侧，前面垂一个扳手。y 瓶口顶，r 瓶唇半宽，n 瓶颈半宽，F 扳手往前伸多少 */
  const bail = (y, r, n, F) => K => { const w = { p: [], n: [], t: [], x: [] }, b = y - 2.25; for (const s of [-1, 1]) ell(w, [s * (n + .27), b - .30, .28], [.12, .19, .12]);
    for (const s of [-1, 1]) tub(w, curve([[s * (n + .26), b - .42, .34], [s * (n + .50), b + .2, .16], [s * (n + .56), b + 1.1, .06], [s * (r + .17), y + .02, .02], [s * (r - .08), y + .78, 0], [s * r * .5, y + 1.0, 0]], 8), .095);
    tub(w, curve([[-(n + .10), b, 0], [-(n + .30), b - .34, .30], [-(n + .16), b - .95, n * .72 + F * .6], [-n * .62, b - 1.50, n + F], [0, b - 1.72, n + F + .16], [n * .62, b - 1.50, n + F], [n + .16, b - .95, n * .72 + F * .6], [n + .30, b - .34, .30], [n + .10, b, 0]], 8), .095); return K.mesh(w.p, w.n, w.t, w.x); };
  const CLIP = { buttergin: [25.4, .35], cocorum: [23.6, .35], pandan: [24.6, .3], dillsh: [20.4, .35] };
  for (const id in CLIP) { const [y, F] = CLIP[id]; put(id, d => ({ parts: d.parts.map((q, i) => i ? q : { ...q, torus: [1.38 + .075, .1], ...WIRE }), cap: d.cap.map((q, i) => i === 2 ? { make: bail(y, 1.62, 1.38, F), top: y + 1.1, ...WIRE } : q) })); }
  /* 螺纹：一道三圈，坡要缓（2026-12-24 对照过）。up 凸出，h 半道宽，k 圆角 */
  const n3 = v => +v.toFixed(3), thr = (id, r, up, ys, h, k, top) => put(id, d => { const b = d.body, end = b[b.length - 1], low = b.filter(p => p[0] < ys[0] - h - .01 && p !== end); return { body: [...low, ...ys.flatMap(y => [[n3(y - h), r, , , k], [y, n3(r + up / .75), , , k], [n3(y + h), r, , , k]]), [top ?? end[0], r, , , .1]] }; });
  thr('rich', 1.41, .075, [15.72, 16.12, 16.52], .175, .1); thr('whey', 2.05, .095, [16.02, 16.5, 16.98], .21, .12); thr('colasy', 2.05, .095, [16.02, 16.5, 16.98], .21, .12); thr('lemonsh', 3.4, .1, [12.12, 12.64], .23, .13);
  thr('cocosy', 1.51, .08, [16.26, 16.66, 17.06], .175, .1); thr('spicesy', 1.51, .08, [16.26, 16.66, 17.06], .175, .1); thr('buckw', 1.575, .085, [17.58, 18.0, 18.42], .185, .11, 18.84); thr('lavhoney', 3.25, .07, [9.24, 9.6], .15, .09);
})();

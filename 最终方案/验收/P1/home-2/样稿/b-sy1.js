/* sy1 组：honey、saline。只写改了的字段。 */
(() => {
  const { sin, cos, PI, hypot, max, min, abs } = Math, put = (id, o) => { BOT.add(id, { ...BOT.DEF[id], ...o }); };

  /* ---------- 摇摆塞的铁丝：抄自 验收/P1/jc-1/样稿/b.js 里柠檬汁那瓶（bail、tub），多了一个数 b＝颈箍的高度 ---------- */
  const WIRE = { mat: 'satin', col: '#c2c5c6' };
  const curve = (P, n = 6) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[max(0, i - 1)], b = P[i], c = P[i + 1], d = P[min(P.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const t = k / n; o.push([0, 1, 2].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t))); } } o.push(P[P.length - 1]); return o; };
  const mk = f => K => { const o = { p: [], n: [], t: [], x: [] }; f(o); return K.mesh(o.p, o.n, o.t, o.x); };
  const sub = (a, b) => a.map((v, i) => v - b[i]), add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), nor = v => { const l = hypot(...v) || 1; return v.map(q => q / l); }, crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const quad = (g, b, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = b + j * (w + 1) + i, c = a + w + 1; g.x.push(a, a + 1, c, a + 1, c + 1, c); } };
  const ell = (g, at, r, m = 12, n = 8) => { const b = g.p.length / 3; for (let j = 0; j <= n; j++) for (let i = 0; i <= m; i++) { const u = i / m * 2 * PI, v = j / n * PI, q = [sin(v) * sin(u), -cos(v), sin(v) * cos(u)]; g.p.push(at[0] + q[0] * r[0], at[1] + q[1] * r[1], at[2] + q[2] * r[2]); g.n.push(...nor([q[0] / r[0], q[1] / r[1], q[2] / r[2]])); g.t.push(i / m, j / n); } quad(g, b, m, n); };
  const tub = (g, P, r, m = 10) => { const b = g.p.length / 3; let s = null; P.forEach((p, i) => { const t = nor(sub(P[min(P.length - 1, i + 1)], P[max(0, i - 1)])), z = s || crs(t, abs(t[1]) > .9 ? [1, 0, 0] : [0, 1, 0]), d = z[0] * t[0] + z[1] * t[1] + z[2] * t[2]; s = nor(add(z, t, -d)); const u = crs(s, t); for (let k = 0; k <= m; k++) { const a = k / m * 2 * PI, n = s.map((v, j) => v * cos(a) + u[j] * sin(a)); g.p.push(...add(p, n, r)); g.n.push(...n); g.t.push(k / m, i / (P.length - 1)); } }); quad(g, b, m, P.length - 1); };
  /* y 瓶口顶、b 颈箍高度、r 瓶唇半径、n 颈半径、F 扳手往前伸多少 */
  const bail = (y, b, r, n, F) => mk(w => {
    for (const s of [-1, 1]) ell(w, [s * (n + .275), b - .40, .335], [.135, .155, .135]); /* 接头：正好包住两根铁丝碰头的断口 */
    for (const s of [-1, 1]) tub(w, curve([[s * (n + .26), b - .42, .34], [s * (n + .50), b + .2, .16], [s * (n + .56), b + 1.0, .06], [s * (r + .17), y + .02, .02], [s * (r - .08), y + .78, 0], [s * r * .5, y + 1.0, 0]], 8), .1);
    tub(w, curve([[-(n + .10), b, 0], [-(n + .30), b - .34, .30], [-(n + .16), b - .95, n * .72 + F * .6], [-n * .62, b - 1.50, n + F], [0, b - 1.72, n + F + .16], [n * .62, b - 1.50, n + F], [n + .16, b - .95, n * .72 + F * .6], [n + .30, b - .34, .30], [n + .10, b, 0]], 8), .1);
  });

  put('honey', {
    /* 瓶底那圈黑细线：是底角的圆角（heel，默认 .5）折射出来的。底角不倒圆、改成两小段斜边，线就没了，轮廓看着还是圆的 */
    heel: 0, body: [[0, 3.36], [.2, 3.46], [.6, 3.5], [11.8, 3.5], [14.4, 3.0, , , 1.8], [16.4, 1.5, , , 1.4], [17.6, 1.28], [18.9, 1.25], [19.0, 1.55, , , .12], [20.0, 1.55, , , .15], [20.2, 1.25]],
    /* 胶带原来绕过去看不到两头，边上还露两条黑缝，像印好的腰封。等比缩短一成（图不用重画），撕口露出来 */
    labels: [{ art: 'honey-tape', y0: 5.97, y1: 8.83, w: 8.4, skew: .035, mat: 'paper', back: null }],
    parts: [{ torus: [1.35, .1], at: [0, 18.55, 0], rot: [0, 180, 0], ...WIRE }],
    cap: [{ body: [[20.2, 1.32], [20.27, 1.43, , , .06], [20.45, 1.43, , , .07], [20.52, 1.34]], mat: 'matte', col: '#b8352a' }, { body: [[20.4, 1.36], [20.6, 1.42, , , .1], [21.02, 1.40], [21.48, 1.23, , , .5], [21.82, .84, , , .4], [21.98, .3, , , .3]], mat: 'ceramic', col: '#f4f1ea' }, { make: bail(20.2, 18.55, 1.55, 1.26, .44), top: 22.0, ...WIRE }] });

  put('saline', {
    /* 两道螺纹，隔 .34 厘米；最粗处离盖子内壁还有 .15 以上 */
    body: [[0, 2.2], [.35, 2.35], [6.4, 2.35], [7.6, 1.75, , , .9], [8.1, 1.12, , , .35], [8.52, 1.06, , , .06], [8.65, 1.151, , , .06], [8.78, 1.06, , , .06], [8.86, 1.06, , , .06], [8.99, 1.151, , , .06], [9.12, 1.06, , , .06], [9.4, 1.06, , , .1]],
    labels: [{ art: 'saline-main', y0: 1.4, y1: 5.8, w: 6.2, mat: 'paper', back: '#ffffff' }],
    /* 瓶底玻璃写薄（.5 → .2）：原来那一段黑里透红，现在是深棕。瓶身和瓶口的颜色不变 */
    foot: .2,
    /* 盖子没动形状，换成哑光胶木，竖纹浅而匀（亮塑料会把竖纹反成乱线）；橡胶头：盖口里收一圈，往上是差不多粗的圆柱，圆顶 */
    cap: [{ body: [[8.45, 1.32], [10.1, 1.28]], mat: 'matte', col: '#242427', ribs: [44, .1, 8.6, 9.9] },
      { body: [[10.0, .60], [10.24, .60, , , .06], [10.46, .77, , , .16], [12.62, .75, , , .2], [13.08, .66, , , .3], [13.36, .43, , , .25], [13.45, .14, , , .12]], mat: 'skin', col: '#2b2b2e' }] });
})();

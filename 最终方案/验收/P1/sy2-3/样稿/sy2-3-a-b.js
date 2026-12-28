/* sy2 组第 3 批样稿：eucal（尤加利糖浆）、buckw（荞麦糖液）、lavhoney（薰衣草蜂蜜）。只写改了的字段。
   要和 zz/sy2-common/b.js 一起用（那份在前）。 */
(() => {
  const { sin, cos, PI, hypot, max, min, abs, pow, sqrt } = Math, mix = (a, b, k) => a + (b - a) * k;
  const put = (id, o) => BOT.add(id, { ...BOT.DEF[id], ...o });
  const geo = () => ({ p: [], n: [], t: [], x: [] }), mesh = (k, g) => k.mesh(g.p, g.n, g.t, g.x);
  const rnd = (s = 1) => () => (s = (s * 16807 + 11) % 2147483647) / 2147483647;
  const sub = (a, b) => a.map((v, i) => v - b[i]), add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], nor = v => { const l = hypot(...v) || 1; return v.map(q => q / l); }, crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const curve = (P, m = 6) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[max(0, i - 1)], b = P[i], c = P[i + 1], d = P[min(P.length - 1, i + 2)]; for (let j = 0; j < m; j++) { const t = j / m; o.push(b.map((_, k) => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t))); } } o.push(P[P.length - 1]); return o; };
  const quad = (g, b, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = b + j * (w + 1) + i, c = a + w + 1; g.x.push(a, a + 1, c, a + 1, c + 1, c); } };
  /* 弯管：截面的方向一路传下去，不半路换向 */
  const tub = (g, P, r, m = 8) => { const b = g.p.length / 3, L = P.length - 1; let s = null; P.forEach((p, i) => { const t = nor(sub(P[min(L, i + 1)], P[max(0, i - 1)])), z = s || crs(t, abs(t[1]) > .9 ? [1, 0, 0] : [0, 1, 0]); s = nor(add(z, t, -dot(z, t))); const u = crs(s, t), q = typeof r === 'function' ? r(i / L) : r; for (let k = 0; k <= m; k++) { const a = k / m * 2 * PI, n = s.map((v, j) => v * cos(a) + u[j] * sin(a)); g.p.push(...add(p, n, q)); g.n.push(...n); g.t.push(k / m, i / L); } }); quad(g, b, m, L); };
  /* 倒酒时从瓶口看进去的那一面酒：口下半毫米放一片（这三瓶倒的时候，整个口都在液面底下）。盖着、立着都看不见 */
  const film = (y, R) => k => { const p = [0, y, 0], n = [.557, .659, .507], t = [.5, .5], x = [], M = 64; for (let i = 0; i <= M; i++) { const a = i / M * 2 * PI; p.push(sin(a) * R, y, cos(a) * R); n.push(.557, .659, .507); t.push(.5, .5); if (i) x.push(0, i, i + 1); } return k.mesh(p, n, t, x); };

  /* ==================== 尤加利糖浆：Weck 果汁瓶 ==================== */
  /* 一枝银元桉：叶子成对长在茎上，圆的，柄很短；碰到玻璃就贴着玻璃弯 */
  const STEM = curve([[-1.0, 1.0, .2], [-.95, 3.2, .7], [-.62, 5.8, 1.0], [-.2, 8.6, .95], [.08, 11.0, .7], [.02, 13.1, .45]], 7);
  const onStem = y => { let i = 0; while (i < STEM.length - 2 && STEM[i + 1][1] < y) i++; const a = STEM[i], b = STEM[i + 1], f = (y - a[1]) / (b[1] - a[1]); return a.map((v, j) => mix(v, b[j], f)); };
  /* 高度、直径、左右转多少度（绕着茎）、往上翘多少、左边那片和右边那片各自歪多少 */
  const PAIR = [[2.7, 2.3, 18, .30, .25, -.1], [5.0, 2.25, -22, .42, .1, .2], [7.3, 2.3, 24, .5, -.1, .15], [9.4, 2.0, -28, .6, .2, -.1], [11.15, 1.6, 28, .75, 0, .1], [12.45, 1.05, -20, 1.0, .1, 0]];
  const LEAVES = k => { const g = geo(), r = rnd(12);
    for (const [y, D, deg, up, tl, tr] of PAIR) for (const s of [-1, 1]) {
      const c = onStem(y), f = deg * PI / 180, L = D * (.94 + r() * .12), m = nor([s * cos(f), up + (r() - .5) * .2, s * sin(f)]), side = nor(crs([0, .25, 1], m)), nn = nor(add(nor(crs(m, side)), side, s < 0 ? tl : tr)), sd = nor(crs(nn, m)), N = 18, M = 10, E = 2e-5, b = g.p.length / 3, ph = r() * 6;
      const at = (u, v) => { const w = L * .5 * 2 * sqrt(max(0, v * (1 - v))) * (1 + .05 * (1 - v)), q = u * w; let p = add(add(add(c, m, .16 + v * L), sd, q), nn, .16 * abs(q) * abs(u) - .20 * L * v * v + .035 * sin(u * 3 + v * 5 + ph)); const R = k.T.at(p[1])[0] - .46, l = hypot(p[0], p[2]); if (l > R) { p = [p[0] * R / l, p[1], p[2] * R / l]; } return p; };
      for (let j = 0; j <= N; j++) for (let i = 0; i <= M; i++) { const v = mix(E, 1 - E, .5 - .5 * cos(j / N * PI)), u = i / M * 2 - 1, z = min(.99, max(.01, v)), a = sub(at(min(1, u + .06), z), at(max(-1, u - .06), z)), d = sub(at(u, min(.99, v + .02)), at(u, max(.01, v - .02))), n = nor(crs(a, d)); g.p.push(...at(u, v)); g.n.push(...(dot(n, nn) < 0 ? n.map(z => -z) : n)); g.t.push(.5 + u * sqrt(max(0, v * (1 - v))) * .96, .5 - (v - .5) * .96); }
      quad(g, b, M, N);
    } return mesh(k, g); };
  const TWIG = k => { const g = geo(); tub(g, STEM, f => .105 - f * .055, 8); for (const [y, D, deg, up] of PAIR) for (const s of [-1, 1]) { const c = onStem(y), f = deg * PI / 180, m = nor([s * cos(f), up, s * sin(f)]); tub(g, [c, add(c, m, .12), add(c, m, .3)], .042, 6); } return mesh(k, g); };
  /* 不锈钢夹子：一条钢片，从盖面贴着盖边、胶圈绕下来，勾在玻璃口沿底下；有厚度。az 夹在哪个方向 */
  const CLIP = az => k => { const g = geo(), P = curve([[1.9, 18.87], [2.15, 18.80], [2.62, 18.775], [3.02, 18.68], [3.31, 18.40], [3.42, 18.0], [3.42, 17.5], [3.35, 17.05], [3.17, 16.78], [2.95, 16.75]], 6), W = .58, H = .035, s = sin(az), c = cos(az), L = P.length - 1;
    const F = P.map((p, i) => { const a = P[max(0, i - 1)], b = P[min(L, i + 1)], l = hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }), to = (r, y, x) => [r * s + x * c, y, r * c - x * s], dir = (r, y, x) => to(r, y, x);
    for (const f of [1, -1]) { const b = g.p.length / 3; P.forEach((p, i) => { const w = W * (i < 5 ? .62 + .38 * sin(i / 5 * PI / 2) : i > L - 5 ? .66 + .34 * sin((L - i) / 5 * PI / 2) : 1); for (let j = 0; j <= 4; j++) { const x = (j / 2 - 1) * w, q = f * H; g.p.push(...to(p[0] + F[i][0] * q, p[1] + F[i][1] * q, x)); g.n.push(...nor(dir(F[i][0] * f, F[i][1] * f, (j / 2 - 1) * .55))); g.t.push(.5, .5); } }); quad(g, b, 4, L); }
    for (const e of [-1, 1]) { const b = g.p.length / 3; P.forEach((p, i) => { const w = W * (i < 5 ? .62 + .38 * sin(i / 5 * PI / 2) : i > L - 5 ? .66 + .34 * sin((L - i) / 5 * PI / 2) : 1); for (const f of [-1, 1]) { g.p.push(...to(p[0] + F[i][0] * f * H, p[1] + F[i][1] * f * H, e * w)); g.n.push(...dir(0, 0, e)); g.t.push(.5, .5); } }); quad(g, b, 1, L); }
    return mesh(k, g); };
  put('eucal', {
    glass: '#fafcfa', wall: .24, foot: .6, heel: 0, frost: .18, fill: 13.8, liquid: '#edf0c0', look: 'tinted',
    body: [[0, 3.42], [.04, 3.48], [.1, 3.53], [.19, 3.568], [.33, 3.592], [.5, 3.6], [5.0, 4.1, , , 4], [10.2, 3.4, , , 4], [14.0, 2.42, , , 3], [15.8, 2.36, , , 1.2], [16.8, 2.92, , , .7], [17.42, 3.05, , , .1], [17.42, 2.80, , , .06], [17.2, 2.70, , , .1], [16.4, 2.42, , , .4], [15.6, 2.1]],
    inside: [{ make: TWIG, top: 0, mat: 'wood', col: '#9a8d62' }, { make: LEAVES, top: 0, art: 'sy2-eucal', cm: 2.6, mat: 'skin' }],
    parts: [{ make: film(17.37, 2.74), top: 0, mat: 'matte', col: '#eef0d4' }],
    labels: [{ art: 'eucal-tape', y0: 1.5, y1: 4.24, w: 7.3, skew: .012, mat: 'paper', back: null }],
    cap: [{ body: [[17.41, 3.12], [17.48, 3.26, , , .06], [17.72, 3.26, , , .06], [17.8, 3.1]], mat: 'matte', col: '#d8792b' }, { body: [[17.78, 3.1], [18.44, 3.1, , , .14], [18.7, 2.69, , , .14], [18.715, 2.2]], mat: 'gloss', col: '#e3ebe7' }, { body: [[17.76, 3.12], [18.45, 3.12, , , .15], [18.72, 2.7, , , .15], [18.74, 2.2]], mat: 'gloss', art: 'sy2-lid' }, { make: CLIP(1.40), top: 18.95, mat: 'metal', col: '#aab0b3' }, { make: CLIP(1.40 + PI), top: 18.95, mat: 'metal', col: '#aab0b3' }],
  });

  /* ==================== 荞麦糖液：大一号的波士顿圆瓶 ==================== */
  put('buckw', {
    glass: '#f8fbf9', heel: 0, foot: .6, liquid: '#d2a052',
    body: [[0, 4.02], [.04, 4.08], [.1, 4.13], [.19, 4.168], [.33, 4.192], [.5, 4.2], [12.66, 4.2], [13.95, 4.02], [15.0, 3.5], [15.66, 2.78], [15.98, 2.08, , , .4], [16.2, 1.7, , , .25], [16.6, 1.6, , , .2], [17.395, 1.575, , , .11], [17.58, 1.688, , , .11], [17.765, 1.575, , , .11], [17.815, 1.575, , , .11], [18.0, 1.688, , , .11], [18.185, 1.575, , , .11], [18.235, 1.575, , , .11], [18.42, 1.688, , , .11], [18.605, 1.575, , , .11], [18.84, 1.56, , , .09], [18.84, 1.37, , , .05], [18.6, 1.31, , , .1], [17.8, 1.29]],
    parts: [{ make: film(18.79, 1.35), top: 0, mat: 'matte', col: '#e3c68f' }],
    labels: [{ art: 'buckw-main', y0: 3.0, y1: 9.8, w: 6.8, mat: 'paper', back: null }],
  });

  /* ==================== 薰衣草蜂蜜：六角蜜罐 ==================== */
  /* 每个面微微鼓出来一毫米左右（body 第一点的 .75，删掉就退回平面），像真的玻璃罐：反光是一条，不是整面一片 */
  /* 三枝薰衣草：细茎，花一轮一轮挨着长，越往上越小，底下离开一点单有一轮；每一粒是个小花苞，有几粒开着、颜色浅 */
  const SPRIG = [[[-1.35, 8.05, 4.70], [-.75, 8.55, 4.45], [0, 9.02, 4.02], [1.55, 10.0, 3.98], [2.9, 11.2, 3.75]], [[-1.55, 8.4, 4.50], [-.8, 8.72, 4.38], [.1, 9.0, 4.08], [1.85, 9.55, 4.05], [3.45, 10.1, 3.7]], [[-.95, 7.8, 4.85], [-.5, 8.5, 4.52], [0, 9.1, 4.0], [.95, 10.75, 3.98], [1.75, 12.3, 3.75]]].map(P => curve(P, 12));
  const ell = (g, at, r, ax, m = 6, n = 5) => { const b = g.p.length / 3, s = nor(crs(ax, abs(ax[2]) > .9 ? [1, 0, 0] : [0, 0, 1])), u = crs(s, ax); for (let j = 0; j <= n; j++) for (let i = 0; i <= m; i++) { const a = i / m * 2 * PI, v = j / n * PI, q = [sin(v) * cos(a), -cos(v), sin(v) * sin(a)], t = 1 - .22 * q[1]; g.p.push(...[0, 1, 2].map(k => at[k] + s[k] * q[0] * r[0] * t + ax[k] * q[1] * r[1] + u[k] * q[2] * r[0] * t)); g.n.push(...nor([0, 1, 2].map(k => s[k] * q[0] / r[0] + ax[k] * q[1] / r[1] + u[k] * q[2] / r[0]))); g.t.push(i / m, j / n); } quad(g, b, m, n); };
  const spike = (C, f, open) => { const n = C.length - 1, at = k => { const x = k * n, i = min(n - 1, x | 0), q = x - i; return [C[i].map((v, j) => mix(v, C[i + 1][j], q)), nor(sub(C[i + 1], C[i]))]; }, r = rnd(7 + f * 13), g = geo(), WH = [.6, .672, .718, .762, .805, .846, .884, .92, .952, .98]; WH.forEach((k, i) => { const [p, t] = at(k), s = nor(crs(t, [0, 0, 1])), u = crs(s, t), z = i < 6 ? 1 : 1 - (i - 5) * .13, m = i > 7 ? 5 : 7; for (let j = 0; j < m; j++) { const a = j / m * 2 * PI + i * .9 + r() * .3, d = s.map((v, q) => v * cos(a) + u[q] * sin(a)), l = (.21 + r() * .05) * z, ax = nor(add(d, t, i > 7 ? 1.5 : .85 + r() * .3)), c = add(add(p, d, .055), ax, l * .85), o = r() < .24; if (!open) ell(g, c, [.088 * z, l, 0], ax); else if (o) ell(g, add(c, ax, l * .72), [.082 * z, .11 * z, 0], ax, 6, 4); } }); return g; };
  const all = f => k => { const g = geo(); SPRIG.forEach((C, i) => { const q = f(C, i), b = g.p.length / 3; g.p.push(...q.p); g.n.push(...q.n); g.t.push(...q.t); for (const v of q.x) g.x.push(v + b); }); return mesh(k, g); };
  const STALK = all(C => { const g = geo(), n = C.length - 1; tub(g, C.slice(0, Math.round(n * .985)), f => .055 - f * .025, 6); return g; }), BUD = all((C, i) => spike(C, i, 0)), PETAL = all((C, i) => spike(C, i, 1));
  const TWINE = { mat: 'cloth', col: '#c2a273' };
  const BOW = k => { const g = geo(); for (const s of [-1, 1]) { tub(g, curve([[0, 8.98, 4.12], [s * .8, 9.45, 4.25], [s * 1.55, 9.3, 4.1], [s * 1.45, 8.75, 4.15], [s * .7, 8.75, 4.25], [0, 8.95, 4.15]], 8), .075, 8); tub(g, curve([[0, 8.95, 4.15], [s * .35, 8.2, 4.35], [s * .75, 7.3, 4.3], [s * .85, 6.7, 4.2]], 8), .07, 8); } ell(g, [0, 8.95, 4.2], [.18, .17, 0], [0, 1, 0], 12, 8); return mesh(k, g); };
  put('lavhoney', {
    glass: '#fbfcf9', heel: 0, foot: .45, liquid: '#efc06a', sec: { t: 'poly', k: 6, r: .5, ph: 2 * PI },
    body: [[0, 3.94, , .75], [.04, 3.995], [.1, 4.04], [.19, 4.07], [.33, 4.093], [.5, 4.1], [7.6, 4.1], [8.6, 3.5, , .5, .8], [9.0, 3.25, , 0, .3], [9.05, 3.25, , , .12], [9.23, 3.305, , , .12], [9.41, 3.25, , , .12], [9.59, 3.305, , , .12], [9.77, 3.25, , , .06], [9.82, 3.24, , , .06], [9.9, 3.15, , , .06], [9.9, 3.03, , , .05], [9.72, 2.97, , , .1], [8.5, 2.97]],
    parts: [{ make: film(9.85, 3.0), top: 0, mat: 'matte', col: '#e9bd62' }],
    labels: [{ art: 'lavhoney-main', y0: 1.9, y1: 6.4, w: 3.96, mat: 'paper', back: null }],
    cap: [{ body: [[7.75, 4.75, 4.75, 0, .1, .075], [8.35, 4.3, 4.3, 0, .5, .05], [8.95, 3.62, 3.62, 0, .25, .02], [9.5, 3.72, 3.72, 0, .4, .01], [10.35, 3.6, 3.6, 0, .35, 0], [10.5, 2.4, 2.4, 0, .4, 0]], sec: { fk: 20 }, mat: 'paper', art: 'sy2-cloth', base: false }, { torus: [3.72, .085], at: [0, 8.95, 0], rot: [0, 180, 0], ...TWINE }, { torus: [3.74, .085], at: [0, 9.1, 0], rot: [1, 180, 1], ...TWINE }, { make: BOW, top: 0, ...TWINE },
      { make: STALK, top: 0, mat: 'matte', col: '#8a9a6a' }, { make: BUD, top: 0, mat: 'matte', col: '#7a68a8' }, { make: PETAL, top: 0, mat: 'matte', col: '#a796d0' }],
  });
})();

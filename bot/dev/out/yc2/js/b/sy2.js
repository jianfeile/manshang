/* 酒吧自制的 15 样：方形铁丝扣瓶、圆形铁丝扣瓶、波士顿圆瓶、法式方瓶、实验室蓝盖瓶、梅森罐、挤压瓶、Weck 果汁瓶、方形卡扣罐、六角蜜罐。
   标都是手写的美纹纸、牛皮纸、备料表格 */
(() => {
  const A = BOT.add, { sin, cos, PI, hypot, max, min } = Math, mix = (a, b, k) => a + (b - a) * k;
  const CLEAR = '#eff5f2', WIRE = { mat: 'metal', col: '#a4a8aa' }, TWINE = { mat: 'cloth', col: '#c2a273' };
  /* ---------- 小几何：几样东西拼成一个网格 ---------- */
  const geo = () => ({ p: [], n: [], t: [], x: [] }), done = (g, o) => ({ make: k => k.mesh(g.p, g.n, g.t, g.x), top: 0, ...o });
  const RT = (rx, ry, rz) => { const [a, b, c, d, e, f] = [cos(rx), sin(rx), cos(ry), sin(ry), cos(rz), sin(rz)]; return ([x, y, z]) => { [x, y] = [x * e - y * f, x * f + y * e]; [y, z] = [y * a - z * b, y * b + z * a]; [x, z] = [x * c + z * d, -x * d + z * c]; return [x, y, z]; }; };
  const rnd = (s = 1) => () => (s = (s * 16807 + 11) % 2147483647) / 2147483647, sub = (a, b) => a.map((v, i) => v - b[i]), add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), nor = v => { const l = hypot(...v) || 1; return v.map(q => q / l); }, crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const curve = (P, m = 6) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[max(0, i - 1)], b = P[i], c = P[i + 1], d = P[min(P.length - 1, i + 2)]; for (let j = 0; j < m; j++) { const t = j / m; o.push([0, 1, 2].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t))); } } o.push(P[P.length - 1]); return o; };
  const quad = (g, b, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = b + j * (w + 1) + i, c = a + w + 1; g.x.push(a, a + 1, c, a + 1, c + 1, c); } };
  const ell = (g, at, r, R = v => v, m = 12, n = 8, f) => { const b = g.p.length / 3; for (let j = 0; j <= n; j++) for (let i = 0; i <= m; i++) { const u = i / m * 2 * PI, v = j / n * PI, q = [sin(v) * sin(u), -cos(v), sin(v) * cos(u)], s = f ? f(q) : 1; g.p.push(...add(at, R([q[0] * r[0] * s, q[1] * r[1] * s, q[2] * r[2] * s]))); g.n.push(...nor(R([q[0] / r[0], q[1] / r[1], q[2] / r[2]]))); g.t.push(i / m, j / n); } quad(g, b, m, n); };
  const tub = (g, P, r, m = 7) => { const b = g.p.length / 3; P.forEach((p, i) => { const t = nor(sub(P[min(P.length - 1, i + 1)], P[max(0, i - 1)])), s = nor(crs(t, Math.abs(t[1]) > .9 ? [1, 0, 0] : [0, 1, 0])), u = crs(s, t), q = typeof r === 'function' ? r(i / (P.length - 1)) : r; for (let k = 0; k <= m; k++) { const a = k / m * 2 * PI, n = s.map((v, j) => v * cos(a) + u[j] * sin(a)); g.p.push(...add(p, n, q)); g.n.push(...n); g.t.push(k / m, i / (P.length - 1)); } }); quad(g, b, m, P.length - 1); };
  /* 带子：沿一条线走，face(i) 给出带子正面朝哪；cup 让横截面拱起来 */
  const rib = (g, P, w, face, cup = 0) => { const b = g.p.length / 3, M = 6; P.forEach((p, i) => { const k = i / (P.length - 1), t = nor(sub(P[min(P.length - 1, i + 1)], P[max(0, i - 1)])), f = typeof face === 'function' ? face(k, p) : face, s = nor(crs(t, f)), n = nor(crs(s, t)), q = typeof w === 'function' ? w(k) : w; for (let j = 0; j <= M; j++) { const u = j / M * 2 - 1; g.p.push(...add(add(p, s, u * q / 2), n, -cup * u * u * q)); g.n.push(...nor(add(n, s, cup * 4 * u))); g.t.push(.5 + u * .49, k); } }); quad(g, b, M, P.length - 1); };

  /* 贴着玻璃里侧：点写成 [角度, 高度]，off 离玻璃多远 */
  const wallRib = (k, g, pts, w, off, cup, m = 7) => { const Q = curve(pts.map(q => [q[0], q[1], 0]), m).map(q => k.surf(q[0], q[1], -off)); rib(g, Q.map(q => q[0]), w, t => Q[Math.round(t * (Q.length - 1))][1], cup); };
  const inner = (f, o) => ({ make: k => { const g = geo(); f(k, g); return k.mesh(g.p, g.n, g.t, g.x); }, top: 0, ...o });
  /* 由距离场长出来的形状（姜块）：小方格切成四面体找表面 */
  const blob = (g, F, uv, lo, hi, st, at) => {
    const n = lo.map((v, i) => Math.ceil((hi[i] - v) / st)), id = (i, j, k) => i + (n[0] + 1) * (j + (n[1] + 1) * k), V = [], P = []; for (let k = 0; k <= n[2]; k++) for (let j = 0; j <= n[1]; j++) for (let i = 0; i <= n[0]; i++) { const p = [lo[0] + i * st, lo[1] + j * st, lo[2] + k * st]; P.push(p); V.push(F(p)); }
    const E = new Map(), e = .03, vert = (a, b) => { const q = a < b ? a * 1e6 + b : b * 1e6 + a; let v = E.get(q); if (v == null) { const t = V[a] / (V[a] - V[b]), p = P[a].map((x, i) => mix(x, P[b][i], t)); v = g.p.length / 3; g.p.push(...add(p, at)); g.n.push(...nor([0, 1, 2].map(i => { const u = [...p], w = [...p]; u[i] += e; w[i] -= e; return F(u) - F(w); }))); g.t.push(...uv(p)); E.set(q, v); } return v; };
    for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) { const c = [id(i, j, k), id(i + 1, j, k), id(i + 1, j + 1, k), id(i, j + 1, k), id(i, j, k + 1), id(i + 1, j, k + 1), id(i + 1, j + 1, k + 1), id(i, j + 1, k + 1)]; let q = 0; for (const v of c) if (V[v] < 0) q++; if (!q || q === 8) continue; for (const T of [[0, 5, 1, 6], [0, 1, 2, 6], [0, 2, 3, 6], [0, 3, 7, 6], [0, 7, 4, 6], [0, 4, 5, 6]]) { const I = T.map(v => c[v]).filter(v => V[v] < 0), O = T.map(v => c[v]).filter(v => V[v] >= 0); if (I.length === 1) g.x.push(...O.map(o => vert(I[0], o))); else if (I.length === 3) g.x.push(...I.map(o => vert(o, O[0]))); else if (I.length === 2) { const a = vert(I[0], O[0]), b = vert(I[0], O[1]), d = vert(I[1], O[0]), f = vert(I[1], O[1]); g.x.push(a, b, d, b, f, d); } } }
  };

  /* ---------- 铁丝扣瓶塞：y 瓶口高，r 瓶口半径，n 颈半径 ---------- */
  const clip = (y, r, n, o = {}) => {
    const b = y - 2.25, F = o.f ?? .35, w = geo(), S = [-1, 1]; for (const s of S) ell(w, [s * (n + .27), b - .30, .28], [.12, .19, .12]);
    for (const s of S) tub(w, curve([[s * (n + .26), b - .42, .34], [s * (n + .52), b + .2, .16], [s * (n + .60), b + 1.1, .06], [s * (n + .44), y - .1, .02], [s * r * .92, y + .72, 0], [s * r * .5, y + .98, 0], [0, y + 1.0, 0]]), .078, 8);
    tub(w, curve([[-(n + .10), b, 0], [-(n + .30), b - .34, .30], [-(n + .16), b - .95, n * .72 + F * .6], [-n * .62, b - 1.55, n + F], [0, b - 1.78, n + F + .16], [n * .62, b - 1.55, n + F], [n + .16, b - .95, n * .72 + F * .6], [n + .30, b - .34, .30], [n + .10, b, 0]]), .078, 8);
    return [{ body: [[y - .06, r * .96], [y + .1, r * 1.04], [y + .34, r * 1.03]], mat: 'matte', col: o.rub || '#b3402f' }, { body: [[y + .3, r * .84], [y + .42, r * 1.02], [y + .92, r * .98, , , .15], [y + 1.42, r * .66, , , .5], [y + 1.5, r * .3]], mat: 'ceramic', col: o.top || '#f4f1ea' }, done(w, { ...WIRE, top: y + 1.1 })];
  };
  const collar = (y, n) => ({ torus: [n + .07, .085], at: [0, y - 2.25, 0], rot: [0, 180, 0], ...WIRE });
  const LIP = (y, r, n) => [[y - 1.35, n], [y - 1.15, r, , , .18], [y - .12, r, , , .15], [y, n + .02, , , .08]];
  /* 麻绳吊牌：挂在颈上，靠着瓶肩 */
  const hang = (art, w, h, o) => {
    const { a, ty, roll = 0, off = .14 } = o, tg = e => k => { const T0 = k.surf(a, ty, .42)[0], a2 = a + roll; let y = ty - h; for (let i = 0; i < 40; i++) { const e = hypot(...sub(k.surf(a2, y, off)[0], T0)); y += (e - h) * .6; } const E = k.surf(a2, max(.2, y), off)[0], N = k.surf(mix(a, a2, .5), (ty + y) / 2, 0)[1], d = nor(sub(E, T0)), s = nor(crs(d, N)), n = nor(crs(s, d)), g = geo(), B = 8; for (let j = 0; j <= B; j++) for (let i = 0; i <= 4; i++) { const v = j / B, u = i / 4 - .5, q = add(add(add(T0, d, v * h), s, -u * w), n, sin(v * PI) * (o.bow ?? .12) + e); g.p.push(...q); g.n.push(...nor(add(n, d, (v - .5) * -.18)).map(c => e < 0 ? -c : c)); g.t.push(.5 + u, v); } quad(g, 0, 4, B); return k.mesh(g.p, g.n, g.t, g.x); };
    /* 吊牌背面另垫一张素牛皮纸，从后面看不到反过来的字 */
    return [{ make: tg(0), top: 0, art, cm: w, mat: 'paper' }, { make: tg(-.035), top: 0, art: o.back, cm: w, mat: 'paper' },
    { make: k => { const T0 = k.surf(a, ty, .42)[0], T1 = k.surf(a + roll, ty - h, .3)[0], H = add(T0, nor(sub(T1, T0)), w * .16), g = geo(); for (const s of [-1, 1]) tub(g, curve([k.surf(a + s * .16, o.ny, .1)[0], add(k.surf(a + s * .1, mix(o.ny, ty, .55), .24)[0], [s * .05, 0, 0]), add(H, [0, .02, .05])]), .05, 6); return k.mesh(g.p, g.n, g.t, g.x); }, top: 0, ...TWINE }, { torus: [o.nr + .06, .065], at: [0, o.ny, 0], rot: [0, 180, 0], ...TWINE }, { torus: [o.nr + .06, .065], at: [0, o.ny + .12, 0], rot: [2, 180, 2], ...TWINE }];
  };
  /* 泡着东西的瓶子，引擎会把酒画得半透明；浓的、浑的酒在里面垫一层酒色，东西贴着玻璃露出来 */
  const core = (fill, y0, ins, col, sec) => ({ make: k => { const R = [], N = 26; for (let i = 0; i <= N; i++) { const y = mix(y0, fill, i / N), r = k.T.at(y); R.push([y, r[0] - ins, r[1] - ins, r[2], i && i < N ? .02 : .3, 0]); } return k.loft(R, sec, { heel: .4, top: 'flat' }); }, top: 0, mat: 'matte', col });
  /* 塑料螺纹盖 */
  const screw = (y0, y1, r, col, o = {}) => ({ body: [[y0, r], [y1 - .1, r], [y1, r - .14, , , .1]], mat: 'plastic', col, ribs: [o.n || 48, .22, y0 + .12, y1 - .22], ...o });

  /* ---------- 瓶形 ---------- */
  const kilner = (w, h) => [[0, w - .25], [.5, w], [h * .47, w, , 1, 3], [h * .66, w * .77, , .8, 3], [h * .81, w * .47, , .15, 2], [h * .885, 1.42, , 0, .8], ...LIP(h, 1.62, 1.38)];
  const boston = k => [[0, 3.35 * k], [.6 * k, 3.75 * k], [10.9 * k, 3.75 * k], [14.0 * k, 3.4 * k, , , 2.6 * k], [14.75 * k, 1.62 * k, , , .9], [15.4 * k, 1.42 * k, , , .4], [17.0 * k, 1.4 * k]];
  const DURAN = [[0, 3.8], [.8, 4.3], [10.4, 4.3], [13.5, 3.15, , , 1.8], [14.7, 2.15, , , 1.0], [15.5, 2.05], [17.5, 2.05]], FRENCH = [[0, 3.2], [.5, 3.45], [12.4, 3.45], [14.7, 3.1, , 1, 1.5], [15.4, 1.9, , .2, .7], [15.9, 1.56, , 0, .3], [17.5, 1.5]];
  const lab = (id, zh, short, en, o) => A(id, { zh, short, en, body: DURAN, glass: '#f2f7f6', wall: .26, foot: .7, heel: 1.1, fill: 13.4, ...o, labels: [...o.labels, { art: 'sy2-scale', y0: 2.2, y1: 10.2, w: 3.8, th: 55, mat: 'print', back: null }],
    parts: [{ body: [[14.95, 2.1], [15.15, 2.5, , , .1], [15.5, 2.5, , , .1], [15.6, 2.12]], base: false, mat: 'plastic', col: '#2a66c4' }], cap: [screw(15.72, 18.3, 2.74, '#2a66c4', { n: 40 })] });

  /* ==================== 黄油金酒：方形铁丝扣瓶 ==================== */
  A('buttergin', { zh: '自制黄油洗金酒', short: '黄油金酒', en: 'House Butter-Washed Gin',
    body: kilner(3.6, 25.4), sec: { t: 'rect', r: .85 }, glass: CLEAR, wall: .34, foot: .9, fill: 19.6, liquid: '#f8e4a6', look: 'cloudy',
    labels: [{ art: 'buttergin-main', y0: 2.6, y1: 10.2, w: 5.4, mat: 'paper', back: '#b48a5a' }], parts: [collar(25.4, 1.38)], cap: clip(25.4, 1.62, 1.38) });

  /* ==================== 椰子朗姆：圆锥铁丝扣瓶，里面是烤椰片 ==================== */
  const coco = geo(), cr = rnd(31); { const chip = (a, r, y, l, w, rx, ry, rz) => { const R = RT(rx, ry, rz), P = []; for (let i = 0; i <= 12; i++) { const k = i / 12 - .5, q = k * 1.9; P.push(add([sin(a) * r, y, cos(a) * r], R([sin(q) * l * .5, (1 - cos(q)) * l * .42, sin(k * 5) * .09]))); } rib(coco, P, k => w * Math.pow(max(.02, sin(PI * (.06 + .88 * k))), .5), R([0, 0, 1]), .10); }; for (let i = 0; i < 17; i++) { const a = i * 2.4 + cr() * .5, lay = i / 17; chip(a, 1.1 + cr() * 1.9, 1.35 + lay * 3.6 + cr() * .3, 2.1 + cr() * .9, .7 + cr() * .35, -1.1 + cr() * 1.3, cr() * 6.28, cr() * .9 - .45); } for (const [a, r, y, rx, ry, rz] of [[-.75, 1.7, 12.9, -.5, -.4, .6], [-.3, 1.3, 15.3, -.3, -.3, -.6], [2.4, 1.3, 13.6, -.4, 2.2, .3], [-1.0, 2.0, 11.2, -.9, .5, -.2]]) chip(a, r, y, 2.1, .75, rx, ry, rz); }
  A('cocorum', { zh: '自制椰子朗姆', short: '椰子朗姆', en: 'House Coconut Rum',
    body: [[0, 3.95], [.6, 4.25], [2.6, 4.25], [10.2, 3.6, , , 4], [15.8, 2.5, , , 4], [19.4, 1.62, , , 2], [20.9, 1.40], ...LIP(23.6, 1.62, 1.38)], glass: CLEAR, wall: .32, foot: .8, fill: 16.6, liquid: '#ecd89a', look: 'tinted', inside: [done(coco, { art: 'sy2-coco', cm: 1, mat: 'matte' })],
    labels: [{ art: 'cocorum-tape', y0: 6.0, y1: 9.1, w: 7.5, skew: .02, mat: 'paper', back: '#d8c8a2' }], parts: [collar(23.6, 1.38), ...hang('cocorum-tag', 2.9, 4.5, { a: .42, ty: 17.0, roll: .12, ny: 19.3, nr: 1.62, back: 'cocorum-tagback' })], cap: clip(23.6, 1.62, 1.38) });

  /* ==================== 甜姜汁：挤压瓶，旁边一块姜 ==================== */
  const gin = geo(); {
    const C = [[[-1.7, 0, 0], [1.7, .1, .1], .98, .84], [[.7, .4, 0], [1.75, 1.75, -.1], .70, .56], [[-.7, .3, .1], [-1.15, 1.5, .1], .66, .50], [[-.1, -.1, .5], [.35, .05, 1.55], .60, .46], [[1.7, 0, .2], [2.75, -.25, .75], .64, .46], [[1.6, 1.5, -.1], [2.35, 1.75, .25], .46, .34]];
    const cut = p => dt(p, CN) - 1.62, dt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], CN = nor([-.86, .10, .55]);
    const seg = (p, [a, b, r0, r1]) => { const d = sub(b, a), l = hypot(...d), q = sub(p, a), t = dt(q, d) / (l * l), h = max(0, min(1, t)), e = sub(q, d.map(v => v * h)), al = t * l; return [hypot(...e) - mix(r0, r1, h) - .022 * sin(al * 15) - .02 * sin(p[0] * 5 + p[1] * 4) , al, l, r0, e]; };
    const F = p => { let m = 9; for (const c of C) { const d = seg(p, c)[0], h = max(0, .30 - Math.abs(m - d)) / .30; m = min(m, d) - h * h * .30 * .25; } return max(m, cut(p)); };
    const uv = p => { if (cut(p) > -.02) return [.86 + p[2] * .06, .5 + p[1] * .35]; let b = null; for (const c of C) { const q = seg(p, c); if (!b || q[0] < b[0]) b = q; } const [, al, l, r, e] = b; return [.34 + .30 * sin(Math.atan2(e[2], e[1]) * .5), max(.02, min(.98, (al + r) / 5.4))]; };
    blob(gin, F, uv, [-3, -1.2, -1.3], [3.5, 2.6, 2.3], .125, [3.7, 1.0, 3.0]);
  }
  A('gingersy', { zh: '自制甜姜汁', short: '甜姜汁', en: 'House Ginger Syrup', R: 5.4,
    body: [[0, 3.1], [.4, 3.35], [15.8, 3.35], [16.5, 3.12, , , .5], [17.4, 3.0], [17.9, 3.0], [18.3, 2.7, , , .3], [18.72, 1.3, , , .4], [19.4, .8, , , .4], [23.0, .32], [23.33, .31]], glass: '#eef1ee', wall: .16, foot: .3, frost: .78, fill: 14.4, liquid: '#efd070', look: 'cloudy',
    labels: [{ art: 'gingersy-tape', y0: 7.2, y1: 10.7, w: 7.0, skew: -.018, mat: 'paper', back: '#d9caa4' }, { art: 'sy2-dot-TUE', y0: 12.6, y1: 14.0, w: 1.4, th: 24, mat: 'coated' }],
    parts: [{ body: [[16.7, 3.2], [18.1, 3.2, , , .2], [18.6, 2.85, , , .4], [18.95, 1.5, , , .5], [19.5, .98, , , .4], [23.28, .42, , , .04], [23.35, .345, , , .03], [23.3, .3]], mat: 'plastic', col: '#eceeeb', ribs: [60, .12, 16.8, 18.0], top: 'open' }], cap: [done(gin, { art: 'sy2-ginger', cm: 4, mat: 'skin' })] });

  /* ==================== 浓糖浆：波士顿圆瓶，清得像水 ==================== */
  A('rich', { zh: '自制浓糖浆 2:1', short: '浓糖浆', en: 'House Rich Syrup 2:1',
    body: boston(1), glass: CLEAR, wall: .3, foot: .8, fill: 13.6, liquid: '#fbf8ea', look: 'clear',
    labels: [{ art: 'rich-form', y0: 3.4, y1: 9.2, w: 5.8, mat: 'paper', back: '#d9d4c6' }], cap: [screw(15.35, 17.3, 1.68, '#1b1b1d')] });

  /* ==================== 斑斓糖浆：细高方扣瓶，两片叶子 ==================== */
  const blade = k => 1.3 * Math.pow(max(0, min(1, (1 - k) / .62)), .85) + .03, sq = (x, y, z = 2.7) => [Math.atan2(x, z), y], pan = inner((k, g) => {
    wallRib(k, g, [sq(-.2, .95), sq(-.9, 5), sq(-1.15, 9), sq(-.95, 13), [-.22, 16.4], [-.02, 19.2]], blade, .13, .035); wallRib(k, g, [sq(1.3, .95), sq(1.35, 5), sq(1.0, 9), sq(.75, 12.5), [.45, 15.0], [.62, 17.0]], k => blade(k) * .9, .11, .035); wallRib(k, g, [[3.0, .95], [2.9, 6], [3.2, 12], [3.3, 17.6]], blade, .13, .035);
  }, { art: 'sy2-pandan', cm: 1.6, mat: 'skin' });
  A('pandan', { zh: '自制斑斓糖浆', short: '斑斓糖浆', en: 'House Pandan Syrup',
    body: kilner(3.05, 24.6), sec: { t: 'rect', r: .7 }, glass: CLEAR, wall: .3, foot: .9, fill: 18.8, liquid: '#7fb83a', look: 'tinted', inside: [core(18.78, .92, .26, '#a3cb5c', { t: 'rect', r: .55 }), pan],
    labels: [{ art: 'pandan-main', y0: 2.2, y1: 7.0, w: 4.8, mat: 'paper', back: null }], parts: [collar(24.6, 1.38)], cap: clip(24.6, 1.62, 1.38, { f: .3 }) });

  /* ==================== 乳清糖液：蓝盖瓶 ==================== */
  lab('whey', '自制乳清糖液', '乳清糖液', 'House Whey Cordial', { liquid: '#f8f1dc', look: 'cloudy', labels: [{ art: 'whey-tape', y0: 4.6, y1: 8.4, w: 8.0, th: -8, skew: .02, mat: 'paper', off: .05, back: '#d8c8a2' }] });

  /* ==================== 柠檬糖液：梅森罐，柠檬皮 ==================== */
  const peel = inner((k, g) => { for (const [a, y, len, w, tilt] of [[.42, 9.0, 1.15, .95, 1.5], [-.75, 8.2, 1.25, .9, -1.9], [.05, 7.2, 1.0, .85, -.9], [1.35, 7.0, 1.0, .95, 1.6], [-.35, 2.0, 1.2, .85, .5], [.80, 2.05, .8, .8, -.7], [2.4, 8.0, 1.3, .9, 1.6], [3.5, 4.6, 1.3, .95, -1.4], [4.5, 7.4, 1.2, .9, 1.4], [-1.55, 4.2, 1.0, .9, 2.4], [2.0, 3.6, 1.1, .9, -1.4], [-1.3, 8.9, .8, .8, .6]]) wallRib(k, g, [-.5, -.25, 0, .25, .5].map(t => [a + t * len, y + t * tilt + .28 * sin(t * 6.3)]), t => w * Math.pow(max(.02, sin(PI * (.02 + .96 * t))), .6), .14, .05); }, { art: 'sy2-peel', cm: 1, mat: 'skin' });
  A('lemonsh', { zh: '自制柠檬糖液', short: '柠檬糖液', en: 'House Lemon Sherbet',
    body: [[0, 3.35], [.6, 3.9], [1.6, 4.05], [9.4, 4.05], [11.0, 3.6, , , 1.2], [11.5, 3.42, , , .3], [13.3, 3.4]], glass: '#eef5f3', wall: .32, foot: .7, fill: 10.6, liquid: '#f1e07c', look: 'cloudy', inside: [core(10.58, .74, .30, '#faeeae'), peel],
    labels: [{ art: 'lemonsh-tape', y0: 2.8, y1: 5.8, w: 7.5, skew: .015, mat: 'paper', back: null }, { art: 'sy2-mason', y0: 6.6, y1: 9.4, w: 5.6, mat: 'emboss', back: null }],
    cap: [{ body: [[11.75, 3.62], [11.85, 3.74, , , .06], [12.15, 3.70, , , .08], [12.45, 3.76, , , .08], [12.75, 3.70, , , .08], [13.4, 3.72], [13.55, 3.58, , , .1]], mat: 'satin', col: '#d6d5cf', ribs: [90, .10, 12.8, 13.35] }, { body: [[13.4, 3.5], [13.62, 3.45, , , .08], [13.6, 3.1], [13.66, 2.9]], mat: 'metal', col: '#c9ccce' }] });

  /* ==================== 莳萝酸甜汁：圆扣瓶，一枝莳萝 ==================== */
  const dill = inner((k, g) => { for (const [a, w, y0, y1, off] of [[.03, 5.4, 4.4, 14.7, .17], [2.6, 5.0, 2.4, 12.6, .17], [-2.5, 4.2, 1.4, 11.0, .17]]) { const b = g.p.length / 3; for (let j = 0; j <= 14; j++) for (let i = 0; i <= 10; i++) { const u = i / 10 - .5, y = mix(y1, y0, j / 14), r = k.T.at(y)[0], [p, n] = k.surf(a + u * w / r, y, -off - .07 * sin(j * .9 + i * .7)); g.p.push(...p); g.n.push(...n); g.t.push(u + .5, j / 14); } quad(g, b, 10, 14); } }, { art: 'sy2-dill', cm: 5, mat: 'skin' });
  A('dillsh', { zh: '自制莳萝酸甜汁', short: '莳萝酸甜汁', en: 'House Dill & Rocket Sherbet',
    body: [[0, 3.5], [.5, 3.75], [11.2, 3.75], [14.2, 3.0, , , 2.2], [16.6, 1.6, , , 1.8], [17.9, 1.40], ...LIP(20.4, 1.62, 1.38)], glass: CLEAR, wall: .32, foot: .8, fill: 15.2, liquid: '#a3b352', look: 'cloudy', inside: [core(15.17, .84, .34, '#cdd596'), dill],
    labels: [{ art: 'dillsh-main', y0: 1.9, y1: 5.2, w: 6.1, mat: 'paper', back: null }], parts: [collar(20.4, 1.38)], cap: clip(20.4, 1.62, 1.38) });

  /* ==================== 盐曲椰子糖浆：法式方瓶白盖 ==================== */
  A('cocosy', { zh: '自制盐曲椰子糖浆', short: '盐曲椰子', en: 'House Koji Coconut Syrup',
    body: FRENCH, sec: { t: 'rect', r: 1.0 }, glass: CLEAR, wall: .3, foot: .8, fill: 13.9, liquid: '#f8cdc8', look: 'cloudy',
    labels: [{ art: 'cocosy-form', y0: 3.2, y1: 8.5, w: 5.3, mat: 'paper', back: '#d9d4c6' }], cap: [screw(15.85, 17.8, 1.84, '#f3f2ee')] });

  /* ==================== 可乐糖浆：蓝盖瓶 ==================== */
  lab('colasy', '自制可乐糖浆', '可乐糖浆', 'House Cola Reduction', { liquid: '#4a1705', look: 'tinted', fill: 12.6, labels: [{ art: 'colasy-tape', y0: 4.6, y1: 8.4, w: 8.0, th: -8, skew: -.018, mat: 'paper', off: .05, back: '#a3885a' }] });

  /* ==================== 尤加利糖浆：Weck 果汁瓶，圆叶子 ==================== */
  const euc = geo(), eucS = geo(); { const leaf = (at, r, R) => { const b = euc.p.length / 3, M = 24; for (let j = 0; j <= 4; j++) for (let i = 0; i <= M; i++) { const a = i / M * 2 * PI, q = j / 4, u = q * sin(a), v = q * cos(a); euc.p.push(...add(at, R([u * r * .94, v * r, (u * u - v * v * .4) * r * .22]))); euc.n.push(...R(nor([-u * .4, v * .16, 1]))); euc.t.push(.5 + u * .485, .5 - v * .485); } quad(euc, b, M, 4); };
    const st = curve([[-.7, 1.6, .9], [-.5, 5, 1.5], [.2, 8.4, 1.5], [.5, 11.6, 1.1], [.4, 13.6, .8]], 6); tub(eucS, st, k => .11 - k * .05, 7); leaf([-1.55, 5.6, 1.9], 1.35, RT(-.1, -.35, 1.1)); leaf([1.35, 6.3, 1.95], 1.3, RT(-.1, .35, -.9)); leaf([-.85, 9.4, 1.9], 1.15, RT(-.2, -.2, .8)); leaf([1.5, 10.0, 1.4], 1.1, RT(-.15, .4, -.9)); leaf([.0, 12.6, 1.35], .9, RT(-.25, 0, .2)); leaf([-1.4, 3.0, -1.6], 1.3, RT(0, 3.4, .7)); leaf([1.2, 8.0, -1.8], 1.25, RT(0, 2.8, -.7)); }
  const wk = geo(); for (const s of [-1, 1]) rib(wk, curve([[s * 2.15, 18.78, 0], [s * 2.75, 18.82, 0], [s * 3.32, 18.55, 0], [s * 3.48, 17.9, 0], [s * 3.42, 17.2, 0], [s * 3.1, 16.92, 0]].map(([x, y]) => [x * .70, y, x * .714]), 5), .85, (k, p) => nor([p[0], (p[1] - 17.6) * 2.2, p[2]]), .02);
  A('eucal', { zh: '自制尤加利糖浆', short: '尤加利糖浆', en: 'House Eucalyptus Syrup',
    body: [[0, 3.1], [.6, 3.7], [5.0, 4.1, , , 4], [10.2, 3.4, , , 4], [14.0, 2.42, , , 3], [15.8, 2.36, , , 1.2], [16.8, 2.92, , , .7], [17.5, 3.05]], glass: '#ecf4ef', wall: .32, foot: .8, fill: 13.8, liquid: '#e2e6a2', look: 'tinted', inside: [done(eucS, { mat: 'wood', col: '#8d9a5e' }), done(euc, { art: 'sy2-eucal', cm: 2.6, mat: 'skin' })],
    labels: [{ art: 'eucal-tape', y0: 2.1, y1: 4.1, w: 7.3, skew: .012, mat: 'paper', back: '#d8c8a2' }],
    cap: [{ body: [[17.42, 3.12], [17.5, 3.26, , , .06], [17.72, 3.26, , , .06], [17.8, 3.1]], mat: 'matte', col: '#d8792b' }, { body: [[17.76, 3.12], [18.45, 3.12, , , .15], [18.72, 2.7, , , .15], [18.74, 2.2]], mat: 'gloss', art: 'sy2-lid' }, done(wk, { mat: 'metal', col: '#cfd2d3', top: 18.85 })] });

  /* ==================== 荞麦糖液：大号波士顿圆瓶 ==================== */
  A('buckw', { zh: '自制炒荞麦糖液', short: '荞麦糖液', en: 'House Roasted Buckwheat Cordial',
    body: boston(1.12), glass: CLEAR, wall: .32, foot: .9, fill: 15.0, liquid: '#bd812f', look: 'tinted',
    labels: [{ art: 'buckw-main', y0: 3.0, y1: 9.8, w: 6.8, mat: 'paper', back: '#b48a5a' }], cap: [{ body: [[17.15, 1.86], [18.95, 1.86, , , .1], [19.05, 1.7]], mat: 'satin', col: '#cdb06c', ribs: [56, .16, 17.3, 18.6] }] });

  /* ==================== 香料蔓越莓酱：方形卡扣罐，橙色胶圈 ==================== */
  const berry = geo(), br = rnd(19); { const B = []; for (let i = 0; i < 24000 && B.length < 110; i++) { const a = br() * 6.283, y = 1.45 + br() * 6.1, r = .52 + br() * .14, m = 4.3 - max(0, y - 6.7) * .34 - r, q = [sin(a), cos(a)], lim = min(4.9 - max(0, y - 6.7) * .34 - r, m / max(Math.abs(q[0]), Math.abs(q[1]))), R = lim, p = [q[0] * R, y, q[1] * R]; if (B.some(b => hypot(...sub(b.p, p)) < (b.r + r) * .86)) continue; B.push({ p, r }); } for (const b of B) ell(berry, b.p, [b.r, b.r * .92, b.r], RT(br() * 2, br() * 6, br() * 2), 14, 10); }
  const jw = geo(); { const ring = (y, r) => { const P = []; for (let i = 0; i <= 48; i++) { const a = i / 48 * 2 * PI + PI; P.push([sin(a) * r, y, cos(a) * r]); } tub(jw, P, .1, 8); }; ring(10.62, 4.12); for (const z of [-.42, .42]) { tub(jw, curve([[4.02, 9.0, z], [4.5, 9.1, z], [4.72, 9.8, z], [4.55, 10.5, z], [4.08, 10.62, z]]), .1, 8); tub(jw, curve([[-4.06, 10.62, z], [-4.55, 10.7, z], [-4.85, 10.1, z], [-4.62, 9.3, z], [-4.5, 8.5, z], [-5.05, 7.2, z * .9], [-5.55, 6.2, z * .7]]), .1, 8); } tub(jw, curve([[-5.55, 6.2, -.29], [-5.72, 5.9, -.15], [-5.72, 5.9, .15], [-5.55, 6.2, .29]]), .1, 8); tub(jw, [[-4.7, 9.6, -.55], [-4.7, 9.6, .55]], .1, 8); tub(jw, [[4.72, 9.8, -.55], [4.72, 9.8, .55]], .1, 8); }
  A('spicran', { zh: '自制香料蔓越莓酱', short: '香料蔓越莓', en: 'House Spiced Cranberry', R: 5.4,
    body: [[0, 3.9], [.7, 4.35], [7.2, 4.4], [8.5, 4.0, , .7, 1.1], [8.9, 3.82, , 0, .4], [10.0, 3.85]], sec: { t: 'rect', r: 1.5 }, glass: CLEAR, wall: .34, foot: .8, fill: 8.4, liquid: '#8c0a1c', look: 'tinted', inside: [core(8.36, .86, .38, '#98122a', { t: 'rect', r: 1.25 }), done(berry, { mat: 'gloss', col: '#c41c32' })],
    labels: [{ art: 'spicran-main', y0: 2.0, y1: 5.4, w: 5.6, mat: 'paper', back: null }], parts: [{ torus: [3.94, .1], at: [0, 9.0, 0], rot: [0, 180, 0], ...WIRE }],
    cap: [{ body: [[9.92, 3.9], [10.0, 4.14, , , .06], [10.26, 4.14, , , .06], [10.34, 3.9]], mat: 'matte', col: '#dc7f2c' }, { box: [1.0, .2, .8], at: [1.0, 10.13, 4.2], rot: [0, 13, 0], mat: 'matte', col: '#dc7f2c' }, { body: [[10.3, 3.98], [11.0, 3.98, , , .15], [11.3, 3.6, , , .2], [11.34, 2.4]], mat: 'gloss', art: 'sy2-lid' }, done(jw, { ...WIRE, top: 11.2 })] });

  /* ==================== 香料糖浆：法式方瓶黑盖，肉桂和八角 ==================== */
  const cin = geo(), ani = geo(), seed = geo(); { const quill = (at, R, len, r) => { const b = cin.p.length / 3, M = 40; for (let j = 0; j <= 6; j++) for (let i = 0; i <= M; i++) { const u = i / M * 2 - 1, s = Math.sign(u) || 1, a = Math.abs(u), th = a * 7.2, q = r * (1 - a * .62), x = s * (r * .92 - q * cos(th) * .98), y = q * sin(th) - r * .1; cin.p.push(...add(at, R([x, (j / 6 - .5) * len, y]))); cin.n.push(...R(nor([-s * cos(th), 0, sin(th)]))); cin.t.push(i / M, j / 6); } quad(cin, b, M, 6); }; quill([-1.15, 7.7, 2.84], RT(0, 0, .10), 10.8, .50); quill([-.05, 7.1, 2.90], RT(0, 0, -.05), 10.0, .43); quill([.7, 6.6, -2.84], RT(0, PI, -.16), 10.0, .48);
    const star = (at, R, s, f = 1) => { for (let i = 0; i < 8; i++) { const a = i * PI / 4 + .15, l = s * (.92 + .14 * sin(i * 2.3)), Q = RT(0, 0, -a); ell(ani, add(at, R([sin(a) * l * .56, cos(a) * l * .56, 0])), [l * .19, l * .56, l * .24 * f], v => R(Q(v)), 10, 8, q => q[1] > .5 ? 1 - (q[1] - .5) * .25 : 1); ell(seed, add(at, R([sin(a) * l * .60, cos(a) * l * .60, l * .17 * f])), [l * .10, l * .19, l * .12 * f], v => R(Q(v)), 8, 6); } ell(ani, at, [s * .2, s * .2, s * .2 * f], R, 8, 6); }; star([1.45, 10.4, 3.10], RT(-.06, .10, .2), 1.45, .75); star([3.10, 4.6, .5], RT(0, PI / 2, .3), 1.35, .4); star([-.9, 11.2, -3.10], RT(0, PI, .5), 1.35, .75); star([-3.10, 8.8, -.6], RT(0, -PI / 2, .1), 1.3, .4); }
  A('spicesy', { zh: '自制香料糖浆', short: '香料糖浆', en: 'House Spiced Syrup',
    body: FRENCH, sec: { t: 'rect', r: 1.0 }, glass: CLEAR, wall: .3, foot: .8, fill: 13.9, liquid: '#8a3f12', look: 'tinted', inside: [core(13.88, .84, .36, '#b8692c', { t: 'rect', r: .8 }), done(cin, { mat: 'wood', col: '#8a4a22' }), done(ani, { mat: 'skin', col: '#5e2d12' }), done(seed, { mat: 'gloss', col: '#c4803c' })],
    labels: [{ art: 'spicesy-main', y0: 2.6, y1: 7.6, w: 5.6, mat: 'paper', back: null }], cap: [screw(15.85, 17.8, 1.84, '#1b1b1d')] });

  /* ==================== 薰衣草蜂蜜：六角蜜罐，格子布盖和麻绳 ==================== */
  const lst = geo(), lfl = geo(), lvr = rnd(5), sprig = P => { const c = curve(P, 8), n = c.length; tub(lst, c, .055, 6); for (let i = 0; i < 9; i++) { const f = .56 + i / 9 * .44, k = min(n - 1, Math.round(f * (n - 1))), p = c[k], t = nor(sub(c[min(n - 1, k + 1)], c[max(0, k - 1)])); for (let j = 0; j < 5; j++) { const a = j * 1.257 + i * .6, s = nor(crs(t, [0, 0, 1])), u = crs(s, t), z = .17 * (1 - Math.abs(i - 3.4) * .07), d = s.map((v, q) => v * cos(a) + u[q] * sin(a)), an = Math.atan2(t[0], t[1]); ell(lfl, add(p, d, .15), [z * .72, z * 1.25, z * .72], RT(0, 0, -an), 7, 5); } } };
  sprig([[-1.35, 8.05, 4.70], [-.75, 8.55, 4.45], [0, 9.02, 4.02], [1.7, 10.1, 3.95], [3.0, 11.3, 3.7]]); sprig([[-1.55, 8.4, 4.50], [-.8, 8.72, 4.38], [.1, 9.0, 4.08], [2.0, 9.6, 4.0], [3.7, 10.2, 3.6]]); sprig([[-.95, 7.8, 4.85], [-.5, 8.5, 4.52], [0, 9.1, 4.0], [1.0, 10.8, 3.95], [1.9, 12.3, 3.7]]);
  const bow = geo(); for (const s of [-1, 1]) { tub(bow, curve([[0, 8.98, 4.12], [s * .8, 9.45, 4.25], [s * 1.55, 9.3, 4.1], [s * 1.45, 8.75, 4.15], [s * .7, 8.75, 4.25], [0, 8.95, 4.15]]), .075, 7); tub(bow, curve([[0, 8.95, 4.15], [s * .35, 8.2, 4.35], [s * .75, 7.3, 4.3], [s * .85, 6.7, 4.2]]), .07, 7); } ell(bow, [0, 8.95, 4.2], [.2, .17, .15]);
  A('lavhoney', { zh: '自制薰衣草蜂蜜', short: '薰衣草蜂蜜', en: 'House Lavender Honey', H: 12.6,
    body: [[0, 3.75], [.45, 4.1], [7.6, 4.1], [8.6, 3.5, , .5, .8], [9.0, 3.25, , 0, .3], [9.9, 3.25]], sec: { t: 'poly', k: 6, r: .5 }, glass: '#f2f5ee', wall: .3, foot: .8, fill: 8.3, liquid: '#e6a42e', look: 'tinted',
    labels: [{ art: 'lavhoney-main', y0: 1.9, y1: 6.4, w: 3.96, mat: 'paper', back: '#d9d4c6' }],
    cap: [{ body: [[7.75, 4.75, 4.75, 0, .1, .075], [8.35, 4.3, 4.3, 0, .5, .05], [8.95, 3.62, 3.62, 0, .25, .02], [9.5, 3.72, 3.72, 0, .4, .01], [10.35, 3.6, 3.6, 0, .35, 0], [10.5, 2.4, 2.4, 0, .4, 0]], sec: { fk: 20 }, mat: 'paper', art: 'sy2-cloth', base: false }, { torus: [3.72, .085], at: [0, 8.95, 0], rot: [0, 180, 0], ...TWINE }, { torus: [3.74, .085], at: [0, 9.1, 0], rot: [1, 180, 1], ...TWINE }, done(bow, { ...TWINE }), done(lst, { mat: 'matte', col: '#8a9a6a' }), done(lfl, { mat: 'matte', col: '#7c68ae' })] });
})();

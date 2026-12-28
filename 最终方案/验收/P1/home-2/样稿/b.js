/* jc 组：strawc（自制澄清草莓汁）、sweetpot（自制红薯泥）的样稿。只写改了的字段 */
(() => {
  const { sin, cos, PI, hypot, max, min, abs } = Math, put = (id, o) => { BOT.add(id, { ...BOT.DEF[id], ...o }); };
  /* ---------- 从 jc.js 抄来的小函数。net 用的是 最终方案/验收/P1/jc-1/样稿/b.js 里改好的那份：圆心和尖头的法线从旁边一点点的地方量，不会冒出星芒 ---------- */
  const net = (o, nu, nv, f, uv) => {
    const b = o.p.length / 3, nrm = (u, v) => { const e = .004, a = f(u + e, v), c = f(u - e, v), d = f(u, min(1, v + e)), g = f(u, max(0, v - e)), x = [0, 1, 2].map(k => a[k] - c[k]), y = [0, 1, 2].map(k => d[k] - g[k]), n = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], l = hypot(...n); return l < 1e-9 ? null : n.map(q => q / l); };
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu, v = j / nv, q = f(u, v), n = nrm(u, v) || nrm(u, v < .5 ? .02 : .98); o.p.push(...q); o.n.push(...n); o.t.push(...uv(u, v)); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const p = b + j * (nu + 1) + i, q = p + nu + 1; o.x.push(p, p + 1, q, p + 1, q + 1, q); } return o;
  };
  const mk = f => K => { const o = { p: [], n: [], t: [], x: [] }; f(o, K); return K.mesh(o.p, o.n, o.t, o.x); };
  const fruit = (o, art, at, rot = [0, 0, 0], cm = 9, mat = 'skin') => ({ make: o, art, at, rot, cm, mat, col: '#ffffff' });
  /* 旋盖口的螺纹：圆波浪，不要尖棱。r 颈半径，R 圈顶半径，ys 每道圈的高度，h 半道宽，k 圆角 */
  const TH = (r, R, ys, h, k) => ys.flatMap(y => [[+(y - h).toFixed(3), r, , , k], [y, +(r + (R - r) / .75).toFixed(3), , , k], [+(y + h).toFixed(3), r, , , k]]);

  /* 草莓：蒂在 +y，尖在 -y。果皮图左右接得上（贴图从 4 用到 404，后面 8 个点是重复的，不会串到绿色里去）；ph 让接缝转到底下 */
  const BERRY = (r, h, ph) => mk(o => {
    const V = t => (1 - cos(PI * t)) / 2;   /* 尖头和蒂那两头的圈排密一点，尖上的反光才是圆的，不会是一块有棱角的亮片 */
    net(o, 56, 44, (u, t) => { const v = V(t), a = u * 2 * PI + ph, w = r * Math.pow(max(0, sin(PI * Math.pow(v, .60))), .66) * (1 + .03 * sin(a * 3)); return [w * sin(a), h * (.46 - v) - .03 * r * Math.pow(1 - v, 9), w * cos(a)]; }, (u, t) => [(4 + 400 * u) / 480, .004 + .992 * V(t)]);
    /* 萼片：从正中长出来，盖住果肩；一片翘、一片贴着 */
    for (let k = 0; k < 9; k++) { const a = k / 9 * 2 * PI + .2 * sin(k * 7), l = r * (.84 + .14 * sin(k * 5)), up = [1.15, -.75, .35][k % 3]; net(o, 6, 14, (u, v) => { const d = .03 + l * v, z = (u - .5) * r * .54 * Math.pow(sin(PI * min(1, .16 + v * .84)), 1.2), y = h * .46 + .03 + .012 * k % .04 + .085 * r * sin(v * 3) + .20 * r * v * v * up + .10 * r * abs(u - .5) * 2 * (.4 + .6 * v); return [d * sin(a) + z * cos(a), y, d * cos(a) - z * sin(a)]; }, (u, v) => [.866 + .112 * u, .05 + .9 * v]); }
    /* 果梗：一小截，切口是实的 */
    net(o, 12, 8, (u, v) => { const a = u * 2 * PI, t = min(1, v / .86), c = v > .86 ? max(0, 1 - (v - .86) / .14) : 1, w = .078 * r * (1 + .35 * Math.pow(1 - t, 3)) * c; return [w * sin(a) + .20 * r * t * t, h * .46 + .02 + .52 * r * t, w * cos(a) + .05 * r * t]; }, (u, v) => [.9, .1 + .3 * v]);
  });

  /* ---------- 草莓清汁 ----------
     汁：澄清过的是透亮的宝石红。和原料表里的红（#e2364a）同一个色相，提亮一点：原样照搬在酒柜里又暗又实，像颜料。瓶壁 .24 改 .12，两边那道灰黑边窄下去；胶带从背后看不再是一条深带子（back: null）。
     胶带：往正面转 4 度（20 改 16），右边的字不再压着瓶子轮廓。
     口：补两道宽而浅的圆螺纹，坡越缓，倒的时候夹出来的黑线越少（三道的、坡陡的都试过）；蓝色倒液环改成套在颈外面的圈（原来是实心圆片，把瓶颈堵住了）。
     草莓：放实在台面上，离瓶子近一点，转一圈不会被格子边切掉 */
  put('strawc', { liquid: '#e74452', wall: .12,
    body: [[0, 3.1], [.6, 3.4], [9.6, 3.4], [11.8, 2.5, , , 1.6], [12.5, 1.95, , , .4], ...TH(1.92, 2.025, [13.32, 13.96], .26, .17), [14.6, 1.92, , , .1]],
    labels: [{ art: 'strawc-scale', y0: 1.6, y1: 9.2, w: 4.4, th: -66, mat: 'print', back: null }, { art: 'strawc-tape', y0: 5.4, y1: 7.7, w: 5.4, mat: 'paper', back: null, skew: .012, off: .05, th: 16 }],
    parts: [{ body: [[12.55, 1.96], [12.55, 2.12, , , .05], [12.72, 2.17, , , .08], [12.86, 2.12, , , .05], [12.86, 1.94]], base: false, top: 'open', mat: 'plastic', col: '#2f74c4' }],
    cap: [{ body: [[12.9, 2.26], [15.2, 2.26, , , .2]], mat: 'plastic', col: '#2467b8', ribs: [36, .3, 13.1, 14.9] }, fruit(BERRY(1.62, 3.72, 2.6), 'strawc-berry', [2.88, 1.57, 4.27], [-52, -15, -62], 6)] });

  /* ---------- 红薯泥 ----------
     泥：罐里加一坨实的泥，堆到和罐口齐平；原来是平平一杯橙汁的样子。泥本身是哑光的，颜色纹理画在 sweetpot-root 最右边那条里，反光只留玻璃上那两道直的（用火漆材质时反光会弯，像玻璃化了）。
     口：补两道圆螺纹。放得低、坡得缓：再高再陡，光会从坡面折上去、从敞口漏出来，横出一条灰线。
     红薯：放实在台面上（原来有 0.24 厘米陷在台面里），转一圈不会被格子边切掉 */
  /* 罐里的泥：贴着玻璃里侧的一整坨，一直填到罐口，贴玻璃的那面微微高低不平 */
  const PUREE = (y0, y1, ins, amp) => mk((o, K) => {
    const T = x => abs(((x % 2) + 2) % 2 - 1), TX = (p, q) => [(488 + 144 * T(p)) / 640, .015 + .97 * T(q)];   /* 泥面贴图在 sweetpot-root 最右边那条，来回折着铺，绕一圈接得上 */
    const wall = (a, y) => (y > 11.7 ? 3.3 : K.T.at(y)[0]) - ins - amp * (1 + sin(3 * a + y * 1.3 + sin(2 * a - y * .7)) * .6 + sin(7 * a - y * 2.1 + sin(3 * a + y)) * .4);
    net(o, 120, 60, (u, v) => { const a = u * 2 * PI, y = y0 + (y1 - y0) * v, r = wall(a, y); return [r * sin(a), y, r * cos(a)]; }, (u, v) => TX(u * 6 + .45 + .14 * sin(v * 6), v * 1.7 + .05 * sin(u * 4 * PI)));
    /* 口上：泥堆到和瓶口齐平，中间有勺子刮过的起伏，把瓶口里侧那圈宽玻璃边盖住大半（引擎的瓶口边有 0.86 厘米宽，倒的时候口上会白一片）；最高 13.33，碰不到盖子（内顶 13.4） */
    const S = (a, b, x) => { const t = max(0, min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    net(o, 96, 22, (u, k) => { const a = u * 2 * PI, r = (3.3 - ins) * (1 - k), up = S(3.24, 2.86, r), m = S(2.95, 1.7, r); return [r * sin(a), y1 + (13.215 - y1) * up + m * (.055 + S(0, 1, r) * (.035 * sin(a + r * 2.6) + .022 * sin(3 * a - r * 4))), r * cos(a)]; }, (u, k) => TX(.5 + .5 * (1 - k) * sin(u * 2 * PI), .5 + .3 * (1 - k) * cos(u * 2 * PI)));
  });
  /* 切了一刀的红薯：切面朝 +y，身子往 -y 伸 */
  const ROOT = (r, l) => mk(o => {
    const cx = v => .5 * sin(v * 2.4), bump = (a, v) => 1 + .05 * sin(a * 2 + v * 4) + .03 * sin(a * 3 + v * 9 + 1);
    net(o, 48, 5, (u, v) => { const a = u * 2 * PI, k = v * r * .985 * bump(a, 0); return [k * sin(a), .02 * r * (1 - v), k * cos(a)]; }, (u, v) => [.25 + .235 * v * sin(u * 2 * PI), .5 - .47 * v * cos(u * 2 * PI)]);
    net(o, 48, 26, (u, v) => { const a = u * 2 * PI, w = r * (1 + .16 * sin(PI * min(1, v * 1.3))) * Math.pow(max(0, 1 - Math.pow(v, 2.4)), .72) * bump(a, v) * (v < .03 ? .985 + v * .5 : 1); return [w * sin(a) + cx(v), -l * v, w * cos(a)]; }, (u, v) => [.52 + .215 * (u < .5 ? u * 2 : 2 - u * 2), .03 + .94 * v]);
  });
  put('sweetpot', { fill: 12.95,
    body: [[0, 3.5], [.7, 3.9], [10.0, 3.9], [11.3, 3.4, , , 1], [11.7, 3.3], ...TH(3.3, 3.38, [12.02, 12.52], .22, .12), [13.2, 3.3, , , .1]],
    inside: [{ make: PUREE(.66, 12.98, .03, .02), art: 'sweetpot-root', mat: 'matte' }],
    cap: [{ body: [[11.75, 3.66], [12.1, 3.62, , , .06], [13.2, 3.62, , , .16], [13.4, 3.4, , , .1]], mat: 'metal', col: '#d3b878', ribs: [56, .10, 12.2, 13.0] }, { body: [[13.36, 3.2], [13.5, 3.1, , , .1], [13.46, 2.7]], mat: 'metal', col: '#e0c98c' }, fruit(ROOT(1.75, 6.4), 'sweetpot-root', [3.76, 2.12, 4.48], [86, -28, 0], 10)] });
})();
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

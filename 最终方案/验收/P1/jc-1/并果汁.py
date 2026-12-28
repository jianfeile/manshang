#!/usr/bin/env python3
"""把五样果汁的样稿并进 bot/js/b/jc.js、bot/dev/art/jc.js 的副本。旁边的水果是用函数搭的，并进去.mjs 认不了，用这个。
用法：python3 并果汁.py <瓶型 jc.js 的副本> <画法 jc.js 的副本>      只改给它的这两份；改完用 比零件.mjs、比一比.mjs 核对。
只换青柠、柠檬、橙、西柚、血橙这五瓶，和只有它们在用的“半个柑橘”。别的瓶子还用原来的网格函数，一个点都不变。"""
import os, sys
f, fa = sys.argv[1:3]; t = open(f, encoding='utf8').read()
def cut(a, z):
    i = t.index(a); assert t.count(a) == 1, a; return i, t.index(z, i)
# 1. 半个柑橘：换成新的；前面加一个改好的网格函数 net2（原来的 net 在切面正中会冒出一圈星芒）
i, z = cut("  /* 半个柑橘：", "  /* 一整个柑橘")
half = """  /* net 的老毛病：圆心和顶点那一圈的朝向是横着的，切面正中会冒出一圈星芒。net2 改成从旁边一点点的地方量；新画的东西都用它 */
  const net2 = (o, nu, nv, f, uv) => {
    const b = o.p.length / 3, nrm = (u, v) => { const e = .004, a = f(u + e, v), c = f(u - e, v), d = f(u, min(1, v + e)), g = f(u, max(0, v - e)), x = [0, 1, 2].map(k => a[k] - c[k]), y = [0, 1, 2].map(k => d[k] - g[k]), n = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], l = hypot(...n); return l < 1e-9 ? null : n.map(q => q / l); };
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu, v = j / nv, q = f(u, v), n = nrm(u, v) || nrm(u, v < .5 ? .02 : .98); o.p.push(...q); o.n.push(...n); o.t.push(...uv(u, v)); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const p = b + j * (nu + 1) + i, q = p + nu + 1; o.x.push(p, p + 1, q, p + 1, q + 1, q); } return o;
  };
  /* 半个柑橘：切面朝 +y，圆心在切面中心，只有一点点凹；贴图左半是切面，右半是果皮。el = 果身拉长多少，nip = 头上的小尖。
     切面的朝向往上偏一点（局部坐标的 -z 摆好以后就是朝上）：湿的果肉透光，不会因为切面转开就发暗 */
  const HALF = (r, el = 1, nip = 0) => mk(o => {
    net2(o, 64, 8, (u, v) => { const a = u * 2 * PI, k = v * r * .985, d = 1 - v * v; return [k * sin(a), -.03 * r * d * d, k * cos(a)]; }, (u, v) => [.25 + .243 * v * sin(u * 2 * PI), .5 - .486 * v * cos(u * 2 * PI)]);
    for (let i = 0; i < o.n.length; i += 3) { const z = o.n[i + 2] - .3 * o.n[i + 1], l = hypot(o.n[i], o.n[i + 1], z); o.n[i] /= l; o.n[i + 1] /= l; o.n[i + 2] = z / l; }
    net2(o, 64, 18, (u, v) => { const a = u * 2 * PI, q = v * PI / 2, w = r * cos(q) * (v < .06 ? .985 + .015 * v / .06 : 1); return [w * sin(a), -r * el * sin(q) - nip * r * Math.pow(v, 14), w * cos(a)]; }, (u, v) => [.52 + .46 * (u < .5 ? u * 2 : 2 - u * 2), .04 + .92 * v]);
  });
"""
t = t[:i] + half + t[z:]
# 2. 五瓶整条换掉；前面加柠檬汁的铁丝扣
i, z = cut("  /* ---------- 自己榨的 ----------", "  A('strawc', {")
k = t.find("（逐瓶复查时重画的） */", i, z)   # 草莓汁、红薯泥先写进去的话，它们的小函数摆在 strawc 前面，别一起换掉
if k > 0: z = t.rindex("\n", i, k) + 1
new = """  /* 卡扣瓶的铁丝：从颈箍两边的扣眼起来，插进瓷塞两侧，前面垂一个扳手。弯管截面的方向一路传下去，不半路换向，弯得急也不会拧扁。
     y 瓶口顶，r 瓷塞半宽，n 瓶颈半宽，F 扳手往前伸多少 */
  const WIRE = { mat: 'satin', col: '#c2c5c6' }, sub = (a, b) => a.map((v, i) => v - b[i]), plus = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), nor = v => { const l = hypot(...v) || 1; return v.map(q => q / l); }, crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const quad = (g, b, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = b + j * (w + 1) + i, c = a + w + 1; g.x.push(a, a + 1, c, a + 1, c + 1, c); } };
  const ell = (g, at, r, m = 12, n = 8) => { const b = g.p.length / 3; for (let j = 0; j <= n; j++) for (let i = 0; i <= m; i++) { const u = i / m * 2 * PI, v = j / n * PI, q = [sin(v) * sin(u), -cos(v), sin(v) * cos(u)]; g.p.push(at[0] + q[0] * r[0], at[1] + q[1] * r[1], at[2] + q[2] * r[2]); g.n.push(...nor([q[0] / r[0], q[1] / r[1], q[2] / r[2]])); g.t.push(i / m, j / n); } quad(g, b, m, n); };
  const tub = (g, P, r, m = 10) => { const b = g.p.length / 3; let s = null; P.forEach((p, i) => { const t = nor(sub(P[min(P.length - 1, i + 1)], P[max(0, i - 1)])), z = s || crs(t, abs(t[1]) > .9 ? [1, 0, 0] : [0, 1, 0]), d = z[0] * t[0] + z[1] * t[1] + z[2] * t[2]; s = nor(plus(z, t, -d)); const u = crs(s, t); for (let k = 0; k <= m; k++) { const a = k / m * 2 * PI, n = s.map((v, j) => v * cos(a) + u[j] * sin(a)); g.p.push(...plus(p, n, r)); g.n.push(...n); g.t.push(k / m, i / (P.length - 1)); } }); quad(g, b, m, P.length - 1); };
  const bail = (y, r, n, F) => mk(w => {
    const b = y - 2.25; for (const s of [-1, 1]) ell(w, [s * (n + .27), b - .30, .28], [.12, .19, .12]);
    for (const s of [-1, 1]) tub(w, curve([[s * (n + .26), b - .42, .34], [s * (n + .50), b + .2, .16], [s * (n + .56), b + 1.1, .06], [s * (r + .17), y + .02, .02], [s * (r - .08), y + .78, 0], [s * r * .5, y + 1.0, 0]], 8), .108);
    tub(w, curve([[-(n + .10), b, 0], [-(n + .30), b - .34, .30], [-(n + .16), b - .95, n * .72 + F * .6], [-n * .62, b - 1.50, n + F], [0, b - 1.72, n + F + .16], [n * .62, b - 1.50, n + F], [n + .16, b - .95, n * .72 + F * .6], [n + .30, b - .34, .30], [n + .10, b, 0]], 8), .108);
  });

  /* ---------- 自己榨的 ---------- 水果是瓶盖那一组：倒的时候不跟着瓶子转。水果的摆法：切面朝外，背面刚好挨着瓶子，转一圈不扎进玻璃、不被酒柜格子的边切掉。
     浑的果汁从背后看不见标，标的 back 写 null */
  const NB = { x: { back: null } };
  A('lime', { zh: '现榨青柠汁', short: '青柠汁', en: 'Fresh Lime Juice', R: 5.4, H: 23.2, body: [[0, 3.0], [.5, 3.25], [10.6, 3.25], [13.0, 2.4, , , 2], [14.3, 1.34, , , .8], [16.4, 1.25], [16.5, 1.5, , , .1], [17.1, 1.5, , , .1]], glass: '#f1f7f4', wall: .28, foot: .5, fill: 13.4, liquid: '#e9eebc', look: 'cloudy',
    labels: [TAPE('lime-tape', 6.6, 5.6, NB)],
    /* 黑胶套把瓶唇上半截包住，和玻璃留 .04 的缝 */
    cap: [{ body: [[16.78, 1.54], [16.84, 1.60, , , .05], [17.16, 1.60, , , .10], [17.28, 1.42, , , .10], [17.62, 1.34, , , .08], [17.90, 1.24, , , .10]], mat: 'plastic', col: '#1b1b1a' }, { body: [[17.9, .98], [18.4, .64, , , .4], [19.6, .46]], mat: 'metal', col: '#cdd1d3' }, { tube: curve([[0, 19.4, 0], [-.02, 20.2, 0], [-.18, 21.0, 0], [-.62, 21.9, 0], [-1.5, 23.0, 0]]), r: .36, up: [0, 0, 1], mat: 'metal', col: '#cdd1d3' }, { tube: [[.5, 18.3, 0], [.56, 19.6, 0], [.52, 20.8, 0]], r: .11, mat: 'metal', col: '#cdd1d3' }, fruit(HALF(2.3, 1.02), 'lime-fruit', [3.0, 2.3, 4.8], [72, 14, 0])] });
  A('lemon', { zh: '现榨柠檬汁', short: '柠檬汁', en: 'Fresh Lemon Juice', R: 5.8, H: 22.9, body: [[0, 3.3], [.5, 3.55], [13.4, 3.55], [15.9, 2.7, , , 2], [17.3, 1.42, , , .9], [20.0, 1.3], [20.1, 1.6, , , .12], [20.9, 1.6, , , .12]], glass: '#f1f7f4', wall: .3, foot: .5, fill: 16.2, liquid: '#fdf1a6', look: 'cloudy',
    labels: [TAPE('lemon-tape', 7.6, 6, NB)], parts: [{ torus: [1.44, .105], at: [0, 18.65, 0], rot: [0, 180, 0], ...WIRE }],
    cap: [{ body: [[20.84, 1.34], [20.93, 1.47, , , .07], [21.12, 1.47, , , .07], [21.2, 1.38]], mat: 'matte', col: '#d9722c' }, { body: [[21.1, 1.40], [21.3, 1.46, , , .1], [21.72, 1.44], [22.18, 1.27, , , .5], [22.52, .86, , , .4], [22.68, .3, , , .3]], mat: 'ceramic', col: '#f8f6f0' }, { make: bail(20.9, 1.6, 1.36, .44), top: 22.7, ...WIRE }, fruit(HALF(2.6, 1.3, .12), 'lemon-fruit', [3.16, 2.68, 6.16], [74, 14, 0])] });
  /* 螺纹牙要浅、要圆，两道之间留够宽，不然倒酒时夹出一道黑线 */
  A('oj', { zh: '现榨橙汁', short: '橙汁', en: 'Fresh Orange Juice', R: 6.5, body: [[0, 3.75], [.6, 4.05], [11.4, 4.05], [15.4, 2.7, , , 3], [17.8, 2.24, , , 1.4], [18.20, 2.27, , , .16], [18.30, 2.48, , , .09], [18.50, 2.48, , , .09], [18.60, 2.36, , , .07], [18.78, 2.36, , , .10], [18.92, 2.46, , , .11], [19.06, 2.36, , , .10], [19.20, 2.36, , , .10], [19.34, 2.46, , , .11], [19.48, 2.36, , , .08], [19.64, 2.34, , , .12]], glass: '#f1f7f4', wall: .34, foot: .5, fill: 17.0, liquid: '#ffb03a', look: 'opaque',
    labels: [TAPE('oj-tape', 7.4, 6.6, NB)], cap: [{ body: [[18.70, 2.56], [18.74, 2.68, , , .05], [18.88, 2.68, , , .06], [18.95, 2.60, , , .04], [19.76, 2.60, , , .15], [19.90, 2.40, , , .08], [19.83, 2.22, , , .05], [19.82, .4]], mat: 'metal', col: '#d9b660' }, fruit(HALF(3.1, .96), 'oj-fruit', [3.31, 3.10, 6.24], [80, 26, 0])] });
  /* 四个面微微外鼓，死平的面转过去会整面一起反光 */
  A('grapefruit', { zh: '现榨西柚汁', short: '西柚汁', en: 'Fresh Grapefruit Juice', R: 6.8, body: [[0, 3.4, , .75], [.5, 3.6, , .75], [13.4, 3.6, , .75], [15.6, 2.5, , .75, 1.6], [16.6, 1.78, , 0, .6], [17.06, 1.74, , , .05], [17.16, 1.88, , , .07], [17.34, 1.88, , , .07], [17.44, 1.75, , , .06], [17.62, 1.74, , , .09], [17.77, 1.85, , , .11], [17.92, 1.74, , , .09], [18.06, 1.74, , , .09], [18.21, 1.85, , , .11], [18.36, 1.74, , , .08], [18.72, 1.72]], sec: { t: 'rect', r: 1 }, glass: '#f1f7f4', wall: .3, foot: .5, fill: 15.2, liquid: '#fbab90', look: 'opaque',
    labels: [TAPE('grapefruit-tape', 8.2, 5.6, NB)], cap: [{ body: [[17, 1.98], [18.9, 1.98]], mat: 'plastic', col: '#1c1c1b', ribs: [64, .14, 17.1, 18.72] }, fruit(HALF(3.4, .88), 'grapefruit-fruit', [3.36, 3.39, 6.37], [80, 26, 0])] });
  A('bloodorange', { zh: '现榨血橙汁', short: '血橙汁', en: 'Fresh Blood Orange Juice', R: 6.8, body: [[0, 4.1], [.7, 4.55], [5.4, 4.6], [11.2, 3.1, , , 3.4], [14.4, 1.5, , , 2.4], [16.7, 1.40, , , 1], [17.66, 1.55, , , .28], [17.78, 1.74, , , .11], [18.10, 1.77, , , .13], [18.24, 1.69, , , .10], [18.29, 1.57, , , .05]], glass: '#f1f7f4', wall: .3, foot: .8, fill: 13.0, liquid: '#c8321e', look: 'opaque',
    labels: [TAPE('bloodorange-tape', 6.2, 6.2, NB)], cap: [{ ball: 1.75, at: [0, 19.18, 0], mat: 'cork', col: '#cfa56e' }, fruit(HALF(2.9, .97), 'bloodorange-fruit', [3.58, 2.90, 6.51], [80, 27, 0])] });
"""
t = t[:i] + new + t[z:]
open(f, 'w', encoding='utf8').write(t); print('五样果汁瓶型并好：lime lemon oj grapefruit bloodorange')
# 3. 画法：“半个柑橘”那一小节整节换成 样稿/art.js
t = open(fa, encoding='utf8').read(); i, z = cut("  /* ---------- 半个柑橘：", "  /* ---------- 手写胶带标")
neu = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '样稿/art.js'), encoding='utf8').read().strip()
t = t[:i] + "  /* ---------- 半个柑橘：左半切面，右半果皮 ---------- */\n" + '\n'.join('  ' + l if l else l for l in neu.split('\n')) + '\n' + t[z:]
open(fa, 'w', encoding='utf8').write(t); print('五样水果画法并好')

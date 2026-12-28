/* jc 组第 1 批样稿：lime、lemon、oj、grapefruit、bloodorange。只写改了的字段。 */
(() => {
  const { sin, cos, PI, hypot, max, min, abs } = Math;
  /* ---------- 从 jc.js 抄来的小函数。net 改了一处：圆心和顶点那一圈的法线，从旁边一点点的地方量，不再是横着的（原来切面正中会冒出一圈星芒） ---------- */
  const net = (o, nu, nv, f, uv) => {
    const b = o.p.length / 3, nrm = (u, v) => { const e = .004, a = f(u + e, v), c = f(u - e, v), d = f(u, min(1, v + e)), g = f(u, max(0, v - e)), x = [0, 1, 2].map(k => a[k] - c[k]), y = [0, 1, 2].map(k => d[k] - g[k]), n = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], l = hypot(...n); return l < 1e-9 ? null : n.map(q => q / l); };
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu, v = j / nv, q = f(u, v), n = nrm(u, v) || nrm(u, v < .5 ? .02 : .98); o.p.push(...q); o.n.push(...n); o.t.push(...uv(u, v)); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const p = b + j * (nu + 1) + i, q = p + nu + 1; o.x.push(p, p + 1, q, p + 1, q + 1, q); } return o;
  };
  const curve = (P, n = 6) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[max(0, i - 1)], b = P[i], c = P[i + 1], d = P[min(P.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const t = k / n; o.push([0, 1, 2].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t))); } } o.push(P[P.length - 1]); return o; };
  const mk = f => K => { const o = { p: [], n: [], t: [], x: [] }; f(o); return K.mesh(o.p, o.n, o.t, o.x); };
  /* 半个柑橘：切面是平的，只有一点点凹（原来有十道放射的起伏）；贴图左半切面、右半果皮，位置没变。
     切面的法线往上偏一点（局部坐标的 -z 摆好以后就是朝上）：湿的果肉透光，不会因为切面转开就发暗 */
  const HALF = (r, el = 1, nip = 0) => mk(o => {
    net(o, 64, 8, (u, v) => { const a = u * 2 * PI, k = v * r * .985, d = 1 - v * v; return [k * sin(a), -.03 * r * d * d, k * cos(a)]; }, (u, v) => [.25 + .243 * v * sin(u * 2 * PI), .5 - .486 * v * cos(u * 2 * PI)]);
    for (let i = 0; i < o.n.length; i += 3) { const z = o.n[i + 2] - .3 * o.n[i + 1], l = hypot(o.n[i], o.n[i + 1], z); o.n[i] /= l; o.n[i + 1] /= l; o.n[i + 2] = z / l; }
    net(o, 64, 18, (u, v) => { const a = u * 2 * PI, q = v * PI / 2, w = r * cos(q) * (v < .06 ? .985 + .015 * v / .06 : 1); return [w * sin(a), -r * el * sin(q) - nip * r * Math.pow(v, 14), w * cos(a)]; }, (u, v) => [.52 + .46 * (u < .5 ? u * 2 : 2 - u * 2), .04 + .92 * v]);
  });
  const fruit = (o, art, at, rot = [0, 0, 0], cm = 9, mat = 'skin') => ({ make: o, art, at, rot, cm, mat, col: '#ffffff' });
  /* 胶带标：浑的果汁从背后看不见标，back 写 null，背面那条横带就没了 */
  const tape = d => d.labels.map(l => ({ ...l, back: null }));
  const put = (id, f) => { const d = BOT.DEF[id]; BOT.add(id, { ...d, ...f(d) }); };
  /* 盖子那一组里，最后一样是水果；换成新切面，别的原样留着 */
  const swap = (d, half, x) => { const c = d.cap.slice(), k = c.length - 1; c[k] = { ...c[k], make: half, ...x }; return c; };
  /* 水果的摆法 at、rot：切面朝正外面，背面刚好挨着瓶子。这样转一圈时伸出去最少，不会被酒柜格子的边切掉一块，也不扎进玻璃里 */

  /* 青柠：酒嘴的黑胶座原来比瓶唇窄，像随手搁在口上。改成带沿的胶套，把瓶唇上半截包住（和玻璃留 .04 的缝）；不锈钢嘴没动 */
  put('lime', d => ({ labels: tape(d), cap: [{ body: [[16.78, 1.54], [16.84, 1.60, , , .05], [17.16, 1.60, , , .10], [17.28, 1.42, , , .10], [17.62, 1.34, , , .08], [17.90, 1.24, , , .10]], mat: 'plastic', col: '#1b1b1a' }, ...swap(d, HALF(2.3, 1.02)).slice(1)] }));

  /* 柠檬：铁丝扣重做。铁丝从颈箍的扣眼起来、插进瓷塞两侧，前面垂一个扳手；写法照 sy2.js 的 clip */
  const WIRE = { mat: 'satin', col: '#c2c5c6' };
  const sub = (a, b) => a.map((v, i) => v - b[i]), add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), nor = v => { const l = hypot(...v) || 1; return v.map(q => q / l); }, crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const quad = (g, b, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = b + j * (w + 1) + i, c = a + w + 1; g.x.push(a, a + 1, c, a + 1, c + 1, c); } };
  const ell = (g, at, r, m = 12, n = 8) => { const b = g.p.length / 3; for (let j = 0; j <= n; j++) for (let i = 0; i <= m; i++) { const u = i / m * 2 * PI, v = j / n * PI, q = [sin(v) * sin(u), -cos(v), sin(v) * cos(u)]; g.p.push(at[0] + q[0] * r[0], at[1] + q[1] * r[1], at[2] + q[2] * r[2]); g.n.push(...nor([q[0] / r[0], q[1] / r[1], q[2] / r[2]])); g.t.push(i / m, j / n); } quad(g, b, m, n); };
  /* 弯管：截面的方向一路传下去，不半路换向（sy2.js 那份会在弯处拧扁，像断口） */
  const tub = (g, P, r, m = 10) => { const b = g.p.length / 3; let s = null; P.forEach((p, i) => { const t = nor(sub(P[min(P.length - 1, i + 1)], P[max(0, i - 1)])), z = s || crs(t, abs(t[1]) > .9 ? [1, 0, 0] : [0, 1, 0]), d = z[0] * t[0] + z[1] * t[1] + z[2] * t[2]; s = nor(add(z, t, -d)); const u = crs(s, t); for (let k = 0; k <= m; k++) { const a = k / m * 2 * PI, n = s.map((v, j) => v * cos(a) + u[j] * sin(a)); g.p.push(...add(p, n, r)); g.n.push(...n); g.t.push(k / m, i / (P.length - 1)); } }); quad(g, b, m, P.length - 1); };
  const bail = (y, r, n, F) => mk(w => {
    const b = y - 2.25; for (const s of [-1, 1]) ell(w, [s * (n + .27), b - .30, .28], [.12, .19, .12]);
    for (const s of [-1, 1]) tub(w, curve([[s * (n + .26), b - .42, .34], [s * (n + .50), b + .2, .16], [s * (n + .56), b + 1.1, .06], [s * (r + .17), y + .02, .02], [s * (r - .08), y + .78, 0], [s * r * .5, y + 1.0, 0]], 8), .108);
    tub(w, curve([[-(n + .10), b, 0], [-(n + .30), b - .34, .30], [-(n + .16), b - .95, n * .72 + F * .6], [-n * .62, b - 1.50, n + F], [0, b - 1.72, n + F + .16], [n * .62, b - 1.50, n + F], [n + .16, b - .95, n * .72 + F * .6], [n + .30, b - .34, .30], [n + .10, b, 0]], 8), .108);
  });
  put('lemon', d => ({ labels: tape(d), parts: [{ torus: [1.44, .105], at: [0, 18.65, 0], rot: [0, 180, 0], ...WIRE }],
    cap: [{ body: [[20.84, 1.34], [20.93, 1.47, , , .07], [21.12, 1.47, , , .07], [21.2, 1.38]], mat: 'matte', col: '#d9722c' }, { body: [[21.1, 1.40], [21.3, 1.46, , , .1], [21.72, 1.44], [22.18, 1.27, , , .5], [22.52, .86, , , .4], [22.68, .3, , , .3]], mat: 'ceramic', col: '#f8f6f0' }, { make: bail(20.9, 1.6, 1.36, .44), top: 22.7, ...WIRE }, { ...d.cap[4], make: HALF(2.6, 1.3, .12), at: [3.16, 2.68, 6.16] }] }));

  /* 橙汁：原来的盖子像捏皱的铜饼，浮在口沿上。换成光面金色马口铁拧盖（下沿一圈卷边、顶上凹一层），瓶口跟着做成拧盖口：两道螺纹、下面一道箍。
     螺纹牙要浅、要圆，两道之间留够宽，不然倒酒时夹出一道黑线。汁按原料表是不透的 */
  put('oj', d => ({ labels: tape(d), look: 'opaque',
    body: [[0, 3.75], [.6, 4.05], [11.4, 4.05], [15.4, 2.7, , , 3], [17.8, 2.24, , , 1.4], [18.20, 2.27, , , .16], [18.30, 2.48, , , .09], [18.50, 2.48, , , .09], [18.60, 2.36, , , .07], [18.78, 2.36, , , .10], [18.92, 2.46, , , .11], [19.06, 2.36, , , .10], [19.20, 2.36, , , .10], [19.34, 2.46, , , .11], [19.48, 2.36, , , .08], [19.64, 2.34, , , .12]],
    cap: [{ body: [[18.70, 2.56], [18.74, 2.68, , , .05], [18.88, 2.68, , , .06], [18.95, 2.60, , , .04], [19.76, 2.60, , , .15], [19.90, 2.40, , , .08], [19.83, 2.22, , , .05], [19.82, .4]], mat: 'metal', col: '#d9b660' }, { ...d.cap[1], make: HALF(3.1, .96), at: [3.31, 3.10, 6.24], rot: [80, 26, 0] }] }));

  /* 西柚：旋盖口。盖下面补一道凸环、两道螺纹，玻璃一直顶到盖子里。四个面原来是死平的，转过去整面一起反光，边上一刀切；改成微微外鼓、棱角圆一点 */
  put('grapefruit', d => ({ labels: tape(d), look: 'opaque', sec: { t: 'rect', r: 1 },
    body: [[0, 3.4, , .75], [.5, 3.6, , .75], [13.4, 3.6, , .75], [15.6, 2.5, , .75, 1.6], [16.6, 1.78, , 0, .6], [17.06, 1.74, , , .05], [17.16, 1.88, , , .07], [17.34, 1.88, , , .07], [17.44, 1.75, , , .06], [17.62, 1.74, , , .09], [17.77, 1.85, , , .11], [17.92, 1.74, , , .09], [18.06, 1.74, , , .09], [18.21, 1.85, , , .11], [18.36, 1.74, , , .08], [18.72, 1.72]],
    cap: [{ ...d.cap[0], ribs: [64, .14, 17.1, 18.72] }, { ...d.cap[1], make: HALF(3.4, .88), at: [3.36, 3.39, 6.37], rot: [80, 26, 0] }] }));

  /* 血橙：口上做一圈厚而圆的唇边，软木球坐进口里 */
  put('bloodorange', d => ({ labels: tape(d), look: 'opaque', liquid: '#c8321e',
    body: [[0, 4.1], [.7, 4.55], [5.4, 4.6], [11.2, 3.1, , , 3.4], [14.4, 1.5, , , 2.4], [16.7, 1.40, , , 1], [17.66, 1.55, , , .28], [17.78, 1.74, , , .11], [18.10, 1.77, , , .13], [18.24, 1.69, , , .10], [18.29, 1.57, , , .05]],
    cap: [{ ...d.cap[0], at: [0, 19.18, 0] }, { ...d.cap[1], make: HALF(2.9, .97), at: [3.58, 2.90, 6.51], rot: [80, 27, 0] }] }));
})();

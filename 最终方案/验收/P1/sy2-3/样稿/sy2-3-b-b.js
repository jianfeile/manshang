/* sy2 组第 3 批样稿：spicran（香料蔓越莓）、spicesy（香料糖浆）。只写改了的字段。
   要和 zz/sy2-common/b.js 一起用（那份在前）。 */
(() => {
  const { sin, cos, PI, hypot, max, min, abs, pow, exp, sign } = Math, mix = (a, b, k) => a + (b - a) * k;
  const put = (id, o) => BOT.add(id, { ...BOT.DEF[id], ...o });
  const geo = () => ({ p: [], n: [], t: [], x: [] }), mk = f => k => { const g = geo(); f(g); return k.mesh(g.p, g.n, g.t, g.x); };
  const sub = (a, b) => a.map((v, i) => v - b[i]), add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), nor = v => { const l = hypot(...v) || 1; return v.map(q => q / l); }, crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const curve = (P, m = 6) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[max(0, i - 1)], b = P[i], c = P[i + 1], d = P[min(P.length - 1, i + 2)]; for (let j = 0; j < m; j++) { const t = j / m; o.push([0, 1, 2].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t))); } } o.push(P[P.length - 1]); return o; };
  const quad = (g, b, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = b + j * (w + 1) + i, c = a + w + 1; g.x.push(a, a + 1, c, a + 1, c + 1, c); } };
  /* 弯管：截面的方向一路传下去，不半路换向，弯处不拧扁 */
  const tub = (g, P, r, m = 10) => { const b = g.p.length / 3; let s = null; P.forEach((p, i) => { const t = nor(sub(P[min(P.length - 1, i + 1)], P[max(0, i - 1)])), z = s || crs(t, abs(t[1]) > .9 ? [1, 0, 0] : [0, 1, 0]), d = z[0] * t[0] + z[1] * t[1] + z[2] * t[2]; s = nor(add(z, t, -d)); const u = crs(s, t); for (let k = 0; k <= m; k++) { const a = k / m * 2 * PI, n = s.map((v, j) => v * cos(a) + u[j] * sin(a)); g.p.push(...add(p, n, r)); g.n.push(...n); g.t.push(k / m, i / (P.length - 1)); } }); quad(g, b, m, P.length - 1); };
  /* 一张面：f(u, v) 给出点，朝向从旁边一点点的地方量；W 把它摆到台面上 */
  const skin = (g, nu, nv, f, W = p => p) => { const b = g.p.length / 3, F = (u, v) => W(f(u, v)), nr = (u, v) => { const e = .004, a = F(u + e, v), c = F(u - e, v), d = F(u, min(1, v + e)), q = F(u, max(0, v - e)), n = crs(sub(a, c), sub(d, q)), l = hypot(...n); return l < 1e-9 ? null : n.map(z => z / l); };
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu, v = j / nv; g.p.push(...F(u, v)); g.n.push(...(nr(u, v) || nr(u, v < .5 ? .02 : .98))); g.t.push(u, v); } quad(g, b, nu, nv); };
  /* 躺在台面上：东西自己的 y 朝哪（yaw 度）、抬多少（up 度）、绕自己转多少（roll 度），中点放在 spot */
  const lay = (spot, yaw, up = 0, roll = 0) => { const [a, b, c] = [yaw, up, roll].map(v => v * PI / 180), Y = [sin(a) * cos(b), sin(b), cos(a) * cos(b)], X0 = [cos(a), 0, -sin(a)], Z0 = crs(X0, Y), X = add(X0.map(v => v * cos(c)), Z0, sin(c)), Z = crs(X, Y); return p => [0, 1, 2].map(i => spot[i] + X[i] * p[0] + Y[i] * p[1] + Z[i] * p[2]); };
  const WIRE = { mat: 'satin', col: '#b3b7b9' };

  /* ==================== 香料蔓越莓：方形卡扣罐 ==================== */
  const BAIL = mk(g => { const R = []; for (let i = 0; i <= 72; i++) { const a = i / 72 * 2 * PI + PI; R.push([sin(a) * 4.12, 10.64, cos(a) * 4.12]); } tub(g, R, .1);
    for (const z of [-.42, .42]) { tub(g, curve([[3.90, 9.05, z], [4.46, 9.08, z], [4.74, 9.82, z], [4.55, 10.5, z], [4.1, 10.64, z]], 8), .1);
      tub(g, curve([[-4.1, 10.64, z], [-4.55, 10.7, z], [-4.85, 10.1, z], [-4.64, 9.3, z], [-4.55, 8.5, z], [-5.05, 7.2, z * .95], [-5.52, 6.3, z * .85], [-5.72, 5.94, z * .45], [-5.74, 5.9, 0]], 8), .1); }
    for (const z of [-.42, .42]) tub(g, curve([[-3.90, 9.05, z], [-4.34, 9.02, z], [-4.62, 9.1, z]], 6), .1);
    tub(g, [[-4.7, 9.6, -.55], [-4.7, 9.6, .55]], .1); tub(g, [[4.74, 9.8, -.55], [4.74, 9.8, .55]], .1); });
  /* 倒酒时从罐口看进去的那一面汁：离口沿 1 毫米多，缺掉朝上的那一角 */
  const FILM = (y, R, cut) => k => { const p = [0, y, 0], n = [.557, .659, .507], t = [.5, .5], x = [], M = 64; for (let i = 0; i <= M; i++) { const a = i / M * 2 * PI, c = .94 * sin(a) - .342 * cos(a), r = min(R, c > .01 ? cut / c : 9); p.push(sin(a) * r, y, cos(a) * r); n.push(.557, .659, .507); t.push(.5, .5); if (i) x.push(0, i, i + 1); } return k.mesh(p, n, t, x); };
  /* 蔓越莓：圆里带一点长，一头有个小凹坑，坑里一圈干了的小花萼。[在哪, 多大, 花萼朝哪, 抬多少] */
  const CRAN = [[[2.40, .61, 5.02], .61, 46, 40], [[5.02, .57, 2.62], .57, 152, 34], [[1.20, .54, 4.99], .54, -26, 18]];
  const cran = (r, a, h, k = 0) => { const q = r * (1 - .15 * exp(-pow(h / .30, 2)) - .06 * exp(-pow((PI - h) / .22, 2))), s = q * sin(h); return [s * sin(a), q * cos(h) * 1.09 + k * r, s * cos(a)]; };
  const berry = (g, [spot, r, yaw, up]) => skin(g, 40, 28, (u, v) => cran(r, u * 2 * PI, v * PI), lay(spot, yaw, up));
  const BERRY = L => mk(g => L.forEach(b => berry(g, b)));
  /* 花萼：一片五个尖的小星，贴着凹坑走，尖上翘一点点 */
  const CALYX = mk(g => CRAN.forEach(([spot, r, yaw, up]) => skin(g, 60, 6, (u, v) => { const a = u * 2 * PI, h = v * (.13 + .15 * pow(abs(cos(2.5 * a)), 1.8)); return cran(r, a, h, .012 + .035 * pow(h / .28, 2)); }, lay(spot, yaw, up))));
  /* 胶圈上那条拉舌：和圈一样厚的软橡皮，头是圆的，往下垂一点 */
  const TAB = mk(g => { const [W, L, H, R0] = [.56, 1.16, .125, 3.88], th = 24 * PI / 180, sg = (q, p) => sign(q) * pow(abs(q), p); skin(g, 40, 16, (u, v) => { const a = u * 2 * PI, t = max(0, (v - .3) / .7) * PI / 2, z = v < .3 ? v / .3 * (L - W) : L - W + W * sin(t), w = W * cos(t), x = w * sg(sin(a), .35), y = H * sg(cos(a), .35) - .16 * pow(z / L, 2), q = R0 + z; return [sin(th) * q + cos(th) * x, 10.14 + y, cos(th) * q - sin(th) * x]; }); });
  put('spicran', { inside: undefined, liquid: '#c8385a', glass: '#fcfdfb', foot: .5, heel: 0, wall: .3,
    body: [[0, 4.2, , .70], [.04, 4.255], [.1, 4.3], [.19, 4.33], [.33, 4.353], [.5, 4.36], [7.2, 4.4], [8.5, 4.0, , .5, 1.1], [8.86, 3.80, , 0, .35], [9.15, 3.80, , , .2], [9.46, 3.91, , , .2], [9.74, 3.91, , , .16], [9.98, 3.77, , , .13], [9.98, 3.64, , , .07], [9.8, 3.56, , , .1], [8.9, 3.54]],
    parts: [{ torus: [3.92, .1], at: [0, 9.05, 0], rot: [0, 180, 0], ...WIRE }, { make: FILM(9.86, 3.56, 2.9), top: 0, mat: 'matte', col: '#a3152c' }],
    cap: [{ body: [[10.0, 3.55], [10.0, 4.14, , , .06], [10.28, 4.14, , , .06], [10.28, 3.55], [10.0, 3.55]], base: false, top: 'open', mat: 'matte', col: '#dc7f2c' }, { body: [[10.29, 3.98], [11.0, 3.98, , , .15], [11.3, 3.6, , , .2], [11.34, 2.4]], mat: 'gloss', art: 'sy2-lid' }, { make: TAB, top: 10.3, mat: 'matte', col: '#dc7f2c' }, { make: BAIL, top: 11.2, ...WIRE },
      { make: BERRY([CRAN[0], CRAN[2]]), top: 0, mat: 'plastic', col: '#a80f26' }, { make: BERRY([CRAN[1]]), top: 0, mat: 'plastic', col: '#7f0b1f' }, { make: CALYX, top: 0, mat: 'matte', col: '#4d2219' }] });

  /* ==================== 香料糖浆：法式方瓶黑盖 ==================== */
  /* 肉桂：一片树皮从两边往里卷成两个卷，两头看得见。自己的 y 顺着棍子（木纹也顺着它走），卷缝朝 z。side 0 外面和断口，1 里面 */
  const QUILL = (len, r, seed, side) => mk(g => {
    const T = .15 * r, R0 = .62 * r, CX = .57 * r, wob = v => 1 + .035 * sin(v * 7 + seed) + .02 * sin(v * 17 + seed * 3);
    const mid = u => { const s = u < 0 ? -1 : 1, a = abs(u); if (a < .12) return [s * CX * a / .12, -R0]; const k = (a - .12) / .88, h = -PI / 2 + k * 8.9, q = R0 * (1 - .085 * k * 8.9 + .012 * sin(k * 21 + seed + s)); return [s * (CX + q * cos(h)), q * sin(h)]; };
    const bark = (u, v, f) => { const e = .003, m = mid(u), a = mid(u + e), b = mid(u - e), l = hypot(a[0] - b[0], a[1] - b[1]) || 1, nx = (a[1] - b[1]) / l, nz = -(a[0] - b[0]) / l, w = wob(v); return [(m[0] + nx * T * f) * w + .05 * sin(v * 3.1 + seed), (v - .5) * (len + .10 * sin(u * 5 + seed)), (m[1] + nz * T * f) * w]; };
    if (side) skin(g, 90, 8, (u, v) => bark(mix(-1, 1, u), v, -.5)); else { skin(g, 90, 8, (u, v) => bark(mix(-1, 1, u), v, .5)); for (const v of [0, 1]) skin(g, 90, 1, (u, q) => bark(mix(-1, 1, u), v, q - .5)); }
  });
  /* 丁香：一根小钉子，头上四个小爪托着一粒圆的。[在哪, 朝哪, 抬多少, 自转] */
  const CLOVE = [[[-.95, .205, 4.95], 38, 5, 22], [[-.15, .205, 5.55], 118, 5, 34], [[-2.05, .205, 4.6], -52, 5, 28]];
  const STEM = mk(g => CLOVE.forEach(q => { const W = lay(...q); skin(g, 12, 9, (u, v) => { const a = u * 2 * PI, y = mix(-.70, .36, v), r = (.075 + .055 * pow(v, 1.5)) * (v < .06 ? .55 + 7.5 * v : 1) * (1 + .08 * cos(a * 4)); return [r * sin(a), y, r * cos(a)]; }, W);
    for (let i = 0; i < 4; i++) { const a0 = i * PI / 2 + .3; skin(g, 6, 4, (u, v) => { const b = u * 2 * PI, w = .072 * (1 - v * .72), out = .075 + .165 * v, h = .32 + .15 * v + .05 * v * v, x = sin(b) * w, z = out + cos(b) * w * .7; return [x * cos(a0) + z * sin(a0), h, -x * sin(a0) + z * cos(a0)]; }, W); } }));
  const BUD = mk(g => CLOVE.forEach(q => skin(g, 12, 8, (u, v) => { const a = u * 2 * PI, h = v * PI, r = .132 * sin(h); return [r * sin(a), .455 + .125 * cos(h), r * cos(a)]; }, lay(...q))));
  put('spicesy', { inside: undefined, liquid: '#ac6934', glass: '#fcfdfb', heel: 0,
    labels: [{ art: 'spicesy-main', y0: 2.75, y1: 7.48, w: 5.3, mat: 'paper', back: null }],
    body: [[0, 3.29, , .70], [.04, 3.345], [.1, 3.39], [.19, 3.42], [.33, 3.443], [.5, 3.45], [13.3, 3.45, , .70], [14.75, 3.2, , .70, 1.2], [15.45, 1.51, , 0, .34], [16.1, 1.51, , , .12], [16.32, 1.617, , , .12], [16.54, 1.51, , , .12], [16.64, 1.51, , , .12], [16.86, 1.617, , , .12], [17.08, 1.51, , , .12], [17.5, 1.51, , , .2]],
    cap: [{ body: [[15.85, 1.84], [17.7, 1.84], [17.8, 1.7, , , .1]], mat: 'matte', col: '#1f1f21', ribs: [48, .1, 15.97, 17.58] },
      { make: QUILL(5.6, .52, 1, 0), top: 0, at: [3.66, .295, 3.66], rot: [90, 135, 0], mat: 'wood', col: '#8f5632' }, { make: QUILL(5.6, .52, 1, 1), top: 0, at: [3.66, .295, 3.66], rot: [90, 135, 0], mat: 'wood', col: '#54301b' }, { make: QUILL(5.4, .50, 4, 0), top: 0, at: [3.26, .93, 3.84], rot: [76.3, 107, 0], mat: 'wood', col: '#9a5f38' }, { make: QUILL(5.4, .50, 4, 1), top: 0, at: [3.26, .93, 3.84], rot: [76.3, 107, 0], mat: 'wood', col: '#5d3720' },
      { make: STEM, top: 0, mat: 'matte', col: '#5b3522' }, { make: BUD, top: 0, mat: 'matte', col: '#8a5c3a' }] });
})();

/* 备用，不是交稿：和 b.js 一样，只多了第二批规格里 gingersy 的瓶口（尖嘴留在瓶上）。项目主人点头以后用这份代替 b.js。
   sy2 组第 1 批样稿：cocorum（椰子朗姆）、gingersy（甜姜汁）。只写改了的字段。
   要和 zz/sy2-common/b.js 一起用（那份在前）：铁丝扣的弯管在那边改。 */
(() => {
  const { sin, cos, PI, hypot, max, min, abs, atan2, floor, exp } = Math, mix = (a, b, k) => a + (b - a) * k;
  const put = (id, o) => BOT.add(id, { ...BOT.DEF[id], ...o });
  /* ---------- 从 sy2.js 抄来的小几何；tub 换成不拧扁的写法 ---------- */
  const geo = () => ({ p: [], n: [], t: [], x: [] }), mesh = (k, g) => k.mesh(g.p, g.n, g.t, g.x);
  const RT = (rx, ry, rz) => { const [a, b, c, d, e, f] = [cos(rx), sin(rx), cos(ry), sin(ry), cos(rz), sin(rz)]; return ([x, y, z]) => { [x, y] = [x * e - y * f, x * f + y * e]; [y, z] = [y * a - z * b, y * b + z * a]; [x, z] = [x * c + z * d, -x * d + z * c]; return [x, y, z]; }; };
  const rnd = (s = 1) => () => (s = (s * 16807 + 11) % 2147483647) / 2147483647, sub = (a, b) => a.map((v, i) => v - b[i]), add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], nor = v => { const l = hypot(...v) || 1; return v.map(q => q / l); }, crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const curve = (P, m = 6) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[max(0, i - 1)], b = P[i], c = P[i + 1], d = P[min(P.length - 1, i + 2)]; for (let j = 0; j < m; j++) { const t = j / m; o.push([0, 1, 2].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t))); } } o.push(P[P.length - 1]); return o; };
  const quad = (g, b, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = b + j * (w + 1) + i, c = a + w + 1; g.x.push(a, a + 1, c, a + 1, c + 1, c); } };
  const tub = (g, P, r, m = 8) => { const b = g.p.length / 3; let s = null; P.forEach((p, i) => { const t = nor(sub(P[min(P.length - 1, i + 1)], P[max(0, i - 1)])), z = s || crs(t, abs(t[1]) > .9 ? [1, 0, 0] : [0, 1, 0]); s = nor(add(z, t, -dot(z, t))); const u = crs(s, t); for (let k = 0; k <= m; k++) { const a = k / m * 2 * PI, n = s.map((v, j) => v * cos(a) + u[j] * sin(a)); g.p.push(...add(p, n, r)); g.n.push(...n); g.t.push(k / m, i / (P.length - 1)); } }); quad(g, b, m, P.length - 1); };

  /* ==================== 椰子朗姆 ==================== */
  /* 烤椰丝：窄条，两头是掰断的斜口，微微弯、微微拧。沉底的一层薄薄铺在瓶子左前边（倒过酒以后沉在那一侧），浮的贴着液面。
     倒酒时瓶口朝左下，这两处一直在酒里，不会有椰丝挂在空玻璃上。 */
  const COCO = k => {
    const g = geo(), r = rnd(77), IN = y => k.T.at(y)[0] - .40, TOP = 16.52, FLOOR = 1.02;
    /* 倒酒时还泡在酒里吗：前一条是电脑页面的角度（歪 1.95 弧度、转 -.35），后一条是出图工具的角度（110 度、不转）。
       手机、竖平板、方窗口歪到 2.2 弧度，那时瓶底在画面外，不管 */
    const wet = (x, y, z) => .87 * x - .37 * y - .32 * z < -.88 && .94 * x - .34 * y < -.86;
    /* 一条：bend 平面里弯多少，curl 往外翘多少，tw 拧多少，slant 断口斜多少，col 用贴图里哪一列（0 白 … 3 焦） */
    const flake = (at, l, w, bend, curl, tw, slant, R, col) => {
      const N = 9, M = 2, P = [], S = []; for (let i = 0; i <= N; i++) { const q = i / N - .5, a = q * bend, c = q * curl; P.push(R([q * l, q * q * bend * l * .5 - bend * l * .04, (cos(c * 1.6) - 1) * l * .30 + sin(q * 7 + l * 7) * .03])); const z = q * tw; S.push(R(nor([-sin(a) * cos(z), cos(a) * cos(z), sin(z)]))); }
      /* 不许伸出玻璃、不许露出液面、不许陷进瓶底 */
      let c = [...at]; for (let t = 0; t < 14; t++) { let o = 0, d = [0, 0, 0]; for (const p of P) { const q = add(c, p), R0 = IN(max(.9, min(TOP, q[1]))), h = hypot(q[0], q[2]); if (h > R0 && h - R0 > o) { o = h - R0; d = [-q[0] / h * o, 0, -q[2] / h * o]; } if (q[1] > TOP) d[1] = min(d[1], TOP - q[1]); if (q[1] < FLOOR) d[1] = max(d[1], FLOOR - q[1]); } if (hypot(...d) < .004) break; c = add(c, d); }
      /* 挪了十几次还伸进玻璃、瓶底或露出液面的，这条不要 */
      if (!P.every((p, i) => { const q = add(c, p); return wet(...q) && q[1] - abs(S[i][1]) * w * .5 > FLOOR - .02 && q[1] < TOP + .02 && hypot(q[0], q[2]) < IN(max(.9, min(TOP, q[1]))) + .03; })) return 0;
      const b = g.p.length / 3; P.forEach((p, i) => { const e = i / N, end = i === 0 ? -1 : i === N ? 1 : 0, wd = w * (end ? .74 : .90 + .10 * sin(PI * e)) * (1 + .10 * sin(i * 2.3 + l * 11)), t = nor(sub(P[min(N, i + 1)], P[max(0, i - 1)])), n = nor(crs(t, S[i])); for (let j = 0; j <= M; j++) { const v = j / M * 2 - 1; g.p.push(...add(add(add(c, p), S[i], v * wd * .5), add(n.map(q => q * -.12 * wd * v * v), t, end ? slant * v * wd : 0))); g.n.push(...nor(add(n, S[i], .42 * v))); g.t.push((col + .5 + v * .44) / 4, .02 + .96 * e); } }); quad(g, b, M, N); return 1; };
    const tone = () => { const q = r(); return q < .30 ? 0 : q < .62 ? 1 : q < .87 ? 2 : 3; }, one = (at, ti, ro) => { const big = r() < .16; return flake(at, big ? 1.2 + r() * .7 : .9 + r() * 1.1, big ? .27 + r() * .10 : .125 + r() * .085, (r() - .5) * .9, r() * 1.5 - .3, (r() - .5) * 1.3, (r() - .5) * 1.3, RT(-PI / 2 + (r() - .5) * ti, r() * 6.28, (r() - .5) * ro), tone()); };
    /* 沉底的一层：左前边厚一点，往中间越来越薄 */
    const D = [sin(-PI / 2 + .55), cos(-PI / 2 + .55)], R0 = IN(1.2) - .45; for (let i = 0, t = 0; i < 104 && t < 9000; t++) { const a = r() * 6.28, q = Math.sqrt(r()), x = sin(a) * R0 * q, z = cos(a) * R0 * q, s = (x * D[0] + z * D[1]) / R0; if (!wet(x + .1, FLOOR, z) || r() > .22 + (-.55 - x) / 1.7) continue; i += one([x, 1.05 + .78 * Math.pow(max(0, (s + .15) / 1.15), 1.4) * r(), z], .7, .35); }
    /* 浮在液面下的一层，和往下沉到半路的几条 */
    for (let i = 0; i < 58; i++) { const a = r() * 6.28, q = 1.95 * Math.sqrt(r()); one([sin(a) * q, TOP - .05 - Math.pow(r(), 1.9) * 1.35, cos(a) * q], .9, .5); }
    for (const [x, y, z, l, w, rx, ry, rz, c] of [[-1.5, 13.2, 1.2, 1.7, .22, -.6, .3, .7, 1], [-.2, 12.2, -1.4, 1.4, .17, -.3, 1.2, -.9, 2], [-2.1, 10.6, .4, 1.6, .18, -.9, -.4, .5, 1], [1.2, 13.6, -.6, 1.3, .15, -.4, .8, 1.1, 0], [-1.5, 4.9, 2.4, 1.6, .21, -.7, .2, -.3, 2], [-2.5, 3.7, 1.8, 1.5, .17, -.5, -.5, .6, 1], [1.1, 11.1, -1.2, 1.4, .20, -.6, 2.6, .4, 1]]) flake([x, y, z], l, w, .5, 1.1, .7, .5, RT(rx, ry, rz), c);
    return mesh(k, g);
  };
  /* 吊牌：正反两面。贴图左半是正面，右半是素的背面（原来只有一层，背面看见的是反字） */
  const TAG = { a: .42, ty: 17.0, roll: .12, w: 2.9, h: 4.5, off: .14 };
  const tagAt = k => { const { a, ty, roll, w, h, off } = TAG, T0 = k.surf(a, ty, .42)[0], a2 = a + roll; let y = ty - h; for (let i = 0; i < 40; i++) y += (hypot(...sub(k.surf(a2, y, off)[0], T0)) - h) * .6; const E = k.surf(a2, max(.2, y), off)[0], N = k.surf(mix(a, a2, .5), (ty + y) / 2, 0)[1], d = nor(sub(E, T0)), s = nor(crs(d, N)), n = nor(crs(s, d)); return { T0, d, s, n, w, h }; };
  const TAGM = k => { const { T0, d, s, n, w, h } = tagAt(k), g = geo(), B = 8; for (const f of [1, -1]) { const b = g.p.length / 3; for (let j = 0; j <= B; j++) for (let i = 0; i <= 4; i++) { const v = j / B, u = i / 4 - .5; g.p.push(...add(add(add(T0, d, v * h), s, -u * w), n, sin(v * PI) * .12 + f * .022)); g.n.push(...nor(add(n, d, (v - .5) * -.18)).map(q => q * f)); g.t.push(f > 0 ? .25 + u * .5 : .75 - u * .5, v); } quad(g, b, 4, B); } return mesh(k, g); };
  /* 两股麻绳从颈上的绳圈下来，穿过吊牌的孔，绕到牌子后面 */
  const CORD = k => { const { T0, d, n, w } = tagAt(k), { a, ty } = TAG, ny = 19.3, H = add(T0, d, w * .144), g = geo(); for (const s of [-1, 1]) tub(g, curve([k.surf(a + s * .16, ny, .1)[0], add(k.surf(a + s * .1, mix(ny, ty, .55), .24)[0], [s * .05, 0, 0]), add(add(H, d, -.22), n, .10), add(add(H, n, .02), [s * .03, 0, 0]), add(add(H, d, -.18), n, -.10)], 7), .05, 7); return mesh(k, g); };
  /* 胶带的反面：隔着酒从背后看见的那张纸，比正面的标略小，正面看不到它 */
  const TAPE = k => { const g = geo(), M = 28, N = 6; for (let j = 0; j <= N; j++) for (let i = 0; i <= M; i++) { const v = j / N, y0 = mix(6.16, 8.94, v), x = (i / M - .5) * (7.16 + .10 * sin(v * 21)), a = x / k.T.at(y0)[0], [p, n] = k.surf(a, y0 + .02 * x, -.03); g.p.push(...p); g.n.push(...n); g.t.push(i / M, v); } quad(g, 0, M, N); return mesh(k, g); };
  const TWINE = { mat: 'cloth', col: '#c2a273' };
  put('cocorum', {
    frost: .18,
    inside: [{ make: TAPE, top: 0, mat: 'matte', col: '#fbf5e2' }, { make: COCO, top: 0, art: 'sy2-coco', cm: 2, mat: 'matte' }],
    labels: [{ art: 'cocorum-tape', y0: 6.0, y1: 9.1, w: 7.5, skew: .02, mat: 'paper', back: null }],
    parts: [{ torus: [1.455, .1], at: [0, 21.35, 0], rot: [0, 180, 0], mat: 'satin', col: '#b3b7b9' }, { make: TAGM, top: 0, art: 'cocorum-tag', cm: 5.8, mat: 'paper' }, { make: CORD, top: 0, ...TWINE }, { torus: [1.68, .065], at: [0, 19.3, 0], rot: [0, 180, 0], ...TWINE }, { torus: [1.68, .065], at: [0, 19.42, 0], rot: [2, 180, 2], ...TWINE }],
  });

  /* ==================== 甜姜汁 ==================== */
  /* 一块鲜姜：几节连在一起的胖块，每节一圈圈环纹，左头是新切的断面。
     躺在瓶子右前边，顺着瓶身摆，断面朝左前。 */
  const GP = [[.06, .15, .26, .34, .44, .55, .63, .72, .80, .88], [.09, .20, .29, .41, .50, .62, .71, .82, .90], [.12, .24, .37, .48, .61, .73, .85], [.10, .23, .33, .47, .58, .70, .83], [.14, .31, .46, .60, .76, .88]];
  const GINGER = (() => { let G = null; return k => { if (!G) {
    G = geo(); /* [起点, 终点, 起半径, 终半径, 贴图第几行] */
    const C = [[[-2.5, .02, .02], [-.5, .04, .08], .92, 1.02, 0], [[-.3, .02, .06], [1.25, -.06, -.08], .98, .88, 1], [[1.15, .02, -.05], [2.65, .30, .10], .84, .62, 2], [[.35, .45, .0], [1.00, 1.66, -.12], .74, .62, 3], [[1.00, 1.60, -.12], [1.78, 2.22, .06], .57, .45, 4], [[-1.25, .45, .05], [-1.62, 1.42, .10], .66, .50, 4], [[-.15, -.12, .55], [.05, -.10, 1.30], .62, .47, 2], [[2.05, .40, .02], [2.30, 1.12, .20], .50, .36, 3]];
    const Q = C.map(([a, b, r0, r1, id]) => { const d = sub(b, a), l = hypot(...d); return { a, u: d.map(v => v / l), l, r0, r1, L: GP[id], id }; }), W0 = .26;
    /* 离一节的皮有多远；两道环纹之间鼓起来一点 */
    const sd = (q, x, y, z) => { const { a, u, l, r0, r1, L } = q, X = x - a[0], Y = y - a[1], Z = z - a[2], t = X * u[0] + Y * u[1] + Z * u[2], h = t < 0 ? 0 : t > l ? l : t, dx = X - u[0] * h, dy = Y - u[1] * h, dz = Z - u[2] * h, d = Math.sqrt(dx * dx + dy * dy + dz * dz) - r0 - (r1 - r0) * h / l; if (d > .4 || d < -.4) return d; const s = (t + r0) / (l + r0 + r1); let i = 0; while (i < L.length && L[i] < s) i++; const lo = i ? L[i - 1] : 0, hi = i < L.length ? L[i] : 1, k = max(0, min(1, (s - lo) / (hi - lo))); return d - .112 * k * (1 - k) + .010; };
    const F = (x, y, z) => { let m = 9; for (const q of Q) { const d = sd(q, x, y, z), e = abs(m - d); if (e < W0) { const h = 1 - e / W0; m = min(m, d) - h * h * W0 * .25; } else if (d < m) m = d; } return m - .035 * sin(x * 2.7 + z * 2.1 + .6) * sin(y * 3.1 + x * 1.3); };
    const CN = nor([-1, .10, .12]), CD = 2.32, cut = p => dot(p, CN) - CD, st = .14, lo = [-2.75, -1.25, -1.25], hi = [3.45, 3.0, 2.0], n = lo.map((v, i) => Math.ceil((hi[i] - v) / st)), id = (i, j, k) => i + (n[0] + 1) * (j + (n[1] + 1) * k), V = [], P = [];
    for (let k = 0; k <= n[2]; k++) for (let j = 0; j <= n[1]; j++) for (let i = 0; i <= n[0]; i++) { const p = [lo[0] + i * st, lo[1] + j * st, lo[2] + k * st]; P.push(p); V.push(F(...p)); }
    const TE = [[1, -1, -1], [-1, 1, -1], [-1, -1, 1], [1, 1, 1]], nrm = p => { const e = .025, o = [0, 0, 0]; for (const t of TE) { const f = F(p[0] + t[0] * e, p[1] + t[1] * e, p[2] + t[2] * e); o[0] += t[0] * f; o[1] += t[1] * f; o[2] += t[2] * f; } return nor(o); };
    const uv = (p, q) => { const d = sub(p, q.a), t = dot(d, q.u), e = add(d, q.u, -t), s1 = nor(crs(q.u, [0, 0, 1])), s2 = crs(q.u, s1), an = abs(atan2(dot(e, s2), dot(e, s1))) / PI; return [(6 + 408 * max(0, min(1, (t + q.r0) / (q.l + q.r0 + q.r1)))) / 600, (q.id * 80 + 5 + 70 * an) / 400]; };
    /* 一个三角形整片归一节，环纹不会在两节交界处拉花；切面那一刀按平面裁齐 */
    const EV = new Map(), put_ = (p, o) => { G.p.push(...p); G.n.push(...nrm(p)); G.t.push(...uv(p, Q[o])); return G.p.length / 3 - 1; }, vtx = (e, o) => { const k = e[0] * 8 + o; let v = EV.get(k); if (v == null) EV.set(k, v = put_(e[1], o)); return v; };
    const pt = (a, b) => { if (a > b) [a, b] = [b, a]; const t = V[a] / (V[a] - V[b]), A = P[a], B = P[b]; return [a * 1e5 + b, [mix(A[0], B[0], t), mix(A[1], B[1], t), mix(A[2], B[2], t)]]; };
    const tri = (...T) => { const s = T.map(e => cut(e[1])); if (s[0] > 0 && s[1] > 0 && s[2] > 0) return; const [x, y, z] = [0, 1, 2].map(i => (T[0][1][i] + T[1][1][i] + T[2][1][i]) / 3); let o = 0, m = 9; Q.forEach((q, i) => { const d = sd(q, x, y, z); if (d < m) { m = d; o = i; } }); if (s[0] <= 0 && s[1] <= 0 && s[2] <= 0) { G.x.push(vtx(T[0], o), vtx(T[1], o), vtx(T[2], o)); return; } const I = []; for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; if (s[i] <= 0) I.push(vtx(T[i], o)); if ((s[i] <= 0) !== (s[j] <= 0)) I.push(put_(T[i][1].map((v, k) => mix(v, T[j][1][k], s[i] / (s[i] - s[j]))), o)); } for (let i = 1; i < I.length - 1; i++) G.x.push(I[0], I[i], I[i + 1]); };
    for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) { const c = [id(i, j, k), id(i + 1, j, k), id(i + 1, j + 1, k), id(i, j + 1, k), id(i, j, k + 1), id(i + 1, j, k + 1), id(i + 1, j + 1, k + 1), id(i, j + 1, k + 1)]; let q = 0; for (const v of c) if (V[v] < 0) q++; if (!q || q === 8) continue; for (const T of [[0, 5, 1, 6], [0, 1, 2, 6], [0, 2, 3, 6], [0, 3, 7, 6], [0, 7, 4, 6], [0, 4, 5, 6]]) { const I = T.map(v => c[v]).filter(v => V[v] < 0), O = T.map(v => c[v]).filter(v => V[v] >= 0); if (I.length === 1) tri(...O.map(o => pt(I[0], o))); else if (I.length === 3) tri(...I.map(o => pt(o, O[0]))); else if (I.length === 2) { const a = pt(I[0], O[0]), b = pt(I[0], O[1]), d = pt(I[1], O[0]), f = pt(I[1], O[1]); tri(a, b, d); tri(b, f, d); } } }
    /* 断面：从中心往外量到皮，做成一张圆片；贴图右半边是断面 */
    const c0 = add([-2.32, .03, .03], CN, CD - dot([-2.32, .03, .03], CN)), s1 = nor(crs(CN, [0, 1, 0])), s2 = crs(s1, CN), M = 56, W = 7, b = G.p.length / 3, rad = []; for (let i = 0; i <= M; i++) { const a = i / M * 2 * PI, d = add(s1.map(v => v * sin(a)), s2, cos(a)); let x = .2, y = 1.8; for (let q = 0; q < 24; q++) { const m = (x + y) / 2; if (F(...add(c0, d, m)) < 0) x = m; else y = m; } rad.push([d, x, a]); }
    for (let j = 0; j <= W; j++) for (const [d, r, a] of rad) { const v = j / W, bump = .018 * sin(a * 3 + v * 7) * (1 - v); G.p.push(...add(add(c0, d, r * v), CN, bump + .004)); G.n.push(...nor(add(CN, d, v > .93 ? .5 : .06 * sin(a * 5 + v * 9)))); G.t.push((510 + 86 * v * sin(a)) / 600, (100 - 86 * v * cos(a)) / 400); } quad(G, b, M, W);
  } return mesh(k, G); }; })();
  put('gingersy', {
    glass: '#f4f3ec', wall: .12, foot: .12, frost: .80, liquid: '#fbe8a2',
    body: [[0, 2.95], [.32, 3.28], [1.2, 3.35], [5.2, 3.33, , , 3], [9.2, 3.29, , , 3], [13.6, 3.34, , , 2], [15.8, 3.35], [16.5, 3.12, , , .5], [17.4, 3.0], [17.9, 3.0], [18.3, 2.7, , , .3], [18.72, 1.3, , , .4], [19.4, .8, , , .4], [23.0, .32], [23.33, .31]],
    labels: [{ art: 'gingersy-tape', y0: 7.2, y1: 10.7, w: 7.0, skew: -.018, mat: 'paper', back: null }, { art: 'sy2-dot-TUE', y0: 12.6, y1: 14.0, w: 1.4, th: 24, mat: 'coated', back: null }],
    parts: [{ body: [[16.7, 3.2], [18.1, 3.2, , , .2], [18.6, 2.85, , , .4], [18.95, 1.5, , , .5], [19.5, .98, , , .4], [23.28, .42, , , .04], [23.35, .345, , , .03], [23.3, .3]], mat: 'plastic', col: '#eceeeb', ribs: [60, .12, 16.8, 18.0], top: 'open' }],
    cap: [{ make: GINGER, top: 0, at: [3.75, 1.02, 2.80], rot: [0, 52, 0], art: 'sy2-ginger', cm: 6, mat: 'skin' }],
  });
})();

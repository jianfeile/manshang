/* 真瓶建模。一瓶酒 = 瓶身轮廓（一圈一圈往上叠）+ 截面形状 + 玻璃和酒的颜色 + 酒标 + 瓶盖。
   单位厘米，y 从瓶底往上，正面朝 +z。写法见 BOT.add 前面的说明。 */
window.BOT = (() => {
  const { sin, cos, abs, min, max, sqrt, PI, hypot, ceil, tan, atan2 } = Math, clamp = (x, a, b) => x < a ? a : x > b ? b : x, mix = (a, b, k) => a + (b - a) * k;
  const lin = c => c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4), hex = h => { if (h.length === 4) h = '#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; return [1, 3, 5].map(i => lin(parseInt(h.slice(i, i + 2), 16) / 255)); };
  const DEF = {}, LIVE = new Map(), N = 512; let K = null, E = null, art = null;

  /* ---------- 截面：某个方向上离中轴多远 ---------- */
  function secR(dx, dz, hw, hd, sq, fl, S) {
    const re = 1 / max(1e-4, hypot(dx / max(hw, .005), dz / max(hd, .005))); if (!S || !sq && !fl) return re; let rs = re;
    if (S.t === 1) {
      const ax = abs(dx), az = abs(dz), rc = min(S.r, min(hw, hd) * .98), cx = hw - rc, cz = hd - rc, tx = hw / max(ax, 1e-5), tz = hd / max(az, 1e-5);
      if (tx * az <= cz) rs = tx; else if (tz * ax <= cx) rs = tz; else { const b = ax * cx + az * cz; rs = b + sqrt(max(0, b * b - cx * cx - cz * cz + rc * rc)); }
    } else if (S.t === 2) {
      const ux = dx / max(hw, .005), uz = dz / max(hd, .005), a = PI / S.k, rc = min(.98, S.r / max(hw, .005)); let f = (atan2(ux, uz) + S.ph + a) % (2 * a); if (f < 0) f += 2 * a; f = abs(f - a);
      if (tan(f) <= tan(a) * (1 - rc)) rs = re / cos(f); else { const q = (1 - rc) / cos(a), b = q * cos(a - f); rs = re * (b + sqrt(max(0, b * b - q * q + rc * rc))); }
    }
    let r = mix(re, rs, sq); if (fl) r *= 1 + fl * cos(S.fk * atan2(dx, dz)); return r;
  }
  const SEC = s => !s ? null : { t: { rect: 1, poly: 2 }[s.t] || 0, k: s.k || 4, r: s.r ?? .6, ph: s.flat === 0 ? PI / (s.k || 4) : (s.ph || 0), fk: s.fk || 24 };
  /* 轮廓：[高度, 半宽, 半深, 方不方 0..1, 圆角, 凹槽深浅]，后四样可以省。方不方、凹槽不写就跟着上一圈 */
  function rings(b, sec, { base = true, top = 'lip', heel = .5 } = {}) {
    let sq = sec && sec.t ? 1 : 0, fl = 0; const P = b.map(([y, hw, hd, s, f, l]) => { if (s != null) sq = s; if (l != null) fl = l; return { v: [y, hw, hd ?? hw, sq, fl], f }; });
    if (base) { const o = P[0]; o.f ??= heel; P.unshift({ v: [o.v[0], .01, .01, o.v[3], o.v[4]] }); }
    const e = P[P.length - 1], [y, hw, hd] = e.v; if (top === 'lip') { e.f ??= .1; P.push({ v: [y, hw * .74, hd * .74, 0, 0], f: .08 }, { v: [y - .7, hw * .72, hd * .72, 0, 0] }); } else if (top === 'flat') { e.f ??= .12; P.push({ v: [y, .01, .01, e.v[3], e.v[4]] }); }
    const out = [P[0].v], put = v => { const q = out[out.length - 1], d = hypot(v[0] - q[0], v[1] - q[1]); if (d < 1e-4 && abs(v[2] - q[2]) < 1e-4) return; const n = abs(v[3] - q[3]) > .001 || abs(v[4] - q[4]) > 1e-4 ? ceil(d / .35) : ceil(d / 2.4); for (let i = 1; i < n; i++) out.push(q.map((x, j) => mix(x, v[j], i / n))); out.push(v); };
    for (let i = 1; i < P.length - 1; i++) {
      const A = P[i - 1].v, B = P[i].v, C = P[i + 1].v, la = hypot(B[0] - A[0], B[1] - A[1]) || 1e-3, lc = hypot(C[0] - B[0], C[1] - B[1]) || 1e-3, d = min(P[i].f ?? 2, la * .5, lc * .5);
      if (d < .02) { put(B); continue; } const a = B.map((x, j) => x + (A[j] - x) * d / la), c = B.map((x, j) => x + (C[j] - x) * d / lc), n = clamp(ceil(d / .22) + 2, 4, 12);
      for (let k = 0; k <= n; k++) { const t = k / n, u = 1 - t; put(a.map((x, j) => u * u * x + 2 * u * t * B[j] + t * t * c[j])); }
    }
    put(P[P.length - 1].v); return out;
  }
  function angles(R, sec) {
    const o = []; for (let i = 0; i <= 96; i++) o.push(i / 96 * PI * 2); if (sec && sec.t) { const m = R.reduce((a, r) => r[1] * r[3] > a[1] * a[3] ? r : a), [, hw, hd] = m, cs = [];
      if (sec.t === 1) { const rc = min(sec.r, min(hw, hd) * .98), a = atan2(hw, hd - rc), b = atan2(hw - rc, hd); for (const s of [[1, 0], [-1, PI], [1, PI], [-1, 2 * PI]]) cs.push([s[1] + s[0] * a, s[1] + s[0] * b]); }
      else { const a = PI / sec.k, w = atan2(tan(a) * (1 - min(.98, sec.r / hw)), 1); for (let i = 0; i < sec.k; i++) cs.push([(2 * i) * a + w - sec.ph, (2 * i + 2) * a - w - sec.ph]); }
      const n = sec.k > 8 ? 4 : 9; for (const [a, b] of cs) for (let i = -1; i <= n + 1; i++) { let t = mix(a, b, i / n) % (2 * PI); if (t < 0) t += 2 * PI; o.push(t); } }
    if (sec && sec.fk && R.some(r => r[4])) for (let i = 0; i < 192; i++) o.push((i + .5) / 192 * PI * 2); o.sort((a, b) => a - b); return o.filter((t, i) => !i || t - o[i - 1] > 1e-4);
  }
  /* 一圈圈连成网格，法线直接从形状上量 */
  function loft(R, sec, fit, drip) {
    const A = angles(R, sec), y0 = min(...R.map(r => r[0])), y1 = max(...R.map(r => r[0])), p = [], n = [], t = [], m = A.length, at = (r, a) => { const s = sin(a), c = cos(a), q = secR(s, c, r[1], r[2], r[3], r[4], sec); const w = drip ? drip * (y1 - r[0]) / (y1 - y0) * (.5 + .32 * sin(a * 5 + 1.3) + .18 * sin(a * 11 + 4) + .22 * sin(a * 2 + .6)) : 0; return [q * s, r[0] - w, q * c]; };
    const Q = R.map(r => A.map(a => at(r, a))); R.forEach((r, j) => { const u = Q[max(0, j - 1)], v = Q[min(R.length - 1, j + 1)]; A.forEach((a, i) => {
      const o = Q[j][i], e = at(r, a + .006), f = at(r, a - .006), x = [e[0] - f[0], 0, e[2] - f[2]], y = [v[i][0] - u[i][0], v[i][1] - u[i][1], v[i][2] - u[i][2]]; let k = [y[1] * x[2] - y[2] * x[1], y[2] * x[0] - y[0] * x[2], y[0] * x[1] - y[1] * x[0]].map(z => -z), l = hypot(...k);
      if (l < 1e-9) { k = [0, j ? 1 : -1, 0]; l = 1; } p.push(...o); n.push(k[0] / l, k[1] / l, k[2] / l); t.push(fit ? a / (2 * PI) + .5 : a / (2 * PI), fit ? 1 - (r[0] - y0) / (y1 - y0) : r[0]); }); });
    const x = []; for (let j = 0; j < R.length - 1; j++) for (let i = 0; i < m - 1; i++) { const a = j * m + i, b = a + m; x.push(a, a + 1, b, a + 1, b + 1, b); } return K.mesh(p, n, t, x);
  }
  /* 高度 -> [半宽, 半深, 方, 槽]，酒标贴着它走，着色器也用它算光路 */
  function table(R) {
    const H = max(...R.map(r => r[0])), d = new Float32Array(N * 4); for (let i = 0; i < N; i++) { const y = i / (N - 1) * H; let b = null; for (let k = 1; k < R.length; k++) { const a = R[k - 1], c = R[k], lo = min(a[0], c[0]), hi = max(a[0], c[0]); if (y < lo - 1e-5 || y > hi + 1e-5) continue; const f = hi - lo < 1e-6 ? (a[1] > c[1] ? 0 : 1) : (y - a[0]) / (c[0] - a[0]), v = a.map((q, j) => mix(q, c[j], f)); if (!b || v[1] > b[1]) b = v; } b ||= R[R.length - 1]; d.set([b[1], b[2], b[3], b[4]], i * 4); }
    return { H, d, at: y => { const f = clamp(y / H, 0, 1) * (N - 1), i = min(N - 2, f | 0), k = f - i; return [0, 1, 2, 3].map(j => mix(d[i * 4 + j], d[i * 4 + 4 + j], k)); } };
  }
  const surf = (T, sec, a, y, off) => { const g = (a, y) => { const r = T.at(y), s = sin(a), c = cos(a), q = secR(s, c, r[0], r[1], r[2], r[3], sec); return [q * s, y, q * c]; }, o = g(a, y), e = g(a + .006, y), f = g(a - .006, y), u = g(a, y + .08), v = g(a, y - .08), x = [e[0] - f[0], 0, e[2] - f[2]], w = [u[0] - v[0], .16, u[2] - v[2]]; let k = [w[1] * x[2] - w[2] * x[1], w[2] * x[0] - w[0] * x[2], w[0] * x[1] - w[1] * x[0]].map(z => -z), l = hypot(...k) || 1; k = k.map(z => z / l); return [o.map((z, i) => z + k[i] * off), k]; };
  /* 一张贴纸：宽按弧长量，w:'wrap' 是绕一整圈；skew 是斜贴（每厘米宽往上抬多少） */
  function patch(L, T, sec) {
    const wrap = L.w === 'wrap', c0 = (L.th || 0) * PI / 180, h = L.y1 - L.y0, nx = wrap ? 96 : 56, ny = clamp(ceil(h / .45), 2, 30), p = [], n = [], t = [], x = [], off = L.off ?? .03, M = 220;
    for (let j = 0; j <= ny; j++) {
      const v = j / ny, y = L.y0 + v * h, r = T.at(y), arc = [0], rad = a => secR(sin(a), cos(a), r[0], r[1], r[2], r[3], sec), span = PI; let q = [0, rad(c0)]; const th = [c0]; let left = [[0, c0]], right = [[0, c0]];
      if (!wrap) for (const s of [-1, 1]) { let a0 = c0, r0 = rad(c0), l = 0; const o = s < 0 ? left : right; for (let i = 1; i <= M && l < L.w * .5 + .2; i++) { const a = c0 + s * span * i / M, r1 = rad(a), dx = r1 * sin(a) - r0 * sin(a0), dz = r1 * cos(a) - r0 * cos(a0); l += hypot(dx, dz); o.push([l, a]); a0 = a; r0 = r1; } }
      const find = s => { const o = s < 0 ? left : right, d = abs(s); for (let i = 1; i < o.length; i++) if (o[i][0] >= d) { const f = (d - o[i - 1][0]) / (o[i][0] - o[i - 1][0] || 1); return mix(o[i - 1][1], o[i][1], f); } return o[o.length - 1][1]; };
      for (let i = 0; i <= nx; i++) { const u = i / nx, s = wrap ? 0 : (u - .5) * L.w, a = wrap ? c0 + (u - .5) * 2 * PI : find(s), [P, k] = surf(T, sec, a, y + (L.skew || 0) * s, off); p.push(...P); n.push(...k); t.push(u, 1 - v); }
    }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; x.push(a, a + 1, b, a + 1, b + 1, b); } return K.mesh(p, n, t, x);
  }
  function box(w, h, d) { const p = [], n = [], t = [], x = []; for (const [a, u, v, W, H_, D] of [[[0, 0, 1], [1, 0, 0], [0, 1, 0], w, h, d], [[0, 0, -1], [-1, 0, 0], [0, 1, 0], w, h, d], [[1, 0, 0], [0, 0, -1], [0, 1, 0], d, h, w], [[-1, 0, 0], [0, 0, 1], [0, 1, 0], d, h, w], [[0, 1, 0], [1, 0, 0], [0, 0, -1], w, d, h], [[0, -1, 0], [1, 0, 0], [0, 0, 1], w, d, h]]) { const b = p.length / 3; for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { p.push(...[0, 1, 2].map(k => a[k] * D / 2 + u[k] * i * W / 2 + v[k] * j * H_ / 2)); n.push(...a); t.push((i + 1) / 2, (1 - j) / 2); } x.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } return K.mesh(p, n, t, x); }

  /* ---------- 材质 ---------- [金属, 光泽, 粗糙, 花纹：1 纸 2 软木 3 火漆 4 草编 5 木头 6 凸字 7 布] */
  const MAT = { metal: [1, .8, .25, 0], satin: [1, .5, .7, 0], foil: [1, .6, .5, 8], plastic: [0, .8, .2, 0], gloss: [0, 1, .1, 0], matte: [0, .08, .9, 0], paper: [0, .06, .9, 1], coated: [0, .35, .4, 0], cork: [0, .03, 1, 2], wax: [0, .9, .25, 3], straw: [0, .12, .9, 4], wood: [0, .25, .6, 5], emboss: [0, 1, .2, 6], cloth: [0, .03, 1, 7], print: [0, .35, .4, 0], ceramic: [0, .7, .25, 0], skin: [0, .3, .6, 1] };

  /* ---------- 登记 ----------
     BOT.add('gin', {
       zh: '添加利伦敦干金酒', short: '添加利', en: 'Tanqueray London Dry Gin', abv: 43.1,
       body: [[0, 3.6], [15, 3.6], [18, 1.5], [24, 1.4]],     瓶身轮廓，从瓶底到瓶口（不含瓶盖）
       sec: { t: 'rect', r: .8 } 或 { t: 'poly', k: 6, r: .3 }，不写就是圆的；fk 是凹槽条数
       glass: '#dfeee4', wall: .3, foot: .8, frost: 0,        glass = 一厘米厚的玻璃透出来的颜色
       liquid: '#d27a22', fill: 20,                            不写 liquid 就用原料表里的颜色；fill = 液面高度
       solid: 'matte', col: '#fff',                            不透明的瓶、罐、纸盒用这个，写了就不画玻璃
       labels: [{ art: 'gin-front', y0: 3, y1: 12, w: 7, th: 0, skew: 0, mat: 'paper', foil: '#c9a24a', back: '#efe9dc' }],
       parts: [ … 一直在的零件（颈套、丝带、火漆） ], cap: [ … 倒酒时拿掉的零件 ], inside: [ … 瓶子里的东西 ],
     });
     零件：{ body: 轮廓, sec, at: [x, y, z], rot: [x, y, z], mat, col, ribs: [条数, 深浅, y0, y1], art } 或 { ball: r } / { torus: [R, r] } / { tube: [[x, y, z]…], r } / { box: [w, h, d] } */
  const add = (id, d) => { DEF[id] = { id, ...d }; drop(id); }, has = id => !!DEF[id], alias = (id, from, d = {}) => add(id, { ...DEF[from], ...d });

  function live(id) {
    let L = LIVE.get(id); if (L) { LIVE.delete(id); LIVE.set(id, L); return L; } const d = DEF[id]; if (!d) return null; const sec = SEC(d.sec), R = rings(d.body, sec, { heel: d.heel ?? .5, top: d.solid ? d.top || 'flat' : 'lip' }), T = table(R);
    L = { id, d, sec, T, H: T.H, m: loft(R, sec), rmax: 0, prof: K.ftex32(N, 1, T.d), parts: [], labels: [], tex: null, hi: 0, wait: 0 }; for (let i = 0; i < N; i++) L.rmax = max(L.rmax, T.d[i * 4], T.d[i * 4 + 1]);
    const part = (q, cap) => { const s = SEC(q.sec); let m; if (q.body) m = loft(rings(q.body, s, { heel: q.heel ?? .12, base: q.base !== false, top: q.top || 'flat' }), s, !!q.art, q.drip); else if (q.ball) { m = K.sphere(28, 18); } else if (q.torus) { const [A, r] = q.torus, p = []; for (let i = 0; i <= 64; i++) { const a = i / 64 * 2 * PI; p.push([A * sin(a), 0, A * cos(a)]); } m = K.tube(p, r, 12, [0, 1, 0]); } else if (q.tube) m = K.tube(q.tube, q.r, 12, q.up); else if (q.box) m = box(...q.box); else if (q.make) m = q.make({ mesh: K.mesh, tube: K.tube, sphere: K.sphere, loft: (b, s2, o) => loft(rings(b, SEC(s2), o || {}), SEC(s2)), surf: (a, y, off = 0) => surf(T, sec, a, y, off), T });
      const s1 = q.ball ? (Array.isArray(q.ball) ? q.ball : [q.ball, q.ball, q.ball]) : 1; return { m, cap, q, M: E.trs(q.at || [0, 0, 0], (q.rot || [0, 0, 0]).map(v => v * PI / 180), s1), mat: MAT[q.mat || 'plastic'], col: hex(q.col || '#222222'), own: !!(q.ball) }; };
    for (const q of d.parts || []) L.parts.push(part(q, 0)); for (const q of d.cap || []) L.parts.push(part(q, 1)); L.inside = (d.inside || []).map(q => part(q, 0));
    L.labels = (d.labels || []).map(q => ({ q, m: patch(q, T, sec), mat: MAT[q.mat || 'paper'], foil: q.foil ? [...hex(q.foil), 1] : [0, 0, 0, 0] }));
    const g = hex(d.glass || '#f4f8f6').map(v => -Math.log(clamp(v, .002, .998))); L.sg = g; L.bk = L.labels.filter(l => l.q.back !== null && l.q.mat !== 'emboss' && l.q.mat !== 'print').slice(0, 4).map(l => { const r = T.at((l.q.y0 + l.q.y1) / 2), w = l.q.w === 'wrap' ? PI : l.q.w * .5 / (l.q.flat ? r[0] : (r[0] + r[1]) / 2); return { r: [l.q.y0, l.q.y1, (l.q.th || 0) * PI / 180, w], c: hex(l.q.back || '#e9e4d8') }; });
    /* 瓶里撒一把点，瓶子歪着时拿它算液面 */
    L.pts = []; for (let i = 0, a = .5, b = .5, c = .5; L.pts.length < 420 && i < 4000; i++) { a = (a + .7548776662) % 1; b = (b + .5698402910) % 1; c = (c + .3247179572) % 1; const y = mix(d.foot ?? .8, T.H, a), r = T.at(y); if (b * L.rmax * L.rmax > r[0] * r[1]) continue; const th = c * 2 * PI, k = sqrt(b * L.rmax * L.rmax / (r[0] * r[1])); L.pts.push([sin(th) * r[0] * k, y, cos(th) * r[1] * k]); }
    LIVE.set(id, L); while (LIVE.size > (BOT.max || 56)) free(LIVE.keys().next().value); return L;
  }
  const killMesh = m => { if (m && m.vao) K.freeMesh(m); };
  function free(id) { const L = LIVE.get(id); if (!L) return; LIVE.delete(id); if (!K.gl().isContextLost()) { killMesh(L.m); L.parts.concat(L.inside).forEach(p => killMesh(p.m)); L.labels.forEach(l => killMesh(l.m)); K.gl().deleteTexture(L.prof); if (L.one) K.gl().deleteTexture(L.one); else if (L.hi === 1 && L.tex) for (const k in L.tex) K.gl().deleteTexture(L.tex[k].t); } }
  function drop(id) { if (K) free(id); }

  /* ---------- 酒标贴图 ---------- 平时用小图（所有瓶子拼在几张大图里），拉近看或倒酒时换大图 */
  function texOf(L, hi) {
    if (art) { if (!L.tex) { L.tex = {}; L.hi = 1; for (const l of L.labels.concat(L.parts.filter(p => p.q.art), L.inside.filter(p => p.q.art))) { const k = l.q.art, a = art[k]; if (!a) { console.error('没有这张酒标：' + k + '（' + L.id + '）'); continue; } if (!L.tex[k]) L.tex[k] = { t: K.texture(art.$draw(k)), uv: [0, 0, 1, 1] }; } } return L.tex; }
    const MP = BOT.maps; if (!MP) return null; if (L.hi === 1) return L.tex;
    if (hi && L.hi !== 2 && MP.hi[L.id]) { L.hi = 2; grab('labels/' + L.id + '.webp').then(b => { if (LIVE.get(L.id) !== L || !b) return; const t = K.texture(b), m = MP.hi[L.id]; L.tex = {}; for (const k in m) L.tex[k] = { t, uv: m[k] }; L.one = t; L.hi = 1; b.close && b.close(); wake(L.id); }); }
    const o = {}; let ok = false; for (const l of L.labels.concat(L.parts, L.inside)) { const m = l.q.art && MP.lo[l.q.art]; if (!m) continue; const s = SHEET[m[0]]; if (!s) { load(m[0]); continue; } o[l.q.art] = { t: s, uv: m.slice(1) }; ok = true; } return ok ? o : null;
  }
  /* 酒标上的字变了（换年份、字体载到了）：把画好的扔掉，下次用到再画 */
  function refresh(id) { for (const [k, L] of LIVE) if (!id || k === id) { if (art && L.tex) for (const q in L.tex) K.gl().deleteTexture(L.tex[q].t); if (art) { L.tex = null; L.hi = 0; } } }
  const SHEET = []; let wake = () => { }, asked = [];
  const grab = u => fetch(u).then(r => { if (!r.ok) throw Error(u + ' ' + r.status); return r.blob(); }).then(b => createImageBitmap(b, { premultiplyAlpha: 'premultiply' })).catch(e => { console.warn('酒标没载到', e); return null; });
  function load(i) { if (asked[i]) return; asked[i] = 1; grab(`labels/sheet-${i}.webp`).then(b => { if (!b) { setTimeout(() => { asked[i] = 0; }, 4000); return; } SHEET[i] = K.texture(b, 3); b.close && b.close(); wake(null); }); }
  /* 快要用到这几瓶了：先把形状和清晰酒标备好，拿起来时不卡 */
  const warm = ids => { for (const id of ids) if (DEF[id] && K && !K.gl().isContextLost()) texOf(live(id), 1); };
  const preload = () => { if (BOT.maps && !art) for (let i = 0; i < BOT.maps.n; i++) load(i); };

  /* ---------- 画 ---------- */
  const inv3 = (M, s) => { const r = [0, 1, 2].map(c => [M[c * 4] / s, M[c * 4 + 1] / s, M[c * 4 + 2] / s]); return v => r.map(q => q[0] * v[0] + q[1] * v[1] + q[2] * v[2]); };
  const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
  function level(L, up, open, lv) {
    const d = L.d, f = lv ?? d.fill ?? L.H * .82; if (up[1] > .995) return [...up, f]; const k = L.pts.filter(p => p[1] < f).length / L.pts.length * (open ? .8 : 1), v = L.pts.map(p => p[0] * up[0] + p[1] * up[1] + p[2] * up[2]).sort((a, b) => a - b); return [...up, v[clamp(v.length * k | 0, 0, v.length - 1)]];
  }
  const liqOf = (d, g) => { const c = hex(d.liquid || (g ? g.color : '#fbfdfc')), look = d.look || (g ? g.look : 'clear'), m = { cloudy: .55, opaque: 1.6, foam: 2 }[look] || 0; return { s: d.liquid || look !== 'clear' ? c.map(v => min(3.2, -Math.log(clamp(v, .004, .995)) / 5) * (m ? .45 : 1)) : [.004, .003, .0035], a: m, c }; };
  /* o: { bot: id, at: 矩阵, open: 倒酒时去掉瓶盖, g: 原料, hi: 要大图 } */
  function draw(o, cam) {
    const L = live(o.bot); if (!L) return; const d = L.d, M = o.at, s = hypot(M[0], M[1], M[2]), I = inv3(M, s), eye = I([cam[0] - M[12], cam[1] - M[13], cam[2] - M[14]]).map(v => v / s), tx = texOf(L, o.hi), gl = K.gl();
    const list = (A, fade) => { for (const p of A) { if (p.cap && o.open) continue; const t = p.q.art && tx && tx[p.q.art]; if (p.q.art && !t) continue; K.set('part', { uM: mul(M, p.M), uUseTex: t ? 1 : 0, uUv: t ? t.uv : [0, 0, 1, 1], uCol: p.q.art ? [1, 1, 1] : p.col, uMt: p.mat, uRb: p.q.ribs || [0, 0, 0, 0], uFoil: p.q.foil ? [...hex(p.q.foil), 1] : [0, 0, 0, 0], uA: fade, uTh: 0 }); K.bind(5, t ? t.t : null); K.draw(p.m); } };
    if (d.solid) { K.use('part', { uM: M, uUseTex: 0, uUv: [0, 0, 1, 1], uCol: hex(d.col || '#ffffff'), uMt: MAT[d.solid], uRb: d.ribs || [0, 0, 0, 0], uFoil: [0, 0, 0, 0], uA: 1, uTh: 0 }); K.bind(5, null); K.draw(L.m); }
    else {
      const q = liqOf(d, o.g), S = L.sec || { t: 0, k: 0, r: 0, ph: 0, fk: 0 }, bk = [], bc = []; for (let i = 0; i < 4; i++) { bk.push(...(L.bk[i] ? L.bk[i].r : [0, -1, 0, 0])); bc.push(...(L.bk[i] ? L.bk[i].c : [1, 1, 1])); }
      if (L.inside.length) { K.use('part'); list(L.inside, 1); }
      K.bind(2, L.prof); K.use('bot', { uAx: K.axis(M[12]), uM: M, uEyeO: eye, uScl: s, uBt: [L.H, d.foot ?? .8, d.wall ?? .3, L.rmax], uSec: [S.t, S.k, S.r, S.ph], uFk: S.fk || 0, uLv: level(L, I([0, 1, 0]), o.open, o.lv), uSg: L.sg, uSl: [...q.s, q.a], uAb: q.c, uFr: d.frost || 0, uBk: bk, uBkC: bc, uIn: L.inside.length ? 1 : 0 });
      gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); K.draw(L.m); gl.disable(gl.CULL_FACE);
    }
    K.use('part'); list(L.parts, 1);
    for (const l of L.labels) { const t = tx && tx[l.q.art]; if (!t) continue; if (l.q.cap && o.open) continue; K.set('part', { uM: M, uUseTex: 1, uUv: t.uv, uCol: [1, 1, 1], uMt: l.mat, uRb: [0, 0, 0, 0], uFoil: l.foil, uA: 1, uTh: 1 }); K.bind(5, t.t); K.draw(l.m); }
  }
  /* 从瓶底到盖顶多高、最宽处一半是多少 */
  function size(id) { const d = DEF[id]; if (d._s) return d._s; let H = max(...d.body.map(p => p[0])), r = max(...d.body.map(p => max(p[1], (p[2] ?? p[1]) * .55))); for (const q of [...(d.cap || []), ...(d.parts || [])]) { const y = q.at ? q.at[1] : 0; if (q.body) H = max(H, y + max(...q.body.map(p => p[0]))); else if (q.ball) H = max(H, y + (Array.isArray(q.ball) ? q.ball[1] : q.ball)); else if (q.box) H = max(H, y + q.box[1] / 2); else if (q.top) H = max(H, q.top); } const b = d.body[0]; return d._s = { H: d.H || H, r: d.R || r, mouth: max(...d.body.map(p => p[0])), foot: max(b[1], (b[2] ?? b[1])) * .92 }; }
  /* 还剩 k 成（0–1）的时候，酒面在多高：照瓶子里头的粗细一层层算 */
  function fillAt(id, k) {
    const d = DEF[id]; if (d.solid) return null; const w = d.wall ?? .3, y0 = d.foot ?? .8, top = d.fill ?? max(...d.body.map(p => p[0])) * .82, N = 160, h = (top - y0) / N, V = [0]; if (k >= 1) return top;
    const at = y => { let a = d.body[0]; for (const p of d.body) { if (p[0] > y) { const t = (y - a[0]) / max(1e-6, p[0] - a[0]), z = a[2] ?? a[1]; return [a[1] + (p[1] - a[1]) * t, z + ((p[2] ?? p[1]) - z) * t]; } a = p; } return [a[1], a[2] ?? a[1]]; };
    for (let i = 0; i < N; i++) { const [a, b] = at(y0 + (i + .5) * h); V.push(V[i] + max(0, a - w) * max(0, b - w)); }
    const v = V[N] * max(0, k); let i = 1; while (i < N && V[i] < v) i++; return y0 + (i - 1 + (v - V[i - 1]) / max(1e-9, V[i] - V[i - 1])) * h;
  }
  const tintOf = (id, g) => { const d = DEF[id]; if (d.solid) return [0, 0, 0]; const q = liqOf(d, g), s = hex(d.glass || '#f4f8f6'), w = d.wall ?? .3; return s.map((v, i) => clamp(Math.pow(v, w * 2.4) * Math.exp(-q.s[i] * 4) * (q.a ? .8 : 1), .02, .9)); };
  return { add, alias, has, draw, size, refresh, fillAt, tintOf, live, DEF, MAT, hex, init(e, k) { E = e; K = k; }, set art(a) { art = a; }, get art() { return art; }, preload, warm, set wake(f) { wake = f; }, LIVE, lost() { LIVE.clear(); SHEET.length = asked.length = 0; } };
})();

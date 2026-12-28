/* 产区形状：没有现成的边界数据，就按“这个产区在哪儿、大概多大、顺着什么走”画出来。
   每个产区先是几颗珠子（经、纬、半径公里）或者一条粗细会变的带子（dai.mjs 里手写的，像夜丘、罗讷河北段、门多萨山脚），
   平辈挨着的互相让一让，边上加一点弯弯曲曲，再照岸线裁一刀，描出来的圈就是地图上那块颜色。
   上一级产区 = 底下各块合起来，往外松一点。用法：import { build } from './qu.mjs' */
import { DAI as D1 } from './dai.mjs'; import { DAI2 } from './dai2.mjs'; import { DAI3 } from './dai3.mjs'; const DAI = { ...D1, ...DAI3, ...DAI2 };
const { sin, cos, min, max, abs, hypot, floor, ceil, round, sqrt, PI } = Math, RD = PI / 180, KX = 111.32, KY = 110.57;
const AB = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
const v32 = n => { let s = ''; for (; ;) { const c = n & 31; n >>>= 5; if (n) s += AB[c | 32]; else return s + AB[c]; } }, zig = n => n >= 0 ? n * 2 : -n * 2 - 1;
export function enc(pts, q, lod) { let s = '', x = 0, y = 0; pts.forEach(([a, b], i) => { const X = round(a * q), Y = round(b * q); s += v32(zig(X - x) * 8 + ((lod ? lod[i] : 0) << 1)) + v32(zig(Y - y)); x = X; y = Y; }); return s; }
/* 杂散：两层平滑的起伏，同一个地方谁来问都一样，这样挨着的两块边线才对得上 */
const h2 = (i, j, s) => { let h = Math.imul(i, 374761393) ^ Math.imul(j, 668265263) ^ Math.imul(s, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967295 * 2 - 1; };
const two = n => { n = max(0, min(999, round(n))); return AB[n >> 6] + AB[n & 63]; };
const noise = (x, y, s) => { const i = floor(x), j = floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return (h2(i, j, s) * (1 - a) + h2(i + 1, j, s) * a) * (1 - b) + (h2(i, j + 1, s) * (1 - a) + h2(i + 1, j + 1, s) * a) * b; };
/* 一根两头粗细不一样的棍子，离它的边多远（里面是负的） */
function capsule(px, py, a, b) { const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy; let t = L ? ((px - a[0]) * dx + (py - a[1]) * dy) / L : 0; t = t < 0 ? 0 : t > 1 ? 1 : t; return hypot(px - a[0] - dx * t, py - a[1] - dy * t) - (a[2] + (b[2] - a[2]) * t); }
const smin = (a, b, k) => { if (k <= 0) return min(a, b); const h = max(0, k - abs(a - b)) / k; return min(a, b) - h * h * k * .25; };

/* 走一圈等高线（marching squares），接成闭合的圈 */
function contour(F, nx, ny) {
  const seg = new Map(), at = (i, j) => F[j * nx + i], key = (i, j, e) => (j * nx + i) * 2 + e, P = new Map();
  const cut = (i, j, e) => { const k = key(i, j, e); if (!P.has(k)) { const a = at(i, j), b = e ? at(i, j + 1) : at(i + 1, j), t = a / (a - b); P.set(k, e ? [i, j + t] : [i + t, j]); } return k; };
  const add = (a, b) => { seg.set(a, [...(seg.get(a) || []), b]); };
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const a = at(i, j) < 0, b = at(i + 1, j) < 0, c = at(i + 1, j + 1) < 0, d = at(i, j + 1) < 0, m = a | b << 1 | c << 2 | d << 3; if (!m || m === 15) continue;
    const S = () => cut(i, j, 0), N = () => cut(i, j + 1, 0), W = () => cut(i, j, 1), E = () => cut(i + 1, j, 1), T = { 1: [[W, S]], 2: [[S, E]], 3: [[W, E]], 4: [[E, N]], 6: [[S, N]], 7: [[W, N]], 8: [[N, W]], 9: [[N, S]], 11: [[N, E]], 12: [[E, W]], 13: [[E, S]], 14: [[S, W]] };
    let l = T[m]; if (m === 5 || m === 10) { const mid = (at(i, j) + at(i + 1, j) + at(i + 1, j + 1) + at(i, j + 1)) / 4 < 0; l = m === 5 ? mid ? [[E, S], [W, N]] : [[W, S], [E, N]] : mid ? [[S, W], [N, E]] : [[S, E], [N, W]]; }
    for (const [u, w] of l) add(u(), w());
  }
  const out = []; for (const [s] of seg) { while ((seg.get(s) || []).length) { const r = []; let k = s; for (let n = 0; n < 1e5; n++) { const l = seg.get(k); if (!l || !l.length) break; const nx2 = l.pop(); r.push(P.get(k)); k = nx2; if (k === s) break; } if (r.length > 3) out.push(r); } } return out;
}
const area = r => { let s = 0; for (let i = 0; i < r.length; i++) { const a = r[i ? i - 1 : r.length - 1], b = r[i]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; };
/* 每个点有多要紧（去掉它线会歪多少），闭合的圈 */
function weight(p) {
  const n = p.length, w = new Float64Array(n), st = []; let k = 0, f = -1; for (let i = 1; i < n; i++) { const d = hypot(p[i][0] - p[0][0], p[i][1] - p[0][1]); if (d > f) { f = d; k = i; } } w[0] = w[k] = 1e9; st.push([0, k, 1e9], [k, n, 1e9]);
  while (st.length) { const [a, b, cap] = st.pop(); if (b - a < 2) continue; const A = p[a], B = p[b % n], dx = B[0] - A[0], dy = B[1] - A[1], L = dx * dx + dy * dy; let m = -1, mi = 0; for (let i = a + 1; i < b; i++) { const q = p[i]; let t = L ? ((q[0] - A[0]) * dx + (q[1] - A[1]) * dy) / L : 0; t = t < 0 ? 0 : t > 1 ? 1 : t; const d = hypot(q[0] - A[0] - dx * t, q[1] - A[1] - dy * t); if (d > m) { m = d; mi = i; } } m = min(m, cap); w[mi] = m; st.push([a, mi, m], [mi, b, m]); }
  return w;
}

/* 勃艮第的特级园都是几公顷到几十公顷的小块，半径按公开的面积折的（公里） */
const GC = { 'fr-bourgogne-clos-de-vougeot': .4, 'fr-bourgogne-echezeaux': .35, 'fr-bourgogne-charmes-chambertin': .3, 'fr-bourgogne-clos-de-la-roche': .23, 'fr-bourgogne-chambertin': .2, 'fr-bourgogne-clos-de-beze': .22, 'fr-bourgogne-bonnes-mares': .22, 'fr-bourgogne-musigny': .18, 'fr-bourgogne-romanee-conti': .1, 'fr-bourgogne-la-romanee': .06, 'fr-bourgogne-la-tache': .14, 'fr-bourgogne-la-grande-rue': .08, 'fr-bourgogne-richebourg': .16, 'fr-bourgogne-romanee-saint-vivant': .17, 'fr-bourgogne-grands-echezeaux': .17 };
/* 没手写的那些：别画成一个个圆泡泡。按名字定一个方向、一点长短，三颗珠子拼一团 */
const seed = t => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0) / 4294967296; };
export function build(regions, land, lakes, log = () => { }) {
  const by = new Map(regions.map(r => [r.id, r])), kids = new Map(); for (const r of regions) { if (!kids.has(r.parent)) kids.set(r.parent, []); kids.get(r.parent).push(r); } const K = r => kids.get(r.id) || [];
  const puff = r => { const a = seed(r.id) * PI, e = .34 + .22 * seed(r.id + '#'), k = r.km, c = cos(r.lat * RD) * KX, P = t => [r.lon + cos(a) * t * k / c, r.lat + sin(a) * t * k / KY], b = seed(r.id + '%') - .5, Q = (t, s) => [r.lon + (cos(a) * t - sin(a) * s) * k / c, r.lat + (sin(a) * t + cos(a) * s) * k / KY]; return [[[...P(-e), k * .66], [...Q(0, b * .5), k * .8]], [[...Q(0, b * .5), k * .8], [...P(e), k * .62]]]; };
  /* 每个产区的珠子：手写的带子优先 */
  const beads = r => { const d = DAI[r.id]; if (d) return d.map(b => b.length === 1 ? [b[0], b[0]] : b).flatMap(b => { const o = []; for (let i = 1; i < b.length; i++) o.push([b[i - 1], b[i]]); return o; }); return r.km < 1.2 ? [[[r.lon, r.lat, r.km], [r.lon, r.lat, r.km]]] : puff(r); };
  const size = r => { const d = DAI[r.id]; if (!d) return r.km; let a = 1e9, b = 1e9, c = -1e9, e = -1e9; for (const l of d) for (const [x, y, k] of l) { const dx = k / KX / cos(y * RD), dy = k / KY; a = min(a, x - dx); c = max(c, x + dx); b = min(b, y - dy); e = max(e, y + dy); } return hypot((c - a) * KX * cos((b + e) / 2 * RD), (e - b) * KY) / 2; };
  for (const r of regions) { if (/特级园/.test(r.rank || '') && r.km <= 1) r.km = GC[r.id] || .3; r.sz = size(r); }
  const med = r => { const S = (kids.get(r.parent) || [r]).map(s => s.sz).sort((a, b) => a - b); return S[floor((S.length - 1) / 2)]; };
  /* 铺满整个大区的那种（“波尔多 AOC”）：直接用上一级的轮廓 */
  const wide = r => { const P = by.get(r.parent); return !K(r).length && r.level > 2 && !DAI[r.id] && P && P.level > 1 && r.km >= .62 * P.km; };

  /* 岸线：只留附近的（一整圈大陆先裁到窗口里，省得每个点都跟几千段比） */
  const clip = (p, B) => { for (const [k, v, s] of [[0, B[0], 1], [0, B[2], -1], [1, B[1], 1], [1, B[3], -1]]) { const o = []; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[j], b = p[i], ia = (a[k] - v) * s >= 0, ib = (b[k] - v) * s >= 0; if (ia !== ib) { const t = (v - a[k]) / (b[k] - a[k]); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } if (ib) o.push(b); } p = o; if (!p.length) break; } return p; };
  const shore = (lb, lon, lat, kx) => { const S = []; for (const ring of land) { if (ring.box[2] < lb[0] || ring.box[0] > lb[2] || ring.box[3] < lb[1] || ring.box[1] > lb[3]) continue; const m = .25 + max(lb[2] - lb[0], lb[3] - lb[1]) * .3, p = clip(ring.p, [lb[0] - m, lb[1] - m, lb[2] + m, lb[3] + m]); if (p.length > 2) S.push(p.map(([a, b]) => [(a - lon) * kx, (b - lat) * KY])); } return S; };
  const coast = (x, y, Q) => { let d = 1e9, odd = false; for (const p of Q) for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[j], b = p[i]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) odd = !odd; if (min(a[0], b[0]) - d > x || max(a[0], b[0]) + d < x || min(a[1], b[1]) - d > y || max(a[1], b[1]) + d < y) continue; const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy; let t = L ? ((x - a[0]) * dx + (y - a[1]) * dy) / L : 0; t = t < 0 ? 0 : t > 1 ? 1 : t; d = min(d, hypot(x - a[0] - dx * t, y - a[1] - dy * t)); } return odd ? -d : d; };

  /* 自己那一块（不算底下的）：给一个经纬度，说离它的边多少公里。边上的弯曲按平辈共一套坐标算，挨着的两块才对得上 */
  const blobs = new Map();
  const blob = r => {
    if (blobs.has(r.id)) return blobs.get(r.id); const kx = KX * cos(r.lat * RD), P = by.get(r.parent) || r, nk = KX * cos(P.lat * RD), loc = ([lo, la, k]) => [(lo - r.lon) * kx, (la - r.lat) * KY, k], B = beads(r).map(([a, b]) => [loc(a), loc(b)]), group = med(r), rs = min(...B.map(m => min(m[0][2], m[1][2]))), A = min(.24 * group, .4 * max(rs, r.sz * .3)), wl = 1.1 * group;
    const sdOf = (Q, x, y) => { let d = 1e9; for (const [a, b] of Q) d = min(d, capsule(x, y, a, b)); return d; };
    /* 套在一起：甲的骨头有一半以上深深地埋在乙里头 */ const deep = (U, Q) => { let n = 0, m = 0; for (const [a, b] of U) for (let t = 0; t <= 1; t += .25) { const k = a[2] + (b[2] - a[2]) * t; m += k; if (sdOf(Q, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t) < -.45 * k) n += k; } return n > m * .5; };
    /* 平辈里要互相让的：差不多大、又不是套在一起的 */ const near = []; for (const s of kids.get(r.parent) || []) { if (s === r || K(s).length && !DAI[s.id] || wide(s)) continue; if (hypot((s.lon - r.lon) * kx, (s.lat - r.lat) * KY) > (r.sz + s.sz) * 1.25 || max(r.sz, s.sz) > 1.45 * min(r.sz, s.sz)) continue; const Q = beads(s).map(([a, b]) => [loc(a), loc(b)]); if (!deep(B, Q) && !deep(Q, B)) near.push(Q); }
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const m of B) for (const [x, y, k] of m) { x0 = min(x0, x - k); x1 = max(x1, x + k); y0 = min(y0, y - k); y1 = max(y1, y + k); } const M = A * 1.5; x0 -= M; y0 -= M; x1 += M; y1 += M;
    const f = (lon, lat) => { const X = (lon - r.lon) * kx, Y = (lat - r.lat) * KY, far = hypot(max(0, x0 - X, X - x1), max(0, y0 - Y, Y - y1)); if (far > 14 + r.sz * .5) return far; const ax = lon * nk / wl, ay = lat * KY / wl, x = X + A * (noise(ax, ay, 1) + .45 * noise(ax * 2.7, ay * 2.7, 2)), y = Y + A * (noise(ax, ay, 3) + .45 * noise(ax * 2.7, ay * 2.7, 4)); let d = sdOf(B, x, y); for (const Q of near) d = max(d, (d - sdOf(Q, x, y)) / 2); return d; };
    /* 岸线是手画的，差个几公里；中心落在水里或者贴着边，就让一点 */ const S = shore([r.lon - r.km / kx - .4, r.lat - r.km / KY - .4, r.lon + r.km / kx + .4, r.lat + r.km / KY + .4], r.lon, r.lat, kx); let ease = 0; if (S.length) { let c = 1e9; for (const [a, b] of B) c = min(c, coast((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, S)); ease = max(0, c + min(r.km * .5, 12)); }
    const o = { r, f, ease, box: [r.lon + x0 / kx, r.lat + y0 / KY, r.lon + x1 / kx, r.lat + y1 / KY] }; blobs.set(r.id, o); return o;
  };
  /* 一个产区由哪几块拼成：自己手写的＋底下所有的 */
  const pcs = new Map(), pieces = r => { if (pcs.has(r.id)) return pcs.get(r.id); let l = DAI[r.id] || !K(r).length ? [blob(r)] : []; const go = k => { if (K(k).length) K(k).forEach(go); if ((!K(k).length || DAI[k.id]) && !wide(k) && (k.sz < r.sz * .62 || DAI[k.id])) l.push(blob(k)); }; K(r).forEach(go); if (!l.length) l = [blob(r)]; pcs.set(r.id, l); return l; };
  /* 合起来：往外松一点；海里头的不松 */
  const whole = new Map(), field = r => {
    if (whole.has(r.id)) return whole.get(r.id); const L = pieces(r), solo = L.length === 1 && L[0].r === r, box = [min(...L.map(o => o.box[0])), min(...L.map(o => o.box[1])), max(...L.map(o => o.box[2])), max(...L.map(o => o.box[3]))], la = (box[1] + box[3]) / 2, kx = KX * cos(la * RD), ext = max((box[2] - box[0]) * kx, (box[3] - box[1]) * KY), pad = solo ? 0 : max(.15, min(4.5, ext * .02)), k = solo ? 0 : min(.08 * ext, 10), wl = .16 * ext;
    const S = shore([box[0] - pad / kx - .3, box[1] - .3, box[2] + pad / kx + .3, box[3] + .3], 0, 0, kx), wet = S.length && (() => { let all = true; for (let i = 0; i <= 12; i++) for (let j = 0; j <= 12; j++) if (coast((box[0] + (box[2] - box[0]) * i / 12) * kx, (box[1] + (box[3] - box[1]) * j / 12) * KY, S) > -ext / 12 - pad) all = false; return !all; })();
    const f = (lon, lat) => { let c = null, u = 1e9; const sea = () => c === null ? c = coast(lon * kx, lat * KY, S) : c; for (const o of L) { const b = o.box, far = hypot(max(0, b[0] - lon, lon - b[2]) * kx, max(0, b[1] - lat, lat - b[3]) * KY); if (far > u + k + 1e-6) continue; let d = o.f(lon, lat); if (wet && d < 3) d = max(d, sea() - o.ease); u = k ? smin(u, d, k) : min(u, d); } if (!pad || u > pad * 2) return u - (pad ? pad * .4 : 0); const p = pad * (1 + .6 * noise(lon * kx / wl, lat * KY / wl, 7)); return wet ? max(u - p, min(u, sea())) : u - p; };
    const o = { r, f, box: [box[0] - pad * 1.7 / kx, box[1] - pad * 1.7 / KY, box[2] + pad * 1.7 / kx, box[3] + pad * 1.7 / KY], ext: ext + pad * 3.4, kx, solo }; whole.set(r.id, o); return o;
  };

  const out = {}, sil = {}, note = [], todo = regions.filter(r => r.level >= 2 && !r.dot && !wide(r)), lev = new Map(); for (const r of todo) { const k = r.level === 2 ? 'L2' : r.parent; if (!lev.has(k)) lev.set(k, []); lev.get(k).push(r); }
  for (const r of todo) {
    const o = field(r), { kx, ext } = o, leaf = o.solo, N = leaf ? 88 : 140, st = ext * 1.03 / N, nx = ceil((o.box[2] - o.box[0]) * kx / st) + 3, ny = ceil((o.box[3] - o.box[1]) * KY / st) + 3, F = new Float64Array(nx * ny), LO = i => o.box[0] + (i - 1) * st / kx, LA = j => o.box[1] + (j - 1) * st / KY; let mine = 0;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const d = F[j * nx + i] = o.f(LO(i), LA(j)); if (d < 0) mine++; }
    /* 跟平辈（大区这一级连邻国的一起算）别叠在一块儿：各让一半。套着的不让 */
    for (const s of lev.get(r.level === 2 ? 'L2' : r.parent)) { if (s === r) continue; if (leaf && r.level > 2 && field(s).solo) continue; const q = field(s); if (q.box[0] > o.box[2] || q.box[2] < o.box[0] || q.box[1] > o.box[3] || q.box[3] < o.box[1]) continue; const E = new Map(); let both = 0; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const t = j * nx + i, lo = LO(i), la = LA(j); if (F[t] > st * 3 || lo < q.box[0] || lo > q.box[2] || la < q.box[1] || la > q.box[3]) continue; const e = q.f(lo, la); E.set(t, e); if (e < 0 && F[t] < 0) both++; } if (!both) continue; const other = r.sz && s.sz ? mine * min(1, (q.ext / ext) ** 2) : mine; if (both > .42 * min(mine, other)) continue; for (const [t, e] of E) F[t] = max(F[t], (F[t] - e) / 2 + st * .2); }
    for (let i = 0; i < nx; i++) { F[i] = max(F[i], st * .2); F[(ny - 1) * nx + i] = max(F[(ny - 1) * nx + i], st * .2); } for (let j = 0; j < ny; j++) { F[j * nx] = max(F[j * nx], st * .2); F[j * nx + nx - 1] = max(F[j * nx + nx - 1], st * .2); }
    let R = contour(F, nx, ny).map(p => ({ p, a: area(p) })).filter(o => abs(o.a) > 6); const big = max(0, ...R.map(o => abs(o.a))); R = R.filter(o => abs(o.a) > big * (r.level === 2 ? .012 : .05)).sort((a, b) => abs(b.a) - abs(a.a)).slice(0, 14); if (!R.length) { note.push(`${r.id} 没画出来`); continue; }
    const tol = N * .0034, L = []; for (const o of R) { const w = weight(o.p), P = [], lod = []; o.p.forEach((q, i) => { if (w[i] >= tol) { P.push(q); const deg = w[i] * st / 111; lod.push(r.level > 2 ? 0 : deg > .11 ? 0 : deg > .02 ? 1 : 2); } }); if (P.length < 4) continue; const G = P.map(([i, j]) => [LO(i), LA(j)]); L.push(enc([...G, G[0]], 10000, [...lod, lod[0]])); o.P = P; }
    out[r.id] = L;
    /* 酒标上的小轮廓：最大的那一块（岛多的多留几块），四十个点以内 */
    const T = R.filter(o => o.P && abs(o.a) > big * .22).slice(0, 3), all = T.flatMap(o => o.P), bx = [min(...all.map(p => p[0])), min(...all.map(p => p[1])), max(...all.map(p => p[0])), max(...all.map(p => p[1]))], sc = 999 / max(bx[2] - bx[0], bx[3] - bx[1]); sil[r.id] = T.map(o => { let q = o.P; for (let t = tol; q.length > 30; t *= 1.25) { const w = weight(o.P); q = o.P.filter((_, i) => w[i] >= t); } return q.map(([a, b]) => two((a - bx[0]) * sc) + two((bx[3] - b) * sc)).join(''); });
  }
  for (const r of regions) if (r.level >= 2 && !r.dot && wide(r)) { out[r.id] = ['=' + r.parent]; sil[r.id] = sil[r.parent]; }
  if (note.length) log(note.join('\n')); return { shapes: out, sil };
}

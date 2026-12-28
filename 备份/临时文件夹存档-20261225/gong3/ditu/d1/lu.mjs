/* 岸线：全世界一份（1:5000 万）＋产酒的格子一份细的（1:1000 万）。返回 { base:{格:[串…]}, fine:{格:[串…]}, … } */
import { readFileSync } from 'fs'; import { weight, radius, area, boxOf, inRing, enc, RD, xyz } from './jihe.mjs'; import { cut, key } from './ge.mjs';
const T = new URL('./tmp/', import.meta.url).pathname, rd = f => JSON.parse(readFileSync(T + f, 'utf8'));
export const REG = JSON.parse(readFileSync(new URL('./zl/regions.json', import.meta.url), 'utf8')), WINES = JSON.parse(readFileSync(new URL('./zl/wines.json', import.meta.url), 'utf8')), cc = id => id.split('-')[0];
export const cellOf = (lo, la) => [Math.floor(Math.min(lo, 179.999) / 10), Math.floor(Math.max(la, -89.999) / 10)];
/* 离最近的产区多远（度） */
const RV = REG.filter(r => r.parent).map(r => xyz([r.lon, r.lat])), memo = new Map(); export const wineDist = (lo, la) => { const k = `${Math.floor(lo * 2)}_${Math.floor(la * 2)}`; if (memo.has(k)) return memo.get(k); const q = xyz([Math.floor(lo * 2) / 2 + .25, Math.floor(la * 2) / 2 + .25]); let d = 1e9; for (const r of RV) { const e = (r[0] - q[0]) ** 2 + (r[1] - q[1]) ** 2 + (r[2] - q[2]) ** 2; if (e < d) d = e; } d = Math.sqrt(d); memo.set(k, d); return d; };
/* 要细格子的：每个国家的产区落在哪几格（连同它自己的半径） */
export const FINE = {}; for (const r of REG) { if (!r.parent) continue; const c = FINE[cc(r.id)] ||= new Set(), dy = Math.min(r.km, 60) / 111, dx = dy / Math.cos(r.lat * RD); for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) { const [i, j] = cellOf(r.lon + a * dx, r.lat + b * dy); c.add(key(i, j)); } }
export const fineAll = new Set(Object.values(FINE).flatMap(s => [...s]));
/* 南极洲：原图在极点那条边上点了几百个点（1:5000 万那份还停在 -89.9989），换成两个角；180° 线和极点上的角一律留着，简化时不许丢 */
const pole = p => { const i = p.findIndex(a => a[1] < -89.9); if (i < 0) return p; const low = a => a[1] < -89.9 || Math.abs(a[0]) === 180 && a[1] < -84.6, n = p.length; let s = i; while (low(p[(s + n - 1) % n])) s = (s + n - 1) % n; let e = i; while (low(p[(e + 1) % n])) e = (e + 1) % n; const x = p[(s + n - 1) % n][0] > 0 ? 180 : -180, o = [[x, -90], [-x, -90]]; for (let k = (e + 1) % n; k !== s; k = (k + 1) % n) o.push(p[k]); return o; };
const wt = r => { if (!r.w) { r.w = weight(r.p, true); r.p.forEach((a, i) => { if (Math.abs(a[0]) > 179.9999 || a[1] < -89.99) r.w[i] = 9; }); } return r.w; };
const load = f => rd(f).flatMap(p => [[p.o, 0], ...p.h.map(h => [h, 1])]).map(([r, hole]) => { let p = pole(r.slice(0, -1)); if ((area(p) > 0) === !!hole) p = p.reverse(); return { p, hole, r: radius(p), box: boxOf(p) }; });
export const L50 = load('land50.json'), L10 = load('land10.json');
const pip = L => { /* 点在不在陆地上：把所有边按纬度每 0.1° 分一格，只跟同一格的边比 */ const B = new Map(), g = 10; for (const r of L) { const p = r.p, n = p.length; for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n]; if (a[1] === b[1]) continue; const lo = Math.floor(Math.min(a[1], b[1]) * g), hi = Math.floor(Math.max(a[1], b[1]) * g); for (let k = lo; k <= hi; k++) { let l = B.get(k); if (!l) B.set(k, l = []); l.push(a[0], a[1], b[0], b[1]); } } } return (x, y) => { const l = B.get(Math.floor(y * g)); if (!l) return false; let odd = false; for (let i = 0; i < l.length; i += 4) if ((l[i + 1] > y) !== (l[i + 3] > y) && x < (l[i + 2] - l[i]) * (y - l[i + 1]) / (l[i + 3] - l[i + 1]) + l[i]) odd = !odd; return odd; }; };
export const on50 = pip(L50), on10 = pip(L10);
export function build(o = {}) {
  const tol = o.tol || ((lo, la) => { const d = wineDist(lo, la), a = Math.abs(la); return la < -60 ? .15 : a > 66 ? .07 : d < 3 ? .004 : d < 8 ? .008 : d < 15 ? .015 : a > 58 ? .045 : .03; }), rmin = o.rmin || ((lo, la) => { const d = wineDist(lo, la), a = Math.abs(la); return la < -60 ? .6 : a > 66 ? .25 : d < 3 ? .015 : d < 8 ? .04 : d < 15 ? .07 : .12; });
  const z0 = o.l0 || .12, z1 = o.l1 || .02, lod = (w, k = 1) => w >= z0 * k ? 0 : w >= z1 ? 1 : 2, polar = la => la > 66 || la < -50 ? 2.2 : la > 57 ? 1.4 : 1;
  /* 细的：全留（去掉在一条直线上的），岛小到 300 来米的不要 */
  const need = r => { for (const k of fineAll) { const [x, y] = k.split('_').map(Number); if (r.box[0] < x + 10 && r.box[2] > x && r.box[1] < y + 10 && r.box[3] > y) return true; } return false; };
  const F = []; for (const r of L10) { if (r.r < .004 || !need(r)) continue; const w = wt(r); F.push({ q: r.p.map((a, i) => [a[0], a[1], lod(w[i]), w[i]]).filter(a => a[3] >= .0006 || !a[3]) }); }
  const X10 = new Map(), nb = (d, v) => { /* 这条格线两边，有没有细格子 */ const [i, j] = cellOf(v[0] - (d ? 0 : 1e-3), v[1] - (d ? 1e-3 : 0)), [a, b] = cellOf(v[0] + (d ? 0 : 1e-3), v[1] + (d ? 1e-3 : 0)); return fineAll.has(key(i, j)) || fineAll.has(key(a, b)); };
  const dense = (i, j) => { const f = fineAll.has(key(i, j)), g = (a, b) => f || fineAll.has(key(a, b)) ? 1 : 0; return [g(i, j - 1), g(i + 1, j), g(i, j + 1), g(i - 1, j)]; };
  const fineCells = cut(F, { land: on10, dense, snap(v, d, dir) { const k = d + '_' + v[d]; if (!X10.has(k)) X10.set(k, []); X10.get(k).push([v[1 - d], dir]); } });
  /* 粗的 */
  const B = []; for (const r of L50) { const c = [(r.box[0] + r.box[2]) / 2, (r.box[1] + r.box[3]) / 2]; if (r.r < rmin(...c)) continue; const w = wt(r); const q = r.p.map((a, i) => [a[0], a[1], lod(w[i], polar(a[1])), w[i]]).filter(a => a[3] >= tol(a[0], a[1])); if (q.length > 2) B.push({ q }); }
  /* 1:5000 万里头没有、可是产酒的小岛，从细的那份里补 */
  const extra = []; for (const r of L10) { if (r.hole || r.r > 1.2) continue; const c = [(r.box[0] + r.box[2]) / 2, (r.box[1] + r.box[3]) / 2]; if (!REG.some(g => g.parent && Math.abs(g.lat - c[1]) < r.r * 1.1 + .02 && Math.abs(g.lon - c[0]) * Math.cos(c[1] * RD) < r.r * 1.1 + .02 && (inRing(g.lon, g.lat, r.p) || Math.min(...r.p.map(a => Math.hypot((a[0] - g.lon) * Math.cos(c[1] * RD), a[1] - g.lat))) < .02))) continue; if (on50(...c)) continue; const w = wt(r); extra.push(r); B.push({ q: r.p.map((a, i) => [a[0], a[1], lod(w[i]), w[i]]).filter(a => a[3] >= .003) }); }
  /* 粗细两份在格线上差的那一点对齐：同一方向、挨得最近、次序不乱 */
  const X50 = new Map(); cut(B, { land: () => false, snap(v, d, dir) { if (!nb(d, v)) return; const k = d + '_' + v[d]; if (!X50.has(k)) X50.set(k, []); X50.get(k).push([v[1 - d], dir]); } });
  const MV = new Map(); let nm = 0, nx = 0; for (const [k, a] of X50) { const b = (X10.get(k) || []).sort((x, y) => x[0] - y[0]); a.sort((x, y) => x[0] - y[0]); let last = -1; const m = a.map(([y, dir]) => { let bi = -1, bd = .12; for (let i = last + 1; i < b.length; i++) if (b[i][1] === dir && Math.abs(b[i][0] - y) < bd) { bd = Math.abs(b[i][0] - y); bi = i; } if (bi >= 0) last = bi; return bi; }); const z = a.map(([y], i) => m[i] >= 0 ? b[m[i]][0] : y); /* 挪完次序乱了的，退回去 */ for (let t = 0; t < 3; t++) for (let i = 1; i < z.length; i++) if (z[i] <= z[i - 1] + 1e-6) { z[i] = a[i][0]; z[i - 1] = a[i - 1][0]; m[i] = m[i - 1] = -1; } a.forEach(([y, dir], i) => { MV.set(`${k}_${y}_${dir}`, z[i]); m[i] >= 0 ? nm++ : nx++; }); }
  const baseCells = cut(B, { land: on50, dense, snap(v, d, dir) { const z = MV.get(`${d}_${v[d]}_${v[1 - d]}_${dir}`); if (z !== undefined) v[1 - d] = z; } });
  const base = {}, fine = {}; for (const [k, L] of baseCells) base[k] = L.map(p => enc(p, 1000)); for (const k of fineAll) if (fineCells.has(k)) { fine[k] = fineCells.get(k).map(p => enc(p, 10000)); base[k] ||= []; }
  return { base, fine, baseCells, fineCells, extra, B, F, note: `对齐 ${nm} 处，对不上 ${nx} 处` };
}

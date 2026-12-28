const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../../..'), _CAO = _lu('../../../..');
/* 几何小工具：读拆好的边界、投影来回换算 */
import { readFileSync } from 'fs';
export const HERE = new URL('.', import.meta.url).pathname, S = _CAO;
const { sin, cos, asin, atan2, sqrt, hypot, log, PI } = Math, RD = PI / 180;
const A = 6378137, F = 1 / 298.257222101, E2 = 2 * F - F * F, E = sqrt(E2), FE = 4321000, FN = 3210000, LA0 = 52 * RD, LO0 = 10 * RD;
const q = s => (1 - E2) * (s / (1 - E2 * s * s) - (1 / (2 * E)) * log((1 - E * s) / (1 + E * s))), QP = q(1), B0 = asin(q(sin(LA0)) / QP), RQ = A * sqrt(QP / 2), D = A * (cos(LA0) / sqrt(1 - E2 * sin(LA0) ** 2)) / (RQ * cos(B0)), SB0 = sin(B0), CB0 = cos(B0);
const C2 = E2 / 3 + 31 * E2 ** 2 / 180 + 517 * E2 ** 3 / 5040, C4 = 23 * E2 ** 2 / 360 + 251 * E2 ** 3 / 3780, C6 = 761 * E2 ** 3 / 45360;
export function inv(x, y) { const X = x - FE, Y = y - FN, rho = hypot(X / D, D * Y); if (rho < 1e-9) return [10, 52]; const c = 2 * asin(rho / (2 * RQ)), sc = sin(c), cc = cos(c), b = asin(cc * SB0 + D * Y * sc * CB0 / rho), la = b + C2 * sin(2 * b) + C4 * sin(4 * b) + C6 * sin(6 * b); return [(LO0 + atan2(X * sc, D * rho * CB0 * cc - D * D * Y * SB0 * sc)) / RD, la / RD]; }
export function fwd(lo, la) { const b = asin(q(sin(la * RD)) / QP), l = lo * RD - LO0, sb = sin(b), cb = cos(b), B = RQ * sqrt(2 / (1 + SB0 * sb + CB0 * cb * cos(l))); return [FE + B * D * cb * sin(l), FN + (B / D) * (CB0 * sb - SB0 * cb * cos(l))]; }
/* 读 CSV（带引号的） */
export function csv(t) { const R = []; let r = [], f = '', q = false; for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; } else if (c === '"') q = true; else if (c === ',') { r.push(f); f = ''; } else if (c === '\n') { r.push(f.replace(/\r$/, '')); R.push(r); r = []; f = ''; } else f += c; } if (f || r.length) { r.push(f); R.push(r); } return R; }
let _p; export function pdo() { if (_p) return _p; const b = readFileSync(HERE + 'pdo.bin'), v = new Int32Array(b.buffer, b.byteOffset, b.length / 4), ix = JSON.parse(readFileSync(HERE + 'pdo.idx.json')), T = csv(readFileSync(S + '/xia/pdoid/PDO_EU_id.csv', 'utf8').replace(/^\ufeff/, '')), h = T.shift(), info = new Map(T.map(r => [r[h.indexOf('PDOid')], { cc: r[0], id: r[1], name: r[2], reg: r[3], mun: r[h.indexOf('Municip_nam')].split('/') }])); return _p = { v, ix, info }; }
/* 一块 PDO 的面：[[圈, 洞…]…]，每圈是 Int32Array（分米，x y x y…），头尾重复的那点去掉 */
export function polys(id) { const { v, ix } = pdo(), L = ix[id]; if (!L) throw Error('没有 ' + id); return L.map(P => P.map(([o, n]) => { let m = n; if (v[o * 2] === v[(o + n - 1) * 2] && v[o * 2 + 1] === v[(o + n - 1) * 2 + 1]) m--; return v.subarray(o * 2, (o + m) * 2); })); }
export const area = r => { let s = 0; const n = r.length; if (!n) return 0; const x0 = r[0], y0 = r[1]; for (let i = 0, j = n - 2; i < n; j = i, i += 2) s += (r[j] - x0) * (r[i + 1] - y0) - (r[i] - x0) * (r[j + 1] - y0); return s / 2; };

/* 几何小工具：简化的分量（在球面上算）、切格子、压线。builder 用 */
export const RD = Math.PI / 180, AB = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
export const v32 = n => { let s = ''; for (; ;) { const c = n & 31; n = Math.floor(n / 32); if (n) s += AB[c | 32]; else return s + AB[c]; } }, zig = n => n >= 0 ? n * 2 : -n * 2 - 1;
export const xyz = ([lo, la]) => { const c = Math.cos(la * RD); return [c * Math.cos(lo * RD) / RD, c * Math.sin(lo * RD) / RD, Math.sin(la * RD) / RD]; }; /* 单位：度 */
/* 每个点有多要紧：去掉它，线最多歪多少度。在球面（弦）上算，高纬度、180 度线都不吃亏。closed：p 首尾不重复 */
export function weight(p, closed) {
  const n = p.length, Q = p.map(xyz), w = new Float64Array(n), st = [], N = closed ? n : n - 1; if (n < 3) return w.fill(1e9);
  if (closed) { let k = 0, f = -1; for (let i = 1; i < n; i++) { const d = Math.hypot(Q[i][0] - Q[0][0], Q[i][1] - Q[0][1], Q[i][2] - Q[0][2]); if (d > f) { f = d; k = i; } } w[0] = w[k] = 1e9; st.push([0, k, 1e9], [k, n, 1e9]); } else { w[0] = w[n - 1] = 1e9; st.push([0, n - 1, 1e9]); }
  while (st.length) { const [a, b, cap] = st.pop(); if (b - a < 2) continue; const A = Q[a], B = Q[b % n], dx = B[0] - A[0], dy = B[1] - A[1], dz = B[2] - A[2], L = dx * dx + dy * dy + dz * dz; let m = -1, mi = a + 1; for (let i = a + 1; i < b; i++) { const q = Q[i], ex = q[0] - A[0], ey = q[1] - A[1], ez = q[2] - A[2]; let t = L ? (ex * dx + ey * dy + ez * dz) / L : 0; t = t < 0 ? 0 : t > 1 ? 1 : t; const X = ex - t * dx, Y = ey - t * dy, Z = ez - t * dz, d = X * X + Y * Y + Z * Z; if (d > m) { m = d; mi = i; } } const d = Math.min(Math.sqrt(m), cap); w[mi] = d; st.push([a, mi, d], [mi, b, d]); }
  return w;
}
export const area = r => { let s = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) s += r[j][0] * r[i][1] - r[i][0] * r[j][1]; return s / 2; };
export const boxOf = r => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, y] of r) { if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > d) d = y; } return [a, b, c, d]; };
/* 一圈有多大：外接的半径，度 */
export const radius = r => { const Q = r.map(xyz), c = [0, 1, 2].map(i => Q.reduce((s, q) => s + q[i], 0) / Q.length); return Math.max(...Q.map(q => Math.hypot(q[0] - c[0], q[1] - c[1], q[2] - c[2]))); };
export const inRing = (x, y, r) => { let odd = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const a = r[j], b = r[i]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) odd = !odd; } return odd; };
/* 压线。p：[经,纬,级别,不描边?]。跟上一个落在同一格的点丢掉（级别取要紧的那个） */
export function enc(p, q) { let s = '', x = 0, y = 0, n = 0; const P = []; for (let i = 0; i < p.length; i++) { const X = Math.round(p[i][0] * q), Y = Math.round(p[i][1] * q), l = P[P.length - 1]; if (l && l[0] === X && l[1] === Y && P.length > 1 && i < p.length - 1) { l[2] = Math.min(l[2], p[i][2]); continue; } P.push([X, Y, p[i][2] || 0, p[i][3] ? 1 : 0]); } for (const [X, Y, l, f] of P) { s += v32(zig(X - x) * 8 + (l << 1 | f)) + v32(zig(Y - y)); x = X; y = Y; n++; } enc.n = (enc.n || 0) + n; return s; }

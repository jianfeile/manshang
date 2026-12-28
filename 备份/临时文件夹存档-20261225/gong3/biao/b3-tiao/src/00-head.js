/* 酒标 · b3 组：意大利和美国的十来款。都是照着记忆和网页上的文字描述重新画的，图案简化过，不是描人家的原画。
   前半截是画图用的小工具，后半截一款一段 */
(() => {
  const { sin, cos, PI, min, max, abs, hypot, atan2, sqrt, floor, round, pow } = Math, T2 = PI * 2, Q = (a, b, t) => a + (b - a) * t, K = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, S = (a, b, x) => { x = K((x - a) / (b - a)); return x * x * (3 - 2 * x); }, P = d => new Path2D(d), RD = s => TAG.U.rnd(s);
  /* 过这些点的一条顺滑曲线，给出 Path2D 用的字串 */
  const cr = (p, z, k = .5) => { const n = p.length, g = i => z ? p[(i + n) % n] : p[max(0, min(n - 1, i))]; let d = `M${p[0][0].toFixed(2)} ${p[0][1].toFixed(2)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), e = g(i + 1), f = g(i + 2); d += `C${(b[0] + (e[0] - a[0]) * k / 3).toFixed(2)} ${(b[1] + (e[1] - a[1]) * k / 3).toFixed(2)} ${(e[0] - (f[0] - b[0]) * k / 3).toFixed(2)} ${(e[1] - (f[1] - b[1]) * k / 3).toFixed(2)} ${e[0].toFixed(2)} ${e[1].toFixed(2)}`; } return d + (z ? 'Z' : ''); };
  /* 同一条曲线，取成一串点 */
  const crp = (p, n = 8, z) => { const m = p.length, g = i => z ? p[(i + m) % m] : p[max(0, min(m - 1, i))], o = []; for (let i = 0; i < (z ? m : m - 1); i++) { const a = g(i - 1), b = g(i), e = g(i + 1), f = g(i + 2); for (let j = 0; j < n; j++) { const t = j / n, u = t * t, v = u * t, w = q => .5 * (2 * b[q] + (e[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * e[q] - f[q]) * u + (3 * b[q] - a[q] - 3 * e[q] + f[q]) * v); o.push([w(0), w(1)]); } } if (!z) o.push(p[m - 1]); return o; };
  const bz = (a, b, e, f, n = 20) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t, q = k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * e[k] + t * t * t * f[k]; o.push([q(0), q(1)]); } return o; };
  const line = (c, p, w, col, z) => { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); if (z) c.closePath(); c.lineWidth = w; c.strokeStyle = col; c.stroke(); };
  /* 粗细会变的一笔：f(走到几成) 给半宽。只往当前路径里加，外头自己 fill */
  const swell = (c, p, f) => { const n = p.length, L = [], R = []; for (let i = 0; i < n; i++) { const a = p[max(0, i - 1)], b = p[min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = hypot(dx, dy) || 1, k = f(i / (n - 1)); L.push([p[i][0] - dy / l * k, p[i][1] + dx / l * k]); R.push([p[i][0] + dy / l * k, p[i][1] - dx / l * k]); } L.concat(R.reverse()).forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); };
  const brush = (c, p, f, col) => { c.beginPath(); swell(c, p, f); c.fillStyle = col; c.fill(); };
  const clip = (c, p, fn) => { c.save(); c.clip(p); fn(); c.restore(); };
  const fs = (c, p, fill, w, col) => { if (fill) { c.fillStyle = fill; c.fill(p); } if (w) { c.lineWidth = w; c.strokeStyle = col; c.stroke(p); } };
  /* 刻版画那种排线：一排平行线，每一段的粗细由 sh(x, y)（0 没有，1 连成一片）定 */
  function engr(c, box, gap, ang, sh, col, step = 3, wob = 0) {
    const [x0, y0, x1, y1] = box, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = hypot(x1 - x0, y1 - y0) / 2, ca = cos(ang), sa = sin(ang); c.fillStyle = col; c.beginPath();
    for (let v = -R; v <= R; v += gap) { let g = []; const end = () => { if (g.length > 1) { g.forEach((q, i) => i ? c.lineTo(q[0] + sa * q[2], q[1] - ca * q[2]) : c.moveTo(q[0] + sa * q[2], q[1] - ca * q[2])); for (let i = g.length - 1; i >= 0; i--) c.lineTo(g[i][0] - sa * g[i][2], g[i][1] + ca * g[i][2]); c.closePath(); } g = []; };
      for (let u = -R; u <= R; u += step) { const m = v + (wob ? sin(u * .05 + v * .3) * wob + sin(u * .13 + v) * wob * .4 : 0), x = cx + u * ca - m * sa, y = cy + u * sa + m * ca, k = x < x0 - step || x > x1 + step || y < y0 - step || y > y1 + step ? 0 : sh(x, y); if (k > .04) g.push([x, y, min(k, 1.15) * gap / 2]); else end(); } end(); }
    c.fill();
  }
  /* 顺着形走的排线：map(u, v) 把 0..1 的格子弯到要的样子，第 v 条线，粗细 sh(u, v) */
  function flow(c, nv, nu, map, sh, col) {
    c.fillStyle = col; c.beginPath(); for (let i = 0; i < nv; i++) { const v = (i + .5) / nv; let g = []; const end = () => { if (g.length > 1) { g.forEach((q, j) => j ? c.lineTo(q[0] + q[2], q[1] + q[3]) : c.moveTo(q[0] + q[2], q[1] + q[3])); for (let j = g.length - 1; j >= 0; j--) c.lineTo(g[j][0] - g[j][2], g[j][1] - g[j][3]); c.closePath(); } g = []; };
      for (let j = 0; j <= nu; j++) { const u = j / nu, k = sh(u, v); if (k <= .03) { end(); continue; } const a = map(u, v), b = map(u, v + 1 / nv); g.push([a[0], a[1], (b[0] - a[0]) * k * .5, (b[1] - a[1]) * k * .5]); } end(); }
    c.fill();
  }
  /* 点子：在框里撒 n 个，d(x, y) 定留不留、多大 */
  const stip = (c, box, n, seed, d, col, r = .6) => { const q = RD(seed), [x0, y0, x1, y1] = box; c.fillStyle = col; c.beginPath(); for (let i = 0; i < n; i++) { const x = x0 + q() * (x1 - x0), y = y0 + q() * (y1 - y0), k = d(x, y); if (q() < k) { const z = r * (.6 + .7 * q()); c.moveTo(x + z, y); c.arc(x, y, z, 0, T2); } } c.fill(); };
  const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q, i) => g.addColorStop(Array.isArray(q) ? q[0] : i / (s.length - 1), Array.isArray(q) ? q[1] : q)); return g; };
  const rg = (c, x, y, r0, r1, ...s) => { const g = c.createRadialGradient(x, y, r0, x, y, r1); s.forEach((q, i) => g.addColorStop(Array.isArray(q) ? q[0] : i / (s.length - 1), Array.isArray(q) ? q[1] : q)); return g; };
  const mix = (a, b, t) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return `rgb(${p.map((v, i) => round(v + (q[i] - v) * t)).join(',')})`; };
  /* 顺着圆弧写字。r 半径，m 正中在什么角度，down 字头朝圆心 */
  function arcT(c, s, x, y, r, m, font, { tr = 0, col, down } = {}) { c.save(); c.font = font; c.fillStyle = col; c.textAlign = 'center'; const ws = [...s].map(k => c.measureText(k).width + tr), W = ws.reduce((a, b) => a + b, 0) - tr; let a = -W / 2; [...s].forEach((k, i) => { const q = a + (ws[i] - tr) / 2, t = down ? m - q / r : m + q / r; c.save(); c.translate(x + cos(t) * r, y + sin(t) * r); c.rotate(t + (down ? -PI / 2 : PI / 2)); c.fillText(k, 0, 0); c.restore(); a += ws[i]; }); c.restore(); }
  /* 用别的字体写一行（带字距），居中 */
  function tx(c, s, x, y, font, z, { w = 400, i, tr = 0, col, a = 'c', fit, sx = 1 } = {}) { if (!s) return 0; const f = q => { c.font = `${i ? 'italic ' : ''}${w} ${q}px "${font}",Georgia,serif`; }; f(z); let ch = [...s], W = c.measureText(s).width + tr * z * (ch.length - 1); if (fit && W * sx > fit) { z *= fit / (W * sx); f(z); W = c.measureText(s).width + tr * z * (ch.length - 1); } c.save(); c.translate(x, y); c.scale(sx, 1); c.textAlign = 'left'; if (col) c.fillStyle = col; let q = a === 'l' ? 0 : a === 'r' ? -W : -W / 2; if (!tr) c.fillText(s, q, 0); else for (let k = 0; k < ch.length; k++) { c.fillText(ch[k], q, 0); q += c.measureText(ch[k] + (ch[k + 1] || '')).width - (ch[k + 1] ? c.measureText(ch[k + 1]).width : 0) + tr * z; } c.restore(); return W * sx; }
  /* 四角往里凹一口的框 */
  const notch = (x, y, w, h, r) => P(`M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 0 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 0 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 0 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 0 ${x + r} ${y}Z`);
  const GOLDS = ['#8f6a22', '#c79a3e', '#f3dc98', '#c79a3e', '#8f6a22'];


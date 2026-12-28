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

  /* ---------- 西施佳雅：象牙白的纸，正中一面蓝圆盘，一颗八个尖的金星 ---------- */
  TAG.zhen('w-sassicaia', {
    w: 9.4, y: [4.6, 13.8], glass: '#1f2c18', cap: { col: '#1a2140', mat: 'satin' }, foil: '#c9a24a', back: '#e9e4d6',
    draw(c, w, h, L, U) {
      const ink = '#1b2040', au = '#b48a34', x = w / 2, y = h * .5, R = 77; U.paper(c, w, h, '#f7f2e5', .5);
      /* 金框：外粗里细，四角凹进去 */
      fs(c, notch(11, 11, w - 22, h - 22, 11), 0, 2.1, lg(c, 0, 0, w, h, ...GOLDS)); fs(c, notch(16, 16, w - 32, h - 32, 9), 0, .7, au);
      U.t(c, 'SASSICAIA', x + 3, 65, 'cin', 41, { w: 500, tr: .15, col: ink, fit: w - 74 });
      U.t(c, L.vin, x, 90, 'gar', 21, { w: 600, tr: .1, col: ink });
      /* 圆盘 */
      c.save(); c.translate(x, y); c.beginPath(); c.arc(0, 0, R, 0, T2); c.fillStyle = lg(c, -R, -R, R, R, '#f5e2a4', '#b98d35', '#8a6420', '#d7b257', '#f2dc99'); c.fill(); c.beginPath(); c.arc(0, 0, R - 2.6, 0, T2); c.fillStyle = '#f7f2e5'; c.fill(); c.beginPath(); c.arc(0, 0, R - 4.6, 0, T2); c.fillStyle = lg(c, -R, -R, R, R, '#dcb95f', '#8a6420', '#e6cb80'); c.fill();
      const r0 = R - 6.6; c.beginPath(); c.arc(0, 0, r0, 0, T2); c.fillStyle = rg(c, -r0 * .25, -r0 * .3, 4, r0 * 1.15, '#2f58b4', '#1f439b', '#152f78'); c.fill();
      /* 盘底：一圈圈细放射线 */
      c.save(); c.beginPath(); c.arc(0, 0, r0, 0, T2); c.clip(); c.strokeStyle = '#8fb0ee'; for (let i = 0; i < 144; i++) { const a = i / 144 * T2; c.globalAlpha = i % 2 ? .16 : .30; c.lineWidth = .45; c.beginPath(); c.moveTo(cos(a) * 20, sin(a) * 20); c.lineTo(cos(a) * r0, sin(a) * r0); c.stroke(); } c.globalAlpha = .55; c.strokeStyle = '#0f2562'; c.lineWidth = 1; c.beginPath(); c.arc(0, 0, r0 - .5, 0, T2); c.stroke(); c.restore();
      /* 星：每个尖一条脊，两面一明一暗 */
      const tip = r0 - 1.5, val = r0 * .335, face = (a, s) => { const b = a + s * PI / 8, k = (s < 0 ? .8 : .14) + (s < 0 ? .16 : .1) * cos(a + s * PI / 2 + PI * .72), g = c.createLinearGradient(0, 0, cos(a) * tip, sin(a) * tip); const A = mix('#8a621c', '#fbe9b0', pow(k, .9)), B = mix('#b48434', '#fff3c9', pow(k, .8)); g.addColorStop(0, B); g.addColorStop(.45, A); g.addColorStop(1, B); c.beginPath(); c.moveTo(0, 0); c.lineTo(cos(b) * val, sin(b) * val); c.lineTo(cos(a) * tip, sin(a) * tip); c.closePath(); c.fillStyle = g; c.fill(); };
      c.save(); c.globalAlpha = .35; c.beginPath(); for (let i = 0; i < 16; i++) { const a = i * PI / 8 - PI / 2, r = i % 2 ? val : tip; c[i ? 'lineTo' : 'moveTo'](cos(a) * r + 1.3, sin(a) * r + 1.8); } c.closePath(); c.fillStyle = '#081640'; c.fill(); c.restore();
      for (let i = 0; i < 8; i++) { const a = i * PI / 4 - PI / 2; face(a, -1); face(a, 1); } c.strokeStyle = '#6f4d14'; c.lineWidth = .5; c.beginPath(); for (let i = 0; i < 16; i++) { const a = i * PI / 8 - PI / 2, r = i % 2 ? val : tip; c[i ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r); } c.closePath(); c.stroke(); c.globalAlpha = .5; c.lineWidth = .4; for (let i = 0; i < 16; i++) { const a = i * PI / 8 - PI / 2, r = i % 2 ? val : tip; c.beginPath(); c.moveTo(0, 0); c.lineTo(cos(a) * r, sin(a) * r); c.stroke(); } c.restore();
      U.t(c, 'BOLGHERI SASSICAIA', x, 288, 'cin', 15.5, { w: 600, tr: .15, col: ink }); U.t(c, 'DENOMINAZIONE DI ORIGINE CONTROLLATA', x, 302, 'gar', 9, { w: 600, tr: .17, col: ink });
      U.rule(c, x - 21, x + 21, 310, .7, au); U.t(c, 'TENUTA SAN GUIDO', x, 325.4, 'cin', 12.5, { w: 600, tr: .16, col: ink }); U.t(c, 'IMBOTTIGLIATO ALL’ORIGINE · BOLGHERI · ITALIA', x, 338.6, 'gar', 7.4, { w: 600, tr: .13, col: ink });
      U.t(c, '750 ml ℮', 32, 338.6, 'gar', 8, { w: 600, a: 'l', col: ink }); U.t(c, '14% vol', w - 32, 338.6, 'gar', 8, { w: 600, a: 'r', col: ink });
    },
    bawo: 7,
    shuo: '象牙白的底、上头一行 SASSICAIA、正中蓝圆盘托着八个尖的金星、外头一圈金框，有把握。年份摆在哪儿、金框四角的花样、深蓝的瓶帽，是猜的。登记文字里还提到十字，想不起在哪儿，没画。',
    src: [['美国商标登记 73635979（西施佳雅酒标）', 'https://www.trademarkelite.com/trademark/trademark-detail/73635979/SASSICAIA-TENUTA-SAN-GUIDO-BOLGHERI']],
  });
  /* 安东尼家的家徽：盾上半截菱格、下半截金；顶上一顶侯爵冠，左右各一个长翅膀、长鱼尾的女子扶着盾，底下飘带写家训。s 是盾宽 */
  function antinori(c, x, y, s, ink, au, lz = ink) {
    const bg = '#fbf7ea', dk = mix(au, '#4a2c08', .45); c.save(); c.translate(x, y); c.scale(s / 40, s / 40); c.lineJoin = c.lineCap = 'round';
    for (const m of [-1, 1]) { c.save(); c.scale(m, 1);
      /* 翅膀：往上往外张开，底下一排长羽，上头两排短羽像鱼鳞那样叠着 */
      const A = crp([[31.4, 7], [34.4, -.6], [39.4, -7], [45.6, -10.4]], 10), wing = (n, a0, a1, L0, L1, w, fill, t0 = 0, t1 = 1) => { for (let i = n - 1; i >= 0; i--) { const u = i / (n - 1), q = A[round(Q(t0, t1, u) * (A.length - 1))], a = Q(a0, a1, u), l = Q(L0, L1, sin(u * PI * .62)); c.save(); c.translate(q[0], q[1]); c.rotate(a); const p = P(`M-1 ${-w * .42}C${l * .4} ${-w * .62} ${l * .86} ${-w * .62} ${l} ${w * .1}C${l * .86} ${w * .6} ${l * .3} ${w * .56} -1 ${w * .42}Z`); fs(c, p, fill, .55, ink); line(c, [[1, 0], [l * .82, w * .02]], .3, ink); c.restore(); } };
      wing(8, 1.42, .22, 10, 23, 4.4, au); wing(7, 1.36, .3, 6.6, 13, 3.8, mix(au, '#fff3c8', .35), 0, .96); wing(7, 1.3, .3, 3.6, 6.4, 3.2, mix(au, '#fff3c8', .62), .02, .92); brush(c, A.map(q => [q[0] - .3, q[1]]), t => 1.5 - .7 * t, ink); brush(c, A.map(q => [q[0] - .3, q[1]]), t => 1 - .55 * t, au);
      /* 鱼尾：从腰往下收细，往外打个卷，梢上分两叉；一片片鳞 */
      const t = crp([[29.6, 17.6], [29.4, 25], [27.2, 32.6], [25.4, 40], [28.2, 46.8], [35, 48.8], [40.6, 45.4], [41.8, 39.4], [38.4, 35.4]], 9), n = t.length, f = u => u < .2 ? Q(3, 4.3, S(0, .2, u)) : Q(4.3, .9, pow((u - .2) / .8, .9)); { const q = t[n - 1]; for (const [a, l] of [[-2.9, 8.4], [-1.55, 7.6]]) { c.save(); c.translate(...q); c.rotate(a); fs(c, P(`M0 -1C${l * .3} -3.2 ${l * .8} -2.6 ${l} 1C${l * .7} .6 ${l * .4} 1.6 0 1Z`), au, .6, ink); line(c, bz([1, -.2], [l * .4, -1.3], [l * .6, -1], [l * .84, .1], 6), .3, ink); c.restore(); } }
      brush(c, t, u => f(u) + .5, ink); brush(c, t, f, au); for (let i = 5; i < n - 3; i += 3) { const q = t[i], e = t[i + 1], g = atan2(e[1] - q[1], e[0] - q[0]), r = f(i / (n - 1)), k = max(2, round(r)); for (let j = 0; j < k; j++) { const v = Q(-r, r, (j + .5 + (i % 2 ? .25 : -.25)) / k), z = r / k; c.save(); c.translate(q[0] - sin(g) * v, q[1] + cos(g) * v); c.rotate(g); line(c, bz([-z * .5, -z], [z * 1.4, -z * .8], [z * 1.4, z * .8], [-z * .5, z], 6), .32, dk); c.restore(); } }
      /* 上身：侧着，挺着胸，腰里系一圈叶子边 */
      fs(c, P('M27.6 1.4C26.6 3.6 25.8 5.4 25.2 7.4C24.2 9 23.8 10.6 25 11.8C26 12.8 26.6 13.8 26.4 15.4L26 18.4L33 18.8C33 15.8 33.4 13.6 33.6 11.2C33.8 7.4 32.4 4.4 31.2 1.2Z'), bg, .7, ink); line(c, bz([25.4, 11.9], [27, 12.4], [28.2, 11.4], [28.4, 9.8], 6), .4, ink); for (let i = 0; i < 5; i++) fs(c, P(`M${25.2 + i * 1.7} 17.4L${26.9 + i * 1.7} 17.4L${25.9 + i * 1.75} 21.8Z`), bg, .45, ink); line(c, [[25.4, 17.3], [33.6, 17.6]], .9, ink);
      /* 近处的胳膊：手搭在盾角上 */
      const h = crp([[31, 5.4], [31.2, 10], [28.4, 13.6], [24.6, 11.6], [20.8, 8.6]], 7), g2 = u => 1.45 - .75 * u; brush(c, h, u => g2(u) + .45, ink); brush(c, h, g2, bg); fs(c, P('M21.6 7.2C20 6.6 18.4 7 18 8.4C18.2 9.8 20 10.4 21.4 9.8Z'), bg, .5, ink);
      /* 头：侧脸朝盾，头发拢在后头披下来 */
      const hd = P('M31.6 .6L31.2 3.4L27.6 3.4L27.9 1.2C26.6 1.4 25.6 1 25.7 .1L25.3 -.5L25.7 -1L24.8 -1.7L25.8 -3.2C25.9 -5.4 27.4 -6.6 29.4 -6.4C31.8 -6 32.8 -2.8 31.6 .6Z'); fs(c, hd, bg, .55, ink); line(c, [[26.4, -2.9], [27.4, -2.7]], .5, ink); fs(c, P('M25.7 -3.8C26 -6.6 28.4 -8 30.8 -7C33.6 -5.8 34 -2.4 33.4 .4C33 2.6 34.4 4.4 34 6.8C32.4 6 31 4 31 1.6C31 -.2 30.4 -1.4 29.4 -1.8C28.8 -3.2 27.4 -3.6 25.7 -3.8Z'), ink); c.beginPath(); c.arc(33.2, -5.8, 1.7, 0, T2); c.fillStyle = ink; c.fill(); for (const [a, b, e, d] of [[[27.6, -5], [29.6, -5.8], [31.8, -4.4], [32, -1.4]], [[30.6, -3.6], [31.8, -1.8], [31.8, 1], [32.8, 4]]]) line(c, bz(a, b, e, d, 8), .32, bg);
      c.restore(); }
    /* 盾 */
    const sh = P('M-20 0H20V24C20 38 9 44 0 49C-9 44 -20 38 -20 24Z'); fs(c, sh, bg); clip(c, sh, () => { const a = 8, b = 12; c.fillStyle = lz; c.beginPath(); for (let j = -1; j < 3; j++) for (let i = -3; i <= 3; i++) { const X = i * a, Y = j * b; c.moveTo(X, Y); c.lineTo(X + a / 2, Y + b / 2); c.lineTo(X, Y + b); c.lineTo(X - a / 2, Y + b / 2); c.closePath(); } c.fill(); c.fillStyle = lg(c, -20, 0, 20, 0, mix(au, '#fff0b8', .3), au, dk); c.fillRect(-20, 24, 40, 26); stip(c, [-19, 25, 19, 48], 260, 3, () => .5, dk, .28); c.lineWidth = 1.1; c.strokeStyle = ink; c.beginPath(); c.moveTo(-20, 24); c.lineTo(20, 24); c.stroke(); }); fs(c, sh, 0, 1.5, ink);
    /* 侯爵冠：箍上镶一圈石头，三片叶子，叶子当中各三颗珠 */
    const cw = P('M-15.6 -2.6C-6 -5 6 -5 15.6 -2.6L17 -9.4C6 -12.2 -6 -12.2 -17 -9.4Z'); fs(c, cw, au, .8, ink); line(c, bz([-16, -4.2], [-6, -6.6], [6, -6.6], [16, -4.2]), .35, ink); line(c, bz([-16.6, -7.8], [-6, -10.4], [6, -10.4], [16.6, -7.8]), .35, ink); for (const [X, k] of [[-12, 1], [-8, 0], [-4, 1], [0, 0], [4, 1], [8, 0], [12, 1]]) { const Y = -8.4 + X * X * .0098; if (k) fs(c, P(`M${X} ${Y - 1.4}L${X + 1.3} ${Y}L${X} ${Y + 1.4}L${X - 1.3} ${Y}Z`), ink); else { c.beginPath(); c.ellipse(X, Y, 1.4, .95, 0, 0, T2); c.fillStyle = bg; c.fill(); c.lineWidth = .4; c.strokeStyle = ink; c.stroke(); } }
    for (const [q, r] of [[-15.8, -.3], [0, 0], [15.8, .3]]) { c.save(); c.translate(q, -10.4 - (q ? 0 : 1)); c.rotate(r); c.scale(1.15, 1.15); fs(c, P('M-1.2 0C-1.6 -2.4 -4.6 -2.2 -4.4 -4.6C-3.2 -5.4 -2 -4.8 -1.4 -4.2C-2.6 -6.6 -1 -8.6 0 -9.4C1 -8.6 2.6 -6.6 1.4 -4.2C2 -4.8 3.2 -5.4 4.4 -4.6C4.6 -2.2 1.6 -2.4 1.2 0Z'), au, .65, ink); line(c, [[0, -.6], [0, -6.6]], .3, ink); c.restore(); } for (const q of [-8, 8]) for (const [a, b] of [[-2, 0], [2, 0], [0, -3.3]]) { c.beginPath(); c.arc(q + a, -13.4 + b, 1.75, 0, T2); c.fillStyle = bg; c.fill(); c.lineWidth = .6; c.strokeStyle = ink; c.stroke(); }
    /* 飘带 */
    const rb = P('M-34 51.4C-20 62.6 20 62.6 34 51.4L34 59.6C20 71 -20 71 -34 59.6Z'); for (const m of [-1, 1]) { c.save(); c.scale(m, 1); fs(c, P('M34 52L26.6 57L26.6 64.4L34 59.6Z'), au, .6, ink); fs(c, P('M29 54.4C34 53.4 38 51 42 47.6L40.4 52.4L45 55.4C40 59.2 35 61.4 29 62.6Z'), bg, .7, ink); line(c, bz([31, 57.4], [35, 56.2], [38, 54.4], [40, 52.6], 6), .3, ink); c.restore(); } fs(c, rb, bg, .8, ink); arcT(c, 'TE DUCE PROFICIO', 0, -12.6, 78.6, PI / 2, '700 5.9px "Cormorant Garamond"', { col: ink, tr: .55, down: 1 });
    c.restore();
  }

  /* ---------- 天娜：白纸黑字，名字拉得很开，一小段介绍葡萄园的话，老侯爵的签名，纸脚升起半个金太阳 ---------- */
  TAG.zhen('w-tignanello', {
    w: 8.8, y: [4.2, 15], glass: '#1f2c18', cap: { col: '#1b1916', mat: 'satin' }, foil: '#c9962e', back: '#ece8dd', fonts: ['Bodoni Moda:wght@500;700', 'Herr Von Muellerhoff'],
    draw(c, w, h, L, U) {
      const ink = '#1d1a17', sun = '#d79a1f', x = w / 2; U.paper(c, w, h, '#f9f6ee', .5);
      antinori(c, x, 33, 28, ink, '#cf9a30');
      U.t(c, 'MARCHESI ANTINORI', x, 97, 'gar', 9.6, { w: 600, tr: .3, col: ink });
      tx(c, 'TIGNANELLO', x, 140, 'Bodoni Moda', 44, { w: 500, tr: .075, col: ink, fit: w - 44 });
      U.t(c, L.vin, x, 163, 'gar', 22, { w: 500, tr: .16, col: ink });
      ['Tignanello nasce esclusivamente dall’omonimo vigneto, sulle colline del', 'Chianti Classico: terreni calcarei ricchi di galestro, esposti a sud-ovest', 'tra i 350 e i 400 metri. Uve Sangiovese, con Cabernet Sauvignon', 'e Cabernet Franc, affinate in piccole botti di rovere.'].forEach((s, i) => U.t(c, s, x, (L.vin ? 182 : 168) + i * 10.4, 'gar', 8.8, { w: 600, tr: .015, col: ink }));
      c.save(); c.translate(x + 6, L.vin ? 247 : 238); c.rotate(-.05); tx(c, 'Niccolò Antinori', 0, 0, 'Herr Von Muellerhoff', 32, { col: '#4a3524' }); c.restore();
      /* 太阳：半个圆盘，外头两圈光芒，长短错开 */
      const y = h - 42, r = 46; c.save(); c.beginPath(); c.rect(0, 0, w, y); c.clip(); c.fillStyle = sun; c.beginPath(); for (let i = 0; i <= 64; i++) { const a = PI + i / 64 * PI, long = i % 2 === 0, r1 = long ? 122 : 96, d = PI / 64 * (long ? .42 : .36), r0 = r + 5.5; c.moveTo(x + cos(a - d) * r0, y + sin(a - d) * r0); c.lineTo(x + cos(a) * r1, y + sin(a) * r1); c.lineTo(x + cos(a + d) * r0, y + sin(a + d) * r0); c.closePath(); } c.fill();
      c.beginPath(); c.arc(x, y, r, 0, T2); c.fillStyle = sun; c.fill(); c.restore();
      U.rule(c, 24, w - 24, y + 1.2, 1, sun);
      U.t(c, 'TOSCANA', x, h - 25, 'gar', 12.4, { w: 600, tr: .3, col: ink }); U.t(c, 'INDICAZIONE GEOGRAFICA TIPICA', x, h - 14, 'gar', 7.8, { w: 600, tr: .2, col: ink }); U.t(c, '750 ml ℮', 24, h - 14, 'gar', 8, { w: 600, a: 'l', col: ink }); U.t(c, '14% vol', w - 24, h - 14, 'gar', 8, { w: 600, a: 'r', col: ink });
    },
    bawo: 5,
    shuo: '白底黑字、家徽和家训、老侯爵 Niccolò 的签名、纸脚一个金太阳，有文字描述可依。太阳画成多少道光、字怎么排、黑瓶帽，是猜的；当中那段小字真标上有没有、写的什么，记不准，是按酒庄介绍葡萄园的话缩写的。家徽是照文字说的盾、冠、两个长翅膀拖鱼尾的女子画的，跟真的细处不同。',
    src: [['安东尼官网：Tignanello（柯波拉 1974 年设计）', 'https://www.antinori.it/en/vino/tignanello-en/'], ['Ferretti 杂志：天娜酒标上有什么', 'https://ferrettigroup.com/portals/4/protagonist/133/files/basic-html/page95.html'], ['Linkiesta：天娜五十年', 'https://www.linkiesta.it/2024/06/50-anni-di-tignanello-il-vino-che-ha-cambiato-le-sorti-del-chianti-classico/'], ['美国商标登记 88785810（安东尼的家徽，只看到搜索摘要）', 'https://trademark.justia.com/887/85/cantinetta-antinori-te-duce-88785810.html']],
  });

  /* ---------- 索拉雅：一张侯爵名片的样子：家徽、花体的家名，当中压着 SOLAIA 六个大字 ---------- */
  TAG.zhen('w-solaia', {
    w: 9.2, y: [4.8, 13.6], glass: '#1f2c18', cap: { col: '#1b1916', mat: 'satin' }, foil: '#c39a3f', back: '#ece8dd', fonts: ['Libre Caslon Display'],
    draw(c, w, h, L, U) {
      const ink = '#1c1a1c', x = w / 2, au = '#c39a3f'; U.paper(c, w, h, '#fbf9f2', .4);
      antinori(c, x, 41, 40, ink, au, '#24396f');
      U.t(c, 'Marchesi Antinori', x, 137, 'scr', 25, { col: ink });
      tx(c, 'SOLAIA', x + 6, 208, 'Libre Caslon Display', 74, { tr: .13, col: ink, fit: w - 54 });
      if (L.vin) { U.rule(c, x - 122, x - 36, 232, .7, au); U.rule(c, x + 36, x + 122, 232, .7, au); U.t(c, L.vin, x, 239, 'gar', 23, { w: 500, tr: .1, col: ink }); } else U.rule(c, x - 122, x + 122, 232, .7, au);
      U.t(c, 'TOSCANA', x, 275, 'gar', 13, { w: 600, tr: .3, col: ink }); U.t(c, 'INDICAZIONE GEOGRAFICA TIPICA', x, 287, 'gar', 8.6, { w: 600, tr: .19, col: ink });
      U.t(c, 'IMBOTTIGLIATO DA MARCHESI ANTINORI · FIRENZE · ITALIA', x, h - 30, 'gar', 7.6, { w: 600, tr: .13, col: ink }); U.t(c, '750 ml ℮', 26, h - 16, 'gar', 8, { w: 600, a: 'l', col: ink }); U.t(c, '14% vol', w - 26, h - 16, 'gar', 8, { w: 600, a: 'r', col: ink });
    },
    bawo: 3,
    shuo: '只查到一句来历：当年拿安东尼侯爵的名片贴在瓶上，再印上 Solaia，就成了酒标。所以照一张名片来排。家徽在不在、字体、先后次序、颜色、黑瓶帽，都是猜的。',
    src: [['The Buyer：索拉雅', 'https://the-buyer.net/wine/solaia-2109-dean-antinori-tasting'], ['Italian Wine Review：索拉雅', 'https://italianwinereview.blogspot.com/search/label/Solaia']],
  });


  /* ---------- 嘉雅：上半截黑，四个白色大字；下半截白，写村名 ---------- */
  TAG.zhen('w-gaja-barbaresco', {
    w: 9.2, y: [3.4, 12.4], glass: '#2a3218', cap: { col: '#161514', mat: 'satin' }, back: '#ebe8df', fonts: ['Bodoni Moda:wght@500;700'],
    draw(c, w, h, L, U) {
      const ink = '#161514', x = w / 2, k = h * .5; U.paper(c, w, h, '#fbf9f2', .5); c.fillStyle = ink; c.fillRect(0, 0, w, k);
      /* 四个字母一个个摆，让 A、J、A 之间的空一样宽 */
      c.font = '700 103px "Bodoni Moda",Georgia,serif'; c.fillStyle = '#fbf9f2'; c.textAlign = 'left'; { const g = [...'GAJA'], gap = [4, 4, 4], ws = g.map(q => c.measureText(q).width), W = ws.reduce((a, b) => a + b, 0) + 12; let q = x - W / 2; g.forEach((l, i) => { c.fillText(l, q, k * .5 + 36); q += ws[i] + (gap[i] || 0); }); }
      tx(c, 'BARBARESCO', x, k + 50, 'Bodoni Moda', 34, { w: 500, tr: .13, col: ink, fit: w - 60 });
      U.t(c, 'DENOMINAZIONE DI ORIGINE CONTROLLATA E GARANTITA', x, k + 68, 'gar', 9, { w: 600, tr: .13, col: ink, fit: w - 60 });
      U.t(c, L.vin, x, k + 108, 'gar', 30, { w: 500, tr: .12, col: ink });
      U.t(c, 'IMBOTTIGLIATO ALL’ORIGINE DAL VITICOLTORE GAJA', x, h - 31, 'gar', 7.8, { w: 600, tr: .15, col: ink }); U.t(c, 'BARBARESCO · ITALIA', x, h - 20, 'gar', 7.8, { w: 600, tr: .15, col: ink }); U.t(c, '750 ml ℮', 26, h - 20, 'gar', 8, { w: 600, a: 'l', col: ink }); U.t(c, '14% vol', w - 26, h - 20, 'gar', 8, { w: 600, a: 'r', col: ink });
    },
    bawo: 6,
    shuo: '只有黑白两色、没有图案、黑底上白色大字 GAJA，有把握。黑白各占多少、底下几行字的大小和次序，是猜的。',
    src: [['美国商标登记 79111442（GAJA）', 'https://www.trademarkelite.com/trademark/trademark-detail/79111442/GAJA'], ['Decanter：嘉雅一家', 'https://www.decanter.com/interviews/gaja-family-portrait-interview-434980/']],
  });

  /* ---------- 马赛多：一圈深棕色的花边（飘带缠着花），里头红线框，当中一颗红蜡封，压着 M ---------- */
  TAG.zhen('w-masseto', {
    w: 9, y: [4.6, 14.2], glass: '#1a2214', cap: { col: '#33140f', mat: 'satin' }, back: '#e4d8c0', fonts: ['IM Fell Double Pica SC', 'IM Fell Double Pica'],
    draw(c, w, h, L, U) {
      const ink = '#3a2214', red = '#a8281d', b = 34, x = w / 2, bei = '#efe3c9', tan = '#e7d5b1'; U.paper(c, w, h, bei, .8);
      /* 一条花边：从左往右 len 长，正中 y=0，上下各 13 */
      const band = len => { const n = round(len / 33), u = len / n, A = 7.2, Y = X => -A * cos(X / u * PI);
        c.lineWidth = .6; c.strokeStyle = ink; c.fillStyle = ink;
        for (let i = 0; i < n; i++) { const X = (i + .5) * u, d = i % 2 ? -1 : 1;
          /* 花：五瓣，瓣上几道细纹 */
          c.save(); c.translate(X - u / 2, 5.6 * (i % 2 ? -1 : 1)); if (i) { for (const s of [-1, 1]) { for (const [a, l] of [[.25, 11], [-.45, 9]]) { const p = bz([0, 0], [s * l * .4, d * a * 6 - 2 * d], [s * l * .8, d * a * 10], [s * l, d * (a * 12 + 1)], 8); brush(c, p, t => 1.9 * sin(PI * pow(t, .7)), ink); line(c, p.slice(1, 7), .4, bei); } }
            for (let k = 0; k < 5; k++) { c.save(); c.rotate(k * T2 / 5 + (d > 0 ? PI / 2 : -PI / 2)); const pe = P('M0 0C1.4 -3 5.4 -3.4 6.2 0C5.4 3.4 1.4 3 0 0Z'); fs(c, pe, bei, .75, ink); c.lineWidth = .4; c.beginPath(); c.moveTo(1.4, 0); c.lineTo(4.4, 0); c.moveTo(1.6, -.8); c.lineTo(3.8, -1.5); c.moveTo(1.6, .8); c.lineTo(3.8, 1.5); c.stroke(); c.restore(); } c.beginPath(); c.arc(0, 0, 1.6, 0, T2); c.fillStyle = ink; c.fill(); c.beginPath(); c.arc(0, 0, .6, 0, T2); c.fillStyle = bei; c.fill(); } c.restore();
          /* 飘带翻一面 */
          const p = []; for (let k = 0; k <= 16; k++) { const q = i * u + k / 16 * u; p.push([q, Y(q)]); } const wd = t => 1 + 3.1 * pow(sin(PI * t), .8); c.beginPath(); swell(c, p, t => wd(t) + .7); c.fillStyle = ink; c.fill(); c.beginPath(); swell(c, p, wd); c.fillStyle = i % 2 ? '#cbb185' : bei; c.fill();
          c.lineWidth = .5; c.strokeStyle = ink; for (const s of i % 2 ? [-.6, -.3, 0, .3, .6] : [-.55, .55]) { const q = p.map((z, k) => { const t = k / 16; return [z[0] + s * wd(t) * .45, z[1] + s * wd(t) * .9]; }); line(c, q.slice(2, 15), .45, ink); } }
        /* 上下两边一排小点 */
        c.fillStyle = ink; c.beginPath(); for (let X = 3; X < len; X += 5.5) for (const s of [-1, 1]) { c.moveTo(X + .8, s * 12.4); c.arc(X, s * 12.4, .8, 0, T2); } c.fill(); };
      const side = [[b, b / 2 + 2, 0, w - 2 * b], [w - b / 2 - 2, b, PI / 2, h - 2 * b], [w - b, h - b / 2 - 2, PI, w - 2 * b], [b / 2 + 2, h - b, -PI / 2, h - 2 * b]]; for (const [X, Y, a, len] of side) { c.save(); c.translate(X, Y); c.rotate(a); band(len); c.restore(); }
      /* 四角：方块里一朵大花 */
      for (const [X, Y] of [[b / 2 + 2, b / 2 + 2], [w - b / 2 - 2, b / 2 + 2], [w - b / 2 - 2, h - b / 2 - 2], [b / 2 + 2, h - b / 2 - 2]]) { c.save(); c.translate(X, Y); c.fillStyle = bei; c.fillRect(-15, -15, 30, 30); U.frame(c, -13.4, -13.4, 26.8, 26.8, 1.1, ink); for (let k = 0; k < 8; k++) { c.save(); c.rotate(k * PI / 4); fs(c, P('M0 0C2 -4.6 9.6 -4.4 11 0C9.6 4.4 2 4.6 0 0Z'), k % 2 ? '#cbb185' : bei, .8, ink); c.lineWidth = .4; c.beginPath(); for (const s of [-1.5, 0, 1.5]) { c.moveTo(3, s * .5); c.lineTo(8.4, s); } c.stroke(); c.restore(); } c.beginPath(); c.arc(0, 0, 3.1, 0, T2); c.fillStyle = ink; c.fill(); c.beginPath(); c.arc(0, 0, 1.4, 0, T2); c.fillStyle = bei; c.fill(); c.restore(); }
      U.frame(c, 3.4, 3.4, w - 6.8, h - 6.8, 2.2, ink); U.frame(c, 6.6, 6.6, w - 13.2, h - 13.2, .6, ink); c.fillStyle = tan; c.fillRect(b + 1, b + 1, w - 2 * b - 2, h - 2 * b - 2); U.frame(c, b, b, w - 2 * b, h - 2 * b, 2, ink); U.frame(c, b + 5.5, b + 5.5, w - 2 * b - 11, h - 2 * b - 11, 1.5, red);
      tx(c, 'MASSETO', x, 98, 'IM Fell Double Pica SC', 50, { tr: .09, col: ink, fit: w - 2 * b - 44 });
      /* 蜡封 */
      c.save(); c.translate(x, 178); const r = RD(41), R = 47, edge = []; for (let i = 0; i < 26; i++) { const a = i / 26 * T2, k = R + (r() - .5) * 6 + 2.4 * sin(a * 3 + 1); edge.push([cos(a) * k, sin(a) * k]); } const E = P(cr(edge, 1)); c.save(); c.translate(1.6, 2.6); c.globalAlpha = .28; c.fillStyle = '#5a3a20'; c.fill(E); c.restore(); c.fillStyle = rg(c, -14, -18, 4, 62, '#cf4030', '#b02a1e', '#7d1710'); c.fill(E); c.lineWidth = 1; c.strokeStyle = '#6a120c'; c.stroke(E);
      const hu = (r0, a0, a1, w, col, al = 1, n = 40) => { const p = []; for (let i = 0; i <= n; i++) { const t = Q(a0, a1, i / n); p.push([cos(t) * r0, sin(t) * r0]); } c.globalAlpha = al; brush(c, p, t => w * pow(sin(PI * t), .7), col); c.globalAlpha = 1; };
      /* 蜡的亮边：左上角宽宽一道，右下角两小道反光；当中压下去的圆窝，上沿暗、下沿亮 */
      clip(c, E, () => { hu(R - 4.5, PI * 1.03, PI * 1.66, 1.9, '#f08a74', .62); hu(R - 7.4, PI * 1.12, PI * 1.4, .8, '#ffc9b8', .6); hu(R - 3.6, PI * .12, PI * .4, 1.1, '#d9553f', .5); hu(R - 5.6, PI * .55, PI * .8, .8, '#d9553f', .4); }); c.beginPath(); c.arc(0, 0, 35, 0, T2); c.fillStyle = rg(c, 10, 14, 4, 46, '#bd3325', '#9a2118'); c.fill(); c.lineWidth = .7; c.strokeStyle = '#7a1710'; c.stroke(); hu(35, PI * .82, PI * 1.98, 1.35, '#5f0f0a'); hu(35.6, -PI * .16, PI * .8, .95, '#ea7b66'); c.lineWidth = .7; c.strokeStyle = '#74150f'; c.beginPath(); c.arc(0, 0, 30.6, 0, T2); c.stroke();
      tx(c, 'M', .9, 17.6, 'IM Fell Double Pica', 49, { col: '#e2705c' }); tx(c, 'M', 0, 16.6, 'IM Fell Double Pica', 49, { col: '#38100b' }); c.restore();
      U.t(c, L.vin, x, 266, 'cin', 28, { w: 500, tr: .12, col: ink }); U.rule(c, x - 26, x + 26, 278, .8, red);
      U.t(c, 'TOSCANA', x, 297, 'cin', 14, { w: 600, tr: .2, col: ink }); U.t(c, 'INDICAZIONE GEOGRAFICA TIPICA', x, 309, 'gar', 9, { w: 600, tr: .17, col: ink });
      U.t(c, 'IMBOTTIGLIATO ALL’ORIGINE · BOLGHERI · ITALIA', x, 324, 'gar', 7.4, { w: 600, tr: .1, col: ink }); U.t(c, '750 ml ℮', b + 14, 338, 'gar', 7.6, { w: 600, a: 'l', col: ink }); U.t(c, '15% vol', w - b - 14, 338, 'gar', 7.6, { w: 600, a: 'r', col: ink });
    },
    bawo: 6,
    shuo: '一圈深棕花边、红线框、上头 MASSETO、底下一颗压着 M 的红蜡封，照商标登记的文字画的，有把握。花边的具体花样、蜡封底下几行字怎么排、瓶帽颜色，是猜的。',
    src: [['美国商标登记 79100558（马赛多酒标）', 'https://tsdr.uspto.gov/statusview/sn79100558'], ['同一件登记的转载', 'https://www.trademarkelite.com/trademark/trademark-detail/79100558/MASSETO-M']],
  });
  /* ---------- 麓鹊：米白纸，正中一颗砖红的太阳、十二道火苗，金黄的 LUCE 写在日头里，每个字母当中一道红线 ---------- */
  TAG.zhen('w-luce', {
    w: 9, y: [4.4, 14.6], glass: '#1a2214', cap: { col: '#4a1712', mat: 'satin' }, foil: '#d9a02c', back: '#ebe4d4', fonts: [],
    draw(c, w, h, L, U) {
      const ink = '#3b2116', br = '#a63a22', dp = '#7a2411', au = '#dca32d', x = w / 2, y = 163; U.paper(c, w, h, '#f7f1e4', .7);
      c.save(); c.translate(x, y); const R = 84, N = 30;
      /* 十二道火苗：长短、弯法各不一样，先外圈砖红的边，再金黄的身子，里头几道暗金的筋 */
      const LEN = [60, 50, 57, 48, 62, 51, 58, 49, 60, 53, 61, 50], BEND = [.088, -.075, .1, .08, -.088, .096, -.08, .088, .075, -.096, .088, -.085], fl = i => { const a = i * PI / 6 - PI / 2, p = [], b = BEND[i]; for (let k = 0; k <= N; k++) { const t = k / N, r = Q(R - 16, R + LEN[i], t), q = a + b * sin(t * PI * 1.85) * (.25 + .75 * t); p.push([cos(q) * r, sin(q) * r]); } return p; }, wd = t => 19.5 * pow(1 - t, .92) * (.86 + .14 * cos(t * PI * 2.4));
      const off = (p, s) => p.map((z, k) => { const n = p[min(N, k + 1)], m = p[max(0, k - 1)], dx = n[0] - m[0], dy = n[1] - m[1], l = hypot(dx, dy) || 1, v = wd(k / N) * s; return [z[0] - dy / l * v, z[1] + dx / l * v]; });
      const F = LEN.map((_, i) => fl(i)); for (const p of F) brush(c, p, t => wd(t) + 1.1 * min(1, (1 - t) * 9), dp);
      F.forEach((p, i) => { const a = i * PI / 6 - PI / 2, r1 = R + LEN[i]; brush(c, p, t => max(0, wd(t) - .3), lg(c, cos(a) * R, sin(a) * R, cos(a) * r1, sin(a) * r1, '#c67f14', '#e3ab2c', '#f6d773')); for (const s of [-.68, -.4, -.14, .14, .4, .68]) { const q = off(p, s), n = round(26 - abs(s) * 13); brush(c, q.slice(4, n), t => .55 * sin(PI * (.12 + t * .84)), s < 0 ? '#9c4a12' : '#b4681a'); } brush(c, off(p, -.86).slice(4, 26), t => .5 * sin(PI * t), '#fdeeb2'); });
      /* 圆盘：砖红底，细细的光芒线，边上一圈金、一圈小点 */
      c.beginPath(); c.arc(0, 0, R + 1.4, 0, T2); c.fillStyle = dp; c.fill(); c.beginPath(); c.arc(0, 0, R, 0, T2); c.fillStyle = lg(c, -R, -R, R, R, '#f3d272', '#c98a1c', '#f0c95e', '#b87514'); c.fill(); c.beginPath(); c.arc(0, 0, R - 3.4, 0, T2); c.fillStyle = dp; c.fill(); c.beginPath(); c.arc(0, 0, R - 4.2, 0, T2); c.fillStyle = rg(c, -14, -20, 8, R * 1.15, '#bd4a2f', br, '#8a2c17'); c.fill();
      c.beginPath(); for (let i = 0; i < 144; i++) { const a = i / 144 * T2, r = i % 3 ? 47 : 38; c.moveTo(cos(a) * (R - 10), sin(a) * (R - 10)); c.lineTo(cos(a) * r, sin(a) * r); } c.lineWidth = .5; c.strokeStyle = 'rgba(235,178,72,.42)'; c.stroke(); for (const r of [R - 5.4, R - 9.6]) { c.beginPath(); c.arc(0, 0, r, 0, T2); c.lineWidth = .7; c.strokeStyle = '#e0a63a'; c.stroke(); } c.fillStyle = '#f0c55a'; c.beginPath(); for (let i = 0; i < 72; i++) { const a = i / 72 * T2, r = R - 7.5; c.moveTo(cos(a) * r + .95, sin(a) * r); c.arc(cos(a) * r, sin(a) * r, .95, 0, T2); } c.fill();
      /* 四个字母：照着骨架一笔一笔描，笔头微微张开；当中一道砖红细线跟着走 */
      const H = 25, arc = (X, Y, rx, ry, a0, a1, n = 30) => { const o = []; for (let i = 0; i <= n; i++) { const a = Q(a0, a1, i / n); o.push([X + cos(a) * rx, Y + sin(a) * ry]); } return o; }, sg = (a, b, n = 12) => { const o = []; for (let i = 0; i <= n; i++) o.push([Q(a[0], b[0], i / n), Q(a[1], b[1], i / n)]); return o; };
      const u = arc(-29, 9, 13.4, 16, PI, 0), ce = arc(19, 0, 18.6, 25.2, -.86, -T2 + .86, 40), LT = [[sg([-71, -H], [-71, H]), 1, 1], [sg([-71, H - 4.2], [-52, H - 4.2]), 0, 1.25], [[...sg([-42.4, -H], [-42.4, 8]), ...u.slice(1), ...sg([-15.6, 8], [-15.6, -H]).slice(1)], 1, 1], [ce, 1.1, 1.1], [sg([49.6, -H], [49.6, H]), 1, 1], [sg([49.6, -H + 4.2], [69.6, -H + 4.2]), 0, 1.25], [sg([49.6, 0], [65.6, 0]), 0, 1.25], [sg([49.6, H - 4.2], [70.6, H - 4.2]), 0, 1.25]];
      const wl = (k, a, b, e = 0) => t => (k + e) * (1 + .42 * a * pow(max(0, 1 - t * 5), 2) + .42 * b * pow(max(0, 1 - (1 - t) * 5), 2)); c.save(); c.translate(.6, 0); c.scale(.925, .96);
      for (const [p, a, b] of LT) brush(c, p, wl(a ? 4.9 : 4, a, b, 1.7), dp); const gd = lg(c, 0, -H, 0, H, '#fbe79a', '#f0c247', '#dd9f27', '#f1c75c'); for (const [p, a, b] of LT) brush(c, p, wl(a ? 4.9 : 4, a, b), gd);
      const th = p => { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.lineWidth = 1.6; c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#a23a20'; c.stroke(); }; th([[-71, -H + 5], [-71, H - 4.2], [-56, H - 4.2]]); th([[-42.4, -H + 5], [-42.4, 8], ...u.slice(1), [-15.6, 8], [-15.6, -H + 5]]); th(ce.slice(3, -3)); th([[66.2, -H + 4.2], [49.6, -H + 4.2], [49.6, H - 4.2], [67, H - 4.2]]); th([[49.6, 0], [62, 0]]);
      c.beginPath(); c.arc(21, 0, 5.2, 0, T2); c.fillStyle = dp; c.fill(); c.beginPath(); c.arc(21, 0, 3.9, 0, T2); c.fillStyle = '#f3cb5c'; c.fill(); c.restore(); c.restore();
      U.t(c, L.vin, x, h - 76, 'cin', 25, { w: 500, tr: .16, col: ink }); U.rule(c, x - 24, x + 24, h - 65, .8, au);
      U.t(c, 'TOSCANA', x, h - 46, 'cin', 13, { w: 600, tr: .26, col: ink }); U.t(c, 'INDICAZIONE GEOGRAFICA TIPICA', x, h - 34, 'gar', 8.8, { w: 600, tr: .18, col: ink }); U.t(c, 'TENUTA LUCE · MONTALCINO · ITALIA', x, h - 18, 'gar', 7.8, { w: 600, tr: .16, col: ink }); U.t(c, '750 ml ℮', 24, h - 18, 'gar', 7.8, { w: 600, a: 'l', col: ink }); U.t(c, '14% vol', w - 24, h - 18, 'gar', 7.8, { w: 600, a: 'r', col: ink });
    },
    bawo: 6,
    shuo: '砖红的太阳、金黄的十二道火苗、日头当中黄色的 LUCE、字母里一道砖红的细线、C 里一个黄点，照商标登记和介绍文字画的，有把握。火苗怎么弯、字母的胖瘦、纸的颜色、底下几行字怎么排、瓶帽颜色，是猜的。',
    src: [['美国商标登记 79332779（LUCE）', 'https://www.trademarkelite.com/trademark/trademark-detail/79332779/LUCE'], ['美国商标登记 79333317（麓鹊的太阳）', 'https://tsdr.uspto.gov/statusview/sn79333317'], ['Bound by Wine：麓鹊的太阳从哪儿来', 'https://boundbywine.com/blogs/vineyard-spotlight/tenuta-luce-della-vite']],
  });

  /* 刻版画的树叶：几团椭圆，里头一堆小弧线，背光那面密、向光那面疏 */
  function leafy(c, blobs, seed, { ink, bg, n = 160, r = 2, lx = -.6, ly = -.75, lw = .5, deep = .5 }) {
    const q = RD(seed); if (bg) { c.fillStyle = bg; c.beginPath(); for (const [x, y, a, b] of blobs) { c.moveTo(x + a, y); c.ellipse(x, y, a, b, 0, 0, T2); } c.fill(); } const A = blobs.reduce((s, b) => s + b[2] * b[3], 0), D = [[], [], []];
    const x0 = min(...blobs.map(b => b[0] - b[2])), x1 = max(...blobs.map(b => b[0] + b[2])), y0 = min(...blobs.map(b => b[1] - b[3])), y1 = max(...blobs.map(b => b[1] + b[3])), mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    for (const [x, y, a, b] of blobs) for (let i = 0, m = round(n * a * b / A); i < m; i++) { const t = q() * T2, s = sqrt(q()), X = x + cos(t) * s * a, Y = y + sin(t) * s * b, loc = (cos(t) * s * lx + sin(t) * s * ly), all = ((X - mx) / (x1 - x0) * 2 * lx + (Y - my) / (y1 - y0) * 2 * ly), dk = K(.5 - .42 * loc - .34 * all + (q() - .5) * .3); if (q() > .3 + .8 * dk) continue; D[dk > .78 ? 2 : dk > .45 ? 1 : 0].push([X, Y, r * (.65 + .6 * q()), q() * T2, dk]); }
    c.lineCap = 'round'; c.strokeStyle = ink; D.forEach((l, i) => { c.lineWidth = lw * [.75, 1.15, 1.9][i]; c.beginPath(); for (const [X, Y, z, a] of l) { c.moveTo(X + cos(a) * z, Y + sin(a) * z); c.arc(X, Y, z, a, a + 2.3); } c.stroke(); }); c.globalAlpha = deep; c.fillStyle = ink; c.beginPath(); for (const [X, Y, z] of D[2]) if (q() < .5) { c.moveTo(X + z * .8, Y); c.arc(X, Y, z * .8, 0, T2); } c.fill(); c.globalAlpha = 1; c.lineCap = 'butt';
  }
  /* 丝柏：细长一棵，竖着的弯线，右边暗 */
  function cypress(c, x, y, h, w, seed, ink, bg) {
    const q = RD(seed), o = []; for (let i = 0; i <= 14; i++) { const t = i / 14; o.push([x - w * pow(sin(PI * pow(t, .62)), .75) * (.9 + .2 * q()), y - t * h]); } for (let i = 14; i >= 0; i--) { const t = i / 14; o.push([x + w * pow(sin(PI * pow(t, .62)), .75) * (.9 + .2 * q()), y - t * h]); } const p = P(cr(o, 1)); fs(c, p, bg); clip(c, p, () => { for (let i = 0; i < h * 3.4; i++) { const u = (q() - .5) * 2, t = q(), X = x + u * w, Y = y - t * h, k = K(.5 + u * .55 + (q() - .5) * .4); if (q() > .28 + k * .8) continue; const l = 3 + q() * 5; brush(c, bz([X, Y], [X + u * .6, Y - l * .3], [X + .8 * u, Y - l * .7], [X - u * .5, Y - l], 4), z => (.18 + .72 * k) * sin(PI * (.12 + z * .8)), ink); } }); fs(c, p, 0, .5, ink); c.fillStyle = ink; c.fillRect(x - .9, y - 1, 1.8, 4);
  }

  /* ---------- 奥纳亚：上头一顶小冠，底下大写的酒名；中间框着一幅蓝灰的铜版画，山脚下的庄园 ---------- */
  function tenuta(c, ink, bg) {
    /* 原点在屋子正中的地面 */
    const poly = (...a) => P('M' + a.map(q => q.join(' ')).join('L') + 'Z'), box = (x0, y0, x1, y1) => [x0, y0, x1, y1];
    /* 天：横线，云的地方空出来 */
    const cloud = (x, y) => { let k = 0; for (const [a, b, r, s] of [[-96, -92, 34, 9], [-70, -98, 26, 9], [62, -100, 36, 9], [96, -94, 26, 8], [20, -112, 28, 6]]) k = max(k, 1 - S(.6, 1.15, hypot((x - a) / r, (y - b) / s))); return k; };
    engr(c, box(-152, -124, 152, -40), 3.1, 0, (x, y) => (.07 + .15 * S(-66, -124, y)) * (1 - cloud(x, y)) * (1 - .8 * S(74, 40, hypot(x - 4, (y + 40) * 1.1))), ink, 3, .22);
    /* 远山两层 */
    const ridge = (pts, foot, sh, gap, ang) => { const top = cr(pts), area = P(top + `L150 ${foot}L-150 ${foot}Z`); fs(c, area, bg); clip(c, area, () => engr(c, box(-150, -72, 150, foot), gap, ang, sh, ink, 3, .3)); brush(c, crp(pts, 8), () => .42, ink); };
    ridge([[-150, -38], [-124, -52], [-98, -50], [-70, -62], [-40, -56], [-8, -66], [30, -58], [64, -70], [98, -58], [124, -56], [150, -42]], -10, (x, y) => .1 + .13 * (.5 + .5 * sin(x * .07 + y * .05)) + .1 * S(0, 60, (x % 47 + 47) % 47), 2.6, -.42);
    ridge([[-150, -22], [-118, -32], [-86, -28], [-50, -38], [0, -34], [52, -40], [90, -30], [120, -34], [150, -20]], 3, (x, y) => .14 + .18 * (.5 + .5 * sin(x * .11 - y * .1)), 2.3, .5);
    /* 屋后的树 */
    leafy(c, [[-62, -40, 17, 11], [-78, -34, 13, 10], [-48, -46, 13, 10]], 11, { ink, bg, n: 240, r: 1.7, lw: .45 }); leafy(c, [[66, -42, 16, 12], [82, -35, 14, 10], [98, -31, 11, 8]], 12, { ink, bg, n: 260, r: 1.7, lw: .45 });
    /* 伞松 */
    for (const [x, y, s] of [[104, -8, 1.05], [-100, -6, .9]]) { c.save(); c.translate(x, y); c.scale(s, s); brush(c, bz([0, 4], [-1, -14], [1.4, -26], [0, -42], 10), t => 1.5 - .8 * t, ink); for (const [a, b] of [[-13, -46], [12, -47], [-5, -50], [5, -51]]) line(c, bz([0, -30], [a * .2, -36], [a * .6, -40], [a, b], 8), .8, ink); leafy(c, [[-12, -49, 12, 5.6], [11, -50, 13, 6], [0, -55, 14, 6]], 21 + s * 10 | 0, { ink, bg, n: 260, r: 1.5, lw: .5 }); c.restore(); }
    /* ---- 屋子 ---- */
    const wall = (p, bx, ang, gap, k) => { fs(c, p, bg); clip(c, p, () => engr(c, bx, gap, ang, (x, y) => typeof k === 'function' ? k(x, y) : k, ink, 3, .12)); fs(c, p, 0, .7, ink); }, tile = (p, bx, k, sk = 0) => { fs(c, p, bg); clip(c, p, () => { engr(c, bx, 1.75, 0, (x, y) => k * (.8 + .3 * sin(x * .3 + y)), ink, 2.5, .15); c.lineWidth = .32; c.strokeStyle = ink; c.beginPath(); for (let x = bx[0]; x < bx[2]; x += 2.1) { c.moveTo(x, bx[3]); c.lineTo(x + sk, bx[1]); } c.stroke(); }); fs(c, p, 0, .8, ink); };
    const win = (x, y, a, b, o = {}) => { c.fillStyle = ink; c.fillRect(x - a / 2, y - b, a, b); c.fillStyle = bg; c.fillRect(x - .28, y - b + .7, .56, b - 1.2); c.fillRect(x - a / 2 + .7, y - b * .62, a - 1.4, .5); if (o.s) for (const m of [-1, 1]) { const X = x + m * (a / 2 + 1.7); c.fillStyle = bg; c.fillRect(X - 1.5, y - b, 3, b); c.lineWidth = .5; c.strokeStyle = ink; c.strokeRect(X - 1.5, y - b, 3, b); c.lineWidth = .42; c.beginPath(); for (let q = 1; q < b; q += 1.15) { c.moveTo(X - 1.5, y - b + q); c.lineTo(X + 1.5, y - b + q); } c.stroke(); } c.fillStyle = ink; c.fillRect(x - a / 2 - 1, y - .1, a + 2, .8); };
    const arch = (x, y, a, b) => { const r = a / 2, p = P(`M${x - r} ${y}V${y - b + r}A${r} ${r} 0 0 1 ${x + r} ${y - b + r}V${y}Z`); fs(c, p, ink); clip(c, p, () => { line(c, [[x - r + .9, y], [x - r + .9, y - b + r]], .7, bg); for (let i = 0; i < 3; i++) line(c, [[x - r + 1.4 + i * 1.1, y - .7 - i * 1.1], [x + r, y - .7 - i * 1.1]], .34, bg); }); c.lineWidth = .5; c.strokeStyle = ink; c.beginPath(); c.arc(x, y - b + a / 2, a / 2 + 1.9, PI, 0); c.stroke(); for (let i = 0; i <= 8; i++) { const t = PI + i / 8 * PI; c.beginPath(); c.moveTo(x + cos(t) * (a / 2), y - b + a / 2 + sin(t) * (a / 2)); c.lineTo(x + cos(t) * (a / 2 + 1.9), y - b + a / 2 + sin(t) * (a / 2 + 1.9)); c.stroke(); } };
    /* 左厢 */
    wall(poly([-96, 0], [-96, -27], [-44, -27], [-44, 0]), box(-97, -28, -43, 1), 0, 2.3, (x, y) => .05 + .3 * S(-22, -27, y)); tile(poly([-100, -26.5], [-90, -38], [-44, -38], [-44, -26.5]), box(-101, -39, -43, -26), .62, 2); arch(-84, 0, 10, 17); arch(-69, 0, 10, 17); win(-55, -9, 5.6, 9, { s: 1 }); 
    /* 右厢，往里斜 */
    wall(poly([44, -1], [44, -28], [94, -24], [94, -3]), box(43, -29, 95, 0), 0, 1.75, (x, y) => .30 + .1 * S(44, 94, x)); tile(poly([44, -27.5], [44, -39], [86, -34.5], [98, -23.5]), box(43, -40, 99, -22), .78, -2); for (const [x, y, b] of [[56, -1.8, 15], [69, -2, 14.2], [81.5, -2.4, 13.4]]) arch(x, y, 8, b);
    /* 塔楼在主屋后头冒出来 */
    wall(poly([-11, -60], [-11, -86], [8, -86], [8, -60]), box(-12, -87, 9, -59), 0, 2.2, .06); wall(poly([8, -60], [8, -86], [15, -84], [15, -60]), box(7, -87, 16, -59), 0, 1.5, .52); tile(poly([-13.5, -85.5], [-2, -96], [3.6, -96], [9, -85.5]), box(-14, -97, 10, -85), .62, 1.6); tile(poly([9, -85.5], [3.6, -96], [17.6, -83.2]), box(3, -97, 18, -83), .86, -1.5); arch(-5.6, -70, 4.4, 10); arch(2.8, -70, 4.4, 10); line(c, [[.8, -96], [.8, -104]], .7, ink); fs(c, P('M.8 -103.6L7 -101.8L.8 -100Z'), ink);
    /* 主屋 */
    wall(poly([-46, 0], [-46, -48], [28, -48], [28, 0]), box(-47, -49, 29, 1), 0, 2.4, (x, y) => .05 + .34 * S(-42, -48, y)); wall(poly([28, 0], [28, -48], [52, -43], [52, -2.6]), box(27, -49, 53, 1), 0, 1.55, (x, y) => .46 + .16 * S(-38, -48, y)); tile(poly([-51, -47], [-37, -63], [20, -63], [33, -47]), box(-52, -64, 34, -46), .62, 3); tile(poly([33, -47], [20, -63], [32, -61], [57, -41.6]), box(19, -64, 58, -41), .84, -2.4);
    c.fillStyle = bg; for (const [x, y] of [[-30, -60], [12, -60]]) { const q = P(`M${x} ${y}V${y - 9}H${x + 5}V${y}Z`); fs(c, q, bg, .6, ink); c.fillStyle = ink; c.fillRect(x - 1, y - 10, 7, 1.4); c.fillRect(x + 3.2, y - 8.6, 1.6, 8.4); }
    for (const x of [-36, -18, 0, 18]) win(x, -29.5, 6, 10.5, { s: 1 }); c.lineWidth = .6; c.strokeStyle = ink; c.beginPath(); c.moveTo(-46, -25.4); c.lineTo(28, -25.4); c.moveTo(28, -25.4); c.lineTo(52, -22.6); c.stroke(); for (const x of [-34.5, -17.5, -.5, 16.5]) arch(x, 0, 11, 21); for (const [x, y, b] of [[35, -28.6, 9.4], [45, -27, 8.8]]) win(x, y, 4, b); arch(40, -1.4, 8, 17);
    /* 屋前：树篱、碎石地、葡萄行往近处散开 */
    engr(c, box(-150, 0, 150, 34), 2.3, 0, (x, y) => .10 + .14 * S(4, 34, y), ink, 3, .5);
    for (let i = 0; i < 9; i++) for (const m of [-1, 1]) { const x0 = m * (30 + i * 13), x1 = m * (46 + i * 31), y0 = 3, y1 = 36; for (let k = 0; k < 13; k++) { const t = pow(k / 12, 1.35), X = Q(x0, x1, t), Y = Q(y0, y1, t), s = Q(1.5, 4.1, t); if (abs(X) > 154) continue; leafy(c, [[X, Y - s * .9, s * 1.05, s * .85]], 300 + i * 40 + k + (m > 0 ? 7 : 0), { ink, bg, n: 13 + t * 12, r: Q(.7, 1.35, t), lw: Q(.4, .62, t) }); c.lineWidth = Q(.4, .8, t); c.strokeStyle = ink; c.beginPath(); c.moveTo(X, Y); c.lineTo(X + .2, Y + s * .6); c.stroke(); } }
    c.lineWidth = .7; c.strokeStyle = ink; for (const m of [-1, 1]) line(c, bz([m * 9 - 1, 1], [m * 10, 10], [m * 20, 22], [m * 36, 38], 12), .6, ink);
    cypress(c, -110, 4, 66, 6, 5, ink, bg); cypress(c, -121, 6, 54, 5.4, 6, ink, bg); cypress(c, 114, 4, 62, 6, 7, ink, bg); cypress(c, 125, 6, 72, 6.4, 8, ink, bg); cypress(c, -51, 2, 38, 3.7, 9, ink, bg);
  }
  /* 一顶小冠：五片叶、中间夹着珠 */
  function crown(c, x, y, s, ink, au) {
    const hi = mix(au, '#ffffff', .55); c.save(); c.translate(x, y); c.scale(s / 30, s / 30); c.lineJoin = 'round'; fs(c, P('M-13 1C-5 -1.4 5 -1.4 13 1L15.6 -7.8C5.5 -10.8 -5.5 -10.8 -15.6 -7.8Z'), lg(c, -15, 0, 15, 0, au, hi, au, mix(au, ink, .35)), .8, ink); line(c, bz([-13.5, -.6], [-5, -3], [5, -3], [13.5, -.6]), .4, ink); line(c, bz([-15.2, -6.4], [-5.5, -9.4], [5.5, -9.4], [15.2, -6.4]), .4, ink);
    for (let i = -4; i <= 4; i++) { const X = i * 3.05, Y = -5.9 + i * i * .13; if (i % 2) fs(c, P(`M${X} ${Y - 1.7}L${X + 1.25} ${Y}L${X} ${Y + 1.7}L${X - 1.25} ${Y}Z`), ink); else { c.beginPath(); c.ellipse(X, Y, 1.35, 1.1, 0, 0, T2); c.fillStyle = '#fbf8ee'; c.fill(); c.lineWidth = .5; c.strokeStyle = ink; c.stroke(); } }
    for (const [q, r, k] of [[-14.6, -.42, .92], [-7.8, -.2, .9], [0, 0, 1.12], [7.8, .2, .9], [14.6, .42, .92]]) { c.save(); c.translate(q, -8.6 - (1 - abs(q) / 15) * 1.8); c.rotate(r); c.scale(k, k); fs(c, P('M-1.3 0C-1.4 -2.6 -4.4 -2 -4.4 -4.6C-3.4 -5.6 -2 -5 -1.3 -4.2C-2.8 -6.8 -1.2 -8.8 0 -9.8C1.2 -8.8 2.8 -6.8 1.3 -4.2C2 -5 3.4 -5.6 4.4 -4.6C4.4 -2 1.4 -2.6 1.3 0Z'), lg(c, -4, 0, 4, 0, hi, au, mix(au, ink, .3)), .7, ink); line(c, [[0, -.8], [0, -7]], .35, ink); c.restore(); } for (const q of [-11.2, -3.9, 3.9, 11.2]) { c.beginPath(); c.arc(q, -12.4 + abs(q) * .12, 1.6, 0, T2); c.fillStyle = '#fbf8ee'; c.fill(); c.lineWidth = .65; c.strokeStyle = ink; c.stroke(); }
    c.restore();
  }
  TAG.zhen('w-ornellaia', {
    w: 9.2, y: [4.4, 14.2], glass: '#1a2214', cap: { col: '#1c2436', mat: 'satin' }, back: '#ebe7db', fonts: ['Cormorant SC:wght@600'],
    draw(c, w, h, L, U) {
      const ink = '#22305a', bl = '#3b4e6e', gr = '#575d68', x = w / 2, bg = '#faf8f1'; U.paper(c, w, h, bg, .5); U.frame(c, 10, 10, w - 20, h - 20, 2.6, gr); U.frame(c, 15.4, 15.4, w - 30.8, h - 30.8, .6, gr);
      crown(c, x, 53, 38, '#2c313b', '#878d98');
      tx(c, 'ORNELLAIA', x + 2, 107, 'Cormorant SC', 62, { w: 600, tr: .06, col: ink, fit: w - 62 });
      U.t(c, 'BOLGHERI SUPERIORE', x, 129, 'cin', 13.6, { w: 600, tr: .2, col: ink }); U.t(c, 'DENOMINAZIONE DI ORIGINE CONTROLLATA', x, 141, 'gar', 8.2, { w: 600, tr: .18, col: ink });
      U.t(c, L.vin, x, 167, 'cin', 21, { w: 500, tr: .16, col: ink });
      /* 庄园那幅画在下半截，外头一道深灰的框 */
      c.save(); c.translate(x, L.vin ? 300 : 293); c.scale(1.05, 1.05); c.save(); c.beginPath(); c.rect(-146, -116, 292, 152); c.clip(); tenuta(c, bl, bg); c.restore(); U.frame(c, -146, -116, 292, 152, 1.5, gr); c.restore();
      U.t(c, 'IMBOTTIGLIATO ALL’ORIGINE · BOLGHERI · ITALIA', x, 362, 'gar', 7.8, { w: 600, tr: .14, col: ink }); U.t(c, '750 ml ℮', 27, 362, 'gar', 8, { w: 600, a: 'l', col: ink }); U.t(c, '15% vol', w - 27, 362, 'gar', 8, { w: 600, a: 'r', col: ink });
    },
    bawo: 4,
    shuo: '顶上一顶小冠、底下大写 ORNELLAIA，有登记文字可依。这张标本身长什么样没查到文字，白底、深蓝的字、灰的冠和框、靠下一幅带框的庄园风景，是照同门 Le Volte 的标推的；房子的样子、蓝灰的墨色、字的排法、瓶帽颜色，是自己定的。',
    src: [['美国商标登记 79199741（奥纳亚）', 'https://www.trademarkelite.com/trademark/trademark-detail/79199741/ORNELLAIA-ARCHIVIO-STORICO'], ['美国商标登记 87282977（同门 Le Volte 的酒标）', 'https://www.trademarkelite.com/trademark/trademark-detail/87282977/LE-VOLTE-DELL-ORNELLAIA']],
  });

  /* ---------- 作品一号：奶白纸，深蓝的墨；两个人背靠背、合成一颗头的侧影，底下大大的 Opus One 和两个签名 ---------- */
  /* 点刻：先铺一整片墨，再往上点纸色的点子。lt(x, y) 是多亮（0 全黑，1 全白），越亮点子越大，大到连成一片 */
  function dianke(c, box, g, seed, lt, bg) {
    const q = RD(seed), [x0, y0, x1, y1] = box; c.fillStyle = bg; c.beginPath(); let r = 0;
    for (let y = y0; y < y1; y += g * .87, r++) for (let x = x0 + (r % 2 ? g / 2 : 0); x < x1; x += g) { const X = x + (q() - .5) * g * .62, Y = y + (q() - .5) * g * .62, l = K(lt(X, Y)), z = g * (.5 * sqrt(l) + .13 * l * l * l) * (.88 + .24 * q()); if (l < .035) continue; c.moveTo(X + z, Y); c.arc(X, Y, z, 0, T2); }
    c.fill();
  }
  function janus(c, ink, bg) {
    /* 原点在正中、脖子底往上一点。右边这位：高鼻梁带个弯、眉骨重、头发往后梳；左边这位：额头圆、头顶秃、鼻头厚、双下巴 */
    const A = [[0, -127], [15, -131.5], [30, -132], [43, -127], [53, -117.5], [59, -106], [62.4, -95], [64.6, -87.4], [66.6, -82], [63.8, -76], [66.6, -68.6], [72, -59.6], [78, -50.4], [81.6, -43.6], [80.4, -39.4], [74.4, -37], [68.4, -35.4], [68.8, -30.4], [72.2, -25.8], [71.6, -22.4], [66.8, -20.2], [70.8, -17.4], [71.2, -13.4], [66.6, -9], [67.4, -4], [70, 1.4], [68, 8], [61, 13], [51, 14.6], [41, 16.6], [33.4, 22], [30.6, 31], [32.6, 42]];
    const B = [[-34, 43], [-31.4, 34], [-34, 26.4], [-42, 21.4], [-50, 17], [-57.4, 13.4], [-65, 9], [-68.4, 2.6], [-66.4, -3.4], [-64.6, -8.4], [-69, -12.4], [-69, -16.4], [-65, -19.4], [-69.6, -21.6], [-70.4, -24.8], [-67.4, -29], [-66.2, -33.6], [-70, -35.8], [-77.6, -37.6], [-81.4, -42], [-80.4, -47.4], [-75, -56], [-69, -66], [-65.4, -75], [-68.6, -81], [-67.4, -87], [-67, -95], [-65.6, -107], [-59, -120], [-46.4, -130], [-31, -133.6], [-14.6, -131.4]];
    const all = P(cr([...A, [17, 48.6], [0, 50.4], [-17, 49], ...B], 1)), G = (x, y, a, b, r, s, t = 0) => { const X = x - a, Y = y - b, u = X * cos(t) + Y * sin(t), v = -X * sin(t) + Y * cos(t); return Math.exp(-u * u / r / r - v * v / s / s); };
    const seg = (x, y, a, b, e, f, w) => { const dx = e - a, dy = f - b, t = K(((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy)), d = hypot(x - a - t * dx, y - b - t * dy) / w; return Math.exp(-d * d); };
    const rim = [crp(A.slice(3), 3), crp(B.slice(0, -2), 3)], near = (x, y) => { let d = 1e9; for (const p of rim[x < 0 ? 1 : 0]) d = min(d, hypot(p[0] - x, p[1] - y)); return d; };
    c.fillStyle = ink; c.fill(all);
    /* 哪儿亮：额头、颧骨、鼻梁、鼻翼、嘴唇、下巴、下颌、脖子筋；眼窝、鼻唇沟、嘴角、腮帮子暗。贴着轮廓一圈留黑，远看就是一整块剪影 */
    const lit = [
      (x, y) => .74 * G(x, y, 47, -103, 11, 13, .5) + .3 * G(x, y, 34, -92, 9, 12) + .95 * G(x, y, 48, -58, 13, 9.4, .35) + .5 * G(x, y, 47, -38, 9, 13) + .95 * seg(x, y, 65.6, -70, 74.4, -48, 3.2) + .7 * G(x, y, 68.4, -42.6, 3.8, 3.2) + .62 * G(x, y, 63.6, -29, 3.6, 4.2) + .8 * G(x, y, 66.6, -14.4, 3.2, 1.9) + .85 * G(x, y, 61, 1.4, 6.6, 6.4) + .5 * G(x, y, 41, -3, 12, 5.6, -.3) + .34 * seg(x, y, 14, 14, 26, 42, 6)
        - 1.1 * G(x, y, 56, -76.6, 8.6, 5.2) - .9 * seg(x, y, 63, -42, 55.4, -22, 2.4) - .6 * G(x, y, 58.6, -18.6, 4, 4) - .5 * G(x, y, 34, -34, 8, 13) - .5 * G(x, y, 57, -10, 5, 3) - .7 * seg(x, y, 60, 12, 20, 2, 5),
      (x, y) => .86 * G(x, y, 47, -106, 13, 13, .4) + .5 * G(x, y, 30, -112, 13, 10) + .95 * G(x, y, 48, -56, 12, 10.6, .3) + .62 * G(x, y, 46, -36, 11, 13) + .9 * seg(x, y, 66.4, -70, 74, -49, 3) + .85 * G(x, y, 69.6, -42.4, 4.4, 3.4) + .6 * G(x, y, 62.6, -28.6, 3.6, 4) + .8 * G(x, y, 65.4, -14, 3.2, 1.9) + .85 * G(x, y, 59.4, 1.4, 6.4, 5.6) + .55 * G(x, y, 45, 11, 9, 3.4, -.3) + .4 * G(x, y, 37, -8, 11, 6, -.3) + .32 * seg(x, y, 13, 16, 25, 43, 6)
        - 1.1 * G(x, y, 56.4, -76, 8.6, 5) - .9 * seg(x, y, 63.6, -43, 54, -21, 2.6) - .6 * G(x, y, 57, -17.4, 4, 4) - .42 * G(x, y, 31, -36, 7, 12) - .5 * G(x, y, 55.6, -9.6, 5, 3) - .5 * seg(x, y, 58, 8, 38, 3, 2.2) - .5 * seg(x, y, 36, 14, 20, 2, 4.6)];
    clip(c, all, () => dianke(c, [-84, -136, 84, 52], 1.62, 7, (x, y) => { const m = x < 0 ? 1 : 0, l = lit[m](abs(x), y); return l < .04 ? 0 : l * S(1, 6.4, near(x, y)) * 1.08; }, bg));
    const cut = (p, w) => brush(c, p, t => w * sin(PI * (.08 + .87 * t)), bg), dk = (p, w) => brush(c, p, t => w * sin(PI * (.1 + .84 * t)), ink);
    for (const m of [1, -1]) { c.save(); c.scale(m, 1); const L = m < 0;
      /* 眉、眼皮、眼睛（半合着往前看）、眼袋 */
      dk(bz([43, -83.4], [50, -90], [59, -90], [65.4, -84.6]), L ? 1.7 : 2.5); for (let i = 0; i < 7; i++) cut(bz([46.6 + i * 2.5, -84.8 - sin(i / 6 * PI) * 2], [47.8 + i * 2.5, -86.6 - sin(i / 6 * PI) * 1.6], [49 + i * 2.5, -87.4 - sin(i / 6 * PI) * 1.4], [50.6 + i * 2.5, -87.8 - sin(i / 6 * PI)], 5), .32);
      cut(bz([48.6, -76.4], [51.6, -79.8], [56.8, -80.4], [61, -78]), .6); { const e = P('M51 -74.2C53.4 -75.8 57 -76.5 60 -76C60.2 -74.8 59.6 -73.4 58.6 -72.8C55.8 -72.6 53.2 -73.2 51 -74.2Z'); fs(c, e, bg); clip(c, e, () => { c.beginPath(); c.ellipse(57.3, -74.8, 2.3, 2.6, 0, 0, T2); c.fillStyle = ink; c.fill(); c.beginPath(); c.arc(58, -75.3, .42, 0, T2); c.fillStyle = bg; c.fill(); }); } dk(bz([48.6, -74.4], [52, -77.4], [57.2, -78], [61.2, -76.2]), .9); cut(bz([49.4, -70], [52.4, -68.2], [56, -68], [58.8, -69.6]), .5); for (const t of [0, 1]) cut(bz([45.6 - t, -76.4 + t * 2.6], [43.6 - t, -77 + t * 3], [41.8 - t, -77.4 + t * 3.8], [39.8 - t, -77 + t * 5], 6), .3);
      /* 鼻孔、嘴缝、嘴角 */
      dk(bz([69.2, -38.4], [71, -40.8], [74, -41], [76.2, -39.6]), .95); dk(bz([64.6, -46], [62.8, -43.4], [63, -39.8], [65.4, -38]), .75); dk(bz([56.8, L ? -21.8 : -18], [60, -19.2], [63, -20.4], [66, -20]), 1);
      /* 耳朵：外圈一道边、里头一道边、窝里黑、耳垂 */
      const ear = P('M27.4 -75.6C27.4 -81.6 23.4 -85.8 18.6 -84.2C13 -82.2 11.6 -75.6 13 -69.6C14.2 -64.8 16.2 -62 16.8 -58C17.4 -53.4 22 -52.4 24.2 -55.4C25.8 -57.8 25.4 -60.6 26.4 -63.6C27.6 -67 27.4 -71 27.4 -75.6Z'); fs(c, ear, bg, 1.6, ink); dk(bz([25.2, -76.4], [23.6, -81.8], [17.4, -81.2], [16.2, -74.4]), .85); dk(bz([16.2, -74.4], [16, -69], [18.6, -65.4], [19, -60.4]), .7); dk(bz([24.4, -76.8], [21.4, -77.6], [18.8, -74.4], [19.4, -69.6]), .55); fs(c, P('M25.8 -71.8C23.4 -74.8 20.8 -72.4 21 -68.4C21.2 -64.8 23 -62.6 25 -64C24 -65.8 25.8 -67.4 25 -69.4C24.6 -70.6 25 -71.2 25.8 -71.8Z'), ink);
      /* 头发：右边这位往后梳，左边那位秃顶，只剩耳朵上头一圈；耳朵后头都有一片短发 */
      if (!L) for (let i = 0; i < 12; i++) { const t = i / 11, x0 = Q(45, 32, pow(t, 1.2)), y0 = Q(-124.6, -89, t); cut(bz([x0, y0], [x0 - 9, y0 - 4 + t * 3], [x0 - 19 + t * 3, y0 - 1 + t * 5], [x0 - 30 + t * 8, y0 + 9 + t * 3], 12), Q(.95, .6, t) * (i % 2 ? .7 : 1.1)); }
      else { for (let i = 0; i < 9; i++) { const t = i / 8, x0 = Q(33, 16, t), y0 = -90 - sin(t * PI * .8) * 7; cut(bz([x0, y0], [x0 - 5, y0 - 1 + t * 2], [x0 - 10, y0 + 3 + t * 2], [x0 - 14, y0 + 10 + t * 4], 9), .8 - .15 * (i % 2)); } for (let i = 0; i < 3; i++) cut(bz([36 - i * 3, -124 + i * 3.4], [27 - i * 3, -126 + i * 3], [17 - i * 2, -122 + i * 3], [10 - i, -112 + i * 3], 9), .3); }
      for (let i = 0; i < 6; i++) { const y0 = -87 + i * 4.6; cut(bz([31.6 - i * .4, y0], [29.8 - i * .4, y0 + 2], [29.4 - i * .4, y0 + 4.4], [30 - i * .5, y0 + 7], 6), .42); } for (let i = 0; i < 9; i++) { const t = i / 8, y0 = Q(-82, -50, t); cut(bz([12 + t * 3, y0], [8 + t * 3, y0 + 2], [5 + t * 3, y0 + 6], [4 + t * 4, y0 + 11], 7), .5 - .2 * t); }
      c.restore(); }
  }
  TAG.zhen('w-opus-one', {
    w: 9.2, y: [4.4, 14.8], glass: '#1a2214', cap: { col: '#1d2a52', mat: 'satin' }, back: '#e9e3d2', fonts: ['Bellefair', 'Mrs Saint Delafield', 'Mr De Haviland'],
    draw(c, w, h, L, U) {
      const ink = '#24356e', x = w / 2; U.paper(c, w, h, '#f6f1e2', .5);
      c.save(); c.translate(x, 176); c.scale(1.14, 1.14); janus(c, ink, '#f6f1e2'); c.restore();
      tx(c, 'Opus One', x, 293, 'Bellefair', 86, { tr: .01, col: ink, fit: w - 64 });
      U.t(c, L.vin, x, 332, 'gar', 22, { w: 500, tr: .16, col: ink });
      c.save(); c.translate(92, 358); c.rotate(-.05); tx(c, 'Robert Mondavi', 0, 0, 'Mrs Saint Delafield', 27, { col: ink }); c.restore(); c.save(); c.translate(w - 96, 358); c.rotate(-.04); tx(c, 'Philippe de Rothschild', 0, 0, 'Mr De Haviland', 26, { col: ink }); c.restore();
      U.t(c, 'NAPA VALLEY RED WINE', x, 384, 'gar', 12, { w: 600, tr: .24, col: ink }); U.t(c, 'PRODUCED AND BOTTLED BY OPUS ONE WINERY, OAKVILLE, CALIFORNIA', x, 395, 'gar', 7.2, { w: 600, tr: .12, col: ink }); U.t(c, '750 ML', 22, 406, 'gar', 7.2, { w: 600, tr: .06, a: 'l', col: ink }); U.t(c, 'ALC. 14% BY VOL.', w - 22, 406, 'gar', 7.2, { w: 600, tr: .06, a: 'r', col: ink });
    },
    bawo: 6,
    shuo: '蓝色的墨、两个人背靠背合成一颗头的侧影、大大的 Opus One，有把握；商标登记里还写明侧影是用点子点出来的，照这个画了点刻。脸是自己画的，没照真人描。最早那张标上有两个人的签名，现在的还有没有，没查到。年份摆在哪儿、标的高矮、深蓝瓶帽，是猜的。',
    src: [['Jane Anson：作品一号的来历', 'https://janeanson.com/the-origin-story-of-opus-one-phil-and-bobs-big-red'], ['美国商标登记 73499035（两个侧影，写明是点刻）', 'https://tsdr.uspto.gov/statusview/sn73499035'], ['Napa Wine Project：作品一号', 'https://www.napawineproject.com/opus-one/']],
  });

  /* ---------- 啸鹰：瓶子当中小小一张米色标，方框里一只张着嘴翱翔的鹰，底下一垄垄葡萄 ---------- */
  function eagle(c, ink, bg, halo) {
    c.lineJoin = 'round';
    /* 一根黑羽毛：先一整片墨，再刻出羽轴、一边的细羽枝，羽毛和羽毛之间留一道白。a 朝哪儿，L 多长，W 多宽，b 尖往哪边弯，k 羽枝刻得多密多亮 */
    const vane = (L, W, b) => P(`M-2 ${-W * .3}C${L * .2} ${-W * .62} ${L * .74} ${-W * .62 + b * .5} ${L} ${b}C${L * .9} ${W * .5 + b * .8} ${L * .3} ${W * .6} -2 ${W * .3}Z`);
    const dark = (x, y, a, L, W, b = 0, k = .5, e = .8) => { c.save(); c.translate(x, y); c.rotate(a); const p = vane(L, W, b); if (halo) { c.lineWidth = 3.4; c.strokeStyle = bg; c.stroke(p); c.restore(); return; } fs(c, p, ink, e, bg); clip(c, p, () => { const n = max(6, round(L / 2.5)); c.strokeStyle = bg; for (const m of [-1, 1]) for (let i = 1; i < n; i++) { const t = i / n, X = t * L, Y = b * t * t, z = (m < 0 ? .8 : .42) * k * (1 - .55 * t); c.beginPath(); c.moveTo(X, Y + m * .5); c.quadraticCurveTo(X + W * .22, Y + m * W * .28, X + W * .6, Y + m * W * .6); c.lineWidth = .12 + .6 * z; c.stroke(); } }); brush(c, bz([1, 0], [L * .3, 0], [L * .7, b * .45], [L * .94, b * .92], 8), t => .42 - .3 * t, bg); c.restore(); };
    /* 一根白羽毛：尾巴用 */
    const pale = (x, y, a, L, W, b = 0, d = .4) => { c.save(); c.translate(x, y); c.rotate(a); const p = vane(L, W, b); if (halo) { c.lineWidth = 3.4; c.strokeStyle = bg; c.stroke(p); c.restore(); return; } fs(c, p, bg); clip(c, p, () => { const n = round(L / 1.9); c.strokeStyle = ink; for (const m of [-1, 1]) for (let i = 1; i < n; i++) { const t = i / n, X = t * L, Y = b * t * t; c.beginPath(); c.moveTo(X, Y + m * W * .18); c.quadraticCurveTo(X + W * .24, Y + m * W * .34, X + W * .6, Y + m * W * .62); c.lineWidth = .2 + (m > 0 ? .75 : .32) * d * S(1, .1, t); c.stroke(); } }); fs(c, p, 0, .75, ink); brush(c, bz([0, 0], [L * .3, 0], [L * .7, b * .5], [L * .96, b], 8), t => .55 - .35 * t, ink); c.restore(); };
    const along = (arm, t) => { const u = K(t) * (arm.length - 1), i = min(arm.length - 2, floor(u)), f = u - i; return [Q(arm[i][0], arm[i + 1][0], f), Q(arm[i][1], arm[i + 1][1], f)]; };
    /* 尾巴：张开的白扇子 */
    for (const i of [0, 8, 1, 7, 2, 6, 3, 5, 4]) { const a = (i - 4) * .15; pale(2 + a * 10, 24, PI / 2 - a, 46 - abs(a) * 9, 11.4, -a * 4); }
    /* 翅膀：从里到外、从长到短叠四层。飞羽最长，尖上六根一根根张开往上翘 */
    const side = (arm, m) => { const A = q => m > 0 ? q : PI - q, row = (n, t0, t1, a, L, W, b, k, e) => { for (let j = 0; j < n; j++) { const u = j / (n - 1), q = along(arm, Q(t0, t1, u)); dark(q[0], q[1], A(a(u)), L(u), W(u), m * b(u), k, e); } };
      const an = u => u < .6 ? Q(1.78, 1.2, u / .6) : Q(1.2, -.5, pow((u - .6) / .4, .95)), at = (t0, t1, d = 0) => t => an(Q(t0, t1, t)) + d;
      row(12, 0, .6, at(0, .6), t => Q(46, 60, S(0, 1, t)), () => 12.6, () => 2.6, .34, .9);
      row(8, .63, 1, at(.63, 1), t => Q(63, 62, t) - sin(t * PI) * 2 - t * 8, t => Q(12.4, 8.6, t), t => Q(2, -9, t), .22, .9);
      row(14, .01, .95, at(.01, .95), t => Q(30, 36, sin(t * 2.6)), t => Q(11, 8.4, t), t => Q(1.6, -2, t), .4, .7);
      row(16, .01, .93, at(.01, .93), t => Q(18, 21, sin(t * 2.6)), t => Q(9, 7, t), t => Q(1, -1, t), .5, .6);
      row(19, 0, .92, at(0, .92), t => Q(10, 8.4, t), t => Q(7, 5.6, t), () => .3, .6, .55);
      if (halo) { line(c, arm, 9, bg); return; } brush(c, arm.map(q => [q[0], q[1] - 1]), t => 3.6 - 1.9 * t, ink); for (let i = 1; i < 34; i++) { const q = along(arm, i / 34); line(c, [[q[0], q[1] - 2 + i * .02], [q[0] + m * 1.9, q[1] + 1]], .4, bg); } };
    side(crp([[7, -14], [25, -27], [47, -38], [68, -41], [88, -35]], 8), 1); side(crp([[-7, -14], [-25, -25], [-46, -34], [-67, -35], [-87, -27]], 8), -1);
    const bd = P('M-14 -22C-20 -10 -19 10 -12 25C-7 34 7 34 12 25C19 10 20 -10 14 -22C8 -29 -8 -29 -14 -22Z'), hd = [-5, -40], hz = 1.04;
    const nk = P('M-8.6 -5.8C-6.4 -9.4 -1.8 -11.2 3.2 -10.6C9 -9.8 12.6 -5.8 14.4 .2C16 6 17.8 12.6 21.6 18.4C18.6 17.4 17.4 18.6 17.6 22.4C15.2 19.4 13.4 20.4 12.6 25.4C10.2 21 8.2 21.6 6.6 27C4.6 22 2.2 21.8 .6 26.4C-.8 21.8 -2.6 20.6 -5.6 23C-4.2 17.6 -4.4 12 -6.4 7.2Z');
    if (halo) { c.lineWidth = 3.4; c.strokeStyle = bg; c.stroke(bd); c.save(); c.translate(...hd); c.scale(hz, hz); c.lineWidth = 5; c.stroke(nk); line(c, [[-8, -1], [-20, 1]], 14, bg); c.restore(); return; }
    /* 腿和爪子：往前收着 */
    for (const m of [-1, 1]) { c.save(); c.translate(m * 8.4 + 1, 17); c.rotate(m * -.2); c.scale(m, 1); const p = P('M-7 -8C-8.6 4 -5.4 13 -1.6 18L3.6 17.6C8 11 9 1 6 -9Z'); fs(c, p, ink, 1, bg); clip(c, p, () => { const q = RD(9 + m); for (let i = 0; i < 60; i++) { const X = -7 + q() * 15, Y = -8 + q() * 24, l = 3 + q() * 3; brush(c, [[X, Y], [X * .97, Y + l * .5], [X * .88, Y + l]], t => .42 * sin(PI * (.1 + t * .8)), bg); } });
      for (const [a, l] of [[-.7, 9.6], [-.08, 10.8], [.56, 9.6]]) { c.save(); c.translate(.8 + a * 2.6, 16.8); c.rotate(-a * .85); const t = bz([0, 0], [.7, l * .3], [.5, l * .62], [-.7, l * .8], 8); brush(c, t, z => 2.7 - .6 * z, ink); brush(c, t, z => max(0, 1.9 - .5 * z), bg); for (let i = 1; i < 4; i++) line(c, [[-1.7, l * i * .19], [1.9, l * i * .19]], .4, ink); brush(c, bz([-.6, l * .74], [-1.4, l + 1.4], [-4, l + 2.8], [-7, l + .8], 10), z => 2 * pow(1 - z, .7) + .1, ink); c.restore(); } c.restore(); }
    /* 身子：一片片叠着的胸羽，墨底上刻白边 */
    fs(c, bd, ink); clip(c, bd, () => { const q = RD(4); for (let r = 0; r < 19; r++) for (let i = -7; i <= 7; i++) { const X = i * 2.9 + (r % 2 ? 1.45 : 0) + (q() - .5) * 1.5, Y = -24 + r * 3.1 + (q() - .5) * 1.8, k = K(.66 - X / 26 + (q() - .5) * .5), l = 4.6 + q() * 2.4, d = -X * .09; if (k < .12) continue; brush(c, bz([X - 1.2, Y], [X - 1.5, Y + l * .4], [X - .9 + d, Y + l * .8], [X + d, Y + l], 6), t => (.1 + .5 * k) * sin(PI * (.08 + t * .86)), bg); if (k > .45) brush(c, bz([X + 1.3, Y + .6], [X + 1.5, Y + l * .4], [X + .9 + d, Y + l * .8], [X + d, Y + l], 6), t => .34 * k * sin(PI * (.08 + t * .86)), bg); } }); fs(c, bd, 0, .8, ink);
    /* 头朝左，嘴张开在叫；白脖子上一缕缕往后披的毛 */
    c.save(); c.translate(...hd); c.scale(hz, hz); fs(c, nk, bg, .85, ink); clip(c, nk, () => { const q = RD(3); for (let i = 0; i < 120; i++) { const t = q(), s = q(), X = Q(-7, 18, s) * Q(.8, 1.12, t), Y = Q(-10, 25, t); if (hypot(X + 4.4, Y + 3.4) < 6.4) continue; const k = K(.06 + .62 * S(.45, 1, s) + .34 * S(.5, 1, t)), l = 3 + 3 * t; brush(c, bz([X, Y], [X + 1.6, Y + l * .3], [X + 2, Y + l * .7], [X + 1.8, Y + l], 5), z => (.1 + .46 * k) * sin(PI * (.1 + z * .8)), ink); } });
    /* 嘴里、舌头、下喙、上喙（尖上带个大钩）、眉骨、眼睛 */
    fs(c, P('M-3.4 1.6L-17.6 1.8L-13.6 8.2L-4.4 7Z'), ink); fs(c, P('M-4 3.4C-7.4 4 -10.6 5.6 -14.6 9C-11.6 10.6 -7.6 10 -4.4 7.4Z'), bg, .75, ink); brush(c, bz([-5.4, 4], [-8.4, 3.2], [-11, 3.6], [-13.2, 5.2], 8), t => .9 * sin(PI * (.2 + t * .7)), bg);
    fs(c, P('M-7.4 -4.6C-11.2 -5.8 -15.8 -5.5 -19.2 -3.4C-22.8 -1.2 -24 3.4 -22.6 8.8C-21.4 5.2 -19.6 3.2 -16.4 2.4C-12.6 1.6 -8 2.2 -2.6 3L-4.6 -1.6Z'), bg, .9, ink); clip(c, P('M-7.4 -4.6C-11.2 -5.8 -15.8 -5.5 -19.2 -3.4C-22.8 -1.2 -24 3.4 -22.6 8.8C-21.4 5.2 -19.6 3.2 -16.4 2.4C-12.6 1.6 -8 2.2 -2.6 3L-4.6 -1.6Z'), () => { for (let i = 0; i < 13; i++) brush(c, bz([-9.2 - i * 1.02, 2.6 + pow(i / 12, 3) * 6], [-9.8 - i * 1.04, 1.2 + pow(i / 12, 3) * 5], [-10.2 - i * 1.05, -.2 + pow(i / 12, 3) * 4], [-10.2 - i * 1.04, -1.6 + pow(i / 12, 3) * 3.4], 6), t => .42 - .3 * t, ink); }); brush(c, bz([-12.6, -3.4], [-11.6, -3.9], [-10.8, -3.5], [-10.4, -2.7], 6), t => .7 * sin(PI * t) + .1, ink); line(c, bz([-8, -4.6], [-9.2, -2.8], [-9, -.4], [-7.2, 2.2]), .5, ink);
    c.beginPath(); c.ellipse(-3.6, -3.2, 2.2, 1.8, -.1, 0, T2); c.fillStyle = bg; c.fill(); c.lineWidth = .6; c.strokeStyle = ink; c.stroke(); c.beginPath(); c.arc(-4, -3.2, 1.25, 0, T2); c.fillStyle = ink; c.fill(); brush(c, bz([-9, -4.6], [-6, -6.6], [-1.6, -6.4], [3.4, -3.4]), t => 1.25 * sin(PI * (.2 + t * .7)), ink); line(c, bz([-2, .6], [.4, .4], [2.4, 1.4], [3.8, 3.2]), .5, ink); c.restore();
  }
  TAG.zhen('w-screaming-eagle', {
    w: 7, y: [6, 13.8], glass: '#161c10', cap: { col: '#5b1417', mat: 'satin' }, back: '#e2d8bf', fonts: [],
    draw(c, w, h, L, U) {
      const ink = '#2a1d15', bg = '#f3ead3', x = w / 2; U.paper(c, w, h, bg, .8); U.frame(c, 6, 6, w - 12, h - 12, .9, ink);
      U.t(c, 'SCREAMING', x, 36, 'cin', 23, { w: 600, tr: .22, col: ink, fit: w - 40 });
      /* 方框里的画：排线的天，远山，一垄垄葡萄，鹰 */
      const X0 = 17, Y0 = 46, W = w - 34, H = 170, y0 = Y0 + 134, y1 = Y0 + H; c.save(); c.beginPath(); c.rect(X0, Y0, W, H); c.clip();
      const yun = [[58, 150, 46, 7], [232, 158, 44, 6], [214, 62, 40, 6], [44, 66, 34, 5]];
      engr(c, [X0, Y0, X0 + W, y0], 3, 0, (a, b) => { let k = Q(.33, .09, S(Y0, y0 - 10, b)) + .03 * sin(a * .11 + b); for (const q of yun) k -= .9 * S(1.15, .5, hypot((a - q[0]) / q[2], (b - q[1]) / q[3])); return k; }, ink, 4, .25);
      { const r = [[X0 - 4, y0 - 6], [48, y0 - 14], [84, y0 - 9], [122, y0 - 16], [168, y0 - 8], [214, y0 - 18], [X0 + W + 4, y0 - 7]], a = P(cr(r) + `L${X0 + W + 4} ${y0 + 2}L${X0 - 4} ${y0 + 2}Z`); fs(c, a, bg); clip(c, a, () => engr(c, [X0 - 4, y0 - 24, X0 + W + 4, y0 + 2], 2.1, -.5, (a, b) => .3 + .34 * (.5 + .5 * sin(a * .08 + b * .05)), ink, 3, .2)); brush(c, crp(r, 8), () => .45, ink); }
      c.fillStyle = bg; c.fillRect(X0, y0, W, H); line(c, [[X0, y0 + .4], [X0 + W, y0 + .4]], .7, ink);
      for (let i = -13; i <= 13; i++) { const a = x + i * 8.6, b = x + i * 33; for (const s of [-.17, .17, .5]) line(c, [[a + s * 8.6, y0 + 1], [b + s * 33, y1 + 2]], .35, ink); for (let k = 0; k < 14; k++) { const t = pow(k / 13, 1.5), A = Q(a, b, t), B = Q(y0 + 1.5, y1 + 2, t), s = Q(1.3, 5, t); if (A < X0 - 6 || A > X0 + W + 6) continue; leafy(c, [[A, B - s * .5, s * 1.15, s * .85]], 900 + i * 20 + k, { ink, bg, n: 12 + t * 12, r: Q(.6, 1.35, t), lw: Q(.45, .75, t) }); } }
      for (const q of [1, 0]) { c.save(); c.translate(x + 1, Y0 + 66); c.rotate(-.06); c.scale(.8, .8); eagle(c, ink, bg, q); c.restore(); }
      c.restore(); U.frame(c, X0, Y0, W, H, 1.5, ink);
      U.t(c, 'EAGLE', x, 243, 'cin', 23, { w: 600, tr: .4, col: ink });
      U.t(c, 'CABERNET SAUVIGNON', x, 260, 'gar', 10.8, { w: 600, tr: .2, col: ink }); U.t(c, `${L.vin ? L.vin + '  ·  ' : ''}OAKVILLE  ·  NAPA VALLEY`, x, 274, 'gar', 9.8, { w: 600, tr: .15, col: ink }); U.t(c, 'PRODUCED & BOTTLED BY SCREAMING EAGLE, OAKVILLE, CA', x, 288, 'gar', 5.8, { w: 600, tr: .1, col: ink }); U.t(c, 'ALC. 14.8% BY VOL.', x, 297, 'gar', 5.8, { w: 600, tr: .1, col: ink });
    },
    bawo: 5,
    shuo: '标很小、贴在瓶子当中，SCREAMING 在上、EAGLE 在下，中间一个带排线的方框，里头是翱翔的鹰和一片葡萄园，这些有文字描述可依。鹰的姿势是自己画的，米色纸、字体、底下几行字，是猜的。瓶帽有一处说是红的，用了暗红。',
    src: [['美国商标登记 78472987（啸鹰的那只鹰）', 'https://tsdr.uspto.gov/statusview/sn78472987'], ['International Wine Challenge：啸鹰的小标', 'http://www.internationalwinechallenge.com/iwc-insight/wine-business/how-to-create-a-luxury-wine-brand2.html'], ['iCollectEverything 藏品页（只看到搜索摘要）', 'https://www.icollecteverything.com/db/item/alcohol/77547/']],
  });

  /* ---------- 银色橡树：纳帕那款是黑标，顶上拱起来；银线画的木头水塔和一棵大橡树 ---------- */
  function shuita(c, ag, bg, dim) {
    /* 原点在塔脚正中的地面。黑底上画银线：越亮的地方线越粗 */
    const box = (...a) => a, face = (d, bx, ang, gap, k) => { const p = P(d); fs(c, p, bg, 0); clip(c, p, () => engr(c, bx, gap, ang, k, ag, 3, .1)); fs(c, p, 0, .8, ag); };
    /* 塔身：一头宽一头窄，正面亮，右边那面暗 */
    face('M-37 0L-25 -118L11 -118L17 0Z', box(-40, -120, 20, 0), 0, 2.7, (x, y) => .50 + .16 * S(-100, -30, y) - .32 * S(-112, -119, y) - .1 * S(4, 16, x)); face('M17 0L11 -118L25 -115L37 -4Z', box(9, -120, 40, 1), -.05, 2.7, (x, y) => .17 + .05 * S(-100, 0, y));
    /* 木板的竖缝 */
    c.strokeStyle = bg; c.lineWidth = .45; const q = RD(17); for (let i = 0; i < 74; i++) { const y = -4 - floor(q() * 42) * 2.7, t = -y / 118, x = Q(-37, -25, t) + q() * (Q(17, 11, t) - Q(-37, -25, t)); c.beginPath(); c.moveTo(x, y); c.lineTo(x + .1, y - 2.7); c.stroke(); }
    /* 高高低低、不成行的窗 */
    const win = (x, y, a, b) => { c.fillStyle = bg; c.fillRect(x - a / 2 - 1, y - b - 1, a + 2, b + 2); c.lineWidth = .8; c.strokeStyle = ag; c.strokeRect(x - a / 2, y - b, a, b); c.lineWidth = .55; c.beginPath(); c.moveTo(x, y - b); c.lineTo(x, y); c.moveTo(x - a / 2, y - b / 2); c.lineTo(x + a / 2, y - b / 2); c.stroke(); c.globalAlpha = .55; c.fillStyle = ag; c.beginPath(); c.moveTo(x - a / 2 + .6, y - b / 2 - .6); c.lineTo(x - a / 2 + .6, y - b + .8); c.lineTo(x - .6, y - b + .8); c.closePath(); c.fill(); c.globalAlpha = 1; c.fillStyle = ag; c.fillRect(x - a / 2 - 1.4, y, a + 2.8, 1); };
    for (const [x, y, a, b] of [[-22, -20, 8.4, 12.6], [-2, -34, 8, 12], [-18, -56, 7.6, 11.4], [3, -72, 7, 10.6], [-13, -90, 6.6, 9.8]]) win(x, y, a, b); { c.save(); c.transform(1, -.1, 0, 1, 0, 0); for (const [x, y, b] of [[27, -20, 11], [22, -58, 9.6]]) { c.fillStyle = bg; c.fillRect(x - 2.6, y - b, 5.2, b); c.lineWidth = .65; c.strokeStyle = ag; c.strokeRect(x - 2.6, y - b, 5.2, b); line(c, [[x, y], [x, y - b]], .45, ag); line(c, [[x - 2.6, y - b / 2], [x + 2.6, y - b / 2]], .45, ag); } c.restore(); }
    /* 门 */
    fs(c, P('M-3 0V-16.5H7.4V0Z'), bg, .9, ag); line(c, [[2.2, 0], [2.2, -16.5]], .5, ag); line(c, [[-3, -16.5], [2.2, 0]], .4, ag); line(c, [[7.4, -16.5], [2.2, 0]], .4, ag);
    /* 上头挑出来的水箱房 */
    face('M-35 -117L-35 -150L16 -150L16 -117Z', box(-36, -151, 17, -116), PI / 2, 3.1, (x, y) => .58 - .28 * S(-146, -151, y)); face('M16 -117L16 -150L35 -147L35 -114Z', box(15, -151, 36, -113), PI / 2, 2.8, () => .2); for (const y of [-124, -133.5, -143]) { line(c, [[-35, y], [16, y]], 1.5, bg); line(c, [[-35, y + .2], [16, y + .2], [35, y + 3]], .6, ag); } fs(c, P('M-37 -114.6L-37 -117.6L16.6 -117.6L37 -114.2L37 -111.4L16.6 -114.6Z'), ag); for (let i = 0; i < 6; i++) line(c, [[-32 + i * 9, -114.6], [-29.4 + i * 8, -109.4]], .9, ag);
    /* 屋顶：四面坡，瓦一片压一片 */
    const roof = (d, bx, k, ang) => { const p = P(d); fs(c, p, bg); clip(c, p, () => { engr(c, bx, 2.6, ang, k, ag, 3, .15); const r = RD(5); c.strokeStyle = bg; c.lineWidth = .6; c.beginPath(); for (let y = bx[1]; y < bx[3]; y += 2.6) for (let x = bx[0] + r() * 4; x < bx[2]; x += 3 + r() * 2) { c.moveTo(x, y); c.lineTo(x + .3, y + 2.6); } c.stroke(); }); fs(c, p, 0, .9, ag); };
    roof('M-41 -149L-9 -176L-5 -176L21 -149Z', box(-42, -177, 22, -148), (x, y) => .72 - .12 * S(-170, -150, y), 0); roof('M21 -149L-5 -176L-2.4 -175.4L41 -145.6Z', box(-6, -177, 42, -145), () => .26, .15);
    /* 避雷针 */
    line(c, [[-6.6, -176], [-6.6, -200]], 1, ag); c.fillStyle = ag; c.beginPath(); c.arc(-6.6, -186, 2, 0, T2); c.fill(); c.beginPath(); c.arc(-6.6, -179.6, 1.3, 0, T2); c.fill(); fs(c, P('M-6.6 -204L-5.6 -198L-7.6 -198Z'), ag);
  }
  function daoak(c, ag, bg) {
    /* 大橡树：树干分三股，枝子伸得开，叶子一团一团。原点在树脚 */
    /* 几股枝干先一起勾边、一起垫黑，再刻树皮，接头的地方就不露缝 */
    const limbs = (...l) => { const A = l.map(([p, w0, w1]) => [crp(p, 9), t => Q(w0, w1, pow(t, .8))]); for (const [p, f] of A) brush(c, p, t => f(t) + .8, ag); for (const [p, f] of A) brush(c, p, t => max(0, f(t) - .1), bg); for (const [p, f] of A) for (const s of [-.72, -.46, -.2, .08, .34, .6]) brush(c, p.map((q, i) => { const a = p[max(0, i - 1)], b = p[min(p.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], m = hypot(dx, dy) || 1, w = f(i / (p.length - 1)) * (s + .07 * sin(i * .8 + s * 7)); return [q[0] - dy / m * w, q[1] + dx / m * w]; }), t => f(t) * (.17 + .08 * s) * (.55 + .45 * sin(t * 19 + s * 9)) * S(0, .2, t) + .03, ag); };
    const B = [[-34, -118, 30, 22], [2, -138, 36, 24], [38, -122, 31, 23], [-58, -92, 25, 19], [62, -96, 28, 20], [-8, -110, 34, 23], [30, -98, 28, 18], [-36, -80, 24, 14], [72, -78, 21, 13], [-14, -90, 17, 10], [44, -80, 17, 10]];
    leafy(c, B.slice(1, 6).map(b => [b[0], b[1] + 5, b[2] * .94, b[3] * .94]), 31, { ink: ag, bg, n: 900, r: 2.2, lx: .3, ly: .4, lw: .42, deep: 0 });
    limbs([[[0, 3], [-1, -18], [3, -36], [-7, -58], [-27, -80], [-45, -92]], 7, .3], [[[4, 3], [6, -24], [8, -48], [4, -74], [2, -104]], 7, .3], [[[5, -20], [10, -42], [28, -63], [52, -78], [66, -84]], 6, .3], [[[7, -40], [14, -62], [24, -80], [32, -96]], 4, .2], [[[2.6, -40], [-5, -62], [-11, -80], [-17, -100]], 3.2, .2]); line(c, bz([-10, 3], [-5, 0], [-6, -6], [-6, -12]), 1, ag); line(c, bz([15, 3], [10, 0], [10, -6], [10, -14]), 1, ag);
    for (const [i, b] of B.entries()) leafy(c, [b, [b[0] - b[2] * .5, b[1] + b[3] * .4, b[2] * .5, b[3] * .46], [b[0] + b[2] * .52, b[1] + b[3] * .34, b[2] * .46, b[3] * .5]], 50 + i, { ink: ag, bg: i < 5 || i > 6 ? bg : 0, n: i > 8 ? 230 : 440, r: 2.1, lx: .7, ly: .95, lw: .5, deep: 0 });
  }
  TAG.zhen('w-silver-oak-napa', {
    w: 8.4, y: [4.2, 15.4], glass: '#12160d', cap: { col: '#17171a', mat: 'satin' }, foil: '#c6c9cd', back: '#26262a', fonts: [],
    draw(c, w, h, L, U) {
      const bg = '#16161a', ag = '#c9ccd0', x = w / 2, arch = (m, r) => P(`M${m} ${h - m}V${r}C${m} ${r * .42} ${w * .24} ${m} ${x} ${m}C${w * .76} ${m} ${w - m} ${r * .42} ${w - m} ${r}V${h - m}Z`);
      /* 拱形的标：四角空出来，看得见瓶子 */
      c.clearRect(0, 0, w, h); c.fillStyle = bg; c.fill(arch(0, 128)); c.save(); c.clip(arch(0, 128)); fs(c, arch(6, 130), 0, 1.7, ag); fs(c, arch(9.8, 131.5), 0, .6, ag);
      c.save(); c.clip(arch(11.2, 132)); const gy = 236;
      /* 天：细横线，越往上越淡 */
      engr(c, [8, 20, w - 8, gy], 3.4, 0, (X, Y) => .06 + .17 * S(40, 200, Y) * (.6 + .4 * sin(X * .021 + Y * .09)), ag, 4, .35);
      { const r1 = [[6, gy - 30], [46, gy - 46], [92, gy - 38], [140, gy - 54], [190, gy - 40], [246, gy - 58], [300, gy - 40], [336, gy - 44]], a = P(cr(r1) + `V${gy + 4}H6Z`); fs(c, a, bg); clip(c, a, () => engr(c, [6, gy - 60, 336, gy + 4], 2.5, -.5, (X, Y) => .12 + .22 * (.5 + .5 * sin(X * .06 + Y * .07)), ag, 3, .3)); brush(c, crp(r1, 8), () => .5, ag); }
      /* 地：葡萄行往近处散开 */
      c.fillStyle = bg; c.fillRect(0, gy, w, 60); engr(c, [8, gy, w - 8, gy + 34], 2.6, 0, (X, Y) => .1 + .1 * sin(X * .1 + Y), ag, 3, .5); for (let i = -8; i <= 8; i++) for (let k = 0; k < 13; k++) { const t = pow(k / 12, 1.4), X = x + Q(i * 17, i * 38, t), Y = Q(gy + 3, gy + 31, t), s = Q(1.6, 5, t); if (X < 10 || X > w - 10) continue; leafy(c, [[X, Y - s * .6, s * 1.1, s * .85]], 700 + i * 30 + k, { ink: ag, bg, n: 13 + t * 14, r: Q(.8, 1.5, t), lx: .6, ly: .8, lw: Q(.42, .7, t), deep: 0 }); }
      c.save(); c.translate(226, gy + 4); c.scale(1.02, 1.02); daoak(c, ag, bg); c.restore();
      c.save(); c.translate(104, gy + 8); c.scale(.98, .98); shuita(c, ag, bg); c.restore();
      c.fillStyle = bg; c.fillRect(0, gy + 33, w, h); c.restore(); U.rule(c, 10, w - 10, gy + 33, 1, ag);
      U.t(c, 'SILVER OAK', x, gy + 82, 'cin', 43, { w: 600, tr: .045, col: ag, fit: w - 52 });
      U.t(c, 'NAPA VALLEY', x, gy + 107, 'cin', 15.4, { w: 600, tr: .24, col: ag }); U.t(c, 'CABERNET SAUVIGNON', x, gy + 125, 'cin', 12.6, { w: 500, tr: .19, col: ag }); U.t(c, L.vin, x, gy + 154, 'cin', 25, { w: 500, tr: .14, col: ag });
      U.rule(c, x - 104, x - 48, gy + 146, .7, ag); U.rule(c, x + 48, x + 104, gy + 146, .7, ag); if (!L.vin) U.rule(c, x - 48, x + 48, gy + 146, .7, ag);
      U.t(c, 'PRODUCED AND BOTTLED BY SILVER OAK CELLARS, OAKVILLE, CALIFORNIA', x, h - 32, 'gar', 7.4, { w: 600, tr: .07, col: ag, fit: w - 44 }); U.t(c, '750 ML', 24, h - 19, 'gar', 7.6, { w: 600, tr: .06, a: 'l', col: ag }); U.t(c, 'ALC. 14.5% BY VOL.', w - 24, h - 19, 'gar', 7.6, { w: 600, tr: .06, a: 'r', col: ag }); c.restore();
    },
    bawo: 5,
    shuo: '纳帕这款黑底黑帽、标顶拱起来、木头水塔加大橡树、银色的线和字，有文字描述可依。水塔和树怎么画、字怎么排、双线框，是自己定的。这种纸标是 2018 年份才换的，再早的图案直接刻在玻璃上，没有另画。',
    src: [['Napa Wine Project：银色橡树', 'https://www.napawineproject.com/silver-oak-cellars/'], ['银色橡树官网：那座水塔', 'https://silveroak.com/blogs/the-oak-journal/the-silver-oak-water-tower'], ['VinePair：银色橡树', 'https://vinepair.com/articles/ntk-silver-oak/'], ['Wine Spectator：银色橡树', 'https://www.winespectator.com/articles/silver-oaks-golden-rules-46132']],
  });
  /* ---------- 囚徒：一间暗红发黑的牢房，墙上一道一道横着的刻线；当中一个发白的人缩成一团，头埋在攥紧的手里，
     两条白链子从身后扯到左右上角，脚脖子上横一根铁棍；底下米色纸上花体的酒名。
     人是自己摆的姿势、自己画的，没有照着戈雅那张描 ---------- */
  function qiutu(c, ink, bg, red, [X0, Y0, X1, Y1]) {
    /* 原点在地面正中，人朝左缩着，光从右上来，照在弓着的背上 */
    const q = RD(31), G = (x, y, a, b, r, s) => Math.exp(-pow((x - a) / r, 2) - pow((y - b) / s, 2)), nz = (x, y) => .5 * sin(x * .021 + y * .083) + .3 * sin(x * .047 - y * .13 + 2) + .2 * sin(x * .11 + y * .31);
    /* 墙和地：暗红打底，上头密密的黑线，边上长短不齐 */
    c.fillStyle = red; for (let y = Y0; y < Y1 - 3; y += 2.6) { const a = X0 + pow(q(), 2) * 6, b = X1 - pow(q(), 2) * 6; c.fillRect(a, y, b - a, 2.8); }
    const lt = (x, y) => .3 * G(x, y, 84, -120, 80, 84) + .52 * G(x, y, -34, -206, 50, 40) + .2 * G(x, y, -92, -96, 56, 60) + .3 * S(-8, 6, y) * G(x, y, -40, 10, 120, 20);
    engr(c, [X0 - 3, Y0 + 1, X1 + 3, Y1 - 3], 2.6, 0, (x, y) => K(.86 + .2 * nz(x * 1.6, y * 2.2) - lt(x, y) * 1.15) * S(X0 - 3, X0 + 3, x + nz(y * 9, y * 5) * 5) * S(X1 + 3, X1 - 3, x + nz(y * 7, -y * 6) * 5), ink, 3, .3); c.fillStyle = ink; c.fillRect(X0 + 1, Y0 - 1.6, X1 - X0 - 3, 4); c.fillRect(X0 + 2, Y1 - 3.6, X1 - X0 - 3, 3.4);
    engr(c, [X0 + 6, Y0 + 3, X1 - 6, Y1 - 4], 3.4, -.62, (x, y) => K(.6 - lt(x, y) * 1.5 + .3 * nz(y, x)) * S(X0 + 4, X0 + 40, x) * S(X1 - 4, X1 - 40, x) * S(6, -6, y), ink, 5, .5);
    engr(c, [X0 + 8, Y0 + 3, X1 - 8, -4], 3.9, .74, (x, y) => K(.5 * S(40, 150, abs(x)) + .3 * S(-190, -250, y) - lt(x, y) * .8), ink, 5, .5);
    line(c, [[X0 + 8, -5], [X1 - 8, -8]], 1.2, ink); brush(c, bz([-104, 9], [-40, 1], [70, -4], [150, 6]), t => 8 * pow(sin(PI * t), .8), ink);
    /* 链子：一个正着一个侧着，两条都从身后出来，扯到上头两个角 */
    const chain = (a, b, sag, z) => { const l = hypot(b[0] - a[0], b[1] - a[1]), n = round(l / (z * 1.42)), at = t => [Q(a[0], b[0], t), Q(a[1], b[1], t) + sag * 4 * t * (1 - t)]; for (let k = 0; k < 2; k++) for (let i = 0; i <= n; i++) { if (i % 2 !== k) continue; const t = i / n, p = at(t), r = at(t + .01), an = atan2(r[1] - p[1], r[0] - p[0]); c.save(); c.translate(...p); c.rotate(an + (k ? 0 : .05 * sin(i * 2.3)));
        if (k) { const e = P(`M${-z * 1.02} 0C${-z * 1.02} ${-z * .3} ${-z * .6} ${-z * .26} 0 ${-z * .24}C${z * .6} ${-z * .26} ${z * 1.02} ${-z * .3} ${z * 1.02} 0C${z * 1.02} ${z * .3} ${z * .6} ${z * .26} 0 ${z * .24}C${-z * .6} ${z * .26} ${-z * 1.02} ${z * .3} ${-z * 1.02} 0Z`); fs(c, e, bg, 1.5, ink); brush(c, [[-z * .8, z * .1], [0, z * .13], [z * .8, z * .1]], () => z * .07, ink); }
        else { c.beginPath(); c.ellipse(0, 0, z * 1.04, z * .62, 0, 0, T2); c.lineWidth = z * .5 + 2.4; c.strokeStyle = ink; c.stroke(); c.lineWidth = z * .42; c.strokeStyle = bg; c.stroke(); brush(c, bz([-z * .9, z * .46], [-z * .4, z * .82], [z * .4, z * .82], [z * .9, z * .46], 10), s => z * .09 * sin(PI * s), ink); brush(c, bz([-z * .7, -z * .36], [-z * .3, -z * .5], [z * .3, -z * .5], [z * .7, -z * .36], 8), s => z * .06 * sin(PI * s), ink); }
        c.restore(); } };
    c.save(); c.beginPath(); c.rect(X0 + 1, Y0, X1 - X0 - 2, Y1 - Y0); c.clip(); chain([-48, -181], [X0 - 6, Y0 - 6], 4, 10.5); chain([26, -108], [X1 + 5, Y0 - 8], 7, 10.5); c.restore();
    /* 一块形状：先垫白，再排线，最后勾边 */
    const part = (d, fn, w = 1.1, edge) => { const p = typeof d === 'string' ? P(d) : d; fs(c, p, bg); if (fn) clip(c, p, () => fn(p)); if (w) fs(c, p, 0, w, ink); return p; };
    const fold = (x, y, a, b, e, f, w, k) => { const L = hypot(e - a, f - b), ux = (e - a) / L, uy = (f - b) / L, t = ((x - a) * ux + (y - b) * uy) / L, d = (x - a) * -uy + (y - b) * ux; if (t < -.15 || t > 1.15 || abs(d) > w * 3) return 0; return k * (Math.exp(-pow((d - w * .5) / w, 2)) - .75 * Math.exp(-pow((d + w * .7) / w, 2))) * S(-.15, .2, t) * S(1.15, .75, t); };
    const crease = (a, b, e, f, w) => brush(c, bz(a, b, e, f), t => w * sin(PI * (.05 + t * .9)), ink);
    /* 远处那条腿、那只脚 */
    part('M-42 -120C-57 -117 -63 -105 -62 -90C-62 -68 -68 -50 -75 -33L-55 -28C-46 -48 -32 -70 -22 -92Z', () => engr(c, [-78, -122, -20, -24], 2.1, .2, (x, y) => K(.34 + .56 * S(-64, -40, x + (y + 70) * -.24)), ink, 2.2, .3));
    const foot = (k) => { part('M-46 -27C-50 -19 -60 -14 -73 -10C-83 -7.6 -90 -6.6 -93 -2.6C-94 1.6 -90 4 -85 4.2L-42 4.6C-30 5.4 -20 4.6 -16.6 -1C-14.6 -7 -19 -14 -24 -25Z', () => engr(c, [-96, -28, -12, 8], 1.9, .12, (x, y) => K(k + .7 * S(-7, 5, y + (x + 50) * .04) + .3 * S(-34, -18, x)), ink, 2, .2)); for (let i = 0; i < 5; i++) { const X = -90 + i * 4.8, Y = -.9 + i * .95, r = 3.5 - i * .3, l = 7 - i * .7; c.save(); c.translate(X, Y); c.rotate(.1 + i * .05); const t = P(`M${l} ${-r * .9}C${l * .3} ${-r * 1.15} ${-r * .7} ${-r * 1.1} ${-r * 1.1} ${-r * .1}C${-r * 1.1} ${r * .9} ${l * .2} ${r * 1.1} ${l} ${r * .9}`); fs(c, t, bg); clip(c, t, () => engr(c, [-r, -r, l, r * 1.2], 1.5, 0, (x, y) => k * .8 + .7 * S(0, r, y), ink, 1.4)); fs(c, t, 0, .85, ink); line(c, bz([-r * .95, r * .1], [-r * .8, -r * .7], [-r * .1, -r * .8], [r * .3, -r * .5], 5), .5, ink); c.restore(); } for (let i = 0; i < 3; i++) crease([-76 + i * 5, -5 + i * .4], [-70 + i * 5, -8], [-62 + i * 5, -11], [-54 + i * 4, -14], .35); crease([-32, -12], [-31, -6.6], [-26.6, -5.8], [-24.6, -9.4], .55); crease([-41, -20], [-40, -15], [-37, -10.6], [-33, -8], .4); };
    c.save(); c.translate(-31, -7.6); c.scale(.95, .95); foot(.4); c.restore();
    /* 近处的小腿和脚 */
    part('M-31 -76C-33 -58 -39 -42 -46.4 -26L-24.6 -22C-14 -34 -1 -48 -1 -72Z', () => { engr(c, [-50, -78, 2, -18], 2, .16, (x, y) => K(.02 + .85 * S(-26, -4, x + (y + 50) * -.34) + .22 * S(-34, -46, x + (y + 50) * -.3) * S(-70, -30, y)), ink, 2, .25); }); foot(.02);
    /* 大腿和裤腿：裤腿在小腿上撕得一条一条 */
    const thigh = 'M104 -34C98 -70 70 -94 44 -106C24 -115 8 -131 -12 -131C-29 -131 -38 -118 -36 -101C-35 -90 -35 -80 -37.4 -66L-33 -57.6L-29.4 -67L-25 -53L-20.4 -66L-16 -58.6L-11 -69.4L-6.6 -54L-1.6 -66.6L3.6 -61C3 -71 6 -78 12 -80C28 -72 40 -52 52 -30C60 -14 76 -3 92 -5C102 -9 107 -20 104 -34Z';
    part(thigh, () => { const sh = (x, y) => { const e = (y + 104) - (x - 20) * .52; return K(.03 + .8 * S(17, 44, e) * S(-10, 14, x) + .7 * S(-20, 6, x) * S(-104, -78, y) * S(22, 0, x) + .5 * S(-26, -38, x) + .34 * S(80, 106, x) + fold(x, y, -8, -124, 30, -84, 6, .5) + fold(x, y, -24, -118, -12, -70, 5, .5) + fold(x, y, 26, -106, 58, -62, 6, .5) + fold(x, y, -32, -100, -28, -64, 3.4, .5)); }; engr(c, [-40, -134, 108, 0], 2.2, -.95, sh, ink, 2.4, .5); engr(c, [-40, -134, 108, 0], 2.7, .5, (x, y) => .7 * (sh(x, y) - .42), ink, 2.4, .4); }, 1.3);
    crease([-10, -126], [6, -116], [20, -100], [30, -82], .95); crease([-26, -120], [-22, -104], [-18, -88], [-16, -68], .9); crease([24, -108], [40, -96], [50, -80], [56, -62], 1); crease([-32, -110], [-30, -96], [-28, -82], [-28, -68], .7); crease([8, -80], [0, -86], [-8, -88], [-16, -86], 1.1); crease([4, -92], [-2, -94], [-8, -94], [-14, -92], .6);
    { /* 膝盖上磨破的一块 */ const d = P('M-21 -122L-14.6 -125L-9 -121.4L-3.6 -122L-4 -115.4L-7.8 -112L-13 -113.4L-18.6 -110.6L-19 -116.4Z'); fs(c, d, bg); clip(c, d, () => engr(c, [-23, -127, -2, -109], 1.6, .4, (x, y) => .2 + .5 * S(-122, -110, y), ink, 1.5)); fs(c, d, 0, .8, ink); for (const [a, b] of [[[-18, -110], [-19.6, -105]], [[-8, -112], [-6, -107.4]], [[-3.6, -120], [1, -119]]]) line(c, [a, b], .6, ink); }
    /* 脖子、后背和衬衫 */
    part('M-14 -202C-4 -208 10 -208 20 -203L12 -178L-14 -172Z', () => engr(c, [-16, -210, 22, -170], 1.9, 1.1, (x, y) => K(.2 + .5 * S(-200, -182, y)), ink, 2));
    const shirt = 'M2 -193L8 -203L14 -199L22 -205.6C36 -205 52 -198 66 -185C84 -168 98 -142 105 -113C109 -94 111 -76 109 -58L105 -48L101.6 -55L95 -38L88 -50L80 -41L72 -54.6L63 -50L54 -66L46 -66L38 -82L30 -84L22 -98C8 -104 -2 -114 -8 -130C-14 -148 -12 -172 -4 -186Z';
    part(shirt, () => { const sp = crp([[16, -204], [44, -200], [68, -184], [88, -156], [101, -122], [108, -88], [109, -50]], 8), sq = crp([[-8, -176], [-12, -158], [-10, -136], [0, -114], [16, -100], [34, -84], [64, -50]], 8), at = (l, t) => { const u = K(t) * (l.length - 1), i = min(l.length - 2, floor(u)), f = u - i; return [Q(l[i][0], l[i + 1][0], f), Q(l[i][1], l[i + 1][1], f)]; };
      const m = (u, v) => { const a = at(sp, v), b = at(sq, v), z = sin(PI * u) * 9; return [Q(a[0], b[0], u) + z * .35, Q(a[1], b[1], u) + z]; };
      const sh = (x, y) => fold(x, y, 40, -188, 30, -120, 7, .52) + fold(x, y, 62, -176, 62, -104, 7, .5) + fold(x, y, 82, -152, 88, -78, 6, .5) + fold(x, y, 30, -168, 78, -128, 5, .34) + fold(x, y, 40, -110, 92, -92, 6, .46) + fold(x, y, 46, -90, 98, -72, 5, .46) + fold(x, y, 14, -190, 6, -140, 6, .4);
      flow(c, 74, 40, m, (u, v) => { const [x, y] = m(u, v); return K(.7 * S(.34, .95, u) + .16 * S(.72, 1, v) + sh(x, y) - .05 * nz(x * 3, y * 3), 0, .92); }, ink); engr(c, [-14, -206, 112, -36], 2.7, -.5, (x, y) => { const u = K((104 - x - (y + 120) * -.32) / 118); return K(.62 * S(.5, .95, u) + .8 * sh(x, y) - .12); }, ink, 2.4, .4); }, 1.2);
    for (const [a, b, e, f, w] of [[[42, -192], [40, -168], [36, -146], [28, -122], 1.1], [[64, -178], [68, -154], [66, -126], [60, -104], 1.15], [[84, -152], [92, -128], [94, -102], [88, -78], 1.05], [[36, -106], [54, -100], [74, -94], [94, -94], 1.05], [[42, -88], [60, -80], [80, -74], [101, -74], .95], [[18, -194], [14, -176], [8, -160], [4, -142], .8], [[52, -74], [62, -68], [74, -64], [84, -62], .6]]) crease(a, b, e, f, w);
    { /* 背上撕开的一道口子：长长一道缝，露出一点皮肉，几根没断的线 */ const d = P('M71 -166C76 -164 80 -159 83 -152L86.4 -149L86 -143C90 -134 92 -126 92.6 -118C88 -124 84 -130 81 -137L77.6 -139L78 -146C76 -153 73 -160 71 -166Z'); fs(c, d, bg); clip(c, d, () => { engr(c, [68, -168, 95, -116], 1.6, .4, (x, y) => .24 + .5 * S(76, 90, x + (y + 140) * -.4), ink, 1.6); line(c, [[78, -138], [78, -146], [71, -166], [83, -152]], 2.4, ink); }); fs(c, d, 0, .9, ink); for (const [a, b] of [[[76.4, -155], [82, -155.4]], [[81.6, -137.6], [87.6, -140]], [[85, -131], [90, -133]]]) line(c, [a, b], .8, bg); crease([92.6, -118], [94.4, -112], [95, -106], [94, -98], .6); crease([71, -166], [68, -171], [64, -175], [60, -178], .5); }
    /* 头：低着，看不见脸，只有一头乱发往前披；露一只耳朵 */
    part('M-4 -186C-10 -196 -30 -202 -46 -192C-58 -182 -58 -166 -48 -158C-36 -152 -20 -154 -8 -160Z', () => engr(c, [-62, -204, 0, -140], 1.8, .5, () => .8, ink, 2), 1);
    { const R = crp([[8, -193], [-4, -203], [-20, -209], [-36, -207], [-49, -198]], 8), E = crp([[4, -178], [-6, -166], [-14, -158], [-24, -152], [-34, -147], [-46, -144], [-57, -149], [-65, -160]], 6), at = (l, t) => { const u = K(t) * (l.length - 1), i = min(l.length - 2, floor(u)), f = u - i; return [Q(l[i][0], l[i + 1][0], f), Q(l[i][1], l[i + 1][1], f)]; };
      const lock = (t, d, w, col, a0 = 0, a1 = 1) => { const r = at(R, t), e = at(E, t), out = S(.4, 1, t) * 15, p = bz([r[0], r[1]], [r[0] - 7 - out * .9, r[1] + 5 + d * .3], [Q(r[0], e[0], .72) - out + d, Q(r[1], e[1], .6)], [e[0] + d, e[1] + 6 * sin(t * 41) + d * .4], 18), i0 = floor(a0 * 18), i1 = round(a1 * 18); brush(c, p.slice(i0, i1 + 1), z => w * (.35 + .65 * sin(PI * K(z * .8 + .12))) * (1 - .72 * z * z), col); };
      fs(c, P(cr([[6, -192], [-6, -204], [-22, -210], [-39, -208], [-53, -197], [-61, -182], [-62, -166], [-52, -158], [-38, -160], [-26, -166], [-14, -172], [-2, -178]], 1)), ink); for (let i = 0; i < 46; i++) lock(K(i / 45 + (q() - .5) * .03), (q() - .5) * 8, 2.1 + q() * 1.4, ink); for (let i = 0; i < 150; i++) { const t = q(), a = q() * .5, k = .35 + .65 * Math.exp(-pow((t - .62) / .2, 2)); lock(t, (q() - .5) * 8, .16 + .34 * q() * k, bg, a, min(.97, a + .2 + q() * .3)); }
      /* 头顶一圈亮边，把头发从黑底上托出来 */
      const rim = crp([[8, -195], [-5, -206.6], [-22, -212.4], [-39.6, -210.4], [-54.4, -199], [-62.8, -183], [-64.6, -168]], 8); for (let i = 0; i < 40; i++) { const u = q() * .93, n = rim.length - 1, p = rim.slice(floor(u * n), min(n, floor((u + .05 + q() * .1) * n)) + 1), o = q() * 2.6; if (p.length > 2) brush(c, p.map(e => [e[0] + o * .5, e[1] + o]), z => .42 * sin(PI * (.05 + z * .9)), bg); } }
    /* 耳朵 */
    c.save(); c.translate(-15, -170); c.rotate(-.2); c.scale(.84, .84); c.translate(16, 170); fs(c, P('M-13 -180C-18 -183 -24 -179 -23 -172C-22.4 -167 -20 -165 -19 -161C-18 -157.4 -13 -158 -12.6 -162C-12.2 -165 -10 -167 -9.4 -171C-8.8 -175 -10 -178.4 -13 -180Z'), bg, 1.2, ink); line(c, bz([-11.6, -176], [-15, -180], [-20.6, -178], [-20.4, -171.6]), .8, ink); line(c, bz([-20.4, -171.6], [-20, -167.6], [-17.8, -166], [-17.2, -162.4]), .6, ink); fs(c, P('M-12.6 -174C-15.6 -176 -18 -173 -17 -169.4C-16 -166.6 -14 -166.2 -13.2 -168.4C-12.6 -170.2 -11.4 -172.8 -12.6 -174Z'), ink); c.restore();
    /* 近处的胳膊：小臂光着，袖子撕到胳膊肘；手腕上一道铁箍 */
    part('M-22 -98C-34 -95 -46 -99 -52 -111C-59 -124 -68 -139 -76.6 -153L-62 -163C-55 -150 -46 -139 -36 -130C-28 -124 -20 -112 -22 -98Z', () => engr(c, [-80, -166, -16, -92], 1.9, .55, (x, y) => { const d = (x + 48) * .83 + (y + 128) * -.55; return K(.02 + .85 * S(2, 13, -d + 2) * 1 + .14); }, ink, 2, .25), 1.2); crease([-60, -152], [-52, -138], [-44, -126], [-32, -116], .5);
    part('M4 -192C18 -197 34 -192 42 -178C46 -166 40 -150 28 -134C18 -120 8 -108 -3 -98L-6 -90L-12 -97L-17 -87L-22 -98L-30 -92L-31 -103L-38 -106L-34 -116C-26 -128 -18 -140 -12 -154C-8 -166 -6 -182 4 -192Z', () => { const sh = (x, y) => { const d = (x - 6) * .8 + (y + 142) * .6; return K(.02 + .8 * S(6, 24, d) + .3 * S(-14, -24, d) + fold(x, y, 14, -186, 8, -140, 5, .5) + fold(x, y, 28, -172, 10, -118, 5, .4) + fold(x, y, -8, -146, -18, -106, 4, .5)); }; engr(c, [-40, -198, 48, -84], 2.1, .62, sh, ink, 2.2, .45); engr(c, [-40, -198, 48, -84], 2.6, -.85, (x, y) => .75 * (sh(x, y) - .4), ink, 2.2, .4); }, 1.3);
    crease([14, -190], [16, -170], [8, -148], [-4, -128], 1.05); crease([30, -178], [30, -160], [20, -140], [8, -122], .95); crease([0, -170], [-4, -152], [-12, -132], [-22, -112], .8); crease([-14, -116], [-6, -114], [2, -114], [8, -118], .8); crease([-20, -106], [-12, -104], [-6, -104], [0, -106], .65);
    /* 两只手：十指扣着，外头那只手的四根指头搭在手背上 */
    c.save(); c.translate(-70, -158); c.scale(.9, .9); c.translate(70, 158); const hand = 'M-62 -163C-56 -168 -54.6 -178 -58 -187C-61 -194 -68 -199.6 -75 -200C-84 -200.4 -93 -196 -96.4 -188C-98.4 -181 -95 -172 -88.6 -164C-85 -159.6 -80 -155.6 -76.4 -153.4Z'; part(hand, () => engr(c, [-100, -204, -52, -150], 1.7, .5, (x, y) => K(.02 + .7 * S(-176, -156, y + (x + 76) * -.5) + .3 * S(-64, -55, x)), ink, 1.8), 1.3);
    for (let i = 0; i < 4; i++) { const X = -90.6 + i * 8.2, Y = -192.4 - sin((i + .6) / 4 * PI) * 5.4 + i * .8, a = -.42 + i * .1, l = 17 - abs(i - 1.4) * 1.6, w = 4; c.save(); c.translate(X, Y); c.rotate(a); const f = P(`M${-w} -1C${-w} -6.4 ${w} -6.4 ${w} -1L${w * .92} ${l - 3}C${w * .8} ${l + 2} ${-w * .8} ${l + 2} ${-w * .92} ${l - 3}Z`); fs(c, f, bg); clip(c, f, () => engr(c, [-w, -6, w, l + 2], 1.5, 0, (x) => .75 * S(-.4, w, x), ink, 1.2)); fs(c, f, 0, 1.05, ink); line(c, bz([-w * .8, l * .36], [-1, l * .3], [1, l * .3], [w * .8, l * .36], 5), .55, ink); line(c, bz([-w * .7, l * .44], [-1, l * .4], [1, l * .4], [w * .7, l * .44], 5), .4, ink); fs(c, P(`M-1.9 ${l - 3.6}C-1.9 ${l - 5.6} 1.9 ${l - 5.6} 1.9 ${l - 3.6}L1.6 ${l - 1}C1 ${l + .2} -1 ${l + .2} -1.6 ${l - 1}Z`), bg, .55, ink); c.restore(); }
    part('M-60 -186C-55 -188 -51.6 -184 -52.6 -178C-53.6 -170 -58 -164 -63.6 -162.6C-67 -163.4 -66.6 -168 -63.6 -171C-61.6 -175 -62 -181 -60 -186Z', () => engr(c, [-68, -190, -50, -160], 1.5, .3, (x) => .7 * S(-61, -52, x), ink, 1.4), 1.05); line(c, bz([-61.6, -173], [-59.6, -172], [-57.6, -171.6], [-55.4, -172.4]), .5, ink); c.restore();
    const cuff = (x, y, a, r, k) => { c.save(); c.translate(x, y); c.rotate(a); part(`M${-r} ${-k / 2}C${-r * .4} ${k * .16} ${r * .4} ${k * .16} ${r} ${-k / 2}L${r} ${k / 2}C${r * .4} ${k * 1.16} ${-r * .4} ${k * 1.16} ${-r} ${k / 2}Z`, () => { engr(c, [-r, -k, r, k * 1.4], 1.5, 0, X => .06 + .8 * S(r * .05, r, X) + .3 * S(-r * .6, -r, X), ink, 1.4); }, 1.5); c.beginPath(); c.arc(-r * .3, k * .3, 1.25, 0, T2); c.fillStyle = ink; c.fill(); c.restore(); };
    cuff(-69.6, -158, -.56, 10.4, 7.6);
    /* 脚镣：一根横铁棍，两只箍，一头一把锁 */
    c.save(); c.translate(0, -23); cuff(-66.5, -8, .1, 12, 8); part('M-124 -5L22 -1.6L22 5.6L-124 2.4Z', () => engr(c, [-126, -8, 24, 8], 1.7, .023, (x, y) => .92 * S(-1.4, 3.6, y - (x + 50) * .023), ink, 3), 1.5); for (const X of [-124, 22]) { c.beginPath(); c.arc(X, X < 0 ? -1.4 : 2, 6, 0, T2); c.fillStyle = bg; c.fill(); c.lineWidth = 1.5; c.strokeStyle = ink; c.stroke(); brush(c, bz([X - 3, 3 + (X > 0 ? 2 : 0)], [X, 5 + (X > 0 ? 2 : 0)], [X + 4, 3.4 + (X > 0 ? 2 : 0)], [X + 4.4, -1 + (X > 0 ? 2 : 0)], 8), t => 1.1 * sin(PI * t), ink); } cuff(-35, -1.6, .06, 13.4, 9.4); c.restore();
  }
  TAG.zhen('w-the-prisoner', {
    w: 8.6, y: [4.2, 15.2], glass: '#14150f', cap: { col: '#141313', mat: 'satin' }, back: '#e0d6bd', fonts: ['Mrs Saint Delafield'],
    draw(c, w, h, L, U) {
      const ink = '#17110e', bg = '#efe6cf', x = w / 2; U.paper(c, w, h, bg, 1);
      c.save(); c.translate(x + 4, 286); qiutu(c, ink, '#f4ecd8', '#741d17', [-162, -272, 154, 18]); c.restore();
      tx(c, 'The Prisoner', x - 4, 373, 'Mrs Saint Delafield', 74, { col: ink, fit: w - 66 });
      U.t(c, L.vin, 34, 402, 'cin', 15, { w: 600, tr: .12, a: 'l', col: ink }); U.t(c, 'RED BLEND', L.vin ? x - 16 : 34, 402, 'cin', 13, { w: 600, tr: .17, a: L.vin ? 'c' : 'l', col: ink }); U.t(c, 'CALIFORNIA', w - 34, 402, 'cin', 10, { w: 600, tr: .1, a: 'r', col: ink });
      U.rule(c, 34, w - 34, 410, .8, ink); U.t(c, 'THE PRISONER WINE COMPANY', x - 22, 422, 'gar', 7.8, { w: 600, tr: .1, col: ink }); U.t(c, '750 ML', 34, 422, 'gar', 7.6, { w: 600, tr: .06, a: 'l', col: ink }); U.t(c, 'ALC. 15.2% BY VOL.', w - 34, 422, 'gar', 7.6, { w: 600, tr: .06, a: 'r', col: ink });
    },
    bawo: 5,
    shuo: '黑红相间的底子、一个缩成一团的白色人影、白链子、脚镣、花体的酒名、黑瓶帽，有文字描述可依。真标印的是戈雅的《小囚徒》，这里没有照着描，人的姿势是自己重新画的，跟真标一比看得出不同。字的位置和大小是猜的。',
    src: [['VinePair：囚徒的来历', 'https://vinepair.com/articles/prisoner-wine-red-blend-history/'], ['囚徒酒庄官网：2024 年份（只看到搜索摘要里的图片说明）', 'https://theprisonerwinecompany.com/products/2024-the-prisoner-red-blend'], ['维基百科：戈雅的囚徒组画', 'https://en.wikipedia.org/wiki/The_Prisoners_(Goya)']],
  });

  /* ---------- 赤足：大红的竖标；两个 O 扣在一起的 BAREFOOT 在最上头，底下一个竖长方框，框里上头正中一只溅了墨点的光脚印 ---------- */
  function jiaoyin(c, col, bg, seed) {
    /* 右脚踩出来的印子，脚尖朝上，原点在脚心偏上。边是毛的，不是描出来的 */
    const q = RD(seed), bian = [], rough = (p, k, zhi) => { const l = crp(p, 9, 1), n = l.length; l.forEach((a, i) => { const b = l[(i + 1) % n], z = l[(i + n - 1) % n], dx = b[0] - z[0], dy = b[1] - z[1], m = hypot(dx, dy) || 1, X = dy / m, Y = -dx / m; if (zhi ? (X * a[0] + Y * (a[1] + 44)) / hypot(a[0], a[1] + 44) > .55 : a[1] > -40) bian.push([a[0], a[1], X, Y, zhi]); }); return P(l.map((a, i) => { const b = l[(i + 1) % n], z = l[(i + n - 1) % n], dx = b[0] - z[0], dy = b[1] - z[1], m = hypot(dx, dy) || 1, d = (sin(i * .9 + seed) * .35 + sin(i * 2.3) * .3 + (q() - .5) * 1.1) * k; return `${i ? 'L' : 'M'}${(a[0] + dy / m * d).toFixed(2)} ${(a[1] - dx / m * d).toFixed(2)}`; }).join('') + 'Z'); };
    const sole = rough([[4, -56], [19, -51], [30.4, -39], [35, -23], [33.4, -5], [30, 13], [27.6, 30], [27, 46], [25, 61], [17, 73], [4, 77.4], [-9, 73.6], [-16.6, 62], [-16, 48], [-9.4, 35], [-4, 22], [-4.6, 9], [-12, -3], [-24.4, -12.6], [-33.4, -25], [-34.4, -41], [-25.6, -54], [-10, -58.4]], .55);
    const toes = [[-22.6, -76.6, 12.4, 15.6, -.1], [-1, -79.6, 7.6, 10, .06], [13.4, -74, 6.8, 9, .2], [25, -64.4, 6.2, 8.2, .36], [34, -51.4, 5.8, 7.3, .55]], T = toes.map(([x, y, a, b, r], j) => { const o = []; for (let i = 0; i < 12; i++) { const t = i / 12 * T2, X = cos(t) * a * (sin(t) > 0 ? .86 : 1), Y = sin(t) * b * (sin(t) > 0 && !j ? 1.12 : 1); o.push([x + X * cos(r) - Y * sin(r), y + X * sin(r) + Y * cos(r)]); } return rough(o, .42, 1); });
    /* 溅开的墨点：从脚印边上往外飞，离得越近越多越大，大点子往外拖个尾巴。太靠上、靠下的不要，免得碰到框和字 */
    const fei = k => { let b = bian[floor(q() * bian.length)]; for (let i = 0; i < 4 && b[4] && q() < .72; i++) b = bian[floor(q() * bian.length)]; const t = (q() - .5) * 1.1, X = b[2] * cos(t) - b[3] * sin(t), Y = b[2] * sin(t) + b[3] * cos(t); return [b[0] + X * k, b[1] + Y * k, X, Y]; }, hao = (x, y, r) => y + r < 93 && y + x * .06 - r > -101;
    c.fillStyle = col; c.beginPath(); for (let i = 0; i < 620; i++) { const d = pow(q(), 2.1), [x, y, X, Y] = fei(2 + d * 54), r = .26 + pow(q(), 6) * 2.3 * (1.15 - d), e = 1 + q() * .5; if (!hao(x, y, r)) continue; const a = atan2(Y, X); c.moveTo(x + cos(a) * r * e, y + sin(a) * r * e); c.ellipse(x, y, r * e, r, a, 0, T2); } c.fill();
    for (let i = 0; i < 40; i++) { const k = .2 + q() * .8, [x, y, X, Y] = fei(2 + q() * 9), l = (4 + q() * 13) * k, r = .75 + k * 1.6, ex = x + X * l, ey = y + Y * l; if (!hao(ex, ey, r * 1.2) || !hao(x, y, r)) continue; brush(c, [[x, y], [Q(x, ex, .5), Q(y, ey, .5)], [ex, ey]], t => .15 + r * .55 * t * t, col); c.beginPath(); c.ellipse(ex, ey, r * 1.15, r * .9, atan2(Y, X), 0, T2); c.fillStyle = col; c.fill(); }
    fs(c, sole, col); for (const p of T) fs(c, p, col);
    /* 印子里没沾匀的地方：前掌、后跟当中实，边上和脚弓一片碎白点；几道干笔 */
    const all = new Path2D(); all.addPath(sole); T.forEach(p => all.addPath(p)); clip(c, all, () => {
      const thin = (x, y) => { const b = S(.62, 1.02, hypot((x + 1) / 34, (y + 27) / 30)), e = S(.6, 1.02, hypot((x - 5) / 21, (y - 56) / 23)), m = y < -58 ? .16 : min(b, e); return K(.05 + .6 * m + .12 * sin(x * .31 + y * .17) * sin(y * .23)); };
      stip(c, [-36, -96, 40, 80], 5200, 5, thin, bg, .55); stip(c, [-36, -96, 40, 80], 520, 8, (x, y) => thin(x, y) * .8, bg, 1.15);
      c.fillStyle = bg; c.beginPath(); for (let i = 0; i < 120; i++) { const x = -32 + q() * 66, y = -52 + q() * 128, k = thin(x, y); if (q() > k * 1.3) continue; const l = 3 + q() * 7, b = (q() - .5) * 1.6; swell(c, bz([x, y], [x + b, y + l * .3], [x + b, y + l * .7], [x, y + l], 6), t => .42 * sin(PI * (.05 + t * .9))); } c.fill(); });
  }
  /* 手写体的 BAREFOOT，W 是总宽，字高 44/252 的比例 */
  function guangjiao(c, x, y, W, col, bg) {
    c.save(); c.translate(x - W / 2, y); c.scale(W / 257, W / 257); const w0 = 3.9, st = (p, k = 1) => { const l = p.length > 2 ? crp(p, 9) : [p[0], [Q(p[0][0], p[1][0], .5) + .4, Q(p[0][1], p[1][1], .5)], p[1]], f = t => w0 * k * (1 + .1 * sin(t * 5 + p[0][0])); brush(c, l, f, col); c.fillStyle = col; for (const [q, t] of [[l[0], 0], [l[l.length - 1], 1]]) { c.beginPath(); c.arc(q[0], q[1], f(t), 0, T2); c.fill(); } };
    const G = { B: [28, [[4, -43], [3, -1]], [[3, -42], [15, -43], [23, -38], [22, -28], [14, -23], [5, -22.6]], [[5, -22.6], [18, -23], [27, -16], [25, -5], [14, 0], [3, -.6]]], A: [30, [[2, 0], [14.6, -44]], [[14.6, -44], [28, 0]], [[7, -14], [23.6, -14.6]]], R: [29, [[4, -43], [3, 0]], [[3, -42], [16, -43.4], [24.6, -37], [23, -27], [14, -21.6], [5, -21]], [[13, -21.6], [27.6, 0]]], E: [24.6, [[4, -43], [3, -1]], [[3.6, -42], [21, -43]], [[4, -22], [18, -23]], [[3, -1], [22.4, -2]]], F: [22, [[4, -43], [3, 0]], [[3.6, -42], [22, -43]], [[4, -21.6], [18.6, -22.8]]], T: [29, [[1, -42], [28, -43.4]], [[14.6, -42], [14, 0]]] };
    let q = 0; for (const l of 'BAREF') { c.save(); c.translate(q, (l === 'A' || l === 'E' ? .8 : -.6)); c.rotate(l === 'R' ? .012 : l === 'E' ? -.014 : 0); G[l].slice(1).forEach(p => st(p)); c.restore(); q += G[l][0] + 5.6; }
    /* 两个 O 像链环一样扣住：一处左压右，一处右压左 */
    const R = (X, a0, a1, w, k) => { c.beginPath(); c.ellipse(X, -21.6, 17, 20.6, .05, a0, a1); c.lineWidth = w; c.strokeStyle = k; c.stroke(); }, x1 = q + 18, x2 = x1 + 22.4; R(x1, 0, T2, w0 * 2, col); R(x2, 0, T2, w0 * 2 + 4, bg); R(x2, 0, T2, w0 * 2, col); R(x1, -.15, 1.35, w0 * 2 + 4, bg); R(x1, -.32, 1.5, w0 * 2, col); q = x2 + 17 + 6.4;
    c.save(); c.translate(q, 0); G.T.slice(1).forEach(p => st(p)); c.restore(); c.restore();
  }
  TAG.zhen('w-barefoot-cabernet', {
    w: 8.2, y: [4.2, 15.8], glass: '#1d2615', cap: { col: '#9c1a26', mat: 'satin' }, back: '#ece2d2', fonts: [],
    draw(c, w, h, L, U) {
      const hot = '#c91f30', deep = '#a91525', cr0 = '#fbf3e3', x = w / 2; c.fillStyle = hot; c.fillRect(0, 0, w, h);
      guangjiao(c, x - 1, 72, w - 38, cr0, hot); U.t(c, '®', w - 13, 32, 'jos', 8, { w: 600, col: cr0 });
      /* 竖长方框 */
      const bx = 34, by = 92, bw = w - 68, bh = h - 92 - 34; c.fillStyle = lg(c, 0, by, 0, by + bh, '#b81a2b', deep, '#97101f'); c.fillRect(bx, by, bw, bh); U.frame(c, bx, by, bw, bh, 2.6, cr0);
      c.save(); c.beginPath(); c.rect(bx + 3, by + 3, bw - 6, 204); c.clip(); c.translate(x - 1, by + 108); c.rotate(.06); jiaoyin(c, cr0, '#ae1828', 23); c.restore();
      tx(c, 'CABERNET', x, 328, 'Josefin Sans', 31, { w: 700, tr: .07, col: cr0, fit: bw - 44 }); tx(c, 'SAUVIGNON', x, 356, 'Josefin Sans', 31, { w: 700, tr: .04, col: cr0, fit: bw - 44 });
      U.t(c, 'CALIFORNIA', x, 376, 'jos', 11.6, { w: 600, tr: .34, col: cr0 }); U.rule(c, x - 74, x + 74, 384, .8, cr0);
      U.t(c, 'RASPBERRY  &  BLACKBERRY JAM', x, 399, 'jos', 10.6, { w: 600, tr: .1, col: '#ffd9b0', fit: bw - 34 }); U.t(c, L.vin, x, 417, 'jos', 12, { w: 600, tr: .2, col: cr0 });
      U.t(c, '750 ML', bx, h - 15, 'jos', 8, { w: 600, tr: .06, a: 'l', col: cr0 }); U.t(c, 'ALC. 13% BY VOL.', w - bx, h - 15, 'jos', 8, { w: 600, tr: .06, a: 'r', col: cr0 });
    },
    bawo: 5,
    shuo: '照 2025 年换的新标画的：两个 O 扣在一起的 BAREFOOT 在上头，底下一个竖长方框，框里上头正中一只溅开点子的脚印，赤霞珠用大红色，这些有文字描述可依。脚印和字的大小、框里几行字怎么排、瓶帽颜色，是猜的。换标以前的老样子没画。',
    src: [['美国商标登记 99345075（赤足新标）', 'https://www.trademarkelite.com/trademark/trademark-detail/99345075/BAREFOOT'], ['赤足官网：新包装', 'https://www.barefootwine.com/new-look.html'], ['Marketing Dive：赤足换标', 'https://www.marketingdive.com/news/how-barefoot-wine-stepping-up-marketing-meet-new-evolving-drinkers/803357/']],
  });

  /* ---------- 佳慕：奶黄的纸，正中一片绿葡萄叶，花体的 Cabernet Sauvignon ---------- */
  function putaoye(c, R, g1, g2, g3, hi) {
    /* 原点在叶柄连着叶子的地方，叶尖朝上。五个裂片，边上大大小小的锯齿 */
    const LB = [[0, 1, 2.3, .95], [-.95, .92, 2.42, .9], [.95, .92, 2.42, .9], [-1.98, .73, 2.02, .82], [1.98, .73, 2.02, .82]], dir = a => [sin(a), -cos(a)], A = 2.86, wall = [[-.475, .475], [-1.465, -.475], [.475, 1.465], [-A - .1, -1.465], [1.465, A + .1]];
    const rad = a => { let m = .4, id = 0, best = 9; for (const [i, [t, l, k, p]] of LB.entries()) { const d = (a - t) * k / 2 * 1.42; if (abs(d) < PI / 2) m = max(m, l * pow(cos(d), p * .8)); if (abs(a - t) < best) { best = abs(a - t); id = i; } } const f = best / .118, n = round(f), u = abs(f - n) * 2, big = [1.25, .6, .95][n % 3] * (1 + .18 * sin(id * 5 + n * 2.3)); return m * (.925 + .125 * big * pow(1 - u, 1.05)); };
    const o = [], N = 900; for (let i = 0; i <= N; i++) { const a = Q(-A, A, i / N), r = R * rad(a); o.push([sin(a) * r, -cos(a) * r]); }
    const leaf = P('M0 0L' + o.map(p => p[0].toFixed(2) + ' ' + p[1].toFixed(2)).join('L') + 'Z'); fs(c, leaf, rg(c, -R * .3, -R * .55, R * .08, R * 1.35, g2, mix(g2, g1, .55), g1));
    /* 每条主脉管自己那一片。侧脉斜着奔向锯齿，两道侧脉当中的叶肉鼓起来：靠上一道脉那边亮，往下越来越暗 */
    clip(c, leaf, () => { const q = RD(11); for (const [vi, [t, l]] of LB.entries()) { const d = dir(t), n = [-d[1], d[0]], L = R * l, W = wall[vi], a0 = dir(W[0]), a1 = dir(W[1]), am = dir((W[0] + W[1]) / 2), F = R * 2.4, wedge = P(`M0 0L${a0[0] * F} ${a0[1] * F}L${am[0] * F * 1.6} ${am[1] * F * 1.6}L${a1[0] * F} ${a1[1] * F}Z`), nn = 8;
      const rib = (u, s, m0 = 12) => { const X = d[0] * L * u, Y = d[1] * L * u, m = R * (.86 - .52 * u), at = (e, g) => [X + d[0] * m * e + n[0] * s * m * g, Y + d[1] * m * e + n[1] * s * m * g]; return bz(at(0, 0), at(.24, .2), at(.52, .46), at(.72, .84), m0); };
      clip(c, wedge, () => { for (const s of [-1, 1]) { c.fillStyle = g3; c.beginPath(); for (let i = 0; i < nn; i++) for (let k = 1; k < 9; k++) { const f = k / 9, w = (s > 0 ? .5 : .4) * (.1 + 1.1 * pow(1 - f, 1.5)) * (vi === 2 || vi === 4 || (vi === 0 && s > 0) ? 1.12 : .86); swell(c, rib((i + f) / nn * .99, s, 9), z => w * (1 - .35 * z) * (.75 + .25 * sin(z * 9 + i * 2 + k))); } c.fill();
          /* 横着连起来的细脉 */
          c.lineWidth = .3; c.strokeStyle = hi; c.globalAlpha = .55; c.beginPath(); for (let i = 0; i < nn - 1; i++) { const p0 = rib(i / nn * .99, s, 10), p1 = rib((i + 1) / nn * .99, s, 10); for (let k = 2; k < 10; k += 1.6) { const j = floor(k), A0 = p0[j], B0 = p1[max(0, j - 1)], e = (q() - .5) * 2.4; c.moveTo(...A0); c.quadraticCurveTo((A0[0] + B0[0]) / 2 + e, (A0[1] + B0[1]) / 2 + e * .6, ...B0); } } c.stroke(); c.globalAlpha = 1;
          for (let i = 0; i < nn; i++) { const p = rib(i / nn * .99, s, 14); brush(c, p.map(z => [z[0] + .55, z[1] + .6]), z => .62 * (1 - z) + .14, g3); brush(c, p, z => .55 * (1 - .8 * z) + .06, hi); } } }); }
      for (const [t, l] of LB) { const d = dir(t), n = [-d[1], d[0]], L = R * l, k = t * .04, p = bz([0, 0], [d[0] * L * .3 + n[0] * L * k, d[1] * L * .3 + n[1] * L * k], [d[0] * L * .7 + n[0] * L * k, d[1] * L * .7 + n[1] * L * k], [d[0] * L, d[1] * L], 16); brush(c, p.map(z => [z[0] + 1, z[1] + .9]), z => 1.65 * (1 - z) + .2, g3); brush(c, p, z => 1.45 * pow(1 - z, .8) + .14, hi); }
      c.lineWidth = 2.6; c.globalAlpha = .28; c.strokeStyle = g3; c.stroke(leaf); c.globalAlpha = 1; });
    line(c, [...o, [0, 0], o[0]], .95, g3);
    /* 叶柄和一根卷须 */
    const pe = bz([0, -2], [2, R * .28], [R * .08, R * .46], [R * .3, R * .62], 16); brush(c, pe, t => 2 - .3 * t + (t > .9 ? (t - .9) * 9 : 0), g3); brush(c, pe, t => 1.1 - .3 * t + (t > .9 ? (t - .9) * 7 : 0), '#a9bd70'); const cx = -R * .3, cy = R * .7, r0 = R * .13, td = bz([R * .1, R * .4], [R * .0, R * .6], [-R * .16, cy - r0], [cx, cy - r0], 14); for (let i = 1; i <= 46; i++) { const t = i / 46, a = -PI / 2 - t * PI * 3.5, r = r0 * (1 - .8 * t); td.push([cx + cos(a) * r - t * 1.5, cy + sin(a) * r]); } brush(c, td, t => .95 - .6 * t, g3);
  }
  TAG.zhen('w-caymus-napa-cabernet', {
    w: 9.2, y: [4.4, 14], glass: '#1a2214', cap: { col: '#4a1420', mat: 'satin' }, foil: '#b08d3e', back: '#e6dcc2', fonts: ['Goudy Bookletter 1911'],
    draw(c, w, h, L, U) {
      const ink = '#2b211a', au = '#b08d3e', x = w / 2; U.paper(c, w, h, '#f5ecd3', .8); U.frame(c, 8, 8, w - 16, h - 16, 1.6, au); U.frame(c, 12, 12, w - 24, h - 24, .5, ink);
      tx(c, 'CAYMUS', x + 4, 66, 'Goudy Bookletter 1911', 56, { tr: .16, col: ink, fit: w - 70 }); U.rule(c, 36, x - 78, 81.4, .7, au); U.rule(c, x + 78, w - 36, 81.4, .7, au); tx(c, 'VINEYARDS', x, 86, 'Goudy Bookletter 1911', 14.6, { tr: .34, col: ink });
      c.save(); c.translate(x, 191); putaoye(c, 90, '#4a7a33', '#8fb457', '#24421b', '#d6e3ae'); c.restore();
      U.t(c, L.vin, x + 118, 176, 'gar', 25, { w: 600, tr: .08, col: ink }); U.t(c, 'NAPA', x - 121, L.vin ? 168 : 176, 'gar', 14.4, { w: 600, tr: .24, col: ink }); U.t(c, 'VALLEY', L.vin ? x - 121 : x + 121, L.vin ? 184 : 176, 'gar', 14.4, { w: 600, tr: .15, col: ink });
      U.t(c, 'Cabernet Sauvignon', x, 299, 'scr', 37, { col: ink, fit: w - 72 });
      U.rule(c, x - 26, x + 26, 313, .8, au); U.t(c, 'Dedicated to Agriculture', x, 330, 'gar', 13, { w: 500, i: 1, tr: .03, col: ink }); U.t(c, 'PRODUCED & BOTTLED BY CAYMUS VINEYARDS, RUTHERFORD, CALIFORNIA', x, 348, 'gar', 7.4, { w: 600, tr: .1, col: ink, fit: w - 56 }); U.t(c, '750 ML', 26, 361, 'gar', 7.8, { w: 600, tr: .06, a: 'l', col: ink }); U.t(c, 'ALC. 14.6% BY VOL.', w - 26, 361, 'gar', 7.8, { w: 600, tr: .06, a: 'r', col: ink });
    },
    bawo: 4,
    shuo: '奶黄的底、醒目的绿葡萄叶、花体的 Cabernet Sauvignon、一句 Dedicated to Agriculture，有文字描述可依。叶子和字各摆在哪儿、CAYMUS 用什么字、双线框、瓶帽颜色，是猜的。2022 年份有五十周年的纪念标，带大红的 50，这里画的是平常那张。',
    src: [['Wooden Cork 酒铺的图片说明（只看到搜索摘要）', 'https://woodencork.com/collections/red-wine/products/caymus-vineyards-napa-valley-cabernet-sauvignon']],
  });

  /* ---------- 亚皮思红：黑底，一个花体大 A，四面红色卷草缠着；底下白字 APOTHIC、红字 RED，再往下另贴一条窄标 ---------- */
  /* 一根弯得越来越紧的线（回旋曲线）：从正中往两头走，k(s) 是弯多少。两头自己卷成涡，铁艺和花体字都是这么弯的 */
  const clo = (x, y, a, L, k, n = 60) => { const go = d => { let X = x, Y = y, A = a, o = []; const ds = L / 2 / n; for (let i = 1; i <= n; i++) { const s = d * (i - .5) / n; A += d * k(s) * ds; X += d * cos(A) * ds; Y += d * sin(A) * ds; o.push([X, Y]); } return o; }; return [...go(-1).reverse(), [x, y], ...go(1)]; };
  function juancao(c, x, y, a, L, q, col, w, lf = 1) {
    /* q：[左头, 右头] 各转过多少弧度，正负是往哪边卷；一正一负是 S 形，同号是 C 形 */
    const p = clo(x, y, a, L, s => (s < 0 ? q[0] : q[1]) * (.16 + 2.69 * pow(abs(s), 2.2)) * 2 / L, 90), n = p.length - 1; brush(c, p, t => w * (.12 + .88 * pow(sin(PI * t), .8)), col); for (const e of [p[0], p[n]]) { c.beginPath(); c.arc(e[0], e[1], w * .82, 0, T2); c.fillStyle = col; c.fill(); }
    /* 叶子：贴着茎往外翻 */
    if (lf) for (const [t, m] of [[.14, 1], [.22, 1], [.31, 1], [.41, -1], [.59, -1], [.69, 1], [.78, 1], [.86, 1]]) { const i = round(t * n), A = p[i], B = p[i + 1], dx = B[0] - A[0], dy = B[1] - A[1], l = hypot(dx, dy), tx0 = dx / l * (t < .5 ? -1 : 1), ty0 = dy / l * (t < .5 ? -1 : 1), sd = -(t < .5 ? q[0] : -q[1]) > 0 ? 1 : -1, ox = -dy / l * sd * m, oy = dx / l * sd * m, z = w * (m > 0 ? 3.1 : 2.2) * lf; brush(c, bz(A, [A[0] + ox * z * .5 + tx0 * z * .1, A[1] + oy * z * .5 + ty0 * z * .1], [A[0] + ox * z * .95 + tx0 * z * .5, A[1] + oy * z * .95 + ty0 * z * .5], [A[0] + ox * z * .62 + tx0 * z * 1.5, A[1] + oy * z * .62 + ty0 * z * 1.5], 10), v => w * .74 * sin(PI * (.16 + v * .83)), col); }
  }
  function huaA(c, col, hi, bg) {
    /* 大写 A：左边一笔从左下的涡里起，细着上去；右边一笔从左上的涡里起，过顶、变粗、下来再往右卷；中间一道波浪 */
    const ES = (x, y, r, a0, turn, n = 26) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, R = r * (.2 + .8 * t), a = a0 + turn * t; o.push([x + cos(a) * R, y + sin(a) * R]); } return o; };
    /* 按长度匀着取点，粗细才好控制 */
    const even = (p, n) => { const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const o = []; for (let j = 0, i = 1; j <= n; j++) { const d = j / n * L[L.length - 1]; while (i < L.length - 1 && L[i] < d) i++; const f = (d - L[i - 1]) / (L[i] - L[i - 1] || 1); o.push([Q(p[i - 1][0], p[i][0], f), Q(p[i - 1][1], p[i][1], f)]); } return o; };
    const l = even([...ES(-78, 66, 15.5, 0, -1.5 * PI, 60), ...bz([-78, 81.5], [-58, 81], [-46, 44], [-35, 6], 30), ...bz([-35, 6], [-25, -28], [-15, -60], [-5, -94], 30)], 130), tail = []; for (let i = 0; i <= 60; i++) { const t = i / 60, q = 17.5 * (1 - .8 * t), a = PI * .9 - PI * 2 * t; tail.push([72.5 + cos(a) * q + 4 * t, 67 + sin(a) * q]); }
    const r = even([...ES(-40, -104, 16, PI * .2, PI * 1.3, 60), ...bz([-40, -120], [-16, -120], [-6, -104], [4, -76], 30), ...bz([4, -76], [20, -26], [37, 26], tail[0], 40), ...tail], 180), bar = even([...ES(-58, 12, 8, PI * .6, PI * .95, 20), ...bz([-56, 4.2], [-40, 4], [-32, 24], [-12, 13], 30), ...bz([-12, 13], [4, 4], [18, 14], [42, 20], 30), ...bz([42, 20], [60, 22], [62, 4], [50, 3], 20)], 90);
    const fl = t => 1.7 + 5 * pow(sin(PI * K(.06 + t * .8)), 1.1), fr = t => 1.8 + 4.6 * S(.02, .22, t) + 7.2 * Math.exp(-pow((t - .53) / .19, 2)) - 3.6 * S(.8, 1, t), fb = t => 1 + 3 * sin(PI * t);
    const all = (k, g) => { brush(c, l, t => fl(t) + k, g); brush(c, r, t => fr(t) + k, g); brush(c, bar, t => fb(t) + k, g); for (const [q, z] of [[l[0], 3.6], [r[0], 3.6], [r[r.length - 1], 3.8], [bar[0], 2.3], [bar[bar.length - 1], 2.3]]) { c.beginPath(); c.arc(q[0], q[1], z + k, 0, T2); c.fillStyle = g; c.fill(); } };
    all(5, bg); all(0, col);
    /* 笔画里头刻的亮线、粗笔上一串小菱形 */
    const cutl = (p, a, b, w, dx = 0) => brush(c, p.slice(round(a * (p.length - 1)), round(b * (p.length - 1))).map(q => [q[0] + dx, q[1]]), t => w * sin(PI * (.04 + t * .92)), hi); cutl(l, .08, .95, 1); cutl(r, .05, .33, 1.05); cutl(r, .32, .76, 1.15, -4.6); cutl(r, .79, .97, 1.05); cutl(bar, .14, .84, .7); c.fillStyle = bg; const N = r.length - 1; for (let i = 0; i < 17; i++) { const t = Q(.37, .72, i / 16), q = r[round(t * N)], z = 2.1 * sin(PI * (i + 1) / 18); c.beginPath(); c.moveTo(q[0] + 2.6, q[1] - z * 1.5); c.lineTo(q[0] + 2.6 + z, q[1]); c.lineTo(q[0] + 2.6, q[1] + z * 1.5); c.lineTo(q[0] + 2.6 - z, q[1]); c.closePath(); c.fill(); }
  }
  TAG.zhen('w-apothic-red', {
    w: 9, y: [6.3, 16.1], glass: '#0f120b', cap: { col: '#8e1420', mat: 'satin' }, back: '#1c1717', fonts: ['Metamorphous'],
    draw(c, w, h, L, U) {
      const bg = '#121012', red = '#c0202b', dk = '#7c121b', x = w / 2; c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = rg(c, x, 150, 10, 210, '#2a0c10', '#1a0c0f', bg); c.fillRect(0, 0, w, h); U.frame(c, 7, 7, w - 14, h - 14, 1.6, dk); U.frame(c, 11, 11, w - 22, h - 22, .5, red);
      /* 卷草：左右对称，外圈暗红、里圈亮红 */
      c.save(); c.beginPath(); c.rect(12, 12, w - 24, h - 24); c.clip(); c.translate(x, 150);
      for (const m of [-1, 1]) { c.save(); c.scale(m, 1);
        for (const [X, Y, a, L0, q, w0] of [[110, -8, 1.56, 290, [7, -7], 3], [90, -106, .1, 290, [7, 7], 2.7], [94, 116, -.12, 290, [-7, -7], 2.7]]) juancao(c, X, Y, a, L0, q, dk, w0);
        for (const [X, Y, a, L0, q, w0] of [[104, -66, 1.9, 240, [-7, 7], 3], [101, 47, 1.24, 226, [7, -7], 3], [157, -6, 1.57, 124, [7, 7], 1.9], [116, -116, .06, 128, [7, 7], 2], [120, 116, 0, 146, [7, 7], 2.1], [40, 127, .1, 150, [7, -7], 2], [62, -98, 1.4, 138, [7, -7], 2]]) juancao(c, X, Y, a, L0, q, red, w0); c.restore(); }
      c.save(); c.translate(1, 18); c.scale(1.1, 1.1); huaA(c, lg(c, -60, -120, 70, 90, '#ee3a3f', '#c81e2a', '#a01420'), '#ffd9cf', '#140a0c'); c.restore(); c.restore();
      const g = lg(c, 0, 288, 0, 312, 'rgba(18,16,18,0)', bg); c.fillStyle = g; c.fillRect(12, 288, w - 24, 26); c.fillStyle = bg; c.fillRect(12, 312, w - 24, h - 324);
      tx(c, 'APOTHIC', x + 2, 345, 'Metamorphous', 48, { tr: .07, col: '#f6f1ea', fit: w - 62 }); tx(c, 'RED', x + 4, 372, 'Metamorphous', 22, { tr: .36, col: red }); U.rule(c, 40, x - 52, 364, 1, dk); U.rule(c, x + 54, w - 40, 364, 1, dk);
    },
    more: [{ id: 'tiao', w: 9, y: [4.3, 5.9], draw(c, w, h, L, U) { const bg = '#121012', red = '#c0202b', x = w / 2; c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = '#8e1420'; c.fillRect(0, 0, w, 3); c.fillRect(0, h - 3, w, 3); U.t(c, L.vin, 24, 29, 'cin', 15, { w: 600, tr: .06, a: 'l', col: red }); U.t(c, 'WINEMAKER’S BLEND', L.vin ? x - 12 : 24, 29, 'cin', 12.8, { w: 600, tr: .1, a: L.vin ? 'c' : 'l', col: '#f6f1ea' }); U.t(c, 'CALIFORNIA', w - 24, 29, 'cin', 9.4, { w: 600, tr: .12, a: 'r', col: red }); U.rule(c, 24, w - 24, 38.4, .7, '#7c121b'); U.t(c, '750 ML', 24, 52, 'gar', 7.4, { w: 600, tr: .06, a: 'l', col: '#d8cfc4' }); U.t(c, 'APOTHIC WINES, MODESTO, CA', x, 52, 'gar', 7, { w: 600, tr: .12, col: '#d8cfc4' }); U.t(c, 'ALC. 13.1% BY VOL.', w - 24, 52, 'gar', 7.4, { w: 600, tr: .06, a: 'r', col: '#d8cfc4' }); } }],
    bawo: 5,
    shuo: '黑底、大大的花体 A、缠着的红卷草、白字 APOTHIC、红字 RED、红瓶帽、底下另贴一条窄标，有文字描述可依。A 和卷草的具体样子、字体、窄标上的字怎么排，是自己定的。',
    src: [['Roger O. Green 博客（引了商标登记的原文）', 'https://rogerogreen.com/2015/03/23'], ['about-drinks：2020 年底换的新标', 'https://www.about-drinks.com/apothic-wine-samtige-kalifornier-ab-sofort-mit-neuem-label/']],
  });
})();

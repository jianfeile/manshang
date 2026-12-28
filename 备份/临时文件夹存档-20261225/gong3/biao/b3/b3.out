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
      const tip = r0 - 1.5, val = r0 * .335, face = (a, s) => { const b = a + s * PI / 8, k = .5 + .5 * cos(a + s * PI / 2 - (-PI * .72)), g = c.createLinearGradient(0, 0, cos(a) * tip, sin(a) * tip); const A = mix('#8a621c', '#fbe9b0', pow(k, .9)), B = mix('#b48434', '#fff3c9', pow(k, .8)); g.addColorStop(0, B); g.addColorStop(.45, A); g.addColorStop(1, B); c.beginPath(); c.moveTo(0, 0); c.lineTo(cos(b) * val, sin(b) * val); c.lineTo(cos(a) * tip, sin(a) * tip); c.closePath(); c.fillStyle = g; c.fill(); };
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

  /* 安东尼家的家徽：盾上半截菱格、下半截金；顶上一顶侯爵冠，左右各一个带翅膀、拖着尾巴的女子扶着盾，底下飘带写家训。s 是盾宽 */
  function antinori(c, x, y, s, ink, au, lz = ink) {
    const bg = '#fbf7ea'; c.save(); c.translate(x, y); c.scale(s / 40, s / 40); c.lineJoin = c.lineCap = 'round';
    for (const m of [-1, 1]) { c.save(); c.scale(m, 1);
      /* 翅膀：四根羽毛往外张 */
      for (const [a, l, w] of [[.62, 13, 4], [.2, 16.5, 4.4], [-.22, 18.5, 4.4], [-.64, 18.5, 4.2]]) { c.save(); c.translate(28.4, 15.4); c.rotate(a); const p = P(`M-1 -1.4C${l * .3} ${-w * .62} ${l * .8} ${-w * .7} ${l} -2.6C${l * .9} ${w * .5} ${l * .3} ${w * .62} -1 1.4Z`); fs(c, p, au, .6, ink); line(c, [[1, 0], [l * .72, -.7]], .4, ink); c.restore(); }
      /* 身子连着尾巴，尾巴往外打个卷 */
      const t = crp([[27.4, 11], [25.6, 17], [24.6, 24], [25.4, 31], [29.4, 37.4], [35.6, 38.6], [38.6, 34.2], [36, 30.4], [33, 32.2]], 8), f = u => u < .2 ? Q(2.4, 3.1, u / .2) : u < .36 ? Q(3.1, 2.7, (u - .2) / .16) : Q(2.7, .5, pow((u - .36) / .64, .8)); brush(c, t, u => f(u) + .55, ink); brush(c, t, f, au); for (let i = 26; i < 56; i += 4) { const q = t[i], e = t[i + 1], g = atan2(e[1] - q[1], e[0] - q[0]) + PI / 2, r = f(i / (t.length - 1)) * .8; line(c, [[q[0] - cos(g) * r, q[1] - sin(g) * r], [q[0] + cos(g) * r, q[1] + sin(g) * r]], .4, ink); }
      /* 胳膊扶着盾边，脑袋和发髻 */
      const h = bz([26.6, 13.6], [24.4, 15.6], [22.8, 14.6], [20.6, 12.4], 8); brush(c, h, () => 1.7, ink); brush(c, h, () => 1.1, au); c.beginPath(); c.ellipse(27.6, 6.6, 2.9, 3.3, 0, 0, T2); c.fillStyle = bg; c.fill(); c.lineWidth = .7; c.strokeStyle = ink; c.stroke(); brush(c, bz([25.2, 4.2], [27, 2.4], [30.6, 3], [31, 8.4]), u => 1.5 * sin(PI * (.2 + u * .7)), ink); c.restore(); }
    const sh = P('M-20 0H20V24C20 38 9 44 0 49C-9 44 -20 38 -20 24Z'); fs(c, sh, bg); clip(c, sh, () => { const a = 8, b = 12; c.fillStyle = lz; c.beginPath(); for (let j = -1; j < 3; j++) for (let i = -3; i <= 3; i++) { const X = i * a, Y = j * b; c.moveTo(X, Y); c.lineTo(X + a / 2, Y + b / 2); c.lineTo(X, Y + b); c.lineTo(X - a / 2, Y + b / 2); c.closePath(); } c.fill(); c.fillStyle = au; c.fillRect(-20, 24, 40, 26); c.lineWidth = 1.1; c.strokeStyle = ink; c.beginPath(); c.moveTo(-20, 24); c.lineTo(20, 24); c.stroke(); }); fs(c, sh, 0, 1.4, ink);
    /* 冠 */
    const cw = P('M-15 -3.5C-6 -5.6 6 -5.6 15 -3.5L16 -9C6 -11.6 -6 -11.6 -16 -9Z'); fs(c, cw, au, .8, ink); for (const [q, r] of [[-15, -.32], [0, 0], [15, .32]]) { c.save(); c.translate(q, -10 - (q ? 0 : 1)); c.rotate(r); fs(c, P('M-1.2 0C-1.6 -2.4 -4.6 -2.2 -4.4 -4.6C-3.2 -5.4 -2 -4.8 -1.4 -4.2C-2.6 -6.6 -1 -8.6 0 -9.4C1 -8.6 2.6 -6.6 1.4 -4.2C2 -4.8 3.2 -5.4 4.4 -4.6C4.6 -2.2 1.6 -2.4 1.2 0Z'), au, .7, ink); c.restore(); } for (const q of [-7.6, 7.6]) for (const [a, b] of [[-2, 0], [2, 0], [0, -3.2]]) { c.beginPath(); c.arc(q + a, -13.2 + b, 1.7, 0, T2); c.fillStyle = bg; c.fill(); c.lineWidth = .7; c.strokeStyle = ink; c.stroke(); }
    /* 飘带 */
    const rb = P('M-31 50C-18 60 18 60 31 50L31 58.5C18 68.5 -18 68.5 -31 58.5Z'); for (const m of [-1, 1]) { c.save(); c.scale(m, 1); fs(c, P('M31 51L24 55L24 62L31 58.5Z'), au, .7, ink); fs(c, P('M27 49.5L38 44.5L36 49.5L40 53L28 58.4Z'), bg, .8, ink); c.restore(); } fs(c, rb, bg, .9, ink); arcT(c, 'TE DUCE PROFICIO', 0, -9.5, 73.6, PI / 2, '600 6.4px "Cormorant Garamond"', { col: ink, tr: .5, down: 1 });
    c.restore();
  }

  /* ---------- 天娜：白纸黑字，名字拉得很开，纸脚升起半个金太阳 ---------- */
  TAG.zhen('w-tignanello', {
    w: 8.8, y: [4.2, 15], glass: '#1f2c18', cap: { col: '#1b1916', mat: 'satin' }, foil: '#c9962e', back: '#ece8dd', fonts: ['Bodoni Moda:wght@500;700', 'Herr Von Muellerhoff'],
    draw(c, w, h, L, U) {
      const ink = '#1d1a17', sun = '#d79a1f', x = w / 2; U.paper(c, w, h, '#f9f6ee', .5);
      antinori(c, x, 33, 28, ink, '#cf9a30');
      U.t(c, 'MARCHESI ANTINORI', x, 97, 'gar', 9.6, { w: 600, tr: .3, col: ink });
      tx(c, 'TIGNANELLO', x, 141, 'Bodoni Moda', 44, { w: 500, tr: .075, col: ink, fit: w - 44 });
      U.t(c, 'Dalle viti dell’antico vigneto Tignanello,', x, 162, 'gar', 11.6, { w: 500, i: 1, col: ink }); U.t(c, 'nel cuore del Chianti Classico', x, 175, 'gar', 11.6, { w: 500, i: 1, col: ink });
      U.t(c, L.vin, x, 203, 'gar', 26, { w: 500, tr: .16, col: ink });
      c.save(); c.translate(x + 6, 239); c.rotate(-.05); tx(c, 'Niccolò Antinori', 0, 0, 'Herr Von Muellerhoff', 32, { col: '#4a3524' }); c.restore();
      /* 太阳：半个圆盘，外头两圈光芒，长短错开 */
      const y = h - 42, r = 46; c.save(); c.beginPath(); c.rect(0, 0, w, y); c.clip(); c.fillStyle = sun; c.beginPath(); for (let i = 0; i <= 64; i++) { const a = PI + i / 64 * PI, long = i % 2 === 0, r1 = long ? 130 : 100, d = PI / 64 * (long ? .42 : .36), r0 = r + 5.5; c.moveTo(x + cos(a - d) * r0, y + sin(a - d) * r0); c.lineTo(x + cos(a) * r1, y + sin(a) * r1); c.lineTo(x + cos(a + d) * r0, y + sin(a + d) * r0); c.closePath(); } c.fill();
      c.beginPath(); c.arc(x, y, r, 0, T2); c.fillStyle = sun; c.fill(); c.restore();
      U.rule(c, 24, w - 24, y + 1.2, 1, sun);
      U.t(c, 'TOSCANA', x, h - 25, 'gar', 12.4, { w: 600, tr: .3, col: ink }); U.t(c, 'INDICAZIONE GEOGRAFICA TIPICA', x, h - 14, 'gar', 7.8, { w: 600, tr: .2, col: ink }); U.t(c, '750 ml ℮', 24, h - 14, 'gar', 8, { w: 600, a: 'l', col: ink }); U.t(c, '14% vol', w - 24, h - 14, 'gar', 8, { w: 600, a: 'r', col: ink });
    },
    bawo: 5,
    shuo: '白底黑字、家徽、老侯爵 Niccolò 的签名、纸脚半个金太阳，有文字描述可依。太阳画成多少道光、字怎么排、那两行斜体小字的原文、黑瓶帽，是猜的；家徽是照文字说的盾、冠、两个带翅膀的女子画的，画得很简。',
    src: [['安东尼官网：Tignanello（柯波拉 1974 年设计）', 'https://www.antinori.it/en/vino/tignanello-en/'], ['Ferretti 杂志：天娜酒标上有什么', 'https://ferrettigroup.com/portals/4/protagonist/133/files/basic-html/page95.html'], ['Linkiesta：天娜五十年', 'https://www.linkiesta.it/2024/06/50-anni-di-tignanello-il-vino-che-ha-cambiato-le-sorti-del-chianti-classico/'], ['美国商标登记 88785810（安东尼的家徽，只看到搜索摘要）', 'https://trademark.justia.com/887/85/cantinetta-antinori-te-duce-88785810.html']],
  });

  /* ---------- 索拉雅：一张名片的样子，家徽、花体的家名，当中 SOLAIA 六个大字 ---------- */
  TAG.zhen('w-solaia', {
    w: 9.2, y: [4.8, 13.6], glass: '#1f2c18', cap: { col: '#1b1916', mat: 'satin' }, foil: '#c39a3f', back: '#ece8dd', fonts: ['Libre Caslon Display', 'Petit Formal Script'],
    draw(c, w, h, L, U) {
      const ink = '#1c1a1c', x = w / 2, au = '#c39a3f'; U.paper(c, w, h, '#fbf9f2', .4);
      antinori(c, x, 46, 40, ink, au, '#24396f');
      tx(c, 'SOLAIA', x + 6, 176, 'Libre Caslon Display', 72, { tr: .13, col: ink, fit: w - 58 });
      U.rule(c, x - 122, x - 34, 201, .7, au); U.rule(c, x + 34, x + 122, 201, .7, au); U.t(c, L.vin, x, 208, 'gar', 23, { w: 500, tr: .1, col: ink }); if (!L.vin) U.rule(c, x - 34, x + 34, 201, .7, au);
      tx(c, 'Marchesi Antinori', x, 247, 'Petit Formal Script', 22, { col: ink }); U.t(c, 'FIRENZE', x, 262, 'gar', 9, { w: 600, tr: .34, col: ink });
      U.t(c, 'TOSCANA', x, h - 47, 'gar', 13, { w: 600, tr: .3, col: ink }); U.t(c, 'INDICAZIONE GEOGRAFICA TIPICA', x, h - 35, 'gar', 8.6, { w: 600, tr: .19, col: ink });
      U.t(c, 'IMBOTTIGLIATO ALL’ORIGINE · ITALIA', x, h - 18, 'gar', 7.6, { w: 600, tr: .15, col: ink }); U.t(c, '750 ml ℮', 24, h - 18, 'gar', 8, { w: 600, a: 'l', col: ink }); U.t(c, '14% vol', w - 24, h - 18, 'gar', 8, { w: 600, a: 'r', col: ink });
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
      c.font = '700 103px "Bodoni Moda",Georgia,serif'; c.fillStyle = '#fbf9f2'; c.textAlign = 'left'; { const g = [...'GAJA'], gap = [2, 9, 3], ws = g.map(q => c.measureText(q).width), W = ws.reduce((a, b) => a + b, 0) + 14; let q = x - W / 2; g.forEach((l, i) => { c.fillText(l, q, k * .5 + 36); q += ws[i] + (gap[i] || 0); }); }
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
        /* 中间一根细杆 */
        c.fillRect(0, -.9, len, 1.8); c.fillStyle = bei; c.fillRect(0, -.25, len, .5);
        for (let i = 0; i < n; i++) { const X = (i + .5) * u, d = i % 2 ? -1 : 1;
          /* 花：五瓣，瓣上几道细纹 */
          c.save(); c.translate(i * u + u * (i % 2 ? 0 : 0), 0); c.restore();
          c.save(); c.translate(X - u / 2, 5.6 * (i % 2 ? -1 : 1)); if (i) { for (const s of [-1, 1]) { for (const [a, l] of [[.25, 11], [-.45, 9]]) { const p = bz([0, 0], [s * l * .4, d * a * 6 - 2 * d], [s * l * .8, d * a * 10], [s * l, d * (a * 12 + 1)], 8); brush(c, p, t => 1.9 * sin(PI * pow(t, .7)), ink); line(c, p.slice(1, 7), .4, bei); } }
            for (let k = 0; k < 5; k++) { c.save(); c.rotate(k * T2 / 5 + (d > 0 ? PI / 2 : -PI / 2)); const pe = P('M0 0C1.4 -3 5.4 -3.4 6.2 0C5.4 3.4 1.4 3 0 0Z'); fs(c, pe, bei, .75, ink); c.lineWidth = .4; c.beginPath(); c.moveTo(1.4, 0); c.lineTo(4.4, 0); c.moveTo(1.6, -.8); c.lineTo(3.8, -1.5); c.moveTo(1.6, .8); c.lineTo(3.8, 1.5); c.stroke(); c.restore(); } c.beginPath(); c.arc(0, 0, 1.6, 0, T2); c.fillStyle = ink; c.fill(); c.beginPath(); c.arc(0, 0, .6, 0, T2); c.fillStyle = bei; c.fill(); } c.restore();
          /* 飘带翻一面 */
          const p = []; for (let k = 0; k <= 16; k++) { const q = i * u + k / 16 * u; p.push([q, Y(q)]); } const wd = t => 1 + 3.1 * pow(sin(PI * t), .8); c.beginPath(); swell(c, p, t => wd(t) + .7); c.fillStyle = ink; c.fill(); c.beginPath(); swell(c, p, wd); c.fillStyle = i % 2 ? '#cbb185' : bei; c.fill();
          c.lineWidth = .5; c.strokeStyle = ink; for (const s of i % 2 ? [-.6, -.3, 0, .3, .6] : [-.55, .55]) { const q = p.map((z, k) => { const t = k / 16; return [z[0] + s * wd(t) * .45, z[1] + s * wd(t) * .9]; }); line(c, q.slice(2, 15), .45, ink); } }
        /* 上下两边一排小点 */
        c.fillStyle = ink; c.beginPath(); for (let X = 3; X < len; X += 5.5) for (const s of [-1, 1]) { c.moveTo(X + .8, s * 12.4); c.arc(X, s * 12.4, .8, 0, T2); } c.fill(); };
      const side = [[b, b / 2 + 2, 0, w - 2 * b], [w - b / 2 - 2, b, PI / 2, h - 2 * b], [w - b, h - b / 2 - 2, PI, w - 2 * b], [b / 2 + 2, h - b, -PI / 2, h - 2 * b]]; for (const [X, Y, a, len] of side) { c.save(); c.translate(X, Y); c.rotate(a); band(len); c.restore(); }
      /* 四角：方块里一朵大花 */
      for (const [X, Y] of [[b / 2 + 2, b / 2 + 2], [w - b / 2 - 2, b / 2 + 2], [w - b / 2 - 2, h - b / 2 - 2], [b / 2 + 2, h - b / 2 - 2]]) { c.save(); c.translate(X, Y); c.fillStyle = bei; c.fillRect(-15, -15, 30, 30); U.frame(c, -13.4, -13.4, 26.8, 26.8, 1.1, ink); for (let k = 0; k < 8; k++) { c.save(); c.rotate(k * PI / 4); fs(c, P('M0 0C2 -4.6 9.6 -4.4 11 0C9.6 4.4 2 4.6 0 0Z'), k % 2 ? '#cbb185' : bei, .8, ink); c.lineWidth = .4; c.beginPath(); for (const s of [-1.5, 0, 1.5]) { c.moveTo(3, s * .5); c.lineTo(8.4, s); } c.stroke(); c.restore(); } c.beginPath(); c.arc(0, 0, 3.1, 0, T2); fs(c, P('')); c.fillStyle = ink; c.fill(); c.beginPath(); c.arc(0, 0, 1.4, 0, T2); c.fillStyle = bei; c.fill(); c.restore(); }
      U.frame(c, 3.4, 3.4, w - 6.8, h - 6.8, 2.2, ink); U.frame(c, 6.6, 6.6, w - 13.2, h - 13.2, .6, ink); c.fillStyle = tan; c.fillRect(b + 1, b + 1, w - 2 * b - 2, h - 2 * b - 2); U.frame(c, b, b, w - 2 * b, h - 2 * b, 2, ink); U.frame(c, b + 5.5, b + 5.5, w - 2 * b - 11, h - 2 * b - 11, 1.5, red);
      tx(c, 'MASSETO', x, 98, 'IM Fell Double Pica SC', 50, { tr: .09, col: ink, fit: w - 2 * b - 44 });
      /* 蜡封 */
      c.save(); c.translate(x, 178); const r = RD(41), R = 47, edge = []; for (let i = 0; i < 26; i++) { const a = i / 26 * T2, k = R + (r() - .5) * 6 + 2.4 * sin(a * 3 + 1); edge.push([cos(a) * k, sin(a) * k]); } const E = P(cr(edge, 1)); c.save(); c.translate(1.6, 2.6); c.globalAlpha = .28; c.fillStyle = '#5a3a20'; c.fill(E); c.restore(); c.fillStyle = rg(c, -14, -18, 4, 62, '#cf4030', '#b02a1e', '#7d1710'); c.fill(E); c.lineWidth = 1; c.strokeStyle = '#6a120c'; c.stroke(E);
      clip(c, E, () => { c.globalAlpha = .55; c.lineWidth = 2; c.strokeStyle = '#ec7a66'; c.beginPath(); c.arc(0, 0, R - 1.5, PI * 1.02, PI * 1.62); c.stroke(); c.globalAlpha = 1; }); c.beginPath(); c.arc(0, 0, 35, 0, T2); c.fillStyle = rg(c, 10, 14, 4, 46, '#bd3325', '#9a2118'); c.fill(); c.lineWidth = 1.8; c.strokeStyle = '#6d130d'; c.beginPath(); c.arc(0, 0, 35, PI * .9, PI * 1.9); c.stroke(); c.strokeStyle = '#e06a55'; c.lineWidth = 1.2; c.beginPath(); c.arc(0, 0, 35.4, -PI * .1, PI * .9); c.stroke(); c.lineWidth = .7; c.strokeStyle = '#74150f'; c.beginPath(); c.arc(0, 0, 31, 0, T2); c.stroke();
      tx(c, 'M', .9, 17.6, 'IM Fell Double Pica', 49, { col: '#e2705c' }); tx(c, 'M', 0, 16.6, 'IM Fell Double Pica', 49, { col: '#38100b' }); c.restore();
      U.t(c, L.vin, x, 266, 'cin', 28, { w: 500, tr: .12, col: ink }); U.rule(c, x - 26, x + 26, 278, .8, red);
      U.t(c, 'TOSCANA', x, 297, 'cin', 14, { w: 600, tr: .2, col: ink }); U.t(c, 'INDICAZIONE GEOGRAFICA TIPICA', x, 309, 'gar', 9, { w: 600, tr: .17, col: ink });
      U.t(c, 'IMBOTTIGLIATO ALL’ORIGINE · BOLGHERI · ITALIA', x, 324, 'gar', 7.4, { w: 600, tr: .1, col: ink }); U.t(c, '750 ml ℮', b + 14, 338, 'gar', 7.6, { w: 600, a: 'l', col: ink }); U.t(c, '15% vol', w - b - 14, 338, 'gar', 7.6, { w: 600, a: 'r', col: ink });
    },
    bawo: 6,
    shuo: '一圈深棕花边、红线框、上头 MASSETO、底下一颗压着 M 的红蜡封，照商标登记的文字画的，有把握。花边的具体花样、蜡封底下几行字怎么排、瓶帽颜色，是猜的。',
    src: [['美国商标登记 79100558（马赛多酒标）', 'https://tsdr.uspto.gov/statusview/sn79100558'], ['同一件登记的转载', 'https://www.trademarkelite.com/trademark/trademark-detail/79100558/MASSETO-M']],
  });

  /* ---------- 麓鹊：米白纸，正中一颗砖红的太阳、十二道火苗，金黄的 LUCE 横在当中 ---------- */
  TAG.zhen('w-luce', {
    w: 9, y: [4.4, 14.6], glass: '#1a2214', cap: { col: '#4a1712', mat: 'satin' }, foil: '#d9a02c', back: '#ebe4d4', fonts: ['Marcellus SC'],
    draw(c, w, h, L, U) {
      const ink = '#3b2116', br = '#a63a22', au = '#dca32d', x = w / 2, y = h * .405; U.paper(c, w, h, '#f7f1e4', .7);
      c.save(); c.translate(x, y); const R = 70;
      /* 火苗：十二道，弯弯扭扭往外窜；中间夹着短的 */
      const fl = (a, r1, w0, bend, wave) => { const p = []; for (let i = 0; i <= 26; i++) { const t = i / 26, r = Q(R - 5, r1, t), q = a + bend * sin(t * PI * wave) * (.4 + .6 * t); p.push([cos(q) * r, sin(q) * r]); } return p; };
      for (let i = 0; i < 12; i++) { const a = i * PI / 6 - PI / 2 + PI / 12, p = fl(a, R + 30 + (i % 3) * 3, 0, i % 2 ? .05 : -.05, 1.4); brush(c, p, t => 5 * pow(1 - t, .9), '#e8bd58'); line(c, p.slice(2, 20), .5, br); }
      for (let i = 0; i < 12; i++) { const a = i * PI / 6 - PI / 2, r1 = R + 60 - (i % 2) * 7 + [0, 4, -3][i % 3] + (i % 6 === 3 ? 17 : 0), p = fl(a, r1, 0, .105, 1.75); brush(c, p, t => 14.5 * pow(1 - t, .85) * (.86 + .14 * cos(t * PI * 3)) + .5, '#8e2f1a'); brush(c, p, t => max(0, 13.4 * pow(1 - t, .85) * (.86 + .14 * cos(t * PI * 3)) - .5), lg(c, cos(a) * R, sin(a) * R, cos(a) * r1, sin(a) * r1, '#c98618', '#e8b638', '#f3d06a')); for (const s of [-.55, -.18, .2, .56]) { const q = p.map((z, k) => { const t = k / 26, wd = 13 * pow(1 - t, .85), n = p[min(26, k + 1)], m = p[max(0, k - 1)], dx = n[0] - m[0], dy = n[1] - m[1], l = hypot(dx, dy); return [z[0] - dy / l * wd * s, z[1] + dx / l * wd * s]; }); line(c, q.slice(3, 20 - abs(s) * 10 | 0), .5, '#a8551c'); } }
      /* 圆盘：砖红底，一圈圈金线，盘边一圈小点 */
      c.beginPath(); c.arc(0, 0, R, 0, T2); c.fillStyle = rg(c, -18, -22, 6, R * 1.2, '#c4553a', br, '#7f2814'); c.fill(); c.lineWidth = 2.4; c.strokeStyle = au; c.stroke(); c.lineWidth = .8; c.strokeStyle = '#7f2814'; c.beginPath(); c.arc(0, 0, R + 1.6, 0, T2); c.stroke();
      c.strokeStyle = '#e2a93c'; for (let i = 0; i < 9; i++) { c.globalAlpha = .34; c.lineWidth = .6; c.beginPath(); c.arc(0, 0, R - 11 - i * 6.4, 0, T2); c.stroke(); } c.globalAlpha = .5; c.lineWidth = .55; c.beginPath(); for (let i = 0; i < 96; i++) { const a = i / 96 * T2; c.moveTo(cos(a) * (R - 10), sin(a) * (R - 10)); c.lineTo(cos(a) * (i % 2 ? 40 : 50), sin(a) * (i % 2 ? 40 : 50)); } c.stroke(); c.globalAlpha = 1; c.fillStyle = '#e8b843'; c.beginPath(); for (let i = 0; i < 60; i++) { const a = i / 60 * T2; c.moveTo(cos(a) * (R - 5.6) + 1.3, sin(a) * (R - 5.6)); c.arc(cos(a) * (R - 5.6), sin(a) * (R - 5.6), 1.3, 0, T2); } c.fill();
      /* 四个字母自己画：直笔两头微微张开 */
      const H = 29, st = (X, y0, y1, k) => `M${X - k - 1.6} ${y0}C${X - k} ${y0 + 7} ${X - k} ${y1 - 7} ${X - k - 1.6} ${y1}H${X + k + 1.6}C${X + k} ${y1 - 7} ${X + k} ${y0 + 7} ${X + k + 1.6} ${y0}Z`; const LT = [P(st(-93, -H, H, 6.2)), P(`M-90 ${H - 9}C-76 ${H - 9.4} -66 ${H - 10} -57 ${H - 15}L-55 ${H}H-98Z`), P(`M-44 ${-H}C-42.6 ${-H + 8} -42.6 0 -42.6 6C-42.6 22 -34 ${H + 1.6} -20.5 ${H + 1.6}C-7 ${H + 1.6} 1.6 22 1.6 6C1.6 0 1.6 ${-H + 8} 3 ${-H}H-12.6C-11.2 ${-H + 8} -11.2 0 -11.2 7C-11.2 15 -14.6 19.4 -20.5 19.4C-26.4 19.4 -29.8 15 -29.8 7C-29.8 0 -29.8 ${-H + 8} -28.4 ${-H}Z`), P(`M53 ${-H + 1}C47 ${-H - 1.6} 42.6 ${-H - 1.8} 39 ${-H - 1.8}C22.6 ${-H - 1.8} 11.6 -17 11.6 0C11.6 17 22.6 ${H + 1.8} 39 ${H + 1.8}C42.6 ${H + 1.8} 47 ${H + 1.6} 53 ${H - 1}L53.6 14.6C49.6 17.6 45.4 19 41.4 19C31.4 19 24.4 11.4 24.4 0C24.4 -11.4 31.4 -19 41.4 -19C45.4 -19 49.6 -17.6 53.6 -14.6Z`), P(st(73, -H, H, 6.2)), P(`M78 ${-H}H103L101.6 ${-H + 13}C96 ${-H + 9.6} 87 ${-H + 9} 78 ${-H + 9}Z`), P(`M78 -5.4C85 -5 92 -5.4 96.4 -8L96.4 8C92 5.4 85 5 78 5.4Z`), P(`M78 ${H - 9}C87 ${H - 9} 97 ${H - 9.6} 103 ${H - 14}L104.4 ${H}H78Z`)];
      c.save(); c.scale(1.12, 1.08); c.translate(-2, 0); c.lineJoin = 'round'; for (const p of LT) fs(c, p, 0, 5.2, '#7f2814'); for (const p of LT) fs(c, p, lg(c, 0, -H, 0, H, '#f7dc83', '#e9b63a', '#d2941f', '#efc65a')); c.lineWidth = 1.7; c.strokeStyle = br; c.beginPath(); c.moveTo(-93, -H + 5); c.lineTo(-93, H - 5); c.lineTo(-64, H - 5.4); c.stroke(); c.beginPath(); c.arc(41.6, 0, 5.4, 0, T2); c.fillStyle = '#efc355'; c.fill(); c.lineWidth = 1.4; c.strokeStyle = '#7f2814'; c.stroke(); c.restore(); c.restore();
      U.t(c, L.vin, x, h - 78, 'cin', 25, { w: 500, tr: .16, col: ink }); U.rule(c, x - 24, x + 24, h - 66, .8, au);
      U.t(c, 'TOSCANA', x, h - 47, 'cin', 13, { w: 600, tr: .26, col: ink }); U.t(c, 'INDICAZIONE GEOGRAFICA TIPICA', x, h - 35, 'gar', 8.8, { w: 600, tr: .18, col: ink }); U.t(c, 'TENUTA LUCE · MONTALCINO · ITALIA', x, h - 19, 'gar', 7.8, { w: 600, tr: .16, col: ink }); U.t(c, '750 ml ℮', 24, h - 19, 'gar', 7.8, { w: 600, a: 'l', col: ink }); U.t(c, '14% vol', w - 24, h - 19, 'gar', 7.8, { w: 600, a: 'r', col: ink });
    },
    bawo: 6,
    shuo: '砖红的太阳、金黄的火苗、横在当中的 LUCE、L 里一道红线、C 里一个黄点，照商标登记的文字画的，有把握。纸的颜色、底下几行字怎么排、瓶帽颜色，是猜的。',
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
    engr(c, box(-152, -124, 152, -40), 2.9, 0, (x, y) => (.12 + .24 * S(-60, -124, y)) * (1 - cloud(x, y)), ink, 3, .25);
    /* 远山两层 */
    const ridge = (pts, foot, sh, gap, ang) => { const top = cr(pts), area = P(top + `L150 ${foot}L-150 ${foot}Z`); fs(c, area, bg); clip(c, area, () => engr(c, box(-150, -72, 150, foot), gap, ang, sh, ink, 3, .3)); brush(c, crp(pts, 8), () => .42, ink); };
    ridge([[-150, -38], [-124, -52], [-98, -50], [-70, -62], [-40, -56], [-8, -66], [30, -58], [64, -70], [98, -58], [124, -56], [150, -42]], -10, (x, y) => .16 + .20 * (.5 + .5 * sin(x * .07 + y * .05)) + .14 * S(0, 60, (x % 47 + 47) % 47), 2.5, -.42);
    ridge([[-150, -22], [-118, -32], [-86, -28], [-50, -38], [0, -34], [52, -40], [90, -30], [120, -34], [150, -20]], 3, (x, y) => .20 + .24 * (.5 + .5 * sin(x * .11 - y * .1)), 2.1, .5);
    /* 屋后的树 */
    leafy(c, [[-62, -40, 17, 11], [-78, -34, 13, 10], [-48, -46, 13, 10]], 11, { ink, bg, n: 240, r: 1.7, lw: .45 }); leafy(c, [[66, -42, 16, 12], [82, -35, 14, 10], [98, -31, 11, 8]], 12, { ink, bg, n: 260, r: 1.7, lw: .45 });
    /* 伞松 */
    for (const [x, y, s] of [[104, -8, 1.05], [-100, -6, .9]]) { c.save(); c.translate(x, y); c.scale(s, s); brush(c, bz([0, 4], [-1, -14], [1.4, -26], [0, -42], 10), t => 1.5 - .8 * t, ink); for (const [a, b] of [[-13, -46], [12, -47], [-5, -50], [5, -51]]) line(c, bz([0, -30], [a * .2, -36], [a * .6, -40], [a, b], 8), .8, ink); leafy(c, [[-12, -49, 12, 5.6], [11, -50, 13, 6], [0, -55, 14, 6]], 21 + s * 10 | 0, { ink, bg, n: 260, r: 1.5, lw: .5 }); c.restore(); }
    /* ---- 屋子 ---- */
    const wall = (p, bx, ang, gap, k) => { fs(c, p, bg); clip(c, p, () => engr(c, bx, gap, ang, (x, y) => typeof k === 'function' ? k(x, y) : k, ink, 3, .12)); fs(c, p, 0, .7, ink); }, tile = (p, bx, k, sk = 0) => { fs(c, p, bg); clip(c, p, () => { engr(c, bx, 1.75, 0, (x, y) => k * (.8 + .3 * sin(x * .3 + y)), ink, 2.5, .15); c.lineWidth = .32; c.strokeStyle = ink; c.beginPath(); for (let x = bx[0]; x < bx[2]; x += 2.1) { c.moveTo(x, bx[3]); c.lineTo(x + sk, bx[1]); } c.stroke(); }); fs(c, p, 0, .8, ink); };
    const win = (x, y, a, b, o = {}) => { c.fillStyle = ink; c.fillRect(x - a / 2, y - b, a, b); c.fillStyle = bg; c.fillRect(x - a / 2 + .7, y - b + .8, a / 2 - .95, b / 2 - 1); c.fillRect(x + .25, y - b + .8, a / 2 - .95, b / 2 - 1); c.fillRect(x - a / 2 + .7, y - b / 2 + .3, a / 2 - .95, b / 2 - .9); c.globalAlpha = .4; c.fillStyle = ink; c.fillRect(x - a / 2, y - b, a, b); c.globalAlpha = 1; if (o.s) for (const m of [-1, 1]) { const X = x + m * (a / 2 + 1.7); c.fillStyle = bg; c.fillRect(X - 1.5, y - b, 3, b); c.lineWidth = .45; c.strokeStyle = ink; c.strokeRect(X - 1.5, y - b, 3, b); c.lineWidth = .4; c.beginPath(); for (let q = 1; q < b; q += 1.15) { c.moveTo(X - 1.5, y - b + q); c.lineTo(X + 1.5, y - b + q); } c.stroke(); } c.fillStyle = ink; c.fillRect(x - a / 2 - 1, y - .1, a + 2, .8); };
    const arch = (x, y, a, b) => { const p = P(`M${x - a / 2} ${y}V${y - b + a / 2}A${a / 2} ${a / 2} 0 0 1 ${x + a / 2} ${y - b + a / 2}V${y}Z`); fs(c, p, ink); clip(c, p, () => { c.fillStyle = bg; c.globalAlpha = .5; c.beginPath(); c.moveTo(x - a / 2, y); c.lineTo(x + a / 2, y); c.lineTo(x - a / 2 + 1, y - b * .42); c.closePath(); c.fill(); c.globalAlpha = 1; }); c.lineWidth = .5; c.strokeStyle = ink; c.beginPath(); c.arc(x, y - b + a / 2, a / 2 + 1.9, PI, 0); c.stroke(); for (let i = 0; i <= 8; i++) { const t = PI + i / 8 * PI; c.beginPath(); c.moveTo(x + cos(t) * (a / 2), y - b + a / 2 + sin(t) * (a / 2)); c.lineTo(x + cos(t) * (a / 2 + 1.9), y - b + a / 2 + sin(t) * (a / 2 + 1.9)); c.stroke(); } };
    /* 左厢 */
    wall(poly([-96, 0], [-96, -27], [-44, -27], [-44, 0]), box(-97, -28, -43, 1), 0, 2.3, .13); tile(poly([-100, -26.5], [-90, -38], [-44, -38], [-44, -26.5]), box(-101, -39, -43, -26), .42, 2); arch(-84, 0, 10, 17); arch(-69, 0, 10, 17); win(-55, -9, 5.6, 9, { s: 1 }); 
    /* 右厢，往里斜 */
    wall(poly([44, -1], [44, -28], [94, -24], [94, -3]), box(43, -29, 95, 0), 0, 1.75, (x, y) => .30 + .1 * S(44, 94, x)); tile(poly([44, -27.5], [44, -39], [86, -34.5], [98, -23.5]), box(43, -40, 99, -22), .56, -2); for (const [x, y, b] of [[56, -1.8, 15], [69, -2, 14.2], [81.5, -2.4, 13.4]]) arch(x, y, 8, b);
    /* 塔楼在主屋后头冒出来 */
    wall(poly([-11, -60], [-11, -86], [8, -86], [8, -60]), box(-12, -87, 9, -59), 0, 2.2, .14); wall(poly([8, -60], [8, -86], [15, -84], [15, -60]), box(7, -87, 16, -59), 0, 1.5, .52); tile(poly([-13.5, -85.5], [-2, -96], [3.6, -96], [9, -85.5]), box(-14, -97, 10, -85), .42, 1.6); tile(poly([9, -85.5], [3.6, -96], [17.6, -83.2]), box(3, -97, 18, -83), .68, -1.5); arch(-5.6, -70, 4.4, 10); arch(2.8, -70, 4.4, 10); line(c, [[.8, -96], [.8, -104]], .7, ink); fs(c, P('M.8 -103.6L7 -101.8L.8 -100Z'), ink);
    /* 主屋 */
    wall(poly([-46, 0], [-46, -48], [28, -48], [28, 0]), box(-47, -49, 29, 1), 0, 2.4, (x, y) => .11 + .22 * S(-41, -48, y)); wall(poly([28, 0], [28, -48], [52, -43], [52, -2.6]), box(27, -49, 53, 1), 0, 1.55, (x, y) => .46 + .16 * S(-38, -48, y)); tile(poly([-51, -47], [-37, -63], [20, -63], [33, -47]), box(-52, -64, 34, -46), .40, 3); tile(poly([33, -47], [20, -63], [32, -61], [57, -41.6]), box(19, -64, 58, -41), .66, -2.4);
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
    c.save(); c.translate(x, y); c.scale(s / 30, s / 30); c.lineJoin = 'round'; fs(c, P('M-13 0C-5 -2.4 5 -2.4 13 0L15.5 -7.6C5.5 -10.6 -5.5 -10.6 -15.5 -7.6Z'), au, .8, ink); for (let i = -4; i <= 4; i++) { c.beginPath(); c.ellipse(i * 3, -4.9 + i * i * .07, i % 2 ? .75 : 1.25, 1.1, 0, 0, T2); c.fillStyle = ink; c.fill(); }
    for (const [q, r, k] of [[-14.6, -.42, .92], [-7.8, -.2, .9], [0, 0, 1.12], [7.8, .2, .9], [14.6, .42, .92]]) { c.save(); c.translate(q, -8.6 - (1 - abs(q) / 15) * 1.6); c.rotate(r); c.scale(k, k); fs(c, P('M-1.3 0C-1.4 -2.6 -4.4 -2 -4.4 -4.6C-3.4 -5.6 -2 -5 -1.3 -4.2C-2.8 -6.8 -1.2 -8.8 0 -9.8C1.2 -8.8 2.8 -6.8 1.3 -4.2C2 -5 3.4 -5.6 4.4 -4.6C4.4 -2 1.4 -2.6 1.3 0Z'), au, .7, ink); c.restore(); } for (const q of [-11.2, -3.9, 3.9, 11.2]) { c.beginPath(); c.arc(q, -12 + abs(q) * .1, 1.5, 0, T2); c.fillStyle = '#fbf8ee'; c.fill(); c.lineWidth = .65; c.strokeStyle = ink; c.stroke(); }
    c.restore();
  }
  TAG.zhen('w-ornellaia', {
    w: 9.2, y: [4.4, 14.2], glass: '#1a2214', cap: { col: '#1c2436', mat: 'satin' }, back: '#ebe7db', fonts: ['Cormorant SC:wght@600'],
    draw(c, w, h, L, U) {
      const ink = '#22305a', bl = '#3b4e6e', gr = '#575d68', x = w / 2, bg = '#faf8f1'; U.paper(c, w, h, bg, .5); U.frame(c, 10, 10, w - 20, h - 20, 2.6, gr); U.frame(c, 15.4, 15.4, w - 30.8, h - 30.8, .6, gr);
      crown(c, x, 49, 33, '#2c313b', '#7b818c');
      tx(c, 'ORNELLAIA', x + 2, 100, 'Cormorant SC', 60, { w: 600, tr: .06, col: ink, fit: w - 66 });
      /* 庄园那幅画，外头一道深灰的框 */
      c.save(); c.translate(x, 233); c.save(); c.beginPath(); c.rect(-146, -118, 292, 153); c.clip(); tenuta(c, bl, bg); c.restore(); U.frame(c, -146, -118, 292, 153, 1.5, gr); c.restore();
      U.t(c, L.vin, x, 297, 'cin', 21, { w: 500, tr: .16, col: ink });
      U.t(c, 'BOLGHERI SUPERIORE', x, 323, 'cin', 14.5, { w: 600, tr: .17, col: ink }); U.t(c, 'DENOMINAZIONE DI ORIGINE CONTROLLATA', x, 336, 'gar', 8.8, { w: 600, tr: .17, col: ink });
      U.rule(c, x - 20, x + 20, 344.5, .7, gr); U.t(c, 'IMBOTTIGLIATO ALL’ORIGINE · BOLGHERI · ITALIA', x, 359, 'gar', 7.8, { w: 600, tr: .14, col: ink }); U.t(c, '750 ml ℮', 28, 359, 'gar', 8, { w: 600, a: 'l', col: ink }); U.t(c, '15% vol', w - 28, 359, 'gar', 8, { w: 600, a: 'r', col: ink });
    },
    bawo: 4,
    shuo: '顶上一顶小冠、底下大写 ORNELLAIA，有登记文字可依。这张标本身长什么样没查到文字，白底、深蓝的字、深灰的冠和框、当中一幅带框的庄园风景，是照同门 Le Volte 的标推的；房子的样子、蓝灰的墨色、字的排法、瓶帽颜色，是自己定的。',
    src: [['美国商标登记 79199741（奥纳亚）', 'https://www.trademarkelite.com/trademark/trademark-detail/79199741/ORNELLAIA-ARCHIVIO-STORICO'], ['美国商标登记 87282977（同门 Le Volte 的酒标）', 'https://www.trademarkelite.com/trademark/trademark-detail/87282977/LE-VOLTE-DELL-ORNELLAIA']],
  });

  /* ---------- 作品一号：奶白纸，深蓝的墨；两个人背靠背、合成一颗头的侧影，底下大大的 Opus One 和两个签名 ---------- */
  function janus(c, ink, bg) {
    /* 原点在正中、脖子底。右边这位鼻梁高、下巴厚；左边这位额头高、下巴收 */
    const A = [[0, -131], [20, -133], [39, -128], [53, -117], [59.5, -104], [61, -95], [64.5, -89.5], [62.4, -84], [66, -76], [73, -67], [79.5, -58.5], [78, -53.6], [69.6, -51.4], [70, -47.5], [72.6, -43.6], [68, -40.4], [70.6, -36], [66, -31.6], [68, -25], [63.4, -17], [52, -13.4], [41, -12.4], [34, -5], [33, 5], [38, 16]];
    const B = [[-36, 16], [-32, 5], [-33, -6], [-39, -13.6], [-49, -15.4], [-59, -19.6], [-62.6, -27], [-61, -33.4], [-66, -38], [-63.4, -42], [-68.6, -45.6], [-66.4, -50], [-65, -54.4], [-73.4, -57], [-76.2, -61.6], [-70.6, -70], [-64.6, -78.6], [-61.6, -84.6], [-64.4, -90], [-62.4, -97], [-60, -108], [-52, -120], [-38, -129], [-20, -132.6]];
    const all = P(cr([...A, [20, 11], [0, 8], [-19, 11], ...B], 1)), g = (x, y, a, b, r, s) => Math.exp(-pow((x - a) / r, 2) - pow((y - b) / s, 2));
    c.fillStyle = ink; c.fill(all);
    /* 受光：脸朝外那面亮、往后脑勺慢慢暗下去；额头、颧骨、鼻梁、下巴再亮一点，眼窝、腮、嘴角、脖子暗。横着一道道细白线，粗细就是亮度 */
    const lit = (x, y, d) => { y -= d; return .40 * S(14, 56, x) * S(-4, -24, y) + .34 * g(x, y, 50, -108, 20, 16) + .26 * g(x, y, 30, -124, 20, 9) + .4 * g(x, y, 61, -91, 6, 4.5) + .42 * g(x, y, 45, -63, 13, 9) + .62 * g(x, y, 71, -67, 6, 11) + .42 * g(x, y, 61, -24, 9, 7) + .2 * g(x, y, 38, -30, 14, 7) + .34 * g(x, y, 69, -45, 4, 7) + .26 * g(x, y, 22, 2, 9, 13) - .66 * g(x, y, 54.5, -81, 9, 5.4) - .3 * g(x, y, 61.5, -56, 5, 6) - .34 * g(x, y, 47, -43, 13, 6) - .36 * g(x, y, 61, -36, 5, 3.4) - .3 * g(x, y, 34, -86, 8, 12) - .5 * g(x, y, 20, -72, 11, 15); };
    const mp = (u, v) => { const x = Q(-84, 84, u), y = Q(-138, 20, v); return [x, y + (-66 - y) * .3 * pow(x / 80, 2)]; };
    clip(c, all, () => flow(c, 92, 170, mp, (u, v) => { const [x, y] = mp(u, v); return K(lit(abs(x), y, x < 0 ? -2 : 0), 0, .8); }, bg));
    c.lineWidth = 1.5; c.strokeStyle = ink; c.stroke(all);
    const cut = (p, w) => brush(c, p, t => w * sin(PI * (.1 + .85 * t)), bg), dk = (p, w) => brush(c, p, t => w * sin(PI * (.12 + .82 * t)), ink);
    for (const m of [1, -1]) { c.save(); c.scale(m, 1); if (m < 0) c.translate(-1.6, -1.8);
      /* 头发：从额角往后梳的细丝 */
      const hr = P(m > 0 ? 'M0 -134C16 -137 32 -132 43 -124C37 -114 35 -104 33 -94C31 -86 30 -80 26 -78C22 -86 14 -84 14 -74C14 -62 18 -52 12 -44C6 -38 2 -38 0 -38Z' : 'M0 -134C12 -136 20 -130 25 -120C30 -110 32 -100 31 -92C30 -84 28 -80 26 -78C22 -86 14 -84 14 -74C14 -62 18 -52 12 -44C6 -38 2 -38 0 -38Z'); c.save(); c.scale(m, 1); c.clip(all); c.scale(m, 1); c.fillStyle = ink; c.fill(hr); c.save(); c.clip(hr); { for (let i = 0; i < 30; i++) { const t = i / 29, y0 = Q(-140, -58, t), x0 = Q(m > 0 ? 44 : 30, 25, t); cut(bz([x0, y0], [x0 - 12, y0 - 4 + t * 8], [12, y0 + 3 + t * 9], [2.2, y0 + 14 + t * 9], 10), i % 3 ? .42 : .66); } } c.restore(); for (let i = 0; i < 26; i++) { const t = i / 25, y0 = Q(-128, -84, t), x0 = m > 0 ? Q(42, 28, pow(t, .8)) : Q(21, 30, sin(t * 2)); dk(bz([x0 - 5, y0 + 1], [x0 - 1, y0 - 1], [x0 + 2, y0 - .6 + t * 2], [x0 + 5 + (i % 3) * 1.6, y0 + 1.4 + t * 3], 6), .75); } c.restore();
      /* 眉、眼、鼻翼、嘴、法令纹 */
      dk(bz([43, -88], [49, -94], [57, -94], [63.4, -89.6]), 1.7); for (let i = 0; i < 6; i++) cut(bz([46 + i * 2.8, -88.8 - sin(i / 5 * PI) * 1.2], [47 + i * 2.8, -90.6], [48 + i * 2.8, -91], [49.4 + i * 2.8, -91.4 - sin(i / 5 * PI)], 5), .22);
      const eye = P('M60.4 -82.4C57.6 -84.8 52.8 -84.2 49 -80.6C52.4 -78.7 57 -78.7 59.8 -79.6Z'); fs(c, eye, bg, .9, ink); clip(c, eye, () => { c.beginPath(); c.ellipse(57.8, -81.7, 2.2, 2.6, 0, 0, T2); c.fillStyle = ink; c.fill(); }); dk(bz([46.6, -80], [51, -86.4], [57.4, -87], [61.6, -83]), .95); dk(bz([49, -77.4], [53, -74.8], [57, -75], [60, -77]), .5);
      dk(bz([64.4, -55.2], [66.2, -57.4], [69, -57], [70.6, -54.8]), .75); dk(bz([62.6, -61], [60.4, -58.6], [60.6, -54.8], [63, -53.2]), .55); dk(bz([57, -41.4], [61, -39.6], [66, -40.8], [70, -40.6]), .8); dk(bz([57.6, -53.4], [54.6, -49.6], [53.6, -45], [54.8, -40.4]), .42);
      /* 耳朵 */
      const ear = P('M28.6 -73.4C29.8 -79.8 26.4 -85.8 21.4 -84.8C15.4 -83.4 13.8 -76.4 15.4 -70C16.6 -65 18.2 -62.4 18.6 -58.4C19.2 -54.2 24.4 -53.2 26.4 -57C27.6 -59.4 27 -61.4 28.2 -64C29.4 -66.8 27.8 -69.6 28.6 -73.4Z'); fs(c, ear, bg, 2.6, ink); clip(c, ear, () => engr(c, [12, -88, 32, -52], 1.5, .12, (x, y) => .2 + .62 * S(21, 14, x) + .4 * S(-64, -54, y) + .2 * S(-78, -86, y), ink, 2));
      dk(bz([27.4, -76.4], [25.4, -82.4], [18.8, -81], [18.6, -73]), 1.05); dk(bz([18.6, -73], [18.6, -68], [20.8, -64.6], [21, -60.2]), .8); dk(bz([25, -77.6], [22.6, -77.4], [21.6, -74.6], [21.8, -71]), .5);
      fs(c, P('M26.8 -73.6C23.4 -75.2 21.6 -71.6 22 -67.6C22.4 -63.6 24.6 -61.6 26.6 -63.2C25.2 -65.2 27.4 -67 26.2 -69C25.6 -70.4 26 -72 26.8 -73.6Z'), ink);
      c.restore(); }
  }
  TAG.zhen('w-opus-one', {
    w: 9.4, y: [4.6, 14], glass: '#1a2214', cap: { col: '#1d2a52', mat: 'satin' }, back: '#e9e3d2', fonts: ['Bellefair', 'Mrs Saint Delafield', 'Mr De Haviland'],
    draw(c, w, h, L, U) {
      const ink = '#24356e', x = w / 2; U.paper(c, w, h, '#f6f1e2', .5); U.frame(c, 8, 8, w - 16, h - 16, .8, ink);
      c.save(); c.translate(x, 163); c.scale(1.02, 1.02); janus(c, ink, '#f6f1e2'); c.restore();
      tx(c, 'Opus One', x, 241, 'Bellefair', 84, { tr: .01, col: ink, fit: w - 92 });
      U.t(c, L.vin, x, 277, 'gar', 21, { w: 500, tr: .14, col: ink });
      c.save(); c.translate(96, 304); c.rotate(-.05); tx(c, 'Robert Mondavi', 0, 0, 'Mrs Saint Delafield', 27, { col: ink }); c.restore(); c.save(); c.translate(w - 102, 304); c.rotate(-.04); tx(c, 'Philippe de Rothschild', 0, 0, 'Mr De Haviland', 26, { col: ink }); c.restore();
      U.t(c, 'NAPA VALLEY RED WINE', x, 331, 'gar', 12.4, { w: 600, tr: .24, col: ink }); U.t(c, 'PRODUCED AND BOTTLED BY OPUS ONE WINERY, OAKVILLE, CALIFORNIA', x, 345, 'gar', 7.6, { w: 600, tr: .12, col: ink }); U.t(c, '750 ML', 22, 358, 'gar', 7.8, { w: 600, tr: .06, a: 'l', col: ink }); U.t(c, 'ALC. 14% BY VOL.', w - 22, 358, 'gar', 7.8, { w: 600, tr: .06, a: 'r', col: ink });
    },
    bawo: 6,
    shuo: '蓝色的墨、两个人背靠背合成一颗头的侧影、大大的 Opus One，有把握；脸是自己画的，没照真人描。最早那张标上有两个人的签名，现在的还有没有，没查到。年份摆在哪儿、细框、深蓝瓶帽，是猜的。',
    src: [['Jane Anson：作品一号的来历', 'https://janeanson.com/the-origin-story-of-opus-one-phil-and-bobs-big-red'], ['美国商标登记 73499035（两个侧影）', 'https://tsdr.uspto.gov/statusview/sn73499035'], ['Napa Wine Project：作品一号', 'https://www.napawineproject.com/opus-one/']],
  });

  /* ---------- 啸鹰：瓶子当中小小一张米色标，方框里一只张着嘴翱翔的鹰，底下一垄垄葡萄 ---------- */
  function eagle(c, ink, bg, halo) {
    /* 一根羽毛：a 朝哪儿，L 多长，W 多宽，d 有多黑，b 尖往哪边弯。halo 那一遍只留一圈白边，把鹰跟天空的排线隔开 */
    const quill = (x, y, a, L, W, d, b = 0) => { c.save(); c.translate(x, y); c.rotate(a); const p = P(`M-1 ${-W * .2}C${L * .22} ${-W * .62} ${L * .78} ${-W * .6 + b * .6} ${L} ${b}C${L * .88} ${W * .56 + b * .8} ${L * .28} ${W * .56} -1 ${W * .22}Z`); if (halo) { c.lineWidth = 3; c.strokeStyle = bg; c.stroke(p); c.restore(); return; } fs(c, p, bg); clip(c, p, () => { const n = max(6, round(L / 1.8)); for (const m of [-1, 1]) for (let i = 1; i < n; i++) { const t = i / n, X = t * L, Y = b * t * t, k = K((m > 0 ? .48 : .24) * d + d * .66 * S(.3, 1, t)); c.beginPath(); c.moveTo(X, Y); c.quadraticCurveTo(X + W * .24, Y + m * W * .3, X + W * .62, Y + m * W * .62); c.lineWidth = .3 + L / n * .92 * k; c.strokeStyle = ink; c.stroke(); } }); fs(c, p, 0, .55, ink); brush(c, bz([0, 0], [L * .3, 0], [L * .7, b * .5], [L * .97, b], 8), t => .62 - .42 * t, ink); c.restore(); };
    const wing = (arm, rows) => { const at = t => { const u = K(t) * (arm.length - 1), i = min(arm.length - 2, floor(u)), f = u - i; return [Q(arm[i][0], arm[i + 1][0], f), Q(arm[i][1], arm[i + 1][1], f)]; }; for (const { n, a, L, W, d, t0 = 0, t1 = 1, b } of rows) for (let j = 0; j < n; j++) { const u = j / (n - 1), q = at(Q(t0, t1, u)); quill(q[0], q[1], a(u), L(u), W(u), d, b ? b(u) : 0); } };
    c.lineJoin = 'round';
    /* 尾巴张成一把扇子，浅色 */
    for (const i of [0, 8, 1, 7, 2, 6, 3, 5, 4]) { const a = (i - 4) * .152; quill(a * 7, 24, PI / 2 - a, 45 - abs(a) * 8, 9.6, .2, -a * 4); }
    /* 两只翅膀平平张开，翅尖的长羽一根根分开、往上翘 */
    const side = (arm, m) => { const A = q => m > 0 ? q : PI - q; wing(arm, [
      { n: 13, t0: .03, t1: .6, a: t => A(Q(1.5, 1.04, t)), L: t => Q(31, 40, S(0, 1, t)), W: () => 9.6, d: .8, b: () => m * 2 },
      { n: 9, t0: .6, t1: 1, a: t => A(Q(1, -.56, t)), L: t => Q(42, 49, sin(t * PI * .8)) - t * 6, W: t => Q(9, 6.6, t), d: 1, b: t => -m * Q(-1, 6, t) },
      { n: 15, t0: .03, t1: .97, a: t => A(Q(1.46, .2, pow(t, 1.5))), L: t => Q(18, 24, sin(t * 2.5)), W: () => 8, d: .64, b: () => m * 1.2 },
      { n: 19, t0: .02, t1: .98, a: t => A(Q(1.42, .16, pow(t, 1.5))), L: () => 12, W: () => 6.2, d: .48, b: () => m * .7 },
      { n: 25, t0: 0, t1: 1, a: t => A(Q(1.4, .1, pow(t, 1.5))), L: () => 6.4, W: () => 4.8, d: .32 },
    ]); if (halo) { line(c, arm, 7.4, bg); return; } brush(c, arm, t => 2.3 - 1.1 * t, bg); line(c, arm.map((q, i) => [q[0], q[1] - 2.2 + i / arm.length * .9]), .85, ink); for (let i = 1; i < 34; i++) { const q = arm[floor(i / 34 * (arm.length - 1))]; line(c, [[q[0], q[1] - 1.7], [q[0] + m * 1.5, q[1] + .8]], .42, ink); } };
    side(crp([[6, -8], [24, -21], [44, -30], [64, -32], [84, -27]], 8), 1); side(crp([[-8, -8], [-26, -20], [-46, -28], [-66, -29], [-86, -23]], 8), -1);
    /* 收着的两只爪子 */
    const bd = P('M-12 -16C-17 -6 -16 10 -10 23C-6 32 6 32 10 23C16 10 17 -6 12 -16C6 -24 -6 -24 -12 -16Z'), hd = [-4, -25];
    const nk = P('M-9.4 -5.6C-7.6 -9.6 -2.4 -12.2 3 -11.6C9.6 -10.8 13.6 -6 15.2 1C16.6 7.6 17.2 13 18.4 20C15.4 17.2 13.4 18.8 12.6 23.4C10.6 18.6 7.8 19 6.8 25C4.6 19.6 1.6 19.6 .2 25.4C-1.6 19.8 -4.2 19 -6.2 23.6C-7 18.8 -8.8 17.4 -11.4 19.8C-9.2 14.6 -7.6 10 -7.8 5.4Z');
    if (halo) { c.lineWidth = 3; c.strokeStyle = bg; c.stroke(bd); c.save(); c.translate(...hd); c.scale(1.12, 1.12); c.stroke(nk); line(c, [[-8, -2], [-20, 1]], 13, bg); c.restore(); return; }
    for (const m of [-1, 1]) { c.save(); c.translate(m * 7.6, 19); c.rotate(m * -.16); c.scale(m, 1); const p = P('M-5.4 -6C-7 4 -4.4 13 -1.4 17.4L3 17C6.8 11 7.6 2 5 -7Z'); fs(c, p, bg, .7, ink); clip(c, p, () => { const q = RD(9 + m); for (let i = 0; i < 80; i++) { const X = -6 + q() * 13, Y = -7 + q() * 23, l = 3 + q() * 3; brush(c, [[X, Y], [X * .97, Y + l * .5], [X * .88, Y + l]], t => (.34 + .7 * K((X + 6) / 13)) * sin(PI * (.1 + t * .8)), ink); } });
      for (const [a, l] of [[-.62, 8.4], [-.06, 9.4], [.5, 8.4]]) { c.save(); c.translate(.8 + a * 2.2, 16.6); c.rotate(-a * .8); const t = bz([0, 0], [.6, l * .3], [.4, l * .62], [-.6, l * .8], 8); brush(c, t, z => 2 - .5 * z, ink); brush(c, t, z => max(0, 1.4 - .5 * z), bg); brush(c, bz([-.5, l * .76], [-1.2, l + .8], [-3, l + 1.8], [-5, l + .6], 8), z => 1.4 * pow(1 - z, .7) + .1, ink); c.restore(); } c.restore(); }
    /* 身子：一片片叠着的胸羽 */
    fs(c, bd, bg, .8, ink); clip(c, bd, () => { const q = RD(4); for (let r = 0; r < 16; r++) for (let i = -7; i <= 7; i++) { const X = i * 2.6 + (r % 2 ? 1.3 : 0) + (q() - .5) * 1.2, Y = -22 + r * 3.4 + (q() - .5) * 1.4, k = K(.44 + X / 32 + (q() - .5) * .3), l = 5 + q() * 2, dx = -X * .1; brush(c, bz([X - 1.1, Y], [X - 1.3, Y + l * .4], [X - .8 + dx * .6, Y + l * .8], [X + dx, Y + l], 6), t => (.16 + .6 * k) * sin(PI * (.1 + t * .82)), ink); brush(c, bz([X + 1.2, Y], [X + 1.4, Y + l * .4], [X + .9 + dx * .6, Y + l * .8], [X + dx, Y + l], 6), t => (.22 + 1.05 * k) * sin(PI * (.1 + t * .82)), ink); if (k > .5) brush(c, [[X, Y + 1], [X + dx * .5, Y + l * .5], [X + dx, Y + l * .9]], t => .7 * k * sin(PI * (.1 + t * .8)), ink); } }); fs(c, bd, 0, .7, ink);
    /* 头朝左，嘴张开在叫；白脖子上一缕缕竖起来的毛 */
    c.save(); c.translate(...hd); c.scale(1.12, 1.12); fs(c, nk, bg, .8, ink); clip(c, nk, () => { const q = RD(3); for (let i = 0; i < 150; i++) { const t = q(), s = q(), X = Q(-9, 15, s) * Q(.75, 1.1, t), Y = Q(-11, 20, t); if (hypot(X + 4, Y + 4) < 5.6) continue; const k = K(.12 + .75 * S(.5, 1, s) + .3 * S(.55, 1, t)), l = 3.4 + 3 * t; brush(c, bz([X, Y], [X + 1.8, Y + l * .3], [X + 1.7, Y + l * .7], [X + .9 - s, Y + l], 5), z => (.1 + .56 * k) * sin(PI * (.1 + z * .8)), ink); } });
    fs(c, P('M-6 .6L-18.6 1.8L-16.6 6.4L-7.6 5.4Z'), ink); fs(c, P('M-6.6 2.6C-9.8 5.2 -13.4 7.8 -18.4 9C-14.8 10.6 -10.2 9.6 -6.8 6.6Z'), bg, .7, ink); brush(c, bz([-7.4, 4], [-10.4, 3.4], [-13.4, 4.2], [-15.8, 5.8], 8), t => 1 * sin(PI * (.2 + t * .7)), bg);
    fs(c, P('M-9 -6.2C-13.4 -7.6 -18.6 -6 -21.6 -2.4C-23.6 .2 -23.8 3.6 -22.4 6.4C-21.6 3.8 -20 2.2 -17.4 1.6C-13.6 .8 -9.6 1.2 -5.2 1.4L-6.4 -2.6Z'), bg, .8, ink); for (let i = 0; i < 6; i++) line(c, bz([-12.6 - i * 1.5, 1.2 + i * .16], [-13.2 - i * 1.5, .1 + i * .2], [-13.6 - i * 1.5, -.9 + i * .3], [-13.6 - i * 1.45, -2.2 + i * .5], 6), .38, ink); line(c, bz([-10.6, -6.6], [-15, -6.4], [-19, -4.6], [-21.4, -.6]), .35, ink); brush(c, bz([-13.4, -3.6], [-12.4, -4.2], [-11.4, -4], [-10.8, -3.2], 6), t => .7 * sin(PI * t) + .1, ink); line(c, bz([-9.4, -6], [-10.6, -4], [-10.4, -1.4], [-8.8, 1]), .5, ink);
    c.beginPath(); c.ellipse(-4.4, -3.6, 2.3, 1.9, -.1, 0, T2); c.fillStyle = bg; c.fill(); c.lineWidth = .55; c.strokeStyle = ink; c.stroke(); c.beginPath(); c.arc(-4.8, -3.6, 1.25, 0, T2); c.fillStyle = ink; c.fill(); brush(c, bz([-9.6, -5], [-6.4, -6.8], [-2.6, -6.6], [1.8, -4]), t => 1.15 * sin(PI * (.2 + t * .7)), ink); c.restore();
  }
  TAG.zhen('w-screaming-eagle', {
    w: 7, y: [6, 13.8], glass: '#161c10', cap: { col: '#5b1417', mat: 'satin' }, back: '#e2d8bf', fonts: [],
    draw(c, w, h, L, U) {
      const ink = '#2a1d15', bg = '#f3ead3', x = w / 2; U.paper(c, w, h, bg, .8); U.frame(c, 6, 6, w - 12, h - 12, .9, ink);
      U.t(c, 'SCREAMING', x, 36, 'cin', 23, { w: 600, tr: .22, col: ink, fit: w - 40 });
      /* 方框里的画：排线的天，远山，一垄垄葡萄，鹰 */
      const X0 = 17, Y0 = 46, W = w - 34, H = 170, y0 = Y0 + 128, y1 = Y0 + H; c.save(); c.beginPath(); c.rect(X0, Y0, W, H); c.clip();
      const yun = [[62, 74, 44, 8], [226, 142, 40, 7], [40, 150, 34, 6], [205, 66, 36, 6]];
      engr(c, [X0, Y0, X0 + W, y0], 2.6, 0, (a, b) => { let k = Q(.52, .15, S(Y0, y0 - 8, b)) + .05 * sin(a * .11 + b); for (const q of yun) k -= .9 * S(1.15, .5, hypot((a - q[0]) / q[2], (b - q[1]) / q[3])); return k; }, ink, 4, .25);
      { const r = [[X0 - 4, y0 - 7], [48, y0 - 17], [84, y0 - 11], [122, y0 - 20], [168, y0 - 10], [214, y0 - 22], [X0 + W + 4, y0 - 9]], a = P(cr(r) + `L${X0 + W + 4} ${y0 + 2}L${X0 - 4} ${y0 + 2}Z`); fs(c, a, bg); clip(c, a, () => engr(c, [X0 - 4, y0 - 24, X0 + W + 4, y0 + 2], 2.1, -.5, (a, b) => .3 + .34 * (.5 + .5 * sin(a * .08 + b * .05)), ink, 3, .2)); brush(c, crp(r, 8), () => .45, ink); }
      c.fillStyle = bg; c.fillRect(X0, y0, W, H); line(c, [[X0, y0 + .4], [X0 + W, y0 + .4]], .7, ink);
      for (let i = -13; i <= 13; i++) { const a = x + i * 8.6, b = x + i * 33; for (const s of [-.17, .17, .5]) line(c, [[a + s * 8.6, y0 + 1], [b + s * 33, y1 + 2]], .35, ink); for (let k = 0; k < 14; k++) { const t = pow(k / 13, 1.5), A = Q(a, b, t), B = Q(y0 + 1.5, y1 + 2, t), s = Q(1.3, 5, t); if (A < X0 - 6 || A > X0 + W + 6) continue; leafy(c, [[A, B - s * .5, s * 1.15, s * .85]], 900 + i * 20 + k, { ink, bg, n: 12 + t * 12, r: Q(.6, 1.35, t), lw: Q(.45, .75, t) }); } }
      for (const q of [1, 0]) { c.save(); c.translate(x + 1, Y0 + 61); c.rotate(-.07); c.scale(.86, .86); eagle(c, ink, bg, q); c.restore(); }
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
    const limb = (p, w0, w1) => { const pts = crp(p, 9); brush(c, pts, t => Q(w0, w1, pow(t, .8)) + .8, ag); brush(c, pts, t => max(0, Q(w0, w1, pow(t, .8)) - .1), bg); for (const s of [-.62, -.25, .1, .4]) brush(c, pts.map((q, i) => { const w = Q(w0, w1, pow(i / (pts.length - 1), .8)); return [q[0] + s * w, q[1] + s * .2 * w]; }), t => (.75 - .5 * s) * .42 * (.5 + .5 * sin(t * 21 + s * 9)) + .08, ag); };
    const B = [[-34, -118, 30, 22], [2, -138, 36, 24], [38, -122, 31, 23], [-58, -92, 25, 19], [62, -96, 28, 20], [-8, -110, 34, 23], [30, -98, 28, 18], [-36, -80, 24, 14], [72, -78, 21, 13], [-14, -90, 17, 10], [44, -80, 17, 10]];
    leafy(c, B.slice(1, 6).map(b => [b[0], b[1] + 5, b[2] * .94, b[3] * .94]), 31, { ink: ag, bg, n: 900, r: 2.2, lx: .3, ly: .4, lw: .42, deep: 0 });
    limb([[0, 2], [-1, -18], [3, -36], [-7, -58], [-27, -80], [-45, -92]], 6.6, .3); limb([[4, 0], [6, -24], [8, -48], [4, -74], [2, -104]], 6.4, .3); limb([[6, -30], [14, -48], [30, -64], [52, -78], [66, -84]], 5, .3); limb([[6, -52], [18, -72], [30, -92]], 3, .2); limb([[-7, -56], [-10, -76], [-16, -98]], 2.8, .2); line(c, bz([-10, 3], [-5, 0], [-6, -6], [-6, -12]), 1, ag); line(c, bz([15, 3], [10, 0], [10, -6], [10, -14]), 1, ag);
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

  /* ---------- 囚徒：米色纸，一幅黑白铜版画的味道：一个戴脚镣的人坐着，头埋在手里；底下花体的酒名。
     人是自己重新摆的姿势，没有照着戈雅那张描 ---------- */
  function qiutu(c, ink, bg) {
    /* 原点在地面正中。光从左上来 */
    const pt = (p, fill = bg) => { const d = P(cr(p, 1)); c.fillStyle = fill; c.fill(d); return d; }, bb = p => [min(...p.map(q => q[0])) - 2, min(...p.map(q => q[1])) - 2, max(...p.map(q => q[0])) + 2, max(...p.map(q => q[1])) + 2];
    const part = (p, ls, lw = 1) => { const d = pt(p); clip(c, d, () => { for (const [g, a, sh, w = .25] of ls) engr(c, bb(p), g, a, sh, ink, 2.2, w); }); const o = crp([...p, p[0]], 6); brush(c, o, t => lw * (.42 + .3 * sin(t * 17 + p[0][0])), ink); return d; };
    /* 墙：竖着横着斜着三层排线，越靠右越黑，边上散开 */
    const q = RD(77), nz = (x, y) => sin(x * .13 + y * .021) * .5 + sin(x * .037 - y * .06) * .5, edge = (x, y) => S(-146, -112, x + nz(x, y) * 10) * S(146, 122, x + nz(y, x) * 9) * S(-262, -232, y + nz(x, y) * 12);
    const halo = (x, y) => .55 * S(-20, -128, x) + .5 * Math.exp(-pow((x + 62) / 44, 2) - pow((y + 130) / 64, 2));
    engr(c, [-146, -262, 146, 6], 2.5, PI / 2, (x, y) => edge(x, y) * K(.62 + .1 * nz(x * 2, y) - .62 * halo(x, y)) * S(8, -16, y + 0), ink, 4, .5); engr(c, [-146, -262, 146, 6], 2.9, -.72, (x, y) => edge(x, y) * K(.5 * S(-40, 60, x) + .12 * nz(x, y) - .2 * halo(x, y)) * S(4, -30, y), ink, 4, .5); engr(c, [-20, -262, 146, 6], 3, .5, (x, y) => edge(x, y) * .42 * S(30, 110, x + (y + 130) * .2), ink, 4, .5);
    /* 地 */
    engr(c, [-140, -8, 144, 22], 2.4, 0, (x, y) => S(-146, -96, x) * S(148, 104, x) * S(24, 6, y) * K(.22 + .46 * S(-56, 70, x) * S(20, -4, y) + .1 * nz(x, y)), ink, 4, .6);
    /* 石墩 */
    const ST = P('M-6 -63L20 -68L104 -66L108 -58L106 3L-2 5Z'); fs(c, ST, bg); clip(c, ST, () => { engr(c, [-8, -70, 110, 6], 2.6, PI / 2 + .04, (x, y) => .34 + .34 * S(10, 104, x), ink, 3, .5); engr(c, [-8, -56, 110, 6], 2.8, -.6, (x, y) => (.16 + .4 * S(20, 100, x)) * S(-60, -52, y), ink, 3, .4); }); fs(c, P('M-6 -63L20 -68L104 -66L108 -58L2 -56Z'), bg, .6, ink); brush(c, [[-6, -63], [2, -56], [108, -58]], () => .6, ink); for (const p of [[[34, -56], [31, -34], [38, -20], [34, 2]], [[74, -56], [78, -40], [72, -22]]]) line(c, crp(p, 6), .7, ink);
    /* 后头那条腿、那条胳膊，全在暗处 */
    part([[-60, -86], [-66, -64], [-60, -34], [-55, -12], [-42, -12], [-40, -40], [-40, -76], [-46, -92]], [[2.2, .35, (x, y) => .62], [2.4, -.6, () => .32]]); part([[-54, -14], [-64, -6], [-84, -1], [-88, 4], [-62, 6], [-40, 4], [-38, -10]], [[2.1, .1, (x, y) => .5 + .3 * S(-6, 6, y)]]);
    part([[-20, -92], [-34, -92], [-58, -116], [-72, -130], [-64, -140], [-46, -128], [-26, -108]], [[2, .9, () => .56]]);
    /* 身子：一件破衬衫 */
    part([[-4, -186], [20, -186], [44, -172], [63, -144], [71, -108], [74, -74], [62, -60], [24, -64], [6, -84], [-4, -112], [-13, -142], [-14, -168]], [[2.1, 1.15, (x, y) => K(.08 + .74 * S(18, 66, x + (y + 120) * .16) + .3 * S(-86, -64, y)), .5], [2.5, -.5, (x, y) => .6 * S(38, 72, x + (y + 120) * .1)]], 1.3);
    for (const [a, b, e, f, w] of [[[30, -178], [46, -150], [50, -120], [46, -90], 1.1], [[16, -176], [32, -150], [34, -126], [26, -98], .8], [[54, -150], [60, -126], [58, -100], [62, -76], 1.2], [[24, -96], [36, -84], [48, -80], [66, -84], 1], [[16, -88], [30, -74], [44, -70], [60, -70], .8], [[6, -172], [18, -160], [24, -146], [22, -128], .6]]) brush(c, bz(a, b, e, f), t => w * sin(PI * (.06 + t * .9)), ink);
    { /* 衬衫后背撕开一个口子，露出一点皮肉 */ const d = P('M41 -131L46 -135.4L50 -131.6L56 -131L59.6 -123.4L56.4 -119.4L58 -113L51 -115.4L46.4 -112.4L45 -120.6L39.6 -124Z'); fs(c, d, bg); clip(c, d, () => { engr(c, [38, -137, 61, -111], 1.7, .5, (x, y) => .2 + .45 * S(44, 60, x), ink, 1.6); line(c, [[38.4, -123], [41, -131], [46, -135.4], [50, -131.6], [56, -131], [60, -123]], 3.4, ink); }); fs(c, d, 0, .8, ink); for (const [x0, y0, x1, y1] of [[59, -123, 64.4, -121], [57.6, -113, 60, -106.6], [46.4, -112.6, 45, -106], [40, -124, 35.4, -122]]) line(c, [[x0, y0], [x1, y1]], .7, ink); }
    /* 近处的腿：裤腿撕到小腿 */
    part([[72, -72], [48, -88], [10, -98], [-28, -106], [-46, -100], [-52, -88], [-44, -78], [-16, -72], [22, -62], [60, -56]], [[2.1, .12, (x, y) => K(.12 + .66 * S(-92, -66, y - x * .22) + .1 * S(20, 70, x)), .4], [2.5, -.9, (x, y) => .5 * S(-84, -62, y - x * .2)]], 1.3);
    part([[-22, -14], [-36, -14], [-38, -30], [-32, -44], [-22, -44], [-20, -28]], [[1.9, .2, (x, y) => K(.1 + .7 * S(-34, -20, x))]], 1); part([[-34, -17], [-42, -8], [-62, -3], [-68, 3], [-56, 6], [-34, 5], [-14, 5], [-10, -3], [-16, -15]], [[1.9, .15, (x, y) => K(.05 + .7 * S(-6, 6, y) + .2 * S(-40, -12, x))]], 1.1); for (let i = 4; i >= 0; i--) { const X = -66 + i * 4.4, Y = 2.6 + i * .5, r = 3.1 - i * .22; c.beginPath(); c.ellipse(X, Y, r * 1.25, r, .12, 0, T2); c.fillStyle = bg; c.fill(); c.lineWidth = .9; c.strokeStyle = ink; c.stroke(); line(c, [[X - r * .9, Y - r * .45], [X - r * .1, Y - r * .62]], .5, ink); }
    part([[-52, -92], [-55, -72], [-49, -46], [-46, -31], [-40, -38], [-35, -29], [-29, -38], [-23, -30], [-15, -40], [-16, -62], [-22, -84], [-34, -98]], [[2.1, 1.35, (x, y) => K(.08 + .74 * S(-44, -18, x + (y + 60) * .1)), .5], [2.6, -.4, (x, y) => .5 * S(-32, -16, x)]], 1.2); for (const [a, b, e, f] of [[[-44, -92], [-34, -80], [-32, -66], [-36, -50]], [[-30, -92], [-24, -78], [-24, -62], [-28, -46]], [[-50, -80], [-44, -66], [-44, -56], [-46, -44]]]) brush(c, bz(a, b, e, f), t => .8 * sin(PI * (.06 + t * .9)), ink);
    /* 头：低着，看不见脸，长头发从头顶一绺一绺往前披 */
    { const top = crp([[8, -180], [2, -192], [-14, -201], [-32, -201], [-48, -192], [-57, -178]], 8), low = crp([[13, -160], [3, -148], [-8, -140], [-18, -128], [-30, -122], [-42, -128], [-52, -140], [-62, -154], [-60, -168]], 6), at = (l, t) => { const u = K(t) * (l.length - 1), i = min(l.length - 2, floor(u)), f = u - i; return [Q(l[i][0], l[i + 1][0], f), Q(l[i][1], l[i + 1][1], f)]; };
      pt([...[0, .2, .4, .6, .8, 1].map(t => at(top, t)), ...[1, .86, .72, .58, .44, .3, .15, 0].map(t => { const e = at(low, t); return [e[0] * .96 - .8, e[1] - 5]; })]);
      for (let i = 0; i < 260; i++) { const t = K(i / 259 + (q() - .5) * .03), m = at(top, Q(.06, .94, t)), e0 = at(low, t), lk = sin(t * 34) * 5, e = [e0[0] + (q() - .5) * 5, e0[1] + lk + (q() - .5) * 7], a0 = [Q(m[0], -20, .22 * q()), Q(m[1], -184, .3 * q())], wv = sin(t * 23) * 4 + (t - .45) * -14, dark = .3 + .7 * S(.75, .1, t); brush(c, bz(a0, [Q(a0[0], e[0], .2) + wv * .7, Q(a0[1], e[1], .34)], [Q(a0[0], e[0], .8) + wv, Q(a0[1], e[1], .66)], e, 14), z => (.22 + (.34 + .5 * q()) * dark * (.5 + .5 * S(0, .4, z))) * sin(PI * (.1 + z * .87)), i % 7 === 3 ? bg : ink); } brush(c, top, t => .5 + .3 * sin(t * 9), ink); }
    /* 近处的胳膊：小臂、袖子，两只手攥在一起 */
    part([[8, -104], [2, -92], [-10, -88], [-22, -94], [-38, -110], [-53, -125], [-48, -135], [-34, -126], [-20, -116], [-8, -112]], [[1.9, .72, (x, y) => K(.02 + .6 * S(-2, 13, (y + 112) * .72 - (x + 26) * .52)), .3]], 1.1); brush(c, bz([-8, -98], [-20, -106], [-32, -116], [-44, -127]), t => .6 * sin(PI * (.1 + t * .8)), ink);
    part([[-13, -168], [4, -176], [20, -162], [22, -134], [18, -108], [9, -93], [2, -98], [-4, -93], [-9, -101], [-16, -100], [-15, -122], [-18, -144]], [[2, 1.2, (x, y) => K(.05 + .78 * S(-4, 19, x + (y + 130) * .08)), .5], [2.5, -.5, (x, y) => .5 * S(6, 20, x)]], 1.2); for (const [a, b, e, f] of [[[0, -166], [8, -146], [8, -130], [2, -112]], [[10, -160], [15, -140], [13, -124], [8, -106]], [[-12, -116], [-4, -112], [6, -112], [16, -118]], [[-11, -106], [-2, -103], [6, -104], [13, -109]]]) brush(c, bz(a, b, e, f), t => .85 * sin(PI * (.06 + t * .9)), ink);
    part([[-45, -134], [-50, -146], [-60, -152], [-70, -150], [-72, -138], [-66, -124], [-56, -119], [-48, -123]], [[1.7, .7, (x, y) => K(.06 + .55 * S(-138, -120, y))]], 1); const fin = (p, w) => { const l = crp(p, 8); brush(c, l, t => w + .8 - .5 * t * t, ink); brush(c, l.slice(1), t => w - .15 - .5 * t * t, bg); const m = l[floor(l.length * .52)]; line(c, bz([m[0] - 1.2, m[1] - w * .7], [m[0] - .2, m[1] - w * .2], [m[0], m[1] + w * .2], [m[0] - .8, m[1] + w * .7], 5), .45, ink); };
    for (let i = 3; i >= 0; i--) fin([[-59 - i * .4, -150 + i * 6], [-70 - i * .2, -152.5 + i * 6.3], [-79 + i * .9, -147.5 + i * 6], [-80.5 + i * 1.6, -141.5 + i * 5.4], [-75 + i * 1.4, -139 + i * 4.8]], 3.1 - i * .12); fin([[-51, -128], [-60, -124], [-69, -121.5], [-75, -122.4]], 3); for (let i = 0; i < 4; i++) brush(c, bz([-50, -140 + i * 3.6], [-54, -142.4 + i * 4], [-57, -143 + i * 4.6], [-61, -143 + i * 5], 6), t => .5 * sin(PI * (.1 + t * .8)), ink);
    /* 铁家伙：手铐、脚镣、中间一根铁棍，再一条链子拖到墙上的环 */
    const cuff = (x, y, a, r, k) => { c.save(); c.translate(x, y); c.rotate(a); const p = P(`M${-r} ${-k / 2}C${-r * .4} ${k * .2} ${r * .4} ${k * .2} ${r} ${-k / 2}L${r} ${k / 2}C${r * .4} ${k * 1.2} ${-r * .4} ${k * 1.2} ${-r} ${k / 2}Z`); fs(c, p, bg, 1.5, ink); clip(c, p, () => engr(c, [-r, -k, r, k * 1.4], 1.5, 0, (X) => .1 + .75 * S(-r * .2, r, X), ink, 1.5)); c.beginPath(); c.arc(-r * .45, k * .22, 1, 0, T2); c.fillStyle = ink; c.fill(); c.restore(); };
    const chain = (pts, z) => { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const n = round(L[L.length - 1] / (z * 1.34)); for (let j = 0; j <= n; j++) { const d = j / n * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < d) i++; const f = (d - L[i - 1]) / (L[i] - L[i - 1] || 1), x = Q(pts[i - 1][0], pts[i][0], f), y = Q(pts[i - 1][1], pts[i][1], f), a = atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]); c.save(); c.translate(x, y); c.rotate(a); if (j % 2) { c.beginPath(); c.ellipse(0, 0, z * .96, z * .2, 0, 0, T2); c.fillStyle = bg; c.fill(); c.lineWidth = z * .16; c.strokeStyle = ink; c.stroke(); } else { c.beginPath(); c.ellipse(0, 0, z * .98, z * .56, 0, 0, T2); c.lineWidth = z * .5; c.strokeStyle = ink; c.stroke(); c.lineWidth = z * .24; c.strokeStyle = bg; c.stroke(); } c.restore(); } };
    cuff(-47, -128, .84, 9, 6.4); chain(crp([[-44, -120], [-40, -106], [-50, -92], [-62, -70], [-58, -44], [-46, -24]], 10), 5);
    fs(c, P('M-52 -24L2 -18.4L2 -13.6L-52 -19Z'), bg, 1.4, ink); clip(c, P('M-52 -24L2 -18.4L2 -13.6L-52 -19Z'), () => engr(c, [-54, -26, 4, -12], 1.5, .1, (x, y) => .7 * S(-19, -15, y - x * .1), ink, 2)); cuff(-50, -22, .08, 11, 7); cuff(-28, -21, .08, 11.5, 7.4); fs(c, P('M0 -21H6V-10.6H0Z'), bg, 1.4, ink);
    c.beginPath(); c.arc(118, -120, 9, 0, T2); c.lineWidth = 5; c.strokeStyle = ink; c.stroke(); c.lineWidth = 2.4; c.strokeStyle = bg; c.stroke(); { const pl = P('M110 -142L126 -140L125 -127L111 -128Z'); fs(c, pl, bg, 1.4, ink); clip(c, pl, () => engr(c, [109, -143, 127, -126], 1.8, .1, (x) => .3 + .5 * S(112, 126, x), ink, 2)); for (const [X, Y] of [[113.6, -138.6], [122.6, -137.4]]) { c.beginPath(); c.arc(X, Y, 1.1, 0, T2); c.fillStyle = ink; c.fill(); } } chain(crp([[116, -111], [112, -84], [114, -52], [118, -26], [106, 4], [74, 12], [44, 9], [22, -2], [6, -14]], 10), 6.4);
  }
  TAG.zhen('w-the-prisoner', {
    w: 8.6, y: [4.2, 15.2], glass: '#14150f', cap: { col: '#141313', mat: 'satin' }, back: '#e0d6bd', fonts: ['Mrs Saint Delafield'],
    draw(c, w, h, L, U) {
      const ink = '#1c1814', bg = '#efe6cf', x = w / 2; U.paper(c, w, h, bg, 1);
      c.save(); c.translate(x - 4, 282); c.scale(1.03, 1.03); qiutu(c, ink, bg); c.restore();
      tx(c, 'The Prisoner', x - 4, 365, 'Mrs Saint Delafield', 78, { col: ink, fit: w - 60 });
      U.t(c, L.vin, 34, 398, 'cin', 15, { w: 600, tr: .12, a: 'l', col: ink }); U.t(c, 'RED BLEND', x - 16, 398, 'cin', 13, { w: 600, tr: .17, col: ink }); U.t(c, 'CALIFORNIA', w - 34, 398, 'cin', 10, { w: 600, tr: .1, a: 'r', col: ink });
      U.rule(c, 34, w - 34, 407, .8, ink); U.t(c, 'THE PRISONER WINE COMPANY', x - 22, 420, 'gar', 7.8, { w: 600, tr: .1, col: ink }); U.t(c, '750 ML', 34, 420, 'gar', 7.6, { w: 600, tr: .06, a: 'l', col: ink }); U.t(c, 'ALC. 15.2% BY VOL.', w - 34, 420, 'gar', 7.6, { w: 600, tr: .06, a: 'r', col: ink });
    },
    bawo: 5,
    shuo: '米色标、黑白铜版画、一个戴镣铐的人、花体酒名、黑瓶帽，有文字描述可依。真标印的是戈雅的《小囚徒》，这里没有照着描，人的姿势是重新摆的，跟真标一比看得出不同。字的位置和大小是猜的。',
    src: [['囚徒酒庄官网：2024 年份（只看到搜索摘要里的图片说明）', 'https://theprisonerwinecompany.com/products/2024-the-prisoner-red-blend'], ['VinePair：囚徒的来历', 'https://vinepair.com/articles/prisoner-wine-red-blend-history/'], ['维基百科：戈雅的囚徒组画', 'https://en.wikipedia.org/wiki/The_Prisoners_(Goya)']],
  });

  /* ---------- 赤足：酒红的竖标，套一圈边；上头一只溅了墨点的光脚印，两个 O 扣在一起的 BAREFOOT ---------- */
  function jiaoyin(c, col, bg, seed) {
    /* 右脚的印子，脚尖朝上，原点在脚心偏上 */
    const q = RD(seed), sole = P(cr([[20, -45], [32, -31], [33.6, -14], [28.6, 3], [24.6, 20], [23.4, 38], [24, 54], [18.4, 69], [5, 77], [-10, 73], [-17, 59], [-15.4, 43], [-7, 27], [-4, 12], [-9.4, -2], [-23, -13], [-33, -27], [-31, -43], [-17, -53], [4, -53]], 1));
    const toes = [[-25, -72.5, 10.6, 13.6, -.12], [-4.6, -80, 6.9, 9.6, .02], [9.4, -76.6, 6, 8.3, .12], [21, -69, 5.4, 7.3, .24], [30.6, -58, 4.8, 6.4, .4]], T = toes.map(([x, y, a, b, r]) => { const o = []; for (let i = 0; i < 14; i++) { const t = i / 14 * T2, k = 1 + (q() - .5) * .07, X = cos(t) * a * k * (sin(t) > 0 ? .88 : 1), Y = sin(t) * b * k; o.push([x + X * cos(r) - Y * sin(r), y + X * sin(r) + Y * cos(r)]); } return P(cr(o, 1)); });
    /* 四周溅开的点子，离得越近越多 */
    c.fillStyle = col; c.beginPath(); for (let i = 0; i < 420; i++) { const a = q() * T2, d = pow(q(), 2.4), rx = 34 + d * 44, ry = 82 + d * 34, x = cos(a) * rx, y = -4 + sin(a) * ry, r = .35 + pow(q(), 5) * 3 * (1.1 - d); c.moveTo(x + r, y); c.arc(x, y, r, 0, T2); } c.fill();
    for (let i = 0; i < 16; i++) { const a = q() * T2, x = cos(a) * 40, y = -4 + sin(a) * 88, l = 5 + q() * 9; brush(c, [[x, y], [x + cos(a) * l * .5, y + sin(a) * l * .5], [x + cos(a) * l, y + sin(a) * l]], t => .3 + 1.1 * t * t, col); c.beginPath(); c.arc(x + cos(a) * l, y + sin(a) * l, 1.4, 0, T2); c.fill(); }
    for (const p of [sole, ...T]) { fs(c, p, col, 1.4, col); }
    /* 印子里：脚皮的细纹、没沾上墨的小白点 */
    const all = new Path2D(); all.addPath(sole); T.forEach(p => all.addPath(p)); clip(c, all, () => { c.globalAlpha = .34; for (let i = 0; i < 18; i++) { const r = 5 + i * 3.1; c.beginPath(); c.ellipse(-2, -30, r, r * .72, -.2, 0, T2); c.lineWidth = .5; c.strokeStyle = bg; c.stroke(); } for (let i = 0; i < 13; i++) { const r = 3 + i * 2.7; c.beginPath(); c.ellipse(4, 56, r * .82, r, 0, 0, T2); c.lineWidth = .5; c.stroke(); } for (const [x, y] of toes) for (let i = 1; i < 6; i++) { c.beginPath(); c.ellipse(x, y + 1, i * 1.8, i * 2.4, 0, 0, T2); c.lineWidth = .45; c.stroke(); } c.globalAlpha = 1; stip(c, [-36, -96, 38, 80], 900, 5, (x, y) => .22 + .5 * S(20, 34, abs(x)) + .4 * S(56, 76, y), bg, .62); });
  }
  /* 手写体的 BAREFOOT，W 是总宽，字高 44/252 的比例 */
  function guangjiao(c, x, y, W, col, bg) {
    c.save(); c.translate(x - W / 2, y); c.scale(W / 257, W / 257); const w0 = 3.75, st = (p, k = 1) => { const l = p.length > 2 ? crp(p, 9) : [p[0], [Q(p[0][0], p[1][0], .5) + .4, Q(p[0][1], p[1][1], .5)], p[1]], f = t => w0 * k * (1 + .12 * sin(t * 5 + p[0][0])); brush(c, l, f, col); c.fillStyle = col; for (const [q, t] of [[l[0], 0], [l[l.length - 1], 1]]) { c.beginPath(); c.arc(q[0], q[1], f(t), 0, T2); c.fill(); } };
    const G = { B: [28, [[4, -43], [3, -1]], [[3, -42], [15, -43], [23, -38], [22, -28], [14, -23], [5, -22.6]], [[5, -22.6], [18, -23], [27, -16], [25, -5], [14, 0], [3, -.6]]], A: [30, [[2, 0], [14.6, -44]], [[14.6, -44], [28, 0]], [[7, -14], [23.6, -14.6]]], R: [29, [[4, -43], [3, 0]], [[3, -42], [16, -43.4], [24.6, -37], [23, -27], [14, -21.6], [5, -21]], [[13, -21.6], [27.6, 0]]], E: [24.6, [[4, -43], [3, -1]], [[3.6, -42], [21, -43]], [[4, -22], [18, -23]], [[3, -1], [22.4, -2]]], F: [22, [[4, -43], [3, 0]], [[3.6, -42], [22, -43]], [[4, -21.6], [18.6, -22.8]]], T: [29, [[1, -42], [28, -43.4]], [[14.6, -42], [14, 0]]] };
    let q = 0; for (const l of 'BAREF') { c.save(); c.translate(q, (l === 'A' || l === 'E' ? .8 : -.6)); c.rotate(l === 'R' ? .012 : l === 'E' ? -.014 : 0); G[l].slice(1).forEach(p => st(p)); c.restore(); q += G[l][0] + 5.6; }
    /* 两个 O 像链环一样扣住：一处左压右，一处右压左 */
    const R = (X, a0, a1, w, k) => { c.beginPath(); c.ellipse(X, -21.6, 17, 20.6, .05, a0, a1); c.lineWidth = w; c.strokeStyle = k; c.stroke(); }, x1 = q + 18, x2 = x1 + 22.4; R(x1, 0, T2, w0 * 2, col); R(x2, 0, T2, w0 * 2 + 4, bg); R(x2, 0, T2, w0 * 2, col); R(x1, -.15, 1.35, w0 * 2 + 4, bg); R(x1, -.32, 1.5, w0 * 2, col); q = x2 + 17 + 6.4;
    c.save(); c.translate(q, 0); G.T.slice(1).forEach(p => st(p)); c.restore(); c.restore();
  }
  TAG.zhen('w-barefoot-cabernet', {
    w: 8.2, y: [4.2, 15.8], glass: '#1d2615', cap: { col: '#9c1a26', mat: 'satin' }, back: '#ece2d2', fonts: [],
    draw(c, w, h, L, U) {
      const bg = '#a81826', cr0 = '#f8efdd', x = w / 2; c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = lg(c, 0, 14, 0, h - 14, '#cc2636', '#bd1e2d', '#a01523'); c.fillRect(13, 13, w - 26, h - 26); U.frame(c, 8, 8, w - 16, h - 16, 2.6, cr0); U.frame(c, 13.4, 13.4, w - 26.8, h - 26.8, .8, cr0);
      c.save(); c.beginPath(); c.rect(15, 15, w - 30, h - 30); c.clip(); c.translate(x + 1, 146); c.rotate(.05); c.scale(1.2, 1.2); jiaoyin(c, cr0, '#bf2030', 23); c.restore();
      guangjiao(c, x, 322, w - 50, cr0, '#ad1927'); U.t(c, '®', w - 21, 283, 'jos', 8, { w: 600, col: cr0 });
      U.t(c, 'CABERNET SAUVIGNON', x, 354, 'jos', 25, { w: 600, tr: .07, col: cr0, fit: w - 56 });
      U.rule(c, 28, x - 70, 372.6, .9, cr0); U.rule(c, x + 68, w - 28, 372.6, .9, cr0); U.t(c, 'CALIFORNIA', x, 377, 'jos', 12.6, { w: 600, tr: .3, col: cr0 });
      U.t(c, 'RASPBERRY  +  BLACKBERRY JAM', x, 402, 'jos', 12, { w: 600, tr: .12, col: '#ffd9b0' }); U.t(c, L.vin, x, 424, 'jos', 13, { w: 600, tr: .18, col: cr0 });
      U.t(c, '750 ML', 26, h - 23, 'jos', 7.4, { w: 400, tr: .06, a: 'l', col: cr0 }); U.t(c, 'ALC. 13% BY VOL.', w - 26, h - 23, 'jos', 7.4, { w: 400, tr: .06, a: 'r', col: cr0 });
    },
    bawo: 5,
    shuo: '上头一只溅开点子的脚印、两个 O 扣在一起的 BAREFOOT、标里套一圈边、赤霞珠用大红色，照 2025 年换的新标的文字描述画的。脚印和字的大小、写味道那一行、瓶帽颜色，是猜的。换标以前的老样子没画。',
    src: [['美国商标登记 99345075（赤足新标）', 'https://www.trademarkelite.com/trademark/trademark-detail/99345075/BAREFOOT'], ['赤足官网：新包装', 'https://www.barefootwine.com/new-look.html'], ['Marketing Dive：赤足换标', 'https://www.marketingdive.com/news/how-barefoot-wine-stepping-up-marketing-meet-new-evolving-drinkers/803357/']],
  });

  /* ---------- 佳慕：奶黄的纸，正中一片绿葡萄叶，花体的 Cabernet Sauvignon ---------- */
  function putaoye(c, R, g1, g2, g3) {
    /* 原点在叶柄连着叶子的地方，叶尖朝上。五个裂片，边上一圈锯齿 */
    const LB = [[0, 1, 2.05, 1], [-.98, .88, 2.2, .9], [.98, .88, 2.2, .9], [-2.05, .67, 1.9, .8], [2.05, .67, 1.9, .8]], dir = a => [sin(a), -cos(a)], A = 2.88, wall = [[-.49, .49], [-1.515, -.49], [.49, 1.515], [-A - .1, -1.515], [1.515, A + .1]];
    const rad = a => { let m = .3, id = 0, best = 9; for (const [i, [t, l, k, p]] of LB.entries()) { const d = (a - t) * k / 2 * 1.42; if (abs(d) < PI / 2) m = max(m, l * pow(cos(d), p * .9)); if (abs(a - t) < best) { best = abs(a - t); id = i; } } const f = best / .128, u = abs(f - round(f)) * 2, big = round(f) % 3 === 0 ? 1 : round(f) % 3 === 1 ? .55 : .8; return m * (.93 + .115 * big * pow(1 - u, 1.25)); };
    const o = [], N = 720; for (let i = 0; i <= N; i++) { const a = Q(-A, A, i / N), r = R * rad(a); o.push([sin(a) * r, -cos(a) * r]); }
    const leaf = P('M0 0L' + o.map(p => p[0].toFixed(2) + ' ' + p[1].toFixed(2)).join('L') + 'Z'); fs(c, leaf, rg(c, -R * .25, -R * .5, R * .1, R * 1.25, g2, g1));
    /* 每条主脉管自己那一片：一道道细褶子，再是侧脉 */
    clip(c, leaf, () => { for (const [vi, [t, l]] of LB.entries()) { const d = dir(t), n = [-d[1], d[0]], L = R * l, W = wall[vi], a0 = dir(W[0]), a1 = dir(W[1]), am = dir((W[0] + W[1]) / 2), F = R * 2.4, wedge = P(`M0 0L${a0[0] * F} ${a0[1] * F}L${am[0] * F * 1.6} ${am[1] * F * 1.6}L${a1[0] * F} ${a1[1] * F}Z`), rib = (u, s, k = 1) => { const X = d[0] * L * u, Y = d[1] * L * u, m = R * (.7 - .46 * u) * k; return bz([X, Y], [X + d[0] * m * .16 + n[0] * s * m * .26, Y + d[1] * m * .16 + n[1] * s * m * .26], [X + d[0] * m * .4 + n[0] * s * m * .5, Y + d[1] * m * .4 + n[1] * s * m * .5], [X + d[0] * m * .8 + n[0] * s * m * .68, Y + d[1] * m * .8 + n[1] * s * m * .68], 12); };
      clip(c, wedge, () => { const nn = 9, sub = 7; for (const s of [-1, 1]) { for (let i = 0; i < nn * sub; i++) { const u = (i / sub) / nn * .98, k = i % sub; if (!k) continue; brush(c, rib(u, s, 1.15), z => (s > 0 ? .56 : .32) * pow(sin(k / sub * PI), .8) * (1 - .55 * z) + .05, g3); } for (let i = 0; i < nn; i++) { const p = rib(i / nn * .98, s, 1.15); brush(c, p.map(z => [z[0] + .9, z[1] + .8]), z => .8 * (1 - z) + .18, g3); brush(c, p, z => .82 * (1 - z) + .2, '#dbe6b8'); } } }); }
      for (const [t, l] of LB) { const d = dir(t), L = R * l * 1.02, p = bz([0, 0], [d[0] * L * .3, d[1] * L * .3], [d[0] * L * .7, d[1] * L * .7], [d[0] * L, d[1] * L], 14); brush(c, p.map(z => [z[0] + 1.2, z[1] + 1]), z => 1.8 * (1 - z) + .2, g3); brush(c, p, z => 1.7 * (1 - z) + .25, '#e4edc6'); } });
    line(c, [...o, [0, 0], o[0]], 1.1, g3);
    /* 叶柄和一根卷须 */
    const pe = bz([0, -2], [2, R * .3], [R * .1, R * .5], [R * .34, R * .66], 16); brush(c, pe, t => 2.2 - .5 * t, g3); brush(c, pe, t => 1.2 - .4 * t, '#9db264'); const cx = -R * .3, cy = R * .7, r0 = R * .13, td = bz([R * .11, R * .42], [R * .0, R * .62], [-R * .16, cy - r0], [cx, cy - r0], 14); for (let i = 1; i <= 46; i++) { const t = i / 46, a = -PI / 2 - t * PI * 3.5, r = r0 * (1 - .8 * t); td.push([cx + cos(a) * r - t * 1.5, cy + sin(a) * r]); } brush(c, td, t => 1.05 - .7 * t, g3);
  }
  TAG.zhen('w-caymus-napa-cabernet', {
    w: 9.2, y: [4.4, 14], glass: '#1a2214', cap: { col: '#4a1420', mat: 'satin' }, foil: '#b08d3e', back: '#e6dcc2', fonts: ['Goudy Bookletter 1911', 'Petit Formal Script'],
    draw(c, w, h, L, U) {
      const ink = '#2b211a', au = '#b08d3e', x = w / 2; U.paper(c, w, h, '#f5ecd3', .8); U.frame(c, 8, 8, w - 16, h - 16, 1.6, au); U.frame(c, 12, 12, w - 24, h - 24, .5, ink);
      tx(c, 'CAYMUS', x + 4, 66, 'Goudy Bookletter 1911', 56, { tr: .16, col: ink, fit: w - 70 }); U.rule(c, 36, x - 78, 81.4, .7, au); U.rule(c, x + 78, w - 36, 81.4, .7, au); tx(c, 'VINEYARDS', x, 86, 'Goudy Bookletter 1911', 14.6, { tr: .34, col: ink });
      c.save(); c.translate(x, 190); putaoye(c, 90, '#4f7f37', '#86ab52', '#2c4a20'); c.restore();
      U.t(c, L.vin, x + 118, 176, 'gar', 25, { w: 600, tr: .08, col: ink }); U.t(c, 'NAPA', x - 118, 168, 'gar', 15, { w: 600, tr: .24, col: ink }); U.t(c, 'VALLEY', x - 118, 184, 'gar', 15, { w: 600, tr: .16, col: ink });
      tx(c, 'Cabernet Sauvignon', x, 298, 'Petit Formal Script', 30, { col: ink, fit: w - 64 });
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
        for (const [X, Y, a, L0, q, w0] of [[124, -6, 1.62, 420, [7, -7], 4.4], [92, -112, .1, 330, [7, 7], 3.8], [98, 122, -.12, 330, [-7, -7], 3.8]]) juancao(c, X, Y, a, L0, q, dk, w0);
        for (const [X, Y, a, L0, q, w0] of [[104, -66, 1.9, 250, [-7, 7], 3], [101, 47, 1.24, 236, [7, -7], 3], [150, -50, 1.5, 180, [7, 7], 2.2], [150, 22, 1.6, 130, [-7, -7], 1.9], [128, -126, .05, 150, [-7, -7], 2], [122, 119, 0, 160, [7, 7], 2.1], [40, 130, .1, 160, [7, -7], 2], [64, -104, 1.4, 150, [7, -7], 2]]) juancao(c, X, Y, a, L0, q, red, w0); c.restore(); }
      c.save(); c.translate(1, 18); c.scale(1.1, 1.1); huaA(c, lg(c, -60, -120, 70, 90, '#ee3a3f', '#c81e2a', '#a01420'), '#ffd9cf', '#140a0c'); c.restore(); c.restore();
      const g = lg(c, 0, 288, 0, 312, 'rgba(18,16,18,0)', bg); c.fillStyle = g; c.fillRect(12, 288, w - 24, 26); c.fillStyle = bg; c.fillRect(12, 312, w - 24, h - 324);
      tx(c, 'APOTHIC', x + 2, 345, 'Metamorphous', 48, { tr: .07, col: '#f6f1ea', fit: w - 62 }); tx(c, 'RED', x + 4, 372, 'Metamorphous', 22, { tr: .36, col: red }); U.rule(c, 40, x - 52, 364, 1, dk); U.rule(c, x + 54, w - 40, 364, 1, dk);
    },
    more: [{ id: 'tiao', w: 9, y: [4.3, 5.9], draw(c, w, h, L, U) { const bg = '#121012', red = '#c0202b', x = w / 2; c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = '#8e1420'; c.fillRect(0, 0, w, 3); c.fillRect(0, h - 3, w, 3); U.t(c, 'WINEMAKER’S BLEND', x, 28, 'cin', 14.6, { w: 600, tr: .16, col: '#f6f1ea' }); U.t(c, L.vin, 24, 28, 'cin', 14, { w: 600, tr: .08, a: 'l', col: red }); U.t(c, 'CALIFORNIA', x, 43, 'cin', 9.4, { w: 600, tr: .3, col: red }); U.t(c, '750 ML', 24, 54.6, 'gar', 7.4, { w: 600, tr: .06, a: 'l', col: '#d8cfc4' }); U.t(c, 'APOTHIC WINES, MODESTO, CA', x, 54.6, 'gar', 7, { w: 600, tr: .12, col: '#d8cfc4' }); U.t(c, 'ALC. 13.1% BY VOL.', w - 24, 54.6, 'gar', 7.4, { w: 600, tr: .06, a: 'r', col: '#d8cfc4' }); } }],
    bawo: 5,
    shuo: '黑底、大大的花体 A、缠着的红卷草、白字 APOTHIC、红字 RED、红瓶帽、底下另贴一条窄标，有文字描述可依。A 和卷草的具体样子、字体、窄标上的字怎么排，是自己定的。',
    src: [['Roger O. Green 博客（引了商标登记的原文）', 'https://rogerogreen.com/2015/03/23'], ['about-drinks：2020 年底换的新标', 'https://www.about-drinks.com/apothic-wine-samtige-kalifornier-ab-sofort-mit-neuem-label/']],
  });
})();

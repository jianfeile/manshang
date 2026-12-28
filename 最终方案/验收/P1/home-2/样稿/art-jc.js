/* jc 组：重画 strawc-berry（草莓的果皮和萼片）、strawc-tape（只挪了字）、sweetpot-root（切面、皮照旧，皮横着压到一半宽，腾出最右边一条画罐里的泥）。名字、尺寸都没变。sweetpot-root 要和 b.js 里的 ROOT、PUREE 一起用 */
(() => {
  const A = ART, PI = Math.PI;
  /* 左边 0–408 是果皮：4–404 绕一整圈，左右接得上，后面几个点是重复的；右边 408 以后是绿色萼片。
     籽按草莓表面的真实大小匀着排（黄金角螺旋），尖头那边不会挤成细条 */
  A.add('strawc-berry', 480, 300, (c, w, h) => {
    const r = A.rnd(23), W = 400, X0 = 4, R = 1.62, H = 3.72, wid = v => R * Math.pow(Math.max(0, Math.sin(PI * Math.pow(v, .60))), .66);
    c.save(); c.beginPath(); c.rect(0, 0, 408, h); c.clip();
    c.fillStyle = A.grad(c, 0, 0, 0, h, [[0, '#e7a487'], [.045, '#df6a50'], [.12, '#cf2c2e'], [.3, '#c41a24'], [.7, '#bb141f'], [1, '#ab101b']]); c.fillRect(0, 0, 408, h);
    /* 深浅不匀：果肉透出来的一点点明暗，很淡 */
    for (let i = 0; i < 46; i++) { const x = r() * W, y = 24 + r() * (h - 24), s = 18 + r() * 34, col = r() > .5 ? '232,70,62' : '128,6,18'; for (const k of [-W, 0, W]) { const X = X0 + x + k; if (X < -s || X > 408 + s) continue; const g = c.createRadialGradient(X, y, 0, X, y, s); g.addColorStop(0, `rgba(${col},.13)`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(X - s, y - s, s * 2, s * 2); } }
    /* 每厘米表面在图上是多少点 */
    const N = 400, S = [0]; for (let i = 1; i <= N; i++) { const v = i / N, u = v - 1 / N; S.push(S[i - 1] + PI * (wid(u) + wid(v)) * Math.hypot(H / N, wid(v) - wid(u))); }
    const at = q => { let i = 1; while (i < N && S[i] < q) i++; return (i - 1 + (q - S[i - 1]) / (S[i] - S[i - 1])) / N; }, n = 168;
    for (let i = 0; i < n; i++) { const v = at(S[N] * (.055 + .925 * (i + .5) / n)), x = ((i * .381966 + (r() - .5) * .018) % 1 + 1) % 1 * W, y = v * h + (r() - .5) * 2, dv = .01, ds = Math.hypot(H * dv * 2, wid(Math.min(1, v + dv)) - wid(Math.max(0, v - dv))) / (dv * 2), ky = h / ds, kx = Math.min(W / (2 * PI * Math.max(.12, wid(v))), 220), z = .92 + r() * .2, tw = (r() - .5) * .3, tone = r();
      for (const k of [-W, 0, W]) { const X = X0 + x + k; if (X < -40 || X > 448) continue; c.save(); c.translate(X, y); c.scale(kx * z, ky * z); c.rotate(tw);
        /* 小坑：上沿暗、下沿亮，边是虚的 */
        let g = c.createRadialGradient(0, .005, .03, 0, -.004, .165); g.addColorStop(0, 'rgba(92,2,12,.62)'); g.addColorStop(.45, 'rgba(104,3,14,.42)'); g.addColorStop(1, 'rgba(120,5,16,0)'); c.fillStyle = g; c.fillRect(-.17, -.17, .34, .34);
        g = c.createRadialGradient(0, .125, .01, 0, .125, .085); g.addColorStop(0, 'rgba(246,120,104,.34)'); g.addColorStop(1, 'rgba(246,120,104,0)'); c.fillStyle = g; c.fillRect(-.1, .04, .2, .18);
        /* 籽 */
        c.beginPath(); c.moveTo(0, -.082); c.bezierCurveTo(.05, -.058, .054, .03, 0, .078); c.bezierCurveTo(-.054, .03, -.05, -.058, 0, -.082); c.fillStyle = tone > .72 ? '#c99a3e' : tone > .3 ? '#dcb456' : '#d2ae5c'; c.fill();
        c.beginPath(); c.ellipse(-.012, -.018, .014, .034, .1, 0, 7); c.fillStyle = 'rgba(255,240,190,.62)'; c.fill(); c.restore(); } }
    c.restore();
    /* 萼片：叶绿，中间一条浅脉，两边细脉 */
    c.fillStyle = A.grad(c, 0, 0, 0, h, [[0, '#6f9a48'], [.25, '#4d8234'], [1, '#3f722b']]); c.fillRect(408, 0, 72, h);
    for (let i = 0; i < 34; i++) { c.globalAlpha = .10 + .14 * r(); A.fill(c, r() > .5 ? '#86b45e' : '#28581f', 410 + r() * 68, 0, 1 + r() * 1.6, h); } c.globalAlpha = .55; A.fill(c, '#8fb86a', 441.5, 0, 2, h); c.globalAlpha = 1;
  });

  /* 胶带：只把 STRAWBERRY 收窄一点、往左挪一点，最右边的 Y 不再顶着胶带边。画法照 bot/dev/art/jc.js 的 tape */
  A.add('strawc-tape', 270, 115, (c, w, h) => {
    const T = A.t, en = 'STRAWBERRY', r = A.rnd(en.length * 7 + 3), z = []; z.push([5, 0]); z.push([w - 5, 0]); for (let y = 0; y <= h; y += h / 9) z.push([w - 1 - r() * 6, y]); for (let y = h; y >= 0; y -= h / 9) z.push([1 + r() * 6, y]); c.save(); c.beginPath(); z.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.clip(); c.fillStyle = '#fdfaf0'; c.fillRect(0, 0, w, h); for (let i = 0; i < 130; i++) { c.globalAlpha = .05 + .07 * r(); c.fillStyle = r() > .5 ? '#fff' : '#c9bb94'; if (r() > .4) c.fillRect(r() * w, 0, .8 + r() * 1.6, h); else c.fillRect(0, r() * h, w, .8); } c.restore(); c.globalAlpha = 1;
    T(c, en, w * .475, h * .56, { f: 'Bradley Hand', w: 700, s: h * .56, col: '#1d1c1a', fit: w * .79, st: 1.1, rot: -1.2 }); T(c, '澄清 · 自制', w * .475, h * .88, { f: '行楷-简', s: h * .24, col: '#1d1c1a', fit: w * .8, rot: -1 });
  });

  /* 红薯：左边切面，中间皮（320–480，横着压了一半），最右边一条（480–640）是罐里的泥 */
  A.add('sweetpot-root', 640, 320, (c, w, h) => {
    const r = A.rnd(21), r2 = A.rnd(5); A.fill(c, '#a8503e', 0, 0, 320, h); A.circle(c, 160, 160, 152, { col: '#e98a34' }); const G = c.createRadialGradient(160, 160, 10, 160, 160, 150); G.addColorStop(0, '#f59f45'); G.addColorStop(.75, '#ee8a2c'); G.addColorStop(.93, '#f3a556'); G.addColorStop(1, '#d9742a'); A.circle(c, 160, 160, 148, { col: G });
    for (let i = 0; i < 150; i++) { const a = r() * 7, q = 140 * Math.sqrt(r()); c.globalAlpha = .18; c.save(); c.translate(160 + Math.cos(a) * q, 160 + Math.sin(a) * q); c.rotate(q < 62 ? r2() * 3.1 : a); A.circle(c, 0, 0, 5 + r() * 9 * (q < 62 ? .5 : 1), { ry: q < 62 ? 1.8 : 1.4, col: r() > .5 ? '#ffd29a' : '#c96a18' }); c.restore(); } c.globalAlpha = 1;
    c.save(); c.beginPath(); c.rect(320, 0, 160, h); c.clip(); c.translate(320, 0); c.scale(.5, 1); c.translate(-320, 0);
    c.fillStyle = A.grad(c, 0, 0, 0, h, [[0, '#b4584a'], [.6, '#a54a42'], [1, '#8d3d36']]); c.fillRect(320, 0, 320, h); for (let i = 0; i < 90; i++) { c.globalAlpha = .12 + .2 * r(); A.fill(c, r() > .5 ? '#d98a72' : '#6d2c2a', 320 + r() * 320, r() * h, 18 + r() * 70, 1 + r() * 2.2); } for (let i = 0; i < 12; i++) { c.globalAlpha = .5; A.circle(c, 330 + r() * 300, r() * h, 5 + r() * 8, { ry: 1.6, col: '#5d2422' }); } c.restore(); c.globalAlpha = 1;
    /* 泥：一团团深浅、勺子抹过的痕、短纤维、贴着玻璃的小气孔，都很淡 */
    c.save(); c.beginPath(); c.rect(480, 0, 160, h); c.clip(); A.fill(c, '#dd7a26', 480, 0, 160, h);
    for (let i = 0; i < 90; i++) { const x = 480 + r2() * 160, y = r2() * h, s = 12 + r2() * 34, col = r2() > .5 ? '247,162,80' : '176,82,20', g = c.createRadialGradient(x, y, 0, x, y, s); g.addColorStop(0, `rgba(${col},.24)`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x - s, y - s, s * 2, s * 2); }
    c.lineCap = 'round'; for (let i = 0; i < 7; i++) { const x = 480 + r2() * 160, y = r2() * h, l = 24 + r2() * 34, d = (r2() - .5) * 34; for (const [o, col] of [[-3, '255,190,112'], [4, '146,68,12']]) for (const [lw, al] of [[12, .035], [9, .035], [6, .035], [3, .025]]) { c.beginPath(); c.moveTo(x - l / 2, y + o); c.quadraticCurveTo(x, y + d + o, x + l / 2, y + o + d * .3); c.lineWidth = lw; c.strokeStyle = `rgba(${col},${al})`; c.stroke(); } }
    for (let i = 0; i < 60; i++) { c.save(); c.translate(480 + r2() * 160, r2() * h); c.rotate(r2() * 3.1); c.globalAlpha = .14 + .16 * r2(); A.circle(c, 0, 0, 2 + r2() * 4, { ry: 1, col: r2() > .4 ? '#ffca86' : '#a4551a' }); c.restore(); }
    for (let i = 0; i < 18; i++) { const x = 480 + r2() * 160, y = r2() * h, s = 1.3 + r2() * 2.1; c.globalAlpha = .32; A.circle(c, x, y, s * 1.25, { ry: s, col: '#a65614' }); c.globalAlpha = .28; A.circle(c, x, y + s * .75, s, { ry: s * .4, col: '#ffcd8c' }); } c.restore(); c.globalAlpha = 1;
  });
})();

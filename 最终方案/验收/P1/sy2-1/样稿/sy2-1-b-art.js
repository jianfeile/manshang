/* sy2 组第 1 批样稿的图案：只重画已有的，名字没变。 */
(() => {
  const A = ART, T = A.t, INK = '#1f1d22', KR = '#c79d69';
  /* 从 sy2.js 抄来：手写体（只留吊牌用到的几个字）、牛皮纸纤维 */
  const G = { B: [62, 'M8 3 L7 99 M3 5 C52 -7 60 41 9 48 C74 42 71 105 4 98'], A: [70, 'M3 100 L37 1 L68 100 M15 67 L58 63'], T: [62, 'M1 5 L62 2 M32 4 L31 100'], C: [62, 'M61 17 C45 -9 4 5 4 53 C4 105 45 107 63 83'], H: [66, 'M8 0 L7 100 M60 1 L61 99 M8 51 L60 47'], 0: [58, 'M31 1 C-6 1 -6 100 29 100 C64 100 64 1 27 2'], 4: [58, 'M41 100 L42 0 L2 68 L58 66'], 1: [28, 'M4 21 L20 1 L20 100'], 2: [56, 'M4 22 C8 -8 55 -6 52 28 C50 54 14 76 3 98 L56 96'], '/': [30, 'M28 -4 L2 104'] };
  const hand = (c, s, x, y, o = {}) => {
    const h = o.h || 40, k = h / 100, r = A.rnd((o.seed || 3) + s.length * 31), tr = (o.tr ?? 15), g = [...s.toUpperCase()].map(ch => G[ch] || [34, '']); let W = g.reduce((a, q) => a + q[0] + tr, -tr) * k, sx = o.fit && W > o.fit ? o.fit / W : 1; if (o.fill) sx = o.fill / W; const al = o.a || 'center';
    c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot * Math.PI / 180); c.scale(sx, 1); c.transform(1, 0, -.10, 1, h * .05, 0); c.translate(al === 'center' ? -W / 2 : al === 'right' ? -W : 0, 0); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = o.col || INK; const lw = o.lw || h * .098; let X = 0;
    for (const q of g) { if (q[1]) { const p = new Path2D(q[1]); c.save(); c.translate(X, (r() - .5) * h * .07); c.rotate((r() - .5) * .10); const z = k * (.95 + r() * .10); c.scale(z, z); c.translate(0, -100); for (const [m, al2] of [[1, .90], [.55, .5]]) { c.globalAlpha = al2; c.lineWidth = lw * m / z; c.stroke(p); } c.restore(); } X += (q[0] + tr) * k; } c.restore(); return W * sx;
  };
  const fibre = (c, w, h, seed = 8, n = 240) => { const r = A.rnd(seed); c.save(); for (let i = 0; i < n; i++) { c.globalAlpha = .06 + r() * .20; c.strokeStyle = r() > .42 ? '#7c5427' : '#f3d9ae'; c.lineWidth = .7 + r(); const x = r() * w, y = r() * h, a = r() * 6.3, l = 3 + r() * 10; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l * .5 + r() * 3, y + Math.sin(a) * l * .5, x + Math.cos(a + .4) * l, y + Math.sin(a + .4) * l); c.stroke(); } c.restore(); };
  /* ---------- 椰子朗姆的吊牌 ---------- 左半正面（内容没改），右半是素的背面；孔是真的挖空 */
  A.add('cocorum-tag', 320, 250, (c, W, h) => {
    const w = W / 2, k = w * .2; for (const x of [0, w]) { c.save(); c.translate(x, 0); A.poly(c, [[k, 0], [w - k, 0], [w, k], [w, h], [0, h], [0, k]], { col: KR }); c.clip(); fibre(c, w, h, x ? 13 : 4); c.restore(); }
    for (const x of [w / 2, w * 1.5]) { A.circle(c, x, k * .72, w * .085, { col: '#8f5f30' }); c.save(); c.globalCompositeOperation = 'destination-out'; A.circle(c, x, k * .72, w * .045, { col: '#000' }); c.restore(); }
    hand(c, 'BATCH', w / 2, 98, { h: 22, seed: 4 }); hand(c, '04', w / 2, 146, { h: 36, seed: 8 }); A.line(c, 22, 162, w - 22, 162, 1.5, '#3a2a1a'); hand(c, '12/20', w / 2, 200, { h: 25, seed: 3, col: '#24407c' }); T(c, '40%', w / 2, 230, { f: 'American Typewriter', s: 17, col: '#2b231c', tr: 1 });
  });
  /* ---------- 烤椰丝 ---------- 四列：白、微黄、金黄、焦；一头白一头烤得深，焦色顺着条走，不是四周描一圈 */
  A.add('sy2-coco', 240, 200, (c, w, h) => {
    const r = A.rnd(4); [['#fffaf0', '#f8ebcd', '#dfb677'], ['#fdf4df', '#efd19a', '#bd8445'], ['#f5dfb1', '#dba962', '#99602e'], ['#e3b676', '#bd7f40', '#74421d']].forEach(([a, b, d], i) => {
      const x = i * 60; c.save(); c.beginPath(); c.rect(x, 0, 60, h); c.clip(); A.fill(c, A.grad(c, 0, 0, 0, h, [[0, b], [.10, a], [.52, a], [.86, b], [1, d]]), x, 0, 60, h);
      c.globalAlpha = .34; A.fill(c, A.grad(c, x, 0, x + 60, 0, [[0, d], [.16, 'rgba(230,200,150,0)'], [.88, 'rgba(230,200,150,0)'], [1, b]]), x, 0, 60, h);
      for (let n = 0; n < 34; n++) { c.globalAlpha = .06 + r() * .14; const X = x + r() * 60, Y = r() * h; A.line(c, X, Y, X + r() * 4 - 2, Y + 30 + r() * 90, .6 + r() * 1.1, r() > .5 ? '#fffdf4' : b); }
      for (let n = 0; n < 6; n++) { c.globalAlpha = .10 + r() * .14; A.circle(c, x + r() * 60, h * (.35 + r() * .65), 5 + r() * 10, { ry: 10 + r() * 22, col: r() < .5 ? b : d }); } c.restore(); });
  });
  /* ---------- 鲜姜 ---------- 左边五行是五种节，横着是从根到梢，环纹的位置和 b.js 里的 GP 一样；右上角是断面 */
  A.add('sy2-ginger', 600, 400, (c, w, h) => {
    const W = 420, r = A.rnd(9), GP = [[.06, .15, .26, .34, .44, .55, .63, .72, .80, .88], [.09, .20, .29, .41, .50, .62, .71, .82, .90], [.12, .24, .37, .48, .61, .73, .85], [.10, .23, .33, .47, .58, .70, .83], [.14, .31, .46, .60, .76, .88]];
    A.fill(c, '#d8b988', 0, 0, W, h); c.save(); c.beginPath(); c.rect(0, 0, W, h); c.clip();
    for (let i = 0; i < 420; i++) { c.globalAlpha = .05 + r() * .09; A.circle(c, r() * W, r() * h, 5 + r() * 20, { ry: 4 + r() * 10, col: ['#ecd6aa', '#c29a66', '#d9b494', '#cfa972'][r() * 4 | 0] }); }
    for (let i = 0; i < 520; i++) { c.globalAlpha = .06 + r() * .12; const x = r() * W, y = r() * h; A.line(c, x, y, x + 8 + r() * 26, y + r() * 2 - 1, .6 + r() * .6, r() > .5 ? '#b08855' : '#f1dfb6'); }
    GP.forEach((L, k) => { const y0 = k * 80; c.save(); c.beginPath(); c.rect(0, y0, W, 80); c.clip();
      for (const p of L) { const X = 6 + 408 * p, f = r() * 6, q = 1 + r() * 1.6, ln = (dx, al, col, z) => { c.beginPath(); for (let y = -4; y <= 84; y += 4) c.lineTo(X + dx + Math.sin(y * .075 + f) * q + Math.sin(y * .23 + f * 2) * .5, y0 + y); c.globalAlpha = al; c.lineWidth = z; c.strokeStyle = col; c.stroke(); }; const u = .20 + r() * .42; ln(-2.4, .16, '#9d7343', 6); ln(0, u, '#85592c', 1.1 + r() * .8); ln(2.4, .28, '#f6e7c2', 2); if (r() < .7) { c.globalAlpha = .30; c.beginPath(); const z0 = r() * 40, X2 = X + 7 + r() * 9; for (let y = z0; y <= z0 + 34; y += 4) c.lineTo(X2 + Math.sin(y * .09 + f) * 1.4, y0 + y); c.lineWidth = .9; c.strokeStyle = '#8d6337'; c.stroke(); } }
      A.fill(c, A.grad(c, 6 + 408 * .90, 0, W, 0, [[0, 'rgba(150,112,68,0)'], [.55, 'rgba(150,112,68,.34)'], [1, 'rgba(120,86,50,.70)']]), W * .85, y0, W * .15, 80); c.restore(); });
    for (let i = 0; i < 26; i++) { c.globalAlpha = .16 + r() * .22; A.circle(c, r() * W, r() * h, 1.2 + r() * 2.4, { ry: 1 + r() * 1.6, col: '#7a5228' }); } c.restore();
    /* 断面：皮是一道细边；皮层和芯子差不多一个颜色，中间一道细环线，纤维点沿着环线里侧密一些，往外有一点放射的丝 */
    A.fill(c, '#ecd68e', W, 0, w - W, h); const X = 510, Y = 100, ring = q => { c.beginPath(); for (let i = 0; i <= 72; i++) { const a = i / 72 * 6.2832, z = q * (1 + .030 * Math.sin(a * 3 + .6) + .020 * Math.sin(a * 5 + 1) + .012 * Math.sin(a * 11 + 2)); c.lineTo(X + Math.cos(a) * z, Y + Math.sin(a) * z); } c.closePath(); };
    A.circle(c, X, Y, 90, { col: '#a67b48' }); A.circle(c, X, Y, 86, { col: '#dcc386' }); const g = c.createRadialGradient(X - 8, Y + 6, 4, X, Y, 86); for (const [q, v] of [[0, '#ead28a'], [.45, '#edd692'], [.80, '#efda9a'], [1, '#ebd798']]) g.addColorStop(q, v); c.fillStyle = g; A.circle(c, X, Y, 85, { col: g });
    c.save(); A.circle(c, X, Y, 85, {}); c.clip(); for (let i = 0; i < 26; i++) { c.globalAlpha = .06 + r() * .08; A.circle(c, X + (r() - .5) * 150, Y + (r() - .5) * 150, 8 + r() * 20, { ry: 6 + r() * 14, col: r() > .5 ? '#fbf0c4' : '#d9b865' }); }
    for (let i = 0; i < 120; i++) { const a = r() * 6.283, q = 12 + r() * 62, l = 4 + r() * 10; c.globalAlpha = .07 + r() * .12; A.line(c, X + Math.cos(a) * q, Y + Math.sin(a) * q, X + Math.cos(a + .05) * (q + l), Y + Math.sin(a + .05) * (q + l), .7 + r() * .5, r() > .45 ? '#b8923f' : '#fff6d2'); }
    for (const [q, al, z, col] of [[69, .10, 6, '#c39f55'], [69.5, .34, 1.3, '#a98440']]) { ring(q); c.globalAlpha = al; c.lineWidth = z; c.strokeStyle = col; c.stroke(); }
    for (let i = 0; i < 260; i++) { const a = r() * 6.283, q = r() < .38 ? 56 + r() * 11 : Math.sqrt(r()) * 82; c.globalAlpha = .16 + r() * .26; A.circle(c, X + Math.cos(a) * q, Y + Math.sin(a) * q, .7 + r() * .9, { col: r() > .28 ? '#b78d3c' : '#fdf5cf' }); } c.restore(); c.globalAlpha = 1;
  });
})();

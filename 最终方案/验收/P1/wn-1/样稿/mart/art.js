(() => {
  const A = ART, T = A.t, PI = Math.PI;
  /* ---------- 马天尼 ---------- 圆标、下标、颈标、背标、玻璃凸字。红、白两瓶同一套画法，只换颜色 */
  const RO = { bg: '#f7f5f2', pat: '#d9d3c8', rim: '#bfc1c2', ink: '#a02a2e', fig: '#a8383a', sig: '#a32a2d', low: '#f5f3f0', arm: '#ddd6c8', bbg: '#e9e7e3', brim: '#b9bbbd', neck: '#98262d' };
  const BI = { bg: '#e6e9eb', pat: '#b3bac1', rim: '#a4abb1', ink: '#2b425a', fig: '#46596d', sig: '#3f6482', low: '#d6dade', arm: '#b1b8bf', bbg: '#e2e5e7', brim: '#aeb4b9', thru: '150,164,96', neck: '#27507a' };
  const RED = '#d92e26', BAR = '#191b1e', SIL = '#d9dcdf';
  /* 弧形字正好铺满 span 度；mid 是字高中线的半径，cap 是大写字高占字号的比例 */
  const ring = (c, str, x, y, mid, span, o) => { const up = o.up !== false, r = mid + (up ? -1 : 1) * o.s * (o.cap || .71) / 2; c.save(); c.font = `${o.w || 400} ${o.s}px "${o.f}"`; const W = [...str].reduce((a, ch) => a + c.measureText(ch).width, 0); c.restore(); A.arc(c, str, x, y, r, { ...o, tr: (span * PI / 180 * r - W) / (str.length - .5) }); };
  const dot = (c, x, y, r, deg, up, col, s) => { const a = deg * PI / 180; A.circle(c, x + r * Math.sin(a), y + (up ? -1 : 1) * r * Math.cos(a), s, { col }); };
  /* 底纹：淡淡的卷藤 */
  const vine = (c, x, y, k, rot, flip, col) => { c.save(); c.translate(x, y); c.rotate(rot * PI / 180); c.scale(flip ? -k : k, k); c.strokeStyle = c.fillStyle = col; c.lineWidth = 1.3 / k; c.lineCap = 'round'; c.stroke(new Path2D('M-34 14 C-22 -2 -4 -12 8 -4 C18 4 10 18 1 13 C-6 8 1 0 6 5 M-14 -4 C-20 -18 -10 -28 0 -23 C8 -18 3 -9 -3 -13 M8 -4 C20 -16 36 -14 37 -3 C38 7 26 9 25 1 M-34 14 C-40 6 -39 -4 -32 -7')); for (const [a, b, q] of [[-25, 1, -1.1], [14, -14, -.3], [-3, 18, .6], [34, 8, 1.2], [-9, -28, -.9]]) { c.beginPath(); c.ellipse(a, b, 5.5, 2.4, q, 0, 7); c.fill(); } c.restore(); };
  /* 带翅膀的人像：头朝右，双手捧一束花草，衣摆往左下飘。自己画的简化图形，框 120 × 90 */
  const angel = (c, X, Y, k, ink, bg) => {
    c.save(); c.translate(X, Y); c.scale(k, k); c.lineJoin = c.lineCap = 'round'; const f = (d, col, a = 1) => { c.globalAlpha = a; c.fillStyle = col; c.fill(new Path2D(d)); c.globalAlpha = 1; }, l = (d, w, col = ink) => { c.lineWidth = w; c.strokeStyle = col; c.stroke(new Path2D(d)); };
    /* 翅膀：长羽、中羽、短羽三层，从根画到尖 */
    const wing = (n, A0, A1, tips, wd, al) => { for (let i = 0; i < n; i++) { const t = i / (n - 1), x = A0[0] + (A1[0] - A0[0]) * t, y = A0[1] + (A1[1] - A0[1]) * t, g = t * (tips.length - 1), m = Math.min(tips.length - 2, g | 0), X = tips[m][0] + (tips[m + 1][0] - tips[m][0]) * (g - m), Y = tips[m][1] + (tips[m + 1][1] - tips[m][1]) * (g - m), dx = X - x, dy = Y - y, L = Math.hypot(dx, dy), u = -dy / L * wd, v = dx / L * wd; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + dx * .4 - u, y + dy * .4 - v - 1.5, x + dx * .85 - u, y + dy * .85 - v, X, Y); c.bezierCurveTo(x + dx * .85 + u, y + dy * .85 + v, x + dx * .4 + u, y + dy * .4 + v - 1.5, x, y); c.closePath(); c.fillStyle = bg; c.fill(); c.globalAlpha = al; c.fillStyle = ink; c.fill(); c.globalAlpha = 1; c.lineWidth = .6; c.strokeStyle = ink; c.stroke(); } };
    wing(12, [40, 10], [62, 32], [[2, 39], [0, 47], [4, 54], [15, 54], [31, 49], [42, 43]], 2, .30); wing(9, [44, 7], [63, 28], [[17, 27], [16, 33], [22, 38], [34, 38], [46, 35]], 2, .5); wing(7, [48, 5], [64, 24], [[31, 14], [30, 20], [35, 26], [44, 28], [53, 28]], 1.9, .75);
    l('M67 25 C66 12 58 3 47 4 C36 6 27 16 15 28', 1.5);
    /* 飘起的披帛和裙摆 */
    f('M66 44 C54 40 46 44 40 50 C34 55 26 54 16 58 C24 62 32 62 38 60 C30 66 18 66 6 72 C2 75 3 79 7 80 L13 79 C24 80 34 82 44 84 C54 86 64 84 72 76 C80 68 82 56 78 46 Z', bg); f('M66 44 C54 40 46 44 40 50 C34 55 26 54 16 58 C24 62 32 62 38 60 C30 66 18 66 6 72 C2 75 3 79 7 80 L13 79 C24 80 34 82 44 84 C54 86 64 84 72 76 C80 68 82 56 78 46 Z', ink, .42);
    l('M66 44 C54 40 46 44 40 50 C34 55 26 54 16 58 C24 62 32 62 38 60 C30 66 18 66 6 72 C2 75 3 79 7 80 L13 79 C24 80 34 82 44 84 C54 86 64 84 72 76 C80 68 82 56 78 46', 1);
    l('M72 48 C66 58 54 64 40 68 M76 50 C72 62 60 72 46 76 M78 54 C76 66 68 76 58 81 M66 47 C58 52 50 56 42 59 M34 71 C26 73 18 74 11 75 M58 54 C54 58 48 61 44 62', .9); l('M74 49 C69 60 57 68 43 72 M62 49 C55 53 48 56 41 57 M30 74 C24 76 18 77 14 77', .8, bg);
    /* 脚 */
    f('M8 78 C4 82 6 88 9 90 C12 89 13 84 16 79 Z', bg); l('M8 78 C4 82 6 88 9 90 C12 89 13 84 16 79', .8);
    /* 身子、手臂 */
    f('M64 22 C60 30 60 40 66 46 L78 47 C82 40 80 30 76 24 Z', bg); l('M64 22 C60 30 60 40 66 46 M78 47 C80 44 81 41 81 38', .9); l('M67 42 C71 45 75 45 79 44', .8);
    f('M75 25 C80 30 83 36 84 41 C87 42 90 40 91 37 C92 31 92 25 91 20 L87 20 C87 25 87 30 86 33 C84 29 81 25 78 23 Z', bg); l('M75 25 C80 30 83 36 84 41 C87 42 90 40 91 37 C92 31 92 25 91 20 M87 20 C87 25 87 30 86 33 C84 29 81 25 78 23', .85);
    /* 头和头发 */
    f('M73 12 C75 7 83 6 87 10 C88 13 88 17 85 19 C81 22 75 21 73 17 Z', bg); l('M86 9 C87.5 11.5 88.5 13 87.6 14.6 C88 17 86 19.5 82.5 20.4', .8); f('M72 17 C67 15 68 8 73 6 C78 2 87 3 89 8 C86 8.6 83 9 81.5 11 C81 14 79 15.6 77 16 C76 18.5 74 19.5 72 17 Z', ink, .9);
    /* 花束 */
    f('M88 19 C93 17 97 20 99 25 L93 29 C90 26 88 23 88 19 Z', ink, .55); for (const [x, y, r, q] of [[99, 24, 6, .2], [104, 23, 6, -.3], [108, 27, 6, .1], [111, 32, 6, .4], [109, 38, 6, .9], [104, 42, 6, 1.3], [99, 39, 6, 1.7], [97, 33, 6, .7], [103, 32, 6, .6], [113, 38, 5, .8], [106, 47, 5, 1.5], [100, 45, 5, 1.9], [94, 38, 5, 2.1], [109, 21, 5, -.5]]) { c.save(); c.translate(x, y); c.rotate(q); c.beginPath(); c.ellipse(0, 0, r * .72, r * .34, 0, 0, 7); c.fillStyle = bg; c.fill(); c.globalAlpha = .72; c.fillStyle = ink; c.fill(); c.globalAlpha = 1; c.lineWidth = .5; c.strokeStyle = ink; c.stroke(); c.restore(); }
    c.restore();
  };
  /* 跃起的公牛（盾徽里那只），自己画的剪影 */
  const bull = (c, x, y, k, col) => A.path(c, 'M-30 38 L-26 20 C-34 14 -34 0 -24 -8 C-12 -16 0 -18 8 -26 C10 -34 18 -38 26 -36 L30 -44 L32 -35 L40 -40 L36 -31 C42 -27 46 -22 44 -18 C38 -14 32 -18 28 -16 C26 -10 22 -2 14 4 L30 0 L36 8 L30 10 L27 6 L14 12 L24 18 L20 26 L16 24 L17 20 L4 16 C-4 18 -10 18 -14 22 L-10 38 L-18 38 L-20 26 L-22 38 Z M-28 -4 C-40 -14 -34 -26 -42 -34 C-30 -30 -32 -14 -22 -10 Z', { x: x - 4 * k, y, k, col });
  const stamp = (c, x, y, r, col) => { const o = { f: 'Avenir Next', w: 700, s: r * .3, col }; ring(c, 'MARTINI & ROSSI', x, y, r * .86, 218, o); ring(c, 'ITALIA', x, y, r * .86, 74, { ...o, up: false }); for (const a of [-122, 122]) dot(c, x, y, r * .86, a, true, col, r * .06); T(c, 'M', x, y + r * .34, { f: 'Copperplate', w: 700, s: r * 1.16, col }); };
  const crest = (c, x, y, w, h, col, lw) => { A.shield(c, x, y, w, h, { st: lw, stc: col }); bull(c, x, y - h * .03, w / 116, col); };
  /* 签名：Martini 往右上走，M 的长腿甩到左下；e 单独一个；Rossi 底下一道回勾。框约 245 × 120 */
  const sign = (c, k, x, y, col, tail = 1) => { c.save(); c.translate(x, y); c.scale(k, k); const o = { f: 'SignPainter', col, st: .25, stc: col }; T(c, 'Martini', 85, 58, { ...o, s: 68, rot: -21, fill: 158 }); T(c, 'e', 125, 76, { ...o, s: 41, rot: -14 }); T(c, 'Rossi', 193, 67, { ...o, s: 62, rot: -21, fill: 104 }); c.fillStyle = c.strokeStyle = col; c.lineCap = 'round'; if (tail) c.fill(new Path2D('M11 62 C10.6 78 7.4 95 2 109 C0 115 7 117 9 111 C13.6 98 16.4 82 17 66 Z')); c.lineWidth = 4; c.stroke(new Path2D('M147 79 C142 93 146 104 156 103.5 C168 103 172 91 164 88.5 C158 87 154 93 160 97')); c.fill(new Path2D('M157 98 C184 104 222 81 250 49 C223 73 186 93 161 94 Z')); c.restore(); };
  /* 赛车条纹：深蓝、浅蓝相间，红在正中，一共 12 格 */
  const bars = (c, x, u, y, h) => ['#1b2532', '#5aaee0', '#1b2532', '#5aaee0', '#1b2532', RED, RED, '#1b2532', '#5aaee0', '#1b2532', '#5aaee0', '#1b2532'].forEach((k, i) => A.fill(c, k, x + (i - 6) * u, y, u + (i < 11 ? .5 : 0), h));

  /* 瓶面是弯的：标贴上去两边缩窄、中间显宽。外形照画布画，里面的字和图形先横着收窄 k 倍，正面看才是正圆、正常字宽 */
  const slim = (c, x, k, fn) => { c.save(); c.translate(x, 0); c.scale(k, 1); c.translate(-x, 0); fn(); c.restore(); };
  const disc = (c, W, h, s) => {
    const w = h, x = w / 2, y = h / 2, R = w / 2 - 2; c.scale(W / w, 1); A.circle(c, x, y, R, { col: s.rim }); A.circle(c, x, y, R - 11, { col: s.bg }); c.save(); A.circle(c, x, y, R - 12); c.clip();
    /* 底纹：两边卷藤、底下两枚钱币、几道细弧 */
    c.globalAlpha = .8; for (const q of [-1, 1]) { for (const [a, r, k, t] of [[74, 196, 1.05, 60], [58, 166, .8, 10], [104, 200, 1.05, 110], [122, 166, 1, 150], [139, 205, .9, 100], [84, 150, .7, 90], [66, 118, .62, 30], [96, 158, .8, 200], [113, 138, .66, 40], [131, 168, .8, 330], [152, 196, .7, 60]]) { const g = q * a * PI / 180; vine(c, x + r * Math.sin(g), y - r * Math.cos(g), k, q * t, q < 0, s.pat); } A.circle(c, x + q * 50, y + 194, 40, { col: s.bg, st: 1.6, stc: s.pat }); A.circle(c, x + q * 50, y + 194, 33, { st: 1, stc: s.pat }); A.path(c, 'M-9 22 C-10 14 -15 8 -13 -2 C-12 -14 0 -20 9 -14 C13 -11 12 -6 14 -1 L18 5 L13 7 C14 13 10 15 5 14 L6 22 Z', { x: x + q * 50, y: y + 192, k: 1, flip: q > 0, st: 1.3, stc: s.pat }); }
    for (const q of [-1, 1]) A.path(c, 'M-52 8 C-44 -10 -26 -14 -8 -6 C8 0 26 2 42 -12 C50 -18 58 -12 52 -5 C46 0 40 -6 44 -11 M-52 8 C-56 14 -48 20 -43 14 C-40 8 -47 6 -50 10 M-44 15 C-38 0 -22 -2 -6 6 C10 13 32 13 51 -3', { x: x + q * 82, y: 136, k: 1, flip: q > 0, st: 1.3, stc: s.pat });
    c.strokeStyle = s.pat; c.lineWidth = 1.5; for (const [r, a, b] of [[215, -62, -5], [215, 5, 62], [161, 128, 232], [165, 128, 232], [215, 215, 250], [215, 110, 145]]) { c.beginPath(); c.arc(x, y, r, (a - 90) * PI / 180, (b - 90) * PI / 180); c.stroke(); } c.restore();
    slim(c, x, .9, () => {
      /* 圈字之前先把字底下的花纹擦淡 */
      c.save(); c.globalAlpha = .8; c.strokeStyle = s.bg; for (const [r, a, d, lw] of [[192, -33, 17, 21], [192, 36, 17, 21], [139, 180, 41, 19], [187, 180, 48, 26], [214, 180, 33, 15]]) { c.lineWidth = lw; c.beginPath(); c.arc(x, y, r, (a - d - 90) * PI / 180, (a + d - 90) * PI / 180); c.stroke(); } A.fill(c, s.bg, 68, y + 56, 66, 32); A.fill(c, s.bg, 348, y + 56, 72, 32); c.restore();
      const F = { f: 'Avenir Next', w: 700, col: s.ink }; ring(c, 'TORINO', x, y, 192, 27.5, { ...F, s: 15.5, at: -33 }); ring(c, 'ITALIA', x, y, 192, 25, { ...F, s: 15.5, at: 36 }); for (const q of [-1, 1]) { dot(c, x, y, 192, 51 * q, true, s.ink, 2.4); dot(c, x, y, 187, 44 * q, false, s.ink, 3); dot(c, x, y, 187, 48.5 * q, false, s.ink, 3); }
      angel(c, 187, 22, 1, s.fig, s.bg); T(c, '1863', x, 134, { f: 'Impact', s: 21.5, col: s.ink, fill: 45 }); T(c, 'DAL', 172, 123, { ...F, s: 12, tr: 2.4 }); T(c, 'M&R', 308, 123, { ...F, s: 12, tr: 1.6 });
      A.circle(c, x, y, 101, { ry: 97.5, col: RED }); A.fill(c, BAR, x - 214, y - 44.5, 428, 89); T(c, 'MARTINI', x, y + 32.5, { f: 'Gill Sans', w: 700, s: 95, col: '#f6f5f2', fill: 393, st: 2.2, stc: '#f6f5f2' });
      T(c, '75cl e', 100, y + 84, { f: 'DIN Condensed', w: 700, i: 1, s: 35, col: s.ink, rot: -2 }); T(c, '15% vol', 382, y + 84, { f: 'DIN Condensed', w: 700, i: 1, s: 35, col: s.ink, rot: -2 }); A.circle(c, 442, 292, 4.8, { st: 1, stc: s.ink }); T(c, 'R', 442, 294.7, { f: 'Avenir Next', w: 700, s: 7.4, col: s.ink });
      ring(c, 'MARTINI & ROSSI', x, y, 139, 76, { ...F, s: 14.5, up: false }); ring(c, 'L’APERITIVO', x, y, 187, 76, { f: 'Copperplate', w: 700, s: 33, cap: .56, col: s.ink, up: false }); ring(c, 'CASA FONDATA IN ITALIA', x, y, 214.5, 62, { ...F, s: 13, up: false });
    });
    c.save(); c.globalCompositeOperation = 'destination-out'; A.path(c, 'M-25 2 C-15 1 -16 -13 0 -13 C16 -13 15 1 25 2 Z', { x, y: y + R, col: '#000' }); c.restore();
  };
  const low = (c, W, h, s, name) => {
    const w = 440, x = w / 2, D = 19, B = 6, e = 10; c.save(); c.scale(W / w, 1); c.beginPath(); c.moveTo(2, 14); c.quadraticCurveTo(2, 2, 14, 3.5); c.quadraticCurveTo(x, 2 * D - 1, w - 14, 3.5); c.quadraticCurveTo(w - 2, 2, w - 2, 14); c.lineTo(w - e, h - B - 14); c.quadraticCurveTo(w - e, h - B - 2, w - e - 12, h - B - 1); c.quadraticCurveTo(x, h + B - 2, e + 12, h - B - 1); c.quadraticCurveTo(e, h - B - 2, e, h - B - 14); c.closePath(); c.fillStyle = s.low; c.fill(); c.clip();
    /* 两边淡淡的王冠盾徽、上下沿的双线、右下角的叶子 */
    for (const q of [-1, 1]) { const X = x + q * 178, Y = 66; c.globalAlpha = .9; A.crown(c, X, Y - 32, 40, s.arm); A.shield(c, X, Y + 8, 46, 58, { st: 2.2, stc: s.arm }); A.line(c, X, Y - 20, X, Y + 34, 1.6, s.arm); A.line(c, X - 22, Y + 2, X + 22, Y + 2, 1.6, s.arm); A.star(c, X - 11, Y - 9, 5, s.arm); A.star(c, X + 11, Y + 15, 5, s.arm); for (const p of [-1, 1]) A.path(c, 'M0 26 C10 12 2 -4 8 -22 M4 8 C12 6 14 0 13 -6', { x: X + p * 26, y: Y + 6, k: 1, flip: p < 0, st: 1.8, stc: s.arm }); } c.globalAlpha = 1;
    c.strokeStyle = s.arm; for (const [a, lw] of [[7, 1.6], [11, 1]]) { c.lineWidth = lw; c.beginPath(); c.moveTo(18, 3.5 + a); c.quadraticCurveTo(x, 2 * D - 1 + a, w - 18, 3.5 + a); c.stroke(); } for (const [a, lw] of [[7, 1.6], [12, 1.6]]) for (const [p, q] of [[24, 140], [300, w - 24]]) { c.lineWidth = lw; const g = X => h - B - 1 - a + 2 * B * .5 * (1 - ((X - x) / (x - 22)) ** 2); c.beginPath(); c.moveTo(p, g(p)); c.quadraticCurveTo((p + q) / 2, 2 * g((p + q) / 2) - (g(p) + g(q)) / 2, q, g(q)); c.stroke(); } for (const [X, Y, r] of [[398, 214, -60], [410, 222, -20], [392, 226, -110], [236, 232, -70], [250, 236, -20]]) A.leaf(c, X, Y, 19, r, s.arm);
    slim(c, x, .9, () => {
      c.save(); c.beginPath(); c.rect(154, h - 28, 132, 28); c.clip(); bars(c, x, 11, h - 25, 30); c.restore();
      const n = name.length > 5 ? 277 : 253; T(c, name, x, 78, { f: 'Copperplate', w: 700, s: 57, col: s.ink, fill: n, tr: 16 }); T(c, 'L’APERITIVO', x, 97, { f: 'Futura', w: 400, s: 15, col: s.arm, tr: 8, fill: n * .95 });
      [['VERMOUTH ' + name + ' DI MARTINI & ROSSI', 364, 115], ['CASA FONDATA IN ITALIA NEL 1863', 376, 129], ['VINO AROMATIZZATO · TORINO · ITALIA', 368, 143]].forEach(([q, W, Y]) => T(c, q, x, Y, { f: 'Avenir Next', w: 700, s: 12.8, tr: 3, col: s.ink, fill: W }));
      T(c, 'DAL 1863', 108, 170, { f: 'Avenir Next', w: 500, s: 20, col: s.ink, tr: 2, fill: 104 }); for (const [a, b] of [[22, 46], [170, 240], [352, 376], [404, 420]]) A.line(c, a, 163, b, 163, 1.7, s.ink);
      stamp(c, 84, 206, 21, s.ink); crest(c, 135, 206, 31, 40, s.ink, 1.8); sign(c, .88, 187, 148, s.sig);
    }); c.restore();
  };
  /* 颈标：正面条纹加银色签名，背面只有小盾徽和圆章 */
  const neck = (c, w, h, base) => {
    A.fill(c, base, 0, 0, w, h); bars(c, w / 2, 11, 0, h); sign(c, 1.14, 146, 47, SIL, 0); for (const y of [0, h - 9]) A.fill(c, SIL, 0, y, w, 9);
    const X = 506; T(c, 'DAL', X, 70, { f: 'Avenir Next', w: 700, s: 13, tr: 2, col: SIL }); crest(c, X, 98, 35, 45, SIL, 2.2); T(c, '1863', X, 137, { f: 'Avenir Next', w: 700, s: 13, tr: 2, col: SIL }); stamp(c, 74, 98, 26, SIL);
  };
  /* 背标：圆的，比正面圆标小一圈，上沿齐平；顶上小黑条红球，中下部条码。白瓶酒色浅，从背后能看见正面圆标的反面：背标底下垫淡淡一圈橄榄绿，半透明、边缘发虚（s.thru） */
  const back = (c, W, H, s) => {
    const w = 350, x = w / 2, y = w / 2, R = 173; c.save(); c.translate(W / 2, 181.5); c.scale(1.026, 1.017); c.translate(-x, -y); A.circle(c, x, y, R, { col: s.brim }); A.circle(c, x, y, R - 6, { col: s.bbg }); c.save(); A.circle(c, x, y, R - 8); c.clip(); const dk = '#2e2f33', rd = '#b32c2c'; slim(c, x, .935, () => {
    A.circle(c, x, 46, 23, { col: RED }); A.fill(c, BAR, x - 49, 35, 98, 22); T(c, 'MARTINI', x, 53.5, { f: 'Gill Sans', w: 700, s: 22, col: '#f6f5f2', fill: 88 }); T(c, 'TORINO', 86, 62, { f: 'Avenir Next', w: 700, s: 8, tr: 2, col: rd, rot: -26 }); T(c, 'ITALIA', w - 86, 62, { f: 'Avenir Next', w: 700, s: 8, tr: 2, col: rd, rot: 26 });
    T(c, 'VERMOUTH', x, 90, { f: 'Avenir Next Condensed', w: 700, s: 20, tr: 2, col: dk, fill: 170 }); T(c, 'Martini', 92, 126, { f: 'SignPainter', s: 38, col: rd, rot: -8 }); for (const [X, Y, W, n, k] of [[142, 104, 74, 6, 1], [228, 104, 82, 6, 2], [46, 142, 84, 5, 3], [142, 146, 166, 5, 4]]) A.tiny(c, X, Y, W, n, { s: 3.6, g: 6.6, a: 'left', col: dk, op: .72, seed: k });
    T(c, '15% vol', 64, 208, { f: 'DIN Condensed', w: 700, s: 20, col: dk }); T(c, '75cl e', 64, 230, { f: 'DIN Condensed', w: 700, s: 20, col: dk }); A.fill(c, '#f6f6f4', 98, 184, 158, 60); const r = A.rnd(9); let X = 106; while (X < 246) { const b = 1.4 + r() * 3.2; A.fill(c, '#1c1d20', X, 188, b, 42); X += b + 1.4 + r() * 2.6; } T(c, '8 001863 001863', 177, 241.5, { f: 'Helvetica Neue', w: 500, s: 10, tr: 1.6, col: '#1c1d20', fill: 134 }); A.fill(c, '#b9bbbc', 96, 250, 162, 17); A.tiny(c, 106, 256, 140, 1, { s: 9, a: 'left', just: 1, col: '#707275', op: .8, seed: 6 }); A.tiny(c, 266, 190, 54, 8, { s: 3.6, g: 6.6, a: 'left', col: rd, op: .8, seed: 8 });
    A.tiny(c, 92, 276, 166, 2, { s: 3.4, g: 6.4, col: dk, op: .7, seed: 6 }); A.tiny(c, 112, 296, 128, 1, { s: 12, a: 'left', just: 1, col: rd, op: .9, seed: 21 }); A.tiny(c, 128, 311, 94, 1, { s: 3.4, col: dk, op: .7, seed: 4 }); }); c.restore();
    c.save(); c.globalCompositeOperation = 'destination-out'; A.path(c, 'M-18 2 C-11 1 -12 -10 0 -10 C12 -10 11 1 18 2 Z', { x, y: y + R, col: '#000' }); c.restore(); c.restore();
    if (s.thru) { const k = 194, g = c.createRadialGradient(0, 0, 0, 0, 0, k); for (const [t, q] of [[0, .38], [.92, .38], [.96, .19], [1, 0]]) g.addColorStop(t, `rgba(${s.thru},${q})`); c.save(); c.globalCompositeOperation = 'destination-over'; c.translate(W / 2, 201.5); c.scale(209 / k, 1); c.fillStyle = g; c.fillRect(-k, -k, k * 2, k * 2); c.restore(); }
  };
  for (const [id, s, n] of [['svermouth', RO, 'ROSSO'], ['bianco', BI, 'BIANCO']]) { A.add(id + '-disc', 520, 480, (c, w, h) => disc(c, w, h, s)); A.add(id + '-low', 450, 260, (c, w, h) => low(c, w, h, s, n)); A.add(id + '-neck', 560, 206, (c, w, h) => neck(c, w, h, s.neck)); A.add(id + '-back', 440, 400, (c, w, h) => back(c, w, h, s)); }

  /* ---------- 玻璃上的凸字 ----------
     绕瓶一圈的图是按角度铺的：字先按厘米写平，再按瓶身截面一行一行换算成角度贴过去，字就不会被拉宽压窄。
     正面、背面：肩上一道弧形 ITALIA；两个窄侧面：圆头长凹槽，里面竖排 MARTINI */
  A.add('mart-italia', 750, 516, (c, w, h) => {
    const Y0 = 4.7, Y1 = 21.9, HW = [[4.7, 3.78], [6.1, 3.68], [10, 3.83], [16, 4.1], [19.7, 4.25], [21.9, 3.72]], K = .8, SQ = .68, RC = 2.7, P = 44, k = 2, W = w * k, H = h * k;
    const flat = (cw, f) => { const o = document.createElement('canvas'); o.width = Math.ceil(cw * P); o.height = Math.ceil((Y1 - Y0) * P); const q = o.getContext('2d'); q.textBaseline = 'alphabetic'; q.translate(o.width / 2, 0); f(q, v => (Y1 - v) * P); return { w: o.width, h: o.height, d: q.getImageData(0, 0, o.width, o.height).data }; };
    const face = flat(7, (q, y) => { ring(q, 'ITALIA', 0, y(21.35 - 5.2), 5.2 * P, 42, { f: 'Avenir Next', w: 600, s: .62 * P / .71, col: '#000' }); q.lineCap = 'round'; for (const s of [-1, 1]) A.line(q, s * 2.95 * P, y(20.73), s * 2.36 * P, y(20.98), .13 * P, '#000'); q.beginPath(); q.arc(0, y(13.6), 5.5 * P, -PI / 2 - .56, -PI / 2 + .56); q.lineWidth = .15 * P; q.strokeStyle = A.grad(q, -2.95 * P, 0, 2.95 * P, 0, [[0, 'rgba(0,0,0,0)'], [.3, 'rgba(0,0,0,.5)'], [.7, 'rgba(0,0,0,.5)'], [1, 'rgba(0,0,0,0)']]); q.stroke(); });
    const side = flat(3.4, (q, y) => { q.translate(1.08 * P, y(11.45)); q.rotate(-PI / 2); T(q, 'MARTINI', 0, 0, { f: 'Avenir Next Condensed', w: 700, s: 2.16 * P / .71, fill: 11.2 * P, tr: 14 }); });
    const smp = (g, s, r) => { const X = g.w / 2 + s * P - .5, i = X | 0, a = X - i, j = Math.min(g.h - 2, r | 0), b = r - j; if (X < 0 || i >= g.w - 1) return 0; const v = (x, y) => g.d[(y * g.w + x) * 4 + 3]; return (v(i, j) * (1 - a) + v(i + 1, j) * a) * (1 - b) + (v(i, j + 1) * (1 - a) + v(i + 1, j + 1) * a) * b; };
    const im = new ImageData(W, H), S = new Float32Array(92), Q = PI / 2;
    for (let j = 0; j < H; j++) {
      const y = Y1 - (j + .5) / H * (Y1 - Y0), r = (j + .5) / H * side.h - .5; let i = 1; while (i < HW.length - 1 && HW[i][0] < y) i++; const a = HW[i - 1], b = HW[i], hw = a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]), hd = hw * K, cx = hw - RC, cz = hd - RC;
      /* 从正面中线起，转多少度走了多少厘米 */
      let X = 0, Z = 0; for (let n = 0; n <= 90; n++) { const t = n * PI / 180, u = Math.sin(t), v = Math.cos(t), re = 1 / Math.hypot(u / hw, v / hd), tx = hw / Math.max(u, 1e-5), tz = hd / Math.max(v, 1e-5), m = u * cx + v * cz, rs = tx * v <= cz ? tx : tz * u <= cx ? tz : m + Math.sqrt(Math.max(0, m * m - cx * cx - cz * cz + RC * RC)), q = re + (rs - re) * SQ; S[n] = n ? S[n - 1] + Math.hypot(q * u - X, q * v - Z) : 0; X = q * u; Z = q * v; } S[91] = S[90];
      const arc = t => { const d = t * 180 / PI, n = Math.min(90, d | 0); return S[n] + (S[n + 1] - S[n]) * (d - n); };
      for (let i = 0; i < W; i++) {
        const an = ((i + .5) / W - .5) * 2 * PI, f = Math.abs(an) > Q ? an - Math.sign(an) * PI : an, t = Math.abs(f); let v = smp(face, Math.sign(f) * arc(t), r);
        const s = (Math.abs(an) < Q ? -1 : 1) * Math.sign(an) * (S[90] - arc(t)), e = Math.abs(s); if (e < 2.4) { const g = Math.hypot(Math.max(0, e - .1), Math.max(0, Math.abs(y - 11.75) - 5.4)) - 1.42; v = Math.max(v, smp(side, s, r), 255 * Math.min(1, Math.max(0, g / .035 + .5)) * Math.max(0, 1 - Math.max(0, g) / .42) ** 2); }
        im.data[(j * W + i) * 4 + 3] = v;
      }
    }
    const o = document.createElement('canvas'); o.width = W; o.height = H; o.getContext('2d').putImageData(im, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(o, 0, 0, w, h);
  });
  A.add('mart-1863', 294, 150, (c, w, h) => { ring(c, 'FONDATA NEL', w / 2, 33 + 700, 700, 21.6, { f: 'Avenir Next Condensed', w: 600, s: 42, col: '#000' }); T(c, '1863', w / 2, 118, { f: 'Bodoni 72', s: 78, w: 700, tr: 10, fill: 200 }); });
})();

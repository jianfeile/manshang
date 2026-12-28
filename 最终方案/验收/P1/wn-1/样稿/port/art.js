/* 山地文宝石红波特：重画正标、背标、封签、颈套。版式、字的大小和位置照真瓶照片量，人像、徽章、签名都是自己画的简化图形 */
(() => {
  const A = ART, T = A.t, K = '#1b1a1b', AN = 'Avenir Next', AC = 'Avenir Next Condensed', SC = 'Superclarendon', AT = 'American Typewriter';
  /* 小型大写：小写字母变成小一号的大写，*and* 之间排斜体；W 是整行宽，字距自动匀开 */
  const caps = (c, str, x, y, W, o) => { const q = []; let it = false; for (const ch of str) { if (ch === '*') { it = !it; continue; } const lo = !it && ch !== ch.toUpperCase(), s = lo ? o.s * (o.k || .78) : o.s, t = lo ? ch.toUpperCase() : ch; c.font = `${it ? 'italic ' : ''}${o.w} ${s}px "${o.f}"`; q.push([t, s, it, c.measureText(t).width]); } const tr = (W - q.reduce((a, b) => a + b[3], 0)) / (q.length - 1); let X = x - W / 2; for (const [t, s, i, w] of q) { T(c, t, X, y, { f: o.f, w: o.w, s, i, a: 'left', col: o.col }); X += w + tr; } };
  /* 按总宽匀开字距，不把字压扁 */
  const wide = (c, str, x, y, W, o) => { c.save(); c.font = `${o.w || 400} ${o.s}px "${o.f}"`; c.letterSpacing = '0px'; const n = c.measureText(str).width; c.restore(); T(c, str, x, y, { ...o, tr: (W / (o.sx || 1) - n) / (str.length - 1) }); };
  const est = (c, x, y, s, col) => { T(c, 'EST', x - s * .16, y, { f: AN, w: 600, s, tr: s * .26, col }); T(c, 'D', x + s * 1.42, y - s * .2, { f: AN, w: 700, s: s * .66, col }); A.line(c, x + s * 1.17, y - s * .04, x + s * 1.67, y - s * .04, s * .09, col); };

  /* ---------- 斗篷人 ---------- (x, y) 是帽檐正中。宽檐帽右边翘起，脸朝右，手在脸右侧举一只小红杯 */
  const don = (c, x, y, k) => {
    c.save(); c.translate(x, y); c.scale(k, k); const p = (d, f) => A.path(c, d, { col: f });
    p('M-17 130 L-3.500 130 L-3.500 146 L-18 146.500 C-18 141 -17 136 -17 130 Z M-1.500 131 L11 131 C12.500 138 18.500 141 21 144 C21 146.300 19 146.500 15 146.500 L-1.500 146.500 Z', '#111112');
    const cape = new Path2D('M-6 10 C-14 12 -20.500 14.500 -23 20 C-27 40 -33 66 -40 92 C-43 104 -46 111 -46.500 114 C-43 116.500 -41 121 -37 121.500 C-33 122.500 -31 129 -26 129.500 C-21 130 -18 134.500 -11 134.500 C-4 135.500 0 136.500 6 135.500 C12 135.500 15 131 20 129 C24 126 27 122 31 119 C33.500 117 34 114 34.500 111 C33.500 92 30.500 72 29.500 54 C29 40 28.500 28 26 20 C24 14 18 11 13 10.500 Z');
    c.fillStyle = '#19191a'; c.fill(cape); c.save(); c.clip(cape); c.lineCap = 'round'; c.filter = 'blur(1.100px)';
    for (const [d, q, w] of [['M-20 22 C-26 52 -34 84 -42 116', '#353537', 5], ['M-15 24 C-19 58 -25 94 -31 128', '#0e0e0f', 4], ['M-11 24 C-13 58 -17 96 -21 130', '#2d2d2f', 4], ['M-4 30 C-5 66 -8 100 -10 136', '#0b0b0c', 5], ['M4 36 C5 68 4 104 3 138', '#262628', 3.5], ['M11 34 C14 68 13 104 13 136', '#0b0b0c', 4], ['M17 30 C21 62 21 98 22 130', '#303032', 3.5], ['M24 34 C27 66 28 94 31 122', '#141415', 3], ['M29 60 C31 80 33 96 34 110', '#38383a', 2.5], ['M-22 24 C-14 27 -8 22 -3 13', '#3b3b3e', 2.5], ['M-3 16 C1 28 12 32 27 30', '#38383b', 2.5]]) { c.strokeStyle = q; c.lineWidth = w; c.stroke(new Path2D(d)); }
    c.filter = 'none'; const r = A.rnd(5); for (let i = 0; i < 900; i++) { c.fillStyle = r() > .45 ? 'rgba(120,120,124,.16)' : 'rgba(0,0,0,.24)'; c.fillRect(-47 + r() * 82, 10 + r() * 127, .8 + r(), .8); } c.restore();
    p('M-5 2 L10 -1 C12 5 11 10 7 13 L-3 13 C-6 9 -6 5 -5 2 Z', '#100e0f'); p('M5 1 L10 0 C11 4 11 7 9 10 C6 8 5 5 5 1 Z', '#54201f');
    p('M9 14 C10.500 9 14 7.500 18.500 8.500 L22 14 C20 18 13 19 9.500 18 Z', '#171718'); p('M12.800 1.500 L18.800 1.500 L18.200 8.500 L16.300 10 L15.300 10 L13.500 8.500 Z', '#c4202b');
    c.save(); c.rotate(-.325); A.circle(c, 0, 1, 21, { ry: 3.9, col: '#111112' }); p('M-9 0 C-9 -5 -8.500 -8 -7.500 -9.500 C-4 -10.500 -2 -9 1 -9.300 C4 -10 6 -10.500 8 -9 C9 -6 9.500 -3 9.500 0 Z', '#1a1a1b'); A.line(c, -9, -1.8, 9.4, -1.8, 1.3, '#323235'); c.restore(); c.restore();
  };
  /* 商号：4 的竖笔一直穿到 G、S 中间，下面一个 C；原点在 4 的横笔下面一点 */
  const gsc = (c, x, y, k, col) => { c.save(); c.translate(x, y); c.scale(k, k); const o = { f: AT, w: 400, s: 37, col }; T(c, 'G', -24, 13, o); T(c, 'S', 23.5, 13, o); T(c, 'C', 0, 42, o); c.strokeStyle = col; c.lineWidth = 2.8; c.lineJoin = 'miter'; c.stroke(new Path2D('M0 24 L0 -52 L-20 -20.500 L13 -20.500')); c.restore(); };
  const badge = (c, x, y, k, col) => { c.save(); c.translate(x, y); c.scale(k, k); A.arc(c, 'SANDEMAN', 0, -29, 57, { f: AT, w: 400, s: 31, col, tr: 3.6 }); gsc(c, 0, -31, 1, col); c.restore(); };

  /* ---------- 正标 ---------- 8.1 × 9.15 厘米 */
  A.add('port-main', 443, 500, (c, w, h) => {
    const x = w / 2, R = '#b4242e', Y = '#f1dfb5'; A.fill(c, A.grad(c, 0, 0, w * .4, h, [[0, '#f6f7f8'], [1, '#eeeff1']]), 0, 0, w, h);
    c.save(); c.filter = 'blur(2px)'; A.poly(c, [[x - 8, 187], [x - 40, 166], [x - 78, 148], [x - 118, 135], [x - 152, 126], [x - 176, 119], [x - 184, 122], [x - 164, 134], [x - 140, 151], [x - 104, 170], [x - 62, 180]], { col: A.grad(c, x - 180, 124, x - 10, 188, [[0, 'rgba(120,126,134,.04)'], [.6, 'rgba(120,126,134,.12)'], [1, 'rgba(100,106,114,.26)']]) }); c.restore();
    don(c, x - 1, 44, .97);
    const S = { f: AC, w: 700, s: 78.5, sx: .78, st: 1 }; wide(c, 'SANDEMAN', x - 4.3, 256.5, 324, { ...S, col: '#d9a74c' }); wide(c, 'SANDEMAN', x, 259.5, 324, { ...S, st: 3.4, col: '#f1f2f4' }); wide(c, 'SANDEMAN', x, 259.5, 324, { ...S, col: '#1f1e20' });
    wide(c, 'PORTO, PORTUGAL', x, 296, 162, { f: AN, w: 500, s: 11.6, col: '#2b292a' });
    A.box(c, 36, 310, w - 72, 160.5, { col: R }); c.save(); c.beginPath(); c.rect(36, 310, w - 72, 160.5); c.clip();
    c.globalAlpha = .2; badge(c, 82, 365, .44, '#f0a5a2'); wide(c, 'WINE MERCHANTS', 80, 377, 74, { f: AN, w: 600, s: 6.6, col: '#f0a5a2' }); wide(c, 'PORTO PORTUGAL', 80, 386, 67, { f: AN, w: 600, s: 6.6, col: '#f0a5a2' });
    c.globalAlpha = .34; T(c, 'Geo G Sandeman Sons & Co', x + 8, 406, { f: 'Savoye LET', s: 62, col: '#6a0e19', rot: -9.700, fill: 392 }); wide(c, 'VINHO DO PORTO', 337, 418, 132, { f: AN, w: 600, s: 11, col: '#6a0e19' }); c.restore();
    caps(c, 'Serve Chilled', x - 2, 338, 142, { f: SC, w: 700, s: 13, k: .86, col: Y }); A.star(c, x + 76, 326.5, 3.4, Y, 4, .42);
    wide(c, 'FINE RUBY', x, 378, 207, { f: AN, w: 700, s: 33.8, col: Y }); wide(c, 'PORTO', x, 410, 105.500, { f: AN, w: 700, s: 24.6, col: Y }); A.line(c, x - 88, 425.4, x + 88, 425.4, 1.2, Y); wide(c, 'PRODUCT OF PORTUGAL', x, 450, 157, { f: AC, w: 600, s: 17.2, col: Y });
    T(c, 'L26 0318', 18.5, 478, { f: AN, w: 500, s: 5.5, rot: -90, col: '#77787b' });
  });

  /* ---------- 正标上的两行小字 ---------- 单独两张叠在正标上：人像两边的 EST. 1790，大字下面的公司名。
     原来这两个图案是瓶身凸字，真瓶上没有；名字留着接着用，酒标图案的总数就还是 444 */
  A.add('port-1790', 180, 20, (c, w, h) => { const x = w / 2; est(c, x - 67, 15, 11.4, K); T(c, '1790', x + 57.5, 15, { f: AN, w: 600, s: 11.4, tr: 3.7, col: K }); });
  A.add('port-sig', 300, 22, (c, w, h) => caps(c, 'Geo. G. Sandeman *and* Sons Co. Ltd.', w / 2, 14, 281, { f: SC, w: 700, s: 12.2, col: '#343234' }));

  /* ---------- 背标 ---------- 7.75 × 9.28 厘米：白底黑字，中间整条红带白字，左下竖条码，右下图标和方码。真瓶印的度数和网站不一致，这里不写度数 */
  A.add('port-back', 388, 464, (c, w, h) => {
    const x = w / 2, R = '#ae2530', B = '#f1f2f4', r = A.rnd(11); A.fill(c, B, 0, 0, w, h); est(c, x - 21, 28, 8.4, K); T(c, '1790', x + 23, 28, { f: AN, w: 600, s: 8.4, tr: 2.4, col: K });
    const S = { f: AC, w: 700, s: 52.5, sx: .82, st: 1 }; wide(c, 'SANDEMAN', x + 1.8, 74, 206, { ...S, col: '#b3b5b8' }); wide(c, 'SANDEMAN', x, 72.5, 206, { ...S, col: '#1f1e20' }); wide(c, 'VINHO DO PORTO. PORT WINE. VIN DE PORTO', x, 93.5, 362, { f: AN, w: 600, s: 13, col: '#2b292a' }); A.line(c, x - 64, 100, x + 64, 100, 1, '#77787b'); wide(c, 'FINE RUBY PORTO', x, 114.6, 130, { f: AN, w: 700, s: 11, col: R });
    A.fill(c, R, 0, 122, w, 133); for (const [n, m, y] of [[4, 11, 132], [4, 14, 186.4], [1, 86, 240.8]]) A.tiny(c, m, y, w - m * 2, n, { s: 6.4, g: 13.6, col: '#f7eeee', op: .85, seed: 4 + n * m, just: 1 }); for (const [X, Y] of [[219, 139], [208, 193.4]]) { A.fill(c, R, X - 35, Y - 9, 70, 11); T(c, 'SANDEMAN', X, Y, { f: AC, w: 700, s: 12.5, col: '#fff' }); }
    A.tiny(c, 14, 260, w - 28, 2, { s: 5.4, g: 9, col: '#4a4b4e', seed: 6, just: 1 }); A.line(c, 14, 279, w - 14, 279, 1, '#4a4b4e');
    for (let y = 308; y < 439;) { const q = 1 + r() * 2.8; A.fill(c, '#1f1e20', 32, y, 84, q); y += q + 1 + r() * 2.2; } T(c, '5 601083 001585', 21, 373, { f: 'Helvetica Neue', w: 500, s: 11.5, tr: 2.2, rot: 90, col: '#1f1e20' });
    wide(c, 'WWW.SANDEMAN.COM', 174, 291, 88, { f: AN, w: 600, s: 7.4, col: K }); wide(c, '#SANDEMANPORTO', 174, 301.5, 78, { f: AN, w: 700, s: 7.4, col: K }); A.line(c, 121, 307, 229, 307, .8, '#4a4b4e'); A.line(c, 121, 285, 121, 426, .8, '#4a4b4e'); A.tiny(c, 125, 313, 100, 12, { s: 4.8, g: 9.3, col: '#3a3a3d', seed: 9, just: 1 }); A.box(c, 126, 428, 76, 25, { st: 1, stc: '#3a3a3d' }); A.tiny(c, 131, 434, 62, 2, { s: 5, g: 9.5, col: '#3a3a3d', a: 'left' }); A.line(c, 229, 285, 229, 426, 1, '#4a4b4e');
    /* 四个小图标，只画个意思 */
    A.box(c, 235, 285, 28, 28, { st: 1.3, stc: K }); A.circle(c, 244, 293, 3, { col: K }); A.path(c, 'M240 298 L248 298 L252 306 L246 304 L244 311 L240 311 Z M250 305 L259 303 L258 312 L252 312 Z', { col: K }); A.circle(c, 281, 299, 14, { st: 1.6, stc: K }); A.circle(c, 281, 292, 2.8, { col: K }); A.path(c, 'M278 296 C285 296 287 301 284 305 L284 310 L279 310 Z', { col: K }); A.line(c, 271, 289, 291, 309, 1.6, K);
    A.circle(c, 249, 340, 14, { col: K }); for (const q of [0, 180]) { c.save(); c.translate(249, 340); c.rotate(q * Math.PI / 180); A.path(c, 'M-9 2 C-9 -6 -3 -10 3 -8 L4 -11 L10 -5 L3 -1 L3.500 -4 C-2 -5 -5 -2 -5 3 Z', { col: B }); c.restore(); } A.path(c, 'M279 325 L283 325 L283 332 C286 334 286 336 286 340 L286 350 L276 350 L276 340 C276 336 276 334 279 332 Z', { st: 1.3, stc: K }); A.line(c, 270, 354, 292, 354, 1.6, K);
    /* 方码只画个样子，扫不出东西 */
    const q = 2.92, U = 301, V = 285.5; for (let i = 0; i < 25; i++) for (let j = 0; j < 25; j++) if (r() > .5 && !((i < 8 && j < 8) || (i > 16 && j < 8) || (i < 8 && j > 16))) A.fill(c, K, U + i * q, V + j * q, 2.98, 2.98); for (const [i, j] of [[0, 0], [18, 0], [0, 18]]) for (const [d, s, f] of [[0, 7, K], [1, 5, B], [2, 3, K]]) A.fill(c, f, U + (i + d) * q, V + (j + d) * q, s * q, s * q);
    A.tiny(c, 235, 372, 138, 3, { s: 5.2, g: 9.5, col: '#3a3a3d', seed: 14 }); T(c, '750ml e', w - 16, 423, { f: AC, w: 500, s: 25, col: '#2b292a', a: 'right' }); A.tiny(c, 235, 408, 58, 2, { s: 5.2, g: 10, col: '#3a3a3d', seed: 15 });
  });

  /* ---------- 封签 ---------- 圆章：深灰外圈白字、中间一条浅灰号码带；下面一截带竖纹的纸条 */
  A.add('port-seal', 182, 185.5, (c, w, h) => {
    const x = w / 2, G = '#5f5b5c', W = '#f3f3f5', D = '#454143'; A.fill(c, W, x - 58, 70, 116, h - 71); for (let i = 0; i < 36; i++) A.fill(c, '#b3b3b8', x - 49 + i * 2.75, 149, 1.3, 29);
    c.save(); c.translate(x, 74); c.scale(1.08, 1); A.circle(c, 0, 0, 78.5, { col: W }); A.circle(c, 0, 0, 59.500, { st: 21.5, stc: G }); for (let i = 0; i < 24; i++) { c.save(); c.rotate(i * Math.PI / 12); A.circle(c, 0, 17, 25, { ry: 16, st: .7, stc: '#c9c9ce' }); c.restore(); } A.circle(c, 0, 0, 45, { st: .8, stc: '#bcbcc1' });
    A.arc(c, 'VINHO DO PORTO', 0, 0, 52.500, { f: AC, w: 700, s: 17.5, col: '#fff', tr: 0 }); A.arc(c, 'GARANTIA', 0, 0, 66.500, { f: AC, w: 700, s: 19.5, col: '#fff', up: false, tr: 5 });
    A.fill(c, W, -76, -21, 152, 42); A.fill(c, A.grad(c, -72, 0, 72, 0, [[0, '#c3c3c8'], [.5, '#dcdce0'], [1, '#c3c3c8']]), -72, -18.500, 144, 37); T(c, '989941', 0, 13, { f: 'Bodoni 72', w: 700, s: 37, col: '#2e2b2d', tr: 1, fit: 122 }); T(c, 'RP', 0, -24.500, { f: AN, w: 700, s: 26, col: D }); T(c, '05', 0, 40.5, { f: AN, w: 700, s: 24, col: D }); c.restore();
  });

  /* ---------- 黄颈套 ---------- 上下两截接着画：原点在套子下沿、徽章中线，x 往右、y 往上，绕一圈正好两遍。签名是自己写的几笔，[x, y, 笔画粗] 连成一笔 */
  const SY = '#fdc624', INK = '#1d1812', PEN = [
    [-127, 20, 4, -124, 26, 4.5, -118, 58, 2.6, -112, 96, 2.4, -107, 118, 3, -108, 123, 3.4, -112, 118, 4, -118, 96, 5.5, -122, 70, 6, -121, 50, 5, -116, 45, 3.6, -109, 52, 2.6, -101, 66, 2.3, -95, 78, 2.6], [-100, 66, 2.2, -95, 74, 4, -95, 60, 6, -97, 42, 6.5, -97, 28, 5, -97, 14, 2],
    [-76, 166, 2, -70, 184, 3, -71, 194, 3.4, -75, 199, 3.6, -80, 190, 4, -80, 172, 5, -76, 153, 6.5, -70, 133, 7.5, -69, 118, 8, -72, 101, 7.5, -79, 88, 6, -86, 87, 4.6, -91, 95, 3.8, -87, 108, 2.8, -78, 123, 2.2, -67, 133, 2, -58, 142, 2, -50, 158, 2.6, -48, 163, 3.4, -53, 160, 4.6, -58, 149, 6, -60, 139, 6, -57, 134, 4.6, -52, 141, 2.6, -47, 155, 2.4, -45, 163, 3.6, -46, 153, 5.6, -46, 145, 5.4, -43, 144, 3.4, -39, 154, 2,
      -36, 166, 2.2, -34, 172, 4, -35, 163, 6, -36, 154, 5, -33, 161, 2.4, -27, 178, 2.6, -23, 185, 4.4, -21, 177, 6, -20, 172, 4.6, -16, 176, 2.4, -10, 191, 2, -4, 206, 2, -1, 222, 2.6, -5, 231, 4, -11, 226, 5.4, -14, 214, 6, -12, 205, 4.8, -6, 207, 2.8, -1, 222, 2.4, -4, 250, 3.4, -9, 270, 6, -12, 281, 4.6, -9, 282, 3, -6, 266, 5.4, -1, 246, 6.4, 2, 228, 6.4, 5, 221, 4.4, 10, 228, 2.2,
      15, 244, 2.2, 20, 262, 2.4, 19, 273, 3.4, 14, 274, 4.4, 9, 261, 6, 7, 246, 6.4, 10, 234, 5.6, 16, 234, 3.6, 22, 248, 2.2, 26, 264, 2.2, 30, 278, 4, 31, 282, 4.8, 29, 270, 6.2, 29, 261, 4.8, 33, 268, 2.4, 39, 284, 2.6, 43, 292, 4.4, 41, 281, 6, 42, 273, 4.8, 46, 280, 2.4, 52, 296, 2.6, 56, 303, 4.4, 54, 293, 5.8, 57, 287, 4.4, 63, 297, 2.2, 70, 316, 2.4, 79, 337, 2.6]];
  const sign = (c, col) => { c.strokeStyle = col; c.lineCap = 'round'; for (const s of PEN) { const m = s.length / 3 - 1, g = i => (i = Math.max(0, Math.min(m, i)) * 3, s.slice(i, i + 3)); let L = g(0); for (let i = 0; i < m; i++) { const [p, q, r, t] = [-1, 0, 1, 2].map(k => g(i + k)); for (let j = 1; j <= 10; j++) { const u = j / 10, v = [0, 1, 2].map(k => q[k] + .5 * u * (r[k] - p[k] + u * (2 * p[k] - 5 * q[k] + 4 * r[k] - t[k] + u * (3 * q[k] - p[k] - 3 * r[k] + t[k])))); A.line(c, L[0], -L[1], v[0], -v[1], Math.max(1.7, (L[2] + v[2]) * .45), col); L = v; } } } };
  const band = (c, w, h, y) => { A.fill(c, SY, 0, 0, w, h); for (let i = -2; i < 2; i++) { c.save(); c.translate(w / 2 + 14 + i * w / 2, y); badge(c, 0, 0, 1, INK); sign(c, INK); c.restore(); } };
  A.add('port-foil', 540, 202, (c, w, h) => band(c, w, h, h));
  A.add('port-cap', 540, 137, (c, w, h) => { band(c, w, h, h + 196.5); A.fill(c, SY, 0, 0, w, 3); });
})();

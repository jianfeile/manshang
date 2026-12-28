(() => {
  const A = ART, T = A.t, INK = '#1f1d22';
  const G = {
    A: [70, 'M3 100 L37 1 L68 100 M15 67 L58 63'], B: [62, 'M8 3 L7 99 M3 5 C52 -7 60 41 9 48 C74 42 71 105 4 98'], C: [62, 'M61 17 C45 -9 4 5 4 53 C4 105 45 107 63 83'], D: [70, 'M9 3 L8 98 M2 4 C84 -4 88 97 3 98'],
    E: [54, 'M53 3 L8 5 L7 97 L55 95 M8 50 L45 47'], F: [52, 'M53 3 L8 5 L7 100 M8 51 L43 48'], G: [70, 'M63 17 C45 -9 4 5 4 54 C4 108 63 107 65 58 L41 59'], H: [66, 'M8 0 L7 100 M60 1 L61 99 M8 51 L60 47'],
    I: [14, 'M7 0 L7 100'], J: [44, 'M39 0 L40 74 C40 106 8 106 3 78'], K: [62, 'M8 0 L7 100 M58 2 L9 56 M23 44 L62 99'], L: [50, 'M8 0 L7 97 L52 95'], M: [84, 'M5 100 L13 2 L42 67 L72 2 L80 99'], N: [68, 'M7 100 L8 2 L60 98 L61 0'],
    O: [74, 'M39 1 C-7 1 -8 100 37 100 C82 100 83 1 35 2'], P: [58, 'M8 3 L7 100 M4 5 C72 -9 70 62 8 56'], Q: [76, 'M39 1 C-7 1 -8 100 37 100 C82 100 83 1 35 2 M46 74 L74 104'], R: [62, 'M8 3 L7 100 M4 5 C72 -9 68 57 8 54 M27 54 L62 99'],
    S: [56, 'M53 14 C39 -9 4 1 7 26 C11 51 57 44 54 74 C52 106 9 106 2 83'], T: [62, 'M1 5 L62 2 M32 4 L31 100'], U: [66, 'M7 0 L7 66 C8 110 59 110 60 66 L60 1'], V: [66, 'M2 1 L33 100 L64 0'], W: [90, 'M2 1 L23 99 L45 24 L67 99 L88 0'], X: [62, 'M4 1 L60 100 M58 0 L2 99'], Y: [60, 'M2 1 L30 51 L58 0 M30 50 L29 100'], Z: [58, 'M4 4 L56 3 L3 97 L58 95'],
    0: [58, 'M31 1 C-6 1 -6 100 29 100 C64 100 64 1 27 2'], 1: [28, 'M4 21 L20 1 L20 100'], 2: [56, 'M4 22 C8 -8 55 -6 52 28 C50 54 14 76 3 98 L56 96'], 3: [52, 'M5 10 C25 -10 56 4 48 29 C44 45 28 47 19 47 C68 46 64 104 25 100 C13 99 6 92 1 84'], 4: [58, 'M41 100 L42 0 L2 68 L58 66'], 5: [56, 'M50 3 L12 4 L8 44 C33 30 58 42 56 68 C54 104 13 106 2 84'], 6: [56, 'M44 2 C18 14 2 46 4 72 C6 110 56 108 54 70 C52 40 14 42 5 68'], 7: [54, 'M3 4 L54 3 L20 100'], 8: [56, 'M29 48 C-2 38 4 0 29 1 C56 2 54 38 29 48 C-6 58 -4 100 29 100 C62 100 62 58 29 48'], 9: [54, 'M52 30 C48 -8 4 -6 5 30 C7 60 46 56 52 30 L46 100'],
    '/': [30, 'M28 -4 L2 104'], ':': [12, 'M6 32 L6.5 33 M6 80 L6.5 81'], '.': [10, 'M5 97 L5.5 98'], ',': [12, 'M7 94 L3 112'], '-': [36, 'M4 54 L33 52'], '+': [44, 'M4 55 L40 53 M22 34 L22 75'], '%': [66, 'M58 0 L6 100 M16 4 C0 4 0 34 16 34 C32 34 32 4 16 4 M50 66 C35 66 35 97 50 97 C65 97 65 66 50 66'], "'": [10, 'M6 0 L4 20'], '&': [64, 'M60 100 L16 30 C6 4 43 -8 43 18 C43 40 4 50 4 78 C4 108 50 104 58 64'], '~': [44, 'M3 58 C12 40 24 70 40 50'], ' ': [34, ''],
  };
  /* o: h 字高, a 对齐, fit 最宽, lw 笔宽, col, rot, seed, tr */
  const hand = (c, s, x, y, o = {}) => {
    const h = o.h || 40, k = h / 100, r = A.rnd((o.seed || 3) + s.length * 31), tr = (o.tr ?? 15), g = [...s.toUpperCase()].map(ch => G[ch] || G[' ']); let W = g.reduce((a, q) => a + q[0] + tr, -tr) * k, sx = o.fit && W > o.fit ? o.fit / W : 1; if (o.fill) sx = o.fill / W; const al = o.a || 'center';
    c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot * Math.PI / 180); c.scale(sx, 1); c.transform(1, 0, -.10, 1, h * .05, 0); c.translate(al === 'center' ? -W / 2 : al === 'right' ? -W : 0, 0); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = o.col || INK; const lw = o.lw || h * .098; let X = 0;
    for (const q of g) { if (q[1]) { const p = new Path2D(q[1]); c.save(); c.translate(X, (r() - .5) * h * .07); c.rotate((r() - .5) * .10); const z = k * (.95 + r() * .10); c.scale(z, z); c.translate(0, -100); for (const [m, al2] of [[1, .90], [.55, .5]]) { c.globalAlpha = al2; c.lineWidth = lw * m / z; c.stroke(p); } c.restore(); } X += (q[0] + tr) * k; } c.restore(); return W * sx;
  };
  /* ---------- 纸 ---------- */
  /* 美纹纸：两头撕口，纸面有细皱纹 */
  const strip = (c, x, y, w, h, col = '#eee4c6', seed = 5) => {
    const r = A.rnd(seed), p = []; for (let i = 0; i <= 40; i++) p.push([x + i / 40 * w, y + 1 + r() * 1.2]); for (let i = 1; i < 12; i++) p.push([x + w - r() * 9, y + i / 12 * h]); for (let i = 40; i >= 0; i--) p.push([x + i / 40 * w, y + h - 1 - r() * 1.2]); for (let i = 11; i > 0; i--) p.push([x + r() * 9, y + i / 12 * h]);
    c.save(); A.poly(c, p, { col }); c.clip(); for (let i = 0; i < w * .8; i++) { const X = x + r() * w, Y = y + r() * h, l = 5 + r() * 16, d = r(); c.globalAlpha = .07 + r() * .12; A.line(c, X, Y, X + r() * 2 - 1, Y + l, .7 + r() * .7, d > .45 ? '#fffef8' : '#b39c69'); } c.globalAlpha = .25; A.fill(c, '#fffef8', x, y, w, 2); c.globalAlpha = .14; A.fill(c, '#8d7440', x, y + h - 2, w, 2); c.restore();
  };
  /* 刻度：数字朝正面那一侧，线在外侧；100 毫升高 1.95 厘米，和瓶子真装得下的对得上 */
  A.add('sy2-scale', 190, 400, (c, w, h) => { const W = '#fbfcfb', Y = v => 463 - v * .975; for (let v = 100; v <= 400; v += 50) { const L = v % 100 === 0; A.line(c, 92, Y(v), L ? 150 : 124, Y(v), 5, W); if (L) T(c, String(v), 80, Y(v) + 10, { f: 'Helvetica Neue', w: 500, s: 29, col: W, a: 'right' }); } T(c, 'ml', 80, 34, { f: 'Helvetica Neue', w: 500, s: 24, col: W, a: 'right' }); });
  A.add('whey-tape', 350, 190, (c, w, h) => { strip(c, 3, 4, w - 6, 112, '#efe4c4', 14); hand(c, 'WHEY', w / 2, 96, { h: 74, fill: 232, seed: 3 }); strip(c, 36, 122, w - 78, 60, '#efe4c4', 6); hand(c, 'CORDIAL 12/22', w / 2 - 4, 166, { h: 27, fit: 240, seed: 4, col: '#24407c' }); });
  A.add('colasy-tape', 350, 190, (c, w, h) => { strip(c, 3, 4, w - 6, 112, '#f1e9cf', 17); hand(c, 'COLA', w / 2, 96, { h: 74, fill: 220, seed: 6 }); strip(c, 32, 122, w - 68, 60, '#f1e9cf', 8); hand(c, 'REDUCTION 12/19', w / 2 - 2, 166, { h: 26, fit: 250, seed: 4, col: '#24407c' }); });
})();

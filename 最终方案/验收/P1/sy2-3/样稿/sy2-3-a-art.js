/* sy2 组第 3 批重画的图案：sy2-eucal（圆叶子）、eucal-tape（胶带，补上“糖浆、哪天做的”）、buckw-main（荞麦粒改成三棱的） */
(() => {
  const A = ART, T = A.t, INK = '#1f1d22', KR = '#c79d69', RED = '#b23a2c', K = '#33251a';
  /* 油性笔手写体，照 art/sy2.js 那套，只留用到的字母 */
  const G = {
    A: [70, 'M3 100 L37 1 L68 100 M15 67 L58 63'], B: [62, 'M8 3 L7 99 M3 5 C52 -7 60 41 9 48 C74 42 71 105 4 98'], C: [62, 'M61 17 C45 -9 4 5 4 53 C4 105 45 107 63 83'], D: [70, 'M9 3 L8 98 M2 4 C84 -4 88 97 3 98'], E: [54, 'M53 3 L8 5 L7 97 L55 95 M8 50 L45 47'], H: [66, 'M8 0 L7 100 M60 1 L61 99 M8 51 L60 47'], I: [14, 'M7 0 L7 100'], K: [62, 'M8 0 L7 100 M58 2 L9 56 M23 44 L62 99'], L: [50, 'M8 0 L7 97 L52 95'], O: [74, 'M39 1 C-7 1 -8 100 37 100 C82 100 83 1 35 2'], P: [58, 'M8 3 L7 100 M4 5 C72 -9 70 62 8 56'], R: [62, 'M8 3 L7 100 M4 5 C72 -9 68 57 8 54 M27 54 L62 99'], S: [56, 'M53 14 C39 -9 4 1 7 26 C11 51 57 44 54 74 C52 106 9 106 2 83'], T: [62, 'M1 5 L62 2 M32 4 L31 100'], U: [66, 'M7 0 L7 66 C8 110 59 110 60 66 L60 1'], W: [90, 'M2 1 L23 99 L45 24 L67 99 L88 0'], Y: [60, 'M2 1 L30 51 L58 0 M30 50 L29 100'],
    0: [58, 'M31 1 C-6 1 -6 100 29 100 C64 100 64 1 27 2'], 1: [28, 'M4 21 L20 1 L20 100'], 2: [56, 'M4 22 C8 -8 55 -6 52 28 C50 54 14 76 3 98 L56 96'], 9: [54, 'M52 30 C48 -8 4 -6 5 30 C7 60 46 56 52 30 L46 100'], '/': [30, 'M28 -4 L2 104'], ' ': [34, ''],
  };
  const hand = (c, s, x, y, o = {}) => {
    const h = o.h || 40, k = h / 100, r = A.rnd((o.seed || 3) + s.length * 31), tr = (o.tr ?? 15), g = [...s.toUpperCase()].map(ch => G[ch] || G[' ']); let W = g.reduce((a, q) => a + q[0] + tr, -tr) * k, sx = o.fit && W > o.fit ? o.fit / W : 1; if (o.fill) sx = o.fill / W; const al = o.a || 'center';
    c.save(); c.translate(x, y); c.scale(sx, 1); c.transform(1, 0, -.10, 1, h * .05, 0); c.translate(al === 'center' ? -W / 2 : al === 'right' ? -W : 0, 0); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = o.col || INK; const lw = o.lw || h * .098; let X = 0;
    for (const q of g) { if (q[1]) { const p = new Path2D(q[1]); c.save(); c.translate(X, (r() - .5) * h * .07); c.rotate((r() - .5) * .10); const z = k * (.95 + r() * .10); c.scale(z, z); c.translate(0, -100); for (const [m, al2] of [[1, .90], [.55, .5]]) { c.globalAlpha = al2; c.lineWidth = lw * m / z; c.stroke(p); } c.restore(); } X += (q[0] + tr) * k; } c.restore(); return W * sx;
  };
  const strip = (c, x, y, w, h, col = '#eee4c6', seed = 5) => {
    const r = A.rnd(seed), p = []; for (let i = 0; i <= 40; i++) p.push([x + i / 40 * w, y + 1 + r() * 1.2]); for (let i = 1; i < 12; i++) p.push([x + w - r() * 9, y + i / 12 * h]); for (let i = 40; i >= 0; i--) p.push([x + i / 40 * w, y + h - 1 - r() * 1.2]); for (let i = 11; i > 0; i--) p.push([x + r() * 9, y + i / 12 * h]);
    c.save(); A.poly(c, p, { col }); c.clip(); for (let i = 0; i < w * .8; i++) { const X = x + r() * w, Y = y + r() * h, l = 5 + r() * 16, d = r(); c.globalAlpha = .07 + r() * .12; A.line(c, X, Y, X + r() * 2 - 1, Y + l, .7 + r() * .7, d > .45 ? '#fffef8' : '#b39c69'); } c.globalAlpha = .25; A.fill(c, '#fffef8', x, y, w, 2); c.globalAlpha = .14; A.fill(c, '#8d7440', x, y + h - 2, w, 2); c.restore();
  };
  const fibre = (c, w, h, seed = 8, n = 240) => { const r = A.rnd(seed); c.save(); for (let i = 0; i < n; i++) { c.globalAlpha = .06 + r() * .20; c.strokeStyle = r() > .42 ? '#7c5427' : '#f3d9ae'; c.lineWidth = .7 + r(); const x = r() * w, y = r() * h, a = r() * 6.3, l = 3 + r() * 10; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l * .5 + r() * 3, y + Math.sin(a) * l * .5, x + Math.cos(a + .4) * l, y + Math.sin(a + .4) * l); c.stroke(); } c.restore(); };
  const seal = (c, x, y, s, col = RED) => { c.save(); c.translate(x, y); c.rotate(-.05); c.globalAlpha = .9; A.box(c, -s / 2, -s / 2, s, s, { r: s * .12, st: s * .07, stc: col }); T(c, '满', -s * .005, -s * .03, { f: 'Songti SC', w: 700, s: s * .42, col }); T(c, '上', 0, s * .37, { f: 'Songti SC', w: 700, s: s * .42, col }); c.restore(); };
  const tw = (c, s, x, y, z, o = {}) => T(c, s, x, y, { f: 'American Typewriter', s: z, col: '#2b231c', tr: 1, ...o });

  /* 圆叶子：灰绿、带一层粉，叶脉很淡；叶柄那头朝下 */
  A.add('sy2-eucal', 300, 300, (c, w, h) => {
    const r = A.rnd(5), g = c.createRadialGradient(135, 130, 15, 150, 150, 150); g.addColorStop(0, '#a3bda4'); g.addColorStop(.6, '#86a68b'); g.addColorStop(.93, '#71927a'); g.addColorStop(1, '#8a8f72'); A.circle(c, 150, 150, 148, { col: g });
    c.save(); c.beginPath(); c.arc(150, 150, 147, 0, 7); c.clip(); for (let i = 0; i < 260; i++) { c.globalAlpha = .05 + r() * .06; const x = r() * w, y = r() * h; A.circle(c, x, y, 6 + r() * 20, { ry: 5 + r() * 12, col: r() > .5 ? '#c3d6c2' : '#567a62' }); }
    c.globalAlpha = 1; c.lineCap = 'round'; for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const y = 262 - i * 33 - (s > 0 ? 9 : 0), L = [70, 104, 120, 122, 108, 80, 44][i]; c.beginPath(); c.moveTo(150, y); c.quadraticCurveTo(150 + s * L * .55, y - 20, 150 + s * L, y - 54); c.lineWidth = 1.7; c.strokeStyle = 'rgba(206,220,192,.34)'; c.stroke(); }
    c.beginPath(); c.moveTo(147, 300); c.quadraticCurveTo(147.5, 140, 149.4, 22); c.lineTo(150.6, 22); c.quadraticCurveTo(152.5, 140, 153, 300); c.closePath(); c.fillStyle = 'rgba(212,222,190,.80)'; c.fill(); c.restore();
  });
  /* 胶带：上面一行是什么，下面一行小字写糖浆、哪天做的 */
  A.add('eucal-tape', 400, 150, (c, w, h) => { strip(c, 3, 3, w - 6, h - 6, '#efe5c8', 31); hand(c, 'EUCALYPTUS', w / 2, 82, { h: 56, fill: 326, seed: 6 }); hand(c, 'SYRUP', w / 2 - 28, 128, { h: 27, seed: 4, a: 'right', tr: 22 }); hand(c, '12/20', w / 2 + 28, 128, { h: 27, seed: 3, a: 'left', col: '#24407c' }); });
  /* 荞麦粒：三个棱面的小果子。one 从棱上看（两面），face 正对一面，end 从尖头往下看（三棱） */
  A.add('buckw-main', 350, 350, (c, w, h) => {
    c.save(); A.rr(c, 0, 0, w, h, 9); c.clip(); A.fill(c, KR, 0, 0, w, h); fibre(c, w, h, 17); c.restore(); A.box(c, 11, 11, w - 22, h - 22, { st: 2, stc: K, r: 5 }); tw(c, 'ROASTED', w / 2, 46, 20, { tr: 6 }); hand(c, 'BUCKWHEAT', w / 2, 118, { h: 60, fill: 288, seed: 4 }); hand(c, 'CORDIAL', w / 2, 160, { h: 27, seed: 7, tr: 24 });
    const D = '#3b291a', M = '#7a5230', L = '#a9784a', at = (x, y, s, r, f) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(s / 20, s / 20); c.lineJoin = 'round'; f(); c.restore(); }, sh = (d, col) => { const p = new Path2D(d); c.fillStyle = col; c.fill(p); }, ln = (d, w2, col) => { c.lineWidth = w2; c.lineCap = 'round'; c.strokeStyle = col; c.stroke(new Path2D(d)); };
    const one = () => { sh('M0 -23 C5 -15 17 -3 16 9 C15 16 7 19 0 20 C-7 19 -15 16 -16 9 C-17 -3 -5 -15 0 -23 Z', D); sh('M0 -23 C-5 -15 -17 -3 -16 9 C-15 16 -7 19 1 20 C5 10 5 -8 0 -23 Z', M); sh('M-1.5 -16 C-7 -9 -14 0 -13 7 C-9 1 -4 -7 -1.5 -16 Z', L); ln('M0 -23 C5 -8 5 10 1 20', 1.5, KR); };
    const face = () => { sh('M0 -23 C6 -15 18 -2 17 10 C15 17 7 19 0 19 C-7 19 -15 17 -17 10 C-18 -2 -6 -15 0 -23 Z', D); sh('M0 -18 C5 -11 13.5 -1 13 8.5 C11 13.5 5 15 0 15 C-5 15 -11 13.5 -13 8.5 C-13.5 -1 -5 -11 0 -18 Z', M); sh('M-2 -12 C-6 -6 -10 1 -9.5 7 C-6 4 -3 -4 -2 -12 Z', L); };
    const end = () => { sh('M0 -20 C8 -15 18 0 18 9 C17 15 8 16 0 16 C-8 16 -17 15 -18 9 C-18 0 -8 -15 0 -20 Z', D); sh('M0 -20 C-8 -15 -18 0 -18 9 C-12 6.5 -5 4 0 2.5 C.8 -5 .8 -13 0 -20 Z', M); sh('M-18 9 C-17 15 -8 16 0 16 C8 16 17 15 18 9 C12 6.5 5 4 0 2.5 C-5 4 -12 6.5 -18 9 Z', '#8c6038'); sh('M-2.5 -13 C-8 -8 -14 1 -15 6 C-10 4 -6 2 -3 .5 C-2.4 -4 -2.2 -9 -2.5 -13 Z', '#93663e'); ln('M0 2.5 C.8 -5 .8 -13 0 -19 M0 2.5 C5 4 12 6.5 17 8.8 M0 2.5 C-5 4 -12 6.5 -17 8.8', 1.2, KR); };
    for (const [x, y, s, r, f] of [[112, 214, 20, -.55, one], [147, 201, 20, .12, face], [181, 217, 19, -.2, end], [214, 200, 20, .42, one], [244, 222, 18, 1.0, face], [134, 243, 18, 1.15, end], [172, 250, 19, -.95, one], [211, 243, 19, .1, face]]) at(x, y, s, r, f);
    A.line(c, 32, 274, w - 32, 274, 1.5, K); hand(c, '12/19', 94, 323, { h: 27, seed: 2, col: '#24407c' }); seal(c, w - 72, 306, 46);
  });
})();

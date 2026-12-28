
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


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

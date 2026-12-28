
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

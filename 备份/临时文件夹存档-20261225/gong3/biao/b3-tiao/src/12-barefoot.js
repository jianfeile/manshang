
  /* ---------- 赤足：大红的竖标；两个 O 扣在一起的 BAREFOOT 在最上头，底下一个竖长方框，框里上头正中一只溅了墨点的光脚印 ---------- */
  function jiaoyin(c, col, bg, seed) {
    /* 右脚踩出来的印子，脚尖朝上，原点在脚心偏上。边是毛的，不是描出来的 */
    const q = RD(seed), bian = [], rough = (p, k, zhi) => { const l = crp(p, 9, 1), n = l.length; l.forEach((a, i) => { const b = l[(i + 1) % n], z = l[(i + n - 1) % n], dx = b[0] - z[0], dy = b[1] - z[1], m = hypot(dx, dy) || 1, X = dy / m, Y = -dx / m; if (zhi ? (X * a[0] + Y * (a[1] + 44)) / hypot(a[0], a[1] + 44) > .55 : a[1] > -40) bian.push([a[0], a[1], X, Y, zhi]); }); return P(l.map((a, i) => { const b = l[(i + 1) % n], z = l[(i + n - 1) % n], dx = b[0] - z[0], dy = b[1] - z[1], m = hypot(dx, dy) || 1, d = (sin(i * .9 + seed) * .35 + sin(i * 2.3) * .3 + (q() - .5) * 1.1) * k; return `${i ? 'L' : 'M'}${(a[0] + dy / m * d).toFixed(2)} ${(a[1] - dx / m * d).toFixed(2)}`; }).join('') + 'Z'); };
    const sole = rough([[4, -56], [19, -51], [30.4, -39], [35, -23], [33.4, -5], [30, 13], [27.6, 30], [27, 46], [25, 61], [17, 73], [4, 77.4], [-9, 73.6], [-16.6, 62], [-16, 48], [-9.4, 35], [-4, 22], [-4.6, 9], [-12, -3], [-24.4, -12.6], [-33.4, -25], [-34.4, -41], [-25.6, -54], [-10, -58.4]], .55);
    const toes = [[-22.6, -76.6, 12.4, 15.6, -.1], [-1, -79.6, 7.6, 10, .06], [13.4, -74, 6.8, 9, .2], [25, -64.4, 6.2, 8.2, .36], [34, -51.4, 5.8, 7.3, .55]], T = toes.map(([x, y, a, b, r], j) => { const o = []; for (let i = 0; i < 12; i++) { const t = i / 12 * T2, X = cos(t) * a * (sin(t) > 0 ? .86 : 1), Y = sin(t) * b * (sin(t) > 0 && !j ? 1.12 : 1); o.push([x + X * cos(r) - Y * sin(r), y + X * sin(r) + Y * cos(r)]); } return rough(o, .42, 1); });
    /* 溅开的墨点：从脚印边上往外飞，离得越近越多越大，大点子往外拖个尾巴。太靠上、靠下的不要，免得碰到框和字 */
    const fei = k => { let b = bian[floor(q() * bian.length)]; for (let i = 0; i < 4 && b[4] && q() < .72; i++) b = bian[floor(q() * bian.length)]; const t = (q() - .5) * 1.1, X = b[2] * cos(t) - b[3] * sin(t), Y = b[2] * sin(t) + b[3] * cos(t); return [b[0] + X * k, b[1] + Y * k, X, Y]; }, hao = (x, y, r) => y + r < 93 && y + x * .06 - r > -101;
    c.fillStyle = col; c.beginPath(); for (let i = 0; i < 620; i++) { const d = pow(q(), 2.1), [x, y, X, Y] = fei(2 + d * 54), r = .26 + pow(q(), 6) * 2.3 * (1.15 - d), e = 1 + q() * .5; if (!hao(x, y, r)) continue; const a = atan2(Y, X); c.moveTo(x + cos(a) * r * e, y + sin(a) * r * e); c.ellipse(x, y, r * e, r, a, 0, T2); } c.fill();
    for (let i = 0; i < 40; i++) { const k = .2 + q() * .8, [x, y, X, Y] = fei(2 + q() * 9), l = (4 + q() * 13) * k, r = .75 + k * 1.6, ex = x + X * l, ey = y + Y * l; if (!hao(ex, ey, r * 1.2) || !hao(x, y, r)) continue; brush(c, [[x, y], [Q(x, ex, .5), Q(y, ey, .5)], [ex, ey]], t => .15 + r * .55 * t * t, col); c.beginPath(); c.ellipse(ex, ey, r * 1.15, r * .9, atan2(Y, X), 0, T2); c.fillStyle = col; c.fill(); }
    fs(c, sole, col); for (const p of T) fs(c, p, col);
    /* 印子里没沾匀的地方：前掌、后跟当中实，边上和脚弓一片碎白点；几道干笔 */
    const all = new Path2D(); all.addPath(sole); T.forEach(p => all.addPath(p)); clip(c, all, () => {
      const thin = (x, y) => { const b = S(.62, 1.02, hypot((x + 1) / 34, (y + 27) / 30)), e = S(.6, 1.02, hypot((x - 5) / 21, (y - 56) / 23)), m = y < -58 ? .16 : min(b, e); return K(.05 + .6 * m + .12 * sin(x * .31 + y * .17) * sin(y * .23)); };
      stip(c, [-36, -96, 40, 80], 5200, 5, thin, bg, .55); stip(c, [-36, -96, 40, 80], 520, 8, (x, y) => thin(x, y) * .8, bg, 1.15);
      c.fillStyle = bg; c.beginPath(); for (let i = 0; i < 120; i++) { const x = -32 + q() * 66, y = -52 + q() * 128, k = thin(x, y); if (q() > k * 1.3) continue; const l = 3 + q() * 7, b = (q() - .5) * 1.6; swell(c, bz([x, y], [x + b, y + l * .3], [x + b, y + l * .7], [x, y + l], 6), t => .42 * sin(PI * (.05 + t * .9))); } c.fill(); });
  }
  /* 手写体的 BAREFOOT，W 是总宽，字高 44/252 的比例 */
  function guangjiao(c, x, y, W, col, bg) {
    c.save(); c.translate(x - W / 2, y); c.scale(W / 257, W / 257); const w0 = 3.9, st = (p, k = 1) => { const l = p.length > 2 ? crp(p, 9) : [p[0], [Q(p[0][0], p[1][0], .5) + .4, Q(p[0][1], p[1][1], .5)], p[1]], f = t => w0 * k * (1 + .1 * sin(t * 5 + p[0][0])); brush(c, l, f, col); c.fillStyle = col; for (const [q, t] of [[l[0], 0], [l[l.length - 1], 1]]) { c.beginPath(); c.arc(q[0], q[1], f(t), 0, T2); c.fill(); } };
    const G = { B: [28, [[4, -43], [3, -1]], [[3, -42], [15, -43], [23, -38], [22, -28], [14, -23], [5, -22.6]], [[5, -22.6], [18, -23], [27, -16], [25, -5], [14, 0], [3, -.6]]], A: [30, [[2, 0], [14.6, -44]], [[14.6, -44], [28, 0]], [[7, -14], [23.6, -14.6]]], R: [29, [[4, -43], [3, 0]], [[3, -42], [16, -43.4], [24.6, -37], [23, -27], [14, -21.6], [5, -21]], [[13, -21.6], [27.6, 0]]], E: [24.6, [[4, -43], [3, -1]], [[3.6, -42], [21, -43]], [[4, -22], [18, -23]], [[3, -1], [22.4, -2]]], F: [22, [[4, -43], [3, 0]], [[3.6, -42], [22, -43]], [[4, -21.6], [18.6, -22.8]]], T: [29, [[1, -42], [28, -43.4]], [[14.6, -42], [14, 0]]] };
    let q = 0; for (const l of 'BAREF') { c.save(); c.translate(q, (l === 'A' || l === 'E' ? .8 : -.6)); c.rotate(l === 'R' ? .012 : l === 'E' ? -.014 : 0); G[l].slice(1).forEach(p => st(p)); c.restore(); q += G[l][0] + 5.6; }
    /* 两个 O 像链环一样扣住：一处左压右，一处右压左 */
    const R = (X, a0, a1, w, k) => { c.beginPath(); c.ellipse(X, -21.6, 17, 20.6, .05, a0, a1); c.lineWidth = w; c.strokeStyle = k; c.stroke(); }, x1 = q + 18, x2 = x1 + 22.4; R(x1, 0, T2, w0 * 2, col); R(x2, 0, T2, w0 * 2 + 4, bg); R(x2, 0, T2, w0 * 2, col); R(x1, -.15, 1.35, w0 * 2 + 4, bg); R(x1, -.32, 1.5, w0 * 2, col); q = x2 + 17 + 6.4;
    c.save(); c.translate(q, 0); G.T.slice(1).forEach(p => st(p)); c.restore(); c.restore();
  }
  TAG.zhen('w-barefoot-cabernet', {
    w: 8.2, y: [4.2, 15.8], glass: '#1d2615', cap: { col: '#9c1a26', mat: 'satin' }, back: '#ece2d2', fonts: [],
    draw(c, w, h, L, U) {
      const hot = '#c91f30', deep = '#a91525', cr0 = '#fbf3e3', x = w / 2; c.fillStyle = hot; c.fillRect(0, 0, w, h);
      guangjiao(c, x - 1, 72, w - 38, cr0, hot); U.t(c, '®', w - 13, 32, 'jos', 8, { w: 600, col: cr0 });
      /* 竖长方框 */
      const bx = 34, by = 92, bw = w - 68, bh = h - 92 - 34; c.fillStyle = lg(c, 0, by, 0, by + bh, '#b81a2b', deep, '#97101f'); c.fillRect(bx, by, bw, bh); U.frame(c, bx, by, bw, bh, 2.6, cr0);
      c.save(); c.beginPath(); c.rect(bx + 3, by + 3, bw - 6, 204); c.clip(); c.translate(x - 1, by + 108); c.rotate(.06); jiaoyin(c, cr0, '#ae1828', 23); c.restore();
      tx(c, 'CABERNET', x, 328, 'Josefin Sans', 31, { w: 700, tr: .07, col: cr0, fit: bw - 44 }); tx(c, 'SAUVIGNON', x, 356, 'Josefin Sans', 31, { w: 700, tr: .04, col: cr0, fit: bw - 44 });
      U.t(c, 'CALIFORNIA', x, 376, 'jos', 11.6, { w: 600, tr: .34, col: cr0 }); U.rule(c, x - 74, x + 74, 384, .8, cr0);
      U.t(c, 'RASPBERRY  &  BLACKBERRY JAM', x, 399, 'jos', 10.6, { w: 600, tr: .1, col: '#ffd9b0', fit: bw - 34 }); U.t(c, L.vin, x, 417, 'jos', 12, { w: 600, tr: .2, col: cr0 });
      U.t(c, '750 ML', bx, h - 15, 'jos', 8, { w: 600, tr: .06, a: 'l', col: cr0 }); U.t(c, 'ALC. 13% BY VOL.', w - bx, h - 15, 'jos', 8, { w: 600, tr: .06, a: 'r', col: cr0 });
    },
    bawo: 5,
    shuo: '照 2025 年换的新标画的：两个 O 扣在一起的 BAREFOOT 在上头，底下一个竖长方框，框里上头正中一只溅开点子的脚印，赤霞珠用大红色，这些有文字描述可依。脚印和字的大小、框里几行字怎么排、瓶帽颜色，是猜的。换标以前的老样子没画。',
    src: [['美国商标登记 99345075（赤足新标）', 'https://www.trademarkelite.com/trademark/trademark-detail/99345075/BAREFOOT'], ['赤足官网：新包装', 'https://www.barefootwine.com/new-look.html'], ['Marketing Dive：赤足换标', 'https://www.marketingdive.com/news/how-barefoot-wine-stepping-up-marketing-meet-new-evolving-drinkers/803357/']],
  });

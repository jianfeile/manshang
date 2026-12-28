
  /* ---------- 佳慕：奶黄的纸，正中一片绿葡萄叶，花体的 Cabernet Sauvignon ---------- */
  function putaoye(c, R, g1, g2, g3) {
    /* 原点在叶柄连着叶子的地方，叶尖朝上。五个裂片，边上一圈锯齿 */
    const LB = [[0, 1, 2.05, 1], [-.98, .88, 2.2, .9], [.98, .88, 2.2, .9], [-2.05, .67, 1.9, .8], [2.05, .67, 1.9, .8]], dir = a => [sin(a), -cos(a)], A = 2.88, wall = [[-.49, .49], [-1.515, -.49], [.49, 1.515], [-A - .1, -1.515], [1.515, A + .1]];
    const rad = a => { let m = .3, id = 0, best = 9; for (const [i, [t, l, k, p]] of LB.entries()) { const d = (a - t) * k / 2 * 1.42; if (abs(d) < PI / 2) m = max(m, l * pow(cos(d), p * .9)); if (abs(a - t) < best) { best = abs(a - t); id = i; } } const f = best / .128, u = abs(f - round(f)) * 2, big = round(f) % 3 === 0 ? 1 : round(f) % 3 === 1 ? .55 : .8; return m * (.93 + .115 * big * pow(1 - u, 1.25)); };
    const o = [], N = 720; for (let i = 0; i <= N; i++) { const a = Q(-A, A, i / N), r = R * rad(a); o.push([sin(a) * r, -cos(a) * r]); }
    const leaf = P('M0 0L' + o.map(p => p[0].toFixed(2) + ' ' + p[1].toFixed(2)).join('L') + 'Z'); fs(c, leaf, rg(c, -R * .25, -R * .5, R * .1, R * 1.25, g2, g1));
    /* 每条主脉管自己那一片：一道道细褶子，再是侧脉 */
    clip(c, leaf, () => { for (const [vi, [t, l]] of LB.entries()) { const d = dir(t), n = [-d[1], d[0]], L = R * l, W = wall[vi], a0 = dir(W[0]), a1 = dir(W[1]), am = dir((W[0] + W[1]) / 2), F = R * 2.4, wedge = P(`M0 0L${a0[0] * F} ${a0[1] * F}L${am[0] * F * 1.6} ${am[1] * F * 1.6}L${a1[0] * F} ${a1[1] * F}Z`), rib = (u, s, k = 1) => { const X = d[0] * L * u, Y = d[1] * L * u, m = R * (.7 - .46 * u) * k; return bz([X, Y], [X + d[0] * m * .16 + n[0] * s * m * .26, Y + d[1] * m * .16 + n[1] * s * m * .26], [X + d[0] * m * .4 + n[0] * s * m * .5, Y + d[1] * m * .4 + n[1] * s * m * .5], [X + d[0] * m * .8 + n[0] * s * m * .68, Y + d[1] * m * .8 + n[1] * s * m * .68], 12); };
      clip(c, wedge, () => { const nn = 9, sub = 7; for (const s of [-1, 1]) { for (let i = 0; i < nn * sub; i++) { const u = (i / sub) / nn * .98, k = i % sub; if (!k) continue; brush(c, rib(u, s, 1.15), z => (s > 0 ? .56 : .32) * pow(sin(k / sub * PI), .8) * (1 - .55 * z) + .05, g3); } for (let i = 0; i < nn; i++) { const p = rib(i / nn * .98, s, 1.15); brush(c, p.map(z => [z[0] + .9, z[1] + .8]), z => .8 * (1 - z) + .18, g3); brush(c, p, z => .82 * (1 - z) + .2, '#dbe6b8'); } } }); }
      for (const [t, l] of LB) { const d = dir(t), L = R * l * 1.02, p = bz([0, 0], [d[0] * L * .3, d[1] * L * .3], [d[0] * L * .7, d[1] * L * .7], [d[0] * L, d[1] * L], 14); brush(c, p.map(z => [z[0] + 1.2, z[1] + 1]), z => 1.8 * (1 - z) + .2, g3); brush(c, p, z => 1.7 * (1 - z) + .25, '#e4edc6'); } });
    line(c, [...o, [0, 0], o[0]], 1.1, g3);
    /* 叶柄和一根卷须 */
    const pe = bz([0, -2], [2, R * .3], [R * .1, R * .5], [R * .34, R * .66], 16); brush(c, pe, t => 2.2 - .5 * t, g3); brush(c, pe, t => 1.2 - .4 * t, '#9db264'); const cx = -R * .3, cy = R * .7, r0 = R * .13, td = bz([R * .11, R * .42], [R * .0, R * .62], [-R * .16, cy - r0], [cx, cy - r0], 14); for (let i = 1; i <= 46; i++) { const t = i / 46, a = -PI / 2 - t * PI * 3.5, r = r0 * (1 - .8 * t); td.push([cx + cos(a) * r - t * 1.5, cy + sin(a) * r]); } brush(c, td, t => 1.05 - .7 * t, g3);
  }
  TAG.zhen('w-caymus-napa-cabernet', {
    w: 9.2, y: [4.4, 14], glass: '#1a2214', cap: { col: '#4a1420', mat: 'satin' }, foil: '#b08d3e', back: '#e6dcc2', fonts: ['Goudy Bookletter 1911', 'Petit Formal Script'],
    draw(c, w, h, L, U) {
      const ink = '#2b211a', au = '#b08d3e', x = w / 2; U.paper(c, w, h, '#f5ecd3', .8); U.frame(c, 8, 8, w - 16, h - 16, 1.6, au); U.frame(c, 12, 12, w - 24, h - 24, .5, ink);
      tx(c, 'CAYMUS', x + 4, 66, 'Goudy Bookletter 1911', 56, { tr: .16, col: ink, fit: w - 70 }); U.rule(c, 36, x - 78, 81.4, .7, au); U.rule(c, x + 78, w - 36, 81.4, .7, au); tx(c, 'VINEYARDS', x, 86, 'Goudy Bookletter 1911', 14.6, { tr: .34, col: ink });
      c.save(); c.translate(x, 190); putaoye(c, 90, '#4f7f37', '#86ab52', '#2c4a20'); c.restore();
      U.t(c, L.vin, x + 118, 176, 'gar', 25, { w: 600, tr: .08, col: ink }); U.t(c, 'NAPA', x - 118, 168, 'gar', 15, { w: 600, tr: .24, col: ink }); U.t(c, 'VALLEY', x - 118, 184, 'gar', 15, { w: 600, tr: .16, col: ink });
      tx(c, 'Cabernet Sauvignon', x, 298, 'Petit Formal Script', 30, { col: ink, fit: w - 64 });
      U.rule(c, x - 26, x + 26, 313, .8, au); U.t(c, 'Dedicated to Agriculture', x, 330, 'gar', 13, { w: 500, i: 1, tr: .03, col: ink }); U.t(c, 'PRODUCED & BOTTLED BY CAYMUS VINEYARDS, RUTHERFORD, CALIFORNIA', x, 348, 'gar', 7.4, { w: 600, tr: .1, col: ink, fit: w - 56 }); U.t(c, '750 ML', 26, 361, 'gar', 7.8, { w: 600, tr: .06, a: 'l', col: ink }); U.t(c, 'ALC. 14.6% BY VOL.', w - 26, 361, 'gar', 7.8, { w: 600, tr: .06, a: 'r', col: ink });
    },
    bawo: 4,
    shuo: '奶黄的底、醒目的绿葡萄叶、花体的 Cabernet Sauvignon、一句 Dedicated to Agriculture，有文字描述可依。叶子和字各摆在哪儿、CAYMUS 用什么字、双线框、瓶帽颜色，是猜的。2022 年份有五十周年的纪念标，带大红的 50，这里画的是平常那张。',
    src: [['Wooden Cork 酒铺的图片说明（只看到搜索摘要）', 'https://woodencork.com/collections/red-wine/products/caymus-vineyards-napa-valley-cabernet-sauvignon']],
  });

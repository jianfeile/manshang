
  /* ---------- 佳慕：奶黄的纸，正中一片绿葡萄叶，花体的 Cabernet Sauvignon ---------- */
  function putaoye(c, R, g1, g2, g3, hi) {
    /* 原点在叶柄连着叶子的地方，叶尖朝上。五个裂片，边上大大小小的锯齿 */
    const LB = [[0, 1, 2.3, .95], [-.95, .92, 2.42, .9], [.95, .92, 2.42, .9], [-1.98, .73, 2.02, .82], [1.98, .73, 2.02, .82]], dir = a => [sin(a), -cos(a)], A = 2.86, wall = [[-.475, .475], [-1.465, -.475], [.475, 1.465], [-A - .1, -1.465], [1.465, A + .1]];
    const rad = a => { let m = .4, id = 0, best = 9; for (const [i, [t, l, k, p]] of LB.entries()) { const d = (a - t) * k / 2 * 1.42; if (abs(d) < PI / 2) m = max(m, l * pow(cos(d), p * .8)); if (abs(a - t) < best) { best = abs(a - t); id = i; } } const f = best / .118, n = round(f), u = abs(f - n) * 2, big = [1.25, .6, .95][n % 3] * (1 + .18 * sin(id * 5 + n * 2.3)); return m * (.925 + .125 * big * pow(1 - u, 1.05)); };
    const o = [], N = 900; for (let i = 0; i <= N; i++) { const a = Q(-A, A, i / N), r = R * rad(a); o.push([sin(a) * r, -cos(a) * r]); }
    const leaf = P('M0 0L' + o.map(p => p[0].toFixed(2) + ' ' + p[1].toFixed(2)).join('L') + 'Z'); fs(c, leaf, rg(c, -R * .3, -R * .55, R * .08, R * 1.35, g2, mix(g2, g1, .55), g1));
    /* 每条主脉管自己那一片。侧脉斜着奔向锯齿，两道侧脉当中的叶肉鼓起来：靠上一道脉那边亮，往下越来越暗 */
    clip(c, leaf, () => { const q = RD(11); for (const [vi, [t, l]] of LB.entries()) { const d = dir(t), n = [-d[1], d[0]], L = R * l, W = wall[vi], a0 = dir(W[0]), a1 = dir(W[1]), am = dir((W[0] + W[1]) / 2), F = R * 2.4, wedge = P(`M0 0L${a0[0] * F} ${a0[1] * F}L${am[0] * F * 1.6} ${am[1] * F * 1.6}L${a1[0] * F} ${a1[1] * F}Z`), nn = 8;
      const rib = (u, s, m0 = 12) => { const X = d[0] * L * u, Y = d[1] * L * u, m = R * (.86 - .52 * u), at = (e, g) => [X + d[0] * m * e + n[0] * s * m * g, Y + d[1] * m * e + n[1] * s * m * g]; return bz(at(0, 0), at(.24, .2), at(.52, .46), at(.72, .84), m0); };
      clip(c, wedge, () => { for (const s of [-1, 1]) { c.fillStyle = g3; c.beginPath(); for (let i = 0; i < nn; i++) for (let k = 1; k < 9; k++) { const f = k / 9, w = (s > 0 ? .5 : .4) * (.1 + 1.1 * pow(1 - f, 1.5)) * (vi === 2 || vi === 4 || (vi === 0 && s > 0) ? 1.12 : .86); swell(c, rib((i + f) / nn * .99, s, 9), z => w * (1 - .35 * z) * (.75 + .25 * sin(z * 9 + i * 2 + k))); } c.fill();
          /* 横着连起来的细脉 */
          c.lineWidth = .3; c.strokeStyle = hi; c.globalAlpha = .55; c.beginPath(); for (let i = 0; i < nn - 1; i++) { const p0 = rib(i / nn * .99, s, 10), p1 = rib((i + 1) / nn * .99, s, 10); for (let k = 2; k < 10; k += 1.6) { const j = floor(k), A0 = p0[j], B0 = p1[max(0, j - 1)], e = (q() - .5) * 2.4; c.moveTo(...A0); c.quadraticCurveTo((A0[0] + B0[0]) / 2 + e, (A0[1] + B0[1]) / 2 + e * .6, ...B0); } } c.stroke(); c.globalAlpha = 1;
          for (let i = 0; i < nn; i++) { const p = rib(i / nn * .99, s, 14); brush(c, p.map(z => [z[0] + .55, z[1] + .6]), z => .62 * (1 - z) + .14, g3); brush(c, p, z => .55 * (1 - .8 * z) + .06, hi); } } }); }
      for (const [t, l] of LB) { const d = dir(t), n = [-d[1], d[0]], L = R * l, k = t * .04, p = bz([0, 0], [d[0] * L * .3 + n[0] * L * k, d[1] * L * .3 + n[1] * L * k], [d[0] * L * .7 + n[0] * L * k, d[1] * L * .7 + n[1] * L * k], [d[0] * L, d[1] * L], 16); brush(c, p.map(z => [z[0] + 1, z[1] + .9]), z => 1.65 * (1 - z) + .2, g3); brush(c, p, z => 1.45 * pow(1 - z, .8) + .14, hi); }
      c.lineWidth = 2.6; c.globalAlpha = .28; c.strokeStyle = g3; c.stroke(leaf); c.globalAlpha = 1; });
    line(c, [...o, [0, 0], o[0]], .95, g3);
    /* 叶柄和一根卷须 */
    const pe = bz([0, -2], [2, R * .28], [R * .08, R * .46], [R * .3, R * .62], 16); brush(c, pe, t => 2 - .3 * t + (t > .9 ? (t - .9) * 9 : 0), g3); brush(c, pe, t => 1.1 - .3 * t + (t > .9 ? (t - .9) * 7 : 0), '#a9bd70'); const cx = -R * .3, cy = R * .7, r0 = R * .13, td = bz([R * .1, R * .4], [R * .0, R * .6], [-R * .16, cy - r0], [cx, cy - r0], 14); for (let i = 1; i <= 46; i++) { const t = i / 46, a = -PI / 2 - t * PI * 3.5, r = r0 * (1 - .8 * t); td.push([cx + cos(a) * r - t * 1.5, cy + sin(a) * r]); } brush(c, td, t => .95 - .6 * t, g3);
  }
  TAG.zhen('w-caymus-napa-cabernet', {
    w: 9.2, y: [4.4, 14], glass: '#1a2214', cap: { col: '#4a1420', mat: 'satin' }, foil: '#b08d3e', back: '#e6dcc2', fonts: ['Goudy Bookletter 1911'],
    draw(c, w, h, L, U) {
      const ink = '#2b211a', au = '#b08d3e', x = w / 2; U.paper(c, w, h, '#f5ecd3', .8); U.frame(c, 8, 8, w - 16, h - 16, 1.6, au); U.frame(c, 12, 12, w - 24, h - 24, .5, ink);
      tx(c, 'CAYMUS', x + 4, 66, 'Goudy Bookletter 1911', 56, { tr: .16, col: ink, fit: w - 70 }); U.rule(c, 36, x - 78, 81.4, .7, au); U.rule(c, x + 78, w - 36, 81.4, .7, au); tx(c, 'VINEYARDS', x, 86, 'Goudy Bookletter 1911', 14.6, { tr: .34, col: ink });
      c.save(); c.translate(x, 191); putaoye(c, 90, '#4a7a33', '#8fb457', '#24421b', '#d6e3ae'); c.restore();
      U.t(c, L.vin, x + 118, 176, 'gar', 25, { w: 600, tr: .08, col: ink }); U.t(c, 'NAPA', x - 121, L.vin ? 168 : 176, 'gar', 14.4, { w: 600, tr: .24, col: ink }); U.t(c, 'VALLEY', L.vin ? x - 121 : x + 121, L.vin ? 184 : 176, 'gar', 14.4, { w: 600, tr: .15, col: ink });
      U.t(c, 'Cabernet Sauvignon', x, 299, 'scr', 37, { col: ink, fit: w - 72 });
      U.rule(c, x - 26, x + 26, 313, .8, au); U.t(c, 'Dedicated to Agriculture', x, 330, 'gar', 13, { w: 500, i: 1, tr: .03, col: ink }); U.t(c, 'PRODUCED & BOTTLED BY CAYMUS VINEYARDS, RUTHERFORD, CALIFORNIA', x, 348, 'gar', 7.4, { w: 600, tr: .1, col: ink, fit: w - 56 }); U.t(c, '750 ML', 26, 361, 'gar', 7.8, { w: 600, tr: .06, a: 'l', col: ink }); U.t(c, 'ALC. 14.6% BY VOL.', w - 26, 361, 'gar', 7.8, { w: 600, tr: .06, a: 'r', col: ink });
    },
    bawo: 4,
    shuo: '奶黄的底、醒目的绿葡萄叶、花体的 Cabernet Sauvignon、一句 Dedicated to Agriculture，有文字描述可依。叶子和字各摆在哪儿、CAYMUS 用什么字、双线框、瓶帽颜色，是猜的。2022 年份有五十周年的纪念标，带大红的 50，这里画的是平常那张。',
    src: [['Wooden Cork 酒铺的图片说明（只看到搜索摘要）', 'https://woodencork.com/collections/red-wine/products/caymus-vineyards-napa-valley-cabernet-sauvignon']],
  });

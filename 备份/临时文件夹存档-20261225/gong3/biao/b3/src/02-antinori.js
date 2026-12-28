
  /* 安东尼家的家徽：盾上半截菱格、下半截金；顶上一顶侯爵冠，左右各一个带翅膀、拖着尾巴的女子扶着盾，底下飘带写家训。s 是盾宽 */
  function antinori(c, x, y, s, ink, au, lz = ink) {
    const bg = '#fbf7ea'; c.save(); c.translate(x, y); c.scale(s / 40, s / 40); c.lineJoin = c.lineCap = 'round';
    for (const m of [-1, 1]) { c.save(); c.scale(m, 1);
      /* 翅膀：四根羽毛往外张 */
      for (const [a, l, w] of [[.62, 13, 4], [.2, 16.5, 4.4], [-.22, 18.5, 4.4], [-.64, 18.5, 4.2]]) { c.save(); c.translate(28.4, 15.4); c.rotate(a); const p = P(`M-1 -1.4C${l * .3} ${-w * .62} ${l * .8} ${-w * .7} ${l} -2.6C${l * .9} ${w * .5} ${l * .3} ${w * .62} -1 1.4Z`); fs(c, p, au, .6, ink); line(c, [[1, 0], [l * .72, -.7]], .4, ink); c.restore(); }
      /* 身子连着尾巴，尾巴往外打个卷 */
      const t = crp([[27.4, 11], [25.6, 17], [24.6, 24], [25.4, 31], [29.4, 37.4], [35.6, 38.6], [38.6, 34.2], [36, 30.4], [33, 32.2]], 8), f = u => u < .2 ? Q(2.4, 3.1, u / .2) : u < .36 ? Q(3.1, 2.7, (u - .2) / .16) : Q(2.7, .5, pow((u - .36) / .64, .8)); brush(c, t, u => f(u) + .55, ink); brush(c, t, f, au); for (let i = 26; i < 56; i += 4) { const q = t[i], e = t[i + 1], g = atan2(e[1] - q[1], e[0] - q[0]) + PI / 2, r = f(i / (t.length - 1)) * .8; line(c, [[q[0] - cos(g) * r, q[1] - sin(g) * r], [q[0] + cos(g) * r, q[1] + sin(g) * r]], .4, ink); }
      /* 胳膊扶着盾边，脑袋和发髻 */
      const h = bz([26.6, 13.6], [24.4, 15.6], [22.8, 14.6], [20.6, 12.4], 8); brush(c, h, () => 1.7, ink); brush(c, h, () => 1.1, au); c.beginPath(); c.ellipse(27.6, 6.6, 2.9, 3.3, 0, 0, T2); c.fillStyle = bg; c.fill(); c.lineWidth = .7; c.strokeStyle = ink; c.stroke(); brush(c, bz([25.2, 4.2], [27, 2.4], [30.6, 3], [31, 8.4]), u => 1.5 * sin(PI * (.2 + u * .7)), ink); c.restore(); }
    const sh = P('M-20 0H20V24C20 38 9 44 0 49C-9 44 -20 38 -20 24Z'); fs(c, sh, bg); clip(c, sh, () => { const a = 8, b = 12; c.fillStyle = lz; c.beginPath(); for (let j = -1; j < 3; j++) for (let i = -3; i <= 3; i++) { const X = i * a, Y = j * b; c.moveTo(X, Y); c.lineTo(X + a / 2, Y + b / 2); c.lineTo(X, Y + b); c.lineTo(X - a / 2, Y + b / 2); c.closePath(); } c.fill(); c.fillStyle = au; c.fillRect(-20, 24, 40, 26); c.lineWidth = 1.1; c.strokeStyle = ink; c.beginPath(); c.moveTo(-20, 24); c.lineTo(20, 24); c.stroke(); }); fs(c, sh, 0, 1.4, ink);
    /* 冠 */
    const cw = P('M-15 -3.5C-6 -5.6 6 -5.6 15 -3.5L16 -9C6 -11.6 -6 -11.6 -16 -9Z'); fs(c, cw, au, .8, ink); for (const [q, r] of [[-15, -.32], [0, 0], [15, .32]]) { c.save(); c.translate(q, -10 - (q ? 0 : 1)); c.rotate(r); fs(c, P('M-1.2 0C-1.6 -2.4 -4.6 -2.2 -4.4 -4.6C-3.2 -5.4 -2 -4.8 -1.4 -4.2C-2.6 -6.6 -1 -8.6 0 -9.4C1 -8.6 2.6 -6.6 1.4 -4.2C2 -4.8 3.2 -5.4 4.4 -4.6C4.6 -2.2 1.6 -2.4 1.2 0Z'), au, .7, ink); c.restore(); } for (const q of [-7.6, 7.6]) for (const [a, b] of [[-2, 0], [2, 0], [0, -3.2]]) { c.beginPath(); c.arc(q + a, -13.2 + b, 1.7, 0, T2); c.fillStyle = bg; c.fill(); c.lineWidth = .7; c.strokeStyle = ink; c.stroke(); }
    /* 飘带 */
    const rb = P('M-31 50C-18 60 18 60 31 50L31 58.5C18 68.5 -18 68.5 -31 58.5Z'); for (const m of [-1, 1]) { c.save(); c.scale(m, 1); fs(c, P('M31 51L24 55L24 62L31 58.5Z'), au, .7, ink); fs(c, P('M27 49.5L38 44.5L36 49.5L40 53L28 58.4Z'), bg, .8, ink); c.restore(); } fs(c, rb, bg, .9, ink); arcT(c, 'TE DUCE PROFICIO', 0, -9.5, 73.6, PI / 2, '600 6.4px "Cormorant Garamond"', { col: ink, tr: .5, down: 1 });
    c.restore();
  }

  /* ---------- 天娜：白纸黑字，名字拉得很开，纸脚升起半个金太阳 ---------- */
  TAG.zhen('w-tignanello', {
    w: 8.8, y: [4.2, 15], glass: '#1f2c18', cap: { col: '#1b1916', mat: 'satin' }, foil: '#c9962e', back: '#ece8dd', fonts: ['Bodoni Moda:wght@500;700', 'Herr Von Muellerhoff'],
    draw(c, w, h, L, U) {
      const ink = '#1d1a17', sun = '#d79a1f', x = w / 2; U.paper(c, w, h, '#f9f6ee', .5);
      antinori(c, x, 33, 28, ink, '#cf9a30');
      U.t(c, 'MARCHESI ANTINORI', x, 97, 'gar', 9.6, { w: 600, tr: .3, col: ink });
      tx(c, 'TIGNANELLO', x, 141, 'Bodoni Moda', 44, { w: 500, tr: .075, col: ink, fit: w - 44 });
      U.t(c, 'Dalle viti dell’antico vigneto Tignanello,', x, 162, 'gar', 11.6, { w: 500, i: 1, col: ink }); U.t(c, 'nel cuore del Chianti Classico', x, 175, 'gar', 11.6, { w: 500, i: 1, col: ink });
      U.t(c, L.vin, x, 203, 'gar', 26, { w: 500, tr: .16, col: ink });
      c.save(); c.translate(x + 6, 239); c.rotate(-.05); tx(c, 'Niccolò Antinori', 0, 0, 'Herr Von Muellerhoff', 32, { col: '#4a3524' }); c.restore();
      /* 太阳：半个圆盘，外头两圈光芒，长短错开 */
      const y = h - 42, r = 46; c.save(); c.beginPath(); c.rect(0, 0, w, y); c.clip(); c.fillStyle = sun; c.beginPath(); for (let i = 0; i <= 64; i++) { const a = PI + i / 64 * PI, long = i % 2 === 0, r1 = long ? 130 : 100, d = PI / 64 * (long ? .42 : .36), r0 = r + 5.5; c.moveTo(x + cos(a - d) * r0, y + sin(a - d) * r0); c.lineTo(x + cos(a) * r1, y + sin(a) * r1); c.lineTo(x + cos(a + d) * r0, y + sin(a + d) * r0); c.closePath(); } c.fill();
      c.beginPath(); c.arc(x, y, r, 0, T2); c.fillStyle = sun; c.fill(); c.restore();
      U.rule(c, 24, w - 24, y + 1.2, 1, sun);
      U.t(c, 'TOSCANA', x, h - 25, 'gar', 12.4, { w: 600, tr: .3, col: ink }); U.t(c, 'INDICAZIONE GEOGRAFICA TIPICA', x, h - 14, 'gar', 7.8, { w: 600, tr: .2, col: ink }); U.t(c, '750 ml ℮', 24, h - 14, 'gar', 8, { w: 600, a: 'l', col: ink }); U.t(c, '14% vol', w - 24, h - 14, 'gar', 8, { w: 600, a: 'r', col: ink });
    },
    bawo: 5,
    shuo: '白底黑字、家徽、老侯爵 Niccolò 的签名、纸脚半个金太阳，有文字描述可依。太阳画成多少道光、字怎么排、那两行斜体小字的原文、黑瓶帽，是猜的；家徽是照文字说的盾、冠、两个带翅膀的女子画的，画得很简。',
    src: [['安东尼官网：Tignanello（柯波拉 1974 年设计）', 'https://www.antinori.it/en/vino/tignanello-en/'], ['Ferretti 杂志：天娜酒标上有什么', 'https://ferrettigroup.com/portals/4/protagonist/133/files/basic-html/page95.html'], ['Linkiesta：天娜五十年', 'https://www.linkiesta.it/2024/06/50-anni-di-tignanello-il-vino-che-ha-cambiato-le-sorti-del-chianti-classico/'], ['美国商标登记 88785810（安东尼的家徽，只看到搜索摘要）', 'https://trademark.justia.com/887/85/cantinetta-antinori-te-duce-88785810.html']],
  });

  /* ---------- 索拉雅：一张名片的样子，家徽、花体的家名，当中 SOLAIA 六个大字 ---------- */
  TAG.zhen('w-solaia', {
    w: 9.2, y: [4.8, 13.6], glass: '#1f2c18', cap: { col: '#1b1916', mat: 'satin' }, foil: '#c39a3f', back: '#ece8dd', fonts: ['Libre Caslon Display', 'Petit Formal Script'],
    draw(c, w, h, L, U) {
      const ink = '#1c1a1c', x = w / 2, au = '#c39a3f'; U.paper(c, w, h, '#fbf9f2', .4);
      antinori(c, x, 46, 40, ink, au, '#24396f');
      tx(c, 'SOLAIA', x + 6, 176, 'Libre Caslon Display', 72, { tr: .13, col: ink, fit: w - 58 });
      U.rule(c, x - 122, x - 34, 201, .7, au); U.rule(c, x + 34, x + 122, 201, .7, au); U.t(c, L.vin, x, 208, 'gar', 23, { w: 500, tr: .1, col: ink }); if (!L.vin) U.rule(c, x - 34, x + 34, 201, .7, au);
      tx(c, 'Marchesi Antinori', x, 247, 'Petit Formal Script', 22, { col: ink }); U.t(c, 'FIRENZE', x, 262, 'gar', 9, { w: 600, tr: .34, col: ink });
      U.t(c, 'TOSCANA', x, h - 47, 'gar', 13, { w: 600, tr: .3, col: ink }); U.t(c, 'INDICAZIONE GEOGRAFICA TIPICA', x, h - 35, 'gar', 8.6, { w: 600, tr: .19, col: ink });
      U.t(c, 'IMBOTTIGLIATO ALL’ORIGINE · ITALIA', x, h - 18, 'gar', 7.6, { w: 600, tr: .15, col: ink }); U.t(c, '750 ml ℮', 24, h - 18, 'gar', 8, { w: 600, a: 'l', col: ink }); U.t(c, '14% vol', w - 24, h - 18, 'gar', 8, { w: 600, a: 'r', col: ink });
    },
    bawo: 3,
    shuo: '只查到一句来历：当年拿安东尼侯爵的名片贴在瓶上，再印上 Solaia，就成了酒标。所以照一张名片来排。家徽在不在、字体、先后次序、颜色、黑瓶帽，都是猜的。',
    src: [['The Buyer：索拉雅', 'https://the-buyer.net/wine/solaia-2109-dean-antinori-tasting'], ['Italian Wine Review：索拉雅', 'https://italianwinereview.blogspot.com/search/label/Solaia']],
  });

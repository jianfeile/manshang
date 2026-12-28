  /* 安东尼家的家徽：盾上半截菱格、下半截金；顶上一顶侯爵冠，左右各一个长翅膀、长鱼尾的女子扶着盾，底下飘带写家训。s 是盾宽 */
  function antinori(c, x, y, s, ink, au, lz = ink) {
    const bg = '#fbf7ea', dk = mix(au, '#4a2c08', .45); c.save(); c.translate(x, y); c.scale(s / 40, s / 40); c.lineJoin = c.lineCap = 'round';
    for (const m of [-1, 1]) { c.save(); c.scale(m, 1);
      /* 翅膀：往上往外张开，底下一排长羽，上头两排短羽像鱼鳞那样叠着 */
      const A = crp([[31.4, 7], [34.4, -.6], [39.4, -7], [45.6, -10.4]], 10), wing = (n, a0, a1, L0, L1, w, fill, t0 = 0, t1 = 1) => { for (let i = n - 1; i >= 0; i--) { const u = i / (n - 1), q = A[round(Q(t0, t1, u) * (A.length - 1))], a = Q(a0, a1, u), l = Q(L0, L1, sin(u * PI * .62)); c.save(); c.translate(q[0], q[1]); c.rotate(a); const p = P(`M-1 ${-w * .42}C${l * .4} ${-w * .62} ${l * .86} ${-w * .62} ${l} ${w * .1}C${l * .86} ${w * .6} ${l * .3} ${w * .56} -1 ${w * .42}Z`); fs(c, p, fill, .55, ink); line(c, [[1, 0], [l * .82, w * .02]], .3, ink); c.restore(); } };
      wing(8, 1.42, .22, 10, 23, 4.4, au); wing(7, 1.36, .3, 6.6, 13, 3.8, mix(au, '#fff3c8', .35), 0, .96); wing(7, 1.3, .3, 3.6, 6.4, 3.2, mix(au, '#fff3c8', .62), .02, .92); brush(c, A.map(q => [q[0] - .3, q[1]]), t => 1.5 - .7 * t, ink); brush(c, A.map(q => [q[0] - .3, q[1]]), t => 1 - .55 * t, au);
      /* 鱼尾：从腰往下收细，往外打个卷，梢上分两叉；一片片鳞 */
      const t = crp([[29.6, 17.6], [29.4, 25], [27.2, 32.6], [25.4, 40], [28.2, 46.8], [35, 48.8], [40.6, 45.4], [41.8, 39.4], [38.4, 35.4]], 9), n = t.length, f = u => u < .2 ? Q(3, 4.3, S(0, .2, u)) : Q(4.3, .9, pow((u - .2) / .8, .9)); { const q = t[n - 1]; for (const [a, l] of [[-2.9, 8.4], [-1.55, 7.6]]) { c.save(); c.translate(...q); c.rotate(a); fs(c, P(`M0 -1C${l * .3} -3.2 ${l * .8} -2.6 ${l} 1C${l * .7} .6 ${l * .4} 1.6 0 1Z`), au, .6, ink); line(c, bz([1, -.2], [l * .4, -1.3], [l * .6, -1], [l * .84, .1], 6), .3, ink); c.restore(); } }
      brush(c, t, u => f(u) + .5, ink); brush(c, t, f, au); for (let i = 5; i < n - 3; i += 3) { const q = t[i], e = t[i + 1], g = atan2(e[1] - q[1], e[0] - q[0]), r = f(i / (n - 1)), k = max(2, round(r)); for (let j = 0; j < k; j++) { const v = Q(-r, r, (j + .5 + (i % 2 ? .25 : -.25)) / k), z = r / k; c.save(); c.translate(q[0] - sin(g) * v, q[1] + cos(g) * v); c.rotate(g); line(c, bz([-z * .5, -z], [z * 1.4, -z * .8], [z * 1.4, z * .8], [-z * .5, z], 6), .32, dk); c.restore(); } }
      /* 上身：侧着，挺着胸，腰里系一圈叶子边 */
      fs(c, P('M27.6 1.4C26.6 3.6 25.8 5.4 25.2 7.4C24.2 9 23.8 10.6 25 11.8C26 12.8 26.6 13.8 26.4 15.4L26 18.4L33 18.8C33 15.8 33.4 13.6 33.6 11.2C33.8 7.4 32.4 4.4 31.2 1.2Z'), bg, .7, ink); line(c, bz([25.4, 11.9], [27, 12.4], [28.2, 11.4], [28.4, 9.8], 6), .4, ink); for (let i = 0; i < 5; i++) fs(c, P(`M${25.2 + i * 1.7} 17.4L${26.9 + i * 1.7} 17.4L${25.9 + i * 1.75} 21.8Z`), bg, .45, ink); line(c, [[25.4, 17.3], [33.6, 17.6]], .9, ink);
      /* 近处的胳膊：手搭在盾角上 */
      const h = crp([[31, 5.4], [31.2, 10], [28.4, 13.6], [24.6, 11.6], [20.8, 8.6]], 7), g2 = u => 1.45 - .75 * u; brush(c, h, u => g2(u) + .45, ink); brush(c, h, g2, bg); fs(c, P('M21.6 7.2C20 6.6 18.4 7 18 8.4C18.2 9.8 20 10.4 21.4 9.8Z'), bg, .5, ink);
      /* 头：侧脸朝盾，头发拢在后头披下来 */
      const hd = P('M31.6 .6L31.2 3.4L27.6 3.4L27.9 1.2C26.6 1.4 25.6 1 25.7 .1L25.3 -.5L25.7 -1L24.8 -1.7L25.8 -3.2C25.9 -5.4 27.4 -6.6 29.4 -6.4C31.8 -6 32.8 -2.8 31.6 .6Z'); fs(c, hd, bg, .55, ink); line(c, [[26.4, -2.9], [27.4, -2.7]], .5, ink); fs(c, P('M25.7 -3.8C26 -6.6 28.4 -8 30.8 -7C33.6 -5.8 34 -2.4 33.4 .4C33 2.6 34.4 4.4 34 6.8C32.4 6 31 4 31 1.6C31 -.2 30.4 -1.4 29.4 -1.8C28.8 -3.2 27.4 -3.6 25.7 -3.8Z'), ink); c.beginPath(); c.arc(33.2, -5.8, 1.7, 0, T2); c.fillStyle = ink; c.fill(); for (const [a, b, e, d] of [[[27.6, -5], [29.6, -5.8], [31.8, -4.4], [32, -1.4]], [[30.6, -3.6], [31.8, -1.8], [31.8, 1], [32.8, 4]]]) line(c, bz(a, b, e, d, 8), .32, bg);
      c.restore(); }
    /* 盾 */
    const sh = P('M-20 0H20V24C20 38 9 44 0 49C-9 44 -20 38 -20 24Z'); fs(c, sh, bg); clip(c, sh, () => { const a = 8, b = 12; c.fillStyle = lz; c.beginPath(); for (let j = -1; j < 3; j++) for (let i = -3; i <= 3; i++) { const X = i * a, Y = j * b; c.moveTo(X, Y); c.lineTo(X + a / 2, Y + b / 2); c.lineTo(X, Y + b); c.lineTo(X - a / 2, Y + b / 2); c.closePath(); } c.fill(); c.fillStyle = lg(c, -20, 0, 20, 0, mix(au, '#fff0b8', .3), au, dk); c.fillRect(-20, 24, 40, 26); stip(c, [-19, 25, 19, 48], 260, 3, () => .5, dk, .28); c.lineWidth = 1.1; c.strokeStyle = ink; c.beginPath(); c.moveTo(-20, 24); c.lineTo(20, 24); c.stroke(); }); fs(c, sh, 0, 1.5, ink);
    /* 侯爵冠：箍上镶一圈石头，三片叶子，叶子当中各三颗珠 */
    const cw = P('M-15.6 -2.6C-6 -5 6 -5 15.6 -2.6L17 -9.4C6 -12.2 -6 -12.2 -17 -9.4Z'); fs(c, cw, au, .8, ink); line(c, bz([-16, -4.2], [-6, -6.6], [6, -6.6], [16, -4.2]), .35, ink); line(c, bz([-16.6, -7.8], [-6, -10.4], [6, -10.4], [16.6, -7.8]), .35, ink); for (const [X, k] of [[-12, 1], [-8, 0], [-4, 1], [0, 0], [4, 1], [8, 0], [12, 1]]) { const Y = -8.4 + X * X * .0098; if (k) fs(c, P(`M${X} ${Y - 1.4}L${X + 1.3} ${Y}L${X} ${Y + 1.4}L${X - 1.3} ${Y}Z`), ink); else { c.beginPath(); c.ellipse(X, Y, 1.4, .95, 0, 0, T2); c.fillStyle = bg; c.fill(); c.lineWidth = .4; c.strokeStyle = ink; c.stroke(); } }
    for (const [q, r] of [[-15.8, -.3], [0, 0], [15.8, .3]]) { c.save(); c.translate(q, -10.4 - (q ? 0 : 1)); c.rotate(r); c.scale(1.15, 1.15); fs(c, P('M-1.2 0C-1.6 -2.4 -4.6 -2.2 -4.4 -4.6C-3.2 -5.4 -2 -4.8 -1.4 -4.2C-2.6 -6.6 -1 -8.6 0 -9.4C1 -8.6 2.6 -6.6 1.4 -4.2C2 -4.8 3.2 -5.4 4.4 -4.6C4.6 -2.2 1.6 -2.4 1.2 0Z'), au, .65, ink); line(c, [[0, -.6], [0, -6.6]], .3, ink); c.restore(); } for (const q of [-8, 8]) for (const [a, b] of [[-2, 0], [2, 0], [0, -3.3]]) { c.beginPath(); c.arc(q + a, -13.4 + b, 1.75, 0, T2); c.fillStyle = bg; c.fill(); c.lineWidth = .6; c.strokeStyle = ink; c.stroke(); }
    /* 飘带 */
    const rb = P('M-34 51.4C-20 62.6 20 62.6 34 51.4L34 59.6C20 71 -20 71 -34 59.6Z'); for (const m of [-1, 1]) { c.save(); c.scale(m, 1); fs(c, P('M34 52L26.6 57L26.6 64.4L34 59.6Z'), au, .6, ink); fs(c, P('M29 54.4C34 53.4 38 51 42 47.6L40.4 52.4L45 55.4C40 59.2 35 61.4 29 62.6Z'), bg, .7, ink); line(c, bz([31, 57.4], [35, 56.2], [38, 54.4], [40, 52.6], 6), .3, ink); c.restore(); } fs(c, rb, bg, .8, ink); arcT(c, 'TE DUCE PROFICIO', 0, -12.6, 78.6, PI / 2, '700 5.9px "Cormorant Garamond"', { col: ink, tr: .55, down: 1 });
    c.restore();
  }

  /* ---------- 天娜：白纸黑字，名字拉得很开，一小段介绍葡萄园的话，老侯爵的签名，纸脚升起半个金太阳 ---------- */
  TAG.zhen('w-tignanello', {
    w: 8.8, y: [4.2, 15], glass: '#1f2c18', cap: { col: '#1b1916', mat: 'satin' }, foil: '#c9962e', back: '#ece8dd', fonts: ['Bodoni Moda:wght@500;700', 'Herr Von Muellerhoff'],
    draw(c, w, h, L, U) {
      const ink = '#1d1a17', sun = '#d79a1f', x = w / 2; U.paper(c, w, h, '#f9f6ee', .5);
      antinori(c, x, 33, 28, ink, '#cf9a30');
      U.t(c, 'MARCHESI ANTINORI', x, 97, 'gar', 9.6, { w: 600, tr: .3, col: ink });
      tx(c, 'TIGNANELLO', x, 140, 'Bodoni Moda', 44, { w: 500, tr: .075, col: ink, fit: w - 44 });
      U.t(c, L.vin, x, 163, 'gar', 22, { w: 500, tr: .16, col: ink });
      ['Tignanello nasce esclusivamente dall’omonimo vigneto, sulle colline del', 'Chianti Classico: terreni calcarei ricchi di galestro, esposti a sud-ovest', 'tra i 350 e i 400 metri. Uve Sangiovese, con Cabernet Sauvignon', 'e Cabernet Franc, affinate in piccole botti di rovere.'].forEach((s, i) => U.t(c, s, x, (L.vin ? 182 : 168) + i * 10.4, 'gar', 8.8, { w: 600, tr: .015, col: ink }));
      c.save(); c.translate(x + 6, L.vin ? 247 : 238); c.rotate(-.05); tx(c, 'Niccolò Antinori', 0, 0, 'Herr Von Muellerhoff', 32, { col: '#4a3524' }); c.restore();
      /* 太阳：半个圆盘，外头两圈光芒，长短错开 */
      const y = h - 42, r = 46; c.save(); c.beginPath(); c.rect(0, 0, w, y); c.clip(); c.fillStyle = sun; c.beginPath(); for (let i = 0; i <= 64; i++) { const a = PI + i / 64 * PI, long = i % 2 === 0, r1 = long ? 122 : 96, d = PI / 64 * (long ? .42 : .36), r0 = r + 5.5; c.moveTo(x + cos(a - d) * r0, y + sin(a - d) * r0); c.lineTo(x + cos(a) * r1, y + sin(a) * r1); c.lineTo(x + cos(a + d) * r0, y + sin(a + d) * r0); c.closePath(); } c.fill();
      c.beginPath(); c.arc(x, y, r, 0, T2); c.fillStyle = sun; c.fill(); c.restore();
      U.rule(c, 24, w - 24, y + 1.2, 1, sun);
      U.t(c, 'TOSCANA', x, h - 25, 'gar', 12.4, { w: 600, tr: .3, col: ink }); U.t(c, 'INDICAZIONE GEOGRAFICA TIPICA', x, h - 14, 'gar', 7.8, { w: 600, tr: .2, col: ink }); U.t(c, '750 ml ℮', 24, h - 14, 'gar', 8, { w: 600, a: 'l', col: ink }); U.t(c, '14% vol', w - 24, h - 14, 'gar', 8, { w: 600, a: 'r', col: ink });
    },
    bawo: 5,
    shuo: '白底黑字、家徽和家训、老侯爵 Niccolò 的签名、纸脚一个金太阳，有文字描述可依。太阳画成多少道光、字怎么排、黑瓶帽，是猜的；当中那段小字真标上有没有、写的什么，记不准，是按酒庄介绍葡萄园的话缩写的。家徽是照文字说的盾、冠、两个长翅膀拖鱼尾的女子画的，跟真的细处不同。',
    src: [['安东尼官网：Tignanello（柯波拉 1974 年设计）', 'https://www.antinori.it/en/vino/tignanello-en/'], ['Ferretti 杂志：天娜酒标上有什么', 'https://ferrettigroup.com/portals/4/protagonist/133/files/basic-html/page95.html'], ['Linkiesta：天娜五十年', 'https://www.linkiesta.it/2024/06/50-anni-di-tignanello-il-vino-che-ha-cambiato-le-sorti-del-chianti-classico/'], ['美国商标登记 88785810（安东尼的家徽，只看到搜索摘要）', 'https://trademark.justia.com/887/85/cantinetta-antinori-te-duce-88785810.html']],
  });


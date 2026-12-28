
  /* ================= 玛歌 ================= 正对着的新古典城堡：四根柱子顶一个三角楣 */
  /* 台阶墩子上的石瓶，瓶口长一丛剑叶 */
  function urn(c, x, y, s, ink, bg) {
    c.save(); c.translate(x, y); c.scale(s, s); const q = pen(c, ink); for (let i = -5; i <= 5; i++) { const a = i * .24, l = 9.6 - abs(i) * .55; q.q(1.1 - abs(i) * .06, i * .55, -10.6, i * .9 + sin(a) * l * .4, -11 - l * .7, sin(a) * l * 1.25, -11 - cos(a) * l); } q.done(); const b = new Path2D('M-3 0H3V-1.5H1.5C1.3-2.8 1.8-3.6 2.8-4.3C5.2-5.8 5.7-8 5.3-10.2H-5.3C-5.7-8-5.2-5.8-2.8-4.3C-1.8-3.6-1.3-2.8-1.5-1.5H-3Z'); fs(c, b, bg, .6, ink); tone(c, b, [-6, -11, 6, 0], X => cl(.08 + .85 * ss(-1, 5, X)), { st: 1, ds: 1, a: PI / 2, col: ink }); fs(c, P([-6, -11.4], [6, -11.4], [6, -10], [-6, -10]), bg, .5, ink); q.q(.45, -5.2, -7.4, 0, -6.2, 5.2, -7.4).done(); c.restore();
  }
  function palladio(c, x, y, s, o) {
    c.save(); c.translate(x, y); c.scale(s, s); const { ink, bg } = o, q = pen(c, ink), W = 74, lit = (X, Y) => .05 + .1 * ss(-60, 74, X);
    /* 屋顶、烟囱 */
    for (const X of [-52, -24, 20, 48]) chim(c, X - 3, -96, 6, 12, o); roof(c, -W - 1, W + 1, -73, -W + 22, W - 22, -90, { ...o, k: .66, n: 96 });
    /* 主楼 */
    wall(c, -W, -72, W * 2, 60, { ...o, k: lit, st: 1.7 }); wall(c, -W - 2, -13, W * 2 + 4, 13, { ...o, k: (X, Y) => .2 + .2 * ss(-60, 74, X), st: 1.5 }); cornice(c, -W, W, -70, o, 3.2); q.l(.5, -W, -30, W, -30).l(.35, -W, -31.6, W, -31.6).l(.6, -W - 3, -13, W + 3, -13); stones(c, -W - 2, -13, W + 2, 0, 3.2, { ...o, rnd: o.rnd }); for (const X of [-W, W]) for (let i = 0; i < 14; i++) q.r(.3, X < 0 ? X : X - 3.6, -70 + i * 4.1, 3.6, 3.4); q.done();
    for (const X of [-63, -46, 41.4, 58.4]) { win(c, X, -26, 4.8, 11, o); win(c, X, -52, 4.8, 17, { ...o, ped: 1, m: 4 }); win(c, X, -66, 4.8, 6.4, { ...o, m: 2 }); win(c, X, -10, 4.8, 7, { ...o, m: 2, fr: .8 }); }
    /* 门廊：台阶、四根爱奥尼柱、三角楣 */
    c.fillStyle = bg; c.fillRect(-31, -71, 62, 60); tone(c, null, [-30, -66, 30, -12], (X, Y) => .42 + .2 * ss(-64, -70, Y), { st: 1.35, ds: 3, col: ink }); for (const X of [-19.6, -2.8, 14]) { win(c, X, -40, 5.6, 26, { ...o, m: 6 }); win(c, X, -58, 5.6, 11, { ...o, m: 2 }); }
    for (const X of [-27, -9.6, 9.6, 27]) { const wd = 2.9; fs(c, P([X - wd + .5, -66], [X + wd - .5, -66], [X + wd, -14], [X - wd, -14]), bg, .5, ink); for (let i = 1; i < 6; i++) q.l(.16 + i * .075, X - wd + i * wd / 3, -65, X - wd + i * wd / 3, -14.6); c.fillStyle = bg; c.fillRect(X - 4, -68.6, 8, 3.2); q.r(.4, X - 4, -68.8, 8, 1.2).a(.45, X - 3, -66.6, 1.15, 0, TAU).a(.45, X + 3, -66.6, 1.15, 0, TAU).r(.45, X - 3.7, -14.6, 7.4, 2.2); } q.done();
    fs(c, P([-33, -69], [33, -69], [33, -74.6], [-33, -74.6]), bg, .5, ink); q.l(.35, -33, -72.4, 33, -72.4); for (let X = -32; X < 32; X += 1.9) q.l(.4, X, -74.4, X, -73); fs(c, P([-35.6, -74.6], [35.6, -74.6], [0, -91]), bg, .7, ink); fs(c, P([-29, -76], [29, -76], [0, -88.4]), bg, .4, ink); tone(c, P([-29, -76], [29, -76], [0, -88.4]), [-29, -89, 29, -76], X => .3 + .2 * ss(-20, 28, X), { st: 1.3, ds: 3, col: ink }); fs(c, (() => { const p = new Path2D(); p.arc(0, -80.6, 3.4, 0, TAU); return p; })(), bg, .5, ink); q.a(.4, 0, -80.6, 2, 0, TAU).q(.5, -4, -78, -8, -77, -11, -78.6).q(.5, 4, -78, 8, -77, 11, -78.6).done();
    for (let i = 0; i < 12; i++) { const t = i / 11, hw = mix(31, 43, t), Y = -12 + t * 14; fs(c, P([-hw, Y - .2], [hw, Y - .2], [hw, Y + 1.3], [-hw, Y + 1.3]), bg, .34, ink); } for (const d of [-1, 1]) { fs(c, P([d * 31, -15], [d * 37, -15], [d * 49, 2.6], [d * 43, 2.6]), bg, .5, ink); tone(c, P([d * 31, -15], [d * 37, -15], [d * 49, 2.6], [d * 43, 2.6]), [-50, -16, 50, 3], () => d > 0 ? .55 : .15, { st: 1.3, ds: 2, col: ink }); fs(c, P([d * 40, -4], [d * 52, -4], [d * 52, 3], [d * 40, 3]), bg, .5, ink); tone(c, null, [d * 46 - 6, -4, d * 46 + 6, 3], X => .10 + .6 * ss(d * 46 - 1, d * 46 + 7, X), { st: 1.2, ds: 2, a: PI / 2, col: ink }); fs(c, P([d * 46 - 7, -5.6], [d * 46 + 7, -5.6], [d * 46 + 7, -3.9], [d * 46 - 7, -3.9]), bg, .5, ink); urn(c, d * 46, -5.6, .92, ink, bg); }
    q.done(); c.restore();
  }
  TAG.zhen('w-margaux', {
    w: 9.0, y: [4.0, 14.8], glass: '#15180f', cap: { col: '#4c0f1c', mat: 'satin' }, foil: '#b5913f', fonts: ['Bodoni Moda:wght@500;700', 'Old Standard TT:wght@400;700'],
    draw(c, w, h, L, U) {
      const bg = '#fdfbf5', ink = '#1f1b18', gold = '#b5913f', m = w / 2, o = { ink, bg, rnd: U.rnd(6) }, r = U.rnd(31), pf = (...a) => puff(r, ...a); U.paper(c, w, h, bg, .5); U.frame(c, 10, 10, w - 20, h - 20, 2, gold); U.frame(c, 14.5, 14.5, w - 29, h - 29, .7, gold);
      T(c, 'GRAND VIN', m, 48, BM, 19, { tr: .3, w: 500, col: gold }); if (L.vin) T(c, L.vin, m, 76, BM, 22, { tr: .12, w: 500, col: ink }); else lz(c, m, 68, gold, 4, 40);
      /* 金色的天，城堡，两边的树 */
      const Y0 = 90, Y1 = 236; sky(c, 36, Y0, w - 36, 206, { s: 8, lo: .24, cut: .4, k: .5, col: gold });
      for (const d of [-1, 1]) { tree(c, pf(m + d * 96, 186, 22, 24, 26, 5, 9), { ...o, fade: .3 }); tree(c, pf(m + d * 118, 190, 16, 20, 18, 5, 9), { ...o, fade: .15 }); }
      palladio(c, m, 212, 1.12, o); for (const d of [-1, 1]) { big(c, m + d * 124, 112, 200, 58, { ...o, rnd: U.rnd(d + 20), foot: 222, cl: 10, m: 9, tw: 6 }); tree(c, pf(m + d * 98, 212, 14, 6, 14, 4, 6), o); }
      const way = P([m - 34, 216], [m + 34, 216], [m + 78, Y1 + 1], [m - 78, Y1 + 1]); ground(c, [34, 214, w - 34, Y1 + 2], .62, { ink, edge: 50, fx: .05, fy: .6, cut: .3, st: 1.7 }); c.fillStyle = bg; c.fill(way); tone(c, way, [m - 80, 216, m + 80, Y1 + 2], (x, y) => .28 * cl(ns(x * .06, y * .7) * 1.6 - .4), { st: 2, ds: 3, col: ink }); const e = pen(c, ink); for (const d of [-1, 1]) for (let i = 0; i < 26; i++) { const t = i / 25; e.a(.45, m + d * mix(36, 80, t), mix(217, Y1, t), .8 + t, PI, TAU); } e.done();
      T(c, 'CHÂTEAU MARGAUX', m, 275, BM, 36, { just: w - 66, lo: .008, w: 500, col: ink }); T(c, 'PREMIER GRAND CRU CLASSÉ', m, 299, BM, 14, { tr: .16, w: 500, col: gold }); U.rule(c, 60, m - 12, 313, .7, gold); U.rule(c, m + 12, w - 60, 313, .7, gold); fs(c, P([m, 309], [m + 5, 313], [m, 317], [m - 5, 313]), gold);
      T(c, 'MARGAUX', m, 343, BM, 21, { tr: .28, w: 500, col: ink }); T(c, 'APPELLATION MARGAUX CONTRÔLÉE', m, 358, OS, 8.4, { tr: .12, col: ink }); T(c, 'MIS EN BOUTEILLE AU CHÂTEAU', m, 385, OS, 9.4, { tr: .12, col: ink }); T(c, 'S.C.A. DU CHÂTEAU MARGAUX PROPRIÉTAIRE À MARGAUX - FRANCE', m, 399, OS, 6.4, { tr: .06, col: ink, fit: w - 60 }); T(c, 'PRODUCE OF FRANCE', 28, 412, OS, 5.4, { a: 'l', tr: .06, col: ink }); T(c, '750 ml', w - 28, 412, OS, 5.8, { a: 'r', col: ink });
    },
    bawo: 6, shuo: '有把握：白底，一幅正对着的新古典城堡，四根爱奥尼柱顶一个三角楣，字是十九世纪末那种印刷体，2016 年起红酒的瓶色更深。猜的：哪几行是金字、金框、金色的天、年份在顶上、业主那一行、瓶帽',
    src: [['Westgarth 讲波尔多酒标（二）', 'https://westgarthwines.com/blogs/news/wine-labels-part-2-inspiration-behind-bordeaux-designs'], ['Wellcome 收藏的十九世纪老标', 'https://wellcomecollection.org/works/bvkaz6vq']],
  });

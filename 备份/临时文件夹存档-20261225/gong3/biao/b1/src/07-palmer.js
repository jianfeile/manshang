
  /* ================= 宝马庄 ================= 夜蓝的底、金线。四个尖顶小塔楼的城堡，外头一圈藤 */
  /* 葡萄叶，尖朝右，原点在叶柄 */
  const LEAF = new Path2D('M0 0Q1.2-2.6.2-5.6Q3-4.8 3.8-6.6Q5.4-4.6 7.8-5.2Q7.4-3 9.8-2.6Q8.6-1 11.6 0Q8.6 1 9.8 2.6Q7.4 3 7.8 5.2Q5.4 4.6 3.8 6.6Q3 4.8.2 5.6Q1.2 2.6 0 0Z');
  const leaf = (c, x, y, a, s, col, vein) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); c.fillStyle = col; c.fill(LEAF); if (vein) { c.strokeStyle = vein; c.lineWidth = .5; c.lineCap = 'round'; c.beginPath(); for (const [X, Y] of [[9.6, 0], [6.8, -4], [6.8, 4], [2.6, -4.8], [2.6, 4.8]]) { c.moveTo(.8, 0); c.lineTo(X, Y); } c.stroke(); } c.restore(); };
  /* 沿着一个圆角框走一圈的藤：叶子一左一右，间着卷须和小串葡萄 */
  function vine(c, x, y, w, h, R, o) {
    const seg = [[x + R, y, 1, 0, w - 2 * R], [x + w - R, y + R, 0, 0, R * PI / 2, -PI / 2], [x + w, y + R, 0, 1, h - 2 * R], [x + w - R, y + h - R, 0, 0, R * PI / 2, 0], [x + w - R, y + h, -1, 0, w - 2 * R], [x + R, y + h - R, 0, 0, R * PI / 2, PI / 2], [x, y + h - R, 0, -1, h - 2 * R], [x + R, y + R, 0, 0, R * PI / 2, PI]], tot = seg.reduce((a, s) => a + s[4], 0), at = s => { s = ((s % tot) + tot) % tot; for (const g of seg) { if (s <= g[4]) { if (g.length < 6) return [g[0] + g[2] * s, g[1] + g[3] * s, Math.atan2(g[3], g[2])]; const a = g[5] + s / R; return [g[0] + cos(a) * R, g[1] + sin(a) * R, a + PI / 2]; } s -= g[4]; } return [x + R, y, 0]; };
    const n = round(tot / o.wl), wl = tot / n, amp = o.amp, P_ = s => { const [X, Y, a] = at(s), k = amp * sin(s / wl * TAU); return [X - sin(a) * k, Y + cos(a) * k, a + Math.atan(amp * TAU / wl * cos(s / wl * TAU))]; }, st = new Path2D(); for (let i = 0; i <= tot; i += 2) { const q = P_(i); st[i ? 'lineTo' : 'moveTo'](q[0], q[1]); } st.closePath(); c.lineWidth = o.lw; c.strokeStyle = o.col; c.stroke(st);
    c.lineCap = 'round'; for (let i = 0; i < n * 2; i++) { const s = (i + .5) * wl / 2, d = i % 2 ? -1 : 1, q = P_(s), a = q[2] + d * -1.15; leaf(c, q[0], q[1], a, o.s, o.col, o.bg); const s2 = s + wl * .17, e = P_(s2), b = e[2] + d * 1.05; if (i % 4 === 1) { for (const [u, v] of [[3, -1.5], [3, 1.5], [5.4, 0], [5.6, -2.9], [5.6, 2.9], [8, -1.5], [8, 1.5], [10.4, 0]]) { c.beginPath(); c.fillStyle = o.col; c.arc(e[0] + (cos(b) * u - sin(b) * v) * o.s * .82, e[1] + (sin(b) * u + cos(b) * v) * o.s * .82, 1.35 * o.s * .82, 0, TAU); c.fill(); } } else { c.lineWidth = o.lw * .7; c.beginPath(); for (let j = 0; j <= 18; j++) { const t = j / 18, k = 6.4 * o.s * t, g = b + d * t * t * 5.2; const X = e[0] + cos(b) * k * .9 + cos(g) * 1.8 * o.s * t, Y = e[1] + sin(b) * k * .9 + sin(g) * 1.8 * o.s * t; j ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke(); } }
  }
  function palmer(c, x, y, s, ink, bg) {
    c.save(); c.translate(x, y); c.scale(s, s); const a = { ink: bg, bg: ink }, b = { ink, bg }, q = pen(c, bg), g = pen(c, ink);
    /* 后面两个多边的塔 */
    for (const d of [-1, 1]) { const X = d * 33; wall(c, X - 7.4, -92, 14.8, 40, { ...a, k: .3 }); win(c, X - 2, -84, 4, 11, a); roof(c, X - 9.4, X + 9.4, -92, X - .6, X + .6, -128, { ...b, k: .6, n: 13 }); g.l(.7, X, -128, X, -137).a(.8, X, -129.4, .7, 0, TAU).done(); }
    for (const X of [-17, 13]) chim(c, X, -111, 5, 16, a);
    /* 主楼 */
    roof(c, -51, 51, -66, -34, 34, -98, { ...b, k: .56, n: 70 }); wall(c, -48, -66, 96, 66, { ...a, k: X => .06 + .22 * ss(0, 48, X), st: 1.7 }); cornice(c, -49, 49, -65, a, 3.4); balus(c, -48, 48, -71.4, 5, { ...a, gap: 2.4, post: 8 }); for (const X of [-37.5, 26.5]) dormer(c, X, -84, 11, 15, a);
    fs(c, P([-13, -66], [13, -66], [13, -84], [-13, -84]), ink, .5, bg); win(c, -7.6, -80, 5, 12, { ...a, arch: 1 }); win(c, 2.6, -80, 5, 12, { ...a, arch: 1 }); fs(c, P([-15, -84], [15, -84], [0, -96]), ink, .6, bg); tone(c, P([-11, -85.4], [11, -85.4], [0, -93.6]), [-12, -94, 12, -85], () => .5, { st: 1.3, ds: 2, col: bg }); q.a(.7, 0, -88.4, 1.8, 0, TAU);
    for (const X of [-38, -24, 18.8, 32.8]) { win(c, X, -57, 5.2, 17, { ...a, m: 5 }); win(c, X, -32, 5.2, 18, { ...a, m: 5, ped: 1 }); win(c, X, -8, 5.2, 5, { ...a, m: 2, fr: .8 }); } for (const X of [-8.4, 3.2]) win(c, X, -57, 5.2, 17, { ...a, m: 5 }); q.l(.45, -48, -37, 48, -37).l(.35, -48, -35.8, 48, -35.8).l(.55, -48, -11, 48, -11);
    win(c, -4.4, -33, 8.8, 22, { ...a, arch: 1, m: 5 }); for (const X of [-8.6, 8.6]) { fs(c, P([X - 1.4, -33], [X + 1.4, -33], [X + 1.4, -11], [X - 1.4, -11]), ink, .5, bg); } q.l(.7, -11, -34, 11, -34).l(.5, -11, -35.6, 11, -35.6);
    /* 双跑的台阶 */
    for (const d of [-1, 1]) { const p = P([0, -11], [d * 13, -11], [d * 31, 4], [d * 19, 4]); fs(c, p, ink, .5, bg); for (let i = 1; i < 9; i++) { const t = i / 9; q.l(.42, d * mix(6, 19, t), mix(-11, 4, t), d * mix(13, 31, t), mix(-11, 4, t)); } } fs(c, P([-6.4, -11], [6.4, -11], [16, 4], [-16, 4]), ink, .5, bg); tone(c, P([-6.4, -11], [6.4, -11], [16, 4], [-16, 4]), [-17, -11, 17, 4], () => .34, { st: 1.6, ds: 3, col: bg });
    /* 前头两个圆塔 */
    for (const d of [-1, 1]) { const X = d * 57; drum(c, X, -74, 2, 11, { ...a, n: 20 }); cornice(c, X - 11, X + 11, -73, a, 3.2); q.l(.45, X - 11, -36.6, X + 11, -36.6).l(.55, X - 11, -10, X + 11, -10); win(c, X - 2.6, -61, 5.2, 16, { ...a, m: 5 }); win(c, X - 2.6, -31, 5.2, 17, { ...a, m: 5 }); q.a(.5, X, -67, 2, 0, TAU); cone(c, X, -76, 14, 50, { ...b, k: .66, tip: 11, n: 22 }); g.l(.6, X - 2.4, -133, X + 2.4, -133).done(); }
    q.done(); c.restore();
  }
  TAG.zhen('w-palmer', {
    w: 9.0, y: [4.1, 14.7], glass: '#15180f', cap: { col: '#12141f', mat: 'satin' }, foil: '#c9a557', back: '#1a2038', fonts: ['Old Standard TT:wght@400;700', 'Libre Caslon Display'],
    draw(c, w, h, L, U) {
      const bg = '#141b38', gold = '#c9a557', m = w / 2, b = { ink: gold, bg, neg: 1, rnd: U.rnd(36) }, r = U.rnd(19), pf = (...a) => puff(r, ...a); U.paper(c, w, h, bg, .45); U.frame(c, 8, 8, w - 16, h - 16, 1.6, gold); U.frame(c, 11.4, 11.4, w - 22.8, h - 22.8, .5, gold); U.frame(c, 36, 36, w - 72, h - 72, .6, gold); vine(c, 23.6, 23.6, w - 47.2, h - 47.2, 9, { wl: 35, amp: 4.6, s: .72, lw: 1, col: gold, bg });
      const Y = 214; sky(c, 44, 50, w - 44, Y, { s: 12, cut: .42, k: .4, st: 2, col: soft(gold, bg, .35) });
      for (const d of [-1, 1]) { tree(c, pf(m + d * 100, 186, 22, 30, 28, 5, 9), { ...b, fade: .35 }); tree(c, pf(m + d * 84, 200, 12, 16, 14, 4, 8), { ...b, fade: .35 }); } palmer(c, m, Y, 1.12, gold, bg); for (const d of [-1, 1]) { tree(c, pf(m + d * 112, 206, 16, 9, 16, 4, 7), b); tree(c, pf(m + d * 62, 216, 14, 4.6, 14, 3.4, 5.6), b); } ground(c, [42, Y + 1, w - 42, Y + 22], .8, { ink: gold, edge: 56, fx: .05, fy: .6, cut: .26, st: 1.8 });
      T(c, 'CHÂTEAU', m, 259, CS, 16, { tr: .46, col: gold }); T(c, 'PALMER', m, 304, CS, 50, { just: 232, lo: .02, col: gold, st: [.6, gold] }); U.rule(c, 64, m - 40, 324, .7, gold); U.rule(c, m + 40, w - 64, 324, .7, gold); T(c, L.vin, m, 331, CS, 23, { tr: .1, col: gold }); T(c, 'MARGAUX', m, 354, CS, 16, { tr: .32, col: gold }); T(c, 'APPELLATION MARGAUX CONTRÔLÉE', m, 367, OS, 7.4, { tr: .14, col: gold }); T(c, 'MIS EN BOUTEILLE AU CHÂTEAU', m, 380, OS, 7.4, { tr: .14, col: gold });
    },
    bawo: 7, shuo: '有把握：乍看像黑的午夜蓝底、金色的图和字、外头围着枝叶，城堡是尖锥顶的小塔楼、石板瓦。猜的：藤怎么绕、几道框、字的排法和字体、金的深浅、瓶帽',
    src: [['宝马庄官网讲这张蓝标', 'https://chateau-palmer.com/en/article/the-mystery-of-the-blue-label'], ['英文维基：宝马庄', 'https://en.wikipedia.org/wiki/Ch%C3%A2teau_Palmer']],
  });

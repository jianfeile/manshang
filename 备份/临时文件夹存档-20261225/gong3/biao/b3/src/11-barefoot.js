
  /* ---------- 赤足：酒红的竖标，套一圈边；上头一只溅了墨点的光脚印，两个 O 扣在一起的 BAREFOOT ---------- */
  function jiaoyin(c, col, bg, seed) {
    /* 右脚的印子，脚尖朝上，原点在脚心偏上 */
    const q = RD(seed), sole = P(cr([[20, -45], [32, -31], [33.6, -14], [28.6, 3], [24.6, 20], [23.4, 38], [24, 54], [18.4, 69], [5, 77], [-10, 73], [-17, 59], [-15.4, 43], [-7, 27], [-4, 12], [-9.4, -2], [-23, -13], [-33, -27], [-31, -43], [-17, -53], [4, -53]], 1));
    const toes = [[-25, -72.5, 10.6, 13.6, -.12], [-4.6, -80, 6.9, 9.6, .02], [9.4, -76.6, 6, 8.3, .12], [21, -69, 5.4, 7.3, .24], [30.6, -58, 4.8, 6.4, .4]], T = toes.map(([x, y, a, b, r]) => { const o = []; for (let i = 0; i < 14; i++) { const t = i / 14 * T2, k = 1 + (q() - .5) * .07, X = cos(t) * a * k * (sin(t) > 0 ? .88 : 1), Y = sin(t) * b * k; o.push([x + X * cos(r) - Y * sin(r), y + X * sin(r) + Y * cos(r)]); } return P(cr(o, 1)); });
    /* 四周溅开的点子，离得越近越多 */
    c.fillStyle = col; c.beginPath(); for (let i = 0; i < 420; i++) { const a = q() * T2, d = pow(q(), 2.4), rx = 34 + d * 44, ry = 82 + d * 34, x = cos(a) * rx, y = -4 + sin(a) * ry, r = .35 + pow(q(), 5) * 3 * (1.1 - d); c.moveTo(x + r, y); c.arc(x, y, r, 0, T2); } c.fill();
    for (let i = 0; i < 16; i++) { const a = q() * T2, x = cos(a) * 40, y = -4 + sin(a) * 88, l = 5 + q() * 9; brush(c, [[x, y], [x + cos(a) * l * .5, y + sin(a) * l * .5], [x + cos(a) * l, y + sin(a) * l]], t => .3 + 1.1 * t * t, col); c.beginPath(); c.arc(x + cos(a) * l, y + sin(a) * l, 1.4, 0, T2); c.fill(); }
    for (const p of [sole, ...T]) { fs(c, p, col, 1.4, col); }
    /* 印子里：脚皮的细纹、没沾上墨的小白点 */
    const all = new Path2D(); all.addPath(sole); T.forEach(p => all.addPath(p)); clip(c, all, () => { c.globalAlpha = .34; for (let i = 0; i < 18; i++) { const r = 5 + i * 3.1; c.beginPath(); c.ellipse(-2, -30, r, r * .72, -.2, 0, T2); c.lineWidth = .5; c.strokeStyle = bg; c.stroke(); } for (let i = 0; i < 13; i++) { const r = 3 + i * 2.7; c.beginPath(); c.ellipse(4, 56, r * .82, r, 0, 0, T2); c.lineWidth = .5; c.stroke(); } for (const [x, y] of toes) for (let i = 1; i < 6; i++) { c.beginPath(); c.ellipse(x, y + 1, i * 1.8, i * 2.4, 0, 0, T2); c.lineWidth = .45; c.stroke(); } c.globalAlpha = 1; stip(c, [-36, -96, 38, 80], 900, 5, (x, y) => .22 + .5 * S(20, 34, abs(x)) + .4 * S(56, 76, y), bg, .62); });
  }
  /* 手写体的 BAREFOOT，W 是总宽，字高 44/252 的比例 */
  function guangjiao(c, x, y, W, col, bg) {
    c.save(); c.translate(x - W / 2, y); c.scale(W / 257, W / 257); const w0 = 3.75, st = (p, k = 1) => { const l = p.length > 2 ? crp(p, 9) : [p[0], [Q(p[0][0], p[1][0], .5) + .4, Q(p[0][1], p[1][1], .5)], p[1]], f = t => w0 * k * (1 + .12 * sin(t * 5 + p[0][0])); brush(c, l, f, col); c.fillStyle = col; for (const [q, t] of [[l[0], 0], [l[l.length - 1], 1]]) { c.beginPath(); c.arc(q[0], q[1], f(t), 0, T2); c.fill(); } };
    const G = { B: [28, [[4, -43], [3, -1]], [[3, -42], [15, -43], [23, -38], [22, -28], [14, -23], [5, -22.6]], [[5, -22.6], [18, -23], [27, -16], [25, -5], [14, 0], [3, -.6]]], A: [30, [[2, 0], [14.6, -44]], [[14.6, -44], [28, 0]], [[7, -14], [23.6, -14.6]]], R: [29, [[4, -43], [3, 0]], [[3, -42], [16, -43.4], [24.6, -37], [23, -27], [14, -21.6], [5, -21]], [[13, -21.6], [27.6, 0]]], E: [24.6, [[4, -43], [3, -1]], [[3.6, -42], [21, -43]], [[4, -22], [18, -23]], [[3, -1], [22.4, -2]]], F: [22, [[4, -43], [3, 0]], [[3.6, -42], [22, -43]], [[4, -21.6], [18.6, -22.8]]], T: [29, [[1, -42], [28, -43.4]], [[14.6, -42], [14, 0]]] };
    let q = 0; for (const l of 'BAREF') { c.save(); c.translate(q, (l === 'A' || l === 'E' ? .8 : -.6)); c.rotate(l === 'R' ? .012 : l === 'E' ? -.014 : 0); G[l].slice(1).forEach(p => st(p)); c.restore(); q += G[l][0] + 5.6; }
    /* 两个 O 像链环一样扣住：一处左压右，一处右压左 */
    const R = (X, a0, a1, w, k) => { c.beginPath(); c.ellipse(X, -21.6, 17, 20.6, .05, a0, a1); c.lineWidth = w; c.strokeStyle = k; c.stroke(); }, x1 = q + 18, x2 = x1 + 22.4; R(x1, 0, T2, w0 * 2, col); R(x2, 0, T2, w0 * 2 + 4, bg); R(x2, 0, T2, w0 * 2, col); R(x1, -.15, 1.35, w0 * 2 + 4, bg); R(x1, -.32, 1.5, w0 * 2, col); q = x2 + 17 + 6.4;
    c.save(); c.translate(q, 0); G.T.slice(1).forEach(p => st(p)); c.restore(); c.restore();
  }
  TAG.zhen('w-barefoot-cabernet', {
    w: 8.2, y: [4.2, 15.8], glass: '#1d2615', cap: { col: '#9c1a26', mat: 'satin' }, back: '#ece2d2', fonts: [],
    draw(c, w, h, L, U) {
      const bg = '#a81826', cr0 = '#f8efdd', x = w / 2; c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = lg(c, 0, 14, 0, h - 14, '#cc2636', '#bd1e2d', '#a01523'); c.fillRect(13, 13, w - 26, h - 26); U.frame(c, 8, 8, w - 16, h - 16, 2.6, cr0); U.frame(c, 13.4, 13.4, w - 26.8, h - 26.8, .8, cr0);
      c.save(); c.beginPath(); c.rect(15, 15, w - 30, h - 30); c.clip(); c.translate(x + 1, 146); c.rotate(.05); c.scale(1.2, 1.2); jiaoyin(c, cr0, '#bf2030', 23); c.restore();
      guangjiao(c, x, 322, w - 50, cr0, '#ad1927'); U.t(c, '®', w - 21, 283, 'jos', 8, { w: 600, col: cr0 });
      U.t(c, 'CABERNET SAUVIGNON', x, 354, 'jos', 25, { w: 600, tr: .07, col: cr0, fit: w - 56 });
      U.rule(c, 28, x - 70, 372.6, .9, cr0); U.rule(c, x + 68, w - 28, 372.6, .9, cr0); U.t(c, 'CALIFORNIA', x, 377, 'jos', 12.6, { w: 600, tr: .3, col: cr0 });
      U.t(c, 'RASPBERRY  +  BLACKBERRY JAM', x, 402, 'jos', 12, { w: 600, tr: .12, col: '#ffd9b0' }); U.t(c, L.vin, x, 424, 'jos', 13, { w: 600, tr: .18, col: cr0 });
      U.t(c, '750 ML', 26, h - 23, 'jos', 7.4, { w: 400, tr: .06, a: 'l', col: cr0 }); U.t(c, 'ALC. 13% BY VOL.', w - 26, h - 23, 'jos', 7.4, { w: 400, tr: .06, a: 'r', col: cr0 });
    },
    bawo: 5,
    shuo: '上头一只溅开点子的脚印、两个 O 扣在一起的 BAREFOOT、标里套一圈边、赤霞珠用大红色，照 2025 年换的新标的文字描述画的。脚印和字的大小、写味道那一行、瓶帽颜色，是猜的。换标以前的老样子没画。',
    src: [['美国商标登记 99345075（赤足新标）', 'https://www.trademarkelite.com/trademark/trademark-detail/99345075/BAREFOOT'], ['赤足官网：新包装', 'https://www.barefootwine.com/new-look.html'], ['Marketing Dive：赤足换标', 'https://www.marketingdive.com/news/how-barefoot-wine-stepping-up-marketing-meet-new-evolving-drinkers/803357/']],
  });

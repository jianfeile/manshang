
  /* ---------- 银色橡树：纳帕那款是黑标，顶上拱起来；银线画的木头水塔和一棵大橡树 ---------- */
  function shuita(c, ag, bg, dim) {
    /* 原点在塔脚正中的地面。黑底上画银线：越亮的地方线越粗 */
    const box = (...a) => a, face = (d, bx, ang, gap, k) => { const p = P(d); fs(c, p, bg, 0); clip(c, p, () => engr(c, bx, gap, ang, k, ag, 3, .1)); fs(c, p, 0, .8, ag); };
    /* 塔身：一头宽一头窄，正面亮，右边那面暗 */
    face('M-37 0L-25 -118L11 -118L17 0Z', box(-40, -120, 20, 0), 0, 2.7, (x, y) => .50 + .16 * S(-100, -30, y) - .32 * S(-112, -119, y) - .1 * S(4, 16, x)); face('M17 0L11 -118L25 -115L37 -4Z', box(9, -120, 40, 1), -.05, 2.7, (x, y) => .17 + .05 * S(-100, 0, y));
    /* 木板的竖缝 */
    c.strokeStyle = bg; c.lineWidth = .45; const q = RD(17); for (let i = 0; i < 74; i++) { const y = -4 - floor(q() * 42) * 2.7, t = -y / 118, x = Q(-37, -25, t) + q() * (Q(17, 11, t) - Q(-37, -25, t)); c.beginPath(); c.moveTo(x, y); c.lineTo(x + .1, y - 2.7); c.stroke(); }
    /* 高高低低、不成行的窗 */
    const win = (x, y, a, b) => { c.fillStyle = bg; c.fillRect(x - a / 2 - 1, y - b - 1, a + 2, b + 2); c.lineWidth = .8; c.strokeStyle = ag; c.strokeRect(x - a / 2, y - b, a, b); c.lineWidth = .55; c.beginPath(); c.moveTo(x, y - b); c.lineTo(x, y); c.moveTo(x - a / 2, y - b / 2); c.lineTo(x + a / 2, y - b / 2); c.stroke(); c.globalAlpha = .55; c.fillStyle = ag; c.beginPath(); c.moveTo(x - a / 2 + .6, y - b / 2 - .6); c.lineTo(x - a / 2 + .6, y - b + .8); c.lineTo(x - .6, y - b + .8); c.closePath(); c.fill(); c.globalAlpha = 1; c.fillStyle = ag; c.fillRect(x - a / 2 - 1.4, y, a + 2.8, 1); };
    for (const [x, y, a, b] of [[-22, -20, 8.4, 12.6], [-2, -34, 8, 12], [-18, -56, 7.6, 11.4], [3, -72, 7, 10.6], [-13, -90, 6.6, 9.8]]) win(x, y, a, b); { c.save(); c.transform(1, -.1, 0, 1, 0, 0); for (const [x, y, b] of [[27, -20, 11], [22, -58, 9.6]]) { c.fillStyle = bg; c.fillRect(x - 2.6, y - b, 5.2, b); c.lineWidth = .65; c.strokeStyle = ag; c.strokeRect(x - 2.6, y - b, 5.2, b); line(c, [[x, y], [x, y - b]], .45, ag); line(c, [[x - 2.6, y - b / 2], [x + 2.6, y - b / 2]], .45, ag); } c.restore(); }
    /* 门 */
    fs(c, P('M-3 0V-16.5H7.4V0Z'), bg, .9, ag); line(c, [[2.2, 0], [2.2, -16.5]], .5, ag); line(c, [[-3, -16.5], [2.2, 0]], .4, ag); line(c, [[7.4, -16.5], [2.2, 0]], .4, ag);
    /* 上头挑出来的水箱房 */
    face('M-35 -117L-35 -150L16 -150L16 -117Z', box(-36, -151, 17, -116), PI / 2, 3.1, (x, y) => .58 - .28 * S(-146, -151, y)); face('M16 -117L16 -150L35 -147L35 -114Z', box(15, -151, 36, -113), PI / 2, 2.8, () => .2); for (const y of [-124, -133.5, -143]) { line(c, [[-35, y], [16, y]], 1.5, bg); line(c, [[-35, y + .2], [16, y + .2], [35, y + 3]], .6, ag); } fs(c, P('M-37 -114.6L-37 -117.6L16.6 -117.6L37 -114.2L37 -111.4L16.6 -114.6Z'), ag); for (let i = 0; i < 6; i++) line(c, [[-32 + i * 9, -114.6], [-29.4 + i * 8, -109.4]], .9, ag);
    /* 屋顶：四面坡，瓦一片压一片 */
    const roof = (d, bx, k, ang) => { const p = P(d); fs(c, p, bg); clip(c, p, () => { engr(c, bx, 2.6, ang, k, ag, 3, .15); const r = RD(5); c.strokeStyle = bg; c.lineWidth = .6; c.beginPath(); for (let y = bx[1]; y < bx[3]; y += 2.6) for (let x = bx[0] + r() * 4; x < bx[2]; x += 3 + r() * 2) { c.moveTo(x, y); c.lineTo(x + .3, y + 2.6); } c.stroke(); }); fs(c, p, 0, .9, ag); };
    roof('M-41 -149L-9 -176L-5 -176L21 -149Z', box(-42, -177, 22, -148), (x, y) => .72 - .12 * S(-170, -150, y), 0); roof('M21 -149L-5 -176L-2.4 -175.4L41 -145.6Z', box(-6, -177, 42, -145), () => .26, .15);
    /* 避雷针 */
    line(c, [[-6.6, -176], [-6.6, -200]], 1, ag); c.fillStyle = ag; c.beginPath(); c.arc(-6.6, -186, 2, 0, T2); c.fill(); c.beginPath(); c.arc(-6.6, -179.6, 1.3, 0, T2); c.fill(); fs(c, P('M-6.6 -204L-5.6 -198L-7.6 -198Z'), ag);
  }
  function daoak(c, ag, bg) {
    /* 大橡树：树干分三股，枝子伸得开，叶子一团一团。原点在树脚 */
    /* 几股枝干先一起勾边、一起垫黑，再刻树皮，接头的地方就不露缝 */
    const limbs = (...l) => { const A = l.map(([p, w0, w1]) => [crp(p, 9), t => Q(w0, w1, pow(t, .8))]); for (const [p, f] of A) brush(c, p, t => f(t) + .8, ag); for (const [p, f] of A) brush(c, p, t => max(0, f(t) - .1), bg); for (const [p, f] of A) for (const s of [-.72, -.46, -.2, .08, .34, .6]) brush(c, p.map((q, i) => { const a = p[max(0, i - 1)], b = p[min(p.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], m = hypot(dx, dy) || 1, w = f(i / (p.length - 1)) * (s + .07 * sin(i * .8 + s * 7)); return [q[0] - dy / m * w, q[1] + dx / m * w]; }), t => f(t) * (.17 + .08 * s) * (.55 + .45 * sin(t * 19 + s * 9)) * S(0, .2, t) + .03, ag); };
    const B = [[-34, -118, 30, 22], [2, -138, 36, 24], [38, -122, 31, 23], [-58, -92, 25, 19], [62, -96, 28, 20], [-8, -110, 34, 23], [30, -98, 28, 18], [-36, -80, 24, 14], [72, -78, 21, 13], [-14, -90, 17, 10], [44, -80, 17, 10]];
    leafy(c, B.slice(1, 6).map(b => [b[0], b[1] + 5, b[2] * .94, b[3] * .94]), 31, { ink: ag, bg, n: 900, r: 2.2, lx: .3, ly: .4, lw: .42, deep: 0 });
    limbs([[[0, 3], [-1, -18], [3, -36], [-7, -58], [-27, -80], [-45, -92]], 7, .3], [[[4, 3], [6, -24], [8, -48], [4, -74], [2, -104]], 7, .3], [[[5, -20], [10, -42], [28, -63], [52, -78], [66, -84]], 6, .3], [[[7, -40], [14, -62], [24, -80], [32, -96]], 4, .2], [[[2.6, -40], [-5, -62], [-11, -80], [-17, -100]], 3.2, .2]); line(c, bz([-10, 3], [-5, 0], [-6, -6], [-6, -12]), 1, ag); line(c, bz([15, 3], [10, 0], [10, -6], [10, -14]), 1, ag);
    for (const [i, b] of B.entries()) leafy(c, [b, [b[0] - b[2] * .5, b[1] + b[3] * .4, b[2] * .5, b[3] * .46], [b[0] + b[2] * .52, b[1] + b[3] * .34, b[2] * .46, b[3] * .5]], 50 + i, { ink: ag, bg: i < 5 || i > 6 ? bg : 0, n: i > 8 ? 230 : 440, r: 2.1, lx: .7, ly: .95, lw: .5, deep: 0 });
  }
  TAG.zhen('w-silver-oak-napa', {
    w: 8.4, y: [4.2, 15.4], glass: '#12160d', cap: { col: '#17171a', mat: 'satin' }, foil: '#c6c9cd', back: '#26262a', fonts: [],
    draw(c, w, h, L, U) {
      const bg = '#16161a', ag = '#c9ccd0', x = w / 2, arch = (m, r) => P(`M${m} ${h - m}V${r}C${m} ${r * .42} ${w * .24} ${m} ${x} ${m}C${w * .76} ${m} ${w - m} ${r * .42} ${w - m} ${r}V${h - m}Z`);
      /* 拱形的标：四角空出来，看得见瓶子 */
      c.clearRect(0, 0, w, h); c.fillStyle = bg; c.fill(arch(0, 128)); c.save(); c.clip(arch(0, 128)); fs(c, arch(6, 130), 0, 1.7, ag); fs(c, arch(9.8, 131.5), 0, .6, ag);
      c.save(); c.clip(arch(11.2, 132)); const gy = 236;
      /* 天：细横线，越往上越淡 */
      engr(c, [8, 20, w - 8, gy], 3.4, 0, (X, Y) => .06 + .17 * S(40, 200, Y) * (.6 + .4 * sin(X * .021 + Y * .09)), ag, 4, .35);
      { const r1 = [[6, gy - 30], [46, gy - 46], [92, gy - 38], [140, gy - 54], [190, gy - 40], [246, gy - 58], [300, gy - 40], [336, gy - 44]], a = P(cr(r1) + `V${gy + 4}H6Z`); fs(c, a, bg); clip(c, a, () => engr(c, [6, gy - 60, 336, gy + 4], 2.5, -.5, (X, Y) => .12 + .22 * (.5 + .5 * sin(X * .06 + Y * .07)), ag, 3, .3)); brush(c, crp(r1, 8), () => .5, ag); }
      /* 地：葡萄行往近处散开 */
      c.fillStyle = bg; c.fillRect(0, gy, w, 60); engr(c, [8, gy, w - 8, gy + 34], 2.6, 0, (X, Y) => .1 + .1 * sin(X * .1 + Y), ag, 3, .5); for (let i = -8; i <= 8; i++) for (let k = 0; k < 13; k++) { const t = pow(k / 12, 1.4), X = x + Q(i * 17, i * 38, t), Y = Q(gy + 3, gy + 31, t), s = Q(1.6, 5, t); if (X < 10 || X > w - 10) continue; leafy(c, [[X, Y - s * .6, s * 1.1, s * .85]], 700 + i * 30 + k, { ink: ag, bg, n: 13 + t * 14, r: Q(.8, 1.5, t), lx: .6, ly: .8, lw: Q(.42, .7, t), deep: 0 }); }
      c.save(); c.translate(226, gy + 4); c.scale(1.02, 1.02); daoak(c, ag, bg); c.restore();
      c.save(); c.translate(104, gy + 8); c.scale(.98, .98); shuita(c, ag, bg); c.restore();
      c.fillStyle = bg; c.fillRect(0, gy + 33, w, h); c.restore(); U.rule(c, 10, w - 10, gy + 33, 1, ag);
      U.t(c, 'SILVER OAK', x, gy + 82, 'cin', 43, { w: 600, tr: .045, col: ag, fit: w - 52 });
      U.t(c, 'NAPA VALLEY', x, gy + 107, 'cin', 15.4, { w: 600, tr: .24, col: ag }); U.t(c, 'CABERNET SAUVIGNON', x, gy + 125, 'cin', 12.6, { w: 500, tr: .19, col: ag }); U.t(c, L.vin, x, gy + 154, 'cin', 25, { w: 500, tr: .14, col: ag });
      U.rule(c, x - 104, x - 48, gy + 146, .7, ag); U.rule(c, x + 48, x + 104, gy + 146, .7, ag); if (!L.vin) U.rule(c, x - 48, x + 48, gy + 146, .7, ag);
      U.t(c, 'PRODUCED AND BOTTLED BY SILVER OAK CELLARS, OAKVILLE, CALIFORNIA', x, h - 32, 'gar', 7.4, { w: 600, tr: .07, col: ag, fit: w - 44 }); U.t(c, '750 ML', 24, h - 19, 'gar', 7.6, { w: 600, tr: .06, a: 'l', col: ag }); U.t(c, 'ALC. 14.5% BY VOL.', w - 24, h - 19, 'gar', 7.6, { w: 600, tr: .06, a: 'r', col: ag }); c.restore();
    },
    bawo: 5,
    shuo: '纳帕这款黑底黑帽、标顶拱起来、木头水塔加大橡树、银色的线和字，有文字描述可依。水塔和树怎么画、字怎么排、双线框，是自己定的。这种纸标是 2018 年份才换的，再早的图案直接刻在玻璃上，没有另画。',
    src: [['Napa Wine Project：银色橡树', 'https://www.napawineproject.com/silver-oak-cellars/'], ['银色橡树官网：那座水塔', 'https://silveroak.com/blogs/the-oak-journal/the-silver-oak-water-tower'], ['VinePair：银色橡树', 'https://vinepair.com/articles/ntk-silver-oak/'], ['Wine Spectator：银色橡树', 'https://www.winespectator.com/articles/silver-oaks-golden-rules-46132']],
  });

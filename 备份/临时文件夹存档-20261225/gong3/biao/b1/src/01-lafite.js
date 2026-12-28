
  /* 小人：长裙的太太、扛锄头的伙计。脚底在 (x,y)，s 一倍约 30 高，d 朝哪边 */
  function lady(c, x, y, s, d, o, par) {
    c.save(); c.translate(x, y); c.scale(s * d, s); const { ink, bg } = o, W = .42 / s, sk = new Path2D('M-1.7-17.8Q-7.4-14-10.4-1Q-5 1.5 0 .9Q5 1.4 8.4-.5Q5.4-12 1.7-17.8Z'), ov = new Path2D('M-2-17.8Q-9-13.6-9.2-7.2Q-5.6-4.4-2.4-7.2Q2-3.8 6.2-7.8Q4.6-13.4 1.8-17.8Z'), bo = new Path2D('M-2.6-24.6Q0-25.8 2.8-24.4L1.7-17.7L-1.7-17.7Z');
    fs(c, sk, bg, W, ink); const q = pen(c, ink); for (let i = 0; i <= 15; i++) { const t = i / 15; q.q((.16 + .42 * abs(t - .42)) / s, mix(-1.6, 1.6, t), -17, mix(-7.6, 5, t), -10, mix(-10, 8, t), .2); } for (let i = 0; i < 26; i++) q.l(.2 / s, 1 + i * .28, -3.4 + i * .1, 2 + i * .28, .4); q.done(); fs(c, ov, bg, W, ink); for (let i = 0; i <= 9; i++) { const t = i / 9; q.q((.2 + .3 * t) / s, mix(-1.8, 1.7, t), -17.2, mix(-7.4, 4.6, t), -13, mix(-8.6, 5.6, t), -6.6 - 1.2 * sin(t * 9)); } q.done();
    fs(c, bo, bg, W, ink); q.l(.3 / s, 0, -24.4, .2, -18).l(.3 / s, 1.2, -24, .9, -18).l(.3 / s, 2, -23.8, 1.3, -18).done(); c.lineWidth = 1.5; c.strokeStyle = ink; c.lineCap = 'round'; c.beginPath(); c.moveTo(2, -23.8); c.quadraticCurveTo(4.4, -21, par ? 6 : 3.2, par ? -21.5 : -17.4); c.stroke(); c.lineWidth = .7; c.strokeStyle = bg; c.stroke(); c.fillStyle = bg; c.strokeStyle = ink; c.lineWidth = W; c.beginPath(); c.arc(.6, -27.4, 1.7, 0, TAU); c.fill(); c.stroke(); c.fillStyle = ink; c.beginPath(); c.ellipse(-1, -27.6, 1.5, 1.7, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(.6, -29, 3, .75, -.12, 0, TAU); c.fill(); c.beginPath(); c.ellipse(.2, -29.9, 1.5, 1.1, 0, 0, TAU); c.fill();
    if (par) { c.lineWidth = .5; c.beginPath(); c.moveTo(6.2, -20.6); c.lineTo(3.6, -36); c.stroke(); const pa = new Path2D('M-4.6-32.6Q-2.6-38.6 3.2-38.8Q9.6-38.6 11.4-34.6Q9-35.4 7-34Q4.6-34.8 2.4-33.4Q-.4-34-4.6-32.6Z'); fs(c, pa, bg, W, ink); for (let i = 1; i < 9; i++) { const t = i / 9; q.q((.2 + .4 * t) / s, 3.2, -38.6, mix(-2.4, 8.8, t), -37, mix(-4.2, 11, t), mix(-32.9, -34.8, t)); } q.done(); } c.restore();
  }
  function chap(c, x, y, s, d, o, tool = 1) {
    c.save(); c.translate(x, y); c.scale(s * d, s); const { ink, bg } = o, W = .42 / s, q = pen(c, ink); c.lineCap = 'round'; if (tool) { c.strokeStyle = ink; c.lineWidth = .75; c.beginPath(); c.moveTo(6.6, -16.4); c.lineTo(-9.6, -29); c.stroke(); c.fillStyle = ink; c.beginPath(); c.moveTo(-9.2, -29.4); c.lineTo(-13.4, -25.4); c.lineTo(-11.6, -24.2); c.lineTo(-8.6, -28); c.closePath(); c.fill(); }
    fs(c, new Path2D('M-2.8-14L-3.6-.2L-.9-.2L.2-9.6L1.8-.2L4.6-.2L3-14Z'), ink, W, ink); c.fillRect(-4, -.9, 3.6, 1.3); c.fillRect(1.6, -.9, 3.8, 1.3); fs(c, new Path2D('M-3.4-24Q0-25.6 3.4-24L3.9-12.4Q0-11.2-3.9-12.4Z'), bg, W, ink); for (let i = 0; i < 9; i++) q.l((.2 + .04 * i) / s, -2.8 + i * .75, -24, -3 + i * .8, -12.6); q.done(); c.strokeStyle = ink; c.lineWidth = 2; c.beginPath(); c.moveTo(2.6, -22.8); c.quadraticCurveTo(6.4, -20.6, 4.6, -18); c.stroke(); c.strokeStyle = bg; c.lineWidth = 1.1; c.stroke(); fs(c, (() => { const p = new Path2D(); p.arc(-.4, -27, 1.8, 0, TAU); return p; })(), bg, W, ink); c.fillStyle = ink; c.beginPath(); c.ellipse(-.4, -28.4, 3.6, .7, 0, 0, TAU); c.fill(); c.fillRect(-2, -30.6, 3.2, 2.2); c.restore();
  }
  /* 垂柳：几把“伞”前后叠着，枝条从伞尖撒开再垂下来，枝上挂小叶 */
  function willow(c, x, y0, y1, w, o) {
    const { ink, bg, rnd: r } = o, H = y1 - y0, q = pen(c, ink), far = soft(ink, bg, .28), f = pen(c, far); trunk(c, x - 1, y0 + H * .3, o.foot || y1 + 8, w * .11, ink, bg); q.q(1.1, x - 1, y0 + H * .52, x - w * .1, y0 + H * .34, x - w * .24, y0 + H * .24).q(1, x, y0 + H * .46, x + w * .1, y0 + H * .3, x + w * .22, y0 + H * .22).done();
    const tf = [[-.30, .12, .44, .86], [.30, .14, .44, .84], [0, 0, .62, .72], [-.40, .30, .26, .97], [.41, .32, .24, .95], [-.17, .17, .42, .82], [.18, .20, .40, .86], [.01, .34, .30, .74]]; tf.forEach(([dx, t, W_, b], k) => { const X = x + dx * w, T0 = y0 + t * H, hw = W_ * w / 2, B = y0 + b * H, g = new Path2D(), sh = H * .17, pn = k < 3 ? f : q; g.moveTo(X - hw, B - H * .12); g.bezierCurveTo(X - hw * 1.08, T0 + sh, X - hw * .62, T0, X, T0 - 1); g.bezierCurveTo(X + hw * .62, T0, X + hw * 1.08, T0 + sh, X + hw, B - H * .12); for (let i = 8; i >= 0; i--) g.lineTo(X + hw * (i / 4 - 1), B - H * (.04 + .1 * abs(i / 4 - 1)) * (i % 2 ? 1 : 1.7)); g.closePath(); c.fillStyle = bg; c.fill(g);
      const n = round(hw * 1.5); for (let i = 0; i <= n; i++) { const s = cl(i / n * 2 - 1 + (r() - .5) * .08, -1, 1), sx = X + s * hw, sy = T0 + sh * (.25 + .75 * abs(s)), ey = B - H * (.02 + .16 * r() + .06 * abs(s)), dk = .16 + .2 * cl(.5 + s * .5 + dx) + .12 * r(); pn.q(dk, X + s * hw * .16, T0 + abs(s) * 1.6, X + s * hw * .82, T0 + sh * .1, sx, sy).q(dk, sx, sy, sx + s * 1.4, mix(sy, ey, .5), sx + (r() - .5) * 2, ey); let y = sy + r() * 3, d = i % 2 ? 1 : -1; while (y < ey - 1) { const xx = sx + s * 1.4 * sin((y - sy) / (ey - sy) * PI) * .5; pn.q(dk + .1, xx, y, xx + d * 1.1, y + .7, xx + d * 1.2, y + 2.4); d = -d; y += 2.1 + r() * 1.9; } } pn.done(); });
  }

  /* ================= 拉菲 ================= */
  TAG.zhen('w-lafite', {
    w: 9.2, y: [4.4, 13.8], glass: '#1d2a14', cap: { col: '#6d1019', mat: 'satin' }, fonts: ['Old Standard TT:wght@400;700'],
    draw(c, w, h, L, U) {
      const bg = '#f4ecd8', ink = '#3a2f28', tx = '#2a211b', o = { ink, bg, rnd: U.rnd(11) }, r = U.rnd(29), pf = (...a) => puff(r, ...a); U.paper(c, w, h, bg);
      /* 天：淡淡几道 */
      sky(c, 40, 22, w - 40, 112, { s: 3, cut: .46, k: .3, col: soft(ink, bg, .25) });
      /* 远处的树 */
      for (const [x, y, W, H, n] of [[120, 128, 22, 22, 22], [146, 116, 12, 24, 16], [264, 112, 16, 28, 20], [290, 122, 24, 24, 28], [310, 128, 14, 18, 14]]) tree(c, pf(x, y, W, H, n, 5, 9), { ...o, fade: .38, d: .9 });
      /* 城堡，按 .86 缩一点，叫树围住 */
      c.save(); c.translate(202, 152); c.scale(.88, .88); c.translate(-202, -149); const b = { ...o, k: .06 };
      wall(c, 252, 118, 40, 31, { ...b, k: X => .1 + .25 * ss(270, 292, X) }); roof(c, 249, 295, 118, 256, 288, 104, { ...b, k: .6 }); for (let i = 0; i < 4; i++) { win(c, 257 + i * 8.6, 123, 3.4, 7.4, b); win(c, 257 + i * 8.6, 137, 3.4, 8, b); } chim(c, 279, 96, 4.4, 11, b);
      wall(c, 150, 104, 84, 45, { ...b, k: (X, Y) => .05 + .2 * ss(112, 104, Y) }); chim(c, 166, 63, 5.4, 18, b); chim(c, 212, 63, 5.4, 18, b); roof(c, 146, 238, 104, 160, 224, 73, { ...b, k: .62 }); for (const x of [163, 187, 211]) dormer(c, x, 86, 10, 14, { ...b, round: x === 187 }); cornice(c, 149, 235, 106, b, 2.6);
      for (let i = 0; i < 7; i++) { const x = 156.5 + i * 11.2; win(c, x, 111, 4.6, 11.5, { ...b, m: 4 }); if (i !== 3) win(c, x, 129, 4.6, 13, { ...b, m: 4 }); } win(c, 188.8, 128, 7, 20, { ...b, arch: 1, m: 5 }); pen(c, ink).l(.4, 150, 126, 234, 126).l(.3, 150, 127.2, 234, 127.2).done();
      drum(c, 139, 92, 149, 11.5, b); cornice(c, 128, 150, 92, b, 3); win(c, 135.6, 99, 3.6, 8.6, b); win(c, 135.6, 115, 3.6, 9, b); win(c, 135.6, 132, 3.6, 9, b); cone(c, 139, 89, 14, 41, { ...b, k: .75, tip: 9, flag: 1 });
      wall(c, 230, 84, 25, 65, { ...b, k: X => .08 + .4 * ss(236, 255, X) }); cornice(c, 229, 256, 85, b, 3); for (const y of [92, 109, 128]) { win(c, 235, y, 4.4, 10.5, b); win(c, 245.4, y, 4.4, 10.5, b); } roof(c, 226.5, 258.5, 82, 240, 245, 44, { ...b, k: .7, n: 25 }); c.fillStyle = ink; c.fillRect(242.1, 32, .8, 12); c.beginPath(); c.moveTo(242.5, 33); c.lineTo(249, 34.4); c.lineTo(242.5, 35.8); c.fill(); c.restore();
      /* 台地：栏杆、挡土墙、台阶 */
      c.fillStyle = bg; c.fillRect(104, 152, 198, 20); balus(c, 104, 302, 152, 6, { ...o, post: 8, gap: 2.2 }); stones(c, 104, 159, 302, 172, 3, { ...o, rnd: U.rnd(4) }); tone(c, null, [104, 159, 302, 172], (x, y) => .1 + .34 * ss(158, 173, y) * ns(x * .1, y * .3) + .25 * ss(250, 302, x), { st: 1.5, ds: 3, col: ink }); c.strokeStyle = ink; c.lineWidth = .45; c.strokeRect(104, 159, 198, 13);
      fs(c, P([180, 152], [200, 152], [208, 174], [172, 174]), bg, .45, ink); const st = pen(c, ink); for (let i = 1; i < 9; i++) { const t = i / 9, y = mix(152, 174, t); st.l(.25 + .25 * t, mix(180, 172, t), y, mix(200, 208, t), y); } st.done();
      /* 右边大树、垂柳，左边的雪松 */
      tree(c, pf(306, 146, 14, 14, 18, 5, 9), { ...o, fade: .2 }); willow(c, 318, 46, 184, 74, { ...o, foot: 186, rnd: U.rnd(77) });
      big(c, 62, 24, 150, 104, { ...o, rnd: U.rnd(8), foot: 186, flat: .42, cone: .75, cl: 19, m: 10, tw: 10 });
      tree(c, pf(104, 170, 14, 7, 14, 4, 7), o); tree(c, pf(292, 172, 16, 7, 16, 4, 7), o);
      /* 草坪、路 */
      const g = [18, 174, w - 18, 234]; ground(c, g, .5, { ink, edge: 60, fx: .05, fy: .5, cut: .36, st: 1.7 }); const way = new Path2D('M176 174Q168 188 182 202Q196 214 176 234L222 234Q230 214 210 200Q198 188 204 174Z'); c.fillStyle = bg; c.fill(way); tone(c, way, [160, 174, 236, 234], (x, y) => .3 * cl(ns(x * .09, y * .6) * 1.7 - .55), { st: 1.9, ds: 3, col: ink });
      const gr = pen(c, ink); for (let i = 0; i < 900; i++) { const x = 24 + r() * (w - 48), y = 180 + r() * 50, e = ss(18, 80, x) * ss(w - 18, w - 80, x), k = (y - 176) / 54; if (r() > e * (.3 + .8 * k) || (x > 172 && x < 222 && r() < .94)) continue; for (let j = -1; j < 2; j++) gr.q(.2 + .22 * k, x + j * .6, y, x + j * .8, y - 1.2 - k, x + j * 1.5, y - 1.6 - k * 1.8 - r()); } gr.done();
      tree(c, pf(44, 219, 22, 7, 22, 4, 8), { ...o, d: 1.15 }); tree(c, pf(330, 220, 22, 7, 22, 4, 8), { ...o, d: 1.15 });
      /* 人 */
      const sh = pen(c, ink); for (const [x, y, l] of [[232, 214, 20], [250, 217, 20], [128, 210, 16], [148, 214, 16]]) for (let i = 0; i < 7; i++) sh.l(.42, x - 4 + i, y + i * .7 - 1.4, x + l - i * 2, y + i * .7 - 1.4); sh.done();
      lady(c, 230, 214, 1.05, -1, o, 1); lady(c, 248, 217, 1.05, -1, o); chap(c, 126, 210, 1, 1, o); chap(c, 146, 214, 1, 1, o, 0);
      T(c, 'DÉPOSÉ', 24, 243, OS, 5.6, { a: 'l', tr: .1, col: tx });
      /* 字 */
      T(c, 'MIS EN BOUTEILLE AU CHATEAU', w / 2, 256, OS, 8.8, { tr: .14, col: tx }); T(c, 'CHATEAU LAFITE ROTHSCHILD', w / 2, 286, OS, 24, { just: w - 52, lo: .035, col: tx, st: [.3, tx] }); T(c, L.vin, w / 2, 314, OS, 24, { tr: .08, col: tx }); T(c, 'PAUILLAC', w / 2, 340, OS, 18, { tr: .36, col: tx }); T(c, 'APPELLATION PAUILLAC CONTRÔLÉE', w / 2, 355, OS, 7.6, { tr: .12, col: tx }); T(c, 'PRODUCE OF FRANCE', 24, 366, OS, 5.2, { a: 'l', tr: .08, col: tx }); T(c, '750 ml', w - 24, 366, OS, 5.6, { a: 'r', tr: .04, col: tx });
    },
    bawo: 7, shuo: '有把握：米色底，上半张是线刻的城堡，雪松垂柳围着，前头两位长裙太太、两个扛工具的伙计，左下角 DÉPOSÉ，底下几行字谁先谁后。猜的：字体、字号、留白，瓶帽红得多深；树和人摆在哪儿、城堡的开间是我自己安排的',
    src: [['拉菲官网讲这张标', 'https://lafite.com/?p=135'], ['新浪时尚讲标上几行字的次序', 'http://fashion.sina.com.cn/luxury/taste/wine/2016-06-20/1004/doc-ifxnurxp0031634.shtml'], ['Laguna Cellar 讲 2018 年份的标', 'https://www.lagunacellar.com/blog/post/2018-lafite-rothschilds-150th-vintage']],
  });

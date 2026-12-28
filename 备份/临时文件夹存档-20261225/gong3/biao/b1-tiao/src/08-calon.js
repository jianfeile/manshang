
  /* ================= 凯隆世家 ================= 褐色线刻的庄园，左边一排树，前头葡萄园；一颗大红心压在葡萄园上，酒庄的名字写在心里头 */
  /* 葡萄园：一行行从远处撒开来。vp 收到哪儿，y0 远 y1 近，g0 g1 远处近处的行距，n 两边各几行 */
  function vines(c, vp, y0, y1, g0, g1, n, o) {
    const { ink, bg, rnd: r } = o, a = [], q = pen(c, ink), keep = o.keep || (() => 1), S1 = o.s || 7, sz = u => mix(1.3, S1, u), px = (i, u) => vp + i * mix(g0, g1, u) + (o.sh || 0) * u, py = u => mix(y0, y1, u);
    /* 行和行当中的土：几道顺着走的细线 */
    for (let i = -n; i < n; i++) { const du = min(.05, 13 / hypot((i + .5) * (g1 - g0) + (o.sh || 0), y1 - y0)); for (const e of [.36, .5, .64]) for (let u = .02; u < 1; u += du) { const u1 = u + du * .8, k0 = keep(px(i + e, u), py(u)), k1 = keep(px(i + e, u1), py(u1)); if (r() < min(k0, k1) * .85) q.l(.12 + .3 * u, px(i + e, u), py(u), px(i + e, u1), py(u1)); } } q.done();
    for (let i = -n; i <= n; i++) for (let u = 0; u <= 1;) { a.push([px(i, u), py(u), sz(u)]); u += .86 * sz(u) / hypot(i * (g1 - g0) + (o.sh || 0), y1 - y0); } a.sort((p, s) => p[1] - s[1]);
    for (const [x, y, s] of a) { const k = keep(x, y); if (k <= .02 || (k < 1 && r() > k * 1.3)) continue; const X = x + (r() - .5) * s * .2, w = .13 + s * .05; q.l(w * 1.6, X, y - s * .3, X + (r() - .5) * s * .2, y + s * .3).done(); c.fillStyle = bg; c.beginPath(); c.ellipse(X, y - s * .85, s * .82, s * .86, 0, 0, TAU); c.fill(); const m = s < 2 ? 5 : s < 4 ? 9 : 14; for (let j = 0; j < m; j++) { const t = r() * TAU, d = sqrt(r()), qx = X + cos(t) * s * .8 * d, qy = y - s * .85 + sin(t) * s * .8 * d, dk = cl(.22 + .5 * (qx - X) / s + .6 * (qy - y + s * .85) / s + .15), l = s * (.18 + .16 * r()), e = r() * TAU; q.a(w * (.5 + 1.6 * dk), qx, qy, l, e, e + 2.4 + r()); } q.a(w * 1.1, X, y - s * .85, s * .82, -.5, 1.7).a(w * .7, X, y - s * .85, s * .82, PI * .96, TAU * .94); }
    q.done();
  }
  /* 庄园：两层的长房子，高高的坡顶，两头各一座方楼 */
  function manor(c, x, y, s, o) {
    c.save(); c.translate(x, y); c.scale(s, s); const { ink } = o, q = pen(c, ink), lit = (a, b, k0, k1) => X => k0 + k1 * ss(a, b, X);
    for (const X of [-24, 18]) chim(c, X, -63, 5, 17, o); wall(c, -42, -27, 84, 27, { ...o, k: lit(-10, 42, .05, .12), st: 1.7 }); roof(c, -45, 45, -27, -34, 34, -52, { ...o, k: .66, n: 62 }); cornice(c, -42, 42, -26.6, o, 1.8); for (const X of [-26.5, -5, 16.5]) dormer(c, X, -41, 10, 12, { ...o, round: X === -5 }); for (let i = 0; i < 7; i++) { const X = -37.4 + i * 11.6; win(c, X, -23, 4.6, 8, { ...o, m: 3 }); if (i !== 3) win(c, X, -11, 4.6, 8.6, { ...o, m: 3 }); } win(c, -3.2, -12, 6.4, 12, { ...o, arch: 1, m: 4 }); q.l(.35, -42, -13.4, 42, -13.4).done();
    for (const d of [-1, 1]) { const X = d * 52; wall(c, X - 11, -38, 22, 38, { ...o, k: lit(X - 4, X + 11, .05 + (d > 0 ? .08 : 0), .3), st: 1.6 }); roof(c, X - 13.4, X + 13.4, -38, X - 1.6, X + 1.6, -68, { ...o, k: .72, n: 20 }); cornice(c, X - 11, X + 11, -37.6, o, 2); q.l(.7, X, -68, X, -76).a(.8, X, -70, .7, 0, TAU); for (const Y of [-32, -20, -8.6]) { win(c, X - 7, Y, 4.4, 8, { ...o, m: 3 }); win(c, X + 2.6, Y, 4.4, 8, { ...o, m: 3 }); } q.l(.35, X - 11, -22.4, X + 11, -22.4).l(.35, X - 11, -11, X + 11, -11).done(); }
    c.restore();
  }
  TAG.zhen('w-calon-segur', {
    w: 9.2, y: [4.2, 14.2], glass: '#1d2a14', cap: { col: '#7a1524', mat: 'satin' }, fonts: ['Old Standard TT:wght@400;700', 'Libre Caslon Display'],
    draw(c, w, h, L, U) {
      const bg = '#fbf6ea', ink = '#2a201c', red = '#a81a2b', br = '#5a4030', m = w / 2, o = { ink: br, bg, rnd: U.rnd(58) }, r = U.rnd(71), pf = (...a) => puff(r, ...a); U.paper(c, w, h, bg, .8);
      /* 天、远树、庄园 */
      sky(c, 30, 12, w - 26, 90, { s: 9, cut: .4, k: .42, col: soft(br, bg, .3) }); for (const [x, y, W, H, n] of [[168, 80, 16, 14, 16], [310, 76, 18, 18, 20], [332, 82, 14, 14, 14], [190, 84, 10, 9, 9]]) tree(c, pf(x, y, W, H, n, 4, 7), { ...o, fade: .34 }); manor(c, 246, 95, .98, { ...o, k: .06 });
      for (const [x, W] of [[178, 10], [314, 11], [216, 6], [274, 6]]) tree(c, pf(x, 93, W, 4, 10, 2.6, 4.4), o);
      /* 葡萄园：左右两边和底下渐渐淡掉 */
      vines(c, 200, 106, 228, 5.6, 31, 32, { ...o, s: 7, sh: -16, keep: (x, y) => ss(12, 34, x) * ss(w - 12, w - 34, x) * ss(226, 176, y + 9 * sin(x * .06) + .16 * abs(x - m)) });
      /* 园子的石墙 */
      c.fillStyle = bg; c.fillRect(120, 97, 230, 7.6); stones(c, 122, 97.6, 350, 104.4, 2.3, { ...o, rnd: U.rnd(5) }); pen(c, br).l(.7, 120, 97.4, 350, 97.4).l(.5, 120, 104.6, 350, 104.6).done();
      /* 左边一排树，越远越小 */
      const row = [[148, 102, 7, 27], [131, 104, 9, 34], [111, 107, 11.4, 43], [86, 111, 14.4, 54], [54, 117, 18.4, 70]]; for (const [x, y, W, H] of row) { trunk(c, x, y - H * .5, y, W * .26, br, bg); tree(c, pf(x, y - H * .62, W * .72, H * .36, 20, W * .3, W * .5), { ...o, d: 1.05 }); const g = pen(c, br); for (let i = 0; i < 9; i++) g.l(.5, x + i * W * .08, y - .4 + i * .35, x + W * (1.5 + .5 * sin(i * 2)), y + .2 + i * .4); g.done(); }
      /* 心：宽宽的，弯得缓。外圈一笔有粗有细，里头再衬一道细线，两道当中靠右下刻几根短线 */
      const k = .83, dy = 105, H = (a, dx = 0) => { const f = (d, [x, y]) => `${m + (d * x + dx) * k} ${dy + y * k}`, hf = d => d > 0 ? `C${f(1, a[1])} ${f(1, a[2])} ${f(1, a[3])}C${f(1, a[4])} ${f(1, a[5])} ${f(1, a[6])}C${f(1, a[7])} ${f(1, a[8])} ${f(1, a[9])}` : `C${f(-1, a[8])} ${f(-1, a[7])} ${f(-1, a[6])}C${f(-1, a[5])} ${f(-1, a[4])} ${f(-1, a[3])}C${f(-1, a[2])} ${f(-1, a[1])} ${f(-1, a[0])}`; return new Path2D(`M${f(1, a[0])}${hf(1)}${hf(-1)}Z`); };
      const o1 = H([[0, 72], [18, 44], [54, 29], [90, 30], [134, 32], [158, 66], [154, 106], [147, 164], [74, 212], [0, 268]]), i1 = H([[0, 85], [18, 57], [52, 41], [88, 41.6], [125, 43], [146, 73], [142.6, 107], [136, 158], [69, 202], [0, 253]], -1.4), i2 = H([[0, 93], [18, 64], [51, 47.4], [87, 48], [120, 49.4], [139.6, 76], [136.2, 107], [130, 154], [66, 195.6], [0, 244]], -1), ring = new Path2D(); c.save(); c.lineWidth = 6; c.strokeStyle = bg; c.stroke(o1); c.restore(); c.fillStyle = bg; c.fill(o1); ring.addPath(o1); ring.addPath(i1); c.fillStyle = red; c.fill(ring, 'evenodd'); c.lineWidth = .9; c.strokeStyle = red; c.stroke(i2);
      const gap = new Path2D(); gap.addPath(i1); gap.addPath(i2); c.save(); c.clip(gap, 'evenodd'); tone(c, null, [m - 140, 110, m + 140, 330], (x, y) => .5 * ss(-.1, .75, (x - m) / 124 * .8 + (y - 216) / 104 * .5), { st: 1.9, ds: 1.6, a: -.78, col: red }); c.restore();
      T(c, 'CHÂTEAU', m, 198, CS, 15, { tr: .34, col: ink }); T(c, 'CALON-SÉGUR', m, 230, CS, 40, { fit: 180, tr: .005, col: ink, st: [.8, ink] }); T(c, 'SAINT-ESTÈPHE', m, 247, OS, 10.6, { tr: .22, col: ink }); if (L.vin) T(c, L.vin, m, 276, CS, 25, { tr: .08, col: red, st: [.4, red] }); else { c.fillStyle = red; c.fill(new Path2D(`M${m} 275C${m - 11} 266 ${m - 8} 257 ${m} 263C${m + 8} 257 ${m + 11} 266 ${m} 275Z`)); }
      T(c, 'GRAND CRU CLASSÉ EN 1855', m, 347, CS, 15, { tr: .17, col: ink }); T(c, 'APPELLATION SAINT-ESTÈPHE CONTRÔLÉE', m, 361, OS, 7.6, { tr: .13, col: ink }); T(c, 'MIS EN BOUTEILLE AU CHÂTEAU', m, 373, OS, 7.6, { tr: .15, col: ink }); T(c, 'PRODUCT OF FRANCE', 20, 387, OS, 5.2, { a: 'l', tr: .06, col: ink }); T(c, '750 ml', w - 20, 387, OS, 5.6, { a: 'r', col: ink });
    },
    bawo: 6, shuo: '有把握：一颗宽宽的、弯得缓的大心在正中，酒庄的名字写在心里；心后头是庄园、树、葡萄园的线刻画，左边一排树，心压在葡萄园上（酒庄 2023 年去美国登记的图是这么写的）。心是红的有一处文字提到。猜的：画是褐色的（照他家副牌的说明推的）、庄园的样子、心里几行字怎么排、年份在哪儿、瓶帽',
    src: [['美国商标局：庄园、葡萄园和大心那幅图', 'https://tsdr.uspto.gov/statusview/sn79376440'], ['美国商标局：副牌的标，黑心、褐色庄园', 'https://tsdr.uspto.gov/statusview/sn98956235'], ['凯隆世家官网讲这颗心', 'https://calon-segur.fr/?p=640'], ['Firstleaf 说心是红的', 'https://www.firstleaf.com/a/wine-directory/wineries-and-brands/chateau-calon-segur']],
  });


  /* ---------- 啸鹰：瓶子当中小小一张米色标，方框里一只张着嘴翱翔的鹰，底下一垄垄葡萄 ---------- */
  function eagle(c, ink, bg, halo) {
    /* 一根羽毛：a 朝哪儿，L 多长，W 多宽，d 有多黑，b 尖往哪边弯。halo 那一遍只留一圈白边，把鹰跟天空的排线隔开 */
    const quill = (x, y, a, L, W, d, b = 0) => { c.save(); c.translate(x, y); c.rotate(a); const p = P(`M-1 ${-W * .2}C${L * .22} ${-W * .62} ${L * .78} ${-W * .6 + b * .6} ${L} ${b}C${L * .88} ${W * .56 + b * .8} ${L * .28} ${W * .56} -1 ${W * .22}Z`); if (halo) { c.lineWidth = 3; c.strokeStyle = bg; c.stroke(p); c.restore(); return; } fs(c, p, bg); clip(c, p, () => { const n = max(6, round(L / 1.8)); for (const m of [-1, 1]) for (let i = 1; i < n; i++) { const t = i / n, X = t * L, Y = b * t * t, k = K((m > 0 ? .48 : .24) * d + d * .66 * S(.3, 1, t)); c.beginPath(); c.moveTo(X, Y); c.quadraticCurveTo(X + W * .24, Y + m * W * .3, X + W * .62, Y + m * W * .62); c.lineWidth = .3 + L / n * .92 * k; c.strokeStyle = ink; c.stroke(); } }); fs(c, p, 0, .55, ink); brush(c, bz([0, 0], [L * .3, 0], [L * .7, b * .5], [L * .97, b], 8), t => .62 - .42 * t, ink); c.restore(); };
    const wing = (arm, rows) => { const at = t => { const u = K(t) * (arm.length - 1), i = min(arm.length - 2, floor(u)), f = u - i; return [Q(arm[i][0], arm[i + 1][0], f), Q(arm[i][1], arm[i + 1][1], f)]; }; for (const { n, a, L, W, d, t0 = 0, t1 = 1, b } of rows) for (let j = 0; j < n; j++) { const u = j / (n - 1), q = at(Q(t0, t1, u)); quill(q[0], q[1], a(u), L(u), W(u), d, b ? b(u) : 0); } };
    c.lineJoin = 'round';
    /* 尾巴张成一把扇子，浅色 */
    for (const i of [0, 8, 1, 7, 2, 6, 3, 5, 4]) { const a = (i - 4) * .152; quill(a * 7, 24, PI / 2 - a, 45 - abs(a) * 8, 9.6, .2, -a * 4); }
    /* 两只翅膀平平张开，翅尖的长羽一根根分开、往上翘 */
    const side = (arm, m) => { const A = q => m > 0 ? q : PI - q; wing(arm, [
      { n: 13, t0: .03, t1: .6, a: t => A(Q(1.5, 1.04, t)), L: t => Q(31, 40, S(0, 1, t)), W: () => 9.6, d: .8, b: () => m * 2 },
      { n: 9, t0: .6, t1: 1, a: t => A(Q(1, -.56, t)), L: t => Q(42, 49, sin(t * PI * .8)) - t * 6, W: t => Q(9, 6.6, t), d: 1, b: t => -m * Q(-1, 6, t) },
      { n: 15, t0: .03, t1: .97, a: t => A(Q(1.46, .2, pow(t, 1.5))), L: t => Q(18, 24, sin(t * 2.5)), W: () => 8, d: .64, b: () => m * 1.2 },
      { n: 19, t0: .02, t1: .98, a: t => A(Q(1.42, .16, pow(t, 1.5))), L: () => 12, W: () => 6.2, d: .48, b: () => m * .7 },
      { n: 25, t0: 0, t1: 1, a: t => A(Q(1.4, .1, pow(t, 1.5))), L: () => 6.4, W: () => 4.8, d: .32 },
    ]); if (halo) { line(c, arm, 7.4, bg); return; } brush(c, arm, t => 2.3 - 1.1 * t, bg); line(c, arm.map((q, i) => [q[0], q[1] - 2.2 + i / arm.length * .9]), .85, ink); for (let i = 1; i < 34; i++) { const q = arm[floor(i / 34 * (arm.length - 1))]; line(c, [[q[0], q[1] - 1.7], [q[0] + m * 1.5, q[1] + .8]], .42, ink); } };
    side(crp([[6, -8], [24, -21], [44, -30], [64, -32], [84, -27]], 8), 1); side(crp([[-8, -8], [-26, -20], [-46, -28], [-66, -29], [-86, -23]], 8), -1);
    /* 收着的两只爪子 */
    const bd = P('M-12 -16C-17 -6 -16 10 -10 23C-6 32 6 32 10 23C16 10 17 -6 12 -16C6 -24 -6 -24 -12 -16Z'), hd = [-4, -25];
    const nk = P('M-9.4 -5.6C-7.6 -9.6 -2.4 -12.2 3 -11.6C9.6 -10.8 13.6 -6 15.2 1C16.6 7.6 17.2 13 18.4 20C15.4 17.2 13.4 18.8 12.6 23.4C10.6 18.6 7.8 19 6.8 25C4.6 19.6 1.6 19.6 .2 25.4C-1.6 19.8 -4.2 19 -6.2 23.6C-7 18.8 -8.8 17.4 -11.4 19.8C-9.2 14.6 -7.6 10 -7.8 5.4Z');
    if (halo) { c.lineWidth = 3; c.strokeStyle = bg; c.stroke(bd); c.save(); c.translate(...hd); c.scale(1.12, 1.12); c.stroke(nk); line(c, [[-8, -2], [-20, 1]], 13, bg); c.restore(); return; }
    for (const m of [-1, 1]) { c.save(); c.translate(m * 7.6, 19); c.rotate(m * -.16); c.scale(m, 1); const p = P('M-5.4 -6C-7 4 -4.4 13 -1.4 17.4L3 17C6.8 11 7.6 2 5 -7Z'); fs(c, p, bg, .7, ink); clip(c, p, () => { const q = RD(9 + m); for (let i = 0; i < 80; i++) { const X = -6 + q() * 13, Y = -7 + q() * 23, l = 3 + q() * 3; brush(c, [[X, Y], [X * .97, Y + l * .5], [X * .88, Y + l]], t => (.34 + .7 * K((X + 6) / 13)) * sin(PI * (.1 + t * .8)), ink); } });
      for (const [a, l] of [[-.62, 8.4], [-.06, 9.4], [.5, 8.4]]) { c.save(); c.translate(.8 + a * 2.2, 16.6); c.rotate(-a * .8); const t = bz([0, 0], [.6, l * .3], [.4, l * .62], [-.6, l * .8], 8); brush(c, t, z => 2 - .5 * z, ink); brush(c, t, z => max(0, 1.4 - .5 * z), bg); brush(c, bz([-.5, l * .76], [-1.2, l + .8], [-3, l + 1.8], [-5, l + .6], 8), z => 1.4 * pow(1 - z, .7) + .1, ink); c.restore(); } c.restore(); }
    /* 身子：一片片叠着的胸羽 */
    fs(c, bd, bg, .8, ink); clip(c, bd, () => { const q = RD(4); for (let r = 0; r < 16; r++) for (let i = -7; i <= 7; i++) { const X = i * 2.6 + (r % 2 ? 1.3 : 0) + (q() - .5) * 1.2, Y = -22 + r * 3.4 + (q() - .5) * 1.4, k = K(.44 + X / 32 + (q() - .5) * .3), l = 5 + q() * 2, dx = -X * .1; brush(c, bz([X - 1.1, Y], [X - 1.3, Y + l * .4], [X - .8 + dx * .6, Y + l * .8], [X + dx, Y + l], 6), t => (.16 + .6 * k) * sin(PI * (.1 + t * .82)), ink); brush(c, bz([X + 1.2, Y], [X + 1.4, Y + l * .4], [X + .9 + dx * .6, Y + l * .8], [X + dx, Y + l], 6), t => (.22 + 1.05 * k) * sin(PI * (.1 + t * .82)), ink); if (k > .5) brush(c, [[X, Y + 1], [X + dx * .5, Y + l * .5], [X + dx, Y + l * .9]], t => .7 * k * sin(PI * (.1 + t * .8)), ink); } }); fs(c, bd, 0, .7, ink);
    /* 头朝左，嘴张开在叫；白脖子上一缕缕竖起来的毛 */
    c.save(); c.translate(...hd); c.scale(1.12, 1.12); fs(c, nk, bg, .8, ink); clip(c, nk, () => { const q = RD(3); for (let i = 0; i < 150; i++) { const t = q(), s = q(), X = Q(-9, 15, s) * Q(.75, 1.1, t), Y = Q(-11, 20, t); if (hypot(X + 4, Y + 4) < 5.6) continue; const k = K(.12 + .75 * S(.5, 1, s) + .3 * S(.55, 1, t)), l = 3.4 + 3 * t; brush(c, bz([X, Y], [X + 1.8, Y + l * .3], [X + 1.7, Y + l * .7], [X + .9 - s, Y + l], 5), z => (.1 + .56 * k) * sin(PI * (.1 + z * .8)), ink); } });
    fs(c, P('M-6 .6L-18.6 1.8L-16.6 6.4L-7.6 5.4Z'), ink); fs(c, P('M-6.6 2.6C-9.8 5.2 -13.4 7.8 -18.4 9C-14.8 10.6 -10.2 9.6 -6.8 6.6Z'), bg, .7, ink); brush(c, bz([-7.4, 4], [-10.4, 3.4], [-13.4, 4.2], [-15.8, 5.8], 8), t => 1 * sin(PI * (.2 + t * .7)), bg);
    fs(c, P('M-9 -6.2C-13.4 -7.6 -18.6 -6 -21.6 -2.4C-23.6 .2 -23.8 3.6 -22.4 6.4C-21.6 3.8 -20 2.2 -17.4 1.6C-13.6 .8 -9.6 1.2 -5.2 1.4L-6.4 -2.6Z'), bg, .8, ink); for (let i = 0; i < 6; i++) line(c, bz([-12.6 - i * 1.5, 1.2 + i * .16], [-13.2 - i * 1.5, .1 + i * .2], [-13.6 - i * 1.5, -.9 + i * .3], [-13.6 - i * 1.45, -2.2 + i * .5], 6), .38, ink); line(c, bz([-10.6, -6.6], [-15, -6.4], [-19, -4.6], [-21.4, -.6]), .35, ink); brush(c, bz([-13.4, -3.6], [-12.4, -4.2], [-11.4, -4], [-10.8, -3.2], 6), t => .7 * sin(PI * t) + .1, ink); line(c, bz([-9.4, -6], [-10.6, -4], [-10.4, -1.4], [-8.8, 1]), .5, ink);
    c.beginPath(); c.ellipse(-4.4, -3.6, 2.3, 1.9, -.1, 0, T2); c.fillStyle = bg; c.fill(); c.lineWidth = .55; c.strokeStyle = ink; c.stroke(); c.beginPath(); c.arc(-4.8, -3.6, 1.25, 0, T2); c.fillStyle = ink; c.fill(); brush(c, bz([-9.6, -5], [-6.4, -6.8], [-2.6, -6.6], [1.8, -4]), t => 1.15 * sin(PI * (.2 + t * .7)), ink); c.restore();
  }
  TAG.zhen('w-screaming-eagle', {
    w: 7, y: [6, 13.8], glass: '#161c10', cap: { col: '#5b1417', mat: 'satin' }, back: '#e2d8bf', fonts: [],
    draw(c, w, h, L, U) {
      const ink = '#2a1d15', bg = '#f3ead3', x = w / 2; U.paper(c, w, h, bg, .8); U.frame(c, 6, 6, w - 12, h - 12, .9, ink);
      U.t(c, 'SCREAMING', x, 36, 'cin', 23, { w: 600, tr: .22, col: ink, fit: w - 40 });
      /* 方框里的画：排线的天，远山，一垄垄葡萄，鹰 */
      const X0 = 17, Y0 = 46, W = w - 34, H = 170, y0 = Y0 + 128, y1 = Y0 + H; c.save(); c.beginPath(); c.rect(X0, Y0, W, H); c.clip();
      const yun = [[62, 74, 44, 8], [226, 142, 40, 7], [40, 150, 34, 6], [205, 66, 36, 6]];
      engr(c, [X0, Y0, X0 + W, y0], 2.6, 0, (a, b) => { let k = Q(.52, .15, S(Y0, y0 - 8, b)) + .05 * sin(a * .11 + b); for (const q of yun) k -= .9 * S(1.15, .5, hypot((a - q[0]) / q[2], (b - q[1]) / q[3])); return k; }, ink, 4, .25);
      { const r = [[X0 - 4, y0 - 7], [48, y0 - 17], [84, y0 - 11], [122, y0 - 20], [168, y0 - 10], [214, y0 - 22], [X0 + W + 4, y0 - 9]], a = P(cr(r) + `L${X0 + W + 4} ${y0 + 2}L${X0 - 4} ${y0 + 2}Z`); fs(c, a, bg); clip(c, a, () => engr(c, [X0 - 4, y0 - 24, X0 + W + 4, y0 + 2], 2.1, -.5, (a, b) => .3 + .34 * (.5 + .5 * sin(a * .08 + b * .05)), ink, 3, .2)); brush(c, crp(r, 8), () => .45, ink); }
      c.fillStyle = bg; c.fillRect(X0, y0, W, H); line(c, [[X0, y0 + .4], [X0 + W, y0 + .4]], .7, ink);
      for (let i = -13; i <= 13; i++) { const a = x + i * 8.6, b = x + i * 33; for (const s of [-.17, .17, .5]) line(c, [[a + s * 8.6, y0 + 1], [b + s * 33, y1 + 2]], .35, ink); for (let k = 0; k < 14; k++) { const t = pow(k / 13, 1.5), A = Q(a, b, t), B = Q(y0 + 1.5, y1 + 2, t), s = Q(1.3, 5, t); if (A < X0 - 6 || A > X0 + W + 6) continue; leafy(c, [[A, B - s * .5, s * 1.15, s * .85]], 900 + i * 20 + k, { ink, bg, n: 12 + t * 12, r: Q(.6, 1.35, t), lw: Q(.45, .75, t) }); } }
      for (const q of [1, 0]) { c.save(); c.translate(x + 1, Y0 + 61); c.rotate(-.07); c.scale(.86, .86); eagle(c, ink, bg, q); c.restore(); }
      c.restore(); U.frame(c, X0, Y0, W, H, 1.5, ink);
      U.t(c, 'EAGLE', x, 243, 'cin', 23, { w: 600, tr: .4, col: ink });
      U.t(c, 'CABERNET SAUVIGNON', x, 260, 'gar', 10.8, { w: 600, tr: .2, col: ink }); U.t(c, `${L.vin ? L.vin + '  ·  ' : ''}OAKVILLE  ·  NAPA VALLEY`, x, 274, 'gar', 9.8, { w: 600, tr: .15, col: ink }); U.t(c, 'PRODUCED & BOTTLED BY SCREAMING EAGLE, OAKVILLE, CA', x, 288, 'gar', 5.8, { w: 600, tr: .1, col: ink }); U.t(c, 'ALC. 14.8% BY VOL.', x, 297, 'gar', 5.8, { w: 600, tr: .1, col: ink });
    },
    bawo: 5,
    shuo: '标很小、贴在瓶子当中，SCREAMING 在上、EAGLE 在下，中间一个带排线的方框，里头是翱翔的鹰和一片葡萄园，这些有文字描述可依。鹰的姿势是自己画的，米色纸、字体、底下几行字，是猜的。瓶帽有一处说是红的，用了暗红。',
    src: [['美国商标登记 78472987（啸鹰的那只鹰）', 'https://tsdr.uspto.gov/statusview/sn78472987'], ['International Wine Challenge：啸鹰的小标', 'http://www.internationalwinechallenge.com/iwc-insight/wine-business/how-to-create-a-luxury-wine-brand2.html'], ['iCollectEverything 藏品页（只看到搜索摘要）', 'https://www.icollecteverything.com/db/item/alcohol/77547/']],
  });

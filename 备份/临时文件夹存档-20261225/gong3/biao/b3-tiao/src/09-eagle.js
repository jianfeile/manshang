
  /* ---------- 啸鹰：瓶子当中小小一张米色标，方框里一只张着嘴翱翔的鹰，底下一垄垄葡萄 ---------- */
  function eagle(c, ink, bg, halo) {
    c.lineJoin = 'round';
    /* 一根黑羽毛：先一整片墨，再刻出羽轴、一边的细羽枝，羽毛和羽毛之间留一道白。a 朝哪儿，L 多长，W 多宽，b 尖往哪边弯，k 羽枝刻得多密多亮 */
    const vane = (L, W, b) => P(`M-2 ${-W * .3}C${L * .2} ${-W * .62} ${L * .74} ${-W * .62 + b * .5} ${L} ${b}C${L * .9} ${W * .5 + b * .8} ${L * .3} ${W * .6} -2 ${W * .3}Z`);
    const dark = (x, y, a, L, W, b = 0, k = .5, e = .8) => { c.save(); c.translate(x, y); c.rotate(a); const p = vane(L, W, b); if (halo) { c.lineWidth = 3.4; c.strokeStyle = bg; c.stroke(p); c.restore(); return; } fs(c, p, ink, e, bg); clip(c, p, () => { const n = max(6, round(L / 2.5)); c.strokeStyle = bg; for (const m of [-1, 1]) for (let i = 1; i < n; i++) { const t = i / n, X = t * L, Y = b * t * t, z = (m < 0 ? .8 : .42) * k * (1 - .55 * t); c.beginPath(); c.moveTo(X, Y + m * .5); c.quadraticCurveTo(X + W * .22, Y + m * W * .28, X + W * .6, Y + m * W * .6); c.lineWidth = .12 + .6 * z; c.stroke(); } }); brush(c, bz([1, 0], [L * .3, 0], [L * .7, b * .45], [L * .94, b * .92], 8), t => .42 - .3 * t, bg); c.restore(); };
    /* 一根白羽毛：尾巴用 */
    const pale = (x, y, a, L, W, b = 0, d = .4) => { c.save(); c.translate(x, y); c.rotate(a); const p = vane(L, W, b); if (halo) { c.lineWidth = 3.4; c.strokeStyle = bg; c.stroke(p); c.restore(); return; } fs(c, p, bg); clip(c, p, () => { const n = round(L / 1.9); c.strokeStyle = ink; for (const m of [-1, 1]) for (let i = 1; i < n; i++) { const t = i / n, X = t * L, Y = b * t * t; c.beginPath(); c.moveTo(X, Y + m * W * .18); c.quadraticCurveTo(X + W * .24, Y + m * W * .34, X + W * .6, Y + m * W * .62); c.lineWidth = .2 + (m > 0 ? .75 : .32) * d * S(1, .1, t); c.stroke(); } }); fs(c, p, 0, .75, ink); brush(c, bz([0, 0], [L * .3, 0], [L * .7, b * .5], [L * .96, b], 8), t => .55 - .35 * t, ink); c.restore(); };
    const along = (arm, t) => { const u = K(t) * (arm.length - 1), i = min(arm.length - 2, floor(u)), f = u - i; return [Q(arm[i][0], arm[i + 1][0], f), Q(arm[i][1], arm[i + 1][1], f)]; };
    /* 尾巴：张开的白扇子 */
    for (const i of [0, 8, 1, 7, 2, 6, 3, 5, 4]) { const a = (i - 4) * .15; pale(2 + a * 10, 24, PI / 2 - a, 46 - abs(a) * 9, 11.4, -a * 4); }
    /* 翅膀：从里到外、从长到短叠四层。飞羽最长，尖上六根一根根张开往上翘 */
    const side = (arm, m) => { const A = q => m > 0 ? q : PI - q, row = (n, t0, t1, a, L, W, b, k, e) => { for (let j = 0; j < n; j++) { const u = j / (n - 1), q = along(arm, Q(t0, t1, u)); dark(q[0], q[1], A(a(u)), L(u), W(u), m * b(u), k, e); } };
      const an = u => u < .6 ? Q(1.78, 1.2, u / .6) : Q(1.2, -.5, pow((u - .6) / .4, .95)), at = (t0, t1, d = 0) => t => an(Q(t0, t1, t)) + d;
      row(12, 0, .6, at(0, .6), t => Q(46, 60, S(0, 1, t)), () => 12.6, () => 2.6, .34, .9);
      row(8, .63, 1, at(.63, 1), t => Q(63, 62, t) - sin(t * PI) * 2 - t * 8, t => Q(12.4, 8.6, t), t => Q(2, -9, t), .22, .9);
      row(14, .01, .95, at(.01, .95), t => Q(30, 36, sin(t * 2.6)), t => Q(11, 8.4, t), t => Q(1.6, -2, t), .4, .7);
      row(16, .01, .93, at(.01, .93), t => Q(18, 21, sin(t * 2.6)), t => Q(9, 7, t), t => Q(1, -1, t), .5, .6);
      row(19, 0, .92, at(0, .92), t => Q(10, 8.4, t), t => Q(7, 5.6, t), () => .3, .6, .55);
      if (halo) { line(c, arm, 9, bg); return; } brush(c, arm.map(q => [q[0], q[1] - 1]), t => 3.6 - 1.9 * t, ink); for (let i = 1; i < 34; i++) { const q = along(arm, i / 34); line(c, [[q[0], q[1] - 2 + i * .02], [q[0] + m * 1.9, q[1] + 1]], .4, bg); } };
    side(crp([[7, -14], [25, -27], [47, -38], [68, -41], [88, -35]], 8), 1); side(crp([[-7, -14], [-25, -25], [-46, -34], [-67, -35], [-87, -27]], 8), -1);
    const bd = P('M-14 -22C-20 -10 -19 10 -12 25C-7 34 7 34 12 25C19 10 20 -10 14 -22C8 -29 -8 -29 -14 -22Z'), hd = [-5, -40], hz = 1.04;
    const nk = P('M-8.6 -5.8C-6.4 -9.4 -1.8 -11.2 3.2 -10.6C9 -9.8 12.6 -5.8 14.4 .2C16 6 17.8 12.6 21.6 18.4C18.6 17.4 17.4 18.6 17.6 22.4C15.2 19.4 13.4 20.4 12.6 25.4C10.2 21 8.2 21.6 6.6 27C4.6 22 2.2 21.8 .6 26.4C-.8 21.8 -2.6 20.6 -5.6 23C-4.2 17.6 -4.4 12 -6.4 7.2Z');
    if (halo) { c.lineWidth = 3.4; c.strokeStyle = bg; c.stroke(bd); c.save(); c.translate(...hd); c.scale(hz, hz); c.lineWidth = 5; c.stroke(nk); line(c, [[-8, -1], [-20, 1]], 14, bg); c.restore(); return; }
    /* 腿和爪子：往前收着 */
    for (const m of [-1, 1]) { c.save(); c.translate(m * 8.4 + 1, 17); c.rotate(m * -.2); c.scale(m, 1); const p = P('M-7 -8C-8.6 4 -5.4 13 -1.6 18L3.6 17.6C8 11 9 1 6 -9Z'); fs(c, p, ink, 1, bg); clip(c, p, () => { const q = RD(9 + m); for (let i = 0; i < 60; i++) { const X = -7 + q() * 15, Y = -8 + q() * 24, l = 3 + q() * 3; brush(c, [[X, Y], [X * .97, Y + l * .5], [X * .88, Y + l]], t => .42 * sin(PI * (.1 + t * .8)), bg); } });
      for (const [a, l] of [[-.7, 9.6], [-.08, 10.8], [.56, 9.6]]) { c.save(); c.translate(.8 + a * 2.6, 16.8); c.rotate(-a * .85); const t = bz([0, 0], [.7, l * .3], [.5, l * .62], [-.7, l * .8], 8); brush(c, t, z => 2.7 - .6 * z, ink); brush(c, t, z => max(0, 1.9 - .5 * z), bg); for (let i = 1; i < 4; i++) line(c, [[-1.7, l * i * .19], [1.9, l * i * .19]], .4, ink); brush(c, bz([-.6, l * .74], [-1.4, l + 1.4], [-4, l + 2.8], [-7, l + .8], 10), z => 2 * pow(1 - z, .7) + .1, ink); c.restore(); } c.restore(); }
    /* 身子：一片片叠着的胸羽，墨底上刻白边 */
    fs(c, bd, ink); clip(c, bd, () => { const q = RD(4); for (let r = 0; r < 19; r++) for (let i = -7; i <= 7; i++) { const X = i * 2.9 + (r % 2 ? 1.45 : 0) + (q() - .5) * 1.5, Y = -24 + r * 3.1 + (q() - .5) * 1.8, k = K(.66 - X / 26 + (q() - .5) * .5), l = 4.6 + q() * 2.4, d = -X * .09; if (k < .12) continue; brush(c, bz([X - 1.2, Y], [X - 1.5, Y + l * .4], [X - .9 + d, Y + l * .8], [X + d, Y + l], 6), t => (.1 + .5 * k) * sin(PI * (.08 + t * .86)), bg); if (k > .45) brush(c, bz([X + 1.3, Y + .6], [X + 1.5, Y + l * .4], [X + .9 + d, Y + l * .8], [X + d, Y + l], 6), t => .34 * k * sin(PI * (.08 + t * .86)), bg); } }); fs(c, bd, 0, .8, ink);
    /* 头朝左，嘴张开在叫；白脖子上一缕缕往后披的毛 */
    c.save(); c.translate(...hd); c.scale(hz, hz); fs(c, nk, bg, .85, ink); clip(c, nk, () => { const q = RD(3); for (let i = 0; i < 120; i++) { const t = q(), s = q(), X = Q(-7, 18, s) * Q(.8, 1.12, t), Y = Q(-10, 25, t); if (hypot(X + 4.4, Y + 3.4) < 6.4) continue; const k = K(.06 + .62 * S(.45, 1, s) + .34 * S(.5, 1, t)), l = 3 + 3 * t; brush(c, bz([X, Y], [X + 1.6, Y + l * .3], [X + 2, Y + l * .7], [X + 1.8, Y + l], 5), z => (.1 + .46 * k) * sin(PI * (.1 + z * .8)), ink); } });
    /* 嘴里、舌头、下喙、上喙（尖上带个大钩）、眉骨、眼睛 */
    fs(c, P('M-3.4 1.6L-17.6 1.8L-13.6 8.2L-4.4 7Z'), ink); fs(c, P('M-4 3.4C-7.4 4 -10.6 5.6 -14.6 9C-11.6 10.6 -7.6 10 -4.4 7.4Z'), bg, .75, ink); brush(c, bz([-5.4, 4], [-8.4, 3.2], [-11, 3.6], [-13.2, 5.2], 8), t => .9 * sin(PI * (.2 + t * .7)), bg);
    fs(c, P('M-7.4 -4.6C-11.2 -5.8 -15.8 -5.5 -19.2 -3.4C-22.8 -1.2 -24 3.4 -22.6 8.8C-21.4 5.2 -19.6 3.2 -16.4 2.4C-12.6 1.6 -8 2.2 -2.6 3L-4.6 -1.6Z'), bg, .9, ink); clip(c, P('M-7.4 -4.6C-11.2 -5.8 -15.8 -5.5 -19.2 -3.4C-22.8 -1.2 -24 3.4 -22.6 8.8C-21.4 5.2 -19.6 3.2 -16.4 2.4C-12.6 1.6 -8 2.2 -2.6 3L-4.6 -1.6Z'), () => { for (let i = 0; i < 13; i++) brush(c, bz([-9.2 - i * 1.02, 2.6 + pow(i / 12, 3) * 6], [-9.8 - i * 1.04, 1.2 + pow(i / 12, 3) * 5], [-10.2 - i * 1.05, -.2 + pow(i / 12, 3) * 4], [-10.2 - i * 1.04, -1.6 + pow(i / 12, 3) * 3.4], 6), t => .42 - .3 * t, ink); }); brush(c, bz([-12.6, -3.4], [-11.6, -3.9], [-10.8, -3.5], [-10.4, -2.7], 6), t => .7 * sin(PI * t) + .1, ink); line(c, bz([-8, -4.6], [-9.2, -2.8], [-9, -.4], [-7.2, 2.2]), .5, ink);
    c.beginPath(); c.ellipse(-3.6, -3.2, 2.2, 1.8, -.1, 0, T2); c.fillStyle = bg; c.fill(); c.lineWidth = .6; c.strokeStyle = ink; c.stroke(); c.beginPath(); c.arc(-4, -3.2, 1.25, 0, T2); c.fillStyle = ink; c.fill(); brush(c, bz([-9, -4.6], [-6, -6.6], [-1.6, -6.4], [3.4, -3.4]), t => 1.25 * sin(PI * (.2 + t * .7)), ink); line(c, bz([-2, .6], [.4, .4], [2.4, 1.4], [3.8, 3.2]), .5, ink); c.restore();
  }
  TAG.zhen('w-screaming-eagle', {
    w: 7, y: [6, 13.8], glass: '#161c10', cap: { col: '#5b1417', mat: 'satin' }, back: '#e2d8bf', fonts: [],
    draw(c, w, h, L, U) {
      const ink = '#2a1d15', bg = '#f3ead3', x = w / 2; U.paper(c, w, h, bg, .8); U.frame(c, 6, 6, w - 12, h - 12, .9, ink);
      U.t(c, 'SCREAMING', x, 36, 'cin', 23, { w: 600, tr: .22, col: ink, fit: w - 40 });
      /* 方框里的画：排线的天，远山，一垄垄葡萄，鹰 */
      const X0 = 17, Y0 = 46, W = w - 34, H = 170, y0 = Y0 + 134, y1 = Y0 + H; c.save(); c.beginPath(); c.rect(X0, Y0, W, H); c.clip();
      const yun = [[58, 150, 46, 7], [232, 158, 44, 6], [214, 62, 40, 6], [44, 66, 34, 5]];
      engr(c, [X0, Y0, X0 + W, y0], 3, 0, (a, b) => { let k = Q(.33, .09, S(Y0, y0 - 10, b)) + .03 * sin(a * .11 + b); for (const q of yun) k -= .9 * S(1.15, .5, hypot((a - q[0]) / q[2], (b - q[1]) / q[3])); return k; }, ink, 4, .25);
      { const r = [[X0 - 4, y0 - 6], [48, y0 - 14], [84, y0 - 9], [122, y0 - 16], [168, y0 - 8], [214, y0 - 18], [X0 + W + 4, y0 - 7]], a = P(cr(r) + `L${X0 + W + 4} ${y0 + 2}L${X0 - 4} ${y0 + 2}Z`); fs(c, a, bg); clip(c, a, () => engr(c, [X0 - 4, y0 - 24, X0 + W + 4, y0 + 2], 2.1, -.5, (a, b) => .3 + .34 * (.5 + .5 * sin(a * .08 + b * .05)), ink, 3, .2)); brush(c, crp(r, 8), () => .45, ink); }
      c.fillStyle = bg; c.fillRect(X0, y0, W, H); line(c, [[X0, y0 + .4], [X0 + W, y0 + .4]], .7, ink);
      for (let i = -13; i <= 13; i++) { const a = x + i * 8.6, b = x + i * 33; for (const s of [-.17, .17, .5]) line(c, [[a + s * 8.6, y0 + 1], [b + s * 33, y1 + 2]], .35, ink); for (let k = 0; k < 14; k++) { const t = pow(k / 13, 1.5), A = Q(a, b, t), B = Q(y0 + 1.5, y1 + 2, t), s = Q(1.3, 5, t); if (A < X0 - 6 || A > X0 + W + 6) continue; leafy(c, [[A, B - s * .5, s * 1.15, s * .85]], 900 + i * 20 + k, { ink, bg, n: 12 + t * 12, r: Q(.6, 1.35, t), lw: Q(.45, .75, t) }); } }
      for (const q of [1, 0]) { c.save(); c.translate(x + 1, Y0 + 66); c.rotate(-.06); c.scale(.8, .8); eagle(c, ink, bg, q); c.restore(); }
      c.restore(); U.frame(c, X0, Y0, W, H, 1.5, ink);
      U.t(c, 'EAGLE', x, 243, 'cin', 23, { w: 600, tr: .4, col: ink });
      U.t(c, 'CABERNET SAUVIGNON', x, 260, 'gar', 10.8, { w: 600, tr: .2, col: ink }); U.t(c, `${L.vin ? L.vin + '  ·  ' : ''}OAKVILLE  ·  NAPA VALLEY`, x, 274, 'gar', 9.8, { w: 600, tr: .15, col: ink }); U.t(c, 'PRODUCED & BOTTLED BY SCREAMING EAGLE, OAKVILLE, CA', x, 288, 'gar', 5.8, { w: 600, tr: .1, col: ink }); U.t(c, 'ALC. 14.8% BY VOL.', x, 297, 'gar', 5.8, { w: 600, tr: .1, col: ink });
    },
    bawo: 5,
    shuo: '标很小、贴在瓶子当中，SCREAMING 在上、EAGLE 在下，中间一个带排线的方框，里头是翱翔的鹰和一片葡萄园，这些有文字描述可依。鹰的姿势是自己画的，米色纸、字体、底下几行字，是猜的。瓶帽有一处说是红的，用了暗红。',
    src: [['美国商标登记 78472987（啸鹰的那只鹰）', 'https://tsdr.uspto.gov/statusview/sn78472987'], ['International Wine Challenge：啸鹰的小标', 'http://www.internationalwinechallenge.com/iwc-insight/wine-business/how-to-create-a-luxury-wine-brand2.html'], ['iCollectEverything 藏品页（只看到搜索摘要）', 'https://www.icollecteverything.com/db/item/alcohol/77547/']],
  });

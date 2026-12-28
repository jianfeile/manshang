  /* ---------- 长城五星 ---------- 一道长城顺着山脊翻过来，近大远小 */
  /* 一段城墙：q 是墙脚线 [x, y, 墙高]，外面一排垛口，里头还露出一条马道 */
  function wall(c, q0, K, bg, o = {}) {
    const q = curve(q0, 9), big = fine(c), len = [0]; for (let i = 1; i < q.length; i++) len.push(len[i - 1] + hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1])); const L = len[len.length - 1], at2 = s => { let i = 1; while (i < q.length - 1 && len[i] < s) i++; const t = cl((s - len[i - 1]) / (len[i] - len[i - 1] || 1)), a = q[i - 1], b = q[i]; return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]; };
    const crn = (off, k) => { let s = 0, up = true; const o2 = [at2(0)].map(p => [p[0], p[1] - p[2] * off]); while (s < L) { const a = at2(s), g = a[2] * (up ? .3 : .2) * (big ? 1 : 1.6), b = at2(min(L, s + g)), hh = up ? .24 * k : 0; o2.push([a[0], a[1] - a[2] * (off + hh)], [b[0], b[1] - b[2] * (off + hh)]); s += g; up = !up; } return o2; };
    /* 里侧那排 */ const far = crn(1.26, .8), fp = pg([...far, ...[...q].reverse().map(p => [p[0], p[1] - p[2] * .9])]); ink(c, fp, .7, K, bg); if (big) cut(c, fp, [0, 0, 400, 260], .28, { g: 1.5, col: K });
    /* 外侧墙面 */ const near = crn(.98, 1), np = pg([...near, ...[...q].reverse().map(p => [p[0], p[1] + p[2] * .12])]); ink(c, np, .85, K, bg); ln(c, q.map(p => [p[0], p[1] - p[2] * .84]), .7, K); ln(c, q.map(p => [p[0], p[1] - p[2] * .78]), .45, K);
    if (big) { c.save(); c.clip(np); c.strokeStyle = K; c.lineWidth = .34; c.beginPath(); for (let r = 0; r < 7; r++) { const f = p => [p[0], p[1] - p[2] * (.68 - r * .115)]; q.forEach((p, i) => { const a = f(p); i ? c.lineTo(a[0], a[1]) : c.moveTo(a[0], a[1]); }); let s = r % 2 ? 2 : 0; while (s < L) { const a = at2(s), u = a[1] - a[2] * (.68 - r * .115); c.moveTo(a[0], u); c.lineTo(a[0], u + a[2] * .115); s += a[2] * .3 + 1; } } c.stroke(); cut(c, np, [0, 0, 400, 260], (x, y) => o.sh || .16, { g: 1.7, a: PI / 2 + .1, col: K }); c.restore(); }
  }
  /* 敌楼 */
  function tower(c, x, y, h, K, bg) { c.save(); c.translate(x, y); c.scale(h / 40, h / 40); const big = fine(c), D = (p, q = 1, f = bg) => ink(c, p, q, K, f), B = P('M-24 5L-21-46H21L24 5Z'); D(B, 1.1); stone(c, B, [-24, -46, 48, 51], K, .4, 4.4, 9, 7); cut(c, P('M7 5V-46H21L24 5Z'), [6, -46, 20, 52], .42, { a: PI / 2, g: 2, col: K }); for (const a of [-12, 0, 12]) { D(arch(a, -24, 6.4, 13), .8, K); } D(arch(0, 5, 9, 17), .8, K); D(P('M-24-46H24V-50H-24Z'), .9); const o = []; for (let i = 0; i < 7; i++) { const a = -24 + i * 6.857 + (i ? 0 : 0); o.push([a, -50], [a, -57.5], [a + 4.4, -57.5], [a + 4.4, -50]); } D(pg([[-24, -50], ...o, [24, -50]]), .9);
    /* 楼上的铺房 */ D(P('M-13-57V-68H13V-57Z'), .9); for (const a of [-7, 0, 7]) D(P(`M${a - 1.8}-58V-65H${a + 1.8}V-58Z`), .4, K); D(P('M-19-67.4C-14-70-11-74-9.4-78H9.4C11-74 14-70 19-67.4Z'), .9); if (big) { for (let i = -6; i <= 6; i++) ln(c, [[i * 1.5, -78], [i * 2.7, -68]], .4, K); } ln(c, [[-10.4, -78.4], [10.4, -78.4]], 1.6, K); c.restore(); }
  const star = (c, x, y, r, col, lo) => { const p = k => { const e = new Path2D(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, q = i % 2 ? r * .39 : r; e[i ? 'lineTo' : 'moveTo'](x + cos(a) * q * k, y + sin(a) * q * k); } e.closePath(); return e; }; c.fillStyle = col; c.fill(p(1)); if (lo && fine(c)) { c.fillStyle = lo; for (let i = 0; i < 5; i++) { const a = -PI / 2 + i * TAU / 5, b = a + PI / 5; c.fill(pg([[x, y], [x + cos(a) * r, y + sin(a) * r], [x + cos(b) * r * .39, y + sin(b) * r * .39]])); } } };
  function bigwall(c, w, y0, y1, K, bg) {
    const H = y1 - y0; c.save(); c.beginPath(); c.rect(0, y0, w, H); c.clip(); const X = x => x * w / 352, Y = y => y0 + y * H / 150;
    /* 云 */ for (const [a, b, q] of [[60, 26, 40], [296, 20, 46], [112, 14, 26]]) for (let i = 0; i < 3; i++) ln(c, curve([[X(a) - q + i * 9, Y(b) + i * 3], [X(a) - q * .3, Y(b) - 1.6 + i * 3], [X(a) + q * .3, Y(b) + 1 + i * 3], [X(a) + q - i * 5, Y(b) - .6 + i * 3]], 5), .5, K);
    const M = (S, base, o) => mount(c, 0, w, Y(base), S.map(([a, b, q]) => [X(a), b * H / 150, X(q)]), { bg, col: K, ...o });
    M([[40, 44, 74], [128, 58, 78], [232, 70, 92], [330, 52, 78]], 92, { sd: 31, a: .5, n: 620, sw: .6, mist: 26 }); wall(c, [[X(176), Y(84), 2.4], [X(190), Y(62), 2.6], [X(206), Y(41), 3], [X(226), Y(27), 3.4], [X(246), Y(30), 4], [X(268), Y(41), 5], [X(284), Y(48), 6]], K, bg); tower(c, X(230), Y(28), 8, K, bg);
    M([[96, 36, 80], [196, 40, 82], [292, 60, 88]], 112, { sd: 37, a: .75, n: 680, sw: .8, mist: 20, sun: 1 }); wall(c, [[X(296), Y(57), 7], [X(282), Y(61), 8], [X(262), Y(72), 9.4], [X(238), Y(80), 11], [X(212), Y(78), 12.4], [X(190), Y(81), 14]], K, bg); tower(c, X(292), Y(60), 15, K, bg);
    M([[60, 34, 100], [176, 46, 96], [330, 32, 80]], 130, { sd: 43, n: 700, sw: .95, mist: 14 }); wall(c, [[X(178), Y(90), 15.5], [X(160), Y(92), 17], [X(134), Y(100), 20], [X(106), Y(104), 23], [X(74), Y(102), 27], [X(38), Y(108), 32], [X(-12), Y(120), 38]], K, bg, { sh: .22 }); tower(c, X(178), Y(94), 27, K, bg);
    M([[20, 26, 90], [250, 40, 120], [340, 46, 90]], 158, { sd: 51, n: 760, sw: 1.15, lw: 1.3 }); for (const [a, b, r, sd] of [[212, 140, 9, 2], [232, 134, 12, 5], [258, 128, 13, 8], [284, 131, 12, 14], [312, 122, 13, 11], [338, 116, 14, 17], [246, 142, 10, 20], [272, 144, 11, 23], [300, 140, 13, 26], [330, 136, 15, 29], [190, 146, 8, 32]]) crown(c, X(a), Y(b), r, r * .78, K, { sd, bg }); pine(c, X(296), Y(147), 1.02, K, bg, 6, -1); c.restore();
  }
  zhen('w-greatwall-five-star', { w: 8.8, y: [4.0, 14.0], glass: '#161a10', cap: { col: '#7a1219', mat: 'satin' }, foil: '#b98f3a', fonts: ['Cinzel:wght@700', 'EB Garamond:wght@500;600'], bawo: 3, han: '长城五星赤霞珠干红葡萄酒河北怀来沙',
    shuo: '五颗星、长城的图案、“长城”两个字当牌子、赤霞珠干红，这几样照名字和印象有把握；底色、颜色怎么配、谁上谁下全是猜的，没查到讲这张标的文字',
    draw(c, w, h, L) {
      const m = w / 2, K = '#4a3320', G = '#b98f3a', R = '#a0161d', bg = '#fbf7ea'; paper(c, w, h, bg, .6); box(c, 9, 9, w - 18, h - 18, 1.6, G); box(c, 13, 13, w - 26, h - 26, .6, G); for (let i = -2; i <= 2; i++) star(c, m + i * 29, 36 + abs(i) * abs(i) * 1.1, i ? 9.4 : 11.4, G, '#8d6821');
      c.save(); c.translate(13.5, 0); bigwall(c, w - 27, 52, 206, K, bg); c.restore(); rule(c, 13.5, w - 13.5, 206, 1, G);
      T(c, '长城', m, 258, ZH, 50, { w: 600, tr: .34, col: R, sc: R, lw: 1.5 }); T(c, 'GREATWALL', m, 278, 'Cinzel', 14.5, { w: 700, tr: .34, col: R });
      c.fillStyle = R; c.fillRect(13.5, 290, w - 27, 32); rule(c, 13.5, w - 13.5, 292.2, .8, '#e4c67c'); rule(c, 13.5, w - 13.5, 319.8, .8, '#e4c67c'); T(c, '五 星', m - 58, 312, ZH, 17, { w: 600, tr: .1, col: '#f4dfa4' }); T(c, 'FIVE STAR', m + 46, 311.6, 'Cinzel', 14.5, { w: 600, tr: .16, col: '#f4dfa4' });
      T(c, '赤霞珠干红葡萄酒', m, 342, ZH, 14, { w: 600, tr: .22, col: '#2a1d15' }); T(c, 'CABERNET SAUVIGNON', m, 356, 'Cinzel', 9.4, { w: 600, tr: .2, col: '#5b4835' }); T(c, L.vin, m, 377, 'Cinzel', 16, { w: 600, tr: .16, col: R });
      T(c, '河北怀来 · 沙城', 36, 376, ZH, 7.6, { w: 600, a: 'l', tr: .06, col: '#5b4835' }); T(c, '750 ml   14% vol', w - 36, 376, 'EB Garamond', 8.6, { w: 600, a: 'r', col: '#5b4835' });
    } });

  /* ---------- 敖云 ---------- 黑底，AO YUN 五个字母是一缕一缕的云，中文名浮在云上头 */
  function clouds(c, x, base, K, k = 1) {
    c.save(); c.translate(x, base); c.scale(k, k); const big = fine(c), n = big ? 5 : 3, g = big ? 2.5 : 4.2, lw = big ? 1.3 : 2.4, Q = .72;
    /* 一缕：n 根线并排走；s 是往哪边卷，走到头收拢，最外头那根一路卷进去成个云头 */
    const band = (pts, m, g, lw, s = 0) => { const q = curve(pts, 10), N = q.length, H = (m - 1) * g * Q / 2;
      for (let i = 0; i < m; i++) { const o = (i - (m - 1) / 2) * g, out = q.map((p, j) => { const a = q[max(0, j - 1)], b = q[min(N - 1, j + 1)], l = hypot(b[0] - a[0], b[1] - a[1]) || 1, t = j / (N - 1), u = cl((t - .5) / .5), f = s ? mix(1, Q, u * u * (3 - 2 * u)) : 1; return [p[0] - (b[1] - a[1]) / l * o * f, p[1] + (b[0] - a[0]) / l * o * f, s ? mix(.35, 1, cl(t * 6)) : mix(.35, 1, sin(cl(t * 1.02) * PI) ** .4)]; });
        if (s) { const e = q[N - 1], a = q[N - 2], l = hypot(e[0] - a[0], e[1] - a[1]) || 1, nx = -(e[1] - a[1]) / l, ny = (e[0] - a[0]) / l, r0 = H, X = e[0] + nx * s * (H + r0), Y = e[1] + ny * s * (H + r0), la = o * Q - s * (H + r0), rk = (abs(la) - r0) / (2 * H), sw = rk > .99 ? 8.2 : rk < .01 ? .5 : mix(1.6, 4.4, rk), M = Math.ceil(sw * 7);
          for (let u = 1; u <= M; u++) { const f = sw * u / M, z = 1 - .108 * f, C = cos(s * f), S = sin(s * f), vx = nx * la * z, vy = ny * la * z; out.push([X + vx * C - vy * S, Y + vx * S + vy * C, mix(1, .45, (u / M) ** 2)]); } }
        pen(c, out, K, lw, 1); } };
    /* A */ band([[-73, 0], [-83, -22], [-94, -44], [-105, -55], [-116, -44], [-128, -22], [-139, -2]], n, g, lw, 1); band([[-124, -17], [-113, -22], [-101, -15], [-88, -19]], 3, g, lw * .9);
    /* O：一圈套一圈 */ c.strokeStyle = K; c.lineWidth = lw; for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * g; c.beginPath(); c.ellipse(-36, -35, 28 + o, 35 + o, 0, 0, TAU); c.stroke(); }
    /* Y */ band([[55, 0], [55, -18], [53, -35], [43, -47], [32, -62], [27, -82]], n, g, lw, -1); band([[59.6, -39], [68, -48.4], [78, -62], [84, -82]], n, g, lw, 1);
    /* U */ band([[101, -60], [100, -38], [103, -14], [119, -2], [136, -14], [140, -38], [139, -60]], n, g, lw);
    /* N */ band([[158, 0], [158, -22], [159, -42], [165, -47], [174, -32], [186, -11], [194, -2], [200, -9], [200, -28], [200, -52]], n, g, lw, 1);
    c.restore();
  }
  zhen('w-ao-yun', { w: 9.0, y: [4.2, 13.6], glass: '#11130e', cap: { col: '#1a1a1c', mat: 'satin' }, foil: '#c9b98a', fonts: ['EB Garamond:wght@500;600'], bawo: 3, han: '敖云香格里拉',
    shuo: '英文名 AO YUN 写成云的样子、比中文大，中文“敖云”摆在英文上头像浮在云上，标上写着香格里拉，这几样有把握；黑底、银白色、云纹怎么画、各行位置都是猜的',
    src: [['The Drinks Business：中国酒标怎么算好（原文打不开，只看到搜索摘要：英文写成云的样子，中文像浮在云上，英文比中文大）', 'https://www.thedrinksbusiness.com/2025/07/what-makes-a-good-wine-label-in-china/']],
    draw(c, w, h, L) {
      const m = w / 2, big = fine(c), bg = '#161618', W = '#ece8de', G = '#c9b98a'; c.fillStyle = bg; c.fillRect(0, 0, w, h);
      /* 底下暗暗的山：一圈圈等高线 */ const N = NZ(12), N2 = NZ(33); c.strokeStyle = 'rgba(214,204,178,.13)'; c.lineWidth = .7; for (let i = 0; i < (big ? 34 : 10); i++) { const q = i * (big ? 6 : 20); c.beginPath(); for (let x = 0; x <= w; x += 4) { const t = x / w, y = h * .56 + q - 78 * exp2(t, .3, .13) * (1 - q / 230) - 112 * exp2(t, .62, .11) * (1 - q / 230) - 54 * exp2(t, .88, .1) * (1 - q / 230) + N(x * .035 + i * .1) * 5 + N2(x * .09 + i * .16) * 2.2; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
      T(c, '敖云', m, 92, ZH, 34, { w: 600, tr: .5, col: W }); const gd = c.createLinearGradient(0, 120, 0, 222); gd.addColorStop(0, '#ffffff'); gd.addColorStop(1, '#cfc6ae'); clouds(c, m - 22, 216, gd, .74);
      /* 云脚：一缕缕平着走，到头卷起来 */ const roll = (x0, x1, y, r, lw, al) => { const d = x1 > x0 ? 1 : -1, p = []; for (let i = 0; i <= 14; i++) { const t = i / 14; p.push([mix(x0, x1, t), y + 1.8 * sin(t * 5 + x0) * (1 - t), mix(.1, 1, t ** .6)]); } for (let i = 1; i <= 40; i++) { const t = i / 40, a = PI / 2 - d * t * 1.55 * TAU, q = r * (1 - t * .86); p.push([x1 + cos(a) * q, y - r + sin(a) * q, mix(1, .5, t)]); } c.globalAlpha = al; pen(c, p, W, lw, 2); c.globalAlpha = 1; };
      for (const [a, b, y, r, q, al] of [[-146, -52, 233, 5.2, 1.3, .8], [142, 26, 236, 6, 1.4, .8], [-104, 4, 246, 4.6, 1.1, .45]]) roll(m + a, m + b, y, r, q, al);
      T(c, L.vin, m, 284, 'EB Garamond', 21, { w: 500, tr: .3, col: G }); T(c, 'SHANGRI-LA', m, 316, 'EB Garamond', 13.5, { w: 500, tr: .4, col: W }); T(c, '香格里拉', m, 334, ZH, 10, { w: 600, tr: .6, col: W }); T(c, 'YUNNAN · CHINA', m, 354, 'EB Garamond', 8, { w: 500, tr: .3, col: '#a9a290' }); T(c, '750 ml', 38, 362, 'EB Garamond', 8, { w: 500, a: 'l', col: '#8d8778' }); T(c, '15% vol', w - 38, 362, 'EB Garamond', 8, { w: 500, a: 'r', col: '#8d8778' });
    } });
  function exp2(t, a, s) { return Math.exp(-((t - a) ** 2) / (2 * s * s)); }

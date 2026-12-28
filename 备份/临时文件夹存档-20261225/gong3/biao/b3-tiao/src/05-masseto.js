
  /* ---------- 马赛多：一圈深棕色的花边（飘带缠着花），里头红线框，当中一颗红蜡封，压着 M ---------- */
  TAG.zhen('w-masseto', {
    w: 9, y: [4.6, 14.2], glass: '#1a2214', cap: { col: '#33140f', mat: 'satin' }, back: '#e4d8c0', fonts: ['IM Fell Double Pica SC', 'IM Fell Double Pica'],
    draw(c, w, h, L, U) {
      const ink = '#3a2214', red = '#a8281d', b = 34, x = w / 2, bei = '#efe3c9', tan = '#e7d5b1'; U.paper(c, w, h, bei, .8);
      /* 一条花边：从左往右 len 长，正中 y=0，上下各 13 */
      const band = len => { const n = round(len / 33), u = len / n, A = 7.2, Y = X => -A * cos(X / u * PI);
        c.lineWidth = .6; c.strokeStyle = ink; c.fillStyle = ink;
        for (let i = 0; i < n; i++) { const X = (i + .5) * u, d = i % 2 ? -1 : 1;
          /* 花：五瓣，瓣上几道细纹 */
          c.save(); c.translate(X - u / 2, 5.6 * (i % 2 ? -1 : 1)); if (i) { for (const s of [-1, 1]) { for (const [a, l] of [[.25, 11], [-.45, 9]]) { const p = bz([0, 0], [s * l * .4, d * a * 6 - 2 * d], [s * l * .8, d * a * 10], [s * l, d * (a * 12 + 1)], 8); brush(c, p, t => 1.9 * sin(PI * pow(t, .7)), ink); line(c, p.slice(1, 7), .4, bei); } }
            for (let k = 0; k < 5; k++) { c.save(); c.rotate(k * T2 / 5 + (d > 0 ? PI / 2 : -PI / 2)); const pe = P('M0 0C1.4 -3 5.4 -3.4 6.2 0C5.4 3.4 1.4 3 0 0Z'); fs(c, pe, bei, .75, ink); c.lineWidth = .4; c.beginPath(); c.moveTo(1.4, 0); c.lineTo(4.4, 0); c.moveTo(1.6, -.8); c.lineTo(3.8, -1.5); c.moveTo(1.6, .8); c.lineTo(3.8, 1.5); c.stroke(); c.restore(); } c.beginPath(); c.arc(0, 0, 1.6, 0, T2); c.fillStyle = ink; c.fill(); c.beginPath(); c.arc(0, 0, .6, 0, T2); c.fillStyle = bei; c.fill(); } c.restore();
          /* 飘带翻一面 */
          const p = []; for (let k = 0; k <= 16; k++) { const q = i * u + k / 16 * u; p.push([q, Y(q)]); } const wd = t => 1 + 3.1 * pow(sin(PI * t), .8); c.beginPath(); swell(c, p, t => wd(t) + .7); c.fillStyle = ink; c.fill(); c.beginPath(); swell(c, p, wd); c.fillStyle = i % 2 ? '#cbb185' : bei; c.fill();
          c.lineWidth = .5; c.strokeStyle = ink; for (const s of i % 2 ? [-.6, -.3, 0, .3, .6] : [-.55, .55]) { const q = p.map((z, k) => { const t = k / 16; return [z[0] + s * wd(t) * .45, z[1] + s * wd(t) * .9]; }); line(c, q.slice(2, 15), .45, ink); } }
        /* 上下两边一排小点 */
        c.fillStyle = ink; c.beginPath(); for (let X = 3; X < len; X += 5.5) for (const s of [-1, 1]) { c.moveTo(X + .8, s * 12.4); c.arc(X, s * 12.4, .8, 0, T2); } c.fill(); };
      const side = [[b, b / 2 + 2, 0, w - 2 * b], [w - b / 2 - 2, b, PI / 2, h - 2 * b], [w - b, h - b / 2 - 2, PI, w - 2 * b], [b / 2 + 2, h - b, -PI / 2, h - 2 * b]]; for (const [X, Y, a, len] of side) { c.save(); c.translate(X, Y); c.rotate(a); band(len); c.restore(); }
      /* 四角：方块里一朵大花 */
      for (const [X, Y] of [[b / 2 + 2, b / 2 + 2], [w - b / 2 - 2, b / 2 + 2], [w - b / 2 - 2, h - b / 2 - 2], [b / 2 + 2, h - b / 2 - 2]]) { c.save(); c.translate(X, Y); c.fillStyle = bei; c.fillRect(-15, -15, 30, 30); U.frame(c, -13.4, -13.4, 26.8, 26.8, 1.1, ink); for (let k = 0; k < 8; k++) { c.save(); c.rotate(k * PI / 4); fs(c, P('M0 0C2 -4.6 9.6 -4.4 11 0C9.6 4.4 2 4.6 0 0Z'), k % 2 ? '#cbb185' : bei, .8, ink); c.lineWidth = .4; c.beginPath(); for (const s of [-1.5, 0, 1.5]) { c.moveTo(3, s * .5); c.lineTo(8.4, s); } c.stroke(); c.restore(); } c.beginPath(); c.arc(0, 0, 3.1, 0, T2); c.fillStyle = ink; c.fill(); c.beginPath(); c.arc(0, 0, 1.4, 0, T2); c.fillStyle = bei; c.fill(); c.restore(); }
      U.frame(c, 3.4, 3.4, w - 6.8, h - 6.8, 2.2, ink); U.frame(c, 6.6, 6.6, w - 13.2, h - 13.2, .6, ink); c.fillStyle = tan; c.fillRect(b + 1, b + 1, w - 2 * b - 2, h - 2 * b - 2); U.frame(c, b, b, w - 2 * b, h - 2 * b, 2, ink); U.frame(c, b + 5.5, b + 5.5, w - 2 * b - 11, h - 2 * b - 11, 1.5, red);
      tx(c, 'MASSETO', x, 98, 'IM Fell Double Pica SC', 50, { tr: .09, col: ink, fit: w - 2 * b - 44 });
      /* 蜡封 */
      c.save(); c.translate(x, 178); const r = RD(41), R = 47, edge = []; for (let i = 0; i < 26; i++) { const a = i / 26 * T2, k = R + (r() - .5) * 6 + 2.4 * sin(a * 3 + 1); edge.push([cos(a) * k, sin(a) * k]); } const E = P(cr(edge, 1)); c.save(); c.translate(1.6, 2.6); c.globalAlpha = .28; c.fillStyle = '#5a3a20'; c.fill(E); c.restore(); c.fillStyle = rg(c, -14, -18, 4, 62, '#cf4030', '#b02a1e', '#7d1710'); c.fill(E); c.lineWidth = 1; c.strokeStyle = '#6a120c'; c.stroke(E);
      const hu = (r0, a0, a1, w, col, al = 1, n = 40) => { const p = []; for (let i = 0; i <= n; i++) { const t = Q(a0, a1, i / n); p.push([cos(t) * r0, sin(t) * r0]); } c.globalAlpha = al; brush(c, p, t => w * pow(sin(PI * t), .7), col); c.globalAlpha = 1; };
      /* 蜡的亮边：左上角宽宽一道，右下角两小道反光；当中压下去的圆窝，上沿暗、下沿亮 */
      clip(c, E, () => { hu(R - 4.5, PI * 1.03, PI * 1.66, 1.9, '#f08a74', .62); hu(R - 7.4, PI * 1.12, PI * 1.4, .8, '#ffc9b8', .6); hu(R - 3.6, PI * .12, PI * .4, 1.1, '#d9553f', .5); hu(R - 5.6, PI * .55, PI * .8, .8, '#d9553f', .4); }); c.beginPath(); c.arc(0, 0, 35, 0, T2); c.fillStyle = rg(c, 10, 14, 4, 46, '#bd3325', '#9a2118'); c.fill(); c.lineWidth = .7; c.strokeStyle = '#7a1710'; c.stroke(); hu(35, PI * .82, PI * 1.98, 1.35, '#5f0f0a'); hu(35.6, -PI * .16, PI * .8, .95, '#ea7b66'); c.lineWidth = .7; c.strokeStyle = '#74150f'; c.beginPath(); c.arc(0, 0, 30.6, 0, T2); c.stroke();
      tx(c, 'M', .9, 17.6, 'IM Fell Double Pica', 49, { col: '#e2705c' }); tx(c, 'M', 0, 16.6, 'IM Fell Double Pica', 49, { col: '#38100b' }); c.restore();
      U.t(c, L.vin, x, 266, 'cin', 28, { w: 500, tr: .12, col: ink }); U.rule(c, x - 26, x + 26, 278, .8, red);
      U.t(c, 'TOSCANA', x, 297, 'cin', 14, { w: 600, tr: .2, col: ink }); U.t(c, 'INDICAZIONE GEOGRAFICA TIPICA', x, 309, 'gar', 9, { w: 600, tr: .17, col: ink });
      U.t(c, 'IMBOTTIGLIATO ALL’ORIGINE · BOLGHERI · ITALIA', x, 324, 'gar', 7.4, { w: 600, tr: .1, col: ink }); U.t(c, '750 ml ℮', b + 14, 338, 'gar', 7.6, { w: 600, a: 'l', col: ink }); U.t(c, '15% vol', w - b - 14, 338, 'gar', 7.6, { w: 600, a: 'r', col: ink });
    },
    bawo: 6,
    shuo: '一圈深棕花边、红线框、上头 MASSETO、底下一颗压着 M 的红蜡封，照商标登记的文字画的，有把握。花边的具体花样、蜡封底下几行字怎么排、瓶帽颜色，是猜的。',
    src: [['美国商标登记 79100558（马赛多酒标）', 'https://tsdr.uspto.gov/statusview/sn79100558'], ['同一件登记的转载', 'https://www.trademarkelite.com/trademark/trademark-detail/79100558/MASSETO-M']],
  });

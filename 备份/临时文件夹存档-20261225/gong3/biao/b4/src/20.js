  /* ==================== 黄尾袋鼠 ====================
     黑底，正中一只往右蹦的亮黄小袋鼠，身上是一笔一笔的短道道，方括号里小写的 yellow tail，一种葡萄一种颜色 */
  const at = (q, t) => { const x = cl(t) * (q.length - 1), i = min(q.length - 2, floor(x)), f = x - i; return [mix(q[i][0], q[i + 1][0], f), mix(q[i][1], q[i + 1][1], f)]; };
  const ROO = {
    top: curve([[72, 84], [98, 72], [126, 60], [156, 54], [184, 51], [210, 50], [226, 45], [240, 35]], 8), bot: curve([[84, 106], [112, 116], [146, 121], [180, 117], [208, 115], [228, 105], [240, 91], [250, 76]], 8),
    tail: curve([[106, 88, 27], [84, 93, 25], [62, 97, 21.5], [41, 94, 17.5], [23, 81, 13.5], [13, 62, 10], [12, 42, 7], [21, 25, 4], [35, 16, 1]], 8),
    body: P('M86 88C100 74 124 60 152 54C176 49 198 52 216 49C226 47 232 41 238 35C245 29 254 28 262 31C271 35 282 43 292 50C298 54 301 58 300 62C299 66 294 67 288 67C280 68 270 71 262 73C254 75 249 80 245 87C240 99 230 110 216 114C200 118 186 116 172 119C150 123 118 119 98 109C84 103 78 96 86 88Z'),
    ears: [P('M243 35C231 28 222 15 222 1C236 4 248 16 253 31Z'), P('M251 31C246 19 248 6 257-4C265 5 266 20 260 32Z')],
    leg: P('M90 98C96 82 116 72 140 75C164 79 177 92 176 109C175 121 168 129 157 133C143 137 129 141 119 148C110 154 104 160 95 168C84 179 66 189 50 195C41 198 33 197 33 192C33 188 41 185 48 181C62 172 72 160 81 148C90 137 96 131 92 121C88 112 87 105 90 98Z'),
    leg2: P('M122 136C140 130 156 130 168 132C176 135 173 141 163 144C148 149 137 155 127 163C115 173 101 183 86 189C79 192 72 192 72 188C72 185 79 181 85 177C100 168 110 158 117 148Z'),
    arm: P('M219 100C226 95 235 97 237 104C239 110 240 114 245 118C250 122 257 124 262 128C266 132 263 136 258 136C248 136 239 132 231 126C223 119 216 109 219 100Z'), arm2: P('M237 97C244 95 247 99 249 104C251 109 257 112 264 113C269 114 272 118 268 120C261 123 252 120 246 115C239 109 233 102 237 97Z')
  };
  function roo(c, x, y, s, o = {}) {
    const Y = o.y || '#ffc20e', O = o.o || '#ee7d1a', K = o.k || '#15110d', W = o.w || '#fff3c8', big = fine(c); c.save(); c.translate(x, y); c.scale(s, s); c.translate(-155, -100);
    const g = c.createLinearGradient(0, 20, 0, 190); g.addColorStop(0, '#ffd739'); g.addColorStop(.55, Y); g.addColorStop(1, '#f7a01b'); const fill = o.flat ? Y : g;
    /* 沿着一条线排一串两头尖的短道 */ const dash = (q, n, len, w, col, off = 0) => { for (let i = 0; i < n; i++) { const t = (i + .5 + off) / n; if (t > 1) continue; const a = at(q, t - len / 2 / n), m = at(q, t), b = at(q, t + len / 2 / n); pen(c, [[...a, .15], [...m, 1], [...b, .15]], col, w, 4); } };
    const row = v => ROO.top.map((p, i) => { const b = ROO.bot[min(i, ROO.bot.length - 1)]; return [mix(p[0], b[0], v), mix(p[1], b[1], v)]; });
    /* 远处那条腿、那只手 */ c.fillStyle = o.far || '#d98a12'; c.fill(ROO.leg2); c.fill(ROO.arm2);
    /* 尾巴 */ pen(c, ROO.tail, fill, 1, 1); for (let i = 0; i < 17; i++) { const t = .2 + i * .046, k = t * (ROO.tail.length - 1), j = floor(k), a = ROO.tail[max(0, j - 1)], b = ROO.tail[min(ROO.tail.length - 1, j + 2)], p = at(ROO.tail, t), w = ROO.tail[j][2] * .36, l = hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; pen(c, [[p[0] + nx * w, p[1] + ny * w, .5], [p[0] + (b[0] - a[0]) / l * -1.2, p[1] + (b[1] - a[1]) / l * -1.2, 1], [p[0] - nx * w, p[1] - ny * w, .5]], i % 2 ? K : O, mix(2.7, 1.2, t), 4); }
    /* 身子 */ for (const e of ROO.ears) { c.fillStyle = fill; c.fill(e); } pen(c, [[229, 8, .3], [236, 19, 1], [246, 30, .5]], O, 4); pen(c, [[257, 4, .3], [256, 17, 1], [255, 28, .5]], O, 3.8); c.fillStyle = fill; c.fill(ROO.body);
    c.save(); c.clip(ROO.body); const V = big ? [[.1, 17, 2.6, K], [.24, 16, 2.7, O], [.38, 15, 2.7, W], [.52, 14, 2.6, O], [.66, 13, 2.4, K], [.8, 13, 2.2, O], [.92, 12, 1.9, W]] : [[.16, 12, 3.6, K], [.42, 11, 3.8, O], [.7, 10, 3.4, K]]; V.forEach(([v, n, w, col], i) => dash(row(v), n, .8, w, col, i % 2 ? .4 : 0)); c.restore();
    /* 脸 */ pen(c, [[247, 37, .3], [263, 38, 1], [281, 48, .7], [293, 56, .3]], K, 2.2); pen(c, [[252, 63, .3], [266, 65, 1], [284, 62, .3]], O, 2.6); pen(c, [[247, 56, .3], [257, 59, 1], [272, 58, .3]], W, 2.2); c.fillStyle = K; c.beginPath(); c.ellipse(268, 47.5, 3.5, 2.9, .4, 0, TAU); c.fill(); c.beginPath(); c.ellipse(298.4, 59.6, 3, 3.6, .3, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(269.2, 46.6, 1, 0, TAU); c.fill();
    /* 近处那条腿：先描一圈黑，跟身子分开 */ c.strokeStyle = K; c.lineWidth = 3.4; c.lineJoin = 'round'; c.stroke(ROO.leg); c.fillStyle = fill; c.fill(ROO.leg);
    for (const [r, n, w, col] of big ? [[30, 9, 2.7, K], [23.5, 7, 2.6, O], [17, 6, 2.5, W], [10.5, 4, 2.3, O], [4.6, 2, 2.2, K]] : [[28, 6, 3.6, K], [17, 4, 3.6, O], [7, 3, 3, K]]) { const q = []; for (let i = 0; i <= 40; i++) { const a = -2.75 + i / 40 * 4.4; q.push([133 + cos(a) * r * 1.2, 106 + sin(a) * r * .88]); } c.save(); c.clip(ROO.leg); dash(q, n, .78, w, col); c.restore(); }
    dash(curve([[108, 130], [100, 145], [87, 160], [70, 176], [46, 191]], 8), 7, .8, 2.5, K); if (big) { dash(curve([[120, 134], [108, 148], [96, 161], [80, 175], [62, 187]], 8), 6, .74, 1.9, O); dash(curve([[156, 127], [138, 133], [120, 142]], 8), 3, .74, 2, K); }
    /* 近处那只手 */ c.strokeStyle = K; c.lineWidth = 3; c.stroke(ROO.arm); c.fillStyle = fill; c.fill(ROO.arm); dash(curve([[226, 103], [230, 114], [238, 123], [250, 130], [260, 132]], 8), 4, .76, 2.1, O);
    c.restore();
  }
  function tail(id, grape, col, o = {}) {
    zhen(id, { w: 8.6, y: [3.9, 13.5], glass: '#1c2115', cap: { col: '#17130f', mat: 'satin' }, fonts: ['Cabin:wght@500;600', 'PT Sans:wght@400;700'], bawo: o.bawo || 5, src: YSRC,
      shuo: '黑黄对比、正中一只往右蹦的亮黄小袋鼠、身上一道道的短笔触、方括号里的小写 [yellow tail]、上头一条色带按葡萄换颜色（西拉黄、赤霞珠红、梅洛橙），这些有把握；袋鼠是自己画的，跟原画不是一个姿势，字体、小字和瓶盖颜色是猜的。画的是 2025 年换标以前的老样子',
      draw(c, w, h, L) {
        const m = w / 2; c.fillStyle = '#14110e'; c.fillRect(0, 0, w, h); c.fillStyle = col; c.fillRect(0, 0, w, 100); const ink0 = o.t || '#14110e';
        T(c, '[yellow tail]', m, 67, 'Cabin', 46, { w: 600, tr: -.012, col: ink0, fit: w - 66 }); roo(c, m, 203, .88);
        T(c, grape, m, 326, 'Cabin', 25, { w: 500, tr: .06, col, fit: w - 70 }); T(c, 'SOUTH EASTERN AUSTRALIA', m, 345, 'PT Sans', 8.4, { tr: .22, col: '#d8cfb8' });
        T(c, '750ML', 34, h - 14, 'PT Sans', 7.6, { a: 'l', tr: .06, col: '#a79d88' }); if (L.vin) T(c, L.vin, w - 34, h - 26, 'PT Sans', 10, { a: 'r', w: 700, tr: .06, col: '#d8cfb8' }); T(c, 'Crafted by the Casella Family', w - 34, h - 14, 'PT Sans', 7.6, { a: 'r', tr: .03, col: '#a79d88' });
      } });
  }
  const YSRC = [['VinePair：黄尾袋鼠怎么让美国人喝起澳洲酒（讲到酒标的小袋鼠和颜色）', 'https://vinepair.com/wine-blog/how-yellow-tail-gave-america-australian-wine'], ['VinePair：黄尾袋鼠换标（新旧两版差在哪）', 'https://vinepair.com/booze-news/yellow-tail-wine-rebranding/'], ['维基百科：Yellow Tail', 'https://en.wikipedia.org/wiki/Yellow_Tail_(wine)']];
  tail('w-yellow-tail-shiraz', 'shiraz', '#ffc20e');
  tail('w-yellow-tail-cabernet', 'cabernet sauvignon', '#d8232c');
  tail('w-yellow-tail-merlot', 'merlot', '#f07f1f');

  /* ==================== 奔富 ====================
     白底高标、红色手写体 Penfolds（往右上斜）、名字底下灰色的马吉尔酒庄线稿、黑色大字 BIN 几。707 往上的几款线稿和小字用金色 */
  const RED = '#ae1c2a', BLK = '#191614', PFW = '#fdfcf9', PFC = { col: '#8d1220', mat: 'satin' }, CAS = 'Libre Caslon Text', PF = ['Rochester', 'Libre Caslon Text:wght@400;700', 'EB Garamond:wght@500;600'], PG = '#171a11';
  /* 奔富的标用的是带“+”字纹的纸 */
  function cross(c, w, h, col = PFW) { c.fillStyle = col; c.fillRect(0, 0, w, h); if (!fine(c)) return; c.strokeStyle = 'rgba(116,104,88,.13)'; c.lineWidth = .5; c.beginPath(); let n = 0; for (let y = 3; y < h; y += 5) { for (let x = n++ % 2 ? 3 : 6; x < w; x += 6) { c.moveTo(x - 1.3, y); c.lineTo(x + 1.3, y); c.moveTo(x, y - 1.3); c.lineTo(x, y + 1.3); } } c.stroke(); }
  /* 红色签名 */
  function sign(c, x, y, W, o = {}) { const col = o.col || RED; puff(c, k => T(c, 'Penfolds', x, y, 'Rochester', 300, { fit: W, rot: o.rot ?? -.1, sk: -.07, col: k || col, sc: k || col, lw: W * .006 }), W * .0036, 'rgba(70,8,14,.28)'); }
  /* 两条边之间一根根连过去（瓦楞、栏杆） */
  const rungs = (c, a, b, d, e, n, lw, col) => { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'butt'; c.beginPath(); for (let i = 0; i <= n; i++) { const t = i / n; c.moveTo(mix(a[0], b[0], t), mix(a[1], b[1], t)); c.lineTo(mix(d[0], e[0], t), mix(d[1], e[1], t)); } c.stroke(); };
  const arch = (x, y, w, h) => P(`M${x - w / 2} ${y}V${y - h + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w / 2} ${y - h + w / 2}V${y}Z`);
  /* 马吉尔酒庄：石头酒窖两座山墙、方塔、大烟囱、门前一垄垄葡萄。(x, y) 是房基正中 */
  function magill(c, x, y, s, col, bg = PFW) {
    c.save(); c.translate(x, y); c.scale(s, s); const lw = .8, big = fine(c), D = (p, k = lw, f = bg) => ink(c, p, k, col, f);
    for (const [a, b, rx, ry, sd] of [[-121, -24, 17, 18, 3], [-96, -44, 19, 17, 8], [-46, -56, 20, 15, 5], [36, -58, 18, 13, 9], [92, -44, 22, 16, 4], [122, -22, 15, 18, 7]]) crown(c, a, b, rx, ry, col, { sd, bg, k: .9 });
    /* 烟囱 */ D(P('M-73-40L-70.5-88H-63.5L-61-40Z')); D(P('M-72-88H-62V-92H-72Z')); cut(c, P('M-73-40L-70.5-88H-63.5L-61-40Z'), [-74, -89, 14, 52], (X) => .25 + .6 * ss(-68, -61, X), { g: 1.7, col });
    /* 左边长房 */ D(P('M-118 0V-31H-44V0Z')); stone(c, P('M-118 0V-31H-44V0Z'), [-118, -31, 74, 31], col, .35, 4, 9); D(P('M-123-30L-109-52H-38L-44-30Z')); rungs(c, [-123, -30], [-44, -30], [-109, -52], [-38, -52], big ? 34 : 14, .5, col); for (let i = 0; i < 4; i++) { const X = -108 + i * 17; D(P(`M${X - 3.6}-9V-22H${X + 3.6}V-9Z`), .6, col); ln(c, [[X - 5, -8.4], [X + 5, -8.4]], 1, col); c.strokeStyle = bg; c.lineWidth = .7; c.beginPath(); c.moveTo(X, -22); c.lineTo(X, -9); c.moveTo(X - 3.6, -16); c.lineTo(X + 3.6, -16); c.stroke(); }
    /* 右边矮房 */ D(P('M68 0V-26H118V0Z')); stone(c, P('M68 0V-26H118V0Z'), [68, -26, 50, 26], col, .35, 4, 9, 6); D(P('M64-25L73-45H114L123-25Z')); rungs(c, [64, -25], [123, -25], [73, -45], [114, -45], big ? 26 : 10, .5, col); for (const X of [80, 94, 108]) { D(arch(X, -6, 7, 14), .6, col); ln(c, [[X - 5, -5.4], [X + 5, -5.4]], 1, col); }
    /* 方塔 */ D(P('M45 0V-68H69V0Z')); stone(c, P('M45 0V-68H69V0Z'), [45, -68, 24, 68], col, .35, 3.8, 7, 9); cut(c, P('M59 0V-68H69V0Z'), [59, -68, 10, 68], .38, { a: PI / 2, g: 1.9, col }); D(P('M42-67H72V-71H42Z')); D(P('M43-71L57-93L71-71Z')); rungs(c, [43, -71], [71, -71], [57, -93], [57, -93], big ? 14 : 6, .5, col); ln(c, [[57, -93], [57, -99]], .8, col); c.beginPath(); c.arc(57, -100, 1.3, 0, TAU); c.fillStyle = col; c.fill(); D(arch(57, -46, 7, 14), .6, col); D(arch(57, -20, 7, 14), .6, col);
    /* 两座山墙 */ for (const X of [-23, 21]) { const p = P(`M${X - 22} 0V-37L${X}-64L${X + 22}-37V0Z`); D(p); stone(c, p, [X - 22, -64, 44, 64], col, .35, 4, 9, X + 40); cut(c, p, [X - 22, -64, 44, 64], (a, b) => .5 * ss(X + 6, X + 24, a), { a: PI / 2, g: 2, col }); ln(c, [[X - 24.5, -34], [X, -65], [X + 24.5, -34]], 2.2, bg); ln(c, [[X - 25, -34.5], [X, -66], [X + 25, -34.5]], .9, col); ln(c, [[X - 22, -34], [X, -61.6], [X + 22, -34]], .6, col); D(arch(X, 0, 19, 31), .8); D(arch(X, 0, 14.5, 27.5), .7, col); if (big) rungs(c, [X - 6.4, -20], [X + 6.4, -20], [X - 6.4, 0], [X + 6.4, 0], 5, .5, bg); c.beginPath(); c.arc(X, -44, 4.4, 0, TAU); c.fillStyle = bg; c.fill(); c.lineWidth = .8; c.strokeStyle = col; c.stroke(); c.beginPath(); c.arc(X, -44, 2.6, 0, TAU); c.fillStyle = col; c.fill(); }
    ln(c, [[-132, 0], [132, 0]], .9, col);
    /* 葡萄垄：一垄就是一串小弯摞起来，越近越宽，右边带一点影子 */ c.strokeStyle = col; c.lineCap = 'round'; for (let i = -9; i <= 9; i++) { if (!big && i % 2) continue; const n = big ? 15 : 7; for (let k = 0; k <= n; k++) { const t = (k / n) ** 1.45, X = i * mix(13.4, 26, t), Y = 3.4 + t * 22, q = mix(1.1, 5.2, t); if (abs(X) > 134) continue; c.lineWidth = mix(.45, .85, t) * (big ? 1 : 1.6); c.beginPath(); c.moveTo(X - q, Y + q * .1); c.quadraticCurveTo(X - q * .55, Y - q * .95, X - q * .05, Y - q * .3); c.quadraticCurveTo(X + q * .5, Y - q * .95, X + q, Y + q * .1); c.stroke(); if (big) { c.lineWidth = .4; c.beginPath(); for (const u of [.15, .5, .85]) { c.moveTo(X + q * u, Y - q * .1); c.lineTo(X + q * (u + .3), Y + q * .34); } c.moveTo(X + q * 1.05, Y + q * .3); c.lineTo(X + q * 1.6, Y + q * .5); c.stroke(); } } }
    c.restore();
  }
  const foot = (c, w, h, L, col = '#5c5751') => { T(c, 'MAGILL ESTATE, SOUTH AUSTRALIA · ESTABLISHED 1844', w / 2, h - 33, CAS, 6.8, { tr: .14, col }); T(c, '750ml', 42, h - 17, CAS, 8, { a: 'l', tr: .04, col }); T(c, 'WINE OF AUSTRALIA', w / 2, h - 17, CAS, 6.8, { tr: .16, col }); T(c, '14.5% ALC/VOL', w - 42, h - 17, CAS, 6.8, { a: 'r', tr: .05, col }); };
  /* 一小段说明（自己写的话） */ const para = (c, S, x, y, z, k, col = '#403a35') => S.forEach((s, i) => T(c, s, x, y + i * k, 'EB Garamond', z, { w: 500, tr: .02, col }));
  /* BIN 几那一家 */
  function bin(id, no, grape, o = {}) {
    const G = o.gold ? '#b5924c' : '#a19f9a';
    zhen(id, { w: 8.8, y: [2.9, 15.9], glass: PG, cap: PFC, fonts: PF, ...(o.gold ? { foil: G } : {}), bawo: o.bawo || 7, shuo: o.shuo, src: [...PSRC, ...(o.src || [])],
      draw(c, w, h, L) {
        const m = w / 2; cross(c, w, h); magill(c, m, 219, .93, G); sign(c, m - 2, 111, 240);
        T(c, 'BIN ' + no, m, 299, CAS, 56, { w: 700, tr: .02, col: BLK, fit: 250 }); T(c, typeof grape === 'function' ? grape(L) : grape, m, 330, CAS, 17, { tr: .12, col: BLK, fit: 250 });
        rule(c, m - 20, m + 20, 348, .9, o.gold ? G : RED); T(c, L.vin && 'VINTAGE ' + L.vin, m, 373, CAS, 14, { tr: .2, col: BLK }); para(c, o.say, m, 397, 9.6, 12); T(c, 'SOUTH AUSTRALIA', m, 457, CAS, 12.5, { tr: .24, col: BLK }); foot(c, w, h, L);
      } });
  }
  const PSRC = [['新浪博客：真假奔富 Bin407 对比（讲到签名底下那幅灰色图案、凹凸印）', 'https://blog.sina.com.cn/s/blog_a22083e60102xjpz.html'], ['新浪看点：奔富 407 怎么辨真伪（酒标约 130 毫米、酒封深红、城堡图案凸起、交叉网纹纸）', 'https://k.sina.cn/article_6404357587_17dbabdd3001002z9p.html']];
  const BSHUO = '白底、红色手写签名、签名底下的灰色酒庄线稿、BIN 几的大黑字、深红瓶帽、标有 13 厘米高，这些有把握；字体是找的近似的，酒庄线稿是照“城堡图案”四个字自己画的，中间那三行小字是自己写的、真标上有没有这一段是凭印象';
  bin('w-penfolds-389', '389', 'CABERNET SHIRAZ', { bawo: 7, shuo: BSHUO, say: ['First made in 1960. The backbone of Cabernet and the', 'generosity of Shiraz, matured in American oak hogsheads,', 'some of which held the previous vintage of Grange.'] });
  bin('w-penfolds-407', '407', 'CABERNET SAUVIGNON', { bawo: 7, shuo: BSHUO, say: ['First made in 1990. Cabernet Sauvignon drawn from', 'several South Australian regions and matured', 'in a mix of French and American oak.'] });
  bin('w-penfolds-707', '707', 'CABERNET SAUVIGNON', { gold: 1, say: ['First made in 1964. The Cabernet companion to Grange,', 'made only in the years when the fruit is good enough,', 'and matured in new American oak hogsheads.'], bawo: 6, shuo: BSHUO + '；707 用金色，是看到说高端几款有金色丝印才这么配的' });
  bin('w-penfolds-8', '8', 'SHIRAZ CABERNET', { bawo: 6, shuo: BSHUO, say: ['A classic Australian blend: ripe, supple Shiraz', 'with the firm line of Cabernet Sauvignon,', 'made to be enjoyed young or cellared.'] });
  bin('w-penfolds-28', '28', L => +L.vin && +L.vin < 2019 ? 'KALIMNA SHIRAZ' : 'SHIRAZ', { bawo: 7, say: ['First made in 1959 and named after the Kalimna vineyard', 'in the Barossa Valley. Today it is a warm-climate Shiraz', 'blended across South Australia.'], shuo: BSHUO + '；2019 年份起正标去掉 KALIMNA，这一点有报道，换到更早的年份会自动带上',
    src: [['InDaily：奔富那年的新酒评（讲到 2019 年份的 Bin 28 正标不再写 Kalimna）', 'https://www.indailysa.com.au/inreview/archive/2021/08/04/penfolds-reviews-whats-in-a-name']] });
  bin('w-penfolds-128', '128', 'COONAWARRA SHIRAZ', { bawo: 7, shuo: BSHUO, say: ['First made in 1962. Shiraz from the terra rossa soils', 'of Coonawarra: a cooler, more fragrant style,', 'matured in French oak hogsheads.'] });

  /* 葛兰许：金框、说明文字一段、装瓶年份 */
  zhen('w-penfolds-grange', { w: 8.8, y: [2.9, 15.9], glass: '#12140d', cap: PFC, foil: '#b08d3e', fonts: PF, bawo: 6,
    shuo: '白底、红签名、GRANGE 大字、BIN 95、正标上有一小段说明文字、写着采收年和装瓶年、红金两色带凸起的边框，这些有把握；金框的线数和各行的位置是猜的，说明文字是自己缩写的，装瓶年统一按采收后一年写',
    src: [['帝堡酒莊：Grange 真偽辨識（紙紋、紅金兩色、文字與邊框凸起、紅色封帽）', 'https://tbredwine.com/en/blogs/wine-knowledge/penfolds-grange-fake-authentication-guide-hk'], ['维基百科：Penfolds Grange', 'https://en.wikipedia.org/wiki/Penfolds_Grange']],
    draw(c, w, h, L) {
      const m = w / 2, G = '#b08d3e', g = 'EB Garamond'; cross(c, w, h, '#fcfaf4'); box(c, 11, 11, w - 22, h - 22, 2.2, G); box(c, 16, 16, w - 32, h - 32, .7, RED);
      sign(c, m - 2, 112, 224); T(c, 'GRANGE', m, 193, CAS, 56, { w: 400, tr: .05, col: BLK, fit: 254, sc: BLK, lw: .7 }); rule(c, 48, m - 46, 222, .9, G); rule(c, m + 46, w - 48, 222, .9, G); T(c, 'BIN 95', m, 229, CAS, 20, { w: 700, tr: .14, col: RED });
      T(c, 'SHIRAZ', m, 268, CAS, 22, { tr: .34, col: BLK }); if (L.vin) T(c, `VINTAGE ${L.vin}   BOTTLED ${+L.vin + 1}`, m, 294, CAS, 12.6, { tr: .14, col: BLK, fit: 270 });
      const S = ['Grange is made from premium Shiraz grapes', 'grown in the vineyards of South Australia', 'and matured in small oak casks.', 'Developed by Max Schubert from the 1951 vintage,', 'it rewards long cellaring. We recommend that', 'Grange always be decanted before serving.']; S.forEach((s, i) => T(c, s, m, 330 + i * 14.6, g, 11.8, { w: 500, tr: .015, col: '#37322d' }));
      rule(c, m - 30, m + 30, 424, .8, G); T(c, 'SOUTH AUSTRALIA', m, 448, CAS, 14, { tr: .24, col: BLK }); T(c, 'PENFOLDS WINES PTY LIMITED · MAGILL ESTATE', m, 474, g, 8, { w: 600, tr: .14, col: '#5c5751' }); T(c, '750ml', 42, 490, g, 8.8, { w: 600, a: 'l', col: '#5c5751' }); T(c, 'WINE OF AUSTRALIA', m, 490, g, 8, { w: 600, tr: .16, col: '#5c5751' }); T(c, '14.5% ALC/VOL', w - 42, 490, g, 8.2, { w: 600, a: 'r', col: '#5c5751' });
    } });

  /* RWT：三个字母最大，BIN 798 在它底下 */
  zhen('w-penfolds-rwt-798', { w: 8.8, y: [2.9, 15.9], glass: PG, cap: PFC, foil: '#b5924c', fonts: [...PF, 'Prata'], bawo: 6,
    shuo: 'RWT 三个字母最大、BIN 798 印在它底下（只看到搜索摘要，原文打不开）、红签名、白底、红瓶帽，这些有把握；字母的字体、颜色和金线是猜的',
    src: [['乐酒客：奔富 RWT 正式换标（原文打不开，只看到搜索摘要：RWT 字最大，BIN 798 在它底下）', 'https://www.lookvin.com/article/news/detail-36167.html']],
    draw(c, w, h, L) {
      const m = w / 2, G = '#b5924c'; cross(c, w, h); sign(c, m - 2, 108, 226); rule(c, 46, w - 46, 150, .9, G); puff(c, k => T(c, 'RWT', m, 257, 'Prata', 122, { tr: .02, col: k || '#33302e', fit: 256 }), .9, 'rgba(40,30,20,.2)'); rule(c, 46, w - 46, 281, .9, G);
      T(c, 'BIN 798', m, 326, CAS, 31, { w: 700, tr: .1, col: BLK }); T(c, 'BAROSSA VALLEY', m, 364, CAS, 17, { tr: .17, col: BLK, fit: 250 }); T(c, 'SHIRAZ', m, 388, CAS, 17, { tr: .26, col: BLK }); T(c, L.vin && 'VINTAGE ' + L.vin, m, 420, CAS, 14, { tr: .2, col: RED }); T(c, 'SOUTH AUSTRALIA', m, 456, CAS, 11.5, { tr: .24, col: BLK }); foot(c, w, h, L);
    } });

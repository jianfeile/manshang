  /* ==================== 红魔鬼 ====================
     黑标、金字、一张红色的魔鬼脸；标上方的玻璃上还压着一张同样的脸 */
  const DEV = {
    face: P('M0-33C10-34 20-30 24-21C27-13 27-3 24 6C21 15 14 23 7 29C4 32 2 33 0 33C-2 33-4 32-7 29C-14 23-21 15-24 6C-27-3-27-13-24-21C-20-30-10-34 0-33Z'),
    horn: P('M6-31C7-43 13-52 24-58C28-60 33-62 37-66C38-55 36-44 30-35C28-31 26-26 25-20C21-27 14-31 6-31Z'),
    ear: P('M24-13C30-20 38-24 47-25C46-16 41-7 34-1C30 2 27 4 24 5C26-1 26-7 24-13Z'),
    beard: P('M0 27C4 27 8 25 11 22C11 30 9 38 5 45C3 50 1 55 0 62C-1 55-3 50-5 45C-9 38-11 30-11 22C-8 25-4 27 0 27Z')
  };
  /* 魔鬼脸：角、尖耳朵、挑起来的眉毛、两撇翘胡子、一把山羊胡。R 皮肤 K 线 H 亮处 */
  function devil(c, x, y, s, R, K, H) {
    c.save(); c.translate(x, y); c.scale(s, s); const big = fine(c), f = n => c.fill(n);
    twice(c, () => { c.fillStyle = R; f(DEV.ear); f(DEV.horn); }); c.fillStyle = R; f(DEV.face); f(DEV.beard);
    twice(c, () => {
      /* 角上一圈圈的棱 */ if (big) { c.save(); c.clip(DEV.horn); for (let i = 0; i < 9; i++) { const t = i / 9; pen(c, [[mix(3, 28, t), mix(-31, -62, t), .3], [mix(15, 33, t), mix(-34, -58, t), 1], [mix(28, 40, t), mix(-24, -50, t), .3]], K, 1.3); } c.restore(); }
      /* 耳朵里 */ pen(c, [[28, -8, .3], [35, -13, 1], [42, -20, .3]], K, 2.6); pen(c, [[29, -1, .2], [34, -5, .8], [38, -10, .2]], K, 1.5);
      /* 脸边的影子：斜着排的刻线 */ if (big) cut(c, DEV.face, [-28, -34, 56, 68], (X, Y) => X < 0 ? 0 : cl(.95 * ss(13, 26, X + (Y > 6 ? (Y - 6) * .5 : 0)) + .4 * ss(-24, -34, Y)), { a: -.62, g: 1.65, ds: 1.2, col: K }); else { c.save(); c.clip(DEV.face); pen(c, [[25, -26, .3], [27, -4, 1], [16, 24, .4]], K, 5); c.restore(); }
      /* 眉毛 */ pen(c, [[2.6, -6.5, .5], [7, -11, 1.1], [14, -17, 1], [23, -20, .2]], K, 4.4); /* 眉心的皱 */ pen(c, [[1.6, -8, .5], [2.6, -14, 1], [1.4, -20, .2]], K, 1.5); pen(c, [[4.4, -15, .3], [9, -22, 1], [16, -25, .2]], K, 1.3);
      /* 眼睛 */ c.fillStyle = K; f(P('M4.4-4C8-9.5 14-11.5 20.5-10C18-4 11-1 4.4-4Z')); c.fillStyle = H; f(P('M6.6-4.6C9.6-8.4 14-9.8 18-9.2C16-5 11-3 6.6-4.6Z')); c.fillStyle = K; c.beginPath(); c.arc(12, -6.6, 2.1, 0, TAU); c.fill(); pen(c, [[6, -1.2, .2], [12, 0, 1], [19, -4.6, .2]], K, 1.2); pen(c, [[8, 1.6, .2], [13, 2.4, 1], [18, -1, .2]], K, .8);
      /* 鼻子 */ pen(c, [[2.4, -5, .4], [2.8, 3, .8], [6.6, 9.6, 1.2], [4, 12.4, .8], [0, 13.4, 1]], K, 1.7); c.fillStyle = K; f(P('M1.6 11.4C3 9.6 5 9.6 5.6 11C4.6 12.6 2.8 12.8 1.6 11.4Z'));
      /* 法令纹 */ pen(c, [[8, 7, .2], [13, 11, 1], [16, 18, .2]], K, 1.3); pen(c, [[19, 2, .2], [18, 9, 1], [20, 14, .1]], K, .9);
      /* 翘胡子 */ pen(c, [[0, 15.4, 1], [5, 15, 1.1], [11, 17.6, .8], [18, 15.4, .5], [21.6, 9.6, .12]], K, 4); /* 嘴 */ pen(c, [[0, 21.8, 1], [5, 21.4, .9], [10.6, 18.6, .2]], K, 1.9);
      /* 山羊胡 */ for (const [a, b, e] of big ? [[9.4, 25, 5], [7, 27, 3.6], [4.6, 28, 2.4], [2.3, 28.6, 1.2]] : [[8, 26, 4], [3.6, 28, 1.6]]) pen(c, [[a, b, .3], [a * .82, b + 11, 1], [e * .5, b + 22, .6], [e * .1, b + 31, .1]], K, big ? 1.5 : 2.4); pen(c, [[0, 25.6, .8], [3.4, 25.4, .8], [6.4, 24.4, .1]], K, 1.7);
      /* 亮处 */ if (big) { pen(c, [[7, 3, .2], [11, 5.6, 1], [15, 4, .2]], H, 1.2); pen(c, [[3, -25, .2], [8, -27, 1], [14, -26, .2]], H, 1); } });
    pen(c, [[0, -4, .3], [0, 4, 1], [0, 9, .4]], H, big ? 1.4 : 0); c.restore();
  }
  function casillero(id, grape, col, o = {}) {
    zhen(id, { w: 8.8, y: [3.6, 13.8], glass: '#141a10', cap: { col: '#8a1119', mat: 'satin' }, foil: '#c9a45c', fonts: ['Almendra:wght@700', 'Cinzel:wght@700'], bawo: o.bawo || 5, src: CSRC,
      shuo: '黑标、金字、红色的魔鬼脸、圆徽、Reserva 写得挺大、有干露的名字、标上方玻璃上压着一张魔鬼脸，这些有把握；酒名那种带哥特味的花体是凭印象；魔鬼脸是自己画的，跟真标的不一样，边框、各行位置' + (o.g || '和葡萄名那条的颜色') + '是猜的',
      more: [{ id: 'mo', w: 2.7, y: [14.7, 18.5], mat: 'emboss', back: '#1a1f12', draw(c, w, h) {
        /* 玻璃上压出来的脸：先铺一层薄薄的亮，再一深一浅错开半分描两遍线 */ const x = w / 2, y = h / 2 + 2, N = 'rgba(0,0,0,0)', S = '#cfe0b8'; c.clearRect(0, 0, w, h); devil(c, x, y, 1.08, S, S, S); c.globalCompositeOperation = 'destination-in'; c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'source-over'; devil(c, x + .8, y + .8, 1.08, N, 'rgba(4,8,2,.55)', N); devil(c, x - .5, y - .5, 1.08, N, 'rgba(226,242,206,.3)', N);
      } }],
      draw(c, w, h, L) {
        const m = w / 2, G = '#d3ae66', K = '#100d0c', C = '#f0dcae'; c.fillStyle = K; c.fillRect(0, 0, w, h);
        /* 暗纹：地窖的铁栅栏 */ if (fine(c)) { c.save(); c.globalAlpha = .5; c.strokeStyle = '#2b221d'; c.lineWidth = 1; c.beginPath(); for (let x = 22; x < w; x += 25) { c.moveTo(x, 0); c.lineTo(x, h); } for (let y = 30; y < h; y += 50) for (let x = 22; x < w; x += 25) { c.moveTo(x + 9, y); c.arc(x + 4.5, y, 4.5, 0, TAU * .8); c.moveTo(x - 9, y); c.arc(x - 4.5, y, 4.5, PI, PI + TAU * .8); c.moveTo(x, y - 9); c.lineTo(x + 3, y - 14); c.lineTo(x, y - 20); c.lineTo(x - 3, y - 14); c.closePath(); } c.stroke(); c.restore(); }
        const gd = c.createLinearGradient(0, 0, w, h); gd.addColorStop(0, '#e9cd8e'); gd.addColorStop(.5, G); gd.addColorStop(1, '#a98440'); box(c, 10, 10, w - 20, h - 20, 1.7, gd); box(c, 14.5, 14.5, w - 29, h - 29, .6, gd);
        /* 圆徽 */ const Y = 83; c.fillStyle = K; c.beginPath(); c.arc(m, Y, 64, 0, TAU); c.fill(); if (fine(c)) { c.strokeStyle = gd; c.lineWidth = .55; c.beginPath(); for (let i = 0; i < 120; i++) { const a = i / 120 * TAU, r = i % 2 ? 54.6 : 52.4; c.moveTo(m + cos(a) * r, Y + sin(a) * r); c.lineTo(m + cos(a) * 57.4, Y + sin(a) * 57.4); } c.stroke(); } for (const [r, q] of [[59.6, 2], [51.4, .8]]) { c.beginPath(); c.arc(m, Y, r, 0, TAU); c.lineWidth = q; c.strokeStyle = gd; c.stroke(); }
        const rg = c.createRadialGradient(-10, -18, 4, 0, 0, 66); rg.addColorStop(0, '#ea2f2a'); rg.addColorStop(1, '#a30f17'); c.save(); c.beginPath(); c.arc(m, Y, 51, 0, TAU); c.clip(); devil(c, m, Y + 3.4, .69, rg, K, '#ffd9a0'); c.restore();
        for (const d of [-1, 1]) { rule(c, d < 0 ? m - 144 : m + 68, d < 0 ? m - 68 : m + 144, Y, .9, G); c.save(); c.translate(m + d * 106, Y); c.rotate(PI / 4); c.fillStyle = G; c.fillRect(-3, -3, 6, 6); c.restore(); T(c, d < 0 ? 'CONCHA' : 'Y TORO', m + d * 106, Y - 9, 'Cinzel', 10, { w: 600, tr: .16, col: G }); T(c, d < 0 ? 'FUNDADA' : 'EN 1883', m + d * 106, Y + 17, 'Cinzel', 7.4, { w: 500, tr: .16, col: G }); }
        T(c, 'Casillero', m - 15, 206, 'Almendra', 63, { w: 700, col: C, fit: 226, tr: .005 }); T(c, 'del Diablo', m + 12, 256, 'Almendra', 58, { w: 700, col: C, fit: 240, tr: .005 });
        T(c, 'RESERVA', m, 288, 'Cinzel', 18.5, { w: 600, tr: .42, col: G }); for (const d of [-1, 1]) rule(c, m + (d < 0 ? -136 : 82), m + (d < 0 ? -82 : 136), 281.6, .9, G);
        c.fillStyle = col; c.fillRect(17.5, 302, w - 35, 34); rule(c, 17.5, w - 17.5, 302, 1, G); rule(c, 17.5, w - 17.5, 336, 1, G); T(c, grape, m, 325, 'Cinzel', 17, { w: 700, tr: .11, col: '#fff3d8', fit: 246 });
        T(c, L.vin, m, 357, 'Cinzel', 15, { w: 600, tr: .2, col: C }); T(c, L.vin ? 'VALLE CENTRAL · CHILE' : 'CHILE', m, 373, 'Cinzel', 8.4, { w: 600, tr: .2, col: G }); T(c, 'PRODUCED AND BOTTLED BY VIÑA CONCHA Y TORO S.A.', m, 386, 'Cinzel', 5.6, { w: 500, tr: .12, col: '#b39154' });
      } });
  }
  const CSRC = [['Drinks International：红魔鬼换新标（原文打不开，只看到搜索摘要：Reserva 放大、新圆徽、瓶封花体字）', 'https://drinksint.com/concha-y-toro-launches-new-casillero-del-diablo-label/'], ['The Birch Beat：讲到标上方玻璃里压着的魔鬼脸', 'http://thebirchbeat.blogspot.com/2014/10/diving-into-devils-cellar-for-halloween.html'], ['Bargain Booze：红魔鬼各款（配图文字写着黑标、红魔鬼标志、金字）', 'https://www.bargainbooze.co.uk/brand/casillero-del-diablo/']];
  casillero('w-casillero-cabernet', 'CABERNET SAUVIGNON', '#8f141c', { g: '' });
  casillero('w-casillero-carmenere', 'CARMENERE', '#5a1338', { bawo: 4 });
  casillero('w-casillero-merlot', 'MERLOT', '#3c1a4c', { bawo: 4 });
  casillero('w-casillero-shiraz', 'SHIRAZ', '#6b2a10', { bawo: 4 });


  /* ---------- 嘉雅：上半截黑，四个白色大字；下半截白，写村名 ---------- */
  TAG.zhen('w-gaja-barbaresco', {
    w: 9.2, y: [3.4, 12.4], glass: '#2a3218', cap: { col: '#161514', mat: 'satin' }, back: '#ebe8df', fonts: ['Bodoni Moda:wght@500;700'],
    draw(c, w, h, L, U) {
      const ink = '#161514', x = w / 2, k = h * .5; U.paper(c, w, h, '#fbf9f2', .5); c.fillStyle = ink; c.fillRect(0, 0, w, k);
      /* 四个字母一个个摆，让 A、J、A 之间的空一样宽 */
      c.font = '700 103px "Bodoni Moda",Georgia,serif'; c.fillStyle = '#fbf9f2'; c.textAlign = 'left'; { const g = [...'GAJA'], gap = [4, 4, 4], ws = g.map(q => c.measureText(q).width), W = ws.reduce((a, b) => a + b, 0) + 12; let q = x - W / 2; g.forEach((l, i) => { c.fillText(l, q, k * .5 + 36); q += ws[i] + (gap[i] || 0); }); }
      tx(c, 'BARBARESCO', x, k + 50, 'Bodoni Moda', 34, { w: 500, tr: .13, col: ink, fit: w - 60 });
      U.t(c, 'DENOMINAZIONE DI ORIGINE CONTROLLATA E GARANTITA', x, k + 68, 'gar', 9, { w: 600, tr: .13, col: ink, fit: w - 60 });
      U.t(c, L.vin, x, k + 108, 'gar', 30, { w: 500, tr: .12, col: ink });
      U.t(c, 'IMBOTTIGLIATO ALL’ORIGINE DAL VITICOLTORE GAJA', x, h - 31, 'gar', 7.8, { w: 600, tr: .15, col: ink }); U.t(c, 'BARBARESCO · ITALIA', x, h - 20, 'gar', 7.8, { w: 600, tr: .15, col: ink }); U.t(c, '750 ml ℮', 26, h - 20, 'gar', 8, { w: 600, a: 'l', col: ink }); U.t(c, '14% vol', w - 26, h - 20, 'gar', 8, { w: 600, a: 'r', col: ink });
    },
    bawo: 6,
    shuo: '只有黑白两色、没有图案、黑底上白色大字 GAJA，有把握。黑白各占多少、底下几行字的大小和次序，是猜的。',
    src: [['美国商标登记 79111442（GAJA）', 'https://www.trademarkelite.com/trademark/trademark-detail/79111442/GAJA'], ['Decanter：嘉雅一家', 'https://www.decanter.com/interviews/gaja-family-portrait-interview-434980/']],
  });

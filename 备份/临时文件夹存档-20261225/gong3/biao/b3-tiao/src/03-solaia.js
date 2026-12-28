  /* ---------- 索拉雅：一张侯爵名片的样子：家徽、花体的家名，当中压着 SOLAIA 六个大字 ---------- */
  TAG.zhen('w-solaia', {
    w: 9.2, y: [4.8, 13.6], glass: '#1f2c18', cap: { col: '#1b1916', mat: 'satin' }, foil: '#c39a3f', back: '#ece8dd', fonts: ['Libre Caslon Display'],
    draw(c, w, h, L, U) {
      const ink = '#1c1a1c', x = w / 2, au = '#c39a3f'; U.paper(c, w, h, '#fbf9f2', .4);
      antinori(c, x, 41, 40, ink, au, '#24396f');
      U.t(c, 'Marchesi Antinori', x, 137, 'scr', 25, { col: ink });
      tx(c, 'SOLAIA', x + 6, 208, 'Libre Caslon Display', 74, { tr: .13, col: ink, fit: w - 54 });
      if (L.vin) { U.rule(c, x - 122, x - 36, 232, .7, au); U.rule(c, x + 36, x + 122, 232, .7, au); U.t(c, L.vin, x, 239, 'gar', 23, { w: 500, tr: .1, col: ink }); } else U.rule(c, x - 122, x + 122, 232, .7, au);
      U.t(c, 'TOSCANA', x, 275, 'gar', 13, { w: 600, tr: .3, col: ink }); U.t(c, 'INDICAZIONE GEOGRAFICA TIPICA', x, 287, 'gar', 8.6, { w: 600, tr: .19, col: ink });
      U.t(c, 'IMBOTTIGLIATO DA MARCHESI ANTINORI · FIRENZE · ITALIA', x, h - 30, 'gar', 7.6, { w: 600, tr: .13, col: ink }); U.t(c, '750 ml ℮', 26, h - 16, 'gar', 8, { w: 600, a: 'l', col: ink }); U.t(c, '14% vol', w - 26, h - 16, 'gar', 8, { w: 600, a: 'r', col: ink });
    },
    bawo: 3,
    shuo: '只查到一句来历：当年拿安东尼侯爵的名片贴在瓶上，再印上 Solaia，就成了酒标。所以照一张名片来排。家徽在不在、字体、先后次序、颜色、黑瓶帽，都是猜的。',
    src: [['The Buyer：索拉雅', 'https://the-buyer.net/wine/solaia-2109-dean-antinori-tasting'], ['Italian Wine Review：索拉雅', 'https://italianwinereview.blogspot.com/search/label/Solaia']],
  });


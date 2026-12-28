(() => {
  const A = ART, T = A.t;
  A.add('gin-main', 410, 410, (c, w, h) => {
    A.fill(c, '#e9efe6', 0, 0, w, h); const r = A.rnd(5); for (let i = 0; i < 170; i++) { const e = r() * 4 | 0, k = r(), d = 6 + r() * 20, x = e < 2 ? k * w : e === 2 ? d : w - d, y = e === 0 ? d : e === 1 ? h - d : k * h; A.leaf(c, x, y, 10 + r() * 11, r() * 360, r() > .35 ? '#2d7a45' : '#7fae58'); if (r() > .75) A.circle(c, x, y, 3.2, { col: '#c8463a' }); }
    A.box(c, 34, 34, w - 68, h - 68, { col: '#f6f7f2', st: 2.5, stc: '#1c5a35' }); A.box(c, 41, 41, w - 82, h - 82, { st: 1, stc: '#1c5a35' });
    A.shield(c, w / 2, 86, 30, 34, { col: '#8d9490' }); A.crown(c, w / 2, 62, 24, '#8d9490'); A.leaf(c, w / 2 - 20, 92, 26, 200, '#8d9490'); A.leaf(c, w / 2 + 20, 92, 26, -20, '#8d9490'); T(c, 'WARRANTED', 104, 86, { s: 9, tr: 1, col: '#69736d', f: 'Didot' }); T(c, 'CORRECT', w - 104, 86, { s: 9, tr: 1, col: '#69736d', f: 'Didot' });
    T(c, 'Tanqueray', w / 2, 168, { f: 'Snell Roundhand', s: 78, w: 700, col: '#1b2420', fit: 318, rot: -5, st: 1.2 });
    T(c, 'LONDON', w / 2, 230, { f: 'Futura', s: 40, w: 500, col: '#17633a', tr: 9, fit: 230 }); T(c, 'DRY GIN', w / 2, 278, { f: 'Futura', s: 40, w: 500, col: '#17633a', tr: 9, fit: 230 });
    T(c, 'ESTᴰ 1830', w / 2, 309, { f: 'Futura', s: 15, w: 500, col: '#b3292b', tr: 3 }); T(c, 'SIGNATURE RECIPE', w / 2, 334, { f: 'Futura', s: 13, col: '#33423a', tr: 3 }); A.tiny(c, 96, 346, w - 192, 2, { s: 5 });
  });
  A.add('gin-base', 410, 112, (c, w, h) => { A.fill(c, A.grad(c, 0, 0, w, 0, [[0, '#a9acab'], [.35, '#d2d4d3'], [.7, '#b9bcbb'], [1, '#9da09f']]), 0, 0, w, h); T(c, 'Chas. Tanqueray', w / 2, 42, { f: 'Savoye LET', s: 38, col: '#202825' }); A.line(c, 60, 52, w - 60, 52, 1, '#4c5450'); T(c, 'CHARLES TANQUERAY & Cº', w / 2, 76, { f: 'Futura', s: 17, tr: 2, w: 500, col: '#1d2522' }); T(c, '70cl e 43,1% vol', w / 2, 100, { f: 'Futura', s: 14, col: '#1d2522', tr: 1 }); });
  A.add('gin-back', 200, 280, (c, w, h) => { A.fill(c, '#e6e9e2', 0, 0, w, h); A.tiny(c, 20, 40, w - 40, 14); });
  A.add('vodka-print', 420, 670, (c, w, h) => {
    const B = '#1b2f8f'; T(c, 'ABSOLUT', w / 2, 110, { f: 'Futura', w: 800, s: 100, col: B, fit: 352, fill: 352 }); T(c, 'VODKA', w / 2, 212, { f: 'Futura', w: 800, s: 100, col: B, fill: 288 });
    T(c, 'Swedish Vodka', w / 2, 280, { f: 'Snell Roundhand', s: 50, w: 700, col: '#1d2a52', fit: 330 }); A.tiny(c, 100, 318, 220, 3, { s: 6, col: '#6a7488', op: .5 });
    A.box(c, 26, 420, w - 52, 104, { col: 'rgba(188,193,198,.92)' }); T(c, '40% ALC./VOL.', w / 2, 456, { f: 'Futura', s: 20, w: 500, tr: 3, col: '#2a3350' }); T(c, 'IMPORTED', w / 2, 482, { f: 'Futura', s: 17, w: 700, tr: 3, col: B }); A.tiny(c, 60, 494, w - 120, 2, { s: 5, col: '#2a3350' });
    T(c, 'COUNTRY OF SWEDEN', w / 2, 600, { f: 'Futura', s: 25, tr: 5, col: 'rgba(210,222,226,.85)', fit: 360 });
  });
  A.add('vodka-seal', 160, 145, (c, w, h) => { A.circle(c, w / 2, h / 2, 60, { ry: 56, st: 7, stc: '#fff' }); A.circle(c, w / 2, h / 2 - 14, 18, { col: '#fff' }); A.poly(c, [[44, 112], [58, 84], [102, 84], [116, 112]], { col: '#fff' }); });
  const G = '#c8a24a';
  A.add('scotch-main', 1320, 430, (c, w, h) => {
    A.fill(c, '#15130f', 0, 0, w, h); A.fill(c, G, 0, 10, w, 7); A.fill(c, G, 0, h - 17, w, 7); A.fill(c, G, 0, 24, w, 2); A.fill(c, G, 0, h - 26, w, 2); const x = w / 2;
    T(c, 'JOHNNIE WALKER', x, 112, { f: 'Copperplate', s: 52, col: G, tr: 5, fit: 540, sh: [0, 0, G] }); T(c, 'BLACK LABEL', x, 214, { f: 'Copperplate', w: 700, s: 98, col: '#e2c376', tr: 4, fit: 620 }); T(c, 'Blended Scotch Whisky', x, 288, { f: 'Snell Roundhand', w: 700, s: 58, col: G, fit: 560 }); A.line(c, x - 290, 312, x + 290, 312, 2, G); T(c, 'PRODUCT OF SCOTLAND · DISTILLED, BLENDED AND BOTTLED', x, 344, { f: 'Copperplate', s: 20, col: G, tr: 2, fit: 580 }); T(c, 'AGED 12 YEARS', x, 380, { f: 'Copperplate', s: 26, col: G, tr: 6 });
  });
  /* 行走的绅士：自己画的剪影 */
  A.add('scotch-man', 260, 400, (c, w, h) => { const p = d => A.path(c, d, { col: G }), q = (d, k) => A.path(c, d, { st: k, stc: G }); p('M112 30 L160 24 L163 58 L116 64 Z M102 66 L176 54 L177 62 L104 74 Z'); p('M124 74 C120 92 128 104 142 104 C156 102 160 88 156 70 Z'); p('M112 108 C88 122 82 160 92 196 C82 226 66 250 58 268 L96 262 C112 246 124 230 134 214 C146 232 158 246 166 258 L188 236 C172 218 168 200 168 180 C176 154 172 122 154 106 Z'); q('M84 262 C78 296 62 326 40 352 L62 366', 22); q('M150 226 C176 262 192 296 200 344 L232 350', 22); q('M100 126 C74 146 62 172 78 196', 17); q('M160 122 C188 138 204 150 214 138', 16); q('M214 138 L196 350', 5); });
  A.add('scotch-12', 430, 170, (c, w, h) => { A.fill(c, '#15130f', 0, 34, w, 102); A.fill(c, G, 0, 40, w, 3); A.fill(c, G, 0, 127, w, 3); A.box(c, w / 2 - 52, 8, 104, 154, { col: '#15130f', st: 5, stc: G, r: 14 }); T(c, '12', w / 2, 118, { f: 'Copperplate', w: 700, s: 92, col: '#e2c376' }); T(c, 'AGED', 82, 98, { f: 'Copperplate', s: 34, col: G, tr: 3 }); T(c, 'YEARS', w - 82, 98, { f: 'Copperplate', s: 34, col: G, tr: 3 }); });
  A.add('campari-main', 430, 516, (c, w, h) => {
    A.fill(c, '#d8e3dc', 0, 150, w, h - 150); A.box(c, 34, 150, w - 68, h - 156, { col: '#cfe0da', st: 5, stc: '#1b2a4c' }); A.box(c, 44, 160, w - 88, h - 176, { st: 2, stc: '#b5232a' }); A.fill(c, '#1b2a4c', 0, 0, w, 156); A.fill(c, '#c5a04c', 0, 8, w, 5); A.fill(c, '#c5a04c', 0, 143, w, 5);
    T(c, 'CAMPARI', w / 2, 116, { f: 'Avenir Next Condensed', w: 900, s: 122, col: '#f5f3ea', fill: 398 }); T(c, 'BITTER CAMPARI', w / 2, 198, { f: 'Futura', s: 20, tr: 4, col: '#1b2a4c' });
    T(c, 'Milano', w / 2, 276, { f: 'Snell Roundhand', s: 78, w: 700, col: '#1b2a4c' }); T(c, 'dal 1860', w / 2, 310, { f: 'Bodoni 72', i: 1, s: 24, col: '#b5232a' }); A.medal(c, w / 2, 376, 48, '#e6ece6', '#1b2a4c'); A.shield(c, w / 2, 378, 34, 40, { col: '#b5232a', st: 2, stc: '#1b2a4c' }); A.fill(c, '#e6ece6', w / 2 - 3, 360, 6, 36); A.fill(c, '#e6ece6', w / 2 - 15, 372, 30, 6); T(c, 'DAVIDE CAMPARI-MILANO', w / 2, 458, { f: 'Futura', s: 18, tr: 2, col: '#1b2a4c', w: 500 }); A.tiny(c, 80, 470, w - 160, 2, { s: 5, col: '#1b2a4c' });
  });
  A.add('triple-main', 420, 600, (c, w, h) => {
    const R = '#b9252b', Y = '#c98f3a'; A.poly(c, [[70, 60], [w - 70, 10], [w - 70, h], [70, h]], { col: '#efe6d3' }); A.line(c, 78, 200, 78, h - 8, 3, Y); A.line(c, w - 78, 160, w - 78, h - 8, 3, Y);
    T(c, 'LIQUEUR', w / 2, 74, { f: 'Futura', s: 18, tr: 4, col: R, w: 500, rot: -6 });
    c.save(); c.translate(w / 2, 158); c.transform(1, -.20, 0, 1, 0, 0); A.poly(c, [[-206, -56], [206, -66], [206, 60], [-206, 70]], { col: Y }); A.poly(c, [[-206, -46], [206, -56], [206, 50], [-206, 60]], { col: '#221510' }); A.poly(c, [[-206, -62], [40, -74], [206, -84], [206, -66], [-206, -54]], { col: R }); T(c, 'COINTREAU', 0, 42, { f: 'Avenir Next Condensed', w: 800, s: 104, col: '#e5ae52', fill: 384, sh: [4, 4, '#000'] }); c.restore();
    T(c, "L'UNIQUE", w / 2, 268, { f: 'Futura', s: 20, w: 700, tr: 5, col: R }); ['UNE HARMONIE', 'SUBTILE ET NATURELLE', 'DES ÉCORCES', "D'ORANGES", 'DOUCES ET AMÈRES'].forEach((s, i) => T(c, s, w / 2, 312 + i * 28, { f: 'Cochin', s: 19, tr: 2, col: '#3c2a1e', w: 700 })); A.line(c, 100, 440, w - 100, 440, 1.5, Y); T(c, 'MAISON FONDÉE EN 1849', w / 2, 462, { f: 'Futura', s: 12, tr: 2, col: '#3c2a1e' }); T(c, 'E. Cointreau', w / 2, 505, { f: 'Savoye LET', s: 52, col: '#8c5a1c' }); T(c, 'ANGERS · FRANCE', w / 2, 548, { f: 'Futura', s: 15, tr: 3, col: '#3c2a1e' }); T(c, '40% vol', 116, 580, { f: 'Futura', s: 16, col: '#3c2a1e' }); T(c, 'e 0,70L', w - 116, 580, { f: 'Futura', s: 16, col: '#3c2a1e' }); A.fill(c, R, w / 2 - 22, 586, 44, 14);
  });
  A.add('triple-back', 200, 300, (c, w, h) => { A.fill(c, '#efe6d3', 0, 0, w, h); A.tiny(c, 20, 40, w - 40, 16); });
  A.add('triple-ribbon', 60, 230, (c, w, h) => { A.fill(c, '#b9252b', 0, 0, w, h); A.fill(c, '#d5454a', 6, 0, 3, h); A.fill(c, '#d5454a', w - 9, 0, 3, h); });
  A.add('triple-seal', 210, 160, (c, w, h) => { A.circle(c, w / 2, h / 2, 100, { ry: 74, col: '#c98f3a' }); A.circle(c, w / 2, h / 2, 88, { ry: 62, col: '#f0e2c2', st: 4, stc: '#7d4a16' }); T(c, '1849', w / 2, h / 2 + 20, { f: 'Bodoni 72', i: 1, w: 700, s: 62, col: '#5b3210' }); });
  A.add('triple-neck', 1000, 110, (c, w, h) => { A.fill(c, '#c98f3a', 0, 0, w, h); A.fill(c, '#7d3b14', 0, 8, w, 5); A.fill(c, '#7d3b14', 0, h - 13, w, 5); for (let i = 0; i < 3; i++) T(c, 'AUX QUATRE COINS DU MONDE ·', w * (i / 3 + 1 / 6 + 1 / 3) % w || 0, 70, { f: 'Futura', s: 36, w: 700, col: '#5b2a0c', fit: 320 }); });
})();

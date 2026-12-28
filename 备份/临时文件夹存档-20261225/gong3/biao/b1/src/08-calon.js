
  /* ================= 凯隆世家 ================= 一颗大红心，酒庄的名字写在心里头 */
  TAG.zhen('w-calon-segur', {
    w: 9.2, y: [4.2, 14.2], glass: '#1d2a14', cap: { col: '#7a1524', mat: 'satin' }, fonts: ['Old Standard TT:wght@400;700', 'Libre Caslon Display'],
    draw(c, w, h, L, U) {
      const bg = '#fbf6ea', ink = '#2a201c', red = '#a01c2c', m = w / 2; U.paper(c, w, h, bg, .8); U.frame(c, 10, 10, w - 20, h - 20, 1, '#8c7a63'); U.frame(c, 13.4, 13.4, w - 26.8, h - 26.8, .45, '#8c7a63');
      /* 心：宽宽的，弯得缓；外圈一笔有粗有细，里头再衬一道细线 */
      const H = a => { const f = (d, [x, y]) => `${m + d * x + (a.dx || 0)} ${y}`, k = d => `C${f(d, a.p[1])} ${f(d, a.p[2])} ${f(d, a.p[3])}C${f(d, a.p[4])} ${f(d, a.p[5])} ${f(d, a.p[6])}C${f(d, a.p[7])} ${f(d, a.p[8])} ${f(d, a.p[9])}`, b_ = `C${f(-1, a.p[8])} ${f(-1, a.p[7])} ${f(-1, a.p[6])}C${f(-1, a.p[5])} ${f(-1, a.p[4])} ${f(-1, a.p[3])}C${f(-1, a.p[2])} ${f(-1, a.p[1])} ${f(-1, a.p[0])}`; return new Path2D(`M${f(1, a.p[0])}${k(1)}${b_}Z`); };
      const o1 = H({ p: [[0, 72], [18, 44], [54, 29], [90, 30], [134, 32], [158, 66], [154, 106], [147, 164], [74, 212], [0, 268]] }), i1 = H({ dx: -1.6, p: [[0, 83], [18, 55], [52, 39.6], [88, 40.2], [126, 41.8], [147.6, 72], [144.2, 107], [137.6, 159], [70, 203], [0, 255.6]] }), i2 = H({ dx: -1.2, p: [[0, 93], [18, 64], [51, 47.4], [87, 48], [120, 49.4], [139.4, 76], [136, 107], [130, 154], [66, 195], [0, 244]] }), ring = new Path2D(); ring.addPath(o1); ring.addPath(i1); c.fillStyle = red; c.fill(ring, 'evenodd'); c.lineWidth = .8; c.strokeStyle = red; c.stroke(i2);
      /* 贴着边的细排线，像刻出来的 */
      c.save(); c.clip(i2); tone(c, null, [m - 150, 30, m + 150, 256], (x, y) => { const u = (x - m) / 142, v = (y - 126) / 118; return cl(ss(.78, 1.08, hypot(u * .94, v * .8) + u * .12 + v * .10)) * .62; }, { st: 1.9, ds: 2.4, a: -.75, col: red }); c.restore();
      T(c, 'CHÂTEAU', m - 1, 112, CS, 20, { tr: .3, col: ink }); T(c, 'CALON-SÉGUR', m - 1, 152, CS, 42, { fit: 206, tr: .01, col: ink, st: [.8, ink] }); U.rule(c, m - 62, m - 10, 167, .6, red); U.rule(c, m + 8, m + 60, 167, .6, red); c.fillStyle = red; c.fill(new Path2D(`M${m - 1} 171.6C${m - 8} 166.4 ${m - 5.6} 161 ${m - 1} 164.8C${m + 3.6} 161 ${m + 6} 166.4 ${m - 1} 171.6Z`)); T(c, 'SAINT-ESTÈPHE', m - 1, 188, OS, 12, { tr: .2, col: ink });
      T(c, 'GRAND CRU CLASSÉ EN 1855', m, 303, CS, 16, { tr: .17, col: ink }); T(c, L.vin, m, 336, CS, 29, { tr: .1, col: red }); T(c, 'APPELLATION SAINT-ESTÈPHE CONTRÔLÉE', m, 355, OS, 7.8, { tr: .13, col: ink }); T(c, 'MIS EN BOUTEILLE AU CHÂTEAU', m, 369, OS, 7.8, { tr: .15, col: ink }); T(c, 'PRODUCT OF FRANCE', 24, 382, OS, 5.2, { a: 'l', tr: .06, col: ink }); T(c, '750 ml', w - 24, 382, OS, 5.6, { a: 'r', col: ink });
    },
    bawo: 6, shuo: '有把握：标正中一颗宽宽的、弯得缓的心，酒庄的名字写在心里。心是红的只有一处文字提到。猜的：心的粗细和里头的细线、底色、年份在哪儿、细框、瓶帽',
    src: [['凯隆世家官网讲这颗心', 'https://calon-segur.fr/?p=640'], ['英文维基：凯隆世家', 'https://en.wikipedia.org/wiki/Ch%C3%A2teau_Calon-S%C3%A9gur'], ['Firstleaf', 'https://www.firstleaf.com/a/wine-directory/wineries-and-brands/chateau-calon-segur']],
  });

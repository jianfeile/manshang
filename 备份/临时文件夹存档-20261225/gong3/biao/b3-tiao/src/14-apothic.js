
  /* ---------- 亚皮思红：黑底，一个花体大 A，四面红色卷草缠着；底下白字 APOTHIC、红字 RED，再往下另贴一条窄标 ---------- */
  /* 一根弯得越来越紧的线（回旋曲线）：从正中往两头走，k(s) 是弯多少。两头自己卷成涡，铁艺和花体字都是这么弯的 */
  const clo = (x, y, a, L, k, n = 60) => { const go = d => { let X = x, Y = y, A = a, o = []; const ds = L / 2 / n; for (let i = 1; i <= n; i++) { const s = d * (i - .5) / n; A += d * k(s) * ds; X += d * cos(A) * ds; Y += d * sin(A) * ds; o.push([X, Y]); } return o; }; return [...go(-1).reverse(), [x, y], ...go(1)]; };
  function juancao(c, x, y, a, L, q, col, w, lf = 1) {
    /* q：[左头, 右头] 各转过多少弧度，正负是往哪边卷；一正一负是 S 形，同号是 C 形 */
    const p = clo(x, y, a, L, s => (s < 0 ? q[0] : q[1]) * (.16 + 2.69 * pow(abs(s), 2.2)) * 2 / L, 90), n = p.length - 1; brush(c, p, t => w * (.12 + .88 * pow(sin(PI * t), .8)), col); for (const e of [p[0], p[n]]) { c.beginPath(); c.arc(e[0], e[1], w * .82, 0, T2); c.fillStyle = col; c.fill(); }
    /* 叶子：贴着茎往外翻 */
    if (lf) for (const [t, m] of [[.14, 1], [.22, 1], [.31, 1], [.41, -1], [.59, -1], [.69, 1], [.78, 1], [.86, 1]]) { const i = round(t * n), A = p[i], B = p[i + 1], dx = B[0] - A[0], dy = B[1] - A[1], l = hypot(dx, dy), tx0 = dx / l * (t < .5 ? -1 : 1), ty0 = dy / l * (t < .5 ? -1 : 1), sd = -(t < .5 ? q[0] : -q[1]) > 0 ? 1 : -1, ox = -dy / l * sd * m, oy = dx / l * sd * m, z = w * (m > 0 ? 3.1 : 2.2) * lf; brush(c, bz(A, [A[0] + ox * z * .5 + tx0 * z * .1, A[1] + oy * z * .5 + ty0 * z * .1], [A[0] + ox * z * .95 + tx0 * z * .5, A[1] + oy * z * .95 + ty0 * z * .5], [A[0] + ox * z * .62 + tx0 * z * 1.5, A[1] + oy * z * .62 + ty0 * z * 1.5], 10), v => w * .74 * sin(PI * (.16 + v * .83)), col); }
  }
  function huaA(c, col, hi, bg) {
    /* 大写 A：左边一笔从左下的涡里起，细着上去；右边一笔从左上的涡里起，过顶、变粗、下来再往右卷；中间一道波浪 */
    const ES = (x, y, r, a0, turn, n = 26) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, R = r * (.2 + .8 * t), a = a0 + turn * t; o.push([x + cos(a) * R, y + sin(a) * R]); } return o; };
    /* 按长度匀着取点，粗细才好控制 */
    const even = (p, n) => { const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const o = []; for (let j = 0, i = 1; j <= n; j++) { const d = j / n * L[L.length - 1]; while (i < L.length - 1 && L[i] < d) i++; const f = (d - L[i - 1]) / (L[i] - L[i - 1] || 1); o.push([Q(p[i - 1][0], p[i][0], f), Q(p[i - 1][1], p[i][1], f)]); } return o; };
    const l = even([...ES(-78, 66, 15.5, 0, -1.5 * PI, 60), ...bz([-78, 81.5], [-58, 81], [-46, 44], [-35, 6], 30), ...bz([-35, 6], [-25, -28], [-15, -60], [-5, -94], 30)], 130), tail = []; for (let i = 0; i <= 60; i++) { const t = i / 60, q = 17.5 * (1 - .8 * t), a = PI * .9 - PI * 2 * t; tail.push([72.5 + cos(a) * q + 4 * t, 67 + sin(a) * q]); }
    const r = even([...ES(-40, -104, 16, PI * .2, PI * 1.3, 60), ...bz([-40, -120], [-16, -120], [-6, -104], [4, -76], 30), ...bz([4, -76], [20, -26], [37, 26], tail[0], 40), ...tail], 180), bar = even([...ES(-58, 12, 8, PI * .6, PI * .95, 20), ...bz([-56, 4.2], [-40, 4], [-32, 24], [-12, 13], 30), ...bz([-12, 13], [4, 4], [18, 14], [42, 20], 30), ...bz([42, 20], [60, 22], [62, 4], [50, 3], 20)], 90);
    const fl = t => 1.7 + 5 * pow(sin(PI * K(.06 + t * .8)), 1.1), fr = t => 1.8 + 4.6 * S(.02, .22, t) + 7.2 * Math.exp(-pow((t - .53) / .19, 2)) - 3.6 * S(.8, 1, t), fb = t => 1 + 3 * sin(PI * t);
    const all = (k, g) => { brush(c, l, t => fl(t) + k, g); brush(c, r, t => fr(t) + k, g); brush(c, bar, t => fb(t) + k, g); for (const [q, z] of [[l[0], 3.6], [r[0], 3.6], [r[r.length - 1], 3.8], [bar[0], 2.3], [bar[bar.length - 1], 2.3]]) { c.beginPath(); c.arc(q[0], q[1], z + k, 0, T2); c.fillStyle = g; c.fill(); } };
    all(5, bg); all(0, col);
    /* 笔画里头刻的亮线、粗笔上一串小菱形 */
    const cutl = (p, a, b, w, dx = 0) => brush(c, p.slice(round(a * (p.length - 1)), round(b * (p.length - 1))).map(q => [q[0] + dx, q[1]]), t => w * sin(PI * (.04 + t * .92)), hi); cutl(l, .08, .95, 1); cutl(r, .05, .33, 1.05); cutl(r, .32, .76, 1.15, -4.6); cutl(r, .79, .97, 1.05); cutl(bar, .14, .84, .7); c.fillStyle = bg; const N = r.length - 1; for (let i = 0; i < 17; i++) { const t = Q(.37, .72, i / 16), q = r[round(t * N)], z = 2.1 * sin(PI * (i + 1) / 18); c.beginPath(); c.moveTo(q[0] + 2.6, q[1] - z * 1.5); c.lineTo(q[0] + 2.6 + z, q[1]); c.lineTo(q[0] + 2.6, q[1] + z * 1.5); c.lineTo(q[0] + 2.6 - z, q[1]); c.closePath(); c.fill(); }
  }
  TAG.zhen('w-apothic-red', {
    w: 9, y: [6.3, 16.1], glass: '#0f120b', cap: { col: '#8e1420', mat: 'satin' }, back: '#1c1717', fonts: ['Metamorphous'],
    draw(c, w, h, L, U) {
      const bg = '#121012', red = '#c0202b', dk = '#7c121b', x = w / 2; c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = rg(c, x, 150, 10, 210, '#2a0c10', '#1a0c0f', bg); c.fillRect(0, 0, w, h); U.frame(c, 7, 7, w - 14, h - 14, 1.6, dk); U.frame(c, 11, 11, w - 22, h - 22, .5, red);
      /* 卷草：左右对称，外圈暗红、里圈亮红 */
      c.save(); c.beginPath(); c.rect(12, 12, w - 24, h - 24); c.clip(); c.translate(x, 150);
      for (const m of [-1, 1]) { c.save(); c.scale(m, 1);
        for (const [X, Y, a, L0, q, w0] of [[110, -8, 1.56, 290, [7, -7], 3], [90, -106, .1, 290, [7, 7], 2.7], [94, 116, -.12, 290, [-7, -7], 2.7]]) juancao(c, X, Y, a, L0, q, dk, w0);
        for (const [X, Y, a, L0, q, w0] of [[104, -66, 1.9, 240, [-7, 7], 3], [101, 47, 1.24, 226, [7, -7], 3], [157, -6, 1.57, 124, [7, 7], 1.9], [116, -116, .06, 128, [7, 7], 2], [120, 116, 0, 146, [7, 7], 2.1], [40, 127, .1, 150, [7, -7], 2], [62, -98, 1.4, 138, [7, -7], 2]]) juancao(c, X, Y, a, L0, q, red, w0); c.restore(); }
      c.save(); c.translate(1, 18); c.scale(1.1, 1.1); huaA(c, lg(c, -60, -120, 70, 90, '#ee3a3f', '#c81e2a', '#a01420'), '#ffd9cf', '#140a0c'); c.restore(); c.restore();
      const g = lg(c, 0, 288, 0, 312, 'rgba(18,16,18,0)', bg); c.fillStyle = g; c.fillRect(12, 288, w - 24, 26); c.fillStyle = bg; c.fillRect(12, 312, w - 24, h - 324);
      tx(c, 'APOTHIC', x + 2, 345, 'Metamorphous', 48, { tr: .07, col: '#f6f1ea', fit: w - 62 }); tx(c, 'RED', x + 4, 372, 'Metamorphous', 22, { tr: .36, col: red }); U.rule(c, 40, x - 52, 364, 1, dk); U.rule(c, x + 54, w - 40, 364, 1, dk);
    },
    more: [{ id: 'tiao', w: 9, y: [4.3, 5.9], draw(c, w, h, L, U) { const bg = '#121012', red = '#c0202b', x = w / 2; c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = '#8e1420'; c.fillRect(0, 0, w, 3); c.fillRect(0, h - 3, w, 3); U.t(c, L.vin, 24, 29, 'cin', 15, { w: 600, tr: .06, a: 'l', col: red }); U.t(c, 'WINEMAKER’S BLEND', L.vin ? x - 12 : 24, 29, 'cin', 12.8, { w: 600, tr: .1, a: L.vin ? 'c' : 'l', col: '#f6f1ea' }); U.t(c, 'CALIFORNIA', w - 24, 29, 'cin', 9.4, { w: 600, tr: .12, a: 'r', col: red }); U.rule(c, 24, w - 24, 38.4, .7, '#7c121b'); U.t(c, '750 ML', 24, 52, 'gar', 7.4, { w: 600, tr: .06, a: 'l', col: '#d8cfc4' }); U.t(c, 'APOTHIC WINES, MODESTO, CA', x, 52, 'gar', 7, { w: 600, tr: .12, col: '#d8cfc4' }); U.t(c, 'ALC. 13.1% BY VOL.', w - 24, 52, 'gar', 7.4, { w: 600, tr: .06, a: 'r', col: '#d8cfc4' }); } }],
    bawo: 5,
    shuo: '黑底、大大的花体 A、缠着的红卷草、白字 APOTHIC、红字 RED、红瓶帽、底下另贴一条窄标，有文字描述可依。A 和卷草的具体样子、字体、窄标上的字怎么排，是自己定的。',
    src: [['Roger O. Green 博客（引了商标登记的原文）', 'https://rogerogreen.com/2015/03/23'], ['about-drinks：2020 年底换的新标', 'https://www.about-drinks.com/apothic-wine-samtige-kalifornier-ab-sofort-mit-neuem-label/']],
  });

/* 酒标绘图工具（只在制作时用，网站里用的是画好的图片）。
   ART.add('名字', 宽, 高, (c, w, h) => { … })，c 是 2D 画布，坐标就是 0..宽、0..高；宽高比要和酒标的 w : (y1-y0) 一致 */
window.ART = (() => {
  const LIB = {}, R = (s = 1) => () => (s = (s * 16807 + 11) % 2147483647) / 2147483647;
  const A = {
    LIB, add(k, w, h, f) { LIB[k] = { w, h, f }; },
    draw(k, s = 1) { const a = LIB[k], c = document.createElement('canvas'); c.width = Math.round(a.w * s); c.height = Math.round(a.h * s); const x = c.getContext('2d'); x.scale(c.width / a.w, c.height / a.h); x.textBaseline = 'alphabetic'; x.lineJoin = 'round'; a.f(x, a.w, a.h); return c; },
    rnd: R,
    /* 文字：o = { f: 字体, s: 字号, w: 粗细, i: 斜体, col, a: 'center'|'left'|'right', tr: 字距, fit: 最宽多少（超了就横向压）, sx: 横向拉伸, st: 描边宽, stc: 描边色, rot: 度 } */
    t(c, str, x, y, o = {}) {
      c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot * Math.PI / 180); c.font = `${o.i ? 'italic ' : ''}${o.w || 400} ${o.s || 20}px "${o.f || 'Times New Roman'}"`; c.letterSpacing = (o.tr || 0) + 'px'; c.textAlign = 'left'; const W = c.measureText(str).width - (o.tr || 0); let k = o.sx || 1; if (o.fit && W * k > o.fit) k = o.fit / W; if (o.fill) k = o.fill / W; const al = o.a || 'center'; c.scale(k, 1); const X = al === 'center' ? -W / 2 : al === 'right' ? -W : 0;
      if (o.sh) { c.fillStyle = o.sh[2]; c.fillText(str, X + o.sh[0] / k, o.sh[1]); } if (o.st) { c.lineWidth = o.st; c.strokeStyle = o.stc || o.col || '#000'; c.lineJoin = 'round'; c.strokeText(str, X, 0); } if (o.col !== null) { c.fillStyle = o.col || '#111'; c.fillText(str, X, 0); } c.restore(); return W * k;
    },
    /* 弧形文字：圆心 (cx,cy)、半径 r；up=true 字头朝外（上弧），false 是下弧 */
    arc(c, str, cx, cy, r, o = {}) { const up = o.up !== false; c.save(); c.font = `${o.i ? 'italic ' : ''}${o.w || 400} ${o.s || 20}px "${o.f || 'Times New Roman'}"`; c.fillStyle = o.col || '#111'; c.textAlign = 'center'; const q = [...str].map(ch => c.measureText(ch).width + (o.tr || 0)), W = q.reduce((a, b) => a + b, 0); let a = (o.at || 0) * Math.PI / 180 - (up ? 1 : -1) * W / r / 2; [...str].forEach((ch, i) => { const d = q[i] / r / 2; a += up ? d : -d; c.save(); c.translate(cx, cy); c.rotate(a); c.translate(0, up ? -r : r); if (o.st) { c.lineWidth = o.st; c.strokeStyle = o.stc; c.strokeText(ch, 0, 0); } c.fillText(ch, 0, 0); c.restore(); a += up ? d : -d; }); c.restore(); },
    fill(c, col, x = 0, y = 0, w = 1e4, h = 1e4) { c.fillStyle = col; c.fillRect(x, y, w, h); },
    /* 圆角矩形路径；r 可以是 [左上, 右上, 右下, 左下] */
    rr(c, x, y, w, h, r = 0) { c.beginPath(); c.roundRect(x, y, w, h, r); }, 
    box(c, x, y, w, h, o = {}) { A.rr(c, x, y, w, h, o.r || 0); if (o.col) { c.fillStyle = o.col; c.fill(); } if (o.st) { c.lineWidth = o.st; c.strokeStyle = o.stc || '#111'; c.stroke(); } },
    line(c, x0, y0, x1, y1, w = 1, col = '#111') { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.lineWidth = w; c.strokeStyle = col; c.stroke(); },
    circle(c, x, y, r, o = {}) { c.beginPath(); c.ellipse(x, y, r, o.ry || r, 0, 0, 7); if (o.col) { c.fillStyle = o.col; c.fill(); } if (o.st) { c.lineWidth = o.st; c.strokeStyle = o.stc || '#111'; c.stroke(); } },
    path(c, d, o = {}) { const p = new Path2D(d); c.save(); if (o.x || o.y) c.translate(o.x || 0, o.y || 0); if (o.k) c.scale(o.k * (o.flip ? -1 : 1), o.k); if (o.rot) c.rotate(o.rot * Math.PI / 180); if (o.col) { c.fillStyle = o.col; c.fill(p); } if (o.st) { c.lineWidth = o.st; c.strokeStyle = o.stc || o.col || '#111'; c.lineCap = 'round'; c.stroke(p); } c.restore(); },
    poly(c, pts, o = {}) { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); if (o.close !== false) c.closePath(); if (o.col) { c.fillStyle = o.col; c.fill(); } if (o.st) { c.lineWidth = o.st; c.strokeStyle = o.stc || '#111'; c.stroke(); } },
    grad(c, x0, y0, x1, y1, stops) { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach(([k, v]) => g.addColorStop(k, v)); return g; },
    /* 纸面：底色加一点点纤维感；old 0..1 做旧 */
    paper(c, w, h, col = '#f3ecdc', old = 0) { c.save(); c.fillStyle = col; c.fillRect(0, 0, w, h); const r = R(7); for (let i = 0; i < 260; i++) { c.globalAlpha = .03 + .04 * r(); c.fillStyle = r() > .5 ? '#fff' : '#7a6240'; c.fillRect(r() * w, r() * h, 1 + r() * w * .03, 1); } if (old) { const g = c.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .3, w / 2, h / 2, Math.max(w, h) * .7); g.addColorStop(0, 'rgba(120,80,20,0)'); g.addColorStop(1, `rgba(120,80,20,${old * .4})`); c.globalAlpha = 1; c.fillStyle = g; c.fillRect(0, 0, w, h); } c.restore(); },
    /* 看不清内容的小字：几行灰字条，用在背标和法规小字 */
    tiny(c, x, y, w, n, o = {}) { const r = R(o.seed || 3), s = o.s || 5, g = o.g || s * 1.7; c.save(); c.fillStyle = o.col || '#333'; c.globalAlpha = o.op || .75; for (let i = 0; i < n; i++) { let W = o.just ? w : w * (.72 + r() * .28), X = o.a === 'left' ? x : x + (w - W) / 2, e = X + W; while (X < e - 2) { const k = Math.min(e - X, s * (1 + r() * 3.2)); c.fillRect(X, y + i * g, k, s * .55); X += k + s * .55; } } c.restore(); },
    star(c, x, y, r, col, n = 5, k = .4) { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = col; c.fill(); },
    /* 两边对称的卷草花 */
    scroll(c, x, y, w, col, lw = 1.5) { c.save(); c.translate(x, y); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; for (const s of [-1, 1]) { c.save(); c.scale(s * w / 200, w / 200); c.lineWidth = lw * 200 / w; c.beginPath(); c.moveTo(4, 0); c.bezierCurveTo(30, -22, 52, 18, 78, 0); c.bezierCurveTo(92, -10, 84, -22, 74, -16); c.bezierCurveTo(66, -10, 74, -2, 80, -6); c.moveTo(56, 6); c.bezierCurveTo(70, 20, 92, 14, 100, 2); c.stroke(); c.beginPath(); c.ellipse(30, -6, 6, 2.5, -.6, 0, 7); c.fillStyle = col; c.fill(); c.restore(); } c.restore(); },
    /* 一圈月桂枝 */
    laurel(c, x, y, r, col, n = 9, k = 1) { c.save(); c.translate(x, y); c.fillStyle = col; for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const a = Math.PI / 2 + s * (.25 + i / n * 2.1); for (const q of [-1, 1]) { c.save(); c.translate(Math.cos(a) * r, Math.sin(a) * r); c.rotate(a + s * Math.PI / 2 + q * .55); c.beginPath(); c.ellipse(r * .11 * k, 0, r * .15 * k, r * .05 * k, 0, 0, 7); c.fill(); c.restore(); } } c.restore(); },
    /* 盾牌、王冠、直立的狮子剪影、谷穗：拼徽章用，都是自己画的通用图形 */
    shield(c, x, y, w, h, o = {}) { c.save(); c.translate(x, y); c.beginPath(); c.moveTo(-w / 2, -h / 2); c.lineTo(w / 2, -h / 2); c.lineTo(w / 2, h * .05); c.bezierCurveTo(w / 2, h * .32, w * .2, h * .44, 0, h / 2); c.bezierCurveTo(-w * .2, h * .44, -w / 2, h * .32, -w / 2, h * .05); c.closePath(); if (o.col) { c.fillStyle = o.col; c.fill(); } if (o.st) { c.lineWidth = o.st; c.strokeStyle = o.stc; c.stroke(); } c.restore(); },
    crown(c, x, y, w, col) { A.path(c, 'M-50 20 L-50 8 L50 8 L50 20 Z M-50 4 L-58 -26 L-34 -8 L-22 -36 L0 -10 L22 -36 L34 -8 L58 -26 L50 4 Z M-62 -30 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M-27 -40 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M17 -40 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M52 -30 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0', { x, y, k: w / 116, col }); },
    lion(c, x, y, h, col, flip) { A.path(c, 'M-8 50 C-14 44 -6 38 -4 30 C-14 28 -18 18 -14 8 C-24 10 -30 4 -34 -4 L-26 -4 C-24 0 -18 2 -12 -2 C-14 -12 -10 -20 -4 -26 C-12 -26 -22 -30 -28 -38 L-20 -36 C-16 -32 -10 -32 -5 -33 C-9 -40 -4 -50 6 -50 C14 -50 20 -44 20 -36 L26 -33 L18 -28 C22 -20 20 -12 18 -6 C24 0 26 8 24 14 C32 12 36 2 32 -10 C28 -22 36 -30 40 -34 C38 -26 38 -20 41 -12 C46 6 38 20 24 24 C26 32 22 38 24 44 L30 50 L14 50 C14 42 12 36 8 30 C4 38 2 44 6 50 Z', { x, y, k: h / 100, col, flip }); },
    wheat(c, x, y, h, col, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot * Math.PI / 180); c.fillStyle = c.strokeStyle = col; c.lineWidth = h * .02; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -h); c.stroke(); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { c.save(); c.translate(0, -h * (.45 + i * .09)); c.rotate(s * .5); c.beginPath(); c.ellipse(s * h * .035, 0, h * .028, h * .075, 0, 0, 7); c.fill(); c.restore(); } c.restore(); },
    leaf(c, x, y, l, rot, col, vein) { c.save(); c.translate(x, y); c.rotate(rot * Math.PI / 180); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * .3, -l * .28, l * .75, -l * .22, l, 0); c.bezierCurveTo(l * .75, l * .22, l * .3, l * .28, 0, 0); c.fillStyle = col; c.fill(); if (vein) { c.strokeStyle = vein; c.lineWidth = l * .03; c.beginPath(); c.moveTo(0, 0); c.lineTo(l * .9, 0); c.stroke(); } c.restore(); },
    /* 圆形奖章：外圈点 + 弧形字 */
    medal(c, x, y, r, col, ink, top, bot) { A.circle(c, x, y, r, { col, st: r * .05, stc: ink }); A.circle(c, x, y, r * .66, { st: r * .03, stc: ink }); if (top) A.arc(c, top, x, y, r * .74, { s: r * .2, col: ink, w: 700 }); if (bot) A.arc(c, bot, x, y, r * .90, { s: r * .2, col: ink, w: 700, up: false }); },
    /* 盖满一片的重复花纹：f(c, i, j) 在每个格子原点画 */
    tile(c, x, y, w, h, dx, dy, f, stag = 0) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); for (let j = -1; j * dy < h + dy; j++) for (let i = -1; i * dx < w + dx; i++) { c.save(); c.translate(x + i * dx + (j & 1 ? stag * dx : 0), y + j * dy); f(c, i, j); c.restore(); } c.restore(); },
  };
  return A;
})();
/* 建模页用：酒标直接现画，按需放大 */
ART.$art = new Proxy({}, { get: (_, k) => k === '$draw' ? (q => ART.draw(q, window.ARTK || 1.6)) : ART.LIB[k] });

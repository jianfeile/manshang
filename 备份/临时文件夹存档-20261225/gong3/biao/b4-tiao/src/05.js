  /* ---------- 葡萄叶、葡萄串、卷须 ---------- */
  const LEAF = P('M0 .4C-.12 .62-.36 .8-.62 .7C-.56 .55-.62 .47-.76 .42C-.93 .3-1 .06-.95-.12C-.8-.08-.7-.1-.6-.16C-.68-.36-.62-.58-.48-.72C-.4-.62-.3-.57-.2-.57C-.19-.77-.1-.93 0-1.04C.1-.93 .19-.77 .2-.57C.3-.57 .4-.62 .48-.72C.62-.58 .68-.36 .6-.16C.7-.1 .8-.08 .95-.12C1 .06 .93 .3 .76 .42C.62 .47 .56 .55 .62 .7C.36 .8 .12 .62 0 .4Z');
  function leaf(c, x, y, s, rot, col, o = {}) {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * (o.fx || 1), s); if (o.fill) { c.fillStyle = o.fill; c.fill(LEAF); } c.lineWidth = (o.lw || .9) / s; c.strokeStyle = col; c.lineJoin = 'round'; if (o.line !== 0) c.stroke(LEAF); c.strokeStyle = o.vein || col; c.lineWidth = (o.lv || .55) / s; c.lineCap = 'round'; c.beginPath(); for (const [a, b, q, r] of [[0, -.88, 0, -.3], [-.44, -.6, -.2, -.05], [.44, -.6, .2, -.05], [-.82, 0, -.34, .2], [.82, 0, .34, .2], [-.5, .6, -.2, .46], [.5, .6, .2, .46]]) { c.moveTo(0, .38); c.quadraticCurveTo(q, r, a, b); } c.stroke();
    if (fine(c) && o.hatch) { c.lineWidth = .4 / s; c.strokeStyle = col; c.save(); c.clip(LEAF); c.beginPath(); for (let i = -14; i <= 14; i++) { const q = i / 14; c.moveTo(q * .95 + .05, .8); c.lineTo(q * .7 + .3, -.2 + abs(q) * .5); } c.globalAlpha = .7; c.stroke(); c.restore(); } if (o.stem) { c.lineWidth = (o.lw || .9) * 1.3 / s; c.strokeStyle = col; c.beginPath(); c.moveTo(0, .38); c.quadraticCurveTo(.05, .75, -.06, .38 + o.stem); c.stroke(); } c.restore();
  }
  /* 一串葡萄：从 (x, y) 往下挂，r 是一粒的半径，n 是几层 */
  function bunch(c, x, y, r, n, col, bg, o = {}) {
    const q = RND(o.sd || 17), A = []; for (let i = 0; i < n; i++) { const k = i < 2 ? min(n - 1, 3 + i) : max(1, n - i + (o.fat || 0)); for (let j = 0; j < k; j++) A.push([x + (j - (k - 1) / 2) * r * 1.72 + (q() - .5) * r * .4, y + r + i * r * 1.42 + (q() - .5) * r * .3]); }
    for (const [a, b] of A.reverse()) { c.beginPath(); c.arc(a, b, r, 0, TAU); c.fillStyle = bg; c.fill(); c.lineWidth = o.lw || .7; c.strokeStyle = col; c.stroke(); if (fine(c)) { c.beginPath(); for (const k of [.3, .55, .78]) { c.moveTo(a + cos(-.5) * r * k, b + sin(-.5) * r * k); c.arc(a, b, r * k, -.5, 1.9); } c.lineWidth = r * .14; c.stroke(); } }
  }
  /* 卷须：从外往里转 */
  function curl(c, x, y, r, a0, turns, lw, col, d = 1) { const pts = []; const n = 34; for (let i = 0; i <= n; i++) { const t = i / n, a = a0 + d * turns * TAU * t, q = r * (1 - t) ** 1.15; pts.push([x + cos(a) * q, y + sin(a) * q, mix(1, .45, t)]); } pen(c, pts, col, lw, 3); }
  /* 从 (x0, y0) 伸出去、到头卷起来的一根须子：圆心 (cx, cy)，从 a0 角进去，转 turns 圈；k 收得多紧。回来一串点，粗细从 w0 收到 w1 */
  const hook = (P0, cx, cy, r, a0, turns, d = 1, w0 = 1, w1 = .4, k = .12) => { const o = [...P0]; const n = Math.ceil(turns * 14); for (let i = 0; i <= n; i++) { const t = i / n, a = a0 + d * turns * TAU * t, q = r * mix(1, k, t ** .85); o.push([cx + cos(a) * q, cy + sin(a) * q, mix(w0, w1, t)]); } return o; };

/* 酒标 b4：奔富、黄尾袋鼠、杰卡斯、红魔鬼、活灵魂、蒙特斯欧法、敖云、张裕解百纳、长城五星、瓏岱。
   图案都是自己画的线稿：照文字描述和印象画个意思，没有描人家的画。小图（缩一半画的那种）里细线自动画稀一点，快，也不糊 */
(() => {
  const { PI, sin, cos, abs, min, max, floor, hypot, atan2, sqrt } = Math, TAU = PI * 2;
  const RND = s => () => (s = (s * 16807 + 11) % 2147483647) / 2147483647, cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mix = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
  const P = d => new Path2D(d), LS = 'letterSpacing' in CanvasRenderingContext2D.prototype, BACK = ',"Noto Serif SC","Songti SC","STSong",Georgia,serif';

  /* 一开画先看是大图还是小图：小图里细线画稀一点 */
  let BIG = true; const fine = () => BIG, wrapd = o => { const d = o.draw; o.draw = (c, w, h, L, U) => { BIG = c.getTransform().a > 1; d(c, w, h, L, U); }; }, zhen = (id, o) => { [o, ...(o.more || [])].forEach(wrapd); TAG.zhen(id, o); };

  /* ---------- 字 ---------- 字体名直接写。w 粗细 i 斜 tr 字距(字号倍数) fit 最宽 a 靠哪边 sx 横着拉 sk 斜切 rot 转 col 颜色 sc+lw 描边 */
  function T(c, s, x, y, f, z, o = {}) {
    if (s === '' || s == null) return 0; s = String(s); const sx = o.sx || 1, k = [...s];
    const mea = () => { c.font = `${o.i ? 'italic ' : ''}${o.w || 400} ${z}px "${f}"${BACK}`; const n = (o.tr || 0) * z; if (LS) { c.letterSpacing = n + 'px'; return c.measureText(s).width - n; } return c.measureText(s).width + n * (k.length - 1); };
    c.save(); let W = mea() * sx; if (o.fit && W > o.fit) { z *= o.fit / W; W = mea() * sx; }
    c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.translate(x, y); if (o.rot) c.rotate(o.rot); c.translate(o.a === 'l' ? 0 : o.a === 'r' ? -W : -W / 2, 0); if (o.sk || sx !== 1) c.transform(sx, 0, o.sk || 0, 1, 0, 0);
    const put = m => { const n = (o.tr || 0) * z; if (LS || !n) return c[m](s, 0, 0); let q = 0; for (const g of k) { c[m](g, q, 0); q += c.measureText(g).width + n; } };
    if (o.sc) { c.lineWidth = o.lw || 1; c.strokeStyle = o.sc; c.lineJoin = 'round'; put('strokeText'); } if (o.col !== 0) { c.fillStyle = o.col || '#1c1a19'; put('fillText'); } c.restore(); return W;
  }
  /* 沿着圆弧写字。mid 中间那个字在哪个角度，r 半径，dn 字头朝里（写在圆的下半边） */
  function arcT(c, s, cx, cy, r, mid, f, z, o = {}) {
    c.save(); c.font = `${o.i ? 'italic ' : ''}${o.w || 400} ${z}px "${f}"${BACK}`; if (LS) c.letterSpacing = '0px'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillStyle = o.col || '#1c1a19'; const k = [...s], n = (o.tr || 0) * z, ws = k.map(g => c.measureText(g).width + n), W = ws.reduce((a, b) => a + b, 0) - n, d = o.dn ? -1 : 1; let q = -W / 2;
    k.forEach((g, i) => { const w = ws[i] - n, a = mid + d * (q + w / 2) / r; c.save(); c.translate(cx + cos(a) * r, cy + sin(a) * r); c.rotate(a + d * PI / 2); c.fillText(g, 0, 0); c.restore(); q += ws[i]; }); c.restore();
  }
  const rule = (c, x0, x1, y, w, col) => { c.fillStyle = col; c.fillRect(x0, y - w / 2, x1 - x0, w); }, box = (c, x, y, w, h, lw, col, r = 0) => { c.lineWidth = lw; c.strokeStyle = col; c.beginPath(); r ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); c.stroke(); };
  /* 底：纸色加一点横丝 */
  function paper(c, w, h, col, k = 1) { c.fillStyle = col; c.fillRect(0, 0, w, h); const r = RND(7); for (let i = 0; i < 130; i++) { c.globalAlpha = (.02 + .03 * r()) * k; c.fillStyle = r() > .5 ? '#fff' : '#6b5638'; c.fillRect(r() * w, r() * h, 2 + r() * w * .04, .8); } c.globalAlpha = 1; }

  /* ---------- 线 ---------- */
  const ln = (c, pts, lw, col) => { c.lineWidth = lw; c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); };
  const pg = pts => { const p = new Path2D(); pts.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath(); return p; };
  const ink = (c, p, lw, col, fill) => { if (fill) { c.fillStyle = fill; c.fill(p); } if (lw) { c.lineWidth = lw; c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(p); } };
  /* 把几个点串成顺溜的曲线，回来一串密点 [x, y, 粗细] */
  function curve(p, n = 8) { const o = [], g = i => p[cl(i, 0, p.length - 1)]; for (let i = 0; i < p.length - 1; i++) for (let k = 0; k < n; k++) { const t = k / n, a = g(i - 1), b = g(i), d = g(i + 1), e = g(i + 2), f = j => .5 * (2 * b[j] + (d[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * t * t + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * t * t * t); o.push([f(0), f(1), b[2] === undefined ? undefined : mix(b[2], d[2], t)]); } o.push(p[p.length - 1]); return o; }
  /* 有粗有细的一笔 */
  function pen(c, pts, col, w0 = 1, n = 8) { const q = curve(pts, n), up = [], dn = []; for (let i = 0; i < q.length; i++) { const a = q[max(0, i - 1)], b = q[min(q.length - 1, i + 1)], l = hypot(b[0] - a[0], b[1] - a[1]) || 1, w = (q[i][2] === undefined ? w0 : q[i][2] * w0) / 2, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; up.push([q[i][0] + nx * w, q[i][1] + ny * w]); dn.push([q[i][0] - nx * w, q[i][1] - ny * w]); } c.fillStyle = col; c.fill(pg([...up, ...dn.reverse()])); }
  /* 刻线：在 p 里排一层平行线，k(x, y) 说这儿多黑（0 白 1 黑），越黑线越粗。b 是外框 */
  function cut(c, p, b, k, o = {}) {
    const a = o.a || 0, big = fine(c), g = (o.g || 2.2) * (big ? 1 : 2), ds = (o.ds || 3.2) * (big ? 1 : 1.7), [bx, by, bw, bh] = b, cx = bx + bw / 2, cy = by + bh / 2, ca = cos(a), sa = sin(a), rs = (abs(bw * ca) + abs(bh * sa)) / 2, rn = (abs(bw * sa) + abs(bh * ca)) / 2, f = typeof k === 'function' ? k : () => k, wb = o.wob || 0, sd = o.sd || 0;
    c.save(); if (p) c.clip(p); c.fillStyle = o.col || '#222'; c.beginPath();
    for (let q = -rn + g / 2; q <= rn; q += g) { let up = [], dn = []; const out = () => { if (up.length > 1) { c.moveTo(up[0][0], up[0][1]); for (let i = 1; i < up.length; i++) c.lineTo(up[i][0], up[i][1]); for (let i = dn.length - 1; i >= 0; i--) c.lineTo(dn[i][0], dn[i][1]); c.closePath(); } up = []; dn = []; };
      for (let s = -rs; s <= rs + ds; s += ds) { const v = q + (wb ? wb * (sin(s * .05 + q * .07 + sd) + .5 * sin(s * .13 + q * .03 + sd * 2)) : 0), x = cx + ca * s - sa * v, y = cy + sa * s + ca * v, w = g * .5 * cl(f(x, y), 0, .97); if (w > .06) { up.push([x + sa * w, y - ca * w]); dn.push([x - sa * w, y + ca * w]); } else out(); } out(); }
    c.fill(); c.restore();
  }
  /* 点子：k(x, y) 越大点得越密 */
  function dots(c, p, b, k, n, o = {}) { const r = RND(o.sd || 5), f = typeof k === 'function' ? k : () => k, z = o.z || .6; if (!fine(c)) n *= .4; c.save(); if (p) c.clip(p); c.fillStyle = o.col || '#222'; c.beginPath(); for (let i = 0; i < n; i++) { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], q = z * (.7 + .6 * r()) * (fine(c) ? 1 : 1.5); if (r() < f(x, y)) { c.moveTo(x + q, y); c.arc(x, y, q, 0, TAU); } } c.fill(); c.restore(); }
  /* 砖石：一层层错开的缝 */
  function stone(c, p, b, col, lw = .4, hh = 3.6, ww = 8, sd = 3) { if (!fine(c)) return; const r = RND(sd); c.save(); c.clip(p); c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); let n = 0; for (let y = b[1] + hh; y < b[1] + b[3]; y += hh) { c.moveTo(b[0], y); c.lineTo(b[0] + b[2], y); for (let x = b[0] + (n % 2 ? ww / 2 : 0) + r() * 2; x < b[0] + b[2]; x += ww * (.8 + .4 * r())) { c.moveTo(x, y - hh); c.lineTo(x, y); } n++; } c.stroke(); c.restore(); }
  /* 树冠：一堆小弯勾，底下和右边重 */
  function crown(c, x, y, rx, ry, col, o = {}) {
    const r = RND(o.sd || 11), n = floor((o.n || rx * ry * .16) * (fine(c) ? 1 : .45)), k = (o.k || 1) * (fine(c) ? 1 : 1.5), e = new Path2D(); for (let i = 0; i <= 26; i++) { const a = i / 26 * TAU, q = 1 + .1 * sin(a * 5 + (o.sd || 0)) + .07 * sin(a * 9 + 1); e[i ? 'lineTo' : 'moveTo'](x + cos(a) * rx * q, y + sin(a) * ry * q); } e.closePath(); if (o.bg) { c.fillStyle = o.bg; c.fill(e); }
    c.strokeStyle = col; c.lineCap = 'round'; c.lineWidth = .55 * k; c.beginPath(); for (let i = 0; i < n; i++) { const a = r() * TAU, q = sqrt(r()), px = x + cos(a) * rx * q, py = y + sin(a) * ry * q, s = (1.1 + r() * 1.3) * k, d = cl(.45 + (px - x) / rx * .25 + (py - y) / ry * .4); if (r() > .3 + d) continue; c.moveTo(px - s, py + s * .3); c.quadraticCurveTo(px - s * .4, py - s, px + s * .2, py - s * .1); c.quadraticCurveTo(px + s * .7, py - s * .9, px + s * 1.2, py + s * .3); } c.stroke();
    if (fine(c)) cut(c, e, [x - rx * 1.2, y - ry * 1.2, rx * 2.4, ry * 2.4], (X, Y) => .9 * ss(.1, 1.1, (X - x) / rx * .5 + (Y - y) / ry * .75) * (.6 + .4 * sin(X * .9 + Y * .6)), { a: -.5, g: 1.7 * k, ds: 1.6, col });
  }
  /* 左右对称的画两遍 */
  const twice = (c, f) => { f(); c.save(); c.scale(-1, 1); f(); c.restore(); };
  /* 稍微鼓起来的样子：左上一点亮、右下一点暗，再正着画一遍 */
  const puff = (c, f, d = .8, lo = 'rgba(40,20,10,.22)', hi = 'rgba(255,255,255,.9)') => { if (fine(c)) { c.save(); c.translate(d, d); f(lo); c.restore(); c.save(); c.translate(-d * .8, -d * .8); f(hi); c.restore(); } f(); };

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
    /* 葡萄垄：越近越大 */ const r = RND(21); for (let i = -9; i <= 9; i++) { if (!big && i % 2) continue; const pts = []; for (let k = 0; k <= 9; k++) { const t = (k / 9) ** 1.5; pts.push([i * mix(13, 25, t) + (r() - .5) * .8, 3 + t * 24, mix(1, 2.7, t)]); } c.strokeStyle = col; c.lineCap = 'round'; for (const [X, Y, q] of pts) { if (abs(X) > 132) continue; c.lineWidth = .6; c.beginPath(); c.arc(X, Y, q, PI * .95, PI * 2.05); c.moveTo(X - q * .4, Y + q * .7); c.arc(X - q * .6, Y + q * .4, q * .7, 0, PI * .9); c.moveTo(X + q * 1.2, Y + q * .3); c.arc(X + q * .7, Y + q * .4, q * .6, 0, PI * .9); c.stroke(); } }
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
  /* 圣亨利：十九世纪老标的路子，一圈葡萄藤花环，横着一条飘带写 St Henri */
  function wreath(c, x, y, rx, ry, col, bg, gold) {
    const r = RND(31); for (const d of [-1, 1]) { const pts = []; for (let i = 0; i <= 22; i++) { const a = PI / 2 + d * (i / 22) * PI * .955, q = 1 + .025 * sin(i * 1.7); pts.push([x + cos(a) * rx * q, y + sin(a) * ry * q, mix(3.4, 1.1, i / 22)]); } pen(c, pts, col, 1, 4);
      for (let i = 1; i < 21; i++) { const a = PI / 2 + d * (i / 21) * PI * .955, o = i % 2 ? 1 : -1, tx = -sin(a) * d * rx, ty = cos(a) * d * ry, nx = cos(a), ny = sin(a), z = mix(15.5, 10.5, i / 21) * (.9 + .2 * r()), px = x + nx * rx + nx * o * z * .72, py = y + ny * ry + ny * o * z * .72, rot = atan2(ty, tx) + PI / 2 + o * d * .75;
        if (i % 4 === 2) { const gx = x + nx * (rx - 13), gy = y + ny * (ry - 13); bunch(c, gx, gy - 7, 3.3, 5, col, gold, { sd: i * 7 + (d + 1), lw: .7 }); } leaf(c, px, py, z, rot, col, { fill: i % 3 ? bg : gold, lw: .9, hatch: 1, lv: .5 }); if (i % 5 === 3) curl(c, x + nx * (rx + 20), y + ny * (ry + 20), 7, a, 1.4, 1.1, col, d); } }
  }
  zhen('w-penfolds-st-henri', { w: 8.6, y: [3.0, 15.6], glass: PG, cap: PFC, foil: '#b5924c', fonts: [...PF, 'Elsie Swash Caps:wght@900'], bawo: 4,
    shuo: '红签名、白底、St Henri 两个词当主角、整张走十九世纪老标的花体路子（酒庄说照的是阁楼里翻出来的老标），这些有把握；花环、飘带和金色是按那个年代的路子自己编的，跟真标的花纹对不上',
    src: [['奔富 The Rewards of Patience：圣亨利的标照着 1947 年在 Auldana 阁楼里找到的老标做', 'https://www.penfolds.com/on/demandware.static/-/Sites/default/Penfolds/5-ResourceFiles/Flipbook/The-Rewards-of-Patience/130-Penfolds-The-rewards-of-patience.html']],
    draw(c, w, h, L) {
      const m = w / 2, G = '#b5924c', K = '#211c18', bg = '#fbf8ef'; cross(c, w, h, bg); box(c, 10, 10, w - 20, h - 20, 1.6, K); box(c, 14, 14, w - 28, h - 28, .7, G); box(c, 17, 17, w - 34, h - 34, .5, K);
      sign(c, m - 2, 84, 194); wreath(c, m, 208, 106, 84, K, bg, '#e2cd97');
      /* 飘带：整个收窄一点，瓶子是圆的，别拐到侧面去 */ c.save(); c.translate(m, 0); c.scale(.92, 1); c.translate(-m, 0); const Y = 211, a = P(`M${m - 150} ${Y + 6}L${m - 128} ${Y + 24}L${m - 150} ${Y + 46}L${m - 104} ${Y + 42}V${Y + 4}Z`), b = P(`M${m + 150} ${Y + 6}L${m + 128} ${Y + 24}L${m + 150} ${Y + 46}L${m + 104} ${Y + 42}V${Y + 4}Z`), f = P(`M${m - 122} ${Y - 30}Q${m} ${Y - 52} ${m + 122} ${Y - 30}V${Y + 30}Q${m} ${Y + 8} ${m - 122} ${Y + 30}Z`); for (const p of [a, b]) { ink(c, p, 1.1, K, '#e9dcb8'); cut(c, p, [m - 152, Y, 304, 50], (x) => .75 * ss(130, 96, abs(x - m)), { g: 2, col: K }); } ink(c, P(`M${m - 122} ${Y + 30}L${m - 104} ${Y + 42}V${Y + 26}Z`), .9, K, K); ink(c, P(`M${m + 122} ${Y + 30}L${m + 104} ${Y + 42}V${Y + 26}Z`), .9, K, K); ink(c, f, 1.3, K, bg); c.save(); c.clip(f); ink(c, P(`M${m - 126} ${Y - 25}Q${m} ${Y - 47} ${m + 126} ${Y - 25}`), .7, G); ink(c, P(`M${m - 126} ${Y + 25}Q${m} ${Y + 3} ${m + 126} ${Y + 25}`), .7, G); c.restore(); cut(c, f, [m - 122, Y - 52, 244, 84], (x) => .5 * ss(98, 124, abs(x - m)), { g: 2, a: PI / 2, col: K });
      const S = (k, d) => T(c, 'St Henri', m + d, Y + 5 + d, 'Elsie Swash Caps', 53, { w: 900, col: k, fit: 194 }); S(G, 1.7); S(K, 0); c.restore();
      T(c, 'SHIRAZ', m, 356, CAS, 25, { tr: .34, col: K }); T(c, L.vin && 'VINTAGE ' + L.vin, m, 383, CAS, 14, { tr: .2, col: RED }); rule(c, m - 26, m + 26, 398, .8, G); T(c, 'SOUTH AUSTRALIA', m, 421, CAS, 13, { tr: .24, col: K });
      const g = 'EB Garamond'; T(c, 'ESTABLISHED AT MAGILL, SOUTH AUSTRALIA, IN 1844', m, 456, g, 7.8, { w: 600, tr: .12, col: '#5c5751' }); T(c, '750ml', 42, 474, g, 8.6, { w: 600, a: 'l', col: '#5c5751' }); T(c, 'WINE OF AUSTRALIA', m, 474, g, 7.8, { w: 600, tr: .16, col: '#5c5751' }); T(c, '14.5% ALC/VOL', w - 42, 474, g, 8, { w: 600, a: 'r', col: '#5c5751' });
    } });

  /* 蔻兰山：一片起伏的坡地，坡上一垄垄葡萄 */
  function hills(c, x, y, s, col, bg) {
    c.save(); c.translate(x, y); c.scale(s, s); const big = fine(c), clip = P('M-150-96H150V52H-150Z'); c.save(); c.clip(clip);
    /* 天上几道横云 */ for (const [a, b, q] of [[-96, -80, 46], [40, -86, 60], [96, -72, 34], [-20, -70, 28]]) { ln(c, [[a - q, b], [a + q, b]], .5, col); ln(c, [[a - q * .6, b + 3], [a + q * .8, b + 3]], .4, col); }
    /* 远山 */ const F = P('M-150-34C-126-46-104-50-82-46C-60-42-46-58-20-60C6-62 22-48 44-48C70-48 92-62 118-58C132-56 142-50 150-46V20H-150Z'); ink(c, F, .7, col, bg); cut(c, F, [-150, -62, 300, 44], (X, Y) => .42 * ss(-18, -56, Y) * (.5 + .5 * sin(X * .06 + Y * .1)), { g: 2, a: .12, col });
    for (let i = 0; i < 15; i++) { const X = -144 + i * 20 + (i * 37 % 11); crown(c, X, -33 + (i * 13 % 7), 5 + i % 3, 3.6 + i % 2, col, { sd: i + 2, bg, k: .8 }); }
    /* 中间的坡 */ const M = P('M-150-22C-118-36-84-38-50-26C-18-15 14-14 46-24C80-34 118-34 150-20V52H-150Z'); ink(c, M, .8, col, bg); c.save(); c.clip(M); for (let i = -22; i <= 22; i++) { if (!big && i % 2) continue; const p = []; for (let k = 0; k <= 14; k++) { const t = k / 14; p.push([mix(i * 7.4 + 8, i * 17 - 40, t) + 7 * sin(t * 3), mix(-36, 40, t)]); } c.setLineDash([mix(1.6, 3, .4), 1.5]); ln(c, p, 1.25, col); c.setLineDash([]); ln(c, p.map(q => [q[0] + 1.6, q[1] + 1.2]), .35, col); } c.restore();
    /* 坡上的老屋和两棵桉树 */ ink(c, P('M54-24V-35H78V-24Z'), .8, col, bg); ink(c, P('M51-34.5L57-43H75L81-34.5Z'), .8, col, bg); cut(c, P('M51-34.5L57-43H75L81-34.5Z'), [50, -44, 32, 10], .5, { g: 1.6, a: 1.1, col }); for (const X of [58, 66, 74]) ink(c, P(`M${X - 1.6}-26V-31H${X + 1.6}V-26Z`), .3, col, col);
    for (const [X, Y, z, sd] of [[92, -20, 1.15, 4], [41, -21, .85, 9]]) { pen(c, [[X, Y, 2.6 * z], [X + 1, Y - 12 * z, 1.8 * z], [X - 2, Y - 26 * z, 1 * z]], col); pen(c, [[X + .6, Y - 11 * z, 1.4 * z], [X + 6 * z, Y - 22 * z, .7 * z]], col); crown(c, X - 4 * z, Y - 30 * z, 11 * z, 7 * z, col, { sd, bg, k: .9 }); crown(c, X + 7 * z, Y - 25 * z, 8 * z, 5.6 * z, col, { sd: sd + 3, bg, k: .9 }); }
    /* 近处的坡 */ const N = P('M-150 16C-112 2-70-2-30 8C16 20 62 18 104 6C122 1 138 0 150 2V60H-150Z'); ink(c, N, .9, col, bg); c.save(); c.clip(N); const r = RND(12); for (let i = -13; i <= 13; i++) { if (!big && i % 2) continue; for (let k = 0; k <= 13; k++) { const t = (k / 13) ** 1.35, X = mix(i * 11 + 30, i * 30 + 6, t), Y = mix(-2, 58, t), q = mix(1.6, 4.6, t); c.lineWidth = .65; c.strokeStyle = col; c.beginPath(); c.fillStyle = bg; c.arc(X, Y, q, 0, TAU); c.fill(); c.beginPath(); c.arc(X, Y, q, PI * .9, PI * 2.1); c.moveTo(X - q * .2, Y + q * .1); c.arc(X - q * .5, Y + q * .1, q * .5, 0, PI * 1.1); c.moveTo(X + q * .9, Y + q * .2); c.arc(X + q * .45, Y + q * .3, q * .45, 0, PI * 1.1); if (r() > .4) { c.moveTo(X + q * .3, Y - q * .3); c.arc(X, Y - q * .3, q * .3, 0, PI); } c.stroke(); } } c.restore();
    c.restore(); c.restore();
  }
  zhen('w-penfolds-koonunga-hill', { w: 8.6, y: [3.4, 15.0], glass: '#1b1f12', cap: { col: '#8d1220', mat: 'satin' }, fonts: PF, bawo: 4,
    shuo: '白底、红签名、Koonunga Hill 和葡萄名、红盖子有把握；坡地线稿和版式是猜的，没查到讲这张标的文字',
    draw(c, w, h, L) {
      const m = w / 2, K = '#2a2521', S = '#8b8377', g = 'EB Garamond'; cross(c, w, h, '#fdfbf5'); sign(c, m - 2, 97, 228); hills(c, m, 221, .94, S, '#fdfbf5'); for (const [y, k] of [[128, 1], [270.6, 1]]) rule(c, m - 141, m + 141, y, k, RED);
      T(c, 'KOONUNGA HILL', m, 314, CAS, 31, { w: 700, tr: .035, col: BLK, fit: 264 }); T(c, 'SHIRAZ CABERNET', m, 342, CAS, 16, { tr: .16, col: BLK }); T(c, L.vin && 'VINTAGE ' + L.vin, m, 373, CAS, 13.5, { tr: .2, col: RED }); T(c, 'SOUTH AUSTRALIA', m, 401, CAS, 12.5, { tr: .24, col: BLK });
      T(c, 'PENFOLDS WINES · MAGILL ESTATE, SOUTH AUSTRALIA', m, 432, g, 7.8, { w: 600, tr: .16, col: '#5c5751' }); T(c, '750ml', 40, 447, g, 8.8, { w: 600, a: 'l', col: '#5c5751' }); T(c, 'WINE OF AUSTRALIA', m, 447, g, 7.8, { w: 600, tr: .16, col: '#5c5751' }); T(c, '14.5% ALC/VOL', w - 40, 447, g, 8, { w: 600, a: 'r', col: '#5c5751' });
    } });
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
  /* ==================== 杰卡斯经典 ====================
     2021 年起的样子：白标、金色徽记是两片对着的葡萄叶夹着一条弯弯的小溪（外形像只酒杯），黑色粗字，底下一道水波换颜色 */
  function creek(c, x, y, s, col, bg) {
    c.save(); c.translate(x, y); c.scale(s, s); const big = fine(c), g = c.createLinearGradient(-60, -60, 60, 60); g.addColorStop(0, '#d9bd76'); g.addColorStop(.45, col); g.addColorStop(1, '#8f6d28');
    /* 两片叶子，叶尖朝外 */ for (const d of [-1, 1]) { c.save(); c.scale(d, 1); c.save(); c.translate(29, -10); c.rotate(.42); c.scale(34, 38); c.fillStyle = g; c.fill(LEAF); c.lineCap = 'round'; c.strokeStyle = bg; for (const [a, b, q, r, w] of [[0, -.84, 0, -.3, .055], [-.42, -.56, -.2, -.05, .045], [.42, -.56, .2, -.05, .045], [-.78, .02, -.34, .2, .045], [.78, .02, .34, .2, .045], [-.46, .58, -.2, .44, .035], [.46, .58, .2, .44, .035]]) { c.lineWidth = w; c.beginPath(); c.moveTo(0, .4); c.quadraticCurveTo(q, r, a, b); c.stroke(); if (big) { c.lineWidth = .018; for (const k of [.4, .6, .78]) { const u = q * 2 * k * (1 - k) + a * k * k, v = .4 * (1 - k) ** 2 + r * 2 * k * (1 - k) + b * k * k; for (const e of [-1, 1]) { c.beginPath(); c.moveTo(u, v); c.lineTo(u + (a * .22 + e * (b - .4) * .13), v + (b - .4) * .13 - e * a * .16); c.stroke(); } } } } c.restore(); c.restore(); }
    /* 小溪：中间让出一条白的，再描几道水纹 */ const mid = curve([[7, -58], [-7, -36], [8, -14], [-7, 8], [6, 28], [0, 44]], 10), W = i => mix(4, 15, (i / mid.length) ** .8) * (i > mid.length * .8 ? mix(1, .3, (i - mid.length * .8) / (mid.length * .2)) : 1); pen(c, mid.map((p, i) => [p[0], p[1], W(i) + 5]), bg, 1, 1); for (const k of big ? [-.42, -.14, .14, .42] : [-.3, .3]) pen(c, mid.map((p, i) => [p[0] + W(i) * k, p[1], .5 + 1.2 * sin(i / mid.length * PI)]), g, big ? 1 : 1.5, 1);
    /* 杯脚 */ pen(c, [[0, 42, 3], [0, 56, 1.6], [0, 68, 1.8]], g, 1); pen(c, [[-17, 70, .4], [0, 67.5, 2.4], [17, 70, .4]], g, 1); pen(c, [[-46, 4, .3], [-34, 30, 1.5], [-12, 42, 1.4], [0, 44, .8]], g, 1); pen(c, [[46, 4, .3], [34, 30, 1.5], [12, 42, 1.4], [0, 44, .8]], g, 1);
    c.restore();
  }
  zhen('w-jacobs-creek', { w: 8.6, y: [3.7, 13.7], glass: '#171b11', cap: { col: '#5d1022', mat: 'satin' }, foil: '#b08d3e', fonts: ['Oswald:wght@500;600', 'Mrs Saint Delafield'], bawo: 5,
    shuo: '白标、金色徽记（两片葡萄叶对着、中间一条弯弯的溪）、品牌名黑色粗字、标上有水波纹、每种葡萄一种颜色、有 Gramp & Sons 的签名，这些有把握；徽记是照文字描述自己画的，字体、波纹的弧度、暗红色和各行位置是猜的',
    src: [['菲律宾星报：杰卡斯换新装（讲到两片金叶子和溪流的新徽记）', 'https://www.philstar.com/food-and-leisure/2022/03/31/2171016/new-look-jacobs-creek'], ['Gourmet on the Road：杰卡斯经典系列新标', 'https://www.gourmetontheroad.com/2021/08/jacobs-creek-goes-for-new-classic-look.html']],
    draw(c, w, h, L) {
      const m = w / 2, G = '#b08d3e', K = '#1b1816', R = '#6d1428'; c.clearRect(0, 0, w, h);
      /* 上沿是一道波：模切 */ const top = k => `M0 ${22 + k}C${w * .16} ${2 + k} ${w * .33} ${2 + k} ${m} ${16 + k}C${w * .67} ${30 + k} ${w * .84} ${30 + k} ${w} ${8 + k}`, all = P(top(0) + `V${h}H0Z`); c.save(); c.clip(all); paper(c, w, h, '#fbfaf6'); for (const [k, q, a] of [[5, 1.6, 1], [9, .7, .8], [12.5, .5, .55]]) { c.globalAlpha = a; ink(c, P(top(k)), q, G); } c.globalAlpha = 1;
      creek(c, m, 104, .9, G, '#fbfaf6');
      T(c, "JACOB'S CREEK", m, 222, 'Oswald', 43, { w: 600, tr: .035, col: K, fit: 262 }); rule(c, m - 130, m - 52, 246, .8, G); rule(c, m + 52, m + 130, 246, .8, G); T(c, 'CLASSIC', m, 251, 'Josefin Sans', 14, { w: 600, tr: .4, col: G });
      /* 下面的水波 */ const wv = (y, a, b) => `M0 ${y}C${w * .17} ${y - a} ${w * .33} ${y - a} ${m} ${y}C${w * .67} ${y + b} ${w * .83} ${y + b} ${w} ${y - 4}`; ink(c, P(wv(276, 14, 14) + `V${h}H0Z`), 0, '', '#e6d6ae'); ink(c, P(wv(280, 15, 13) + `V${h}H0Z`), 0, '', R); c.save(); c.clip(P(wv(280, 15, 13) + `V${h}H0Z`)); for (let i = 0; i < (fine(c) ? 26 : 9); i++) { c.globalAlpha = .16; ink(c, P(wv(287 + i * (fine(c) ? 5 : 14) , 15 + sin(i * .7) * 5, 13 + cos(i * .6) * 6)), .7, '#e9b9b4'); } c.globalAlpha = 1; c.restore();
      T(c, 'SHIRAZ CABERNET', m, 327, 'Oswald', 24, { w: 500, tr: .09, col: '#fff', fit: 240 }); T(c, L.vin, m, 349, 'Josefin Sans', 14, { w: 600, tr: .24, col: '#e6cf94' }); T(c, 'SOUTH EASTERN AUSTRALIA', m, L.vin ? 367 : 355, 'Josefin Sans', 8.8, { w: 600, tr: .24, col: '#f3e6dc' });
      T(c, 'Gramp & Sons', w - 36, 391, 'Mrs Saint Delafield', 18, { a: 'r', col: '#e6cf94' }); T(c, 'SINCE 1847', 38, 389, 'Josefin Sans', 7.6, { w: 600, a: 'l', tr: .16, col: '#e9d9c8' }); c.restore();
    } });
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
  /* ==================== 活灵魂 ====================
     纯白的底，深红色的圆鼓面（智利马普切人的祭鼓：十字是四方，四头的弧，四个点），底下一行大大的手写体 */
  function drum(c, x, y, r, col, bg) {
    c.save(); c.translate(x, y); const big = fine(c), D = P(`M${r} 0A${r} ${r} 0 1 1 ${-r} 0A${r} ${r} 0 1 1 ${r} 0Z`); c.fillStyle = col; c.fill(D); if (big && r > 30) { c.save(); c.globalAlpha = .5; cut(c, D, [-r, -r, 2 * r, 2 * r], (X, Y) => .16 + .3 * ss(-r, r, -X * .6 - Y * .8), { a: -.7, g: 2.1, col: '#c4675a', wob: .8 }); c.restore(); }
    c.strokeStyle = bg; c.lineCap = 'round'; c.lineWidth = r * .028; c.beginPath(); c.arc(0, 0, r * .9, 0, TAU); c.stroke(); if (big) { c.lineWidth = r * .014; c.beginPath(); for (let i = 0; i < 72; i++) { const a = i / 72 * TAU; c.moveTo(cos(a) * r * .92, sin(a) * r * .92); c.lineTo(cos(a) * r * .975, sin(a) * r * .975); } c.stroke(); }
    for (let i = 0; i < 4; i++) { c.save(); c.rotate(i * PI / 2); for (const d of [-1, 1]) { pen(c, [[d * r * .05, -r * .05, .8], [d * r * .055, -r * .34, 1], [d * r * .06, -r * .56, .8]], bg, r * .042); /* 四头张开的弧 */ pen(c, [[d * r * .06, -r * .54, .7], [d * r * .12, -r * .69, 1], [d * r * .27, -r * .77, .8], [d * r * .4, -r * .72, .3]], bg, r * .058); } pen(c, [[0, -r * .1, .4], [0, -r * .5, 1], [0, -r * .82, .5]], bg, r * .034); c.rotate(PI / 4); c.fillStyle = bg; c.beginPath(); c.arc(0, -r * .5, r * .088, 0, TAU); c.fill(); c.restore(); }
    c.restore();
  }
  zhen('w-almaviva', { w: 9.2, y: [4.0, 13.9], glass: '#161a10', cap: { col: '#4a0f17', mat: 'satin' }, foil: '#8c2a1e', fonts: ['Mrs Saint Delafield', 'EB Garamond:wght@500;600'], bawo: 5,
    shuo: '纯白底、深红色的圆鼓图案（十字、四头的弧、四个点）、名字用博马舍的手写体、两家合伙人的名字一左一右，这些有把握；鼓面图案是自己画的，三个圆怎么摆、各行小字的位置和瓶帽颜色是猜的，字体是找的近似的',
    src: [['罗斯柴尔德官网：活灵魂（讲到马普切人的鼓面图案和博马舍的字迹）', 'https://www.bpdr.com/en/vina-almaviva-2'], ['新浪看点：活灵魂酒标（纯白底、深红圆形图案、左右两家的名字）', 'https://k.sina.cn/article_1823348853_6cae1875020010r9a.html']],
    draw(c, w, h, L) {
      const m = w / 2, R = '#8c2a1e', K = '#1d1815', g = 'EB Garamond'; paper(c, w, h, '#fdfdfb', .3); drum(c, m, 86, 54, R, '#fdfdfb'); for (const d of [-1, 1]) drum(c, m + d * 102, 64, 19, R, '#fdfdfb');
      for (const [d, a, b] of [[-1, 'BARON PHILIPPE', 'DE ROTHSCHILD'], [1, 'VIÑA', 'CONCHA Y TORO']]) { T(c, a, m + d * 103, 104, g, 8.4, { w: 600, tr: .1, col: K }); T(c, b, m + d * 103, 115.4, g, 8.4, { w: 600, tr: .1, col: K }); }
      T(c, 'Almaviva', m, 246, 'Mrs Saint Delafield', 150, { col: K, sc: K, lw: .9, fit: 288 }); T(c, L.vin, m, 297, g, 27, { w: 500, tr: .14, col: K }); rule(c, m - 20, m + 20, 311, .8, R); T(c, 'PUENTE ALTO', m, 333, g, 14.5, { w: 600, tr: .26, col: K }); T(c, 'CHILE', m, 349, g, 11, { w: 600, tr: .3, col: K });
      T(c, 'VIÑA ALMAVIVA S.A. · PRODUCT OF CHILE', m, 376, g, 7.4, { w: 600, tr: .16, col: '#5c5049' }); T(c, '750 ml', 38, 376, g, 8.4, { w: 600, a: 'l', col: '#5c5049' }); T(c, '15% vol', w - 38, 376, g, 8.4, { w: 600, a: 'r', col: '#5c5049' });
    } });

  /* ==================== 蒙特斯欧法 ====================
     米白底，正中上方一位抱着葡萄的天使 */
  function angel(c, x, y, s, K, bg, G, W = '#f0e0b6') {
    c.save(); c.translate(x, y); c.scale(s, s); const big = fine(c), D = (p, q = .9, f = bg) => ink(c, p, q, K, f);
    /* 一根羽毛 */ const quill = (a, b, l, r, wd, tone) => { c.save(); c.translate(a, b); c.rotate(r); const p = P(`M0 ${-wd * .36}C${l * .3} ${-wd * .62} ${l * .8} ${-wd * .6} ${l * .97} ${-wd * .16}C${l * 1.01} ${wd * .06} ${l * .98} ${wd * .3} ${l * .9} ${wd * .42}C${l * .6} ${wd * .62} ${l * .25} ${wd * .52} 0 ${wd * .36}Z`); D(p, big ? .75 : 1.1, W); if (big) { c.save(); c.clip(p); c.lineWidth = .4; c.strokeStyle = K; c.beginPath(); for (let i = 1; i < l / 2.1; i++) { const X = i * 2.1; c.moveTo(X, 0); c.lineTo(X + wd * .42, wd * .62); if (i % 2 || tone > .5) { c.moveTo(X, 0); c.lineTo(X + wd * .42, -wd * .62); } } c.stroke(); c.restore(); } ln(c, [[0, 0], [l * .92, 0]], .6, K); c.restore(); };
    twice(c, () => {
      /* 翅膀：长羽、中羽、小羽三层 */ const E = curve([[9, -36], [19, -56], [36, -68], [54, -66], [68, -52], [75, -34]], 10); for (let i = 0; i <= 9; i++) { const t = 1 - i / 9, p = at(E, mix(.3, 1, t)); quill(p[0] - 2, p[1] + 2, mix(74, 92, sin(t * PI * .62)), mix(1.72, 1.22, t), 11.5, t); }
      for (let i = 0; i <= 8; i++) { const t = 1 - i / 8, p = at(E, mix(.2, 1, t)); quill(p[0] - 1.5, p[1] + 1, mix(40, 50, sin(t * PI * .7)), mix(1.76, 1.16, t), 9.5, .3); } for (let i = 0; i <= 9; i++) { const t = 1 - i / 9, p = at(E, mix(.1, .98, t)); quill(p[0] - 1, p[1], 23, mix(1.8, 1.1, t), 7.4, .8); }
      pen(c, E.map((p, i) => [p[0], p[1], mix(1, .4, i / E.length)]), K, 5.4, 1); pen(c, E.map((p, i) => [p[0] - .3, p[1] - .4, mix(1, .3, i / E.length)]), bg, 3.4, 1); if (big) for (let i = 1; i < 26; i++) { const p = at(E, i / 27); ln(c, [[p[0] - 1, p[1] - 1.4], [p[0] + .8, p[1] + 1.4]], .4, K); } });
    /* 袍子 */ const robe = P('M-9-37C-16-35-20-28-21-18C-22-6-18 6-17 18C-17 36-24 56-31 76C-20 83 20 83 31 76C24 56 17 36 17 18C18 6 22-6 21-18C20-28 16-35 9-37Z'); D(robe, 1); c.save(); c.clip(robe); for (const [a, b, q, r] of [[-12, 16, -22, 82], [-7, 20, -12, 84], [-2, 24, -3, 84], [4, 22, 7, 84], [9, 18, 16, 84], [13, 14, 24, 82]]) pen(c, [[a, b, .2], [(a + q) / 2 + 1.5, (b + r) / 2 - 6, 1], [q, r, .7]], K, big ? 1.5 : 2.2); if (big) { cut(c, robe, [-34, -40, 68, 124], (X, Y) => .85 * ss(.45, 1, abs(X + (Y > 0 ? 2 * sin(Y * .1) : 0)) / (17 + max(0, Y) * .2)) + .3 * ss(30, 84, Y) * (.5 + .5 * sin(X * .62 + Y * .02)), { a: -.35, g: 1.7, ds: 1.6, col: K }); } c.restore();
    /* 腰带、领口 */ pen(c, [[-17, 13, .5], [0, 18.6, 1], [17, 13, .5]], G, 3); pen(c, [[-17, 11.6, .4], [0, 17, 1], [17, 11.6, .4]], K, .8); pen(c, [[-17, 15.4, .4], [0, 20.6, 1], [17, 15.4, .4]], K, .8);
    /* 葡萄藤叶 */ bunch(c, 0, -13, 3.7, 7, K, G, { lw: .7, sd: 4 }); for (const [a, b, z, r] of [[-6.4, -14, 6.4, -.8], [6.4, -14, 6.4, .8]]) leaf(c, a, b, z, r, K, { fill: bg, lw: .75, lv: .45, hatch: 1 }); pen(c, [[0, -12, 1], [.6, -17, 1], [-1, -20, .5]], K, 1.6); if (big) for (const [a, b, q, r] of [[-6, -34, -3, -22], [-2.5, -33, -1.4, -23], [2.5, -33, 1.4, -23], [6, -34, 3, -22]]) pen(c, [[a, b, .3], [(a + q) / 2 + a * .08, (b + r) / 2, 1], [q, r, .2]], K, .8);
    /* 袖子和手 */ twice(c, () => { const sl = P('M10-36C18-34 24-26 26-15C27-7 25 2 20 7C17 9 13 9 11 6C10 2 10-3 11-7C12-12 11-17 8-22Z'); D(sl, .95); if (big) cut(c, sl, [6, -38, 24, 50], (X, Y) => .8 * ss(17, 27, X + (Y > -6 ? (Y + 6) * .3 : 0)) + .25, { a: .9, g: 1.7, ds: 1.4, col: K }); D(P('M12 6C9 4 5 4 2 6C1 7 1 9 3 9.6C6 10.6 10 10.4 13 8.6Z'), .8); });
    /* 头：头发两边披下来 */ c.beginPath(); c.arc(0, -53, 17, 0, TAU); c.lineWidth = 1.3; c.strokeStyle = G; c.stroke(); if (big) { c.lineWidth = .55; c.beginPath(); for (let i = 0; i < 44; i++) { const a = i / 44 * TAU, q = i % 2 ? 24 : 21; c.moveTo(cos(a) * 18.6, -53 + sin(a) * 18.6); c.lineTo(cos(a) * q, -53 + sin(a) * q); } c.stroke(); }
    const hair = P('M0-66C8-66 12-61 12-54C12-47 15-43 14-36C10-34 6-35 5-38H-5C-6-35-10-34-14-36C-15-43-12-47-12-54C-12-61-8-66 0-66Z'); D(hair, .9); D(P('M-3.6-44H3.6V-36C2-33.6-2-33.6-3.6-36Z'), .7); D(P('M0-63C5-63 7.6-59 7.4-53C7.2-47.6 4-43 0-42.4C-4-43-7.2-47.6-7.4-53C-7.6-59-5-63 0-63Z'), .8);
    twice(c, () => { if (big) for (let i = 0; i < 5; i++) pen(c, [[1 + i * 1.2, -65.4 + i * .5, .3], [8.6 + i * .7, -58 + i, 1], [9.6 + i * .7, -48, .8], [11 + i * .6, -40, .9], [9 + i * 1.1, -35.6, .2]], K, .8); pen(c, [[0, -63.4, 1], [5.2, -60.4, 1], [8, -53, .6]], K, 1.2); ln(c, [[2, -54.4], [3.5, -55], [5, -54.4]], .8, K); pen(c, [[1.6, -56.8, .3], [3.4, -57.8, 1], [5.6, -56.6, .2]], K, .7); }); ln(c, [[0, -55], [.9, -50.6], [-.2, -50.2]], .6, K); ln(c, [[-1.7, -47.6], [0, -47.1], [1.7, -47.6]], .8, K);
    c.restore();
  }
  zhen('w-montes-alpha-cabernet', { w: 8.6, y: [4.0, 13.8], glass: '#151a10', cap: { col: '#1b191c', mat: 'satin' }, foil: '#a9853f', fonts: ['EB Garamond:wght@500;600'], bawo: 4,
    shuo: '主图案是一位抱着葡萄的天使、标上写 Montes Alpha 和葡萄名，这个有把握；底色、天使的姿势、字体、金框和各行位置都是猜的，没查到讲版式和颜色的文字',
    src: [['中国葡萄酒信息网：蒙特斯酒庄（没打开，只看到搜索摘要：酒标上是手里拿着葡萄的天使）', 'http://www.winemagcn.com/a/jiuzhuangmanbu/1001.html'], ['Wine Predator：Montes Alpha 与天使', 'https://winepredator.com/2015/04/16/montes-alpha-sustainably-dry-farmed-wine-for-earth-month/']],
    draw(c, w, h, L) {
      const m = w / 2, K = '#1f1a17', G = '#a9853f', bg = '#faf6ea', g = 'EB Garamond'; paper(c, w, h, bg); box(c, 10, 10, w - 20, h - 20, 1.4, G); box(c, 14, 14, w - 28, h - 28, .6, G); angel(c, m, 100, .98, '#5d4522', bg, '#d9b96c');
      T(c, 'MONTES ALPHA', m, 231, 'Cinzel', 34, { w: 600, tr: .05, col: K, fit: 260 }); for (const d of [-1, 1]) rule(c, m + (d < 0 ? -124 : 12), m + (d < 0 ? -12 : 124), 246, .8, G); c.save(); c.translate(m, 246); c.rotate(PI / 4); c.fillStyle = G; c.fillRect(-3, -3, 6, 6); c.restore();
      T(c, 'CABERNET SAUVIGNON', m, 271, 'Cinzel', 16, { w: 600, tr: .11, col: '#7c1c26', fit: 236 }); T(c, L.vin, m, 302, 'Cinzel', 21, { w: 500, tr: .16, col: K }); T(c, 'VALLE DE COLCHAGUA', m, 326, g, 12.2, { w: 600, tr: .22, col: K }); T(c, 'DENOMINACIÓN DE ORIGEN', m, 339, g, 7.4, { w: 600, tr: .2, col: '#5f5346' });
      T(c, 'ESTATE BOTTLED BY MONTES S.A. · CHILE', m, 366, g, 7, { w: 600, tr: .12, col: '#5f5346' }); T(c, '750 ml', 34, 366, g, 8.2, { w: 600, a: 'l', col: '#5f5346' }); T(c, '14.5% vol', w - 34, 366, g, 8.2, { w: 600, a: 'r', col: '#5f5346' });
    } });
  /* ==================== 国产几款 ==================== */
  /* 一维的起伏：种子一样，出来一样 */
  const NZ = sd => { const r = RND(sd * 131 + 7), v = Array.from({ length: 64 }, r); return x => { const i = floor(x), f = x - i, u = f * f * (3 - 2 * f), a = v[((i % 64) + 64) % 64], b = v[(((i + 1) % 64) + 64) % 64]; return mix(a, b, u) * 2 - 1; }; };
  /* 一座山：S 是几个峰 [峰的 x, 峰高, 半宽]。先拿纸色盖住后面的，再顺着坡往下一笔一笔披。tone 墨有多浓，sun 亮的那边 */
  function mount(c, x0, x1, base, S, o = {}) {
    const n = NZ(o.sd || 3), col = o.col || '#2b2a28', big = fine(c), k = o.k || 1, top = x => { let y = 0; for (const [a, b, q] of S) { const t = abs(x - a) / q; y = max(y, b * (t < 1 ? (1 - t) ** (o.pw || 1.25) : 0)); } return base - y - (n(x * .11) * 5 + n(x * .31 + 9) * 2.4 + n(x * .9 + 3) * .9) * min(1, y / 22) * k; };
    const E = []; for (let x = x0; x <= x1; x += 1.6) E.push([x, top(x)]); const p = pg([...E, [x1, base + 60], [x0, base + 60]]); c.fillStyle = o.bg || '#fff'; c.fill(p); c.save(); c.globalAlpha = o.a || 1; pen(c, E.map((q, i) => [q[0], q[1], .5 + .7 * abs(n(i * .13 + 2))]), col, o.lw || 1, 1); c.clip(p);
    const r = RND((o.sd || 3) * 17 + 5), W = x1 - x0, N = floor((o.n || 300) * (big ? 1 : .3)), near = x => S.reduce((a, b) => abs(b[0] - x) / b[2] < abs(a[0] - x) / a[2] ? b : a);
    for (let i = 0; i < N; i++) { const x = x0 + r() * W, y0 = top(x), q = near(x), H = base - y0; if (H < 4) continue; const f = r() ** 1.35, y = y0 + f * H * .95, u = (x - q[0]) / q[2], side = u > 0 ? 1 : -1, sh = (o.sun || -1) * side < 0 ? 1 : .42; if (r() > sh * (1.05 - f * .75)) continue; const l = (5 + r() * 13) * k * (1 - f * .45), dx = u * l * .75 + (r() - .5) * 1.5, wv = (r() - .5) * 3 * k; pen(c, [[x, y, .3], [x + dx * .35 + wv * .5, y + l * .36, 1], [x + dx * .7 + wv, y + l * .7, .8], [x + dx, y + l, .1]], col, (o.sw || .8) * (.6 + .6 * r()) * (big ? 1 : 2), 3); }
    c.restore(); if (o.mist) { const g = c.createLinearGradient(0, base - o.mist, 0, base + 4), b = o.bg || '#ffffff'; g.addColorStop(0, b + '00'); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(x0 - 2, base - o.mist, W + 4, o.mist + 62); } return top;
  }
  /* 一棵松树：弯的干，一层层的云头 */
  function pine(c, x, y, s, col, bg, sd = 1, dir = 1) { const r = RND(sd * 91 + 3), big = fine(c); c.save(); c.translate(x, y); c.scale(s * dir, s); for (const a of [-5, 0, 5]) pen(c, [[0, -4, 3], [a * .5, 2, 2.4], [a * 1.3, 7, .6]], col); pen(c, [[0, 0, 5.4], [-3, -14, 4.4], [3, -30, 3.6], [-1, -46, 2.8], [3, -58, 2], [2, -67, 1.2]], col); if (big) for (let i = 0; i < 16; i++) ln(c, [[-1.6 + r() * 3, -2 - i * 3], [-.4 + r() * 2.4, -4.4 - i * 3]], .3, bg);
    for (const [a, b, q, w] of [[-20, -30, 17, 6], [19, -38, 18, 6], [-14, -49, 15, 5.4], [16, -57, 14, 5], [2, -67, 13, 5.4]]) { pen(c, [[a * .1, b + 5, 1.6], [a * .55, b + 2.5, 1.2], [a, b + 1, .5]], col); const e = new Path2D(); e.moveTo(a - q, b + 1.5); for (let i = 0; i < 5; i++) { const u = a - q + (i + .5) * q * .4, v = b - w * (.8 + .5 * sin((i + .5) / 5 * PI)); e.quadraticCurveTo(u - q * .08, v - 1, a - q + (i + 1) * q * .4, i === 4 ? b + 1.5 : b - w * .55 * sin((i + 1) / 5 * PI)); } e.closePath(); ink(c, e, .7, col, bg); c.save(); c.clip(e); c.lineWidth = big ? .5 : 1; c.strokeStyle = col; c.beginPath(); for (let i = 0; i < (big ? 46 : 14); i++) { const u = a - q + r() * q * 2, v = b + 1.5 - r() * w * 1.1; c.moveTo(u, v + 1.6); c.lineTo(u - 1.2 + r() * 2.4, v - 2.2); } c.stroke(); c.restore(); } c.restore(); }
  /* 一座房子：灰瓦、翘角 */
  function hut(c, x, y, s, col, bg) { c.save(); c.translate(x, y); c.scale(s, s); ink(c, P('M-17 0V-11H17V0Z'), .8, col, bg); for (const a of [-11, -4, 4, 11]) ln(c, [[a, 0], [a, -11]], .6, col); ink(c, P('M-3-8H3V0H-3Z'), .5, col, col); const q = P('M-23-10C-17-11-13-16-11-21H11C13-16 17-11 23-10C15-9-15-9-23-10Z'); ink(c, q, .9, col, bg); if (fine(c)) { c.save(); c.clip(q); for (let i = -10; i <= 10; i++) ln(c, [[i, -21], [i * 2.2, -9]], .45, col); c.restore(); } ln(c, [[-11.6, -21.4], [11.6, -21.4]], 1.5, col); c.restore(); }
  /* 一方印：几个字排成两列，从右往左念 */
  function seal(c, x, y, s, str, col = '#b0281f', fg = '#fbf3e4') { c.save(); c.translate(x, y); c.fillStyle = col; c.beginPath(); c.roundRect(0, 0, s, s, s * .08); c.fill(); if (fine(c)) { const r = RND(9); c.fillStyle = fg; c.globalAlpha = .5; for (let i = 0; i < 26; i++) { const a = r() * 4, q = r() * s; c.beginPath(); c.arc(a < 1 ? q : a < 2 ? s : a < 3 ? q : 0, a < 1 ? 0 : a < 2 ? q : a < 3 ? s : q, s * .014 * (1 + r()), 0, TAU); c.fill(); } c.globalAlpha = 1; } c.lineWidth = s * .025; c.strokeStyle = fg; c.strokeRect(s * .07, s * .07, s * .86, s * .86); [...str].forEach((g, i) => { const n = str.length, k = n > 2 ? 2 : 1, z = n > 2 ? s * .38 : s * .4; T(c, g, k > 1 ? s * (i < 2 ? .7 : .3) : s * .5, (i % 2 ? .84 : .44) * s, 'Noto Serif SC', z, { w: 600, col: fg }); }); c.restore(); }
  const ZH = 'Noto Serif SC';

  /* ---------- 瓏岱：一幅横着展开的水墨山水 ---------- */
  function scroll(c, w, y0, y1, K, bg) {
    const H = y1 - y0, big = fine(c); c.save(); c.beginPath(); c.rect(0, y0 - 40, w, H + 40); c.clip();
    mount(c, -10, w * .56, y0 + H * .46, [[w * .13, H * .5, w * .16], [w * .27, H * .34, w * .15], [w * .42, H * .24, w * .14]], { sd: 4, bg, col: K, a: .42, n: 520, mist: H * .26, sw: .7 }); mount(c, w * .46, w + 10, y0 + H * .48, [[w * .66, H * .38, w * .15], [w * .8, H * .56, w * .15], [w * .97, H * .36, w * .14]], { sd: 9, bg, col: K, a: .42, n: 560, mist: H * .26, sw: .7, sun: 1 });
    mount(c, w * .18, w * .86, y0 + H * .64, [[w * .38, H * .3, w * .15], [w * .54, H * .42, w * .17], [w * .7, H * .26, w * .14]], { sd: 14, bg, col: K, a: .72, n: 620, mist: H * .2, sw: .8 });
    /* 云带 */ c.strokeStyle = K; for (const [a, b, q, z] of [[.2, .52, 58, .5], [.8, .56, 66, .5], [.46, .665, 80, .6]]) for (let i = 0; i < (big ? 4 : 2); i++) { c.globalAlpha = z * (1 - i * .18); const X = w * a + i * 9 - 10, Y = y0 + H * b + i * 3.1; ln(c, curve([[X - q, Y], [X - q * .4, Y - 2.4 + i], [X + q * .2, Y + .8], [X + q, Y - 1.4]], 6), .6, K); } c.globalAlpha = 1;
    /* 梯田：一道道石坎顺着山包绕，两头收进山谷里。X 左边、W 多宽、n 几道、y 山包顶、hh 多高、dl/dr 哪头往下收 */
    const T3 = (X, W, n, y, hh, sd, dl, dr) => { const N = NZ(sd), f = (i, x) => { const u = (x - X) / W, t = i / n; return y + hh * (1 - (1 - t) ** 1.3) + ((u - .5) * 2) ** 2 * hh * .3 * (1 - t * .6) + N(x * .018 + i * .12) * 2.6 + (dl ? hh * 1.25 * (1 - ss(0, .34, u)) ** 1.6 * (1 - t * .5) : 0) + (dr ? hh * 1.25 * (1 - ss(0, .34, 1 - u)) ** 1.6 * (1 - t * .5) : 0); };
      for (let i = 0; i < n; i++) { const E = []; for (let x = X; x <= X + W; x += 3) E.push([x, f(i, x)]); c.fillStyle = bg; c.fill(pg([...E, [X + W, y1 + 20], [X, y1 + 20]])); c.globalAlpha = .8; pen(c, E.map((q, j) => [q[0], q[1], .55 + .5 * abs(N(j * .2 + i))]), K, .95, 1); const g = hh / n; if (big) { c.strokeStyle = K; c.lineWidth = .35; c.beginPath(); for (let x = X + (i % 2) * 2; x < X + W; x += 4.2 + (i % 3) * .5) { const q = f(i, x); c.moveTo(x, q + .7); c.lineTo(x + .5, q + g * .22); } c.stroke(); } c.globalAlpha = 1; c.lineWidth = big ? .5 : .9; c.strokeStyle = K; c.beginPath(); const st = mix(6, 10, i / n) * (big ? 1 : 1.7); for (let x = X + (i % 2 ? st / 2 : 0) + 2; x < X + W; x += st) { const q = f(i, x) - .3, z = mix(1, 1.9, i / n); c.moveTo(x, q); c.lineTo(x, q - z * 1.2); c.moveTo(x + z, q - z * 1.5); c.arc(x, q - z * 1.5, z, 0, TAU * .72); } c.stroke(); } };
    T3(w * .4, w * .64, 7, y0 + H * .665, H * .36, 8, 1, 0); T3(-14, w * .66, 7, y0 + H * .69, H * .34, 3, 0, 1);
    for (const [a, b, r, sd] of [[.475, .735, 7, 3], [.62, .765, 8, 6]]) crown(c, w * a, y0 + H * b, r, r * .9, K, { sd, bg, n: 70 }); hut(c, w * .515, y0 + H * .765, .72, K, bg); hut(c, w * .575, y0 + H * .79, .92, K, bg); for (const [a, b, r, sd] of [[.462, .77, 5, 9], [.632, .795, 6, 12]]) crown(c, w * a, y0 + H * b, r, r * .86, K, { sd, bg, n: 60 });
    /* 近处一块石头、两棵松 */ mount(c, -8, w * .27, y1 + 6, [[w * .05, H * .24, w * .14], [w * .16, H * .13, w * .1]], { sd: 21, bg, col: K, n: 340, sw: 1.15, lw: 1.5 }); pine(c, w * .085, y1 - H * .165, 1.24, K, bg, 2, 1);
    /* 鸟 */ for (const [a, b, z] of [[.47, .12, 1], [.51, .085, .8], [.545, .13, .7]]) pen(c, [[w * a - 5 * z, y0 + H * b - 1, .2], [w * a - 1.6 * z, y0 + H * b - 2.4 * z, 1], [w * a, y0 + H * b, .6], [w * a + 2 * z, y0 + H * b - 2.8 * z, 1], [w * a + 6 * z, y0 + H * b - 2 * z, .2]], K, 1.1); c.restore();
  }
  zhen('w-long-dai', { w: 9.6, y: [4.8, 14.0], glass: '#12150e', cap: { col: '#211c1c', mat: 'satin' }, fonts: ['EB Garamond:wght@500;600'], bawo: 4, han: '瓏岱蓬莱丘山谷',
    shuo: '像一幅展开的卷轴、水墨路子的山水绕着瓶子走、中文“瓏岱”和英文 Long Dai 一样大、有梯田，这些有把握；山水是自己画的，画在上头还是下头、字体、小字的位置和瓶帽颜色是猜的',
    src: [['The Drinks Business：中国酒标怎么算好（原文打不开，只看到搜索摘要：瓏岱的山水像卷轴，中英文名一样大）', 'https://www.thedrinksbusiness.com/2025/07/what-makes-a-good-wine-label-in-china/'], ['Vino Joy：拉菲发布瓏岱（标上藏着的刻纹和瓶封芯片）', 'https://vino-joy.com/2019/07/04/dbr-lafite-unveils-its-high-end-chinese-wine/']],
    draw(c, w, h, L) {
      const m = w / 2, K = '#232120', bg = '#f8f5ec', g = 'EB Garamond'; paper(c, w, h, bg, .5); scroll(c, w, 142, h - 18, K, bg); c.fillStyle = bg; c.fillRect(0, h - 18, w, 18); rule(c, 0, w, h - 18, .8, K);
      T(c, '瓏岱', m, 74, ZH, 47, { w: 600, tr: .34, col: K }); T(c, 'LONG DAI', m, 119, g, 46, { w: 500, tr: .1, col: K }); T(c, L.vin, m, 144, g, 16.5, { w: 500, tr: .22, col: K }); T(c, 'DOMAINES BARONS DE ROTHSCHILD (LAFITE)', m - 6, h - 6.4, g, 6.8, { w: 600, tr: .13, col: K }); T(c, '750 ml', 44, h - 6.4, g, 8, { w: 600, a: 'l', col: K }); T(c, '蓬莱 · 丘山谷', w - 40, h - 6.4, ZH, 7, { w: 600, a: 'r', tr: .06, col: K });
    } });
  /* ---------- 张裕解百纳：老公司的大门楼 ---------- */
  function gate(c, x, y, s, K, bg) {
    c.save(); c.translate(x, y); c.scale(s, s); const big = fine(c), D = (p, q = .8, f = bg) => ink(c, p, q, K, f), R = (a, b, w, h, q = .8, f = bg) => D(P(`M${a} ${b}h${w}v${h}h${-w}Z`), q, f), sh = (p, b, k, o = {}) => big && cut(c, p, b, k, { g: 1.75, col: K, ...o });
    for (const [a, b, rx, ry, sd] of [[-132, -40, 20, 26, 3], [-112, -66, 22, 20, 8], [-80, -78, 22, 17, 5], [84, -78, 23, 17, 9], [116, -64, 22, 21, 4], [134, -38, 18, 26, 7], [-52, -84, 14, 12, 12], [54, -85, 14, 12, 15]]) crown(c, a, b, rx, ry, K, { sd, bg, k: .95 }); for (const [a, b] of [[-128, -30], [128, -30]]) pen(c, [[a, 0, 4], [a + 1, -16, 3], [a, b, 2]], K);
    /* 两边的门房 */ for (const d of [-1, 1]) { c.save(); c.scale(d, 1); const W = P('M38 0V-60H112V0Z'); D(W); stone(c, W, [38, -60, 74, 60], K, .32, 4, 9, 5); if (d > 0) sh(W, [38, -60, 74, 60], .22, { a: .7 }); for (const a of [42, 103]) { R(a, -60, 7, 60); if (big) for (let i = 1; i < 12; i++) ln(c, [[a, -i * 5], [a + 7, -i * 5]], .35, K); if (d > 0) sh(P(`M${a + 4} 0V-60H${a + 7}V0Z`), [a + 4, -60, 3, 60], .5, { a: PI / 2 }); }
      for (const a of [64, 88]) { D(arch(a, -14, 17, 34), .8); if (big) for (let i = 0; i < 7; i++) { const q = -PI + i / 6 * PI; ln(c, [[a + cos(q) * 6, -39.5 + sin(q) * 6], [a + cos(q) * 8.5, -39.5 + sin(q) * 8.5]], .4, K); } D(arch(a, -14, 12, 31.5), .6, K); c.strokeStyle = bg; c.lineWidth = .8; c.beginPath(); c.moveTo(a, -14); c.lineTo(a, -45); for (const v of [-21, -28, -35]) { c.moveTo(a - 6, v); c.lineTo(a + 6, v); } c.stroke(); R(a - 10, -14, 20, 2.4, .7); }
      R(36, -66, 80, 6, .8); if (big) for (let i = 0; i < 19; i++) R(38 + i * 4.1, -60, 2, 2, .35, K); R(38, -78, 76, 2.2, .7); for (let i = 0; i < (big ? 18 : 9); i++) { const a = 40.5 + i * (big ? 4.2 : 8.4); D(P(`M${a - .7} -66.4C${a - 2} -69 ${a - 2} -72 ${a - .6} -75.8H${a + .6}C${a + 2} -72 ${a + 2} -69 ${a + .7} -66.4Z`), .4); } for (const a of [38, 108]) { R(a, -80, 7, 14, .7); D(P(`M${a + 1}-80C${a - 1.4}-85 ${a + 1}-88 ${a + 3.5}-88C${a + 6}-88 ${a + 8.4}-85 ${a + 6}-80Z`), .7); D(P(`M${a + 2.2}-88H${a + 4.8}L${a + 3.5}-92Z`), .6, K); } R(36, -6, 78, 6, .7); c.restore(); }
    /* 当中的门楼 */ const C = P('M-40 0V-82H40V0Z'); D(C, .9); stone(c, C, [-40, -82, 80, 82], K, .32, 4.6, 10, 8); for (const d of [-1, 1]) for (const a of [30]) { const q = P(`M${d * a - (d < 0 ? 9 : 0)} 0v-82h9V0Z`); D(q, .9); if (big) for (let i = 1; i < 14; i++) ln(c, [[d * a - (d < 0 ? 9 : 0), -i * 6], [d * a + (d < 0 ? 0 : 9), -i * 6]], .8, K); sh(q, [d < 0 ? -39 : 30, -82, 9, 82], (X) => .55 * ss(d < 0 ? -36 : 33, d < 0 ? -30 : 39, X), { a: PI / 2 }); }
    /* 拱门 */ D(P('M-25 0V-40A25 25 0 0 1 25-40V0Z'), .9); if (big) for (let i = 0; i <= 14; i++) { const q = -PI + i / 14 * PI; ln(c, [[cos(q) * 20, -40 + sin(q) * 20], [cos(q) * 25, -40 + sin(q) * 25]], .5, K); } D(P('M-20 0V-40A20 20 0 0 1 20-40V0Z'), .9, K); c.save(); c.clip(P('M-20 0V-40A20 20 0 0 1 20-40V0Z')); c.strokeStyle = bg; c.lineWidth = big ? .7 : 1.1; c.beginPath(); for (let i = -8; i <= 8; i += big ? 1 : 2) { c.moveTo(i * 2.3, 0); c.lineTo(i * 2.3, -40); } for (const v of [-1.4, -20, -39, -41]) { c.moveTo(-20, v); c.lineTo(20, v); } for (let i = 1; i < 10; i++) { const q = -PI + i / 10 * PI; c.moveTo(cos(q) * 4, -41 + sin(q) * 4); c.lineTo(cos(q) * 20, -41 + sin(q) * 20); } c.stroke(); c.beginPath(); for (const r of [4, 12]) c.arc(0, -41, r, PI, TAU); c.stroke(); for (const d of [-1, 1]) { c.beginPath(); c.arc(d * 10, -29.6, 5, 0, TAU); c.stroke(); } c.lineWidth = 1.5; ln(c, [[0, 0], [0, -40]], 1.6, bg); c.restore(); D(P('M-3.4-59.4L-4.6-69H4.6L3.4-59.4Z'), .8);
    /* 檐口、招牌、山花 */ R(-45, -88, 90, 6, .9); if (big) for (let i = 0; i < 21; i++) R(-43 + i * 4.15, -82, 2, 2.2, .35, K); R(-40, -107, 80, 19, .9); R(-36, -104.5, 72, 14, .6); T(c, '張裕釀酒公司', 0, -93.4, 'Noto Serif SC', 11, { w: 600, tr: .05, col: K, fit: 66 });
    D(P('M-42-107C-42-113-37-116-32-114.5C-29-113.4-29-109.6-32-109.4C-27-108-24-113-23-119C-20-133-10-140 0-140C10-140 20-133 23-119C24-113 27-108 32-109.4C29-109.6 29-113.4 32-114.5C37-116 42-113 42-107Z'), .95); if (big) { ink(c, P('M-19-109C-19-126-10-135.4 0-135.4C10-135.4 19-126 19-109'), .5, K); sh(P('M4-109V-136C14-134 20-122 23-109Z'), [4, -138, 20, 30], .42, { a: .8 }); } c.beginPath(); c.arc(0, -121, 8, 0, TAU); c.fillStyle = bg; c.fill(); c.lineWidth = .8; c.strokeStyle = K; c.stroke(); bunch(c, 0, -127, 1.75, 5, K, bg, { lw: .5, sd: 3 });
    ln(c, [[0, -140], [0, -166]], .9, K); c.beginPath(); c.arc(0, -142, 2.4, 0, TAU); c.fillStyle = K; c.fill(); D(P('M0-166C8-169 13-163 22-166V-154C13-151 8-157 0-154Z'), .8); sh(P('M0-166C8-169 13-163 22-166V-154C13-151 8-157 0-154Z'), [0, -170, 24, 18], (X) => .5 + .4 * sin(X * .5), { a: PI / 2 });
    /* 地 */ ln(c, [[-150, 0], [150, 0]], 1, K); if (big) { const r = RND(4); c.lineWidth = .45; c.strokeStyle = K; c.beginPath(); for (let i = 0; i < 5; i++) { const Y = 2.5 + i * i * .9 + i * 1.6, q = 60 + i * 20; for (let X = -q; X < q; X += 7 + i * 3 + r() * 5) { c.moveTo(X, Y); c.lineTo(X + 4 + i * 2 + r() * 4, Y); } } c.stroke(); } R(-24, 0, 48, 3, .8); R(-28, 3, 56, 3.4, .8); c.restore();
  }
  zhen('w-changyu-noble-dragon', { w: 8.8, y: [3.6, 14.4], glass: '#171b11', cap: { col: '#1a1715', mat: 'satin' }, foil: '#b08d3e', fonts: ['Cinzel:wght@700', 'EB Garamond:wght@500;600'], bawo: 4, han: '张裕解百纳干红葡萄酒特选级烟台酿股份有限公司百年張釀',
    shuo: '中间最显眼的是张裕老公司的大门楼、门楼上有“张裕酿酒公司”、一方“百年张裕”的印、英文 Changyu Noble Dragon、特选级配黑金两色、底下有厂名，这些有把握；门楼是自己画的，版式、字体、瓶帽颜色是猜的，N158 近几年换过标，这里画的是 2018 年前后第九代那一路',
    src: [['澎湃新闻：张裕解百纳第九代（百年张裕印章、英文名、老门楼）', 'https://m.thepaper.cn/newsDetail_forward_1873600?commTag=true'], ['新浪：第九代解百纳各等级的颜色（没打开，只看到搜索摘要：特选级是黑金）', 'https://news.sina.cn/2018-01-15/detail-ifyqqciz7191975.d.html?vt=4'], ['搜狐：真假解百纳酒标怎么看（门楼上方的字、厂名、等级的位置）', 'https://m.sohu.com/n/353803599/']],
    draw(c, w, h, L) {
      const m = w / 2, K = '#1f1a16', G = '#b08d3e', bg = '#fbf8ee'; paper(c, w, h, bg, .6); box(c, 9, 9, w - 18, h - 18, 3, K); box(c, 13.5, 13.5, w - 27, h - 27, 1, G); seal(c, 28, 28, 36, '百年张裕'); T(c, 'SINCE', w - 46, 44, 'Cinzel', 8, { w: 600, tr: .2, col: G }); T(c, '1892', w - 46, 59, 'Cinzel', 14.5, { w: 600, tr: .06, col: K });
      gate(c, m, 194, .92, '#2a231c', bg); T(c, '张裕解百纳', m, 260, ZH, 44, { w: 600, tr: .1, col: K, sc: K, lw: .9 }); T(c, 'CHANGYU NOBLE DRAGON', m, 284, 'Cinzel', 14.6, { w: 700, tr: .1, col: K, fit: 244 }); T(c, '干红葡萄酒', m - 92, 306, ZH, 11, { w: 600, a: 'l', tr: .16, col: '#4c4238' }); T(c, 'DRY RED WINE', m + 92, 305.6, 'Cinzel', 9, { w: 600, a: 'r', tr: .16, col: '#4c4238' }); rule(c, m - 21, m - 5, 302, .8, G);
      c.fillStyle = '#17130f'; c.fillRect(14, 320, w - 28, 48); rule(c, 14, w - 14, 322.4, 1.2, G); rule(c, 14, w - 14, 365.6, 1.2, G); T(c, L.vin, m, 351, 'Cinzel', 22, { w: 600, tr: .14, col: '#e7cd8c' }); T(c, 'N158', 34, 350, 'Cinzel', 17, { w: 600, a: 'l', tr: .06, col: '#d9bd76' }); T(c, '特选级', w - 32, 350, ZH, 16.5, { w: 600, a: 'r', tr: .12, col: '#d9bd76' });
      T(c, '烟台张裕葡萄酿酒股份有限公司', m, 386, ZH, 10, { w: 600, tr: .14, col: K, fit: 270 }); T(c, 'YANTAI CHANGYU PIONEER WINE CO., LTD.', m, 401, 'Cinzel', 7.4, { w: 600, tr: .12, col: '#5a4f43', fit: 270 }); T(c, '750 ml', 26, 412, 'EB Garamond', 8.4, { w: 600, a: 'l', col: '#5a4f43' }); T(c, '12.5% vol', w - 26, 412, 'EB Garamond', 8.4, { w: 600, a: 'r', col: '#5a4f43' });
    } });
  /* ---------- 长城五星 ---------- 一道长城顺着山脊翻过来，近大远小 */
  /* 一段城墙：q 是墙脚线 [x, y, 墙高]，外面一排垛口，里头还露出一条马道 */
  function wall(c, q0, K, bg, o = {}) {
    const q = curve(q0, 9), big = fine(c), len = [0]; for (let i = 1; i < q.length; i++) len.push(len[i - 1] + hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1])); const L = len[len.length - 1], at2 = s => { let i = 1; while (i < q.length - 1 && len[i] < s) i++; const t = cl((s - len[i - 1]) / (len[i] - len[i - 1] || 1)), a = q[i - 1], b = q[i]; return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]; };
    const crn = (off, k) => { let s = 0, up = true; const o2 = [at2(0)].map(p => [p[0], p[1] - p[2] * off]); while (s < L) { const a = at2(s), g = a[2] * (up ? .3 : .2) * (big ? 1 : 1.6), b = at2(min(L, s + g)), hh = up ? .24 * k : 0; o2.push([a[0], a[1] - a[2] * (off + hh)], [b[0], b[1] - b[2] * (off + hh)]); s += g; up = !up; } return o2; };
    /* 里侧那排 */ const far = crn(1.26, .8), fp = pg([...far, ...[...q].reverse().map(p => [p[0], p[1] - p[2] * .9])]); ink(c, fp, .7, K, bg); if (big) cut(c, fp, [0, 0, 400, 260], .28, { g: 1.5, col: K });
    /* 外侧墙面 */ const near = crn(.98, 1), np = pg([...near, ...[...q].reverse().map(p => [p[0], p[1] + p[2] * .12])]); ink(c, np, .85, K, bg); ln(c, q.map(p => [p[0], p[1] - p[2] * .84]), .7, K); ln(c, q.map(p => [p[0], p[1] - p[2] * .78]), .45, K);
    if (big) { c.save(); c.clip(np); c.strokeStyle = K; c.lineWidth = .34; c.beginPath(); for (let r = 0; r < 7; r++) { const f = p => [p[0], p[1] - p[2] * (.68 - r * .115)]; q.forEach((p, i) => { const a = f(p); i ? c.lineTo(a[0], a[1]) : c.moveTo(a[0], a[1]); }); let s = r % 2 ? 2 : 0; while (s < L) { const a = at2(s), u = a[1] - a[2] * (.68 - r * .115); c.moveTo(a[0], u); c.lineTo(a[0], u + a[2] * .115); s += a[2] * .3 + 1; } } c.stroke(); cut(c, np, [0, 0, 400, 260], (x, y) => o.sh || .16, { g: 1.7, a: PI / 2 + .1, col: K }); c.restore(); }
  }
  /* 敌楼 */
  function tower(c, x, y, h, K, bg) { c.save(); c.translate(x, y); c.scale(h / 40, h / 40); const big = fine(c), D = (p, q = 1, f = bg) => ink(c, p, q, K, f), B = P('M-24 5L-21-46H21L24 5Z'); D(B, 1.1); stone(c, B, [-24, -46, 48, 51], K, .4, 4.4, 9, 7); cut(c, P('M7 5V-46H21L24 5Z'), [6, -46, 20, 52], .42, { a: PI / 2, g: 2, col: K }); for (const a of [-12, 0, 12]) { D(arch(a, -24, 6.4, 13), .8, K); } D(arch(0, 5, 9, 17), .8, K); D(P('M-24-46H24V-50H-24Z'), .9); const o = []; for (let i = 0; i < 7; i++) { const a = -24 + i * 6.857 + (i ? 0 : 0); o.push([a, -50], [a, -57.5], [a + 4.4, -57.5], [a + 4.4, -50]); } D(pg([[-24, -50], ...o, [24, -50]]), .9);
    /* 楼上的铺房 */ D(P('M-13-57V-68H13V-57Z'), .9); for (const a of [-7, 0, 7]) D(P(`M${a - 1.8}-58V-65H${a + 1.8}V-58Z`), .4, K); D(P('M-19-67.4C-14-70-11-74-9.4-78H9.4C11-74 14-70 19-67.4Z'), .9); if (big) { for (let i = -6; i <= 6; i++) ln(c, [[i * 1.5, -78], [i * 2.7, -68]], .4, K); } ln(c, [[-10.4, -78.4], [10.4, -78.4]], 1.6, K); c.restore(); }
  const star = (c, x, y, r, col, lo) => { const p = k => { const e = new Path2D(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, q = i % 2 ? r * .39 : r; e[i ? 'lineTo' : 'moveTo'](x + cos(a) * q * k, y + sin(a) * q * k); } e.closePath(); return e; }; c.fillStyle = col; c.fill(p(1)); if (lo && fine(c)) { c.fillStyle = lo; for (let i = 0; i < 5; i++) { const a = -PI / 2 + i * TAU / 5, b = a + PI / 5; c.fill(pg([[x, y], [x + cos(a) * r, y + sin(a) * r], [x + cos(b) * r * .39, y + sin(b) * r * .39]])); } } };
  function bigwall(c, w, y0, y1, K, bg) {
    const H = y1 - y0; c.save(); c.beginPath(); c.rect(0, y0, w, H); c.clip(); const X = x => x * w / 352, Y = y => y0 + y * H / 150;
    /* 云 */ for (const [a, b, q] of [[60, 26, 40], [296, 20, 46], [112, 14, 26]]) for (let i = 0; i < 3; i++) ln(c, curve([[X(a) - q + i * 9, Y(b) + i * 3], [X(a) - q * .3, Y(b) - 1.6 + i * 3], [X(a) + q * .3, Y(b) + 1 + i * 3], [X(a) + q - i * 5, Y(b) - .6 + i * 3]], 5), .5, K);
    const M = (S, base, o) => mount(c, 0, w, Y(base), S.map(([a, b, q]) => [X(a), b * H / 150, X(q)]), { bg, col: K, ...o });
    M([[40, 44, 74], [128, 58, 78], [232, 70, 92], [330, 52, 78]], 92, { sd: 31, a: .5, n: 620, sw: .6, mist: 26 }); wall(c, [[X(176), Y(84), 2.4], [X(190), Y(62), 2.6], [X(206), Y(41), 3], [X(226), Y(27), 3.4], [X(246), Y(30), 4], [X(268), Y(41), 5], [X(284), Y(48), 6]], K, bg); tower(c, X(230), Y(28), 8, K, bg);
    M([[96, 36, 80], [196, 40, 82], [292, 60, 88]], 112, { sd: 37, a: .75, n: 680, sw: .8, mist: 20, sun: 1 }); wall(c, [[X(296), Y(57), 7], [X(282), Y(61), 8], [X(262), Y(72), 9.4], [X(238), Y(80), 11], [X(212), Y(78), 12.4], [X(190), Y(81), 14]], K, bg); tower(c, X(292), Y(60), 15, K, bg);
    M([[60, 34, 100], [176, 46, 96], [330, 32, 80]], 130, { sd: 43, n: 700, sw: .95, mist: 14 }); wall(c, [[X(178), Y(90), 15.5], [X(160), Y(92), 17], [X(134), Y(100), 20], [X(106), Y(104), 23], [X(74), Y(102), 27], [X(38), Y(108), 32], [X(-12), Y(120), 38]], K, bg, { sh: .22 }); tower(c, X(178), Y(94), 27, K, bg);
    M([[20, 26, 90], [250, 40, 120], [340, 46, 90]], 158, { sd: 51, n: 760, sw: 1.15, lw: 1.3 }); for (const [a, b, r, sd] of [[212, 140, 9, 2], [232, 134, 12, 5], [258, 128, 13, 8], [284, 131, 12, 14], [312, 122, 13, 11], [338, 116, 14, 17], [246, 142, 10, 20], [272, 144, 11, 23], [300, 140, 13, 26], [330, 136, 15, 29], [190, 146, 8, 32]]) crown(c, X(a), Y(b), r, r * .78, K, { sd, bg }); pine(c, X(296), Y(147), 1.02, K, bg, 6, -1); c.restore();
  }
  zhen('w-greatwall-five-star', { w: 8.8, y: [4.0, 14.0], glass: '#161a10', cap: { col: '#7a1219', mat: 'satin' }, foil: '#b98f3a', fonts: ['Cinzel:wght@700', 'EB Garamond:wght@500;600'], bawo: 3, han: '长城五星赤霞珠干红葡萄酒河北怀来沙',
    shuo: '五颗星、长城的图案、“长城”两个字当牌子、赤霞珠干红，这几样照名字和印象有把握；底色、颜色怎么配、谁上谁下全是猜的，没查到讲这张标的文字',
    draw(c, w, h, L) {
      const m = w / 2, K = '#4a3320', G = '#b98f3a', R = '#a0161d', bg = '#fbf7ea'; paper(c, w, h, bg, .6); box(c, 9, 9, w - 18, h - 18, 1.6, G); box(c, 13, 13, w - 26, h - 26, .6, G); for (let i = -2; i <= 2; i++) star(c, m + i * 29, 36 + abs(i) * abs(i) * 1.1, i ? 9.4 : 11.4, G, '#8d6821');
      c.save(); c.translate(13.5, 0); bigwall(c, w - 27, 52, 206, K, bg); c.restore(); rule(c, 13.5, w - 13.5, 206, 1, G);
      T(c, '长城', m, 258, ZH, 50, { w: 600, tr: .34, col: R, sc: R, lw: 1.5 }); T(c, 'GREATWALL', m, 278, 'Cinzel', 14.5, { w: 700, tr: .34, col: R });
      c.fillStyle = R; c.fillRect(13.5, 290, w - 27, 32); rule(c, 13.5, w - 13.5, 292.2, .8, '#e4c67c'); rule(c, 13.5, w - 13.5, 319.8, .8, '#e4c67c'); T(c, '五 星', m - 58, 312, ZH, 17, { w: 600, tr: .1, col: '#f4dfa4' }); T(c, 'FIVE STAR', m + 46, 311.6, 'Cinzel', 14.5, { w: 600, tr: .16, col: '#f4dfa4' });
      T(c, '赤霞珠干红葡萄酒', m, 342, ZH, 14, { w: 600, tr: .22, col: '#2a1d15' }); T(c, 'CABERNET SAUVIGNON', m, 356, 'Cinzel', 9.4, { w: 600, tr: .2, col: '#5b4835' }); T(c, L.vin, m, 377, 'Cinzel', 16, { w: 600, tr: .16, col: R });
      T(c, '河北怀来 · 沙城', 36, 376, ZH, 7.6, { w: 600, a: 'l', tr: .06, col: '#5b4835' }); T(c, '750 ml   14% vol', w - 36, 376, 'EB Garamond', 8.6, { w: 600, a: 'r', col: '#5b4835' });
    } });

  /* ---------- 敖云 ---------- 黑底，AO YUN 五个字母是一缕一缕的云，中文名浮在云上头 */
  function clouds(c, x, base, K, k = 1) {
    c.save(); c.translate(x, base); c.scale(k, k); const big = fine(c), n = big ? 5 : 3, g = big ? 2.5 : 4.2, lw = big ? 1.3 : 2.4, Q = .72;
    /* 一缕：n 根线并排走；s 是往哪边卷，走到头收拢，最外头那根一路卷进去成个云头 */
    const band = (pts, m, g, lw, s = 0) => { const q = curve(pts, 10), N = q.length, H = (m - 1) * g * Q / 2;
      for (let i = 0; i < m; i++) { const o = (i - (m - 1) / 2) * g, out = q.map((p, j) => { const a = q[max(0, j - 1)], b = q[min(N - 1, j + 1)], l = hypot(b[0] - a[0], b[1] - a[1]) || 1, t = j / (N - 1), u = cl((t - .5) / .5), f = s ? mix(1, Q, u * u * (3 - 2 * u)) : 1; return [p[0] - (b[1] - a[1]) / l * o * f, p[1] + (b[0] - a[0]) / l * o * f, s ? mix(.35, 1, cl(t * 6)) : mix(.35, 1, sin(cl(t * 1.02) * PI) ** .4)]; });
        if (s) { const e = q[N - 1], a = q[N - 2], l = hypot(e[0] - a[0], e[1] - a[1]) || 1, nx = -(e[1] - a[1]) / l, ny = (e[0] - a[0]) / l, r0 = H, X = e[0] + nx * s * (H + r0), Y = e[1] + ny * s * (H + r0), la = o * Q - s * (H + r0), rk = (abs(la) - r0) / (2 * H), sw = rk > .99 ? 8.2 : rk < .01 ? .5 : mix(1.6, 4.4, rk), M = Math.ceil(sw * 7);
          for (let u = 1; u <= M; u++) { const f = sw * u / M, z = 1 - .108 * f, C = cos(s * f), S = sin(s * f), vx = nx * la * z, vy = ny * la * z; out.push([X + vx * C - vy * S, Y + vx * S + vy * C, mix(1, .45, (u / M) ** 2)]); } }
        pen(c, out, K, lw, 1); } };
    /* A */ band([[-73, 0], [-83, -22], [-94, -44], [-105, -55], [-116, -44], [-128, -22], [-139, -2]], n, g, lw, 1); band([[-124, -17], [-113, -22], [-101, -15], [-88, -19]], 3, g, lw * .9);
    /* O：一圈套一圈 */ c.strokeStyle = K; c.lineWidth = lw; for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * g; c.beginPath(); c.ellipse(-36, -35, 28 + o, 35 + o, 0, 0, TAU); c.stroke(); }
    /* Y */ band([[55, 0], [55, -18], [53, -35], [43, -47], [32, -62], [27, -82]], n, g, lw, -1); band([[59.6, -39], [68, -48.4], [78, -62], [84, -82]], n, g, lw, 1);
    /* U */ band([[101, -60], [100, -38], [103, -14], [119, -2], [136, -14], [140, -38], [139, -60]], n, g, lw);
    /* N */ band([[158, 0], [158, -22], [159, -42], [165, -47], [174, -32], [186, -11], [194, -2], [200, -9], [200, -28], [200, -52]], n, g, lw, 1);
    c.restore();
  }
  zhen('w-ao-yun', { w: 9.0, y: [4.2, 13.6], glass: '#11130e', cap: { col: '#1a1a1c', mat: 'satin' }, foil: '#c9b98a', fonts: ['EB Garamond:wght@500;600'], bawo: 3, han: '敖云香格里拉',
    shuo: '英文名 AO YUN 写成云的样子、比中文大，中文“敖云”摆在英文上头像浮在云上，标上写着香格里拉，这几样有把握；黑底、银白色、云纹怎么画、各行位置都是猜的',
    src: [['The Drinks Business：中国酒标怎么算好（原文打不开，只看到搜索摘要：英文写成云的样子，中文像浮在云上，英文比中文大）', 'https://www.thedrinksbusiness.com/2025/07/what-makes-a-good-wine-label-in-china/']],
    draw(c, w, h, L) {
      const m = w / 2, big = fine(c), bg = '#161618', W = '#ece8de', G = '#c9b98a'; c.fillStyle = bg; c.fillRect(0, 0, w, h);
      /* 底下暗暗的山：一圈圈等高线 */ const N = NZ(12), N2 = NZ(33); c.strokeStyle = 'rgba(214,204,178,.13)'; c.lineWidth = .7; for (let i = 0; i < (big ? 34 : 10); i++) { const q = i * (big ? 6 : 20); c.beginPath(); for (let x = 0; x <= w; x += 4) { const t = x / w, y = h * .56 + q - 78 * exp2(t, .3, .13) * (1 - q / 230) - 112 * exp2(t, .62, .11) * (1 - q / 230) - 54 * exp2(t, .88, .1) * (1 - q / 230) + N(x * .035 + i * .1) * 5 + N2(x * .09 + i * .16) * 2.2; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
      T(c, '敖云', m, 92, ZH, 34, { w: 600, tr: .5, col: W }); const gd = c.createLinearGradient(0, 120, 0, 222); gd.addColorStop(0, '#ffffff'); gd.addColorStop(1, '#cfc6ae'); clouds(c, m - 22, 216, gd, .74);
      /* 云脚：一缕缕平着走，到头卷起来 */ const roll = (x0, x1, y, r, lw, al) => { const d = x1 > x0 ? 1 : -1, p = []; for (let i = 0; i <= 14; i++) { const t = i / 14; p.push([mix(x0, x1, t), y + 1.8 * sin(t * 5 + x0) * (1 - t), mix(.1, 1, t ** .6)]); } for (let i = 1; i <= 40; i++) { const t = i / 40, a = PI / 2 - d * t * 1.55 * TAU, q = r * (1 - t * .86); p.push([x1 + cos(a) * q, y - r + sin(a) * q, mix(1, .5, t)]); } c.globalAlpha = al; pen(c, p, W, lw, 2); c.globalAlpha = 1; };
      for (const [a, b, y, r, q, al] of [[-146, -52, 233, 5.2, 1.3, .8], [142, 26, 236, 6, 1.4, .8], [-104, 4, 246, 4.6, 1.1, .45]]) roll(m + a, m + b, y, r, q, al);
      T(c, L.vin, m, 284, 'EB Garamond', 21, { w: 500, tr: .3, col: G }); T(c, 'SHANGRI-LA', m, 316, 'EB Garamond', 13.5, { w: 500, tr: .4, col: W }); T(c, '香格里拉', m, 334, ZH, 10, { w: 600, tr: .6, col: W }); T(c, 'YUNNAN · CHINA', m, 354, 'EB Garamond', 8, { w: 500, tr: .3, col: '#a9a290' }); T(c, '750 ml', 38, 362, 'EB Garamond', 8, { w: 500, a: 'l', col: '#8d8778' }); T(c, '15% vol', w - 38, 362, 'EB Garamond', 8, { w: 500, a: 'r', col: '#8d8778' });
    } });
  function exp2(t, a, s) { return Math.exp(-((t - a) ** 2) / (2 * s * s)); }
})();

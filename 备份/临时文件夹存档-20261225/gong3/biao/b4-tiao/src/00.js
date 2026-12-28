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
  /* 有粗有细的一笔：tube 只出轮廓，pen 填实，limb 描边、里头填底色（胳膊、藤条用） */
  function tube(pts, w0 = 1, n = 8) { const q = curve(pts, n), up = [], dn = []; for (let i = 0; i < q.length; i++) { const a = q[max(0, i - 1)], b = q[min(q.length - 1, i + 1)], l = hypot(b[0] - a[0], b[1] - a[1]) || 1, w = (q[i][2] === undefined ? w0 : q[i][2] * w0) / 2, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; up.push([q[i][0] + nx * w, q[i][1] + ny * w]); dn.push([q[i][0] - nx * w, q[i][1] - ny * w]); } return pg([...up, ...dn.reverse()]); }
  const pen = (c, pts, col, w0 = 1, n = 8) => { c.fillStyle = col; c.fill(tube(pts, w0, n)); }, limb = (c, pts, lw, col, fill, w0 = 1, n = 8) => { const p = tube(pts, w0, n); ink(c, p, lw, col, fill); return p; };
  /* 一串密点上走到 t（0 到 1）那儿是哪儿 */ const at0 = (q, t) => { const x = cl(t) * (q.length - 1), i = min(q.length - 2, floor(x)), f = x - i; return [mix(q[i][0], q[i + 1][0], f), mix(q[i][1], q[i + 1][1], f)]; };
  /* 一圈点串成圆滑的闭合线 */
  function blob(p, n = 8) { const o = [], N = p.length, g = i => p[(i % N + N) % N]; for (let i = 0; i < N; i++) for (let k = 0; k < n; k++) { const t = k / n, a = g(i - 1), b = g(i), d = g(i + 1), e = g(i + 2), f = j => .5 * (2 * b[j] + (d[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * t * t + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * t * t * t); o.push([f(0), f(1)]); } return pg(o); }
  /* 刻线：在 p 里排一层平行线，k(x, y) 说这儿多黑（0 白 1 黑），越黑线越粗。b 是外框 */
  function cut(c, p, b, k, o = {}) {
    const a = o.a || 0, big = fine(c), g = (o.g || 2.2) * (big ? 1 : 2), ds = (o.ds || 3.2) * (big ? 1 : 1.7), [bx, by, bw, bh] = b, cx = bx + bw / 2, cy = by + bh / 2, ca = cos(a), sa = sin(a), rs = (abs(bw * ca) + abs(bh * sa)) / 2, rn = (abs(bw * sa) + abs(bh * ca)) / 2, f = typeof k === 'function' ? k : () => k, wb = o.wob || 0, sd = o.sd || 0;
    c.save(); if (p) c.clip(p); c.fillStyle = o.col || '#222'; c.beginPath();
    for (let q = -rn + g / 2; q <= rn; q += g) { let up = [], dn = []; const out = () => { if (up.length > 1) { c.moveTo(up[0][0], up[0][1]); for (let i = 1; i < up.length; i++) c.lineTo(up[i][0], up[i][1]); for (let i = dn.length - 1; i >= 0; i--) c.lineTo(dn[i][0], dn[i][1]); c.closePath(); } up = []; dn = []; };
      for (let s = -rs; s <= rs + ds; s += ds) { const v = q + (wb ? wb * (sin(s * .05 + q * .07 + sd) + .5 * sin(s * .13 + q * .03 + sd * 2)) : 0), x = cx + ca * s - sa * v, y = cy + sa * s + ca * v; if (x < bx - ds || x > bx + bw + ds || y < by - ds || y > by + bh + ds) { out(); continue; } const w = g * .5 * cl(f(x, y), 0, .97); if (w > .06) { up.push([x + sa * w, y - ca * w]); dn.push([x - sa * w, y + ca * w]); } else out(); } out(); }
    c.fill(); c.restore();
  }
  /* 点子：k(x, y) 越大点得越密 */
  function dots(c, p, b, k, n, o = {}) { const r = RND(o.sd || 5), f = typeof k === 'function' ? k : () => k, z = o.z || .6; if (!fine(c)) n *= .4; c.save(); if (p) c.clip(p); c.fillStyle = o.col || '#222'; c.beginPath(); for (let i = 0; i < n; i++) { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], q = z * (.7 + .6 * r()) * (fine(c) ? 1 : 1.5); if (r() < f(x, y)) { c.moveTo(x + q, y); c.arc(x, y, q, 0, TAU); } } c.fill(); c.restore(); }
  /* 砖石：一层层错开的缝 */
  function stone(c, p, b, col, lw = .4, hh = 3.6, ww = 8, sd = 3) { if (!fine(c)) return; const r = RND(sd); c.save(); c.clip(p); c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); let n = 0; for (let y = b[1] + hh; y < b[1] + b[3]; y += hh) { c.moveTo(b[0], y); c.lineTo(b[0] + b[2], y); for (let x = b[0] + (n % 2 ? ww / 2 : 0) + r() * 2; x < b[0] + b[2]; x += ww * (.8 + .4 * r())) { c.moveTo(x, y - hh); c.lineTo(x, y); } n++; } c.stroke(); c.restore(); }
  /* 树冠：一团团叠起来的叶子。每团外边一圈小圆齿，右下排细线；后面的先画，前面的压上去 */
  function crown(c, x, y, rx, ry, col, o = {}) {
    const r = RND(o.sd || 11), big = fine(c), k = o.k || 1, q0 = cl(min(rx, ry) * .42, 1.5, 7.5), n = max(4, floor(rx * ry / (q0 * q0) * (big ? 1.7 : 1.1))), A = [], bg = o.bg || '#fff';
    for (let i = 0; i < n; i++) { const a = i * 2.4 + r() * .9, d = sqrt((i + .5) / n); A.push([x + cos(a) * max(0, rx - q0 * .8) * d, y + sin(a) * max(0, ry - q0 * .8) * d, q0 * (.78 + .5 * r())]); } A.sort((a, b) => a[1] - b[1]);
    for (const [a, b, q] of A) { const dk = cl(.42 + (a - x) / rx * .34 + (b - y) / ry * .42), m = max(6, floor(q * (big ? 1.9 : 1.2))), f = r() * TAU, e = new Path2D(); for (let i = 0; i <= m; i++) { const u = f + i / m * TAU, v = u - PI / m, z = q * (1.24 + .16 * r()); i ? e.quadraticCurveTo(a + cos(v) * z, b + sin(v) * z, a + cos(u) * q, b + sin(u) * q) : e.moveTo(a + cos(u) * q, b + sin(u) * q); } e.closePath(); c.fillStyle = bg; c.fill(e);
      if (big) { cut(c, e, [a - q * 1.3, b - q * 1.3, q * 2.6, q * 2.6], (X, Y) => (.16 + .95 * dk) * ss(-.45, 1.05, (X - a) / q * .62 + (Y - b) / q * .78), { a: -.72, g: 1.32 * k, ds: 1.5, col }); c.lineWidth = .5 * k; c.strokeStyle = col; c.lineJoin = 'round'; c.stroke(e); c.lineWidth = .42 * k; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i < 3; i++) { const u = a - q * .5 + r() * q * .7, v = b - q * .5 + r() * q * .6, z = q * .2; c.moveTo(u - z, v + z * .5); c.quadraticCurveTo(u, v - z * .8, u + z, v + z * .4); } c.stroke(); }
      else { c.globalAlpha = .1 + .5 * dk; c.fillStyle = col; c.fill(e); c.globalAlpha = .75; c.lineWidth = .9 * k; c.strokeStyle = col; c.stroke(e); c.globalAlpha = 1; } }
  }
  /* 左右对称的画两遍 */
  const twice = (c, f) => { f(); c.save(); c.scale(-1, 1); f(); c.restore(); };
  /* 稍微鼓起来的样子：左上一点亮、右下一点暗，再正着画一遍 */
  const puff = (c, f, d = .8, lo = 'rgba(40,20,10,.22)', hi = 'rgba(255,255,255,.9)') => { if (fine(c)) { c.save(); c.translate(d, d); f(lo); c.restore(); c.save(); c.translate(-d * .8, -d * .8); f(hi); c.restore(); } f(); };


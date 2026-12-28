/* 酒标。两种：① zhen.js 里一款款照真标的样子画的（底色、版式、字、主图案，图案是简化过的，不是把人家的画描下来）；② 其余的是我们自己排的，标上印的图案是这款酒产地的轮廓，同一个地方出来的酒，图案是一样的。
   尺寸：1 厘米 = 40。版式按产地的老习惯分几种，颜色和细节按酒款的 id 挑，每次打开都一样 */
window.TAG = (() => {
  const { min, max, abs, sin, cos, round, floor, PI, hypot } = Math, SIL = {}, W_ = new Map(), clamp = (x, a, b) => x < a ? a : x > b ? b : x;
  const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }, rnd = s => () => (s = (s * 16807 + 11) % 2147483647) / 2147483647;
  const F = { gar: '"Cormorant Garamond"', cin: 'Cinzel', scr: '"Pinyon Script"', pla: '"Playfair Display"', jos: '"Josefin Sans"', fel: '"IM Fell English"', zh: '"Noto Serif SC"', hand: '"Long Cang"', ins: '"Instrument Serif"' }, back = ',"Noto Serif SC","Songti SC",Georgia,serif';
  const font = (f, z, w = 400, i) => `${i ? 'italic ' : ''}${w} ${z}px ${F[f]}${back}`;

  /* 有的浏览器（旧一点的苹果浏览器）画布上不认字距，那就自己一个字一个字隔开写 */
  const LS = 'letterSpacing' in CanvasRenderingContext2D.prototype, gap = (c, n) => { if (LS) c.letterSpacing = n + 'px'; }, wide = (c, s, n) => LS ? c.measureText(s).width - n : c.measureText(s).width + n * ([...s].length - 1);
  const write = (c, s, x, y, n) => { if (LS || !n) return c.fillText(s, x, y); for (const k of s) { c.fillText(k, x, y); x += c.measureText(k).width + n; } };
  /* 一行字。tr 字距，fit 最宽多少 */
  function t(c, s, x, y, f, z, o = {}) { if (!s) return 0; c.font = font(f, z, o.w, o.i); let n = (o.tr || 0) * z; gap(c, n); let W = wide(c, s, n); if (o.fit && W > o.fit) { z *= o.fit / W; n = (o.tr || 0) * z; c.font = font(f, z, o.w, o.i); gap(c, n); W = wide(c, s, n); } c.textAlign = 'left'; c.fillStyle = o.col || c.fillStyle; write(c, s, o.a === 'l' ? x : o.a === 'r' ? x - W : x - W / 2, y, n); gap(c, 0); return W; }
  /* 名字太长就分行：试一到三行，挑字能放得最大的那种 */
  function wrap(c, s, f, z, W, H, o = {}) {
    const ws = s.split(' '), lh = o.lh || 1.08, tr = o.tr || 0; c.font = font(f, 100, o.w, o.i); gap(c, tr * 100); const len = a => wide(c, a.join(' '), tr * 100); let best = null;
    for (let n = 1; n <= min(o.n || 3, ws.length); n++) { let cut = null, bw = 1e9; const go = (i, k, rows, m) => { if (m >= bw) return; if (k === 1) { const w = max(m, len(ws.slice(i))); if (w < bw) { bw = w; cut = [...rows, ws.slice(i).join(' ')]; } return; } for (let j = i + 1; j <= ws.length - k + 1; j++) go(j, k - 1, [...rows, ws.slice(i, j).join(' ')], max(m, len(ws.slice(i, j)))); }; go(0, n, [], 0); const size = min(z, W / bw * 100, H / (n * lh)); if (!best || size > best.z * 1.12) best = { z: size, rows: cut }; }
    gap(c, 0); best.h = best.z * lh * best.rows.length; best.lh = lh; return best;
  }
  /* 把分好行的字写出来，y 是第一行的顶 */
  const block = (c, b, x, y, f, o = {}) => { b.rows.forEach((r, i) => t(c, r, x, y + b.z * (.8 + i * b.lh), f, b.z, o)); return y + b.h; };
  const rule = (c, x0, x1, y, w, col) => { c.fillStyle = col; c.fillRect(x0, y - w / 2, x1 - x0, w); };
  const frame = (c, x, y, w, h, lw, col, r = 0) => { c.lineWidth = lw; c.strokeStyle = col; c.beginPath(); r ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); c.stroke(); };
  function paper(c, w, h, col, k = 1) { c.fillStyle = col; c.fillRect(0, 0, w, h); const r = rnd(7); for (let i = 0; i < 130; i++) { c.globalAlpha = (.025 + .035 * r()) * k; c.fillStyle = r() > .5 ? '#fff' : '#6b5638'; c.fillRect(r() * w, r() * h, 2 + r() * w * .04, .8); } c.globalAlpha = 1; }

  /* ---------- 产地的轮廓 ---------- */
  const AB = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
  /* SIL[产区] = [[x, y, x, y…]…]，已经摆正、缩到 0..1 的框里，y 朝下；没有就画一个不规则的圆 */
  function sil(L, x, y, w, h) {
    let S = SIL[L.reg]; const p = new Path2D(); if (S && typeof S[0] === 'string') S = SIL[L.reg] = S.map(s => { const o = []; for (let i = 0; i < s.length; i += 2) o.push(AB.indexOf(s[i]) * 64 + AB.indexOf(s[i + 1])); return o; }); if (S) { let a = 1e9, b = 1e9, e = -1e9, f = -1e9; for (const g of S) for (let i = 0; i < g.length; i += 2) { a = min(a, g[i]); e = max(e, g[i]); b = min(b, g[i + 1]); f = max(f, g[i + 1]); } const k = min(w / (e - a || 1), h / (f - b || 1)), ox = x + (w - (e - a) * k) / 2 - a * k, oy = y + (h - (f - b) * k) / 2 - b * k; for (const g of S) { for (let i = 0; i < g.length; i += 2) i ? p.lineTo(ox + g[i] * k, oy + g[i + 1] * k) : p.moveTo(ox + g[0] * k, oy + g[1] * k); p.closePath(); } return { p, box: [ox + a * k, oy + b * k, (e - a) * k, (f - b) * k] }; }
    const s = hash(L.reg) % 97, k = min(w, h) / 2.3; for (let i = 0; i <= 40; i++) { const q = i / 40 * 2 * PI, r = k * (1 + .16 * sin(q * 3 + s) + .08 * sin(q * 7 + s * 2)); p[i ? 'lineTo' : 'moveTo'](x + w / 2 + cos(q) * r * (w > h ? 1.1 : .9), y + h / 2 + sin(q) * r); } p.closePath(); return { p, box: [x, y, w, h] };
  }
  /* 几种印法：刻线、实心、只描边、一圈圈水纹、点子 */
  function print(c, L, x, y, w, h, how, col, o = {}) {
    const s = sil(L, x, y, w, h), [bx, by, bw, bh] = s.box; c.save(); c.lineJoin = 'round';
    if (how === 'solid') { c.fillStyle = col; c.fill(s.p); }
    if (how === 'line' || how === 'water') { if (how === 'water') { const bg = o.bg || '#fff'; for (const [q, a] of [[13, .35], [11.6, 0], [8.4, .5], [7, 0], [4, .7], [2.8, 0]]) { c.lineWidth = q * (o.k || 1); c.globalAlpha = 1; c.strokeStyle = a ? col : bg; if (a) c.globalAlpha = a; c.stroke(s.p); } c.globalAlpha = 1; c.fillStyle = bg; c.fill(s.p); } c.lineWidth = o.lw || 1.4; c.strokeStyle = col; c.stroke(s.p); }
    if (how === 'hatch') { c.save(); c.clip(s.p); c.fillStyle = col; const r = rnd(hash(L.reg) % 9999 + 1), a = r() * 6, b = r() * 6, st = o.st || 3.1; for (let q = by - 6; q < by + bh + 6; q += st) { c.beginPath(); for (let k = 0; k <= 36; k++) { const X = bx + bw * k / 36, v = sin(X * .045 + a) * 5 + sin(X * .11 + b + q * .03) * 2.4; c.lineTo(X, q + v * .5); } for (let k = 36; k >= 0; k--) { const X = bx + bw * k / 36, v = sin(X * .045 + a) * 5 + sin(X * .11 + b + q * .03) * 2.4, g = .5 + .5 * sin(X * .035 + q * .05 + b) * cos(q * .06 - X * .02 + a); c.lineTo(X, q + v * .5 + .35 + st * .52 * g); } c.fill(); } c.restore(); c.lineWidth = o.lw || 1.1; c.strokeStyle = col; c.stroke(s.p); }
    if (how === 'dots') { c.save(); c.clip(s.p); c.fillStyle = col; const st = o.st || 5.2; let n = 0; for (let q = by; q < by + bh + st; q += st * .87) { const f = n++ % 2 ? st / 2 : 0; for (let X = bx + f; X < bx + bw + st; X += st) { c.beginPath(); c.arc(X, q, st * (.2 + .16 * (.5 + .5 * sin(X * .06 + q * .04))), 0, 7); c.fill(); } } c.restore(); }
    c.restore(); return s.box;
  }

  /* ---------- 颜色 ---------- 都压着彩度，摆一墙不花 */
  const INK = ['#1f1c1a', '#2a1a17', '#1d2430', '#22291f', '#3a1218'], TINT = ['#6e1f2a', '#8a4a2c', '#2f4a43', '#33435c', '#7a6236', '#4c3a4e', '#5b2a22', '#3f4a2c'], CREAM = ['#f7f2e6', '#f4eddc', '#faf7ef', '#f1ead9', '#f6f1ea'], SOFT = ['#d9cbb4', '#c9cfc2', '#cfc6c0', '#c3ccd0', '#dcc9bd', '#d8d3c4', '#bfc4b4', '#e2d6c2'], DEEP = ['#1c1b1a', '#2b1216', '#16202b', '#1e261f', '#2d211a'], GOLD = '#b08d3e';
  const pick = (a, h, n = 0) => a[(h >>> (n * 4)) % a.length];

  /* ---------- 版式 ---------- 每个都是 (c, 宽, 高, L)。L：name 酒名 maker 酒庄 app 产区外文 vin 年份 cls 分级 zh 中文名 reg 产区 land 国家外文 h 随机数 */
  const T = {
    /* 波尔多：细框、刻线版画、大写罗马字 */
    bdx(c, w, h, L) {
      const ink = pick(INK, L.h), col = pick([ink, '#7a2230', '#8a6a2a', '#30425a'], L.h, 2), gold = L.h % 3 === 0 ? GOLD : ink; paper(c, w, h, pick(CREAM, L.h, 1)); frame(c, 11, 11, w - 22, h - 22, 1.2, gold); if (L.h % 2) frame(c, 16, 16, w - 32, h - 32, 2.6, gold);
      const s = L.h % 5; let y = 40; if (L.cls) { t(c, L.cls, w / 2, y, 'cin', 11, { w: 500, tr: .16, col: gold, fit: w - 70 }); y += 12; }
      if (s < 3) { print(c, L, 50, y, w - 100, h * .33, 'hatch', col, { st: 2.9 }); y += h * .33 + 16; const b = wrap(c, L.name.toUpperCase(), 'cin', 38, w - 52, h * .24, { w: 600, n: 3, tr: .02, lh: 1.12 }); y = block(c, b, w / 2, y, 'cin', { w: 600, tr: .02, col: ink }); }
      else { const b = wrap(c, L.name, s === 3 ? 'scr' : 'gar', s === 3 ? 62 : 48, w - 50, h * .29, { w: s === 3 ? 400 : 600, n: 3, lh: s === 3 ? 1 : 1.02 }); y = block(c, b, w / 2, y, s === 3 ? 'scr' : 'gar', { w: s === 3 ? 400 : 600, col: ink }) + 8; print(c, L, 56, y, w - 112, h * .28, L.h % 2 ? 'water' : 'hatch', col, { bg: '#f8f4ea', k: .9 }); y += h * .28 + 12; }
      const by = h - 34; t(c, L.app.toUpperCase(), w / 2, by - 24, 'gar', 21, { w: 600, tr: .14, col: ink, fit: w - 60 }); t(c, L.vin, w / 2, by, 'gar', 25, { w: 500, tr: .1, col }); rule(c, 40, w / 2 - 44, by - 8, .8, gold); rule(c, w / 2 + 44, w - 40, by - 8, .8, gold);
    },
    /* 勃艮第：村子的名字最大，酒庄在底下 */
    bgn(c, w, h, L) {
      const ink = pick(INK, L.h), col = pick(['#8a2a30', '#7a6236', '#3b5a4c', '#6e1f2a'], L.h, 2); paper(c, w, h, pick(CREAM, L.h, 1)); frame(c, 10, 10, w - 20, h - 20, 1, col, L.h % 2 ? 16 : 0); if (L.h % 3 === 1) frame(c, 14, 14, w - 28, h - 28, 1, col, L.h % 2 ? 13 : 0);
      print(c, L, w / 2 - 46, 28, 92, 74, pick(['hatch', 'line', 'solid'], L.h, 3), col, { st: 2.6, lw: 1.3 }); const f = pick(['fel', 'gar', 'scr'], L.h, 1); let y = 114; const b = wrap(c, L.name, f, f === 'scr' ? 58 : 50, w - 48, h * .31, { n: 3, w: f === 'gar' ? 500 : 400, i: f === 'gar' && L.h % 2, lh: 1.02 }); y = block(c, b, w / 2, y, f, { w: f === 'gar' ? 500 : 400, i: f === 'gar' && L.h % 2, col: ink });
      if (L.cls) { t(c, L.cls, w / 2, y + 17, 'gar', 15, { w: 600, tr: .12, col, fit: w - 70 }); } const by = h - 34; rule(c, w / 2 - 22, w / 2 + 22, by - 44, 1, col); t(c, L.maker, w / 2, by - 20, 'gar', 23, { w: 600, tr: .03, col: ink, fit: w - 54 }); t(c, L.vin, w / 2, by + 4, 'gar', 19, { w: 500, tr: .16, col });
    },
    /* 罗讷、朗格多克、南法：粗一点，实心的图案，颜色重 */
    rho(c, w, h, L) {
      const ink = pick(INK, L.h), col = pick(TINT, L.h, 2); paper(c, w, h, pick(['#efe6d2', '#f3ecdc', '#eee4d6'], L.h, 1)); const up = L.h % 2; t(c, L.maker.toUpperCase(), w / 2, 40, 'pla', 17, { w: 700, tr: .12, col: ink, fit: w - 46 }); rule(c, 24, w - 24, 52, 2, col); rule(c, 24, w - 24, 56, .7, col);
      if (up) { print(c, L, 46, 68, w - 92, h * .34, 'solid', col); const b = wrap(c, L.name, 'pla', 40, w - 40, h * .24, { w: 700, n: 3, lh: 1.06 }); block(c, b, w / 2, 68 + h * .34 + 14, 'pla', { w: 700, col: ink }); } else { const b = wrap(c, L.name, 'pla', 44, w - 40, h * .28, { w: 700, n: 3, lh: 1.04, i: 1 }); const y = block(c, b, w / 2, 68, 'pla', { w: 700, i: 1, col: ink }); print(c, L, 50, y + 10, w - 100, h - y - 84, 'dots', col, { st: 5.4 }); }
      rule(c, 24, w - 24, h - 50, .7, col); t(c, L.app, 26, h - 26, 'pla', 17, { a: 'l', i: 1, w: 500, col: ink, fit: w - 110 }); t(c, L.vin, w - 26, h - 25, 'pla', 21, { a: 'r', w: 700, col });
    },
    /* 意大利：上面一块重颜色，图案压在分界上 */
    ita(c, w, h, L) {
      const col = pick(TINT, L.h, 1), ink = pick(INK, L.h), pap = pick(CREAM, L.h, 2), k = .30 + (L.h % 4) * .04; paper(c, w, h, pap); c.fillStyle = col; c.fillRect(0, 0, w, h * k); rule(c, 0, w, h * k + 5, 1.4, GOLD); t(c, L.maker.toUpperCase(), w / 2, h * k * .56, 'cin', 22, { w: 600, tr: .1, col: pap, fit: w - 44 }); t(c, L.vin, w / 2, h * k - 16, 'gar', 17, { w: 500, tr: .24, col: pap });
      const b = wrap(c, L.name, L.h % 2 ? 'gar' : 'pla', 46, w - 44, h * .28, { w: L.h % 2 ? 600 : 500, n: 3, i: L.h % 3 === 0, lh: 1.02 }), y = block(c, b, w / 2, h * k + 22, L.h % 2 ? 'gar' : 'pla', { w: L.h % 2 ? 600 : 500, i: L.h % 3 === 0, col: ink }); print(c, L, 60, y + 10, w - 120, h - y - 58, L.h % 2 ? 'line' : 'hatch', col, { lw: 1.6, st: 2.8 }); t(c, L.app, w / 2, h - 20, 'gar', 17, { w: 600, tr: .05, col: ink, fit: w - 40 });
    },
    /* 西班牙、葡萄牙：金边，底下一条横幅 */
    esp(c, w, h, L) {
      const col = pick(['#7a1f28', '#8a4a2c', '#2f4a43', '#33435c', '#5b2a22'], L.h, 1), ink = pick(INK, L.h); paper(c, w, h, pick(CREAM, L.h, 2)); frame(c, 9, 9, w - 18, h - 18, 3, GOLD); frame(c, 14, 14, w - 28, h - 28, .8, ink); print(c, L, 60, 28, w - 120, h * .27, L.h % 2 ? 'solid' : 'water', L.h % 2 ? GOLD : col, { bg: '#f8f4ea', k: .8 }); const b = wrap(c, L.name, L.h % 3 ? 'pla' : 'cin', 44, w - 52, h * .27, { w: 700, n: 3, lh: 1.04 }), y = block(c, b, w / 2, h * .27 + 42, L.h % 3 ? 'pla' : 'cin', { w: 700, col: ink });
      t(c, L.maker, w / 2, min(y + 20, h - 86), 'gar', 18, { w: 600, i: 1, col: ink, fit: w - 60 }); c.fillStyle = col; c.fillRect(14, h - 66, w - 28, 34); t(c, L.app.toUpperCase(), w / 2, h - 43, 'cin', 15, { w: 600, tr: .14, col: '#f8f1df', fit: w - 60 }); t(c, L.vin, w / 2, h - 18, 'gar', 13, { w: 600, tr: .2, col: ink });
    },
    /* 新世界一：大片留白，图案很大，字很小 */
    mod(c, w, h, L) {
      const bg = pick(L.h % 3 ? CREAM : SOFT, L.h, 1), col = pick(TINT, L.h, 2), ink = pick(INK, L.h); paper(c, w, h, bg, .7); const k = L.h % 4; if (k === 0) { c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip(); c.globalAlpha = .9; print(c, L, -w * .18, -h * .06, w * 1.36, h * .78, 'solid', col); c.restore(); } else print(c, L, 30, 30, w - 60, h * .46, ['', 'dots', 'hatch', 'solid'][k], col, { st: k === 1 ? 6 : 3.4 });
      const pan = k === 0, y0 = h * .56; if (pan) { c.fillStyle = bg; c.fillRect(0, h * .56, w, h * .44); } const b = wrap(c, L.name, 'jos', 30, w - 52, h * .2, { w: 600, n: 3, lh: 1.12, tr: .01 }); const y = block(c, b, 26, y0 + 14, 'jos', { w: 600, a: 'l', col: ink, tr: .01 }); t(c, L.maker === L.name ? L.land : L.maker, 26, y + 15, 'jos', 14, { a: 'l', col: ink, fit: w - 52 }); rule(c, 26, w - 26, h - 46, .8, ink); t(c, L.app, 26, h - 24, 'jos', 14, { a: 'l', col: ink, fit: w - 110 }); t(c, L.vin, w - 26, h - 24, 'jos', 14, { a: 'r', w: 600, col });
    },
    /* 新世界二：深色的纸，烫金 */
    nap(c, w, h, L) {
      const bg = pick(DEEP, L.h, 1), g = pick(['#c9a557', '#d8cdb6', '#c08f5a'], L.h, 2); paper(c, w, h, bg, .5); frame(c, 12, 12, w - 24, h - 24, 1, g); print(c, L, 66, 34, w - 132, h * .3, L.h % 2 ? 'line' : 'hatch', g, { lw: 1.5, st: 3.4 }); const f = L.h % 3 ? 'cin' : 'gar', b = wrap(c, f === 'cin' ? L.name.toUpperCase() : L.name, f, 38, w - 50, h * .27, { w: f === 'cin' ? 500 : 600, n: 3, tr: .03, lh: 1.12 }), y = block(c, b, w / 2, h * .3 + 56, f, { w: f === 'cin' ? 500 : 600, tr: .03, col: g });
      if (L.maker !== L.name) t(c, L.maker, w / 2, min(y + 20, h - 78), 'gar', 17, { i: 1, w: 500, col: '#e9e2d2', fit: w - 60 }); t(c, L.app.toUpperCase(), w / 2, h - 50, 'gar', 15, { w: 600, tr: .16, col: '#e9e2d2', fit: w - 60 }); t(c, L.vin, w / 2, h - 26, 'gar', 19, { w: 500, tr: .2, col: g });
    },
    /* 新世界三：横着分两半，字竖着走 */
    aus(c, w, h, L) {
      const col = pick(TINT, L.h, 1), ink = pick(INK, L.h), bg = pick(CREAM, L.h, 2), k = w * .30; paper(c, w, h, bg); c.fillStyle = col; c.fillRect(0, 0, k, h); c.save(); c.translate(k / 2 + 9, h / 2); c.rotate(-PI / 2); t(c, L.app.toUpperCase(), 0, 0, 'jos', 25, { w: 600, tr: .12, col: bg, fit: h - 50 }); c.restore(); const x = k + 22, W = w - k - 40; t(c, L.vin, x, 44, 'pla', 25, { a: 'l', w: 500, col }); const b = wrap(c, L.name, 'pla', 34, W, h * .34, { w: 700, n: 4, lh: 1.08 }), y = block(c, b, x, 62, 'pla', { a: 'l', w: 700, col: ink }); print(c, L, x, y + 14, W, h - y - 76, L.h % 2 ? 'hatch' : 'solid', col, { st: 3 }); t(c, L.maker, x, h - 24, 'jos', 13.5, { a: 'l', w: 600, col: ink, fit: W });
    },
    /* 德国、奥地利、东欧：老式印刷字，图案在上头 */
    ger(c, w, h, L) {
      const col = pick(['#3f4a2c', '#6e1f2a', '#7a6236', '#33435c'], L.h, 1), ink = pick(INK, L.h); paper(c, w, h, pick(CREAM, L.h, 2)); frame(c, 10, 10, w - 20, h - 20, 1, ink); frame(c, 14, 14, w - 28, h - 28, 2.4, col); print(c, L, 70, 30, w - 140, h * .26, 'hatch', col, { st: 2.6 }); t(c, L.maker, w / 2, h * .26 + 58, 'fel', 25, { col: ink, fit: w - 52 }); rule(c, w / 2 - 50, w / 2 + 50, h * .26 + 70, .8, col); const b = wrap(c, L.name, 'fel', 40, w - 52, h * .27, { n: 3, i: 1, lh: 1.05 }); block(c, b, w / 2, h * .26 + 80, 'fel', { i: 1, col }); t(c, L.app, w / 2, h - 48, 'fel', 19, { col: ink, fit: w - 60 }); t(c, L.vin, w / 2, h - 25, 'fel', 19, { col });
    },
    /* 中国：中文名竖着写，轮廓淡淡地垫在底下，一方红印写产区 */
    cn(c, w, h, L) {
      const col = pick(['#8a2a22', '#33435c', '#2f4a43', '#6b4a2a'], L.h, 1), ink = '#1f1c1a', dark = L.h % 5 === 0, bg = dark ? '#22201d' : pick(CREAM, L.h, 2), fg = dark ? '#eadfc6' : ink; paper(c, w, h, bg, .8); c.save(); c.globalAlpha = dark ? .3 : .22; print(c, L, 14, 26, w * .66, h * .62, L.h % 2 ? 'solid' : 'hatch', dark ? '#c9a557' : col, { st: 3.6 }); c.restore();
      const n = [...L.zh.replace(/[（(].*$/, '').replace(/[^\u3400-\u9fff]/g, '')].slice(0, 12), cols = n.length > 6 ? 2 : 1, per = Math.ceil(n.length / cols), z = min(cols > 1 ? 44 : 56, (h - 116) / per); n.forEach((s, i) => { const k = floor(i / per), x = w - 26 - z * .55 - k * z * 1.16; t(c, s, x, 30 + z * (.88 + (i % per)), 'zh', z * .92, { w: 600, col: fg }); });
      const q = [...(L.area || '')].slice(0, 4); if (q.length) { const s = 40, x = 24, y = h - 104; c.fillStyle = dark ? '#a8433a' : '#a2352b'; c.beginPath(); c.roundRect(x, y, s, s, 4); c.fill(); const g = q.length > 2 ? 2 : 1; q.forEach((v, i) => { const z2 = g > 1 ? 16 : 18; t(c, v, g > 1 ? x + s * (i < 2 ? .73 : .27) : x + s / 2, y + (g > 1 ? 17 + (i % 2) * 17 : (q.length > 1 ? 18 + i * 17 : 27)), 'zh', z2, { w: 600, col: '#fbf4e6' }); }); }
      rule(c, 24, w - 24, h - 48, .8, fg); t(c, L.name, 24, h - 26, 'gar', 16, { a: 'l', w: 600, col: fg, fit: w - 100 }); t(c, L.vin, w - 24, h - 26, 'gar', 17, { a: 'r', w: 600, col: dark ? '#c9a557' : col });
    },
    /* 柜子里打头那块牌子：产区的轮廓和名字 */
    card(c, w, h, L) {
      paper(c, w, h, '#f7f2e6', .8); frame(c, 16, 16, w - 32, h - 32, 1.6, '#7a202c'); frame(c, 23, 23, w - 46, h - 46, .8, '#7a202c'); print(c, L, 62, 62, w - 124, h * .47, 'water', '#7a202c', { bg: '#f7f2e6', k: 1.5, lw: 2.4 }); print(c, L, 62, 62, w - 124, h * .47, 'hatch', '#7a202c', { st: 5.2, lw: 2.2 });
      if (window.YU && !YU.zh) { /* 外文页：牌子上写本国话的名字，长的分两行；跟当地写法不一样才在底下再写一行 */ const q = 62 + h * .47, b = wrap(c, L.zh, 'ins', 74, w - 76, L.name ? 104 : 150, { n: 3, lh: 1 }); block(c, b, w / 2, q + 34 + ((L.name ? 104 : 150) - b.h) / 2, 'ins', { col: '#1f1c1a' }); if (L.name) t(c, L.name, w / 2, q + 172, 'gar', 34, { w: 500, i: 1, col: '#7a202c', fit: w - 84 }); return; }
      const y = 62 + h * .47; t(c, L.zh, w / 2, y + 92, 'zh', L.zh.length > 5 ? 52 : 66, { w: 600, tr: .06, col: '#1f1c1a', fit: w - 80 }); t(c, L.name, w / 2, y + 138, 'gar', 34, { w: 500, i: 1, col: '#7a202c', fit: w - 84 });
    },
  };

  /* ---------- 照真标的样子画的 ----------
     TAG.zhen('w-…', { w 标宽厘米, y: [标底, 标顶] 离瓶底多少厘米, shape 瓶形, glass 玻璃颜色, cap: { col, mat:'satin'|'foil'|'gloss' }, foil 烫金用的颜色, back 标的背面颜色,
       fonts: ['UnifrakturMaguntia', …] 另外要的字体, draw(c, 宽, 高, L, U), more: [{ id:'n', w, y:[…], draw }] 另外贴的小标（年份条、颈标） }) */
  const Z = {}, zhen = (id, o) => { Z[id] = o; }, U = { t, wrap, block, rule, frame, paper, print, font, rnd, F, clamp, GOLD };

  /* ---------- 登记、画 ---------- */
  const add = (id, L) => W_.set(id, { ...L, h: hash(id) }), base = k => k.endsWith('@') ? k.slice(0, -1) : k;
  function draw(k) { const big = k.endsWith('@'), L = W_.get(base(k)), s = big ? 3 : .5, c = document.createElement('canvas'); c.width = round(L.w * 40 * s); c.height = round(L.hh * 40 * s); const x = c.getContext('2d'); x.scale(s, s); x.textBaseline = 'alphabetic'; x.lineJoin = 'round'; try { const z = Z[base(k)] || L.zd; if (z) { x.fillStyle = '#fff'; x.fillRect(0, 0, L.w * 40, L.hh * 40); z.draw(x, L.w * 40, L.hh * 40, L, U); } else (T[L.look] || T.mod)(x, L.w * 40, L.hh * 40, L); } catch (e) { console.error('酒标没画成', k, e); } return c; }
  const art = new Proxy({}, { get: (_, k) => k === '$draw' ? draw : W_.has(base(String(k))) });
  /* 烫金用的是哪个颜色：引擎把标上接近这个颜色的地方当金属画 */
  const foil = (id, look) => { const h = hash(id); return look === 'nap' ? pick(['#c9a557', '#d8cdb6', '#c08f5a'], h, 2) : look === 'ita' || look === 'esp' || look === 'bdx' && h % 3 === 0 ? GOLD : ''; };
  /* 用到的字体。拉丁字只要西欧那一片；中文名字另外补 */
  const FONTS = ['Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600', 'Cinzel:wght@500;600', 'Pinyon+Script', 'Playfair+Display:ital,wght@0,500;0,700;1,500;1,700', 'Josefin+Sans:wght@400;600', 'IM+Fell+English:ital@0;1'];
  return { add, art, draw, T, SIL, hash, foil, FONTS, Z, U, zhen, has: id => W_.has(id), get: id => W_.get(id) };
})();

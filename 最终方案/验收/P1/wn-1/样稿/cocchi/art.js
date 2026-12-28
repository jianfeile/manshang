/* 可奇白：正标、背标重画（只换画法，图案名不变）。画布宽 : 高 = 标签 w : (y1 - y0)，每厘米约 51 点 */
(() => {
  const A = ART, T = A.t;

  /* ---------- 正标 ---------- 略扁的白圆标：剪纸公鸡（头朝左、冠在右），铜字压黑影 */
  A.add('cocchi-main', 446, 430, (c, w, h) => {
    const x = w / 2, y = h / 2, R = '#8a1f29', G = '#8b8d8e', K = '#221e20', k = c.getTransform().a, D = Math.PI / 180;
    A.circle(c, x, y, x - 2, { ry: y - 2, col: '#f4f3f1' });
    /* 剪纸公鸡：每片先落影、铺白，再在片子里画条纹（影子跟着画布倍数走）。红条向右下斜 13 度，灰条和它垂直 */
    c.save(); c.translate(x - 227.5, 0); const P = d => new Path2D(d), Q = '#f8f7f5', cut = (p, f) => { c.save(); c.clip(p); f(); c.restore(); }, out = (p, f) => { const q = P(''); q.rect(-9, -9, w + 18, h + 18); q.addPath(p); c.save(); c.clip(q, 'evenodd'); f(); c.restore(); };
    const piece = (p, [sx, sy, sb, so], f) => { c.save(); c.shadowColor = `rgba(48,34,40,${so})`; c.shadowBlur = sb * k; c.shadowOffsetX = sx * k; c.shadowOffsetY = sy * k; c.fillStyle = Q; c.fill(p); c.restore(); if (f) cut(p, f); };
    const spin = (a, f) => { c.save(); c.translate(207, 172); c.rotate(a * D); f(); c.restore(); }, bars = (a, col, ph, i = -9) => spin(a, () => { c.fillStyle = col; for (; i < 13; i++) c.fillRect(i * 18.4 + ph, -300, 9.7, 600); });
    const crest = P('M184 162 L188 143 L200 149 L201 127 L216 135 L217 111 L235 129 L240 113 L253 122 L258 104 L269 123 L278 113 L303 116 L290 139 L312 155 L293 162 L313 184 L286 180 L279 194 L262 196 L246 192 L226 184 Z');
    const head = P('M131 147 C141 139 164 140 181 156 C190 145 211 141 228 151 C245 161 249 178 250 196 C251 232 262 282 288 320 C268 337 232 346 204 341 C192 302 173 258 163 222 C160 205 162 192 163 181 C157 168 146 158 131 147 Z');
    const lobe = P('M150 290 C139 312 152 336 180 341 C196 343.6 212 342.9 226 342.2 L207 262 L166 274 Z'), front = P('M131 147 C146 158 157 168 163 181 C162 192 160 205 163 222 C166 236 169 250 173 268 L320 234 L320 60 L100 60 Z'), wat = P('M168 179 L133 194 L146 200 L156 207 C146 222 130 238 126 260 C122 286 140 303 161 297 C179 292 187 280 187 262 L176 200 Z');
    piece(crest, [5, 3, 6, .46], () => bars(-13, R, 4)); piece(head, [4, 4, 7, .46], () => bars(-13, R, 4)); out(head, () => piece(lobe, [1, 4, 7, .42]));
    cut(lobe, () => { A.fill(c, Q, 0, 0, w, h); c.save(); spin(-13, () => { c.beginPath(); c.rect(-300, -300, 277, 900); }); c.clip(); bars(77, G, 5.8, 4); c.restore(); });
    out(front, () => piece(wat, [-1, 4, 7, .42], () => { bars(-13, R, -11); A.poly(c, [[120, 170], [180, 170], [180, 200], [156, 207], [120, 207]], { col: Q }); A.poly(c, [[130, 197], [141, 186], [144.5, 202]], { col: R }); A.poly(c, [[151, 178], [160, 178], [166.5, 206], [156, 208]], { col: R }); spin(77, () => A.fill(c, Q, 79.4, -300, 300, 600)); bars(77, G, 5.8, 4); }));
    cut(wat, () => out(front, () => piece(front, [-2, 0, 5, .34])));
    A.circle(c, 207, 171, 12, { col: Q, st: 1, stc: '#6b575c' }); c.beginPath(); c.moveTo(207, 171); c.arc(207, 171, 8, 172 * D, 122 * D); c.closePath(); c.fillStyle = '#17120f'; c.fill(); c.restore();
    /* 弧形字 */
    A.arc(c, 'APERITIVO', x, y, 180, { f: 'Futura', w: 700, s: 26, col: '#87898b', tr: 15.5 });
    A.arc(c, 'COCCHI', x + 2, y + 2.5, 128, { f: 'Futura', w: 700, s: 49, tr: 3.4, col: '#b9b4b3', st: 4.2, stc: '#b9b4b3' }); A.arc(c, 'COCCHI', x, y, 128, { f: 'Futura', w: 700, s: 49, tr: 3.4, col: K, st: 4.2, stc: K });
    const S = { f: 'Gill Sans', w: 600, s: 15.8, col: '#8a2c2e', tr: 1.2 }; A.arc(c, 'RICETTA ORIGINALE', x, y, 187, { ...S, at: -81 }); A.arc(c, 'DAL 1891', x, y, 157, { ...S, at: -80 }); A.arc(c, 'AMERICANO BIANCO', x, y, 187, { ...S, at: 81 }); A.arc(c, 'APERITIF WINE', x, y, 157, { ...S, at: 81 });
    /* AMERICANO：黑影在下，铜字在上；每个字母从铜色往深褐走，中间几个更深，像烫印反光 */
    const F = { f: 'Futura', w: 700, s: 60, tr: 4.6, up: false }; A.arc(c, 'AMERICANO', x + 2.4, y + 3, 187, { ...F, col: '#1c1512', st: 1.6, stc: '#1c1512' });
    c.save(); c.font = '700 60px "Futura"'; c.textAlign = 'center'; const q = [...'AMERICANO'].map(s => c.measureText(s).width + 4.6), W = q.reduce((a, b) => a + b, 0); let a = W / 187 / 2; [...'AMERICANO'].forEach((s, i) => { const d = q[i] / 187 / 2, m = [.22, .5, .26, .52, .95, .74, .32, .5, .26][i], v = i % 2 ? 1 : -1; a -= d; c.save(); c.translate(x, y); c.rotate(a); c.translate(0, 187); c.fillStyle = A.grad(c, -20 * v, -44, 20 * v, 2, [[0, '#c57231'], [Math.max(0, .8 - m), '#c57231'], [Math.min(1, 1.25 - m), '#5a2f16'], [1, '#2e1a12']]); c.fillText(s, 0, 0); c.restore(); a -= d; }); c.restore();
  });

  /* ---------- 背标 ---------- 和正标一样大的白圆标：顶上一行红字，两栏小字夹一杯酒，通栏小字，条码在右下 */
  A.add('cocchi-back', 446, 430, (c, w, h) => {
    const x = w / 2, y = h / 2, R = '#8a2c2a', K = '#3a3437', S = { f: 'Gill Sans', col: K }, N = { f: 'Avenir Next Condensed', col: K }; A.circle(c, x, y, x - 2, { ry: y - 2, col: '#f5f4f2' });
    const half = Y => (x - 2) * Math.sqrt(1 - ((Y - y) / (y - 2)) ** 2), row = (Y, a, b, o) => A.tiny(c, a, Y, b - a, 1, { just: 1, s: 4.8, col: K, op: .7, seed: Math.round(Y * 7), ...o });
    T(c, "Tu vuoi far l'Americano?...", x, 41, { ...S, w: 700, s: 20, col: R, fit: 196 }); T(c, 'CLASSICO', x - 46, 57, { ...S, s: 10, tr: .5 }); T(c, 'CLASSIC', x + 34, 57, { ...S, s: 10, tr: .5 });
    for (let i = 0; i < 5; i++) { const Y = 65 + i * 10.4, H = half(Y) - 13; row(Y, x - H, x - 24 - (i % 2) * 5); row(Y, x + 20, x + H - (i % 3) * 7); }
    A.circle(c, x - 4, 62, 3, { st: 1.4, stc: R }); A.poly(c, [[x - 13, 95], [x + 13, 95], [x + 10, 117], [x - 10, 117]], { col: '#d9532f' }); A.poly(c, [[x - 13, 95], [x + 13, 95], [x + 12.4, 100], [x - 12.4, 100]], { col: '#f6e6dc' }); A.poly(c, [[x - 13, 90], [x + 13, 90], [x + 10, 117], [x - 10, 117]], { st: 1.4, stc: '#a8533a' }); A.circle(c, x - 13, 88, 8, { col: '#ee7f3a' }); A.circle(c, x - 13, 88, 5, { col: '#f7bf8e' });
    A.line(c, x - 150, 125, x + 150, 125, 1.2, R); for (const s of [-150, 150]) A.circle(c, x + s, 125, 2.6, { col: R }); T(c, 'AMERICANO  COCCHI', x, 138.5, { f: 'Futura', w: 700, s: 12.5, col: R, tr: 9 }); T(c, 'VINO AROMATIZZATO', x, 150.5, { ...S, s: 10, tr: .8 });
    for (let i = 0; i < 5; i++) { const Y = 158 + i * 9.8; row(Y, x - half(Y) + 13, x + half(Y) - 13); } T(c, 'APERITIF WINE', x - 11, 216, { ...S, s: 9.6, a: 'right', tr: .4 }); T(c, 'AROMATIZED WINE', x + 6, 216, { ...S, s: 9.6, a: 'left', tr: .4 }); A.path(c, 'M0 4 C-7 -1 -4 -6 0 -3 C4 -6 7 -1 0 4 Z', { x: x - 3, y: 213, col: R });
    for (let i = 0; i < 5; i++) { const Y = 223 + i * 9.8; row(Y, x - half(Y) + 13, x + half(Y) - 13); } row(275, x - half(275) + 18, x + half(275) - 18, { col: R, s: 4.6, op: .8 });
    for (let i = 0; i < 3; i++) { const Y = 287 + i * 12; row(Y, x - half(Y) + 14, x + 58 - i * 9, { s: 6, op: .85 }); } for (let i = 0, X = x + 76, r = A.rnd(9); X < x + 168; i++) { const q = 1 + r() * 2.6; if (i % 2 === 0) A.fill(c, '#1d1a1b', X, 288, q, 31); X += q; } A.tiny(c, x + 78, 322, 88, 1, { just: 1, s: 6, col: '#1d1a1b', seed: 4 });
    for (let i = 0; i < 2; i++) { const Y = 338 + i * 11.5; row(Y, x - half(Y) + 15, x + half(Y) - 15, { s: 4.4 }); }
    T(c, '75cl ℮', x - 122, 380, { ...N, w: 500, s: 20, a: 'left' }); T(c, 'PRODOTTO IN ITALIA - PRODUCT OF ITALY', x - 9, 379, { ...N, w: 600, s: 11, fit: 106 }); T(c, '16,5%vol', x + 122, 380, { ...N, w: 500, s: 20, a: 'right' }); A.line(c, x - 70, 395, x + 64, 395, 1, K); T(c, 'cocchi.com', x, 411, { ...S, w: 700, s: 12.5 });
  });
})();

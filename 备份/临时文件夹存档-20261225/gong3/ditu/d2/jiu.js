/* 一款红酒 → 一只瓶子。瓶形就六种（各地用惯了的样子），酒标现画（tag.js），瓶帽颜色按酒款挑 */
window.JIU = (() => {
  const P = {
    /* 波尔多瓶：直身高肩 */ bordeaux: [[0, 3.31], [.45, 3.66, , , .5], [1.2, 3.69], [19.2, 3.69], [19.9, 3.6], [20.56, 3.34], [21.13, 2.92], [21.58, 2.37], [21.98, 1.92], [22.51, 1.62], [23.11, 1.52], [28.38, 1.38, , , .08], [28.5, 1.48, , , .08], [29.9, 1.48, , , .1], [30, 1.4]],
    /* 勃艮第瓶：溜肩，矮胖 */ burgundy: [[0, 3.74], [.45, 4.09, , , .5], [1.2, 4.12], [13.2, 4.12], [14.51, 4.02], [15.79, 3.74], [17.01, 3.27], [18.15, 2.64], [19.35, 2], [20.65, 1.61], [22, 1.48], [27.98, 1.38, , , .08], [28.1, 1.48, , , .08], [29.5, 1.48, , , .1], [29.6, 1.4]],
    /* 罗讷瓶：在两样中间 */ rhone: [[0, 3.47], [.45, 3.82, , , .5], [1.2, 3.85], [15, 3.85], [16.06, 3.76], [17.09, 3.51], [18.06, 3.08], [18.95, 2.51], [19.88, 1.95], [20.91, 1.6], [21.99, 1.48], [28.38, 1.38, , , .08], [28.5, 1.48, , , .08], [29.9, 1.48, , , .1], [30, 1.4]],
    /* 细高瓶：阿尔萨斯、德国 */ flute: [[0, 3.47], [.45, 3.82, , , .5], [1.2, 3.85], [12.2, 3.85], [14.39, 3.77], [16.57, 3.53], [18.73, 3.13], [20.85, 2.57], [22.69, 2.09], [24.56, 1.75], [26.45, 1.54], [28.35, 1.47], [31.48, 1.36, , , .08], [31.6, 1.46, , , .08], [32.9, 1.46, , , .1], [33, 1.38]],
    /* 香槟瓶：带气的红酒用 */ champagne: [[0, 4.04], [.45, 4.39, , , .5], [1.2, 4.42], [12.5, 4.42], [13.88, 4.32], [15.23, 4.02], [16.53, 3.52], [17.74, 2.85], [19.11, 2.12], [20.6, 1.67], [22.15, 1.52], [29.13, 1.4, , , .08], [29.25, 1.5, , , .08], [29.9, 1.5, , , .1], [30, 1.42]],
  };
  /* 每种瓶：玻璃颜色、壁厚、凹底、液面、标从哪贴到哪、标多宽 */
  const S = {
    bordeaux: { glass: ['#2c421c', '#27391b', '#31471f'], wall: .36, foot: 1.0, fill: 23.7, y: [4.3, 13.8], w: 7.9 }, burgundy: { glass: ['#465320', '#3f4d20', '#4f5a24'], wall: .36, foot: 1.0, fill: 23.3, y: [3.0, 11.7], w: 8.0 }, rhone: { glass: ['#3c4a1e', '#35431d', '#2f3d1c'], wall: .36, foot: 1.0, fill: 23.7, y: [3.7, 12.9], w: 7.9 },
    flute: { glass: ['#3f6b2a', '#4a5a24'], wall: .34, foot: .8, fill: 26.0, y: [3.0, 11.6], w: 7.6 }, champagne: { glass: ['#33571f', '#2c4a1d'], wall: .5, foot: 1.7, fill: 22.5, y: [3.2, 11.6], w: 7.8 },
  };
  const rAt = (b, y) => { for (let i = 1; i < b.length; i++) if (y <= b[i][0]) { const a = b[i - 1], c = b[i], t = (y - a[0]) / ((c[0] - a[0]) || 1); return a[1] + (c[1] - a[1]) * t; } return b[b.length - 1][1]; }, seg = (b, y0, y1, off) => [[y0, rAt(b, y0) + off], ...b.filter(p => p[0] > y0 + .05 && p[0] < y1 - .05).map(p => [p[0], p[1] + off]), [y1, rAt(b, y1) + off]];
  function capsule(b, o = {}) { const H = b[b.length - 1][0], len = o.len ?? 5.8, cut = o.cut ?? 1.7, off = .05, mat = o.mat || 'satin', col = o.col, rT = rAt(b, H) + off; return { parts: [{ body: seg(b, H - len, H - cut, off), base: false, top: 'open', mat, col }], cap: [{ body: [...seg(b, H - cut, H, off), [H + .05, rT - .02, , , .06]], base: false, mat, col, ...(o.ribs ? { ribs: [72, .12, H - 1.7, H - .3] } : {}) }] }; }
  const CAP = ['#5a1018', '#1c1a18', '#3a0d14', '#8a6f35', '#1b2438', '#22301f', '#6b1420', '#2a2624', '#7a6a4c', '#40161c'];
  /* 酒的颜色：葡萄给一个底子（年轻时的紫红有多深），年头越久越浅、越往砖红走。k 是走到了一辈子的哪儿，0 刚装瓶，1 该喝完了 */
  const DEPTH = { 1: ['#a83246', '#b5603f'], 2: ['#8e1f38', '#a24a2c'], 3: ['#6b1230', '#8a3520'], 4: ['#4b0a26', '#6e2316'], 5: ['#33061c', '#551510'] };
  const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), toHex = a => '#' + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
  function colour(depth, k) { const d = Math.max(1, Math.min(5, depth || 3)), lo = Math.floor(d), hi = Math.min(5, lo + 1), f = d - lo, mx = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), a = mx(hx(DEPTH[lo][0]), hx(DEPTH[hi][0]), f), b = mx(hx(DEPTH[lo][1]), hx(DEPTH[hi][1]), f), t = Math.max(0, Math.min(1, k)); return toHex(mx(a, b, t * t * (3 - 2 * t))); }
  /* 登记一款。w 是酒款，L 是标上要印的字 */
  function put(w, L, k = .3) {
    const z = TAG.Z[w.id] || {}, h = TAG.hash(w.id), shape = S[z.shape] ? z.shape : S[w.shape] ? w.shape : 'bordeaux', s = S[shape], body = P[shape], H = body[body.length - 1][0], tall = 1 - (h >>> 5) % 4 * .035, y0 = z.y ? z.y[0] : s.y[0], y1 = z.y ? z.y[1] : s.y[0] + (s.y[1] - s.y[0]) * tall, lw = z.w || s.w * (1 - (h >>> 9) % 3 * .05); TAG.add(w.id, { ...L, w: lw, hh: y1 - y0 }); for (const m of z.more || []) TAG.add(w.id + '~' + m.id, { ...L, w: m.w, hh: m.y[1] - m.y[0], zd: m });
    const cap = shape === 'champagne' ? { parts: [{ body: seg(body, H - 12.2, H - 3.6, .05), base: false, top: 'open', mat: 'foil', col: '#8a6f35' }], cap: [{ body: [...seg(body, H - 3.6, H - .8, .06), [H - .5, 1.72], [H + .5, 1.86], [H + 1.6, 1.8, , , .5], [H + 2.05, 1.3, , , .3]], base: false, mat: 'foil', col: '#8a6f35' }] } : capsule(body, w.screw ? { len: 6, cut: 1.9, col: CAP[(h >>> 3) % CAP.length], ribs: 1, ...(z.cap || {}) } : { col: CAP[(h >>> 3) % CAP.length], mat: (h >>> 7) % 5 ? 'satin' : 'foil', ...(z.cap || {}) });
    const gilt = z.draw ? z.foil || '' : TAG.foil(w.id, L.look), lab = q => [{ art: w.id + q, y0, y1, w: lw, mat: 'paper', back: z.back || '#e9e4d8', ...(gilt ? { foil: gilt } : {}) }, ...(z.more || []).map(m => ({ art: w.id + '~' + m.id + q, y0: m.y[0], y1: m.y[1], w: m.w, mat: 'paper', back: m.back || z.back || '#e9e4d8', ...(m.foil ? { foil: m.foil } : {}) }))]; const d = { zh: w.zh, body, glass: z.glass || s.glass[h % s.glass.length], wall: s.wall, foot: s.foot, liquid: colour(w.depth, k), fill: s.fill, labels: lab(''), ...cap }; BOT.add(w.id, d); BOT.add(w.id + '@', { ...d, labels: lab('@') });
  }
  return { P, S, put, colour, capsule };
})();

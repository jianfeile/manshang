/* bs1：柠檬伏特加、白朗姆、卡莎萨、龙舌兰、阿夸维特、梅斯卡尔、微陈龙舌兰、老汤姆金、香草伏特加、皮斯科、格拉巴、梨子白兰地、覆盆子白兰地、威士忌新酒 */
(() => {
  const A = BOT.add, RAD = Math.PI / 180;
  /* 缎带：pts 是一串 [x, y, z, 法线x, 法线y, 法线z]（或给 on(x,y,off) 贴着瓶面走），w 是宽度 */
  const ribbon = (get, w, n = 40) => K => {
    const on = (x, y, off = .1) => { let a = -90, b = 90; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; K.surf(m * RAD, y, off)[0][0] < x ? a = m : b = m; } const [P, k] = K.surf((a + b) / 2 * RAD, y, off); return [...P, ...k]; };
    const C = get(on, K), at = t => { const f = t * (C.length - 1), i = Math.min(C.length - 2, f | 0), u = f - i, g = j => C[Math.max(0, Math.min(C.length - 1, j))], a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); return b.map((_, k) => .5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u)); };
    const p = [], nn = [], t = [], x = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n, o = at(u), e = at(Math.min(1, u + .01)), f = at(Math.max(0, u - .01)), T = [0, 1, 2].map(k => e[k] - f[k]), N = o.slice(3), l = Math.hypot(...N) || 1, M = N.map(v => v / l); let S = [M[1] * T[2] - M[2] * T[1], M[2] * T[0] - M[0] * T[2], M[0] * T[1] - M[1] * T[0]]; const q = Math.hypot(...S) || 1; S = S.map(v => v / q); const W = typeof w === 'function' ? w(u) : w;
      for (let j = 0; j <= 4; j++) { const s = (j / 4 - .5), b = .05 * Math.cos(s * 6.28); p.push(...[0, 1, 2].map(k => o[k] + S[k] * s * W + M[k] * b)); const r = [0, 1, 2].map(k => M[k] + S[k] * s * .5), z = Math.hypot(...r); nn.push(...r.map(v => v / z)); t.push(j / 4, u); }
      if (i) for (let j = 0; j < 4; j++) { const a = (i - 1) * 5 + j, b = a + 5; x.push(a, a + 1, b, a + 1, b + 1, b); }
    }
    return K.mesh(p, nn, t, x);
  };
  /* 贴在瓶面上的小雕件：球块 ['e', x, y, 离面, rx, ry, rz, 转角] 和渐细的管 ['t', [[x, y, 离面]…], 粗, 细]，x、y 是正面看过去的位置 */
  const relief = items => K => {
    const p = [], nn = [], tt = [], x = [], on = (X, y, off) => { let a = -90, b = 90; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; K.surf(m * RAD, y, off)[0][0] < X ? a = m : b = m; } return K.surf((a + b) / 2 * RAD, y, off); }, cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nz = v => { const l = Math.hypot(...v) || 1; return v.map(q => q / l); };
    const grid = (A, B, f) => { const o = p.length / 3; for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const [P, N] = f(i / A, j / B); p.push(...P); nn.push(...N); tt.push(i / A, j / B); } for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const a = o + j * (A + 1) + i, b = a + A + 1; x.push(a, a + 1, b, a + 1, b + 1, b); } };
    for (const q of items) {
      if (q[0] === 'e') { const [, X, Y, off, rx, ry, rz, rot = 0] = q, [P, N] = on(X, Y, off), s0 = nz(cr([0, 1, 0], N)), u0 = cr(N, s0), c = Math.cos(rot * RAD), s = Math.sin(rot * RAD), S = s0.map((v, k) => v * c + u0[k] * s), U = u0.map((v, k) => v * c - s0[k] * s);
        grid(14, 10, (u, v) => { const a = u * 6.2832, b = v * 3.1416, d = [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)]; return [[0, 1, 2].map(k => P[k] + S[k] * d[0] * rx + U[k] * d[1] * ry + N[k] * d[2] * rz), nz([0, 1, 2].map(k => S[k] * d[0] / rx + U[k] * d[1] / ry + N[k] * d[2] / rz))]; }); }
      else { const [, C, r0, r1] = q, n = Math.max(10, C.length * 5), at = t => { const f = t * (C.length - 1), i = Math.min(C.length - 2, f | 0), u = f - i, g = j => C[Math.max(0, Math.min(C.length - 1, j))], a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); return b.map((_, k) => .5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u)); }, W = []; for (let i = 0; i <= n; i++) W.push(on(...at(i / n)));
        grid(9, n, (u, v) => { const i = Math.round(v * n), [P, N] = W[i], e = W[Math.min(n, i + 1)][0], f = W[Math.max(0, i - 1)][0], T = nz([0, 1, 2].map(k => e[k] - f[k])), S = nz(cr(T, N)), a = u * 6.2832, r = (r0 + (r1 - r0) * v) * (v < .02 || v > .98 ? .3 : 1), d = S.map((s, k) => s * Math.cos(a) + N[k] * Math.sin(a)); return [P.map((o, k) => o + d[k] * r), d]; }); }
    }
    return K.mesh(p, nn, tt, x);
  };
  A('citron', { zh: '绝对伏特加柠檬味', short: '绝对柠檬', en: 'Absolut Citron', abv: 40,
    body: [[0, 4.1], [.5, 4.35], [15.8, 4.38], [18.2, 3.9, , , 2.4], [18.9, 1.9, , , .8], [19.5, 1.62, , , .5], [21.5, 1.58], [21.6, 1.78, , , .1], [22.0, 1.78, , , .1], [22.1, 1.5, , , .1], [23.4, 1.5]],
    glass: '#f1f8f7', wall: .5, foot: 1.3, fill: 19.6, liquid: '#fdfefb',
    labels: [{ art: 'citron-print', y0: 1.5, y1: 14.9, w: 8.8, mat: 'print', back: null }, { art: 'citron-seal', y0: 15.05, y1: 17.3, w: 2.48, mat: 'print', back: null }],
    cap: [{ body: [[21.9, 1.86], [24.2, 1.86]], mat: 'satin', col: '#b6b9bb' }],
  });
  A('rum', { zh: '百加得白朗姆', short: '百加得', en: 'Bacardí Carta Blanca',
    body: [[0, 3.1], [.6, 3.35], [1.2, 3.58], [1.9, 3.55], [2.6, 3.46], [3.3, 3.42], [4.6, 3.5], [6, 3.5], [8.4, 3.42], [12, 3.38], [16, 3.4], [19.2, 3.54], [20.2, 3.5, , , .8], [20.9, 3.25], [21.5, 2.55], [22.1, 1.78], [22.8, 1.5], [24, 1.45], [29.6, 1.36]],
    glass: '#e9f5ee', wall: .36, foot: 1.7, fill: 21.6, liquid: '#fdfefd',
    labels: [{ art: 'rum-main', y0: 8.7, y1: 17.2, w: 'wrap', mat: 'coated', back: '#e2e5e1' }, { art: 'rum-bat', y0: 15.5, y1: 19.1, w: 3.6, mat: 'coated', off: .07, back: null }, { art: 'rum-band', y0: 4.15, y1: 7.4, w: 9.6, mat: 'coated', foil: '#bcbec0', back: '#c9ccca' }, { art: 'rum-1862', y0: 2.4, y1: 3.4, w: 4.4, mat: 'emboss' }],
    parts: [{ body: [[24.6, 1.52], [28.1, 1.47]], base: false, mat: 'coated', art: 'rum-neck' }],
    cap: [{ body: [[28.1, 1.49], [30.5, 1.46]], mat: 'coated', col: '#f8f9f8', ribs: [44, .12, 28.9, 30.3] }],
  });
  A('cachaca', { zh: '卡莎萨 51', short: '51 卡莎萨', en: 'Cachaça 51', abv: 40,
    body: [[0, 3.6], [1.1, 3.82], [2.4, 3.7], [3.7, 3.55], [7, 3.57], [11, 3.62], [14.9, 3.68], [18.9, 3.78], [19.6, 3.72], [20.2, 3.4], [20.85, 2.88], [21.5, 2.36], [22.2, 1.92], [22.8, 1.6], [23.5, 1.45], [29.6, 1.35]],
    glass: '#f6faf9', wall: .34, foot: 1.2, fill: 23, liquid: '#fdfefc',
    labels: [{ art: 'cachaca-main', y0: 4.8, y1: 18.4, w: 10.4, mat: 'coated', foil: '#d9b352', back: '#efe6c8' }, { art: 'cachaca-51', y0: 19.6, y1: 21.4, w: 2.6, mat: 'emboss' }, { art: 'cachaca-br', y0: 3.0, y1: 4.4, w: 3.6, mat: 'emboss' }, { art: 'cachaca-back', y0: 7, y1: 15, w: 6, th: 180, back: '#eadfbe' }],
    parts: [{ body: [[25, 1.5], [28.1, 1.46]], base: false, mat: 'coated', art: 'cachaca-neck', foil: '#d2a95a' }],
    cap: [{ body: [[28.1, 1.5], [30.5, 1.46]], mat: 'satin', col: '#cfa662', ribs: [48, .2, 29.0, 30.3] }],
  });
  const GR = '#7dc02e';
  A('tequila', { zh: '培恩银樽龙舌兰', short: '培恩银', en: 'Patrón Silver', abv: 40,
    body: [[0, 5.75, 3.6], [.4, 6.05, 3.85], [1, 6.2, 3.95], [6.6, 6.13, 3.9], [8.2, 5.92, 3.8], [9.2, 5.6, 3.65], [10.2, 5.12, 3.4], [11.2, 4.25, 3.0], [11.7, 3.58, 2.65, .5], [12.2, 2.75, 2.2, .2], [12.65, 1.98, 1.85, 0], [13.2, 1.56], [16.3, 1.47], [16.7, 2.0, , , .3], [17.05, 2.33, , , .3], [17.5, 1.95, , , .25]], sec: { t: 'rect', r: 3.0 },
    glass: '#f5faf7', wall: .5, foot: 1.0, fill: 11.7, liquid: '#fdfefd',
    labels: [{ art: 'tequila-main', y0: .95, y1: 8.35, w: 7.6, mat: 'print', back: null }, { art: 'tequila-top', y0: 9.0, y1: 10.85, w: 5.0, mat: 'print', back: null }, { art: 'tequila-cork', y0: 14.5, y1: 16.45, w: 'wrap', mat: 'print', cap: true, back: null }],
    parts: [{ make: ribbon((on, K) => { const o = []; for (let i = 0; i <= 14; i++) { const a = (-60 + i / 14 * 360) * RAD, y = 13.25 + .62 * Math.sin(a); const [P, k] = K.surf(a, y, .1); o.push([...P, ...k]); } return o; }, 1.25, 60), mat: 'gloss', col: GR },
      { make: ribbon(on => [on(-1.0, 13.3, .22), on(-2.3, 12.4, .22), on(-3.6, 11.2, .2), on(-4.25, 9.4, .16), on(-4.35, 7.4, .16), on(-4.2, 5.4, .16), on(-4.15, 4.6, .2)], 1.15), mat: 'gloss', col: GR },
      { make: ribbon(on => [on(-1.2, 13.1, .16), on(-2.9, 12, .18), on(-4.6, 10.5, .2), [-5.85, 8.4, 1.4, -.6, .2, .8], [-6.45, 6.4, 1.2, -.7, .1, .7], [-6.75, 4.4, 1.2, -.6, 0, .8], [-6.95, 3, 1.3, -.5, 0, .85]], 1.1), mat: 'gloss', col: '#97d04a' }],
    cap: [{ ball: [2.2, 2.2, 2.2], at: [0, 18.62, 0], mat: 'cork', col: '#c69a6b' }],
  });
  A('aquavit', { zh: '利尼阿夸维特', short: '利尼', en: 'Lysholm Linie Aquavit', abv: 41.5,
    body: [[0, 3.35], [.8, 3.58], [1.4, 3.7], [2.8, 3.74], [3.3, 3.66], [10, 3.68], [16.5, 3.76], [17.7, 3.82], [18.3, 3.79], [18.9, 3.65], [19.5, 3.34], [20.1, 2.73], [20.7, 2.17], [21.3, 1.86], [22.6, 1.95], [23.3, 1.92], [23.9, 1.84], [24.5, 1.68], [25.2, 1.52], [29.6, 1.42]],
    glass: '#f0f5ee', wall: .36, foot: 1.2, fill: 24.3, liquid: '#fbc82f',
    labels: [{ art: 'aquavit-main', y0: 3.6, y1: 16.3, w: 8, mat: 'coated', foil: '#d2b06a', back: '#d8c69c' }, { art: 'aquavit-relief', y0: 17.5, y1: 19.1, w: 'wrap', mat: 'emboss' }, { art: 'aquavit-back', y0: 5.4, y1: 14, w: 6, th: 180, back: '#d9c48c' }],
    parts: [{ body: [[25.3, 1.6], [28.4, 1.58]], base: false, mat: 'satin', art: 'aquavit-neck' }],
    cap: [{ body: [[28.4, 1.6], [30.2, 1.57]], mat: 'satin', col: '#172352', ribs: [46, .2, 28.9, 30.0] }, { body: [[30.2, 1.56], [30.5, 1.5]], mat: 'gloss', col: '#c4242c' }],
  });
  A('mezcal', { zh: '马圭维达梅斯卡尔', short: '维达', en: 'Del Maguey Vida Mezcal', abv: 42,
    body: [[0, 3.3], [.7, 3.66], [1.6, 3.7], [18.6, 3.7], [19.9, 3.64], [20.6, 3.45], [21.3, 3.13], [22, 2.71], [22.7, 2.14], [23.4, 1.69], [24.1, 1.53], [25.5, 1.4], [27, 1.35], [30.6, 1.3], [30.7, 1.42, , , .1], [31.6, 1.42, , , .1]],
    glass: '#62b451', wall: .36, foot: .8, fill: 23.2, liquid: '#fcfdf6',
    labels: [{ art: 'mezcal-main', y0: 3.3, y1: 18.6, w: 10.4, mat: 'coated', back: '#c9d9a0' }, { art: 'mezcal-back', y0: 6, y1: 14.6, w: 6, th: 180, back: '#cfd06a' }],
    parts: [{ body: [[25.5, 1.47], [29.6, 1.42], [30.2, 1.5]], base: false, mat: 'satin', col: '#2c4034' }],
    cap: [{ body: [[30.2, 1.5], [32.3, 1.48]], mat: 'satin', col: '#2c4034' }],
  });
  A('repo', { zh: '唐胡里奥微陈龙舌兰', short: '唐胡里奥', en: 'Don Julio Reposado', abv: 40,
    body: [[0, 5.6, 3.6], [.5, 5.95, 3.85], [1, 6.05, 3.9], [2.4, 5.97, 3.85], [5.2, 5.82, 3.78], [7.5, 5.69, 3.7], [8.9, 5.6, 3.65], [9.8, 5.44, 3.58], [10.8, 5.1, 3.45], [11.2, 4.85, 3.35], [11.7, 4.53, 3.2], [12.2, 4.17, 3.0], [12.6, 3.62, 2.75, .7], [13.1, 2.86, 2.4, .3], [13.5, 2.03, 1.95, 0], [14, 1.84], [16.9, 1.84], [17.2, 2.3, , , .2], [17.5, 2.6, , , .2], [18.0, 2.55, , , .3]], sec: { t: 'rect', r: 2.6 },
    glass: '#96560f', wall: .5, foot: 1.3, fill: 13.0, liquid: '#f0c987',
    labels: [{ art: 'repo-main', y0: 2.45, y1: 11.15, w: 8.2, mat: 'paper', foil: '#c9a24a', back: '#a8844e' }, { art: 'repo-relief', y0: 7.9, y1: 13.0, w: 10.4, mat: 'emboss' }, { art: 'repo-back', y0: 3.4, y1: 9, w: 5.6, th: 180, back: '#b98a52' }],
    parts: [{ body: [[14.1, 1.92], [16.9, 1.92]], base: false, mat: 'coated', art: 'repo-neck', foil: '#d9b878' }],
    cap: [{ body: [[18.0, 2.0], [18.35, 2.25], [18.8, 2.52], [19.3, 2.62], [19.9, 2.5], [20.4, 2.2], [20.8, 1.6], [21, .8]], mat: 'coated', art: 'repo-knob' }],
  });
  A('oldtom', { zh: '海曼老汤姆金酒', short: '海曼老汤姆', en: "Hayman's Old Tom Gin",
    body: [[0, 3.5, 2.6], [.4, 3.7, 2.8], [1, 3.8, 2.85], [2.2, 3.89, 2.9], [5.4, 3.97, 2.95], [8, 4.09, 3.0], [12.3, 4.2, 3.08], [15.4, 4.26, 3.1], [16.1, 4.23, 3.08, , .5], [16.7, 3.43, 2.6, .8, .6], [17.3, 2.14, 1.95, .2], [18, 1.66, 1.66, 0], [19, 1.58], [24.6, 1.45]], sec: { t: 'rect', r: .85 },
    glass: '#f6faf9', wall: .5, foot: 1.5, fill: 17.4, liquid: '#fdfefd',
    labels: [{ art: 'oldtom-arch', y0: .9, y1: 15.5, w: 7.8, mat: 'emboss', off: .012 }, { art: 'oldtom-main', y0: 6.3, y1: 12.85, w: 9.8, mat: 'paper', foil: '#c08a5a', back: '#c9e4df' }, { art: 'oldtom-top', y0: 13.0, y1: 15.6, w: 7.0, mat: 'emboss' }, { art: 'oldtom-low', y0: 1.2, y1: 6.2, w: 6.6, mat: 'emboss' }, { art: 'oldtom-back', y0: 7, y1: 12.2, w: 5.6, th: 180, back: '#b9dcd7' }],
    parts: [{ body: [[19.4, 1.66], [23.4, 1.55]], base: false, mat: 'coated', art: 'oldtom-neck' }],
    cap: [{ body: [[23.4, 1.6], [25.5, 1.58]], mat: 'coated', art: 'oldtom-cap' }],
  });
  A('vvodka', { zh: '苏联红牌香草伏特加', short: '苏红香草', en: 'Stoli Vanil', abv: 37.5,
    body: [[0, 3.1, , , , 0], [.5, 3.3, , , , .003], [1.4, 3.4, , , , .0035], [2.6, 3.42, , , , .0035], [3.4, 3.36, , , , 0], [4, 3.24], [13.6, 3.24], [15, 3.3], [17.8, 3.36], [19.4, 3.36], [20.2, 3.28], [20.9, 3.0], [21.6, 2.53], [22.3, 1.98], [23.1, 1.64], [24.8, 1.45], [31, 1.35]], sec: { fk: 60 },
    glass: '#f6faf8', wall: .34, foot: 1.0, fill: 22.6, liquid: '#fdfefc',
    labels: [{ art: 'vvodka-main', y0: 3.95, y1: 17.8, w: 9.2, mat: 'coated', foil: '#cdbf78', back: '#e6e2d2' }, { art: 'vvodka-back', y0: 6, y1: 14, w: 6, th: 180, back: '#e6e4da' }, { art: 'vvodka-emb', y0: 19.7, y1: 22.2, w: 4.0, mat: 'emboss' }],
    parts: [{ body: [[25.7, 1.54], [29.6, 1.5]], base: false, mat: 'satin', art: 'vvodka-neck' }],
    cap: [{ body: [[29.6, 1.53], [32, 1.5]], mat: 'metal', col: '#cb9a52', ribs: [46, .2, 30.5, 31.8] }],
  });
  A('pisco', { zh: '恩坎托皮斯科', short: '恩坎托', en: 'Campo de Encanto Pisco',
    body: [[0, 3.0], [.6, 3.22], [1.3, 3.34], [2.7, 3.38], [5.6, 3.48], [9, 3.56], [12, 3.65], [15, 3.74], [17.2, 3.78], [18, 3.73], [18.6, 3.58], [19.3, 3.22], [20, 2.48], [20.7, 1.88], [21.4, 1.46], [22.2, 1.3], [28.4, 1.26], [28.5, 1.36, , , .1], [29.3, 1.36, , , .1]],
    glass: '#eef7f2', wall: .36, foot: 2.4, fill: 21, liquid: '#fdfefc',
    labels: [{ art: 'pisco-main', y0: 4.8, y1: 17.1, w: 9.6, mat: 'paper', foil: '#b99a52', back: '#e6e0ca' }, { art: 'pisco-sign', y0: 3.0, y1: 4.5, w: 6.4, mat: 'print', back: null }, { art: 'pisco-back', y0: 6.4, y1: 14.4, w: 6, th: 180, back: '#e2dcc4' }],
    parts: [{ body: [[22.1, 1.38], [28.0, 1.33], [28.2, 1.42]], base: false, mat: 'satin', art: 'pisco-neck', foil: '#d2ac5e' }],
    cap: [{ body: [[28.2, 1.44], [30, 1.42]], mat: 'satin', col: '#8e2c1e' }],
  });
  A('grappa', { zh: '诺尼诺麝香格拉巴', short: '诺尼诺', en: 'Nonino Grappa Il Moscato', abv: 41,
    body: [[0, 3.4], [.3, 3.7], [.8, 4.05], [1.4, 4.3], [2.9, 4.38], [6.6, 4.4], [13, 4.48], [14.6, 4.48], [15.4, 4.4], [16.1, 4.03], [16.7, 3.55], [17.2, 2.73], [17.6, 1.7], [18, 1.24], [19, 1.2], [20, 1.34], [21, 1.42]],
    glass: '#f7fbfa', wall: .5, foot: 1.7, fill: 15.9, liquid: '#fdfefd',
    labels: [{ art: 'grappa-main', y0: 3.9, y1: 13.5, w: 9.6, mat: 'print', back: '#e9ebe8' }, { art: 'grappa-low', y0: 1.7, y1: 3.4, w: 4.4, mat: 'print', back: null }, { art: 'grappa-cork', y0: 19.2, y1: 20.95, w: 'wrap', mat: 'print', cap: true, back: null }],
    cap: [{ body: [[21.0, 1.55], [21.25, 1.82], [21.6, 1.92], [22.0, 1.8], [22.3, 1.3], [22.45, .6]], mat: 'gloss', col: '#eeb150' }],
  });
  A('pearbrandy', { zh: '马斯内瓶中梨白兰地', short: '瓶中梨', en: 'Massenez Poire Prisonnière',
    body: [[0, 2.7], [.4, 3.25], [1, 3.9], [1.5, 4.42], [2.1, 4.87], [2.65, 5.18], [3.2, 5.42], [3.9, 5.58], [4.9, 5.66], [5.5, 5.6], [6, 5.5], [6.6, 5.28], [7.1, 5.0], [7.6, 4.7], [8.2, 4.42], [8.8, 4.2], [9.9, 3.92], [11.6, 3.75], [13.8, 3.62], [14.6, 3.5], [15.3, 3.28], [16, 2.8], [16.5, 2.3], [17.1, 1.98], [18.3, 1.86], [18.6, 2.15, , , .2], [19.0, 2.24, , , .2], [19.4, 2.1, , , .2]],
    glass: '#f5f9f7', wall: .36, foot: .7, fill: 16.2, liquid: '#fefefb',
    inside: [{ body: [[0, .5], [.25, 1.8], [1, 3.1], [2.1, 3.85], [3.4, 4.0], [4.8, 3.5], [6, 2.65], [7, 1.95], [7.8, 1.45], [8.3, .8]], at: [-1.95, 1.3, 0], rot: [0, 0, -29], mat: 'skin', art: 'pearbrandy-pear' }, { tube: [[1.95, 8.3, 0], [2.35, 9.1, .05], [2.85, 9.8, .1], [3.0, 10.35, .1]], r: .17, mat: 'wood', col: '#7a5030' }],
    labels: [{ art: 'pearbrandy-main', y0: 8.85, y1: 14.95, w: 9.8, mat: 'coated', foil: '#cfae62', back: '#b89a5a' }],
    cap: [{ body: [[19.45, 1.35], [20.3, 1.5], [24.3, 2.26], [24.75, 2.28, , , .2], [25, 2.0, , , .2]], mat: 'gloss', art: 'pearbrandy-stop' }],
  });
  A('framboise', { zh: '马斯内野生覆盆子白兰地', short: '马斯内覆盆子', en: 'Massenez Framboise Sauvage', abv: 40,
    body: [[0, 3.0], [.5, 3.2], [1.4, 3.44], [11.5, 3.44], [13.2, 3.36], [14.5, 3.26], [16.1, 3.04], [17.7, 2.76], [19.3, 2.38], [20.9, 2.02], [22.5, 1.73], [24.1, 1.53], [25.7, 1.41], [32, 1.32]],
    glass: '#f6faf8', wall: .32, foot: 1.0, fill: 25.4, liquid: '#fdfdfd',
    labels: [{ art: 'framboise-main', y0: .95, y1: 12.2, w: 9.6, mat: 'paper', back: '#e6e1cc' }, { art: 'framboise-back', y0: 3, y1: 10.2, w: 5.6, th: 180, back: '#e9e4d0' }, { art: 'framboise-sash', y0: 16.0, y1: 18.2, w: 6.6, skew: .36, mat: 'paper', back: '#e6e1cc' }, { art: 'framboise-seal', y0: 19.1, y1: 20.9, w: 1.8, mat: 'paper', back: '#e6e1cc' }],
    parts: [{ body: [[27.4, 1.44], [30.8, 1.42]], base: false, mat: 'coated', art: 'framboise-neck', foil: '#c2a35a' }],
    cap: [{ body: [[30.8, 1.46], [33, 1.42]], mat: 'coated', col: '#e9e2c6', ribs: [46, .14, 31.5, 32.8] }],
  });
  /* 三只金属小猴子：一只一只往右下错开，尾巴朝左卷 */
  const monkey = (X, Y, k) => { const P = (a, b) => [X + a * k, Y + b * k], e = (a, b, o, rx, ry, rz, r) => ['e', ...P(a, b), o * k, rx * k, ry * k, rz * k, r], t = (L, r0, r1) => ['t', L.map(([a, b, o]) => [...P(a, b), o * k]), r0 * k, r1 * k];
    return [t([[-.62, -.02, .22], [-.3, .28, .3], [.1, .42, .32], [.45, .42, .3]], .31, .27), e(-.6, -.05, .22, .3, .27, .24, 20), e(.42, .42, .3, .3, .26, .26, 0), e(.82, .56, .36, .24, .23, .22, 0), e(1.0, .47, .42, .14, .11, .14, 0), e(.72, .76, .3, .09, .1, .06, 0), t([[.5, .36, .34], [.62, .02, .34], [.95, -.16, .28]], .13, .09), t([[.28, .28, .22], [.3, -.12, .22], [.56, -.38, .2]], .12, .09), t([[-.55, -.12, .3], [-.22, -.3, .34], [-.32, -.66, .22], [-.1, -.76, .2]], .16, .09), t([[-.74, .06, .16], [-1.12, .1, .13], [-1.36, -.24, .12], [-1.3, -.72, .12], [-.98, -.96, .12], [-.68, -.84, .13], [-.72, -.6, .15], [-.92, -.62, .15]], .095, .06)]; };
  A('newmake', { zh: '三只猴子新酒', short: '三只猴子新酒', en: 'Monkey Shoulder Fresh Monkey', abv: 40,
    body: [[0, 3.4], [.3, 3.75], [.9, 4.45], [1.4, 4.7], [3, 4.68], [8, 4.63], [11, 4.65], [12.7, 4.68], [13.3, 4.64], [13.8, 4.55], [14.3, 4.36], [14.9, 4.05], [15.4, 3.62], [15.9, 2.94], [16.4, 2.0], [16.9, 1.65], [17.6, 1.56], [22.6, 1.52]],
    glass: '#f6faf8', wall: .5, foot: 1.9, fill: 16.6, liquid: '#fdfefd',
    labels: [{ art: 'newmake-main', y0: 3.4, y1: 11.85, w: 11, mat: 'paper', foil: '#d9ae52', back: '#d8753e' }, { art: 'newmake-back', y0: 4.4, y1: 10.8, w: 6, th: 180, back: '#cf6a34' }],
    parts: [{ body: [[18.7, 1.64], [21.4, 1.6]], base: false, mat: 'coated', art: 'newmake-neck' }, { make: relief([...monkey(.8, 15.6, 1.06), ...monkey(1.62, 14.8, 1.06), ...monkey(2.4, 13.9, 1.06)]), mat: 'satin', col: '#a8a294' }],
    cap: [{ body: [[21.4, 1.78], [23.9, 1.76]], mat: 'coated', art: 'newmake-cap', foil: '#d9ae52' }],
  });
})();

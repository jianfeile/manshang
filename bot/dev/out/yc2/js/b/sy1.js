/* 糖浆和杂货：Monin 蔗糖糖浆、自制蜂蜜糖浆、Monin 红石榴、Giffard 覆盆子、Liber & Co 杏仁、Wholesome 龙舌兰、Canada True 枫糖、
   Langnese 蜂蜜、Belvoir 接骨木花、Bonne Maman 橙子果酱、Rose's 青柠、Filippo Berio 橄榄油、蝶豆花茶、Lea & Perrins 伍斯特酱、盐水 */
(() => {
  const A = BOT.add, { sin, cos, PI } = Math;
  /* 平圆片：贴图平铺在盖顶上（圆盖的顶面用普通零件贴图会变成放射状） */
  const disc = (r, y, art, o = {}) => ({ make: k => { const p = [], n = [], t = [], x = [], N = 72; p.push(0, y, 0); n.push(0, 1, 0); t.push(.5, .5); for (let i = 0; i <= N; i++) { const a = i / N * 2 * PI; p.push(r * sin(a), y, r * cos(a)); n.push(0, 1, 0); t.push(.5 + .498 * sin(a), .5 + .498 * cos(a)); } for (let i = 1; i <= N; i++) x.push(0, i, i + 1); return k.mesh(p, n, t, x); }, top: y, cm: r * 2, art, mat: 'coated', ...o });
  /* 弯曲的小条（橙皮丝、铁丝）：几个点之间补成顺滑的曲线 */
  const curve = (P, m = 6) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let j = 0; j < m; j++) { const t = j / m; o.push([0, 1, 2].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t))); } } o.push(P[P.length - 1]); return o; };

  /* ---- Monin：瓶底一圈凸棱，标签段略收，上面一条带凸纹的宽棱，圆肩后喇叭形收到长颈 ---- */
  const MB = [[0, 3.45], [.5, 3.66], [2.35, 3.66, , , .3], [2.75, 3.42, , , .2], [15.2, 3.42, , , .2], [15.45, 3.6, , , .25], [18.1, 3.62], [19.5, 3.2, , , 1.1], [20.2, 2.42, , , .8], [21.6, 1.9, , , 1.2], [23.6, 1.6], [28.3, 1.48], [28.46, 1.475, , , .06], [28.58, 1.36, , , .08], [28.69, 1.36, , , .1], [28.86, 1.453, , , .1], [29.03, 1.36, , , .1], [29.08, 1.36, , , .1], [29.25, 1.453, , , .1], [29.42, 1.36, , , .1], [29.47, 1.36, , , .1], [29.64, 1.453, , , .1], [29.81, 1.36, , , .1], [30.1, 1.36]];
  const monin = (id, o, liquid, fill) => A(id, { ...o, body: MB, glass: '#eef4f1', wall: .32, foot: 1.0, fill, liquid, look: 'tinted',
    labels: [{ art: id + '-main', y0: 2.95, y1: 15.0, w: 9.6, mat: 'coated', back: '#e9e4d8' }, { art: 'syrup-relief', y0: 15.75, y1: 18.0, w: 'wrap', mat: 'emboss', back: null }, { art: id + '-back', y0: 3.6, y1: 14.4, w: 6.4, th: 180, back: '#e9e4d8' }],
    parts: [{ body: [[22.7, 1.80], [23.6, 1.66], [26.2, 1.58]], base: false, mat: 'coated', art: id + '-neck' }],
    cap: [{ body: [[28.05, 1.56], [29.45, 1.56]], base: false, mat: 'satin', col: '#e9ebec', ribs: [44, .16, 28.75, 29.4] }, { body: [[29.4, 1.58], [30.6, 1.58]], mat: 'gloss', art: 'syrup-cap' }] });
  monin('syrup', { zh: '莫林纯蔗糖糖浆', short: '莫林蔗糖', en: 'Monin Pure Cane Sugar Syrup' }, '#fbf8ea', 20.2);
  monin('grenadine', { zh: '莫林红石榴糖浆', short: '莫林石榴', en: 'Monin Grenadine' }, '#800b19', 25);

  /* ---- 自制蜂蜜糖浆：卡扣瓶 + 美纹纸手写 ---- */
  const wire = s => ({ tube: curve([[s * 1.42, 18.55, 0], [s * 1.86, 18.9, .06], [s * 1.98, 19.8, .1], [s * 1.86, 20.9, .06], [s * 1.5, 21.7, 0], [s * .72, 22.02, 0], [0, 22.06, 0]]), r: .085, mat: 'metal', col: '#c9ccce' });
  A('honey', { zh: '自制蜂蜜糖浆', short: '蜂蜜糖浆', en: 'House Honey Syrup',
    body: [[0, 3.3], [.5, 3.5], [11.8, 3.5], [14.4, 3.0, , , 1.8], [16.4, 1.5, , , 1.4], [17.6, 1.28], [18.9, 1.25], [19.0, 1.55, , , .12], [20.0, 1.55, , , .15], [20.2, 1.25]], glass: '#f1f6f3', wall: .36, foot: .9, fill: 15.6, liquid: '#eaa832', look: 'tinted',
    labels: [{ art: 'honey-tape', y0: 5.8, y1: 9.0, w: 9.4, skew: .035, mat: 'paper', back: '#d9c79c' }],
    parts: [{ torus: [1.34, .1], at: [0, 18.55, 0], mat: 'metal', col: '#c9ccce' }],
    cap: [{ body: [[20.1, 1.36], [20.55, 1.42]], mat: 'matte', col: '#b8352a' }, { body: [[20.5, 1.12], [20.62, 1.5], [21.25, 1.48], [21.9, 1.05, , , .5], [22.0, .5]], mat: 'ceramic', col: '#f4f1ea' }, wire(1), wire(-1)],
  });

  /* ---- Giffard ---- */
  A('raspberry', { zh: '吉法覆盆子糖浆', short: '吉法覆盆子', en: 'Giffard Sirop Framboise',
    body: [[0, 4.0], [.5, 4.18], [1.2, 4.18, , , .2], [1.6, 4.06, , , .2], [17.6, 4.14], [19.6, 3.92, , , 1.4, 0], [21.2, 2.95, , , 1.2, .018], [22.7, 1.95, , , .9, .022], [23.5, 1.66, , , , 0], [31.6, 1.42]], sec: { fk: 34 }, glass: '#eef4f0', wall: .34, foot: 1.0, fill: 24.2, liquid: '#dd2338', look: 'tinted',
    labels: [{ art: 'raspberry-main', y0: 6.9, y1: 16.8, w: 11.6, mat: 'coated', back: '#d5e2e8' }, { art: 'raspberry-sign', y0: 2.6, y1: 6.4, w: 7, mat: 'emboss', back: null }, { art: 'raspberry-back', y0: 7.4, y1: 16.2, w: 7, th: 180, back: '#c3d3da' }],
    parts: [{ body: [[23.5, 1.73], [26.2, 1.66]], base: false, mat: 'coated', art: 'raspberry-neck' }],
    cap: [{ body: [[27.9, 1.6], [30.4, 1.6]], base: false, mat: 'gloss', art: 'raspberry-cap', foil: '#c9a24a' }, { body: [[30.3, 1.62], [32.5, 1.62]], mat: 'gloss', col: '#1c4029', ribs: [40, .22, 30.5, 32.3] }],
  });

  /* ---- Liber & Co：药剂师圆肩瓶 ---- */
  A('orgeat', { zh: 'Liber & Co 杏仁糖浆', short: 'Liber 杏仁', en: 'Liber & Co. Almond Orgeat Syrup',
    body: [[0, 3.45], [.7, 3.73], [12.5, 3.73], [14.3, 3.45, , , 1.5], [15.05, 2.3, , , .8], [15.35, 1.68, , , .3], [15.9, 1.64], [17.3, 1.5]], glass: '#f1f6f2', wall: .34, foot: .6, fill: 14.5, liquid: '#d9a862', look: 'cloudy',
    labels: [{ art: 'orgeat-main', y0: 3.5, y1: 12.1, w: 13.8, mat: 'coated', back: '#d9603c' }, { art: 'orgeat-back', y0: 3.5, y1: 12.1, w: 8.8, th: 180, mat: 'coated', back: null }],
    cap: [{ body: [[15.8, 1.72], [16.9, 1.72]], base: false, mat: 'metal', col: '#e6c23c', ribs: [48, .12, 15.9, 16.4] }, { body: [[16.85, 1.70], [17.6, 1.70]], mat: 'gloss', col: '#1a1a1c', ribs: [48, .3, 16.95, 17.5] }],
  });

  /* ---- Wholesome：扁椭圆的塑料瓶，紫盖 ---- */
  A('agave', { zh: 'Wholesome 有机蓝龙舌兰糖浆', short: '龙舌兰糖浆', en: 'Wholesome Organic Blue Agave',
    body: [[0, 3.55, 2.7], [.5, 3.75, 2.9], [2.6, 4.45, 3.2, , 3], [4.9, 4.9, 3.36, , 3], [6.9, 4.95, 3.38, , 3], [9.3, 4.32, 3.1, , 3], [11.2, 3.4, 2.7, , 3], [13.1, 2.62, 2.36, , 3], [15, 2.16, 2.12, , 2], [16.8, 2.0, 2.0], [18.7, 1.98], [18.84, 1.96, , , .08], [18.98, 1.64, , , .1], [19.15, 1.64, , , .12], [19.34, 1.75, , , .12], [19.53, 1.64, , , .12], [19.62, 1.64, , , .12], [19.81, 1.75, , , .12], [20.0, 1.64, , , .12], [20.3, 1.64]], glass: '#f4f3ea', wall: .2, foot: .35, fill: 16.7, liquid: '#e0962a', look: 'tinted',
    labels: [{ art: 'agave-main', y0: 1.15, y1: 11.7, w: 8.2, mat: 'coated', back: '#5f7f94' }, { art: 'agave-back', y0: 1.8, y1: 10.0, w: 6.6, th: 180, mat: 'coated', back: null }, { art: 'agave-wave', y0: 12.0, y1: 16.1, w: 5.0, mat: 'emboss', back: null }],
    cap: [{ body: [[18.6, 2.24], [19.55, 2.27], [19.65, 2.23, , , .05], [20.4, 2.21], [20.5, 2.13]], mat: 'plastic', col: '#4a2585', ribs: [64, .14, 18.7, 19.5] }, { box: [1.5, .16, .5], at: [0, 19.7, 2.13], mat: 'plastic', col: '#4a2585' }],
  });

  /* ---- Canada True 枫糖：扁圆小壶，颈边一个小圈把手 ---- */
  A('maple', { zh: 'Canada True 纯枫糖浆', short: '枫糖浆', en: 'Canada True Pure Maple Syrup',
    body: [[0, 2.7, 2.1], [.4, 2.9, 2.25], [2.2, 3.14, 2.4, , .2], [2.4, 3.06, 2.35, , .1], [2.6, 3.18, 2.42, , .1], [4, 3.42, 2.55, , 2], [5.8, 3.8, 2.72, , 2], [7.7, 3.88, 2.75, , 2], [9.4, 3.3, 2.5, , 2], [10.9, 2.15, 1.95, , 1], [11.5, 1.68, 1.66, , .2], [12.0, 1.64, 1.64, , .2], [12.4, 1.36, 1.36, , .3], [15.2, 1.24, 1.24]], glass: '#f3f6f1', wall: .36, foot: .8, fill: 12.9, liquid: '#782c02', look: 'tinted',
    labels: [{ art: 'maple-main', y0: 2.8, y1: 11.0, w: 8.0, mat: 'coated', back: '#b98a55' }],
    parts: [{ tube: curve([[1.2, 13.35, 0], [1.75, 13.5, 0], [2.4, 13.35, 0], [2.78, 12.75, 0], [2.68, 12.0, 0], [2.2, 11.45, 0], [1.8, 11.2, 0], [1.6, 11.25, 0]]), r: .27, up: [0, 0, 1], mat: 'gloss', col: '#d6cdbd' }],
    cap: [{ body: [[13.7, 1.4], [15.2, 1.4], [16.0, 1.36], [16.15, 1.2]], mat: 'plastic', col: '#d8332c', ribs: [40, .2, 14.2, 15.9] }],
  });

  /* ---- Langnese：六面鼓肚蜂蜜罐，金盖上压一条封签 ---- */
  A('rawhoney', { zh: '琅尼斯百花蜜', short: '蜂蜜', en: 'Langnese Sommerblütenhonig Goldklar',
    body: [[0, 2.85], [.4, 3.05], [1.2, 3.25, , , 2], [3.2, 3.68, , , 3], [6.0, 3.92, , , 3], [8.0, 3.72, , , 2], [9.4, 3.42, , .4, .8], [9.9, 3.3, , 0], [11.6, 3.2]], sec: { t: 'poly', k: 6, r: 1.5 }, glass: '#f4f7f1', wall: .36, foot: .6, fill: 9.9, liquid: '#ee9412', look: 'tinted',
    labels: [{ art: 'rawhoney-main', y0: .95, y1: 9.75, w: 4.9, mat: 'coated', foil: '#cda43c', back: '#e8c867' }, { art: 'rawhoney-back', y0: 2.6, y1: 7.4, w: 4.0, th: 180, back: null }],
    cap: [{ body: [[9.7, 3.4], [12.0, 3.4]], mat: 'satin', art: 'rawhoney-lid', foil: '#c4a04a' }, disc(3.2, 12.02, 'rawhoney-top', { foil: '#c4a04a' })],
  });

  /* ---- Belvoir ---- */
  A('elderc', { zh: '贝尔沃接骨木花糖浆', short: '接骨木花', en: 'Belvoir Elderflower Cordial',
    body: [[0, 3.1], [.5, 3.3], [16.4, 3.3], [18.5, 2.8, , , 1.4], [19.9, 1.68, , , .9], [21.0, 1.36], [28.2, 1.28]], glass: '#f0f5ee', wall: .34, foot: 1.0, fill: 21.5, liquid: '#f0e39a', look: 'tinted',
    labels: [{ art: 'elderc-main', y0: 3.1, y1: 15.7, w: 9.2, skew: .26, mat: 'paper', back: '#e4e6da' }, { art: 'elderc-neck', y0: 22.2, y1: 27.2, w: 2.5, mat: 'paper', back: null }, { art: 'elderc-back', y0: 5, y1: 13, w: 6, th: 180, back: '#dfe2d2' }],
    cap: [{ body: [[27.2, 1.46], [28.8, 1.46]], mat: 'gloss', art: 'elderc-cap' }, disc(1.36, 28.82, 'elderc-top')],
  });

  /* ---- Bonne Maman：下半截八面、上半截圆的果酱罐 ---- */
  A('marmalade', { zh: '巧婆婆橙子果酱', short: '橙子果酱', en: 'Bonne Maman Orange Marmalade',
    body: [[0, 2.85, , 1], [.35, 3.05], [4.6, 3.32, , 1], [5.5, 3.5, , 0, .5], [7.2, 3.52, , 0], [7.35, 3.6, , , .1], [7.6, 3.6, , , .1], [7.75, 3.45, , , .1], [8.6, 3.35]], sec: { t: 'poly', k: 8, r: .5 }, glass: '#f6f8f2', wall: .34, foot: .45, fill: 7.9, liquid: '#e2851a', look: 'cloudy',
    labels: [{ art: 'marmalade-peel', y0: .55, y1: 7.5, w: 'wrap', off: .01, mat: 'print', back: null }, { art: 'marmalade-main', y0: .85, y1: 4.85, w: 7.8, off: .045, mat: 'paper', back: null }, { art: 'marmalade-glass', y0: 5.35, y1: 7.05, w: 6.6, off: .05, mat: 'emboss', back: null }],
    cap: [{ body: [[7.75, 3.72], [7.95, 3.86, , , .1], [9.0, 3.84], [9.2, 3.7, , , .2]], mat: 'coated', art: 'marmalade-side' }, disc(3.66, 9.215, 'marmalade-top')],
  });

  /* ---- Rose's：瓶身上半截缠着凸起的青柠藤 ---- */
  A('cordial', { zh: "Rose's 甜青柠汁", short: "Rose's 青柠", en: "Rose's Lime Juice Cordial",
    body: [[0, 3.9], [.5, 4.1], [2.3, 4.1, , , .3], [2.6, 4.0, , , .2], [14, 4.0], [16.5, 4.02], [20, 3.5, , , 3], [23.5, 2.72, , , 3], [27, 1.85, , , 2], [28.9, 1.34, , , 1], [31.6, 1.28]], glass: '#eff5ea', wall: .34, foot: .9, fill: 27.6, liquid: '#d9e184', look: 'tinted',
    labels: [{ art: 'cordial-main', y0: 2.9, y1: 13.6, w: 11.2, mat: 'coated', back: '#2c5a3c' }, { art: 'cordial-vine', y0: 14.3, y1: 26, w: 9.5, mat: 'emboss', back: null }, { art: 'cordial-vine', y0: 14.3, y1: 26, w: 9.5, th: 180, mat: 'emboss', back: null }, { art: 'cordial-back', y0: 4, y1: 12.6, w: 6.5, th: 180, back: '#2c5a3c' }],
    cap: [{ body: [[29.6, 1.56], [31.9, 1.56]], mat: 'satin', col: '#d2ae58', ribs: [52, .2, 29.9, 31.7] }],
  });

  /* ---- Filippo Berio ---- */
  A('oliveoil', { zh: '翡丽百瑞特级初榨橄榄油', short: '橄榄油', en: 'Filippo Berio Extra Virgin Olive Oil',
    body: [[0, 3.75], [.5, 3.98], [1.1, 3.96, , , .8], [2.4, 3.64, , , 1.4], [3.4, 3.56], [8.4, 3.72], [13, 3.83], [15.6, 3.82, , , 1.5], [17.5, 3.1, , , 1.6], [19.0, 1.98, , .3, 1.4], [20.6, 1.66, , 0], [23.6, 1.6]], sec: { t: 'rect', r: 1.9 }, glass: '#6b7230', wall: .34, foot: 1.0, fill: 20.6, liquid: '#c3b23a', look: 'tinted',
    labels: [{ art: 'oliveoil-main', y0: 3.5, y1: 16.0, w: 7.6, mat: 'coated', foil: '#c9a552', back: '#8f8a52' }, { art: 'oliveoil-sprig', y0: 16.8, y1: 18.8, w: 3.6, mat: 'emboss', back: null }, { art: 'oliveoil-back', y0: 4.4, y1: 13, w: 5.4, th: 180, back: '#6d7440' }],
    cap: [{ body: [[22.2, 1.88], [23.5, 1.88]], base: false, mat: 'satin', art: 'oliveoil-cap', foil: '#d2b064' }, { body: [[23.45, 1.9], [24.5, 1.88]], mat: 'satin', col: '#d2b064', ribs: [48, .22, 23.6, 24.4] }],
  });

  /* ---- 冷泡蝶豆花茶：木塞玻璃瓶，里面沉着、浮着几朵蝶豆花 ---- */
  A('peatea', { zh: '冷泡蝶豆花茶', short: '蝶豆花茶', en: 'Butterfly Pea Flower Tea',
    body: [[0, 3.7], [.6, 4.0], [12.6, 4.0], [15.2, 3.3, , , 1.6], [16.8, 2.05, , , 1.1], [18.4, 1.9], [19.6, 1.95], [19.7, 2.15, , , .1], [20.2, 2.15]], glass: '#f2f7f8', wall: .24, foot: .5, fill: 13.8, liquid: '#3a6cea', look: 'tinted',
    labels: [{ art: 'peatea-flower', y0: .7, y1: 14.0, w: 'wrap', off: .01, mat: 'print', back: null }, { art: 'peatea-tag', y0: 4.6, y1: 8.2, w: 5.0, off: .045, mat: 'paper', back: '#8f97d8' }],
    cap: [{ body: [[19.0, 1.6], [20.15, 1.8], [21.7, 2.0]], mat: 'cork', col: '#cda872' }],
  });

  /* ---- Lea & Perrins ---- */
  A('bloodymix', { zh: '李派林伍斯特酱', short: '伍斯特酱', en: 'Lea & Perrins Worcestershire Sauce',
    body: [[0, 2.75], [.4, 2.93], [1.2, 2.93, , , .2], [1.35, 2.88, , , .1], [11.4, 2.9], [12.8, 2.75, , , 1.1], [13.9, 2.0, , , 1.1], [15.2, 1.42, , , 1.2], [17.4, 1.2], [19.2, 1.17], [19.3, 1.34, , , .1], [19.8, 1.34, , , .1], [20.2, 1.2]], glass: '#f3f5f0', wall: .34, foot: .8, fill: 16.4, liquid: '#150803', look: 'tinted',
    labels: [{ art: 'bloodymix-main', y0: 1.55, y1: 10.3, w: 9.0, mat: 'coated', back: '#c9772f' }, { art: 'bloodymix-emboss', y0: 10.65, y1: 11.95, w: 5.2, mat: 'emboss', back: null }, { art: 'bloodymix-back', y0: 1.55, y1: 10.3, w: 7.6, th: 180, mat: 'coated', back: '#c9772f' }],
    cap: [{ body: [[19.75, 1.38], [20.9, 1.38], [21.0, 1.44, , , .05], [21.55, 1.44], [21.65, 1.32]], mat: 'plastic', col: '#141416' }, { box: [.95, .2, .3], at: [0, 21.12, 1.44], mat: 'plastic', col: '#141416' }],
  });

  /* ---- 盐水滴管瓶 ---- */
  A('saline', { zh: '自制 20% 盐水', short: '盐水', en: 'Saline Solution 20%',
    body: [[0, 2.2], [.35, 2.35], [6.4, 2.35], [7.6, 1.75, , , .9], [8.1, 1.12, , , .35], [9.4, 1.05]], glass: '#9a5216', wall: .3, foot: .5, fill: 6.8, liquid: '#fdfdfb', look: 'clear',
    labels: [{ art: 'saline-main', y0: 1.4, y1: 5.8, w: 6.2, mat: 'paper', back: '#d8cdb4' }],
    cap: [{ body: [[8.45, 1.32], [10.1, 1.28]], mat: 'plastic', col: '#17171a', ribs: [40, .22, 8.6, 9.9] }, { body: [[10.05, .74], [10.5, .74], [10.6, .62, , , .08], [11.2, .62], [11.5, .86, , , .3], [13.5, .8, , , .8], [14.5, .3]], mat: 'matte', col: '#1c1c1f' }],
  });
})();

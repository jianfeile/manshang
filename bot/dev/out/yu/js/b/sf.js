/* 气泡水与果汁：怡泉苏打、芬味树汤力/树莓大黄、宾得宝姜啤/沙士、加拿大干、可口可乐、雪碧、西柚汽水、优鲜沛、番茄汁、马添利、都乐、酸葡萄汁 */
(() => {
  const A = BOT.add;
  /* 皇冠盖：y=盖底高度，r=裙边半径。21 个齿 */
  const crown = (y, r, col, mat = 'gloss') => ({ body: [[y, r * .97, , , .03, .035], [y + .1, r * 1.0, , , .05, .035], [y + .36, r * .95, , , .1, .02], [y + .56, r * .88, , , .16, .004], [y + .64, r * .7, , , .3, 0]], sec: { fk: 21 }, mat, col });
  A('soda', { zh: '怡泉苏打水', short: '怡泉苏打', en: 'Schweppes Soda Water',
    body: [[0, 2.3], [.7, 2.46, , , .6], [3, 2.68], [5.6, 2.85], [8.2, 2.93, , , 3], [10.1, 2.56, , , 3], [11.5, 2.12], [13.2, 1.62, , , 2.5], [14.6, 1.4], [17.1, 1.27], [17.2, 1.35, , , .06], [17.55, 1.35, , , .06], [17.65, 1.24, , , .05], [18.2, 1.22]],
    glass: '#f0f5f4', wall: .32, foot: .7, fill: 14.4, liquid: '#fdfefe',
    labels: [{ art: 'soda-band', y0: 7.4, y1: 17.0, w: 'wrap', mat: 'print', back: null }, { art: 'soda-emb', y0: .8, y1: 6.6, w: 5.0, mat: 'emboss', back: null }],
    cap: [crown(17.75, 1.42, '#c3c6c8', 'satin')],
  });
  const FT = [[0, 2.36], [.5, 2.55, , , .5], [1.6, 2.58, , , .4], [2.35, 2.43, , , .5], [6.2, 2.5], [9.0, 2.57, , , 2.5], [11, 2.2, , , 2], [13.2, 1.5, , , 2.5], [16.4, 1.31], [17.3, 1.27], [17.4, 1.36, , , .06], [17.85, 1.36, , , .06], [17.95, 1.24, , , .05], [18.4, 1.22]];
  A('tonic', { zh: '芬味树印度汤力水', short: '芬味树汤力', en: 'Fever-Tree Premium Indian Tonic Water',
    body: FT, glass: '#eef3f4', wall: .32, foot: .7, fill: 14.6, liquid: '#fdfefe',
    labels: [{ art: 'tonic-main', y0: 2.72, y1: 8.22, w: 6.0, mat: 'coated', back: '#d9c79c' }, { art: 'tonic-back', y0: 2.9, y1: 8.05, w: 4.9, th: 180, mat: 'coated', back: null }, { art: 'tonic-neck', y0: 13.3, y1: 16.2, w: 'wrap', mat: 'coated', back: null }, { art: 'ft-tree', y0: 9.7, y1: 12.5, w: 3.1, mat: 'emboss', back: null }],
    cap: [crown(17.95, 1.44, '#d8b25a', 'satin')],
  });
  const BB = [[0, 2.3], [1.0, 3.3, , , 1.1], [2.2, 3.58, , , 1.4], [12.2, 3.58, , , 1.6], [13.5, 3.44, , , 1.2], [14.3, 3.0, , , 1], [14.9, 2.36, , , .8], [15.45, 1.7, , , .5], [15.8, 1.4, , , .25], [16.5, 1.34]];
  const bung = (id, zh, short, en, col, tab, d) => A(id, { zh, short, en, body: BB, wall: .34, foot: .8, fill: 14.0, ...d,
    labels: [{ art: id + '-main', y0: 2.7, y1: 10.8, w: 9.4, mat: 'coated', back: '#5c3a12' }, { art: id + '-back', y0: 3.0, y1: 10.0, w: 5.6, th: 180, mat: 'coated', back: null }, { art: 'bb-emb', y0: 12.95, y1: 13.95, w: 7.2, mat: 'emboss', back: null }],
    cap: [{ body: [[15.98, 1.4, , , .05], [16.12, 1.45, , , .08], [16.5, 1.44, , , .12], [16.9, 1.28, , , .25], [16.96, 1.0, , , .1]], mat: 'gloss', col }, { tube: [[1.25, 16.3, .55], [1.55, 16.15, .62], [1.95, 15.7, .74], [2.4, 15.15, .86], [2.85, 14.6, .96], [3.02, 14.38, .99], [2.93, 14.3, 1.1], [2.52, 14.75, 1.1], [2.08, 15.3, 1.02], [1.68, 15.85, .9], [1.38, 16.2, .8]], r: .085, mat: 'gloss', col: tab }],
  });
  bung('gingerbeer', '宾得宝姜汁啤酒', '宾得宝姜啤', 'Bundaberg Ginger Beer', '#e9a82c', '#b5342a', { glass: '#96531a', liquid: '#e6b95c', look: 'cloudy' });
  bung('sarsa', '宾得宝沙士汽水', '宾得宝沙士', 'Bundaberg Sarsaparilla', '#17130f', '#1c1814', { glass: '#a8601c', liquid: '#3a0f0c', look: 'tinted' });
  A('gingerale', { zh: '加拿大干姜水', short: '加拿大干', en: 'Canada Dry Ginger Ale',
    body: [[0, 2.6], [.5, 2.86, , , .5], [11.4, 2.92, , , 2], [13.2, 2.78, , , 1.6], [14.4, 2.32, , , 1.8], [15.6, 1.96, , , 2], [17.2, 1.66], [20.4, 1.36], [21.3, 1.31], [21.4, 1.41, , , .06], [22.0, 1.41, , , .06], [22.1, 1.26, , , .05], [22.6, 1.24]],
    glass: '#3a9a2a', wall: .32, foot: .9, fill: 18.1, liquid: '#f6e2a0',
    labels: [{ art: 'gingerale-main', y0: 1.3, y1: 11.1, w: 8.34, mat: 'coated', back: null }, { art: 'gingerale-back', y0: 3.0, y1: 10.0, w: 4.8, th: 180, mat: 'print', back: null }, { art: 'gingerale-neck', y0: 17.7, y1: 18.7, w: 3.2, mat: 'print', back: null }],
    cap: [crown(22.12, 1.47, '#1d4a2c')],
  });
  A('cola', { zh: '可口可乐经典玻璃瓶', short: '可口可乐', en: 'Coca-Cola Original Taste',
    body: [[0, 2.5], [.5, 2.94, , , .4], [1.3, 3.02, , , 1, 0], [2.0, 2.98, , , 1, .006], [2.9, 2.9, , , 1.2, .03], [4.2, 2.68, , , 2, .034], [5.6, 2.55, , , 2, .034], [7.0, 2.7, , , 2, .034], [8.1, 2.9, , , .8, .026], [8.6, 2.99, , , .3, 0], [9.9, 3.03, , , 2], [11.3, 2.97, , , 2], [12.55, 2.79, , , .3, 0], [12.9, 2.66, , , .4, .02], [14.1, 2.28, , , 2, .024], [15.5, 1.81, , , 2, .018], [16.8, 1.52, , , , 0], [18.35, 1.38], [18.5, 1.47, , , .06], [19.2, 1.47, , , .06], [19.3, 1.3, , , .05], [19.9, 1.28]], sec: { fk: 12 },
    glass: '#dcefe4', wall: .36, foot: .9, fill: 16.9, liquid: '#3f1108',
    labels: [{ art: 'cola-script', y0: 9.35, y1: 12.2, w: 8.05, mat: 'print', back: null }, { art: 'cola-script', y0: 9.35, y1: 12.2, w: 8.05, th: 180, mat: 'print', back: null }],
    cap: [crown(19.3, 1.5, '#c8161d')],
  });
  A('sprite', { zh: '雪碧玻璃瓶', short: '雪碧', en: 'Sprite',
    body: [[0, 2.6], [.7, 3.0, , , .5], [1.7, 3.11, , , 1.2], [2.8, 3.06, , , 1.2], [4.9, 2.8, , , 2], [6.6, 2.84, , , 2], [8.8, 2.97], [11.1, 3.1, , , 1.6], [12.4, 2.92, , , 1.6], [13.8, 2.43, , , 1.6], [14.7, 2.1], [16.9, 1.62, , , 2], [18.7, 1.45], [18.85, 1.54, , , .06], [19.5, 1.54, , , .06], [19.6, 1.34, , , .05], [20.1, 1.32]],
    glass: '#36ab3a', wall: .34, foot: .9, fill: 16.2, liquid: '#fbfdf6',
    labels: [{ art: 'sprite-main', y0: 13.6, y1: 17.0, w: 'wrap', mat: 'coated', back: null }, { art: 'sprite-back', y0: 13.95, y1: 16.45, w: 3.2, th: 180, off: .05, mat: 'print', back: null }, { art: 'sprite-dots', y0: 4.0, y1: 11.4, w: 'wrap', mat: 'emboss', back: null }],
    cap: [crown(19.55, 1.55, '#2a63b4')],
  });
  A('gfsoda', { zh: '三分钱粉红西柚汽水', short: '三分钱西柚', en: 'Three Cents Pink Grapefruit Soda',
    body: [[0, 2.42], [.5, 2.6, , , .4], [8.6, 2.64], [10.0, 2.6, , , 1.6], [11.3, 2.3, , , 1.8], [12.6, 1.8, , , 2], [14.0, 1.53, , , 2], [17.3, 1.31], [17.4, 1.42, , , .06], [18.0, 1.42, , , .06], [18.1, 1.26, , , .05], [18.6, 1.24]],
    glass: '#eef3f3', wall: .32, foot: .8, fill: 15.3, liquid: '#f0a9ad', look: 'tinted',
    labels: [{ art: 'gfsoda-main', y0: 2.5, y1: 8.9, w: 'wrap', mat: 'paper', back: null }],
    cap: [crown(18.1, 1.48, '#c9a552', 'satin')],
  });
  A('rhubsoda', { zh: '芬味树树莓大黄汤力', short: '芬味树大黄', en: 'Fever-Tree Raspberry & Rhubarb Tonic Water',
    body: FT, glass: '#eef3f4', wall: .32, foot: .7, fill: 14.6, liquid: '#ee8fa4', look: 'tinted',
    labels: [{ art: 'rhubsoda-main', y0: 2.72, y1: 8.22, w: 6.0, mat: 'coated', back: '#c98a90' }, { art: 'rhubsoda-back', y0: 2.9, y1: 8.05, w: 4.9, th: 180, mat: 'coated', back: null }, { art: 'rhubsoda-neck', y0: 13.3, y1: 16.2, w: 'wrap', mat: 'coated', back: null }, { art: 'ft-tree', y0: 9.7, y1: 12.5, w: 3.1, mat: 'emboss', back: null }],
    cap: [crown(17.95, 1.44, '#cfcdc2', 'satin')],
  });
  A('cranberry', { zh: '优鲜沛蔓越莓汁', short: '优鲜沛', en: 'Ocean Spray Cranberry Juice Cocktail',
    body: [[0, 4.6, 4.2], [.6, 5.3, 4.8, , .6], [1.8, 5.5, 5.0], [2.4, 5.35, 4.9, , .3], [2.9, 5.72, 5.2, , .3], [12.6, 5.72, 5.2, , .3], [13.1, 5.88, 5.35, , .3], [13.8, 5.8, 5.3, , .8], [16.4, 5.3, 4.95, , 2], [18.6, 5.65, 5.1, , 2], [20.2, 5.2, 4.7, , 2], [22.2, 3.9, 3.7, .6, 1.8], [23.6, 2.5, 2.5, 0, 1.0], [24.2, 1.95, , , .3], [25.4, 1.85]], sec: { t: 'rect', r: 3.4 },
    glass: '#f4f5f4', wall: .1, foot: .15, fill: 23.4, liquid: '#bd2f38', look: 'tinted',
    labels: [{ art: 'cranberry-main', y0: 3.2, y1: 12.4, w: 19.0, mat: 'coated', back: '#8a2430' }, { art: 'cranberry-back', y0: 3.2, y1: 12.4, w: 19.1, th: 180, mat: 'coated', back: '#8a2430', off: .02 }, { art: 'cranberry-logo', y0: 14.2, y1: 18.2, w: 6.6, mat: 'coated', back: null }],
    cap: [{ body: [[24.25, 2.12, , , .06], [24.7, 2.12, , , .06], [24.75, 2.05, , , .03], [26.4, 2.02, , , .2]], mat: 'plastic', col: '#f2f3f3', ribs: [60, .25, 24.8, 26.2] }],
  });
  A('tomato', { zh: 'Big Tom 香辣番茄汁', short: 'Big Tom', en: 'Big Tom Spiced Tomato Mix',
    body: [[0, 2.5], [.4, 2.74, , , .4], [8.6, 2.8, , , 2], [10.4, 2.57, , , 2], [11.8, 2.28], [13.2, 1.96], [14.6, 1.66, , , 2], [16.2, 1.42], [18.0, 1.34], [18.2, 1.43, , , .1], [18.55, 1.43, , , .1], [18.75, 1.24, , , .1], [20.0, 1.2]],
    glass: '#f0f4f2', wall: .3, foot: .6, fill: 16.3, liquid: '#a9361f', look: 'opaque',
    labels: [{ art: 'tomato-main', y0: 2.4, y1: 8.9, w: 6.8, mat: 'print', back: null }, { art: 'tomato-back', y0: 2.6, y1: 8.2, w: 4.4, th: 180, mat: 'print', back: null }],
    cap: [{ body: [[18.98, 1.41, , , .04], [19.22, 1.41, , , .04], [19.3, 1.34, , , .03], [19.38, 1.39, , , .04], [20.5, 1.38, , , .16]], mat: 'gloss', col: '#7c1c2c', ribs: [40, .3, 19.6, 20.3] }],
  });
  A('apple', { zh: '马添利苹果汁', short: '马添利', en: "Martinelli's Gold Medal Apple Juice",
    body: [[0, 2.95], [.25, 3.12, , , .3], [2.35, 4.26, , , .8], [6.55, 4.26, , , 1.4], [8.6, 2.12, , , .4], [8.95, 1.95, , , .3], [9.25, 2.02, , , .1], [9.4, 1.95, , , .1], [9.6, 2.06, , , .1], [9.75, 1.95, , , .1], [10.5, 1.92]],
    glass: '#f2f5f1', wall: .36, foot: .55, fill: 8.6, liquid: '#eeb048', look: 'tinted',
    labels: [{ art: 'apple-main', y0: 2.5, y1: 5.4, w: 9.8, mat: 'coated', foil: '#a8904a', back: '#d8b06a' }, { art: 'apple-back', y0: 2.5, y1: 5.4, w: 7.2, th: 180, mat: 'coated', back: null }, { art: 'apple-leaf', y0: 6.3, y1: 8.55, w: 6.6, mat: 'emboss', back: null }],
    cap: [{ body: [[9.85, 2.12, , , .08], [10.0, 2.2, , , .08], [10.55, 2.2, , , .15], [10.85, 2.02, , , .2], [10.88, 1.6, , , .1]], mat: 'gloss', col: '#f1f0ec' }],
  });
  A('pineapple', { zh: '都乐菠萝汁铁罐', short: '都乐菠萝汁', en: 'Dole 100% Pineapple Juice',
    body: [[0, 5.3], [.02, 5.5, , , .05], [.3, 5.5, , , .06], [.42, 5.34, , , .06], [17.38, 5.34, , , .06], [17.5, 5.5, , , .06], [17.8, 5.5, , , .05], [17.8, 5.3, , , .03], [17.45, 5.24, , , .05], [16.7, 5.24], [16.69, .05]], solid: 'metal', col: '#c9ced2', heel: .05, top: 'none',
    parts: [{ body: [[16.6, 5.2], [16.75, 5.2, , , .02]], mat: 'gloss', col: '#f2c53d' }],
    cap: [{ body: [[17.32, 5.2], [17.45, 5.24, , , .05], [17.4, 4.6, , , .08], [17.5, 4.4, , , .08]], mat: 'metal', col: '#c9ced2' }],
    labels: [{ art: 'pineapple-main', y0: .46, y1: 17.34, w: 'wrap', mat: 'coated', off: .03 }],
  });
  A('verjus', { zh: '玛吉比尔酸葡萄汁', short: '酸葡萄汁', en: 'Maggie Beer Verjuice',
    body: [[0, 3.4], [.6, 3.72, , , .6], [17.2, 3.8, , , 2], [19.4, 3.5, , , 2], [21.4, 2.5, , , 2], [22.8, 1.82, , , 2], [24.6, 1.48], [29.9, 1.42]],
    glass: '#f3f7ee', wall: .34, foot: 1.2, fill: 23.0, liquid: '#f4f1c6', look: 'tinted',
    labels: [{ art: 'verjus-main', y0: 4.2, y1: 17.7, w: 7.9, mat: 'paper', back: '#e6e2c8' }, { art: 'verjus-back', y0: 5.4, y1: 15.4, w: 6.0, th: 180, mat: 'paper', back: null }],
    parts: [{ body: [[24.9, 1.55], [28.05, 1.52]], base: false, mat: 'gloss', col: '#14130f' }],
    cap: [{ body: [[28.08, 1.52, , , .04], [31.0, 1.5, , , .16]], mat: 'gloss', col: '#14130f', ribs: [44, .22, 29.6, 30.8] }],
  });
})();

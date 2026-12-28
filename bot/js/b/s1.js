/* 样品：添加利、绝对伏特加、黑牌、金巴利、君度 */
(() => {
  const A = BOT.add;
  A('gin', { zh: '添加利伦敦干金', short: '添加利', en: 'Tanqueray London Dry Gin', abv: 43.1,
    body: [[0, 3.95], [1.2, 4.05], [13.6, 4.2, , , .3], [14.2, 4.62, , , .3], [15.3, 4.66, , , .3], [15.9, 4.2, , , .4], [18.0, 4.0], [20.2, 3.5, , , 1.6], [21.0, 1.62, , , .7], [22.6, 1.45], [24.9, 1.45]],
    glass: '#5fae4c', wall: .42, foot: 1.0, fill: 20.4, liquid: '#fdfefd',
    labels: [{ art: 'gin-main', y0: 4.35, y1: 13.25, w: 8.2, mat: 'coated' }, { art: 'gin-base', y0: 1.8, y1: 4.3, w: 8.2, mat: 'coated', foil: '#b9bcbb' }, { art: 'gin-back', y0: 2.6, y1: 11.6, w: 6.4, th: 180, back: '#dfe3dc' }],
    parts: [{ body: [[0, .2], [.12, 1.18], [.34, 1.22], [.5, .9]], at: [0, 18.0, 3.95], rot: [84, 0, 0], mat: 'wax', col: '#a4161a', art: null }, { body: [[22.4, 1.52], [23.0, 1.56]], base: false, mat: 'satin', col: '#c4c7c8' }],
    cap: [{ body: [[23.0, 1.62], [25.5, 1.62]], mat: 'metal', col: '#c9ccce', ribs: [44, .28, 23.9, 25.4] }],
  });
  A('vodka', { zh: '绝对伏特加原味', short: '绝对伏特加', en: 'Absolut Vodka', abv: 40,
    body: [[0, 4.1], [.5, 4.35], [15.8, 4.38], [18.2, 3.9, , , 2.4], [18.9, 1.9, , , .8], [19.5, 1.62, , , .5], [21.5, 1.58], [21.6, 1.78, , , .1], [22.0, 1.78, , , .1], [22.1, 1.5, , , .1], [23.4, 1.5]],
    glass: '#eaf4f3', wall: .5, foot: 1.3, fill: 19.6, liquid: '#fdfefe',
    labels: [{ art: 'vodka-print', y0: 1.5, y1: 14.9, w: 8.4, mat: 'print', back: null }, { art: 'vodka-seal', y0: 15.0, y1: 17.0, w: 2.2, mat: 'emboss', back: null }],
    cap: [{ body: [[21.9, 1.86], [24.2, 1.86]], mat: 'satin', col: '#9ea1a3' }],
  });
  A('scotch', { zh: '尊尼获加黑牌', short: '黑牌', en: 'Johnnie Walker Black Label', abv: 40,
    body: [[0, 3.35], [.7, 3.5], [18.6, 3.5], [21.4, 2.9, , , 2.2], [23.6, 1.6, , .1, 1.6], [25.0, 1.42, , 0], [28.4, 1.40]], sec: { t: 'rect', r: 1.05 },
    glass: '#eef4ec', wall: .36, foot: 1.5, fill: 23.4, liquid: '#e08a26',
    labels: [{ art: 'scotch-main', y0: 12.3, y1: 17.6, w: 13.2, skew: .32, mat: 'coated', foil: '#c8a24a', back: '#15130f' }, { art: 'scotch-man', y0: 7.3, y1: 11.5, w: 2.73, mat: 'print', foil: '#c8a24a', back: null }, { art: 'scotch-12', y0: 5.0, y1: 6.7, w: 4.3, mat: 'coated', foil: '#c8a24a', back: null }, { art: 'scotch-crest', y0: 18.75, y1: 20.05, w: 1.47, mat: 'print', foil: '#c8a24a', back: null }],
    parts: [{ body: [[25.3, 1.5], [26.6, 1.52]], base: false, mat: 'gloss', col: '#15130f' }],
    cap: [{ body: [[26.4, 1.56], [28.8, 1.56]], mat: 'gloss', col: '#17140f', ribs: [40, .16, 27.4, 28.6] }, { body: [[26.35, 1.585], [26.55, 1.585]], mat: 'metal', col: '#c8a24a' }],
  });
  A('campari', { zh: '金巴利', short: '金巴利', en: 'Campari', abv: 25,
    body: [[0, 3.5], [.6, 3.68], [3.6, 3.68, , , .4], [3.9, 3.58, , , .4], [17.6, 3.58], [20.2, 3.3, , , 2], [22.6, 1.62, , , 1.6], [24.3, 1.42], [29.6, 1.36]],
    glass: '#f3f6f3', wall: .34, foot: 1.0, fill: 23.2, liquid: '#cf1518',
    labels: [{ art: 'campari-main', y0: 7.7, y1: 16.3, w: 10, mat: 'coated', foil: '#c5a04c' }, { art: 'campari-emb', y0: 4.4, y1: 5.5, w: 5.5, mat: 'emboss' }],
    parts: [{ body: [[24.2, 1.5], [27.4, 1.5]], base: false, mat: 'satin', col: '#c9ac6a', art: null }],
    cap: [{ body: [[27.4, 1.54], [30.1, 1.54]], mat: 'metal', col: '#cdb06c', ribs: [46, .2, 28.3, 29.9] }],
  });
  A('triple', { zh: '君度橙酒', short: '君度', en: 'Cointreau', abv: 40,
    body: [[0, 4.3], [.8, 4.7], [13.8, 4.72], [16.9, 4.0, , , 2.6], [18.1, 1.95, , .1, 1.0], [18.8, 1.5, , 0], [19.64, 1.49, , , .05], [19.74, 1.6, , , .07], [19.96, 1.6, , , .09], [20.1, 1.33, , , .1], [20.33, 1.33, , , .1], [20.5, 1.434, , , .1], [20.67, 1.33, , , .1], [20.73, 1.33, , , .1], [20.9, 1.434, , , .1], [21.07, 1.33, , , .1], [21.13, 1.33, , , .1], [21.3, 1.434, , , .1], [21.47, 1.33, , , .1], [21.68, 1.33, , , .06], [21.8, 1.4, , , .07], [22.1, 1.4]], sec: { t: 'rect', r: 1.35 },
    glass: '#b4621c', wall: .42, foot: 1.1, fill: 17.3, liquid: '#fdfdfb',
    labels: [{ art: 'triple-main', y0: 1.3, y1: 13.3, w: 8.4, mat: 'coated', foil: '#c98f3a', back: null }, { art: 'triple-back', y0: 2.6, y1: 9.2, w: 4.4, th: 180, back: '#c9b28e' }, { art: 'triple-ribbon', y0: 12.9, y1: 18.6, w: 1.5, mat: 'coated', off: .05, back: null }, { art: 'triple-seal', y0: 15.0, y1: 16.6, w: 2.1, off: .1, mat: 'coated', foil: '#c98f3a', back: null }],
    parts: [{ body: [[18.5, 1.62], [19.6, 1.62]], base: false, mat: 'coated', art: 'triple-neck' }],
    cap: [{ body: [[19.6, 1.72], [23.2, 1.72]], mat: 'satin', col: '#c4722c' }],
  });
})();

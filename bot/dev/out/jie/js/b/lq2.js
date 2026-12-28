/* lq2：草药酒、苦酒、可可、库拉索、法勒南、酱油、橙花水、无酒精烈酒。尺寸都是照正面产品照量的 */
(() => {
  const A = BOT.add;
  A('galliano', { zh: '加利安奴原味', short: '加利安奴', en: "Galliano L'Autentico", abv: 42.3,
    body: [[0, 3.86, , 1, .3], [.35, 4.02, , , .25], [7.0, 3.56, , 1, .3], [8.2, 3.44, , .1, .4], [23.2, 2.6, , .1], [24.2, 2.54, , 1, .3], [32.4, 1.86, , 1, .3], [34.2, 1.6, , 0, 1], [38.4, 1.46], [42.3, 1.42]], sec: { t: 'poly', k: 12, r: .12, flat: 1 },
    glass: '#f3f6ee', wall: .34, foot: .9, fill: 34.8, liquid: '#f3bf14',
    labels: [{ art: 'galliano-main', y0: 9.0, y1: 23.0, w: 8.2, mat: 'paper', foil: '#b8954a', back: '#e6cf6a' }, { art: 'lq2-back', y0: 11, y1: 20.5, w: 5.2, th: 180, back: '#e6cf6a' }],
    parts: [{ body: [[38.2, 1.58], [41.0, 1.56]], base: false, mat: 'satin', art: 'galliano-neck', foil: '#b8954a' }],
    cap: [{ body: [[41.0, 1.58], [41.25, 1.62, , , .06], [41.5, 1.56, , , .06], [43.0, 1.54]], mat: 'satin', col: '#d3d4d2', ribs: [40, .1, 41.9, 42.9] }],
  });
  A('cacao', { zh: 'Tempus Fugit 可可利口酒', short: '可可利口酒', en: 'Tempus Fugit Crème de Cacao à la Vanille', abv: 24,
    body: [[0, 3.95, , , .6], [.8, 4.56, , , .8], [11.2, 4.58, , , 1.4], [12.7, 4.35, , , 1.2], [13.55, 3.1, , , .9], [13.85, 1.74, , , .3], [14.15, 1.74, , , .1], [14.35, 1.58, , , .15], [17.1, 2.12, , , 1.8], [19.7, 1.42, , , 1.4], [23.1, 1.38]],
    glass: '#eef2ee', wall: .36, foot: .6, fill: 17.2, liquid: '#6e2400',
    labels: [{ art: 'cacao-main', y0: 1.3, y1: 10.4, w: 12.6, mat: 'coated', back: '#8a6a3a' }, { art: 'cacao-back', y0: 1.9, y1: 9.9, w: 7, th: 180, back: '#7a5a34' }, { art: 'cacao-emb', y0: 11.0, y1: 12.5, w: 11, mat: 'emboss', back: null }],
    parts: [{ body: [[19.6, 1.52], [21.5, 1.5]], base: false, mat: 'coated', art: 'cacao-neck' }],
    cap: [{ body: [[21.5, 1.54], [21.7, 1.58, , , .05], [21.95, 1.5, , , .05], [22.2, 1.56, , , .05], [22.45, 1.5, , , .05], [22.7, 1.55, , , .05], [23.9, 1.53]], mat: 'gloss', col: '#c3252a', ribs: [44, .14, 22.9, 23.8] }],
  });
  A('becher', { zh: '贝赫洛夫卡', short: '贝赫洛夫卡', en: 'Becherovka Original', abv: 38,
    body: [[0, 4.35, 2.75, , .3], [.4, 4.5, 2.9, , .4], [18.6, 4.54, 2.95], [20.2, 4.2, 2.75, , 1.1], [20.85, 3.0, 2.3, .6, .8], [21.2, 1.95, 1.9, .1, .4], [21.6, 1.9, 1.9, 0, .2], [22.3, 1.5, 1.5, 0, .4], [26.6, 1.42, 1.42]], sec: { t: 'rect', r: 1.35 },
    glass: '#4a9c30', wall: .4, foot: 1.1, fill: 21.4, liquid: '#efe07a',
    labels: [{ art: 'becher-main', y0: 3.8, y1: 16.4, w: 9.2, mat: 'coated', foil: '#c9a43c', back: null }, { art: 'becher-emb', y0: 17.3, y1: 20.1, w: 5.6, mat: 'emboss', back: null }, { art: 'becher-emb2', y0: .9, y1: 2.0, w: 6.2, mat: 'emboss', back: null }, { art: 'becher-side', y0: 7.2, y1: 12.8, w: 4, th: 84, mat: 'emboss', back: null }, { art: 'becher-side', y0: 7.2, y1: 12.8, w: 4, th: -84, mat: 'emboss', back: null }, { art: 'becher-back', y0: 5.0, y1: 15.2, w: 6.4, th: 180, mat: 'coated', back: null }],
    parts: [{ body: [[22.3, 1.6], [25.3, 1.55]], base: false, mat: 'coated', art: 'becher-neck' }],
    cap: [{ body: [[25.3, 1.58], [25.6, 1.64, , , .06], [25.9, 1.55, , , .06], [27.5, 1.53]], mat: 'gloss', col: '#1c2a6e', ribs: [44, .16, 26.2, 27.35] }],
  });
  A('nonino', { zh: '诺尼诺五味苦酒', short: '诺尼诺', en: 'Amaro Nonino Quintessentia', abv: 35,
    body: [[0, 4.1, , , .25], [.3, 4.36, , , .3], [14.6, 4.4], [15.8, 3.9, , , 1.4], [16.5, 2.0, , , .8], [16.95, 1.36, , , .4], [20.2, 1.28]],
    glass: '#f2f6f4', wall: .34, foot: 1.4, fill: 15.0, liquid: '#cc5a12',
    labels: [{ art: 'nonino-main', y0: 1.75, y1: 14.55, w: 9.1, mat: 'paper', foil: '#c79a3a', back: '#c98a4a' }, { art: 'nonino-cork', y0: 17.75, y1: 20.15, w: 'wrap', off: .02, mat: 'print', back: null, cap: 1 }],
    cap: [{ body: [[20.22, 1.4], [20.4, 1.68, , , .2], [20.95, 1.7, , , .3], [21.4, 1.35, , , .45]], mat: 'gloss', col: '#1b1d22' }],
  });
  A('montenegro', { zh: '蒙特内格罗苦酒', short: '蒙特内格罗', en: 'Amaro Montenegro', abv: 23,
    body: [[0, 3.05, , , .15], [.15, 3.2, , , .3], [3.2, 3.85, , , 1.2], [4.1, 4.5, , , .5], [4.6, 4.6, , , .4], [5.3, 4.58, , , .4], [6.3, 4.2, , , .4], [6.9, 4.08], [14.3, 3.62], [15.3, 3.44, , , .7], [16.1, 2.9, , , .5], [16.55, 1.95, , , .35], [17.1, 1.84, , , .3], [18.3, 1.86, , , .8], [20, 1.42, , , 1], [26.2, 1.34], [26.3, 1.34, , , .04], [26.38, 1.42, , , .04], [26.46, 1.34, , , .04], [26.6, 1.34, , , .04], [26.68, 1.42, , , .04], [26.76, 1.34, , , .04], [26.9, 1.34]],
    glass: '#80c08a', wall: .3, foot: .6, fill: 20.2, liquid: '#a23c00',
    labels: [{ art: 'montenegro-main', y0: 6.95, y1: 14.3, w: 10.9, mat: 'paper', foil: '#b8913e', back: '#a8703a' }, { art: 'montenegro-emb', y0: 14.75, y1: 15.7, w: 4, mat: 'emboss', back: null }, { art: 'montenegro-emb2', y0: 5.3, y1: 6.6, w: 8, mat: 'emboss', back: null }, { art: 'montenegro-green', y0: 20.22, y1: 23.6, w: 'wrap', off: .015, mat: 'gloss', back: null }, { art: 'montenegro-back', y0: 7.6, y1: 13.6, w: 8, th: 180, back: '#a8703a' }],
    parts: [{ body: [[21.1, 1.5], [22.7, 1.49]], base: false, mat: 'coated', art: 'montenegro-neck', foil: '#b8913e' }, { body: [[23.5, 1.5], [26.0, 1.48]], base: false, mat: 'coated', art: 'montenegro-top' }],
    cap: [{ body: [[26.0, 1.5], [27.0, 1.48]], mat: 'gloss', col: '#1c1713', ribs: [44, .16, 26.1, 26.9] }],
  });
  A('fernet', { zh: '菲奈特·布兰卡', short: '菲奈特', en: 'Fernet-Branca', abv: 39,
    body: [[0, 3.2, , , .4], [.5, 3.55, , , .5], [17.4, 3.58, , , 2.4], [20.2, 3.12], [21.9, 2.52], [23.5, 1.98], [25, 1.58, , , 1.2], [30, 1.42]],
    glass: '#2f7a34', wall: .34, foot: 1.0, fill: 24.3, liquid: '#2e1508',
    labels: [{ art: 'fernet-main', y0: 1.72, y1: 10.9, w: 10.1, mat: 'paper', back: '#8a7a54' }, { art: 'fernet-eagle', y0: 10.75, y1: 16.45, w: 4.75, off: .06, mat: 'coated', back: null }, { art: 'fernet-emb', y0: 17.7, y1: 19.7, w: 6, mat: 'emboss', back: null }, { art: 'fernet-back', y0: 2.6, y1: 10.4, w: 7.6, th: 180, back: '#8a7a54' }],
    parts: [{ body: [[25.4, 1.6], [26.9, 1.56]], base: false, mat: 'paper', art: 'fernet-neck' }],
    cap: [{ body: [[26.9, 1.58], [27.9, 1.57]], base: false, mat: 'satin', art: 'fernet-cap', foil: '#c9a24a' }, { body: [[27.9, 1.58], [28.1, 1.63, , , .05], [28.35, 1.56, , , .05], [28.6, 1.62, , , .05], [28.85, 1.56, , , .05], [30.5, 1.54]], mat: 'gloss', col: '#1a1813', ribs: [44, .16, 29.1, 30.4] }],
  });
  A('underberg', { zh: '恩德贝格小瓶装', short: '恩德贝格', en: 'Underberg', abv: 44,
    body: [[0, 1.2, , 0, .06], [.12, 1.25, , , .08], [4.0, 1.26, , 0, .4], [4.5, 1.2, , 1, .5], [6.5, .67, , 1, .5], [7.0, .61, , 0], [8.7, .56]], sec: { t: 'poly', k: 10, r: .06, flat: 1 },
    glass: '#8a4212', wall: .13, foot: .35, fill: 6.75, liquid: '#3a1200',
    labels: [{ art: 'underberg-paper', y0: .16, y1: 4.75, w: 'wrap', off: .035, mat: 'paper', back: '#6a4a24' }, { art: 'underberg-main', y0: .5, y1: 4.0, w: 3.6, off: .06, mat: 'paper', back: null }, { art: 'underberg-emb', y0: 4.7, y1: 6.7, w: 1.3, th: -18, mat: 'emboss', back: null }],
    cap: [{ body: [[7.66, .75], [7.95, .75, , , .04], [8.0, .71, , , .04], [9.3, .7]], mat: 'plastic', col: '#1c5a2e', ribs: [28, .2, 8.05, 9.15] }],
  });
  A('orangecur', { zh: '皮埃尔·费朗干库拉索', short: '费朗库拉索', en: 'Pierre Ferrand Dry Curaçao', abv: 40,
    body: [[0, 3.65, 2.95, , .3], [.6, 4.0, 3.28, , .6], [19.2, 4.03, 3.3], [20.4, 3.6, 3.0, .9, 1.1], [21.1, 2.7, 2.5, .4, .9], [21.9, 1.95, 1.95, 0, .7], [22.8, 1.5, 1.5, 0, .5], [26, 1.4, 1.4]], sec: { t: 'rect', r: 2.3 },
    glass: '#eef4ee', wall: .36, foot: 1.0, fill: 20.6, liquid: '#d07416',
    labels: [{ art: 'orangecur-main', y0: 1.8, y1: 17.5, w: 8.9, mat: 'paper', back: '#d8a860' }, { art: 'orangecur-top', y0: 18.7, y1: 21.0, w: 6.2, mat: 'coated', back: null }, { art: 'orangecur-back', y0: 3, y1: 15.5, w: 6.4, th: 180, back: '#d8a860' }],
    parts: [{ body: [[22.8, 1.56], [23.9, 1.55]], base: false, mat: 'gloss', col: '#1b1916' }, { body: [[23.9, 1.55], [25.2, 1.54]], base: false, mat: 'coated', art: 'orangecur-neck' }],
    cap: [{ body: [[25.2, 1.56], [25.45, 1.6, , , .05], [25.6, 1.54, , , .05], [26.5, 1.53]], mat: 'gloss', col: '#1b1916', ribs: [44, .16, 25.65, 26.4] }],
  });
  A('falernum', { zh: '约翰·泰勒天鹅绒法勒南', short: '法勒南', en: "John D. Taylor's Velvet Falernum", abv: 11,
    body: [[0, 3.55, , , .5], [.6, 3.8, , , .6], [17.6, 3.81], [19.0, 3.42, , , 1.6], [20.4, 2.5, , , 1.4], [21.6, 2.02], [22.55, 1.82, , , .1], [22.7, 1.94, , , .08], [22.85, 1.79, , , .1], [26.2, 1.32, , , 1], [29.5, 1.3]],
    glass: '#eaf3e8', wall: .36, foot: 1.0, fill: 20.3, liquid: '#eee9be',
    labels: [{ art: 'falernum-main', y0: 3.08, y1: 16.14, w: 10.6, mat: 'coated', foil: '#c3a45c', back: '#c9cbb0' }, { art: 'falernum-back', y0: 4, y1: 15, w: 7, th: 180, back: '#c9cbb0' }],
    cap: [{ body: [[26.4, 1.52], [29.9, 1.47]], mat: 'coated', art: 'falernum-neck' }],
  });
  const CORK = { art: 'lq2-stopper', y0: 27.0, y1: 28.88, w: 'wrap', off: .02, mat: 'print', back: null, cap: 1 };
  const HALF = { body: [[0, 2.65, , , .4], [.5, 2.84, , , .4], [14.4, 2.86], [15.8, 2.7, , , 1], [16.8, 2.1, , , .7], [17.3, 1.4, , , .35], [17.9, 1.1, , , .4], [27.6, 1.05], [27.8, 1.3, , , .1], [28.9, 1.3, , , .1]], glass: '#f4f8f5', wall: .28,
    cap: [{ body: [[28.95, 1.28], [29.35, 1.28]], mat: 'plastic', col: '#eadfbd' }, { body: [[29.36, 1.36], [31, 1.36]], mat: 'wood', col: '#dcbd94' }] };
  A('pimento', { ...HALF, zh: '圣伊丽莎白多香果酒', short: '多香果酒', en: 'St. Elizabeth Allspice Dram', abv: 22.5, foot: 1.3, fill: 21.9, liquid: '#962e00',
    labels: [{ art: 'pimento-main', y0: 4.6, y1: 10.1, w: 8.1, mat: 'paper', back: '#8a5a34' }, { art: 'pimento-back', y0: 5.2, y1: 9.6, w: 4.6, th: 180, back: '#8a5a34' }, CORK] });
  A('absinthe', { zh: '保乐苦艾酒', short: '保乐苦艾', en: 'Pernod Absinthe', abv: 68,
    body: [[0, 3.35, , , .3], [.4, 3.6, , , .4], [11.5, 3.82], [17.6, 3.86], [19.4, 3.46, , , 1.7], [20.5, 2.5, , , 1.1], [21.3, 1.82, , , .8], [22.4, 1.6], [29, 1.42]],
    glass: '#a6d8c2', wall: .36, foot: 1.0, fill: 21.2, liquid: '#c4b638',
    labels: [{ art: 'absinthe-main', y0: 4.05, y1: 11.6, w: 8.9, mat: 'coated', back: '#8fa070' }, { art: 'absinthe-back', y0: 4.6, y1: 10.9, w: 5.5, th: 180, back: '#5f7f2c' }, { art: 'absinthe-diamond', y0: 13.4, y1: 17.1, w: 3.4, mat: 'coated', foil: '#c9ccca', back: null }, { art: 'absinthe-emb', y0: 18.2, y1: 20.4, w: 3.8, mat: 'emboss', back: null }],
    parts: [{ body: [[23.3, 1.64], [27.6, 1.54]], base: false, mat: 'satin', art: 'absinthe-neck' }],
    cap: [{ body: [[27.6, 1.56], [27.75, 1.6, , , .05], [27.95, 1.54, , , .05], [29.5, 1.52]], mat: 'satin', col: '#b4b6b6', ribs: [44, .14, 28.4, 29.4] }],
  });
  A('pandanliq', { zh: 'KOTA 斑斓利口酒', short: 'KOTA 斑斓', en: 'Kota Pandan Liqueur', abv: 18,
    body: [[0, 3.15, 2.7, , .15], [.3, 3.28, 2.8, , .2], [19.4, 3.94, 3.3], [21.2, 3.5, 2.95, .9, 1.1], [22.0, 2.6, 2.3, .5, .7], [22.4, 1.86, 1.86, 0, .3], [22.8, 1.82, 1.82, 0, .15], [23.3, 1.5, 1.5, 0, .4], [26, 1.42, 1.42]], sec: { t: 'rect', r: 1.8 },
    glass: '#cfe9e5', wall: .36, foot: 1.7, fill: 21.9, liquid: '#f6faf4',
    labels: [{ art: 'pandanliq-leaf', y0: 5.8, y1: 20.0, w: 2, mat: 'print', off: .02, back: null }, { art: 'pandanliq-main', y0: 11.9, y1: 18.0, w: 5.4, mat: 'paper', foil: '#c08a4c', off: .06, back: null }, { art: 'pandanliq-low', y0: 8.95, y1: 10.85, w: 5.0, off: .06, mat: 'paper', back: null }, { art: 'pandanliq-cork', y0: 23.9, y1: 25.95, w: 'wrap', off: .02, mat: 'print', back: null, cap: 1 }],
    cap: [{ body: [[26.02, 1.58], [27.5, 1.58]], mat: 'wood', col: '#dcb88c' }],
  });
  A('walnut', { ...HALF, zh: 'Nux Alpina 核桃利口酒', short: '核桃利口酒', en: 'Nux Alpina Walnut Liqueur', abv: 30, foot: .9, fill: 22.85, liquid: '#2c0700',
    labels: [{ art: 'walnut-main', y0: 4.0, y1: 12.45, w: 7.5, mat: 'paper', foil: '#c9ab74', back: '#141010' }, { art: 'walnut-back', y0: 5.0, y1: 9.4, w: 3.9, th: 180, back: '#141010' }, CORK] });
  A('soy', { zh: '龟甲万桌上酱油', short: '龟甲万酱油', en: 'Kikkoman Soy Sauce', abv: 0,
    body: [[0, 2.7, , , .25], [.4, 3.0, , , .5], [1.7, 3.08], [3.7, 2.93], [5.8, 2.54], [7.8, 1.98], [9.4, 1.52, , , 1.2], [10.4, 1.34], [11.4, 1.33], [11.5, 1.42, , , .05], [11.8, 1.42]],
    glass: '#f4f8f5', wall: .24, foot: .55, fill: 9.6, liquid: '#0c0301',
    labels: [{ art: 'soy-main', y0: 1.6, y1: 6.5, w: 5.6, mat: 'print', back: null }, { art: 'soy-back', y0: 1.6, y1: 5.6, w: 5, th: 180, mat: 'print', back: null }],
    cap: [{ body: [[11.75, 1.6, , , .1], [12.0, 1.66], [13.42, 1.96, , , .07], [13.78, 1.55, , , .5], [13.95, .9, , , .4]], mat: 'plastic', col: '#d8322a' }, { body: [[0, .5, .42], [.62, .13, .16]], at: [1.62, 13.3, 0], rot: [0, 0, -66], mat: 'plastic', col: '#d8322a' }, { body: [[0, .5, .42], [.62, .13, .16]], at: [-1.62, 13.3, 0], rot: [0, 0, 66], mat: 'plastic', col: '#d8322a' }],
  });
  A('orangefl', { zh: 'Nielsen-Massey 橙花水', short: '橙花水', en: 'Nielsen-Massey Orange Blossom Water', abv: 0,
    body: [[0, 1.9, , , .25], [.35, 2.15, , , .4], [1.2, 2.44, , , .8], [7.9, 2.46], [8.8, 2.24, , , 1], [9.5, 1.72, , , .7], [9.9, 1.2, , , .4], [10.3, 1.08], [10.68, 1.06], [10.72, 1.2, , , .05], [10.9, 1.2, , , .05], [10.95, 1.02, , , .05], [11.7, .98]],
    glass: '#974c0e', wall: .2, foot: .5, fill: 9.2, liquid: '#fcfcf8',
    labels: [{ art: 'orangefl-main', y0: 1.15, y1: 7.7, w: 'wrap', mat: 'coated', back: '#c8742e' }],
    cap: [{ body: [[10.92, 1.23], [11.0, 1.23]], mat: 'metal', col: '#cdb06c' }, { body: [[11.0, 1.21], [12.0, 1.2]], mat: 'plastic', col: '#1a1816', ribs: [40, .2, 11.1, 11.92] }],
  });
  const S = { body: [[0, 3.25, , , .5], [.8, 3.88, , , 1], [2.1, 3.98], [16.2, 3.98], [17.9, 3.5, , , 1.8], [18.9, 2.3, , , 1.1], [19.3, 1.4, , , .4], [21.6, 1.32]], glass: '#f1f6f6', wall: .4, foot: .9, fill: 17.6, liquid: '#fdfefd', look: 'clear' };
  const lip = art => ({ cap: [{ body: [[20.8, 1.47], [22.6, 1.47]], mat: 'satin', col: '#c27648' }, { box: [.95, 2.9, .05], at: [0, 21.18, 1.485], mat: 'paper', art }] });
  A('zspice', { ...S, ...lip('zspice-strip'), zh: 'Seedlip 香料 94', short: 'Seedlip 香料', en: 'Seedlip Spice 94', abv: 0, labels: [{ art: 'zspice-main', y0: 2.3, y1: 16.3, w: 11.2, mat: 'paper', back: '#d5dccd' }, { art: 'lq2-back', y0: 4, y1: 13, w: 5, th: 180, back: '#d5dccd' }] });
  A('zgarden', { ...S, ...lip('zgarden-strip'), zh: 'Seedlip 花园 108', short: 'Seedlip 花园', en: 'Seedlip Garden 108', abv: 0, labels: [{ art: 'zgarden-main', y0: 2.3, y1: 16.3, w: 11.2, mat: 'paper', back: '#d9deb8' }, { art: 'lq2-back', y0: 4, y1: 13, w: 5, th: 180, back: '#d9deb8' }] });
})();

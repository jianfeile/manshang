/* bs2：深色朗姆、威士忌、白兰地、苦精（17 款） */
(() => {
  const A = BOT.add, CLR = '#f1f5f1';
  /* 一条挂下来的蜡：贴着瓶面从 y0 流到 y1，越往下越细，末端鼓一颗珠子 */
  const drip = (a, y0, y1, w = .2) => ({ mat: 'wax', col: '#b3161d', make: k => { const g = a * Math.PI / 180, U = t => 1 - (1 - t) ** 1.8, L = y0 - y1, p = []; for (let i = 0; i <= 56; i++) p.push(k.surf(g, y0 - L * U(i / 56), .02)[0]); return k.tube(p, t => { const d = L * (1 - U(t)), h = L * U(t), R = w * 1.12, e = d < R ? Math.sqrt(Math.max(.0004, 1 - (1 - d / R) ** 2)) : 1, n = Math.exp(-(((d - R) / (w * 1.5)) ** 2)); return w * Math.min(1, .12 + h / 1.1) * (.7 + .42 * n) * e; }, 16, [Math.cos(g), 0, -Math.sin(g)]); } });
  A('darkrum', { zh: '高斯林黑海豹朗姆', short: '黑海豹', en: 'Goslings Black Seal Bermuda Black Rum',
    body: [[0, 3.85], [.5, 4.02], [2.5, 4.02, , , .3], [2.9, 3.86, , , .3], [3.3, 3.94, , , .3], [16.9, 3.98], [18.9, 3.4, , , 1.6], [20.7, 1.72, , , 1.2], [24, 1.5], [30.1, 1.42]],
    glass: CLR, wall: .32, foot: 1.0, fill: 23, liquid: '#6e200d',
    labels: [{ art: 'darkrum-main', y0: 3.45, y1: 16.6, w: 9.2, mat: 'coated', foil: '#e6d59a', back: '#1c1510' }, { art: 'darkrum-back', y0: 4.4, y1: 14, w: 6.4, th: 180, mat: 'coated', back: '#1c1510' }],
    parts: [{ body: [[23.8, 1.57], [27.5, 1.55]], base: false, mat: 'coated', art: 'darkrum-neck' }],
    cap: [{ body: [[27.5, 1.6], [30.5, 1.6]], mat: 'gloss', col: '#1a1714', ribs: [48, .2, 28.5, 30.2] }],
  });
  A('amberrum', { zh: '阿普尔顿庄园签名调和朗姆', short: '阿普尔顿', en: 'Appleton Estate Signature Jamaica Rum',
    body: [[0, 4.6, 3.05], [.4, 4.8, 3.2], [1.5, 4.95, 3.35], [4.2, 4.92, 3.35], [6.2, 4.68, 3.2], [8.7, 4.5, 3.1], [11.5, 4.64, 3.2], [13.6, 4.74, 3.3], [15.1, 4.4, 3.2, , 1.4], [16.4, 3.4, 2.8, .4, 1.4], [17.3, 1.95, 1.9, .1, .7], [17.9, 1.5, 1.5, 0, .6], [22.9, 1.42], [23.0, 1.52, , , .08], [23.4, 1.5]], sec: { t: 'rect', r: 2.7 },
    glass: CLR, wall: .42, foot: 1.1, fill: 17.4, liquid: '#c25f16',
    labels: [{ art: 'amberrum-main', y0: 4.6, y1: 12.3, w: 6.3, mat: 'paper', back: '#e8e0c8' }, { art: 'amberrum-1749', y0: 13.9, y1: 15.1, w: 2.8, mat: 'emboss', back: null }, { art: 'amberrum-back', y0: 4.6, y1: 11.6, w: 6, th: 180, back: '#e8e0c8' }],
    parts: [{ body: [[18.4, 1.53], [21.7, 1.49]], base: false, mat: 'paper', art: 'amberrum-neck' }],
    cap: [{ body: [[21.95, 1.46], [23.1, 1.47]], base: false, mat: 'cork', col: '#cda873' }, { body: [[23.1, 1.56], [24.6, 1.56]], mat: 'wood', col: '#3a261b' }],
  });
  A('bourbon', { zh: '美格波本威士忌', short: '美格', en: "Maker's Mark Kentucky Straight Bourbon Whisky",
    body: [[0, 3.6, 2.8], [.9, 3.88, 3.05], [2.6, 4.13, 3.25], [5.8, 4.47, 3.5], [9.5, 4.74, 3.72], [11.3, 4.7, 3.7], [12.6, 4.15, 3.4, , 1.4], [13.5, 3.1, 2.8, .5, 1], [14.3, 2.15, 2.1, .1, .7], [15, 1.78, 1.78, 0], [17.6, 1.66], [24.1, 1.42]], sec: { t: 'rect', r: 2.1 },
    glass: CLR, wall: .4, foot: 1.2, fill: 16.4, liquid: '#cf6f1c',
    labels: [{ art: 'bourbon-main', y0: 2.2, y1: 9.85, w: 10.6, mat: 'paper', back: '#e4d3ae' }, { art: 'bourbon-seal', y0: 11.9, y1: 14.1, w: 2.4, mat: 'emboss', back: null }, { art: 'bourbon-back', y0: 2.4, y1: 9.6, w: 8.4, th: 180, back: '#e4d3ae' }],
    parts: [drip(16, 17.2, 14.6, .22), drip(-8, 17.2, 15.6, .18), drip(56, 17.4, 13.2, .23), drip(82, 17.4, 15.4, .2), drip(-52, 17.8, 13.0, .22), drip(-76, 17.3, 15.2, .2), drip(150, 17.2, 13.8, .22), drip(-144, 16.8, 14.2, .22), { body: [[17.8, 1.8], [19.6, 1.78], [21.3, 1.72]], base: false, drip: 1.7, top: 'open', mat: 'wax', col: '#b3161d' }, { body: [[20.6, 1.76], [21.1, 1.9], [21.6, 1.76]], base: false, top: 'open', mat: 'wax', col: '#b3161d' }],
    cap: [{ body: [[21.3, 1.72], [22.0, 1.74], [22.3, 1.66], [24.0, 1.6], [24.6, 1.48]], base: false, mat: 'wax', col: '#b3161d' }],
  });
  A('rye', { zh: '布莱特黑麦威士忌', short: '布莱特黑麦', en: 'Bulleit 95 Rye Frontier Whiskey',
    body: [[0, 4.4, 2.75], [.6, 4.58, 2.95], [3.1, 4.58, 2.95], [8.8, 4.72, 3.0], [15.3, 4.84, 3.05], [17.1, 4.55, 2.95, , 1.4], [18.4, 3.1, 2.4, .3, .9], [19.0, 1.85, 1.75, 0, .7], [19.45, 1.5, 1.5], [19.5, 1.62, , , .1], [19.95, 1.62, , , .1], [20.0, 1.42, , , .1], [21.4, 1.42]], sec: { t: 'rect', r: 2.7 },
    glass: '#eef5ef', wall: .4, foot: 1.0, fill: 18.7, liquid: '#d4801f',
    labels: [{ art: 'rye-main', y0: 2.7, y1: 7.35, w: 11.6, mat: 'paper', back: '#557f38' }, { art: 'rye-emboss', y0: 8.2, y1: 15.7, w: 7.4, mat: 'emboss', back: null }, { art: 'rye-main', y0: 2.7, y1: 7.35, w: 11.6, th: 180, mat: 'paper', back: '#557f38' }],
    cap: [{ body: [[20.0, 1.55], [22.1, 1.58], [22.2, 1.66, , , .1], [23.5, 1.66]], base: false, mat: 'coated', art: 'rye-cap' }],
  });
  A('islay', { zh: '拉弗格 10 年', short: '拉弗格', en: 'Laphroaig 10 Years Old Islay Single Malt',
    body: [[0, 3.6], [.5, 3.76], [17.6, 3.78], [18.7, 3.6, , , 1], [19.9, 2.85, , , 1.2], [21, 2.0, , , 1], [23.4, 1.84], [25.2, 1.56], [26, 1.42], [29.6, 1.36]],
    glass: '#66b048', wall: .36, foot: 1.0, fill: 21.8, liquid: '#e2ac4a',
    labels: [{ art: 'islay-main', y0: 3.0, y1: 16.1, w: 10.4, mat: 'coated', back: '#d9d9cc' }, { art: 'islay-back', y0: 3.6, y1: 13.6, w: 7, th: 180, mat: 'coated', back: '#d9d9cc' }],
    parts: [{ body: [[25.1, 1.63], [25.9, 1.5], [27.2, 1.5]], base: false, mat: 'coated', art: 'islay-neck' }],
    cap: [{ body: [[27.2, 1.53], [30, 1.5]], mat: 'coated', art: 'islay-cap' }],
  });
  A('cognac', { zh: '轩尼诗 V.S.O.P', short: '轩尼诗', en: 'Hennessy V.S.O.P Cognac',
    body: [[0, 3.95, 3.5], [.4, 4.18, 3.7, , .5], [1.2, 4.1, 3.65, , .4], [1.8, 3.82, 3.4, , .35], [2.8, 4.38, 3.9, , .9], [4.1, 4.42, 3.95], [6.5, 4.2, 3.75], [10.8, 3.98, 3.55], [14.4, 3.8, 3.4], [16.4, 3.32, 3.05, , 1.4], [17.6, 2.72, 2.6], [18.5, 2.1, 2.1], [19.5, 1.66, 1.66], [20.6, 1.5], [26.5, 1.42]],
    glass: CLR, wall: .42, foot: 2.1, fill: 18.4, liquid: '#a83010',
    labels: [{ art: 'cognac-main', y0: 4.5, y1: 10.4, w: 7.8, mat: 'coated', foil: '#b8923e', back: '#e3d3ac' }, { art: 'cognac-seal', y0: 11.7, y1: 17.5, w: 5.8, mat: 'emboss', back: null }, { art: 'cognac-back', y0: 4.6, y1: 10.2, w: 6.6, th: 180, mat: 'coated', back: '#e3d3ac' }],
    parts: [{ body: [[20.4, 1.55], [24.3, 1.52]], base: false, mat: 'coated', art: 'cognac-neck', foil: '#d2ab4e' }],
    cap: [{ body: [[24.3, 1.6], [26.9, 1.57]], mat: 'gloss', col: '#151312' }],
  });
  A('spicedrum', { zh: '水手杰瑞香料朗姆', short: '水手杰瑞', en: 'Sailor Jerry Spiced Rum',
    body: [[0, 3.55], [.5, 3.7], [2.5, 3.7, , , .2], [2.75, 3.62, , , .2], [3.0, 3.7, , , .2], [18, 3.7], [19.3, 3.35, , , 1], [20.2, 2.6], [20.9, 2.12, , , .8], [23.9, 1.98], [26.2, 1.6], [26.8, 1.44], [30.1, 1.4]],
    glass: CLR, wall: .32, foot: 1.0, fill: 23.6, liquid: '#c4561a',
    labels: [{ art: 'spicedrum-main', y0: 4.2, y1: 16.4, w: 10.5, mat: 'coated', back: '#e3cfa0' }, { art: 'spicedrum-back', y0: 4.4, y1: 15.6, w: 7, th: 180, mat: 'coated', back: '#e3cfa0' }, { art: 'spicedrum-anchor', y0: 21.2, y1: 23.7, w: 2.2, mat: 'emboss', back: null }],
    cap: [{ body: [[26.75, 1.52], [30.5, 1.5]], mat: 'gloss', art: 'spicedrum-cap' }],
  });
  A('jamrum', { zh: '史密斯克罗斯牙买加朗姆', short: '史密斯克罗斯', en: 'Smith & Cross Traditional Jamaica Rum', abv: 57,
    body: [[0, 3.7], [.5, 3.86], [2.8, 3.86, , , .2], [3.05, 3.78, , , .2], [18.7, 3.82], [19.9, 3.45, , , 1.1], [20.7, 2.5, , , .8], [21.4, 1.96, , , .6], [22.4, 1.9], [23.9, 1.82], [26, 1.52], [27, 1.34, , , .3], [27.05, 1.47, , , .1], [27.7, 1.47, , , .1], [27.75, 1.38, , , .1], [29.4, 1.4]],
    glass: CLR, wall: .32, foot: 1.1, fill: 23.4, liquid: '#d67a22',
    labels: [{ art: 'jamrum-main', y0: 3.2, y1: 16.7, w: 7.9, mat: 'paper', foil: '#c9a24e', back: '#262a52' }, { art: 'jamrum-back', y0: 4, y1: 13.6, w: 6, th: 180, mat: 'paper', back: '#262a52' }],
    cap: [{ body: [[27.9, 1.43], [29.42, 1.44]], base: false, mat: 'cork', col: '#d6b27c' }, { body: [[29.42, 1.52], [30.5, 1.52]], mat: 'wood', col: '#c79a63' }],
  });
  A('oldgrappa', { zh: '诺尼诺陈年珍藏格拉巴', short: '诺尼诺珍藏', en: 'Grappa Nonino Riserva AnticaCuvée 5 Years', abv: 43,
    body: [[0, 4.2, 3.4], [.7, 4.45, 3.6], [2, 4.5, 3.65], [14, 4.55, 3.7], [15.5, 4.5, 3.65, , .9], [16.7, 3.6, 3.1, , .9], [17.6, 2.3, 2.2, , .6], [18.3, 1.6, 1.6, , .5], [21.4, 1.46], [21.5, 1.62, , , .1], [22.1, 1.62, , , .1]],
    glass: CLR, wall: .44, foot: 1.5, fill: 16.4, liquid: '#e2992f',
    labels: [{ art: 'oldgrappa-print', y0: 1.8, y1: 14.9, w: 7.4, mat: 'print', foil: '#e0b04a', back: null }, { art: 'oldgrappa-side', y0: 2.6, y1: 13.8, w: 7, th: 180, mat: 'print', foil: '#e0b04a', back: null }],
    parts: [{ body: [[18.65, 1.64], [19.3, 1.57], [21.35, 1.52]], base: false, mat: 'satin', art: 'oldgrappa-neck' }],
    cap: [{ body: [[22.05, 1.3], [22.5, 1.25], [23.1, .82], [23.5, .9]], mat: 'metal', col: '#c9a861' }, { ball: 1.76, at: [0, 24.45, 0], mat: 'metal', col: '#e0c184' }],
  });
  A('calvados', { zh: '马格洛瓦老爹 V.S.O.P 卡尔瓦多斯', short: '马格洛瓦老爹', en: 'Père Magloire V.S.O.P Calvados Pays d’Auge', abv: 40,
    body: [[0, 3.8], [.6, 4.05], [1.6, 4.17], [11.6, 4.22], [13.3, 4.04], [14.5, 3.5], [15.5, 2.5], [16.2, 1.7], [16.9, 1.22, , , .6], [17.5, 1.2, , , .6], [19, 1.52], [21.4, 1.96], [23.3, 1.84], [24.8, 1.48], [30.1, 1.38]],
    glass: CLR, wall: .34, foot: 1.0, fill: 24.4, liquid: '#d58526',
    labels: [{ art: 'calvados-band', y0: 1.1, y1: 12.0, w: 'wrap', mat: 'coated', foil: '#c9a24a', back: '#5a1a1c' }, { art: 'calvados-oval', y0: 2.3, y1: 11.4, w: 6.5, mat: 'coated', off: .06, foil: '#c9a24a', back: null }],
    parts: [{ body: [[24.75, 1.53], [27.7, 1.48]], base: false, mat: 'satin', art: 'calvados-neck' }],
    cap: [{ body: [[27.7, 1.52], [30.5, 1.48]], mat: 'satin', col: '#7c1822', ribs: [44, .12, 28.6, 30.2] }],
  });
  A('jwhisky', { zh: '三得利响 和风醇韵', short: '响', en: 'Suntory Hibiki Japanese Harmony', abv: 43,
    body: [[0, 4.65], [.5, 4.86], [1.4, 5.0], [13.8, 4.98], [15.0, 4.84, , , .4], [15.5, 4.35, , , .5], [16.15, 2.9, , .5, .5], [16.6, 2.1, , 0, .5], [17.3, 1.7], [18.9, 1.68], [18.95, 2.0, , , .1], [19.3, 2.12, , , .2], [19.8, 2.0, , , .2]], sec: { t: 'poly', k: 24, r: .04 },
    glass: '#eff5f3', wall: .5, foot: 1.7, fill: 15.6, liquid: '#e6a636',
    labels: [{ art: 'jwhisky-facet', y0: 1.5, y1: 15.2, w: 'wrap', mat: 'print', back: null, off: .012 }, { art: 'jwhisky-main', y0: 5.3, y1: 12.9, w: 9.5, off: .05, mat: 'paper', foil: '#c79a45', back: '#e7e0d0' }, { art: 'jwhisky-back', y0: 5.6, y1: 12.2, w: 6.5, th: 180, mat: 'paper', back: '#e7e0d0' }],
    parts: [{ body: [[17.35, 1.76], [18.85, 1.74]], base: false, mat: 'paper', art: 'jwhisky-neck', foil: '#c79a45' }, { torus: [1.76, .07], at: [0, 18.9, 0], mat: 'metal', col: '#cdb06c' }],
    cap: [{ body: [[19.75, 2.2], [20.1, 2.55], [21.9, 2.62], [22.35, 2.3]], sec: { t: 'poly', k: 24, r: .01 }, mat: 'gloss', art: 'jwhisky-stop' }],
  });
  A('malt', { zh: '格兰菲迪 12 年', short: '格兰菲迪', en: 'Glenfiddich 12 Our Original Twelve', abv: 40,
    body: [[0, 2.68], [.5, 2.86], [1.3, 2.84], [3.2, 2.7], [15.6, 2.76], [18.2, 2.86], [19.6, 2.72, , , 1], [20.6, 2.25, , .7, .9], [21.6, 1.68, , 0, .9], [24, 1.56], [29.1, 1.44]], sec: { t: 'poly', k: 3, r: 1.6 },
    glass: '#86c85a', wall: .38, foot: 1.1, fill: 21.2, liquid: '#e6b856',
    labels: [{ art: 'malt-main', y0: 3.7, y1: 11.9, w: 9, mat: 'paper', foil: '#b9974c', back: '#dcd7bf' }, { art: 'malt-stag', y0: 14.0, y1: 18.1, w: 3.7, mat: 'print', foil: '#dcb25e', back: null, off: .06 }, { art: 'malt-v', y0: 12.2, y1: 16.6, w: 7.6, mat: 'emboss', back: null }, { art: 'malt-tag', y0: 22.9, y1: 26, w: 1.45, mat: 'coated', foil: '#d9b45c', back: null }, { art: 'malt-back', y0: 3.7, y1: 11.9, w: 6, th: 120, mat: 'paper', back: '#dcd7bf' }, { art: 'malt-back', y0: 3.7, y1: 11.9, w: 6, th: 240, mat: 'paper', back: '#dcd7bf' }],
    parts: [{ body: [[25.8, 1.55], [27.6, 1.53]], base: false, mat: 'coated', art: 'malt-neck', foil: '#d9b45c' }],
    cap: [{ body: [[27.6, 1.56], [29.5, 1.54]], mat: 'gloss', col: '#14211b' }],
  });
  A('bitters', { zh: '安高天娜苦精', short: '安高天娜', en: 'Angostura Aromatic Bitters', abv: 44.7,
    body: [[0, 2.55], [.4, 2.74], [10.6, 2.76], [11.3, 2.3, , , .6], [11.7, 1.4, , , .4], [12.2, 1.25], [16.1, 1.18], [16.2, 1.34, , , .08], [16.5, 1.34, , , .08], [16.55, 1.1, , , .05], [16.82, 1.1, , , .1], [16.99, 1.193, , , .1], [17.16, 1.1, , , .1], [17.22, 1.1, , , .1], [17.39, 1.193, , , .1], [17.56, 1.1, , , .1], [17.62, 1.1, , , .1], [17.79, 1.193, , , .1], [17.96, 1.1, , , .1], [18.6, 1.1]],
    glass: '#4a2410', wall: .28, foot: .8, fill: 13.4, liquid: '#7a2c10',
    labels: [],
    parts: [{ body: [[.7, 2.81], [11.95, 2.86]], base: false, top: 'open', mat: 'paper', art: 'bitters-wrap' }, { body: [[12.4, 1.3], [15.95, 1.24]], base: false, top: 'open', mat: 'paper', art: 'bitters-neck' }, { body: [[18.3, 1.17], [18.72, 1.17, , , .1]], mat: 'plastic', col: '#efe8d8' }, { body: [[18.6, .24], [18.74, .24, , , .01]], mat: 'matte', col: '#2b140c' }],
    cap: [{ body: [[16.5, 1.37], [17.1, 1.37, , , .1], [17.15, 1.31, , , .1], [19, 1.29]], mat: 'plastic', col: '#f2b41e', ribs: [60, .22, 17.3, 18.8] }],
  });
  const W5 = [[0, 2.15], [.35, 2.32], [9.7, 2.36], [10.9, 2.06], [11.7, 1.44, , , .9], [12.6, 1.3], [15.8, 1.16], [17.3, 1.1]];
  A('obitters', { zh: '雷根斯六号橙味苦精', short: '雷根斯橙苦精', en: "Regans' Orange Bitters No. 6",
    body: W5, glass: CLR, wall: .26, foot: .7, fill: 11.7, liquid: '#cc5f17',
    labels: [{ art: 'obitters-wrap', y0: .9, y1: 9.4, w: 'wrap', mat: 'coated', foil: '#e8b63c', back: '#7a2416' }],
    parts: [{ body: [[12.75, 1.36], [13.2, 1.33], [15.75, 1.23]], base: false, mat: 'gloss', art: 'obitters-neck' }],
    cap: [{ body: [[15.75, 1.27], [16, 1.31], [17.55, 1.29]], mat: 'gloss', col: '#181514' }],
  });
  A('peychaud', { zh: '佩肖苦精', short: '佩肖', en: "Peychaud's Aromatic Cocktail Bitters", abv: 35,
    body: W5, glass: CLR, wall: .26, foot: .7, fill: 13.2, liquid: '#bd0d0b',
    labels: [{ art: 'peychaud-wrap', y0: .8, y1: 9.45, w: 'wrap', mat: 'coated', back: '#d7c7bd' }],
    parts: [{ body: [[12.75, 1.36], [13.2, 1.33], [15.85, 1.23]], base: false, mat: 'gloss', art: 'peychaud-neck' }],
    cap: [{ body: [[15.85, 1.27], [16.1, 1.33], [17.6, 1.3]], mat: 'gloss', col: '#181514' }],
  });
  A('cbitters', { zh: '比特储斯芹菜苦精', short: '芹菜苦精', en: 'The Bitter Truth Celery Bitters',
    body: [[0, 2.4], [.4, 2.62], [9.5, 2.66], [10.4, 2.46], [11.4, 2.0], [12.1, 1.72], [12.9, 1.56], [13.6, 1.5], [14.4, 1.46], [16.3, 1.18], [18.1, 1.14]],
    glass: '#9c4a12', wall: .3, foot: .9, fill: 14, liquid: '#c98a3a',
    labels: [{ art: 'cbitters-wrap', y0: 1.25, y1: 9.25, w: 'wrap', mat: 'coated', back: '#5f6c2c' }, { art: 'cbitters-emboss', y0: 10.1, y1: 10.9, w: 7, mat: 'emboss', back: null }],
    cap: [{ body: [[16.25, 1.5], [16.9, 1.52, , , .1], [16.95, 1.45, , , .08], [17.05, 1.58, , , .1], [18.6, 1.54, , , .25]], mat: 'plastic', col: '#1b1a19', ribs: [26, .5, 17.1, 18.4] }],
  });
  A('gbitters', { zh: '斯科拉皮西柚苦精', short: '西柚苦精', en: "Scrappy's Grapefruit Bitters",
    body: W5, glass: CLR, wall: .26, foot: .7, fill: 11.4, liquid: '#d27d14',
    labels: [{ art: 'gbitters-wrap', y0: 1.7, y1: 9.35, w: 'wrap', mat: 'paper', back: '#e0cfa4' }, { art: 'gbitters-strip', y0: 12.55, y1: 15.95, w: 1.25, mat: 'paper', back: null }],
    cap: [{ body: [[15.95, 1.3], [17.55, 1.28]], mat: 'coated', art: 'gbitters-cap' }],
  });
})();

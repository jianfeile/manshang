/* lq1：意大利与法国的利口酒（阿佩罗、波士蓝橙、甘露、路萨朵、查特、吉法、喜龄、圣哲曼……） */
(() => {
  const A = BOT.add;
  /* 在一段轮廓上加一圈圈横向的棱：pts 是 [高, 半径]，从 y0 到 y1，每 p 厘米一道，鼓出 a 厘米 */
  const ribs = (pts, y0, y1, p, a, f = .16) => { const at = y => { for (let i = 1; i < pts.length; i++) if (y <= pts[i][0]) { const [u, r] = pts[i - 1], [v, s] = pts[i], k = (y - u) / (v - u); return r + (s - r) * k; } return pts[pts.length - 1][1]; }, o = []; for (let i = 0, y = y0; y <= y1 + .001; i++, y = y0 + i * p / 2) o.push([+y.toFixed(3), +(at(y) + (i % 2 ? a : -a * .5)).toFixed(3), , , f]); return o; };

  /* 一片带图的圆面（火漆上的纹章用），法线朝 +y，图的上边朝 -z */
  const disc = r => ({ mesh }) => { const p = [0, .03, 0], n = [0, 1, 0], t = [.5, .5], x = []; for (let i = 0; i <= 48; i++) { const a = i / 48 * 2 * Math.PI, s = Math.sin(a), c = Math.cos(a); p.push(r * s, 0, r * c); n.push(0, 1, 0); t.push(.5 + s / 2, .5 + c / 2); if (i) x.push(0, i, i + 1); } return mesh(p, n, t, x); };

  /* 一圈压一圈的宽草带：下沿收、上沿鼓 */
  const straw = (y0, y1, h, a, b) => { const o = [], n = Math.round((y1 - y0) / h), k = (y1 - y0) / n; for (let i = 0; i < n; i++) { const y = y0 + i * k; o.push([y, a], [y + .05, b - .04], [y + k - .07, b], [y + k - .02, a]); } return o; };

  A('aperol', { zh: '阿佩罗开胃酒', short: '阿佩罗', en: 'Aperol Aperitivo', abv: 11,
    body: [[0, 3.55], [.5, 3.78], [1.8, 3.8, , , 1.6], [7.2, 3.34, , , 5], [12.6, 3.45, , , 4], [16.9, 3.8], [18.4, 3.6, , , 1.2], [19.4, 2.85, , , .8], [20.3, 2.2, , , 1], [21.5, 1.82, , , 1.5], [23.0, 1.6, , , 1.5], [25.4, 1.43], [29.6, 1.36]],
    glass: '#f3f5f1', wall: .34, foot: .9, fill: 22.8, liquid: '#e84010',
    labels: [{ art: 'aperol-main', y0: 5.4, y1: 13.4, w: 5.3, mat: 'coated', foil: '#c9a24a', back: null }, { art: 'aperol-band', y0: 12.55, y1: 15.95, w: 8.9, skew: .15, off: .07, mat: 'coated', foil: '#d9b766', back: '#a82c14' }, { art: 'aperol-emb', y0: 2.0, y1: 4.3, w: 5.6, mat: 'emboss' }, { art: 'aperol-emb2', y0: 18.3, y1: 19.5, w: 1.2, mat: 'emboss' }, { art: 'aperol-back', y0: 6.5, y1: 12, w: 5.2, th: 180, back: '#e9e3d2' }],
    parts: [{ body: [[25.6, 1.52], [27.5, 1.5]], base: false, mat: 'coated', art: 'aperol-neck', foil: '#d3ae55' }],
    cap: [{ body: [[27.5, 1.5], [27.7, 1.44, , , .05], [27.85, 1.54, , , .08], [28.1, 1.54, , , .08], [28.2, 1.45, , , .05], [28.35, 1.54, , , .08], [28.6, 1.54, , , .08], [28.7, 1.45, , , .05], [28.85, 1.54, , , .08], [30, 1.52]], mat: 'satin', col: '#22337c', ribs: [46, .22, 29.0, 29.9] }],
  });

  const CU = [[0, 3.5], [4, 4.12], [8.3, 4.35], [11.6, 3.98], [15.4, 2.95], [18.5, 2.2], [21.0, 1.8]];
  A('curacao', { zh: '波士蓝橙利口酒', short: '波士蓝橙', en: 'Bols Blue Curaçao', abv: 21,
    body: [[0, 3.45], [.5, 3.68], [4, 4.12, , , 3], ...ribs(CU, 7.6, 11.3, .74, .09), [11.55, 3.97, , , .1], [15.4, 2.95, , , .1], ...ribs(CU, 15.6, 20.9, .62, .09), [21.3, 1.68, , , .2], [25.3, 1.6], [29.4, 1.5]],
    glass: '#eef5f8', wall: .36, foot: 1.0, fill: 24.2, liquid: '#1768e2',
    labels: [{ art: 'curacao-band', y0: 11.6, y1: 15.35, w: 'wrap', mat: 'coated', back: '#e8ecf2' }, { art: 'curacao-emb', y0: 2.6, y1: 5.4, w: 9, mat: 'emboss' }],
    parts: [{ body: [[21.3, 1.75], [25.3, 1.67]], base: false, mat: 'coated', art: 'curacao-neck' }],
    cap: [{ body: [[25.2, 1.72], [28.0, 1.68]], base: false, mat: 'satin', art: 'curacao-cap' }, { body: [[28.0, 1.68], [28.1, 1.6, , , .04], [28.25, 1.7, , , .06], [28.5, 1.7, , , .06], [28.6, 1.6, , , .04], [28.75, 1.7, , , .06], [30.0, 1.68]], mat: 'satin', col: '#1b2440', ribs: [48, .2, 28.9, 29.9] }],
  });

  A('kahlua', { zh: '甘露咖啡利口酒', short: '甘露', en: 'Kahlúa Coffee Liqueur', abv: 16,
    body: [[0, 3.6], [.35, 3.82], [1.1, 3.85, , , .3], [1.35, 3.68, , , .18], [1.6, 3.85, , , .3], [2.6, 3.84, , , .3], [2.85, 3.66, , , .18], [3.15, 3.74, , , .3], [3.7, 3.55, , , .5], [5.5, 3.62], [16.8, 3.88, , , 3], [19.2, 3.72, , , 1.8], [21.8, 2.42, , , .7], [22.3, 2.34, , , .25], [22.7, 2.1, , , .2], [23.5, 2.02, , , .3], [23.9, 1.66, , , .3], [24.6, 1.5], [28.6, 1.42]],
    glass: '#1f0f08', wall: .36, foot: .9, fill: 24, liquid: '#3a170b',
    labels: [{ art: 'kahlua-main', y0: 4.0, y1: 17.9, w: 8.2, mat: 'coated', foil: '#c79a3c', back: null }, { art: 'kahlua-back', y0: 5.5, y1: 14, w: 6, th: 180, back: null }],
    parts: [{ body: [[24.65, 1.58], [25.75, 1.57]], base: false, mat: 'coated', art: 'kahlua-neck' }],
    cap: [{ body: [[25.75, 1.54], [26.7, 1.54, , , .06], [26.8, 1.47, , , .04], [26.95, 1.57, , , .06], [27.2, 1.57, , , .06], [27.3, 1.47, , , .04], [27.4, 1.57, , , .06], [28.2, 1.57, , , .06], [28.3, 1.48, , , .04], [28.45, 1.57, , , .06], [28.6, 1.57, , , .06], [28.7, 1.48, , , .04], [28.8, 1.56, , , .06], [29.1, 1.54]], mat: 'satin', col: '#221b18', ribs: [44, .2, 27.45, 28.1] }],
  });

  A('maraschino', { zh: '路萨朵黑樱桃利口酒', short: '路萨朵樱桃', en: 'Luxardo Maraschino Originale', abv: 32,
    body: [[0, 2.95], [.4, 3.1], [18.4, 3.12, , , 1], [20.6, 2.92, , , 1.6], [23.2, 2.3, , , 2], [25.4, 1.5, , , 1.2], [27.0, 1.36], [31.0, 1.32]],
    glass: '#33923f', wall: .4, foot: 1.0, fill: 25.3, liquid: '#fcfdf8',
    labels: [{ art: 'maraschino-lash', y0: 2.5, y1: 18.4, w: 'wrap', off: .33, mat: 'paper', back: null }, { art: 'maraschino-main', y0: 4.4, y1: 15.5, w: 12.6, off: .38, mat: 'coated', back: null }, { art: 'maraschino-seal', y0: 19.0, y1: 22.6, w: 3.7, mat: 'emboss' }],
    parts: [{ body: straw(2.55, 18.5, .64, 3.26, 3.44), base: false, mat: 'paper', col: '#c9a468' }, { body: [[.2, 3.34], [.5, 3.5, , , .2], [2.3, 3.62, , , .15], [2.62, 3.56, , , .1], [2.66, 3.3]], base: false, mat: 'paper', art: 'maraschino-skirt' }],
    cap: [{ body: [[27.2, 1.44], [31.4, 1.40]], mat: 'gloss', art: 'maraschino-cap' }],
  });

  A('chartreuse', { zh: '绿查特酒', short: '绿查特', en: 'Chartreuse Verte', abv: 55,
    body: [[0, 3.25], [.5, 3.45], [1.6, 3.5, , , .8], [15.4, 4.02, , , 2], [17.6, 3.9, , , 1.4], [19.2, 3.1, , , 1.2], [20.0, 2.2, , , .5], [20.4, 1.62, , , .3], [21.5, 1.85, , , .5], [22.4, 1.78, , , .8], [25.6, 1.42], [30.1, 1.34]],
    glass: '#f2f6ea', wall: .36, foot: 1.0, fill: 22.4, liquid: '#aac230',
    labels: [{ art: 'chartreuse-main', y0: 3.1, y1: 13.4, w: 10.6, mat: 'coated', foil: '#b98d4a', back: '#4c6a1c' }, { art: 'chartreuse-seal', y0: 14.3, y1: 18.7, w: 4.4, mat: 'emboss' }, { art: 'chartreuse-emb', y0: 1.1, y1: 2.5, w: 7.6, mat: 'emboss' }, { art: 'chartreuse-back', y0: 3.4, y1: 10.4, w: 6.6, th: 180, mat: 'coated', back: null }],
    parts: [{ body: [[26.0, 1.5], [28.1, 1.47]], base: false, mat: 'satin', art: 'chartreuse-neck', foil: '#b98d4a' }],
    cap: [{ body: [[28.1, 1.45], [28.25, 1.4, , , .04], [28.4, 1.48, , , .06], [28.75, 1.48, , , .06], [28.85, 1.4, , , .04], [29.0, 1.48, , , .06], [30.5, 1.46]], mat: 'satin', col: '#1b1c22', ribs: [46, .2, 29.2, 30.4] }],
  });

  A('violette', { zh: '罗斯曼紫罗兰利口酒', short: '罗斯曼紫罗兰', en: 'Rothman & Winter Crème de Violette', abv: 20,
    body: [[0, 3.2], [.4, 3.4], [25.2, 3.4, , , .7], [26.0, 1.62, , , .35], [26.5, 1.45, , , .4], [32.1, 1.4]],
    glass: '#f0f2f4', wall: .34, foot: .8, fill: 26.8, liquid: '#1b0d33',
    labels: [{ art: 'violette-main', y0: 14.4, y1: 21.4, w: 13.5, mat: 'satin', back: null }, { art: 'violette-back', y0: 5, y1: 12, w: 5.6, th: 180, mat: 'coated', back: null }],
    parts: [{ body: [[27.9, 1.54], [29.6, 1.54]], base: false, mat: 'satin', art: 'violette-neck' }],
    cap: [{ body: [[29.6, 1.53], [29.75, 1.46, , , .04], [29.9, 1.56, , , .06], [30.15, 1.56, , , .06], [30.25, 1.46, , , .04], [30.4, 1.58, , , .06], [31.2, 1.58, , , .06], [31.3, 1.47, , , .04], [31.45, 1.57, , , .08], [32.5, 1.52]], mat: 'satin', col: '#c6c8cd', ribs: [48, .22, 30.5, 31.1] }],
  });

  A('mure', { zh: '吉法黑莓利口酒', short: '吉法黑莓', en: 'Giffard Crème de Mûre',
    body: [[0, 3.15], [.35, 3.32], [3.35, 3.34, , , .2], [3.5, 3.46, , , .1], [3.85, 3.46, , , .1], [4.0, 3.38, , , .15], [19.2, 3.54, , , 1.2], [20.5, 3.3, , , .8], [21.3, 2.2, , , .7], [21.8, 1.56, , , .4], [31, 1.4]],
    glass: '#f1f4f2', wall: .4, foot: 1.0, fill: 23.6, liquid: '#22020a',
    labels: [{ art: 'mure-oval', y0: 5.2, y1: 10.6, w: 7.3, mat: 'coated', foil: '#c9a550', back: null }, { art: 'giff-emb', y0: 11.0, y1: 18.6, w: 7.2, mat: 'emboss' }, { art: 'giff-back', y0: 5, y1: 13, w: 5.6, th: 180, back: null }],
    parts: [{ body: [[22.9, 1.55], [27.1, 1.5]], base: false, mat: 'coated', art: 'mure-neck', foil: '#c9a550' }],
    cap: [{ body: [[27.0, 1.54], [28.9, 1.5]], base: false, mat: 'satin', art: 'giff-cap', foil: '#c9a550' }, { body: [[28.9, 1.5], [29.05, 1.43, , , .04], [29.2, 1.52, , , .06], [29.45, 1.52, , , .06], [29.55, 1.43, , , .04], [29.7, 1.52, , , .06], [29.95, 1.52, , , .06], [30.05, 1.44, , , .04], [30.2, 1.52, , , .06], [31.5, 1.48]], mat: 'satin', col: '#1c2036', ribs: [46, .2, 30.35, 31.4] }],
  });

  A('heering', { zh: '喜龄樱桃利口酒', short: '喜龄樱桃', en: 'Heering Cherry Liqueur', abv: 24,
    body: [[0, 3.75], [.35, 4.08], [1.2, 4.08, , , .3], [1.45, 3.95, , , .25], [12.7, 4.42, , , .2], [13.0, 4.53, , , .25], [14.4, 4.36, , , 1.4], [15.9, 3.7, , , 1], [16.7, 2.4, , , .25], [17.0, 2.4, , , .2], [17.5, 2.55, , , .3], [17.95, 2.3, , , .3], [18.2, 2.12, , , .15], [18.55, 2.08, , , .2], [18.75, 1.88, , , .2], [19.7, 1.95, , , 1], [21, 1.72], [25.4, 1.5]],
    glass: '#7a2c0c', wall: .42, foot: .9, fill: 19.4, liquid: '#5a0c10',
    labels: [{ art: 'heering-main', y0: 1.55, y1: 12.5, w: 9.0, mat: 'coated', foil: '#c2a052', back: null }, { art: 'heering-emb', y0: 13.9, y1: 16.1, w: 3.2, mat: 'emboss' }, { art: 'heering-back', y0: 2.2, y1: 9.6, w: 6.6, th: 180, mat: 'coated', back: null }],
    parts: [{ body: [[21.0, 1.75], [24.0, 1.66]], base: false, mat: 'matte', col: '#1d1a1b' }],
    cap: [{ body: [[23.9, 1.66], [24.05, 1.74, , , .1], [24.4, 1.74, , , .1], [24.5, 1.67, , , .05], [26, 1.62]], mat: 'satin', col: '#262324' }],
  });

  A('italicus', { zh: '意塔利库斯佛手柑利口酒', short: '意塔利库斯', en: 'Italicus Rosolio di Bergamotto', abv: 20,
    body: [[0, 3.95, , , .3], [2.6, 3.98, , , .08], [2.68, 3.85, , , .05], [2.85, 3.95, , , .08], [8.7, 3.95, , , .05], [8.8, 3.87, , , .05], [8.9, 3.95, , , .05], [14.3, 3.97, , , .05], [14.4, 3.88, , , .05], [14.5, 3.97, , , .05], [17.8, 3.95, , 1, 1.5], [19.5, 3.35, , .8, 1], [20.4, 2.4, , .3, .5], [20.9, 1.6, , 0, .3], [25.7, 1.52], [26.0, 1.95, , , .1], [26.6, 2.0, , , .1]], sec: { t: 'poly', k: 18, r: .12 },
    glass: '#9de5de', wall: .5, foot: 2.4, fill: 20.6, liquid: '#e0f8e6',
    labels: [{ art: 'italicus-main', y0: 8.45, y1: 14.35, w: 5.5, off: .14, mat: 'coated', back: null }, { art: 'italicus-frame', y0: 8.1, y1: 14.7, w: 6.2, off: .05, mat: 'emboss' }, { art: 'italicus-back', y0: 8.6, y1: 14.2, w: 6.4, th: 180, mat: 'coated', back: '#58b3a4' }],
    parts: [{ body: [[21.0, 1.62], [25.7, 1.58]], base: false, mat: 'coated', art: 'italicus-neck' }],
    cap: [{ body: [[26.62, 1.98], [26.75, 2.06, , , .05], [27.85, 2.06]], base: false, mat: 'metal', art: 'italicus-cap' }, { body: [[27.8, 2.08, , , .08], [28.05, 2.06, , , .12]], mat: 'satin', col: '#d3bf8e' }],
  });

  A('bitterb', { zh: '路萨朵白苦酒', short: '路萨朵白苦', en: 'Luxardo Bitter Bianco', abv: 30,
    body: [[0, 3.3], [.4, 3.5], [2.7, 3.52, , , .4], [4.3, 3.26, , , 1.2], [15, 3.5], [18.2, 3.45, , , 1.6], [20.2, 2.5, , , 1.1], [21.0, 1.62, , , .7], [24.2, 1.45], [29.6, 1.36]],
    glass: '#f2f6f0', wall: .36, foot: 1.0, fill: 20.9, liquid: '#f8f4d8',
    labels: [{ art: 'bitterb-main', y0: 5.9, y1: 16.4, w: 8.2, mat: 'coated', foil: '#b99a4e', back: '#e6dfc4' }, { art: 'bitterb-emb', y0: 1.1, y1: 3.0, w: 8.0, mat: 'emboss' }, { art: 'bitterb-emb2', y0: 17.2, y1: 19.4, w: 4.6, mat: 'emboss' }, { art: 'bitterb-back', y0: 6.6, y1: 14.4, w: 5.8, th: 180, mat: 'coated', back: null }],
    parts: [{ body: [[24.15, 1.5], [25.6, 1.5]], base: false, mat: 'coated', art: 'bitterb-neck' }],
    cap: [{ body: [[25.55, 1.5], [27.9, 1.48]], base: false, mat: 'satin', art: 'bitterb-cap' }, { body: [[27.9, 1.48], [28.05, 1.4, , , .04], [28.2, 1.5, , , .06], [28.5, 1.5, , , .06], [28.6, 1.4, , , .04], [28.75, 1.5, , , .06], [30, 1.46]], mat: 'satin', col: '#c0252a', ribs: [46, .15, 29.0, 29.9] }],
  });

  A('suze', { zh: '苏兹龙胆开胃酒', short: '苏兹', en: 'Suze Apéritif à la Gentiane', abv: 15,
    body: [[0, 3.35], [.4, 3.55], [1.4, 3.55, , , .5], [2.4, 3.36, , , .8], [5, 3.42], [21.5, 3.55, , , 2], [24.2, 3.4, , , 1.4], [25.6, 2.45, , , .9], [26.3, 1.4, , , .5], [28.0, 1.26], [31, 1.2]],
    glass: '#e4bb5e', wall: .42, foot: .9, fill: 25.9, liquid: '#f0c250',
    labels: [{ art: 'suze-main', y0: 6.55, y1: 17.8, w: 8.75, mat: 'paper', back: '#c98a24' }, { art: 'suze-low', y0: 4.65, y1: 6.1, w: 8.75, mat: 'paper', back: '#c98a24' }, { art: 'suze-emb', y0: 2.0, y1: 3.1, w: 4.4, mat: 'emboss' }, { art: 'suze-strip', y0: 18.2, y1: 25.6, w: .88, mat: 'emboss' }, { art: 'suze-back', y0: 6.6, y1: 14.1, w: 6.0, th: 180, back: null }],
    parts: [{ body: [[28.0, 1.32], [28.75, 1.32]], base: false, mat: 'coated', art: 'suze-neck' }],
    cap: [{ body: [[28.75, 1.32], [28.85, 1.26, , , .04], [29, 1.33, , , .06], [29.3, 1.33, , , .06], [29.4, 1.26, , , .04], [29.55, 1.33, , , .06], [29.85, 1.33, , , .06], [29.95, 1.26, , , .04], [30.1, 1.33, , , .06], [31.1, 1.31]], mat: 'gloss', col: '#edeae4' }, { body: [[31.05, 1.33], [31.45, 1.33]], mat: 'metal', col: '#c79c45', ribs: [50, .3, 31.05, 31.42] }],
  });

  A('jasminel', { zh: '幕屿绿茉莉利口酒', short: '幕屿茉莉', en: 'Muyu Jasmine Verte', abv: 24,
    body: [[0, 3.65], [.4, 3.84], [14.6, 3.88, , , 2], [16.8, 3.4, , , 1.5], [18.1, 1.72, , , .8], [19, 1.56], [21.7, 1.56, , , .4], [22.1, 2.42, , , .25], [22.75, 2.48, , , .06]],
    solid: 'coated', col: '#1d1c21', top: 'lip',
    labels: [{ art: 'jasminel-main', y0: 2.9, y1: 13.4, w: 'wrap', mat: 'paper' }],
    cap: [{ body: [[22.7, 2.5, , , .03], [24.4, 2.5, , , .1]], mat: 'wood', col: '#412c25' }],
  });

  A('elder', { zh: '圣哲曼接骨木花利口酒', short: '圣哲曼', en: 'St-Germain Elderflower Liqueur', abv: 20,
    body: [[0, 3.45, , , .15], [.35, 3.66, , , .2], [3.0, 3.36, , , 1.6], [7.0, 3.24, , , 2], [11, 3.4], [15, 3.74], [19, 4.06], [22.6, 4.3, , 1, 1], [24.7, 4.3, , .35, .6], [25.7, 4.02, , 0, .6], [26.8, 3.55, , , .6], [27.9, 2.75, , , .5], [28.5, 1.95, , , .3], [28.9, 1.62, , , .3], [32, 1.55]], sec: { t: 'poly', k: 8, r: .12 },
    glass: '#f3f6f0', wall: .5, foot: 2.9, fill: 27.6, liquid: '#f6e8ae',
    labels: [{ art: 'elder-main', y0: 8.4, y1: 21.9, w: 6.2, mat: 'coated', foil: '#c5a35a', back: null }, { art: 'elder-low', y0: 4.6, y1: 6.9, w: 5.7, mat: 'coated', foil: '#c5a35a', back: null }, { art: 'elder-strip', y0: 23.3, y1: 28.3, w: 1.35, off: .06, mat: 'coated', foil: '#c5a35a', back: null }, { art: 'elder-petal', y0: 21.6, y1: 25.6, w: 'wrap', off: .02, mat: 'emboss' }, { art: 'elder-back', y0: 9.6, y1: 20.4, w: 1.9, th: 180, mat: 'coated', foil: '#c5a35a', back: null }],
    cap: [{ body: [[28.3, 1.9, , , , .075], [30.0, 2.02, , , 2, .07], [31.6, 2.2, , , 1, .012], [32.1, 2.27, , , .5, 0], [32.6, 2.29, , , .2, 0]], sec: { fk: 9 }, mat: 'satin', art: 'elder-cap' }],
  });

  A('yvette', { zh: '伊薇特莓果紫罗兰利口酒', short: '伊薇特', en: 'Crème Yvette', abv: 27.6,
    body: [[0, 4.95], [.35, 5.2, , , .3], [1.0, 5.3, , , .25], [1.35, 5.1, , , .3], [1.8, 4.72, , , .4], [2.4, 4.76, , , .3], [6.7, 5.76, , , 2], [8.7, 6.05, , , 1.4], [10.1, 5.45, , , 1.1], [11.1, 3.9, , , .6], [11.5, 2.5, , , .5], [12.3, 1.92, , , .7], [14.8, 1.74], [17, 1.52], [21.1, 1.38]],
    glass: '#f2f3f1', wall: .4, foot: .8, fill: 14.8, liquid: '#3c0409',
    labels: [{ art: 'yvette-main', y0: 2.35, y1: 6.75, w: 15.4, mat: 'coated', foil: '#c3a254', back: null }, { art: 'yvette-strip', y0: 11.2, y1: 17.2, w: .95, off: .06, mat: 'satin', back: null }, { art: 'yvette-seal', y0: 9.75, y1: 11.45, w: 2.9, off: .1, mat: 'coated', foil: '#c3a254', back: null }, { art: 'yvette-back', y0: 2.6, y1: 6.5, w: 6.4, th: 180, mat: 'coated', back: null }],
    cap: [{ body: [[16.9, 1.57], [18.5, 1.58, , , .5], [19.1, 1.7, , , .3], [20.0, 1.73, , , .25], [20.3, 1.5, , , .15], [21.6, 1.44, , , .1]], base: false, mat: 'satin', art: 'yvette-foil', foil: '#c9ccd2' }],
  });

  A('benedictine', { zh: '廊酒', short: '廊酒', en: 'Bénédictine D.O.M.', abv: 40,
    body: [[0, 3.95], [.45, 4.28], [3.3, 4.75], [6.9, 5.2], [9.5, 5.55, , , 1.0], [10.9, 5.15, , , .8], [13.9, 3.35, , , 1.8], [16.6, 1.98, , , 2], [18.6, 1.72], [26, 1.46]],
    glass: '#3c6a26', wall: .46, foot: .9, fill: 18.2, liquid: '#a8611c',
    labels: [{ art: 'benedictine-main', y0: .75, y1: 8.6, w: 8.8, mat: 'coated', foil: '#c2a052', back: null }, { art: 'benedictine-ribbon', y0: 19.2, y1: 21.4, w: 6.4, skew: .5, off: .17, mat: 'cloth', back: null }, { art: 'benedictine-back', y0: 1.2, y1: 7.0, w: 8.6, th: 180, mat: 'coated', foil: '#c2a052', back: null }],
    parts: [{ body: [[20.2, 1.76], [23.8, 1.6]], base: false, mat: 'satin', art: 'benedictine-neck' }, { body: [[-.48, 1.8], [.05, 2.08], [.36, 2.1, , , .2], [.46, 1.88, , , .14], [.36, 1.68, , , .08]], at: [0, 12.4, 4.25], rot: [59, 0, 0], mat: 'wax', col: '#b01f1d' }, { make: disc(1.7), at: [0, 12.4 + .37 * .515, 4.25 + .37 * .857], rot: [59, 0, 0], mat: 'wax', art: 'benedictine-seal' }],
    cap: [{ body: [[23.7, 1.6, , , , 0], [23.95, 1.66, , , .1, .03], [25.4, 1.6, , , , .035], [26.2, 1.52, , , .1, .01]], sec: { fk: 14 }, mat: 'gloss', col: '#161516' }, { body: [[26.1, 1.42], [26.5, 1.4, , , .15]], mat: 'gloss', col: '#b0202c' }],
  });
})();

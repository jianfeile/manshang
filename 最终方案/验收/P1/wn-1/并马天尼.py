#!/usr/bin/env python3
"""两瓶马天尼共用一个 mart() 函数，并进去.mjs 认不了，用这个把样稿 mart/b.js 的瓶型并进 wn.js 的副本。
用法：python3 并马天尼.py <并好的目录>/js/wn.js      只改给它的那份文件；改完用 比一比.mjs 核对。"""
import re, sys
f = sys.argv[1]; t = open(f, encoding='utf8').read()
i = t.index('  /* 马天尼甜 / 白共用瓶形'); z = t.index('\n', t.index("  mart('bianco'")) + 1; old = t[i:z]
neck = "[29.0, 1.44], [29.24, 1.44, , , .03], [29.34, 1.54, , , .06], [29.5, 1.54, , , .08], [29.64, 1.38, , , .1], [30.14, 1.38, , , .08], [30.29, 1.48, , , .08], [30.44, 1.38, , , .08], [30.52, 1.38, , , .08], [30.67, 1.48, , , .08], [30.82, 1.38, , , .08], [30.9, 1.38, , , .08], [31.05, 1.48, , , .08], [31.2, 1.38, , , .08], [31.45, 1.38]"          # 瓶口：第一批补的那一段，螺纹改成圆润的，和 样稿/mart/b.js 一样
new = """  /* 马天尼甜 / 白共用瓶形：正面平一点、侧面窄一点的扁方瓶（厚是宽的八成），肩宽、腰收、底外翻 */
  const r8 = (y, w, ...o) => [y, w, +(w * .8).toFixed(2), ...o];
  const MB = [r8(0, 4.1, .68), r8(.5, 4.3), r8(1.4, 4.24, undefined, 1.2), r8(3.6, 3.88), r8(6.1, 3.68), r8(10, 3.83), r8(16, 4.1), r8(19.7, 4.25), [21.85, 3.68, 3.01, .48, 1.4], [23.35, 1.56, 1.54, 0, .36], [23.9, 1.45, , , .35], """ + neck + """];
  /* back 是透过酒看到的标，引擎一律画成长方块：圆标、背标不要它，只有白瓶的下标留一条很淡的。凸字要排在纸标后面。颈标上沿那圈同色的防盗环开盖后留在瓶上 */
  const mart = (id, zh, short, en, glass, liquid, col, foil, back) => A(id, { zh, short, en, abv: 15, body: MB, sec: { t: 'rect', r: 2.7 }, glass, liquid, wall: .34, foot: .8, fill: 25.35,
    labels: [{ art: id + '-disc', y0: 11.45, y1: 18.75, w: 7.9, mat: 'coated', foil, back: null }, { art: id + '-low', y0: 5.45, y1: 9.5, w: 7, mat: 'coated', back }, { art: id + '-back', y0: 11.3, y1: 18.85, w: 8.3, th: 180, mat: 'coated', back: null }, { art: 'mart-italia', y0: 4.7, y1: 21.9, w: 'wrap', off: .06, mat: 'emboss', back: null }, ...[0, 180].map(th => ({ art: 'mart-1863', y0: 1.7, y1: 4.2, w: 4.9, th, mat: 'emboss', back: null }))],
    parts: [{ body: [[25.6, 1.56], [29.2, 1.56]], base: false, mat: 'coated', art: id + '-neck', foil: '#d9dcdf' }, { body: [[29.2, 1.62], [29.86, 1.62]], base: false, mat: 'satin', col }],
    cap: [{ body: [[29.8, 1.585], [29.9, 1.585, , , .02], [29.93, 1.62, , , .03], [30.1, 1.62], [30.22, 1.57], [30.34, 1.62], [30.76, 1.62], [30.88, 1.57], [31.0, 1.62], [31.7, 1.62, , , .14]], mat: 'satin', col, ribs: [110, .07, 31.26, 31.62] }] });
  mart('svermouth', '马天尼红味美思', '马天尼红', 'Martini Rosso Vermouth', '#2c7227', '#842236', '#98262d', '#bfc1c2', null);
  mart('bianco', '马天尼白味美思', '马天尼白', 'Martini Bianco Vermouth', '#eff9f2', '#fcf9e6', '#27507a', '#a4abb1', '#f7fbe4');
"""
open(f, 'w', encoding='utf8').write(t[:i] + new + t[z:]); print('马天尼瓶型并好')

# -*- coding: utf-8 -*-
"""另外三个脚本和网页、样式：map.js（城市名、字号）、tag.js（柜子里打头的牌子）、wall.js（外文名字放不下就分两行）、index.html（跳转、开关、页脚）、hong.css（开关＋末尾一节）。由 gai.py 调用。
   map.js tag.js index.html hong.css 的源头是 S/hong-src；wall.js 是装配好的那份 yc/hong/js/wall.js（zuo.py 从 公用/wall.js 改出来的）"""
F = {}
F['map.js'] = [
  (["if (d.cities) G.cities.push(...d.cities.map(([zh, lo, la, rank]) => ({ zh, c: vec(lo, la), rank })));",
    "if (d.cities) G.cities.push(...d.cities.map(([zh, lo, la, rank, en, fr]) => ({ zh, en: en || zh, fr: fr || en || zh, c: vec(lo, la), rank })));"],  # 后一种是 gong3/he 合并过的写法
   "if (d.cities) G.cities.push(...d.cities.map(([zh, lo, la, rank, en, fr]) => ({ zh: town(zh, en, fr), c: vec(lo, la), rank })).filter(t => t.zh));"),
  ("  /* 底图：{ q, land: { '格子名': [线…] }, lakes, rivers: [[级别, 线]…], borders, cities: [[中文, 经, 纬, 级别]…] } */",
   "  /* 城市叫什么：外文页用数据里带的英文、法文名；没带就查字典；再没有就不写，别把中文摆出来 */\n  const LAT = window.YU && !YU.zh, town = (zh, en, fr) => { if (!LAT) return zh; const s = (YU.lang === 'fr' ? fr || en : en || fr) || YU.T(zh); return YU.HAN.test(s) ? '' : s; };\n  /* 底图：{ q, land: { '格子名': [线…] }, lakes, rivers: [[级别, 线]…], borders, cities: [[中文, 经, 纬, 级别, 英文, 法文]…]，后两样可以没有 } */"),
  ("const wide = V.w > 700, top = S.f ? wide ? 17 : 15 : wide ? 16 : 14, size =", "const wide = V.w > 700, /* 拉丁的衬线字显小，大一号 */ top = (S.f ? wide ? 17 : 15 : wide ? 16 : 14) + (LAT ? 2.5 : 0), size ="),
]
F['tag.js'] = [
  ("      const y = 62 + h * .47; t(c, L.zh, w / 2, y + 92,", """      if (window.YU && !YU.zh) { /* 外文页：牌子上写本国话的名字，长的分两行；跟当地写法不一样才在底下再写一行 */ const q = 62 + h * .47, b = wrap(c, L.zh, 'ins', 74, w - 76, L.name ? 104 : 150, { n: 3, lh: 1 }); block(c, b, w / 2, q + 34 + ((L.name ? 104 : 150) - b.h) / 2, 'ins', { col: '#1f1c1a' }); if (L.name) t(c, L.name, w / 2, q + 172, 'gar', 34, { w: 500, i: 1, col: '#7a202c', fit: w - 84 }); return; }
      const y = 62 + h * .47; t(c, L.zh, w / 2, y + 92,"""),
  ("""zh: '"Noto Serif SC"', hand: '"Long Cang"' }""", """zh: '"Noto Serif SC"', hand: '"Long Cang"', ins: '"Instrument Serif"' }"""),
]
F['wall.js'] = [
  ("L.th = narrow ? 6 : 9; L.rail = narrow ? 45 : 48;", "L.th = narrow ? 6 : 9; L.rail = !LAT ? narrow ? 45 : 48 : narrow ? 54 : 60;"),
  ("  /* 层板上的字：排成和柜子一样的一张图，正好一个像素对一个像素 */\n", """  /* 外文的名字长：一行放得下就一行，放不下分两行（两行差不多长），再放不下就截短 */
  function fitName(x, s, w, wide, F) {
    const face = z => { x.font = `400 ${z}px ${F}`; }, W = t => x.measureText(t).width, a = s.split(' '), z0 = wide ? 19 : 16.5;
    for (let z = z0; z >= z0 - 2; z -= .5) { face(z); if (W(s) <= w) return [z, [s]]; }
    for (let z = z0 - 1; z >= 12; z -= .5) { face(z); let b = null, m = 1e9; for (let i = 1; i < a.length; i++) { const r = [a.slice(0, i).join(' '), a.slice(i).join(' ')], k = Math.max(...r.map(W)); if (k < m) { m = k; b = r; } } if (m <= w) return [z, b]; }
    face(12); const r = ['']; for (const t of a) { const i = r.length - 1, g = r[i] ? r[i] + ' ' + t : t; if (!r[i] || W(g + (i ? '…' : '')) <= w) r[i] = g; else if (!i) r.push(t); else { r[1] += '…'; break; } } return [12, r];
  }
  function latin(x, wide, F, B) {
    items.forEach((it, i) => { if (it.blank) return; const X = (i % L.cols + .5) * L.cw, Y = (i / L.cols | 0) * L.rail, w = L.cw - (wide ? 12 : 8), [z, r] = fitName(x, it.name, w, wide, F), mid = wide ? 21 : 19;
      x.font = `400 ${z}px ${F}`; x.fillStyle = it.off ? '#6f6f6b' : '#1b1b1a'; r.forEach((s, k) => x.fillText(s, X, Y + mid + z * .3 + (k - (r.length - 1) / 2) * z * 1.02, w)); if (!it.sub) return;
      let b = wide ? 12.5 : 12; x.font = `400 ${b}px ${B}`; while (x.measureText(it.sub).width > w && b > 9.5) { b -= .5; x.font = `400 ${b}px ${B}`; } x.fillStyle = it.hot ? '#9c4122' : '#6f6f6b'; x.fillText(it.sub, X, Y + (wide ? 50 : 46), w); });
  }
  /* 层板上的字：排成和柜子一样的一张图，正好一个像素对一个像素 */
"""),
  ("    items.forEach((it, i) => { if (it.blank) return; const X = (i % L.cols + .5) * L.cw, Y = (i / L.cols | 0) * L.rail; let z =", "    if (LAT) latin(x, wide, F, B); else items.forEach((it, i) => { if (it.blank) return; const X = (i % L.cols + .5) * L.cw, Y = (i / L.cols | 0) * L.rail; let z ="),
  ("  let el, grid, O, items = [],", "  const LAT = window.YU && !YU.zh; // 法文、英文页：名字长，层板高一点，写两行\n  let el, grid, O, items = [],"),
]
SW = '<div class="yu"><a data-yu="zh" href="index.html" hreflang="zh-CN" lang="zh-CN" title="中文" aria-current="true">中</a><a data-yu="fr" href="fr.html" hreflang="fr" lang="fr" title="Français">FR</a><a data-yu="en" href="en.html" hreflang="en" lang="en" title="English">EN</a><select aria-label="换语言" autocomplete="off"><option value="zh" lang="zh-CN" selected>中文</option><option value="fr" lang="fr">Français</option><option value="en" lang="en">English</option></select></div>'
F['index.html'] = [
  ('<meta charset="utf-8">\n', '<meta charset="utf-8">\n<script data-zh>try{var l=localStorage.getItem("ms.lang");if(l=="fr"||l=="en")location.replace(l+".html"+location.search+location.hash)}catch(e){}</script>\n'),
  ('>满上</a><b>红酒</b>\n', '><span lang="zh-CN">满上</span></a><b data-y="红酒¦页头上的短名字，用词表里的短说法">红酒</b>\n  ' + SW + '\n'),
  ('<p id="foot"></p></footer>', '<p id="foot"></p><p class="yu3"><a data-yu="zh" href="index.html" hreflang="zh-CN" lang="zh-CN" aria-current="true">中文</a><a data-yu="fr" href="fr.html" hreflang="fr" lang="fr">Français</a><a data-yu="en" href="en.html" hreflang="en" lang="en">English</a></p></footer>'),
  ('<script src="js/glass.js"></script>', '<script src="../js/yu.js"></script>\n<script src="js/glass.js"></script>'),
]

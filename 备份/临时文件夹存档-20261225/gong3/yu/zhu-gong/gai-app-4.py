import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
# app5.js → src/js/app.js：第四段，看过样子以后补的
import sys, io
Y = (_CAO + '/gong3/yu/')
s = io.open(Y + 'zhu-gong/app5.js', encoding='utf8').read()
bad = 0
def rep(a, b, n=1):
    global s, bad
    c = s.count(a)
    if c != n:
        print('!! 出现 %d 次，该是 %d 次：%s' % (c, n, a[:150])); bad += 1; return
    s = s.replace(a, b)

# 瓶子的外文名：自制的、现榨的那几样瓶上写的是英文说明，外文页不写第二行
rep("""  const noBr = x =>""", """  const bEn = g => { const b = BOT.has(g.id) && BOT.DEF[g.id]; return !b ? g.en || '' : !Z && /^(现榨|自制|新鲜|冷泡|一[只颗]|鲜)/.test(b.zh) ? '' : b.en; };
  const noBr = x =>""")
rep("""enOf({ zh: g.zh, en: BOT.has(g.id) ? BOT.DEF[g.id].en : g.en })""", """enOf({ zh: g.zh, en: bEn(g) })""")
rep("""return { zh: g.zh, en: b ? b.en : g.en || '', by: b ? Z ? b.zh : b.en : '',""", """return { zh: g.zh, en: bEn(g), by: b && Z ? b.zh : '',""")

# 手机上外文的步骤名、提示要多一两行，上头那块让高 34 像素，杯子跟着往下让
rep("""cap: (relay.s ? free ? 140 : 158 : W < 760 ? 158 : 176) + geo.sat };""", """cap: (relay.s ? free ? 140 : 158 : W < 760 ? 158 : 176) + (Z || relay.s || W >= 600 ? 0 : 34) + geo.sat };""")

# 瓶身上贴的小纸标：外文名跟名字一样就不写第二行
rep("""c.fillText(n, 0, g.en ? -42 : 0); if (g.en) {""", """const en = enOf(g); c.fillText(n, 0, en ? -42 : 0); if (en) {""")
rep("""while (c.measureText(g.en).width > h - 150 && z > 34); c.fillStyle = '#9c4122'; c.fillText(g.en, 0, 104); }""", """while (c.measureText(en).width > h - 150 && z > 34); c.fillStyle = '#9c4122'; c.fillText(en, 0, 104); }""")

# 几样东西用点隔开、用逗号连成一串时，外文只有打头那样首字母大写。专名（名词表里带 ! 的）、缩写不动
rep("""low = x => x.charAt(0).toLowerCase() + x.slice(1);""", """low = x => !Z && /^[A-ZÀ-ÖØ-Þ][^A-ZÀ-ÖØ-Þ]/.test(x) ? x.charAt(0).toLowerCase() + x.slice(1) : x, minor = x => /!/.test(YU.N[x] || '') ? x : low(x), chain = (l, end) => YU.list(l.map((x, i) => i ? minor(x) : x), end);""")
rep("""${SEP}<span>${abvText(d)}</span>""", """${SEP}<span>${low(abvText(d))}</span>""")
rep("""tag].filter(Boolean).join(SEP)""", """tag].filter(Boolean).map((x, i) => i ? low(x) : x).join(SEP)""")
rep("""byZh(d) + SEP + abvText(d)""", """byZh(d) + SEP + low(abvText(d))""")
rep("""tastes(d.taste.slice(0, 4)) + SEP + abvText(d)""", """tastes(d.taste.slice(0, 4)) + SEP + low(abvText(d))""")
rep("""deg = s && (s.abv < .5 ? T('无酒精') : T`约 ${Math.round(s.abv)} 度¦酒精度`)""", """deg = s && low(s.abv < .5 ? T('无酒精') : T`约 ${Math.round(s.abv)} 度¦酒精度`)""")
rep("""join = l => YU.list(l.map(zh), 1)""", """join = l => chain(l.map(zh), 1)""")
rep("""add = d.add && YU.list(d.add.map(x => x[0]), 1)""", """add = d.add && chain(d.add.map(x => x[0]), 1)""")
rep("""YU.list(d.garn.map(x => GARN[x]), 1)""", """chain(d.garn.map(x => GARN[x]), 1)""")
rep("""YU.list(d.garn.map(x => GARN[x]))""", """chain(d.garn.map(x => GARN[x]))""", 2)
# 拿什么顶替：写的就是另一样原料的名字时，跟在冒号后头要小写
rep("""T`没有的话：${g.sub}¦空格子是拿什么顶替`""", """T`没有的话：${subOf(g)}¦空格子是拿什么顶替`""")
rep("""T`家里没有的话，可以换成：${g.sub}¦空格子是拿什么顶替`""", """T`家里没有的话，可以换成：${subOf(g)}¦空格子是拿什么顶替`""")
rep("""  const noBr = x =>""", """  const subOf = g => !Z && Object.values(ING).some(x => x.zh === g.sub) ? minor(g.sub) : g.sub;
  const noBr = x =>""")
# 吧台顶上的酒名：外文名长，照长短缩字号
rep("""$('bName').textContent = d.zh;""", """$('bName').textContent = d.zh; $('bName').style.setProperty('--n', d.zh.length);""")

# 架子上一格只有六七十像素宽：外文十个字母以上的长词给几个能断的地方，断开时浏览器自己加连字符；字号照断开以后最长的那截算
rep("""word = t => Math.max(...t.split(/[\\s-]+/).map(x => x.length))""", """word = t => Math.max(...t.split(/[\\s-]+/).map(x => Math.max(...x.split('\\u00ad').map((y, i, l) => y.length + (i < l.length - 1 ? .7 : 0)))))""")
rep("""  const noBr = x =>""", """  const soft = t => Z ? t : t.replace(/\\p{L}{10,}/gu, w => { const V = 'aeiouyàâéèêëîïôûùœæ', v = c => c && V.includes(c.toLowerCase()), on = x => /^(?:[bcdfgkptv][lr]|[cpst]h|gn|qu)/i.test(x) ? 2 : 1; let o = w.slice(0, 3); for (let i = 3; i < w.length; i++) { const r = w.slice(i), k = on(r); if (r.length > 3 && !v(r[0]) && v(r[k]) && on(w[i - 1] + r[0]) === 1) o += '\\u00ad'; o += w[i]; } return o; });
  const noBr = x =>""")
rep("""`<span${Z ? '' : ` style="--w:${word(i.zh)}"`}>${brkName(i)}</span>`""", """`<span${Z ? '' : ` style="--w:${word(soft(i.zh))}"`}>${Z ? brkName(i) : esc(soft(i.zh))}</span>`""")
rep("""`;--w:${word(i.zh)}`}"><i></i><span>${two(i)}</span>""", """`;--w:${word(soft(i.zh))}`}"><i></i><span>${Z ? two(i) : esc(soft(i.zh))}</span>""")
# 自由调：外文名字长，两边各让出 8 像素给它
rep("""rail = W < 360 ? 56 : W >= 600 ? 104 : clamp(Math.round(W * .165), 60, 72),""", """rail = (W < 360 ? 56 : W >= 600 ? 104 : clamp(Math.round(W * .165), 60, 72)) + (Z || !free ? 0 : W < 360 ? 4 : 8),""")

if bad: sys.exit(1)
io.open(Y + 'src/js/app.js', 'w', encoding='utf8').write(s)
print('ok', len(s))

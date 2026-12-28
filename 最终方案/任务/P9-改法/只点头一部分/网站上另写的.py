# 网站现在的代码上，开发会话的补丁里对不上、又该改的，照网站的写法重写。由旁边的 套补丁.py 读，不单独跑。
# 每一处哪种写法对得上用哪种：网站上有“点开看介绍”的，开发会话原来那句对得上，这里的就用不着
# tihuan：顶替开发会话哪一处，写它原文里的一小截
def rep(a, b, n=1, tihuan=''): pass
# 1 自由调左上角那几行字（开发会话那处的原文是“矮屏幕”改过的样子）
rep("""if (lay === 'p') put('fStat', s ? `<b>${clauses(verdict(d), Math.floor(Math.min(300, W / 2 - 32) / 17), 3)}</b><p>${W < 375 ? '' : T`${d.items.length} 样 · `}${Math.round(v)} ml · ${deg}</p>` : `<b>${T`选一瓶，按住倒`}</b><p>${hand}</p>`);""",
    """if (lay === 'p') put('fStat', s ? `<b>${clauses(verdict(d), Math.floor(Math.min(300, W / 2 - 32) / 17), 3)}</b><p>${W < (Z ? 375 : 600) ? '' : T`${d.items.length} 样¦放了几样原料` + ' · '}${Math.round(v)}${NB}ml · ${deg}</p>` : `<b>${T('选一瓶，按住倒')}</b><p>${hand}</p>`);""", tihuan="""relay.s && z[0] !== '<'""")
# 2 配方表里“没有它怎么办”（开发会话那处的原文带着“家里那瓶用完了”，是介绍里的）
rep("""say = s => /^(自己做|家里)/.test(s) ? noSub({ sub: s }) : T`没有的话：${s}`, tip = (id, sub) => { const x = stand(id); return !own.size || OPT.has(id) ? (sub ? say(sub) : '') : own.has(id) ? '' : x ? T`用你酒柜里的${nameOf(x)}代替` : T`酒柜里没有${sub ? sub.startsWith('自己做') ? T`，${sub}` : T`，可以换：${sub}` : ''}`; }, row = """,
    """say = g => /^(自己做|家里)/.test(g.sub0 || g.sub) ? noSub(g) : T`没有的话：${g.sub}¦空格子是拿什么顶替`, tip = (id, g) => { const x = stand(id), sub = g && g.sub; return !own.size || OPT.has(id) ? (sub ? say(g) : '') : own.has(id) ? '' : x ? T`用你酒柜里的${nameOf(x)}代替¦空格子是原料名` : [T('酒柜里没有'), sub ? (g.sub0 || sub).startsWith('自己做') ? sub : T`可以换：${sub}¦空格子是拿什么顶替` : ''].filter(Boolean).join(Z ? '，' : '. '); }, row = """, tihuan="""tip = (id, sub) =>""")
rep("""own.size ? tip(MUD[d.muddle[0]], '') : '')""", """own.size ? tip(MUD[d.muddle[0]]) : '')""", tihuan="""tip(MUD[d.muddle[0]], '') : '', look""")
rep("""return row(g.zh, amt(i), tip(i.id, g.sub)); })""", """return row(g.zh, amt(i), tip(i.id, g)); })""", tihuan="""tip(i.id, g.sub), look""")
# 5 7 8 酒柜：现在能调几杯、格子里的小字
rep("""$('cStat').textContent = own.size ? T`现在能调 ${can} 杯${tip[0] ? T`。再添一样${nameOf(tip[0][0])}，能多调 ${tip[0][1]} 杯` : ''}` : T(""", """$('cStat').textContent = own.size ? [T`现在能调 ${can} 杯`, tip[0] && T`再添一样${nameOf(tip[0][0])}，能多调 ${tip[0][1]} 杯¦第一个空格子是原料名`].filter(Boolean).join(STOP) : T(""", tihuan="""$('cStat').textContent = own.size""")
rep("""$('lCount').textContent = own.size ? T`家里有 ${own.size} 样，现在能调 ${can} 杯${tip[0] ? T`。再添一样${nameOf(tip[0][0])}，能多调 ${tip[0][1]} 杯` : ''}` : T(""", """$('lCount').textContent = own.size ? [T`家里有 ${own.size} 样，现在能调 ${can} 杯`, tip[0] && T`再添一样${nameOf(tip[0][0])}，能多调 ${tip[0][1]} 杯¦第一个空格子是原料名`].filter(Boolean).join(STOP) : T(""", tihuan="""$('lCount').textContent = own.size""")
rep("""own.has(g.id) ? T('家里有') : g.fresh ? T('鲜') : BOT.has(g.id) ? BOT.DEF[g.id].short : g.abv >= .5 ? T`${fmt(g.abv)} 度` : T('无酒精');""", """own.has(g.id) ? T('家里有¦格子里原料名底下的小字') : g.fresh ? T('鲜¦格子里原料名底下的小字，说这是新鲜的料') : BOT.has(g.id) ? T(BOT.DEF[g.id].short) : g.abv >= .5 ? T`${fmt(g.abv)} 度¦酒精度，写在原料名底下或后头` : T('无酒精');""", tihuan="""got(g.id) ? T('家里有') : T('用完了')""")
# 9 10 拿近了看：P3 把 it.g 换成了 plain
rep("""$('kEn').textContent = d.en || ''; $('kEn').hidden = !d.en; $('kBy').textContent = plain ? d.by : d.by ? (d.team || T`${byZh(d)}的作品`) + (d.year ? T`，${d.year} 年` : '') : '';""",
    """$('kEn').textContent = enOf(d); $('kEn').hidden = !enOf(d); const by = d.by && !plain ? d.team || T`${byZh(d)}的作品¦空格子是调酒师的名字` : ''; $('kBy').textContent = plain ? d.by : by && d.year ? T`${by}，${d.year} 年¦第一个空格子是“某人的作品”那半句，第二个是年份` : by;""", tihuan="""$('kBy').textContent = it.g ? d.by""")
rep("""$('kFacts').textContent = plain ? d.facts : T`${d.taste.slice(0, 4).join(T('、'))}　${abvText(d)}`;""", """$('kFacts').textContent = plain ? d.facts : tastes(d.taste.slice(0, 4)) + SEP + abvText(d);""", tihuan="""$('kFacts').textContent = it.g ? d.facts""")
# 28 按钮：钥匙跟字典用同一条，少翻一句
rep("""T('家里有了，点一下取消') : T('我家有这样') : T('上手调这杯')""", """T('家里有了，点一下取消¦按钮') : T('我家有这样¦按钮，记成家里有') : T('上手调这杯')""", tihuan="""T('家里有了') : T('又买了一瓶')""")
# 29 P3 多了一处同样的写法
rep("""c >= T('\\u3400') && !say""", """c >= '\\u3400' && !say""", 2, tihuan="""c >= T('\\u3400') && !say""")
# 30 手机上外文多一两行（开发会话那处的原文是“矮屏幕”改过的样子）
rep("""cap: (W < 760 ? 158 : 176) + geo.sat };""", """cap: (W < 760 ? 158 : 176) + (Z || W >= 600 ? 0 : 34) + geo.sat };""", tihuan="""cap: (relay.s ? free ? 140 : 158""")
# 对上了、但网站上没有红酒那个链接，外文页一开就断
rep("""if (!Z) $('goWine').href = 'hong/' + YU.page();""", """if (!Z && $('goWine')) $('goWine').href = 'hong/' + YU.page();""")
if bad: sys.exit(1)

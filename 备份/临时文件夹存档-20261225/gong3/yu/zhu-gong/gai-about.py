import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
# about2.js（自动套好的）→ src/js/about.js：一处一处改，原文必须正好出现一次
import sys, io
Y = (_CAO + '/gong3/yu/')
s = io.open(Y + 'zhu-gong/about2.js', encoding='utf8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n:
        print('!! 出现 %d 次，该是 %d 次：%s' % (c, n, a[:120])); sys.exit(1)
    s = s.replace(a, b)

# ---------- 开头：数据换成译文 ----------
rep("""  const add = (id, d) => { TX[id] = d; }, has = id => !!TX[id], n1 = v => String(+(+v).toFixed(1)), all = Object.values(ING);
""", """  const Z = YU.zh, r1 = v => +(+v).toFixed(1), n1 = v => Z ? String(r1(v)) : YU.num(r1(v)), add = (id, d) => { TX[id] = d; }, has = id => !!TX[id], all = Object.values(ING);

  /* ---------- 外文页：数据里拿来显示的名字和句子，一进来就整批换成译文 ----------
     原来的中文另记一份：zh → zh0，sub → sub0，say → say0，line → line0……程序要认中文的地方（分享码、换成哪样、是喷还是甩）认那一份。
     分类 cat、口味 taste、杯口蘸什么 rim 不换，程序拿它们比，显示的时候再过 T */
  if (!Z) {
    const swap = (o, ...ks) => { for (const k of ks) if (typeof o[k] === 'string' && o[k]) { o[k + '0'] = o[k]; o[k] = T(o[k]); } }, each = o => { for (const k in o) o[k] = T(o[k]); };
    for (const g of all) swap(g, 'zh', 'sub'); for (const k of ['GARN', 'HOW', 'BASES', 'FRESH']) each(D[k]); for (const g of Object.values(window.GLASS)) swap(g, 'zh'); for (const m of Object.values(D.MASTERS)) swap(m, 'zh', 'nick', 'line');
    for (const d of D.DRINKS) { swap(d, 'zh', 'line', 'note', 'team', 'src', 'pre', 'mix', 'wash', 'fin', 'fl'); for (const i of d.items) swap(i, 'say'); if (d.muddle) d.muddle = [d.muddle[0], T(d.muddle[1]), T(d.muddle[2])]; if (d.add) d.add = d.add.map(x => x.map(y => T(y))); }
  }
  const raw = g => g.zh0 || g.zh, sp = Z ? '' : ' ', full = x => Z ? `${x}。` : (/[.!?…]$/.test(x) ? x : `${x}.`).replace(/^./, c => c.toUpperCase()); /* raw：不管哪国话的页，拿到中文名；full：单独成句，补上句号，头一个字母大写 */
""")

# ---------- 四个数 ----------
rep("""  const CN = ['', T('一'), T('两'), T('三'), T('四'), T('五'), T('六'), T('七'), T('八'), T('九'), T('十')], half = (x, u) => { const v = Math.max(1, Math.round(x * 2)), n = v >> 1, h = v & 1; return n > 10 ? `${n}${u}` : n ? `${CN[n]}${u}${h ? T('半') : ''}` : T`半${u}`; }; /* 一块半、两倍半 */
  const cola = r => { const k = Math.floor(r + .15), m = r - k; return m < .15 ? T`糖是可乐的${CN[k]}倍` : m < .4 ? T`糖是可乐的${CN[k]}倍多` : m < .65 ? T`糖是可乐的${CN[k]}倍半` : T`糖差不多是可乐的${CN[k + 1]}倍`; };
""", """  const CN = ['', '一', '两', '三', '四', '五', '六', '七', '八', '九', '十'], half = (x, u) => { const v = Math.max(1, Math.round(x * 2)), n = v >> 1, h = v & 1; return n > 10 ? `${n}${u}` : n ? `${CN[n]}${u}${h ? '半' : ''}` : `半${u}`; }, h2 = x => Math.max(1, Math.round(x * 2)) / 2; /* 中文：一块半、两倍半；外文：1.5、2.5 */
  const cola = r => { const k = Math.floor(r + .15), m = r - k; if (Z) return m < .15 ? `糖是可乐的${CN[k]}倍` : m < .4 ? `糖是可乐的${CN[k]}倍多` : m < .65 ? `糖是可乐的${CN[k]}倍半` : `糖差不多是可乐的${CN[k + 1]}倍`; return m < .15 || m >= .4 && m < .65 ? T`糖是可乐的 ${m < .15 ? k : k + .5} 倍¦空格子是一到八，也可能带半` : m < .4 ? T`糖是可乐的 ${k} 倍多` : T`糖差不多是可乐的 ${k + 1} 倍`; };
""")
rep("""T('度数赶得上烈酒，比 52 度的白酒低一点') : v < 4 ? T('比啤酒还淡') : v < 9 ? T('跟啤酒差不多') : v < 15 ? T('跟葡萄酒差不多') : v < 23 ? T('比葡萄酒烈一些') : v < 35 ? T`大约是葡萄酒的${half(v / 13, T('倍'))}` : v < 46 ? T('烈酒，比 52 度的白酒淡一点') : v < 56 ? T('跟 52 度的白酒差不多') : T('比 52 度的白酒还烈');""",
    """T('度数赶得上烈酒，比 52 度的白酒低一点¦这样东西是调料，三十五到四十五度，换成当地人认得的比法') : v < 4 ? T('比啤酒还淡¦说酒精') : v < 9 ? T('跟啤酒差不多¦说酒精') : v < 15 ? T('跟葡萄酒差不多¦说酒精') : v < 23 ? T('比葡萄酒烈一些') : v < 35 ? (Z ? `大约是葡萄酒的${half(v / 13, '倍')}` : T`大约是葡萄酒的 ${h2(v / 13)} 倍¦说酒精，空格子是二或者二点五`) : v < 46 ? T('烈酒，比 52 度的白酒淡一点¦三十五到四十五度，换成当地人认得的比法') : v < 56 ? T('跟 52 度的白酒差不多¦四十六到五十五度，换成当地人认得的比法') : T('比 52 度的白酒还烈¦五十六度往上，换成当地人认得的比法');""")
rep("""T`跟葡萄酒${g && g.id === 'oj' ? '' : T('、橙汁')}差不多`""", """(g && g.id === 'oj' ? T('跟葡萄酒差不多¦说酸') : T('跟葡萄酒、橙汁差不多¦说酸'))""")
rep("""  const F = [[T('酒精'), 'abv', v => v / 70, sayAbv, T('度'), .5], [T('甜'), 'sugar', v => Math.sqrt(v / 85), saySug, T('克'), .3], [T('酸'), 'acid', v => Math.sqrt(v / 6.2), sayAcid, T('克'), .08], [T('苦'), 'bitter', v => v / 5, sayBit, '/5', 0]], box""",
    """  const LAB = { 酒精: T('酒精¦几条横线左边的名字，地方窄'), 甜: T('甜¦几条横线左边的名字，地方窄'), 酸: T('酸¦几条横线左边的名字，地方窄'), 苦: T('苦¦几条横线左边的名字，地方窄'), 烈: T('烈¦几条横线左边的名字，地方窄') }; /* 程序认左边的中文，显示右边的 */
  const F = [['酒精', 'abv', v => v / 70, sayAbv, T('度¦酒精度的单位，紧跟在数字后头，要空格自己带'), .5], ['甜', 'sugar', v => Math.sqrt(v / 85), saySug, T('克¦重量的单位，紧跟在数字后头，要空格自己带'), .3], ['酸', 'acid', v => Math.sqrt(v / 6.2), sayAcid, T('克¦重量的单位，紧跟在数字后头，要空格自己带'), .08], ['苦', 'bitter', v => v / 5, sayBit, '/5', 0]], box""")
rep("""[T('气泡'), T('果汁')].includes(g.cat)""", """['气泡', '果汁'].includes(g.cat)""")
rep("""    const can = al / 13; if (al >= .5) bit.push(T`酒精 ${n1(al)} 克${can < .2 ? '' : T`（差不多${can < .4 ? T('三分之一罐') : can < .65 ? T('半罐') : can < .9 ? T('大半罐') : half(can, T('罐'))}啤酒）`}`); if (su >= .5) bit.push(T`糖 ${n1(su)} 克${su >= 3 ? T`（差不多${half(su / 4.5, T('块'))}方糖）` : ''}`); if (fat""",
    """    const can = al / 13, cube = h2(su / 4.5); /* 这几句是一串里的一样，接在“里面有”后头 */
    if (al >= .5) bit.push(can < .2 ? T`酒精 ${n1(al)} 克¦接在“里面有”后头` : can < .4 ? T`酒精 ${n1(al)} 克（差不多三分之一罐啤酒）` : can < .65 ? T`酒精 ${n1(al)} 克（差不多半罐啤酒）` : can < .9 ? T`酒精 ${n1(al)} 克（差不多大半罐啤酒）` : Z ? `酒精 ${n1(al)} 克（差不多${half(can, '罐')}啤酒）` : T`酒精 ${n1(al)} 克（差不多 ${h2(can)} 罐啤酒）¦第二个空格子是一、一点五、二这样的数`);
    if (su >= .5) bit.push(su < 3 ? T`糖 ${n1(su)} 克¦接在“里面有”后头` : cube === .5 ? T`糖 ${n1(su)} 克（差不多半块方糖）` : Z ? `糖 ${n1(su)} 克（差不多${half(su / 4.5, '块')}方糖）` : T`糖 ${n1(su)} 克（差不多 ${cube} 块方糖）¦第二个空格子是一、一点五、二这样的数`); if (fat""")
rep("""if (fat >= .5) bit.push(T`脂肪 ${n1(fat)} 克`); if (salt >= .05) bit.push(T`盐 ${n1(salt)} 克`); if (kc >= 5 && !me) bit.push(T`热量 ${Math.round(kc / 5) * 5} 大卡`);""",
    """if (fat >= .5) bit.push(T`脂肪 ${n1(fat)} 克¦接在“里面有”后头`); if (salt >= .05) bit.push(T`盐 ${n1(salt)} 克¦接在“里面有”后头`); if (kc >= 5 && !me) bit.push(T`热量 ${Math.round(kc / 5) * 5} 大卡¦接在“里面有”后头`); const sum = T`倒 ${cup} 毫升，里面有${YU.list(bit, 1)}。¦第二个空格子是“酒精几克、糖几克、热量多少”这样一串`;""")
rep("""return bit.length ? `<p class="numt">${T`倒 ${cup} 毫升，里面有${bit.join(T('、'))}。`}</p>` : '';""", """return bit.length ? `<p class="numt">${sum}</p>` : '';""")
rep("""<li><b>${x[0]}</b>${ticks(x[1], x[2])}""", """<li><b>${LAB[x[0]]}</b>${ticks(x[1], x[2])}""")
rep("""</ul><p class="numt">${T`${me ? T('你加的时候只填了度数，甜、酸、苦就不写了。') : T('甜和酸的克数，都按 100 毫升算。')}线上的小刻度，是别的原料排在哪儿。${g.cat === '糖浆' && g.id !== 'syrup' && Math.abs(g.sugar / ING.syrup.sugar - 1) > .08 ? T`拿它代替白糖浆要${g.sugar > ING.syrup.sugar ? T('少') : T('多')}放点，它 1 勺${g.sugar > ING.syrup.sugar ? '' : T('只')}顶 ${n1(g.sugar / ING.syrup.sugar)} 勺。` : ''}${bit.length && cup > 1 ? T`倒 ${cup} 毫升，里面有${bit.join(T('、'))}。` : ''}`}</p>`;""",
    """</ul><p class="numt">${[me ? T('你加的时候只填了度数，甜、酸、苦就不写了。') : T('甜和酸的克数，都按 100 毫升算。'), T('线上的小刻度，是别的原料排在哪儿。'), g.cat === '糖浆' && g.id !== 'syrup' && Math.abs(g.sugar / ING.syrup.sugar - 1) > .08 ? g.sugar > ING.syrup.sugar ? T`拿它代替白糖浆要少放点，它 1 勺顶 ${n1(g.sugar / ING.syrup.sugar)} 勺。` : T`拿它代替白糖浆要多放点，它 1 勺只顶 ${n1(g.sugar / ING.syrup.sugar)} 勺。` : '', bit.length && cup > 1 ? sum : ''].filter(Boolean).join(sp)}</p>`;""")
rep("""<div><b>${x[0]}</b><u><i style="--k:${box(x[2](g[x[1]])).toFixed(3)}"></i><i class="h" style="--k:${box(x[2](h[x[1]])).toFixed(3)}"></i></u><span>${T`${n1(g[x[1]])} <small>和</small> ${n1(h[x[1]])}`}</span></div>""",
    """<div><b>${LAB[x[0]]}</b><u><i style="--k:${box(x[2](g[x[1]])).toFixed(3)}"></i><i class="h" style="--k:${box(x[2](h[x[1]])).toFixed(3)}"></i></u><span>${T`${n1(g[x[1]])} <small>和</small> ${n1(h[x[1]])}¦两样各是多少，两个数字并排，地方很窄`}</span></div>""")

# ---------- 沉还是浮 ----------
rep("""  const LADDER = [[.948, T('伏特加')], [.998, T('水')], [1.045, T('橙汁')], [1.13, T('咖啡利口酒')], [1.23, T('糖浆')], [1.3, T('红石榴糖浆')]];""",
    """  const LADDER = [[.948, '伏特加', T('伏特加¦沉浮那条线底下的小字，越短越好')], [.998, '水', T('水¦沉浮那条线底下的小字，越短越好')], [1.045, '橙汁', T('橙汁¦沉浮那条线底下的小字，越短越好')], [1.13, '咖啡利口酒', T('咖啡利口酒¦沉浮那条线底下的小字，越短越好')], [1.23, '糖浆', T('糖浆¦沉浮那条线底下的小字，越短越好')], [1.3, '红石榴糖浆', T('红石榴糖浆¦沉浮那条线底下的小字，越短越好')]];""")
rep("""near = LADDER.filter(([v, n]) => n !== g.zh && Math.abs(v - g.density) > .012);""", """near = LADDER.filter(([v, n]) => n !== raw(g) && Math.abs(v - g.density) > .012);""")
rep("""${T`${esc(g.zh)}一毫升重 ${n1(g.density * 1000) / 1000} 克`}"><u></u>${near.map(([v, n]) => `<s style="left:${x(v)}%"><q>${n}</q></s>`).join('')}""",
    """${T`${esc(g.zh)}一毫升重 ${r1(g.density * 1000) / 1000} 克`}"><u></u>${near.map(([v, , n]) => `<s style="left:${x(v)}%"><q>${n}</q></s>`).join('')}""")
rep("""<small>${T`轻，往上浮</small><small>重，往下沉`}</small>""", """<small>${T('轻，往上浮')}</small><small>${T('重，往下沉')}</small>""")

# ---------- 没有它怎么办 ----------
rep("""const NAMES = all.map(g => [g.zh, g.id])""", """const NAMES = all.map(g => [raw(g), g.id])""")
rep("""GRADE = ['', T('最接近'), T('也能顶'), T('换了就是另一杯')];""", """GRADE = ['', T('最接近¦小标，跟在能顶替的那样东西的名字后头'), T('也能顶¦小标，跟在能顶替的那样东西的名字后头'), T('换了就是另一杯¦小标，跟在能顶替的那样东西的名字后头')];""")
rep("""if (d.alt) return d.alt; const s = g.sub || '', x""", """if (d.alt) return d.alt; const s = g.sub0 || g.sub || '', x""")

# ---------- 开了几天 ----------
rep("""day = T`${y > 0 ? y === 1 ? T('明年 ') : T`${e.getFullYear()} 年 ` : ''}${e.getMonth() + 1} 月 ${e.getDate()} 日`; return T`${n ? T`开了 ${n} 天` : T('今天开的')}，${left > 0 ? T`最好在${y > 0 ? '' : ' '}${day}以前${d.solidUse || T('喝完')}` : T('早过了最好喝的时候，倒出来闻一闻再用')}。`; };""",
    """day = Z ? `${y > 0 ? y === 1 ? '明年 ' : `${e.getFullYear()} 年 ` : ''}${e.getMonth() + 1} 月 ${e.getDate()} 日` : YU.day(`${e.getFullYear()}-${e.getMonth() + 1}-${e.getDate()}`, y > 0 ? { year: 'numeric' } : {});
    if (Z) return `${n ? `开了 ${n} 天` : '今天开的'}，${left > 0 ? `最好在${y > 0 ? '' : ' '}${day}以前${d.solidUse || '喝完'}` : '早过了最好喝的时候，倒出来闻一闻再用'}。`;
    return left <= 0 ? T`开了 ${n} 天，早过了最好喝的时候，倒出来闻一闻再用。` : d.solidUse ? n ? T`开了 ${n} 天，最好在 ${day} 以前用完。¦第二个空格子是日子，像三月三号` : T`今天开的，最好在 ${day} 以前用完。¦空格子是日子，像三月三号` : n ? T`开了 ${n} 天，最好在 ${day} 以前喝完。¦第二个空格子是日子，像三月三号` : T`今天开的，最好在 ${day} 以前喝完。¦空格子是日子，像三月三号`; };""")

# ---------- 瓶里还剩多少 ----------
rep("""return l.length ? T`够调 ${l.map(u => T`${cups(v / u.ml)} 杯“${esc(u.zh)}”`).join(T('，或者 '))}` : ''; };""",
    """const [p, q] = l.map(u => [cups(v / u.ml), esc(u.zh)]); return q ? T`够调 ${p[0]} 杯“${p[1]}”，或者 ${q[0]} 杯“${q[1]}”¦半句话，接在“一瓶按多少毫升算，”或“大约还有多少毫升，”后头` : p ? T`够调 ${p[0]} 杯“${p[1]}”¦半句话，接在“一瓶按多少毫升算，”或“大约还有多少毫升，”后头` : ''; };""")
rep("""return k > .995 ? T`一瓶按 ${ml} 毫升算${c ? T`，${c}` : ''}。` : k < .012 ? T('见底了。') : T`大约还有 ${v < 95 ? Math.round(v / 5) * 5 || 5 : Math.round(v / 10) * 10} 毫升${c ? T`，${c}` : T('，不够调一杯了')}。`; };""",
    """const w = v < 95 ? Math.round(v / 5) * 5 || 5 : Math.round(v / 10) * 10; return k > .995 ? c ? T`一瓶按 ${ml} 毫升算，${c}。¦第二个空格子是“够调几杯”那半句` : T`一瓶按 ${ml} 毫升算。` : k < .012 ? T('见底了。') : c ? T`大约还有 ${w} 毫升，${c}。¦第二个空格子是“够调几杯”那半句` : T`大约还有 ${w} 毫升，不够调一杯了。`; };""")
rep("""o.push(n ? T`开了 ${n} 天` : T('今天开的')); } if (k < .995) o.push(k > .85 ? T('差不多还是满的') : k > .6 ? T('还剩一大半') : k > .4 ? T('还剩一半') : k > .15 ? T('还剩一小半') : k > .012 ? T('快见底了') : T('用完了')); return o.length ? T`你家这瓶，${o.join(T('，'))}` : ''; };""",
    """o.push(n ? T`开了 ${n} 天¦半句，接在“你家这瓶，”后头` : T('今天开的¦半句，接在“你家这瓶，”后头')); } if (k < .995) o.push(k > .85 ? T('差不多还是满的¦半句，接在“你家这瓶，”后头') : k > .6 ? T('还剩一大半¦半句，接在“你家这瓶，”后头') : k > .4 ? T('还剩一半¦半句，接在“你家这瓶，”后头') : k > .15 ? T('还剩一小半¦半句，接在“你家这瓶，”后头') : k > .012 ? T('快见底了¦半句，接在“你家这瓶，”后头') : T('用完了¦半句，接在“你家这瓶，”后头')); return o.length ? T`你家这瓶，${o.join(Z ? '，' : ', ')}¦空格子是“开了几天、还剩多少”` : ''; };""")

# ---------- 拿掉它差多少、换成另一样差多少 ----------
rep("""  function without(g, d, a, b) {
    const R = [[T('烈'), a.abv, b.abv, v => v / 45, T(' 度')], [T('甜'), a.sugar, b.sugar, v => Math.sqrt(v / 40), T(' 克')], [T('酸'), a.acid, b.acid, v => Math.sqrt(v / 3), T(' 克')], [T('苦'), a.bitter, b.bitter, v => v / 5, '']].filter""",
    """  const NOUN = { 烈: T('酒劲¦名词，列在“这杯里的……主要靠它”“……差不多”里'), 甜: T('甜¦名词，列在“这杯里的……主要靠它”“……差不多”里'), 酸: T('酸¦名词，列在“这杯里的……主要靠它”“……差不多”里'), 苦: T('苦¦名词，列在“这杯里的……主要靠它”“……差不多”里') }, was = T('原来¦图例，旁边那个是“拿掉某样”或“换成某样”');
  function without(g, d, a, b) {
    const R = [['烈', a.abv, b.abv, v => v / 45], ['甜', a.sugar, b.sugar, v => Math.sqrt(v / 40)], ['酸', a.acid, b.acid, v => Math.sqrt(v / 3)], ['苦', a.bitter, b.bitter, v => v / 5]].filter""")
rep("""L.push(T('酒劲')); if (a.sugar > 1 && less(a.sugar, b.sugar) > .4) L.push(T('甜')); if (a.acid > .1 && less(a.acid, b.acid) > .4) L.push(T('酸')); if (a.bitter - b.bitter > .35) L.push(T('苦'));""",
    """L.push(NOUN.烈); if (a.sugar > 1 && less(a.sugar, b.sugar) > .4) L.push(NOUN.甜); if (a.acid > .1 && less(a.acid, b.acid) > .4) L.push(NOUN.酸); if (a.bitter - b.bitter > .35) L.push(NOUN.苦);""")
rep("""<p><i></i>${T`原来`}<i class="h"></i>${T`拿掉${esc(g.zh)}`}</p>${R.map(x => `<div><b>${x[0]}</b>""", """<p><i></i>${was}<i class="h"></i>${T`拿掉${esc(g.zh)}¦图例，旁边那个是“原来”`}</p>${R.map(x => `<div><b>${LAB[x[0]]}</b>""")
rep("""<span>${T`${n1(x[1])} <small>变</small> ${n1(x[2])}`}</span></div>`).join('')}</div><p>${L.length ? T`“${esc(d.zh)}”里的${L.join(T('、'))}，主要靠它。` : up ? '' : T('光看数字，几乎没变。它管的是香味，得喝到嘴里才知道少了什么。')}${up}</p>`;""",
    """<span>${T`${n1(x[1])} <small>变</small> ${n1(x[2])}¦从多少变成多少，两个数字并排，地方很窄`}</span></div>`).join('')}</div><p>${[L.length ? T`“${esc(d.zh)}”里的${YU.list(L, 1)}，主要靠它。¦第一个空格子是酒名，第二个是“酒劲、甜、酸、苦”里的几样` : up ? '' : T('光看数字，几乎没变。它管的是香味，得喝到嘴里才知道少了什么。'), up].filter(Boolean).join(sp)}</p>`;""")
rep("""    const R = [[T('烈'), a.abv, b.abv, v => v / 45], [T('甜'), a.sugar, b.sugar, v => Math.sqrt(v / 40)], [T('酸'), a.acid, b.acid, v => Math.sqrt(v / 3)], [T('苦'), a.bitter, b.bitter, v => v / 5]].filter""",
    """    const MORE = { 烈: T('更烈¦说一杯酒，跟在“这杯”后头'), 甜: T('更甜¦说一杯酒，跟在“这杯”后头'), 酸: T('更酸¦说一杯酒，跟在“这杯”后头'), 苦: T('更苦¦说一杯酒，跟在“这杯”后头') }, LESS = { 烈: T('没那么烈¦说一杯酒，跟在“这杯”后头'), 甜: T('没那么甜¦说一杯酒，跟在“这杯”后头'), 酸: T('没那么酸¦说一杯酒，跟在“这杯”后头'), 苦: T('没那么苦¦说一杯酒，跟在“这杯”后头') };
    const R = [['烈', a.abv, b.abv, v => v / 45], ['甜', a.sugar, b.sugar, v => Math.sqrt(v / 40)], ['酸', a.acid, b.acid, v => Math.sqrt(v / 3)], ['苦', a.bitter, b.bitter, v => v / 5]].filter""")
rep("""    const t = [up.length && T`更${up.join(T('、更'))}`, down.length && T`没那么${down.join(T('、没那么'))}`].filter(Boolean).join(T('，'));""",
    """    const M = up.map(n => MORE[n]), S = down.map(n => LESS[n]), t = Z ? [M.join('、'), S.join('、')].filter(Boolean).join('，') : YU.list([...M, ...S], 1);""")
rep("""<p><i></i>${T`原来`}<i class="h"></i>${T`换成${esc(h.zh)}`}</p>${R.map(x => `<div><b>${x[0]}</b>""", """<p><i></i>${was}<i class="h"></i>${T`换成${esc(h.zh)}¦图例，旁边那个是“原来”`}</p>${R.map(x => `<div><b>${LAB[x[0]]}</b>""")
rep("""<span>${T`${n1(x[1])} <small>变</small> ${n1(x[2])}`}</span></div>`).join('')}</div><p>${t ? T`这杯${t}${same.length ? T`。${same.join(T('、'))}差不多` : ''}。` : T('光看数字差不多，差在香味。')}</p>`;""",
    """<span>${T`${n1(x[1])} <small>变</small> ${n1(x[2])}¦从多少变成多少，两个数字并排，地方很窄`}</span></div>`).join('')}</div><p>${t ? [T`这杯${t}。¦空格子是“更烈、没那么甜”这样一串`, same.length ? T`${Z ? same.join('、') : YU.list(same.map(n => NOUN[n]), 1)}差不多。¦空格子是“酒劲、甜”这样一串，跟换之前比` : ''].filter(Boolean).join(sp) : T('光看数字差不多，差在香味。')}</p>`;""")

# ---------- 一天别超过多少 ----------
rep("""  /* 一天别超过 15 克酒精，换成这一样是多少毫升；上面写的哪几种喝法，一杯就超了 */""", """  /* 一天别超过多少克酒精，各国说法不一样：中国 15 克（《中国居民膳食指南》）；法国 20 克（Santé publique France：一天最多两个标准杯，一杯 10 克，也别天天喝）；英国 16 克（一周 14 units，一个 unit 8 克，摊到每天）。
     换成这一样是多少毫升；上面写的哪几种喝法，一杯就超了 */
  const LIM = { zh: 15, fr: 20, en: 16 }[YU.lang] || 15;""")
rep("""const ml = Math.floor(15 / (g.abv / 100 * .789) / 5 + .1) * 5, o = (d.drink || []).filter(x => x[2] && grams(x[2].items) > 15.5).map(x => `“${esc(x[0])}”`);
    return T`换成它，大约 ${ml} 毫升${o.length ? T`，上面写的${o.join('')}，${o.length > 1 ? T('哪种都是') : ''}一杯就超了` : ''}。`;""",
    """const ml = Math.floor(LIM / (g.abv / 100 * .789) / 5 + .1) * 5, o = (d.drink || []).filter(x => x[2] && grams(x[2].items) > LIM + .5).map(x => T`“${esc(x[0])}”¦引号里是一种喝法的名字`), l = Z ? o.join('') : YU.list(o, 1);
    return o.length > 1 ? T`换成它，大约 ${ml} 毫升，上面写的${l}，哪种都是一杯就超了。` : o.length ? T`换成它，大约 ${ml} 毫升，上面写的${l}，一杯就超了。` : T`换成它，大约 ${ml} 毫升。`;""")

# ---------- 接着看谁 ----------
rep("""[t, zh] = [['bitter', T('苦')], ['acid', T('酸')], ['sugar', T('甜')]].map(""", """[t, zh] = [['bitter', T('一样苦¦说另一样原料，列在它名字后头')], ['acid', T('一样酸¦说另一样原料，列在它名字后头')], ['sugar', T('一样甜¦说另一样原料，列在它名字后头')]].map(""")
rep("""put(x.id, T`一样${zh}${d > 6 ? g.abv < .5 ? T('，有酒精') : T('，更烈') : d < -6 ? x.abv < .5 ? T('，没有酒') : T('，没那么烈') : ''}`); } }""",
    """put(x.id, [zh, d > 6 ? g.abv < .5 ? T('有酒精¦接在“一样苦，”后头') : T('更烈¦说另一样原料，接在“一样苦，”后头') : d < -6 ? x.abv < .5 ? T('没有酒¦接在“一样苦，”后头') : T('没那么烈¦说另一样原料，接在“一样苦，”后头') : ''].filter(Boolean).join(Z ? '，' : ', ')); } }""")

# ---------- 过敏、忌口 ----------
rep("""  const FOOD = [T('杏仁'), T('核桃'), T('荞麦'), T('芹菜'), T('鱼'), T('大豆'), T('小麦'), T('大麦'), T('芥末'), T('奶')], AVOID""",
    """  const FN = { 杏仁: T('杏仁¦会过敏的东西，接在“里面有”后头'), 核桃: T('核桃¦会过敏的东西，接在“里面有”后头'), 荞麦: T('荞麦¦会过敏的东西，接在“里面有”后头'), 芹菜: T('芹菜¦会过敏的东西，接在“里面有”后头'), 鱼: T('鱼¦会过敏的东西，接在“里面有”后头'), 大豆: T('大豆¦会过敏的东西，接在“里面有”后头'), 小麦: T('小麦¦会过敏的东西，接在“里面有”后头'), 大麦: T('大麦¦会过敏的东西，接在“里面有”后头'), 芥末: T('芥末¦会过敏的东西，接在“里面有”后头'), 奶: T('奶¦会过敏的东西，接在“里面有”后头') };
  /* 介绍里已经说过的就不再说一遍。外文页的介绍是译文，拿这个词的译法去找；单独的一个词，别带冠词 */
  const WD = { 杏仁: T('杏仁¦光一个词，用单数，别带冠词，拿它在介绍里找'), 核桃: T('核桃¦光一个词，用单数，别带冠词，拿它在介绍里找'), 荞麦: T('荞麦¦光一个词，用单数，别带冠词，拿它在介绍里找'), 芹菜: T('芹菜¦光一个词，用单数，别带冠词，拿它在介绍里找'), 鱼: T('鱼¦光一个词，用单数，别带冠词，拿它在介绍里找'), 大豆: T('大豆¦光一个词，用单数，别带冠词，拿它在介绍里找'), 小麦: T('小麦¦光一个词，用单数，别带冠词，拿它在介绍里找'), 大麦: T('大麦¦光一个词，用单数，别带冠词，拿它在介绍里找'), 芥末: T('芥末¦光一个词，用单数，别带冠词，拿它在介绍里找'), 奶: T('奶¦光一个词，用单数，别带冠词，拿它在介绍里找'), 生鸡蛋: T('生鸡蛋¦光一个词，用单数，别带冠词，拿它在介绍里找'), 奎宁: T('奎宁¦光一个词，用单数，别带冠词，拿它在介绍里找'), 西柚: T('西柚¦光一个词，用单数，别带冠词，拿它在介绍里找'), 蜂蜜: T('蜂蜜¦光一个词，用单数，别带冠词，拿它在介绍里找'), 亚硫酸盐: T('亚硫酸盐¦光一个词，用单数，别带冠词，拿它在介绍里找'), 咖啡因: T('咖啡因¦光一个词，用单数，别带冠词，拿它在介绍里找') };
  const told = (t, w) => t.includes(w) || !Z && !!WD[w] && t.toLowerCase().includes(WD[w].toLowerCase());
  const FOOD = Object.keys(FN), AVOID""")
rep("""  const food = l => l.length ? T`里面有${l.join(T('、'))}，对${l.length > 1 ? T('哪样') : T('它')}过敏${l.length > 1 ? T('都') : T('的')}别碰。` : '', wary""",
    """  const food = l => l.length > 1 ? T`里面有${YU.list(l.map(w => FN[w]), 1)}，对哪样过敏都别碰。` : l.length ? T`里面有${FN[l[0]]}，对它过敏的别碰。` : '', wary""")
rep("""...l.map(w => said.includes(w) ? '' : (AVOID[w] || [''])[0])].filter(Boolean).join(''); };""", """...l.map(w => told(said, w) ? '' : (AVOID[w] || [''])[0])].filter(Boolean).join(sp); };""")
rep("""said = [d.flag, d.care].flat().join(''), a = l.map(w => said.includes(w) ? '' : (AVOID[w] || [])[1] || '').filter(Boolean), f = l.filter(w => FOOD.includes(w) && !said.includes(w));""",
    """said = [d.flag, d.care].flat().join(''), a = l.map(w => told(said, w) ? '' : (AVOID[w] || [])[1] || '').filter(Boolean), f = l.filter(w => FOOD.includes(w) && !told(said, w));""")

# ---------- 拼成一页 ----------
rep("""  const CH = [[T('味道'), 'wei'], [T('用法'), 'he tiao chen'], [T('当心'), 'xin'], [T('替换'), 'huan fen zi'], [T('挑选'), 'xuan'], [T('存放'), 'cun'], [T('来历'), 'zuo lai myth leng']], ORDER""",
    """  const CH = [[T('味道¦页签，七个排一行，越短越好'), 'wei'], [T('用法¦页签，七个排一行，越短越好'), 'he tiao chen'], [T('当心¦页签，七个排一行，越短越好'), 'xin'], [T('替换¦页签，七个排一行，越短越好'), 'huan fen zi'], [T('挑选¦页签，七个排一行，越短越好'), 'xuan'], [T('存放¦页签，七个排一行，越短越好'), 'cun'], [T('来历¦页签，七个排一行，越短越好'), 'zuo lai myth leng']], ORDER""")
rep("""[[T('闻'), d.taste[0]], [T('喝'), d.taste[1]], [T('咽下去'), d.taste[2]]]""", """[[T('闻¦左边的小标，右边写闻着什么样'), d.taste[0]], [T('喝¦左边的小标，右边写喝到嘴里什么样'), d.taste[1]], [T('咽下去¦左边的小标，右边写咽下去以后什么样'), d.taste[2]]]""")
rep("""tip((flat ? '' : T('带下划线的，点哪杯，瓶子旁边就换成哪杯。')) + (d.drink.some(x => /毫升/.test(x[1])) ? T('没有量杯，就用喝白酒的一两杯，倒满大约 50 毫升；一汤勺大约 15 毫升。') : '')) : '')""",
    """tip([flat ? '' : T('带下划线的，点哪杯，瓶子旁边就换成哪杯。'), d.drink.some(x => (Z ? /毫升/ : /\\d\\s*[mc]l\\b/i).test(x[1])) ? T('没有量杯，就用喝白酒的一两杯，倒满大约 50 毫升；一汤勺大约 15 毫升。¦换成当地家里有的量具，毫升数跟着改对') : ''].filter(Boolean).join(sp)) : '')""")
rep("""n > 15.5 ? T('一杯就超过 15 克酒精') : n >= 1 && g.abv < .5 ? T('有酒') : ''];""", """n > LIM + .5 ? T`一杯就超过 ${LIM} 克酒精¦小标，跟在喝法名字后头` : n >= 1 && g.abv < .5 ? T('有酒¦小标，跟在喝法名字后头') : ''];""")
rep("""<b>${T`容易出错的地方</b>${esc(d.trap)}`}</p>`""", """<b>${T('容易出错的地方¦小标题，后头接一段话')}</b>${esc(d.trap)}</p>`""")
rep("""`<p>${esc(g.sub.replace(/[。]?$/, T('。')))}</p>`""", """`<p>${esc(Z ? g.sub.replace(/[。]?$/, '。') : full(g.sub))}</p>`""")
rep("""A.some(x => x[1] && x[1] < 3 && !/放|倒/.test(x[2])) ? tip(""", """A.some(x => x[1] && x[1] < 3 && !(Z && /放|倒/.test(x[2]))) ? tip(""")
rep("""kn = d.keepName || [T('没开'), T('开了'), T('坏了')];""", """kn = d.keepName || [T('没开¦左边的小标，右边写没开的瓶子怎么放'), T('开了¦左边的小标，右边写开了以后怎么放'), T('坏了¦左边的小标，右边写坏了是什么样')];""")
rep("""<dl class="sip myth"><dt>${T`常听说`}</dt><dd>${esc(a)}</dd><dt>${T`其实`}</dt><dd>${esc(b)}</dd></dl>""", """<dl class="sip myth"><dt>${T('常听说¦左边的小标，右边是一句听来的话')}</dt><dd>${esc(a)}</dd><dt>${T('其实¦左边的小标，右边是实情')}</dt><dd>${esc(b)}</dd></dl>""")
rep("""`<p>${T`有酒精。${WHO}`}</p><p>${T`《中国居民膳食指南》说，成年人真要喝，一天的酒精也别超过 15 克，也就是一罐啤酒多一点。${daily(g, d)}`}</p>`""",
    """`<p>${[T('有酒精。'), WHO].join(sp)}</p><p>${[T('《中国居民膳食指南》说，成年人真要喝，一天的酒精也别超过 15 克，也就是一罐啤酒多一点。¦各国说法不一样，译文照自己国家的写：法国是一天最多两个标准杯、也别天天喝，英国是一周十四个单位'), daily(g, d)].filter(Boolean).join(sp)}</p>`""")
rep("""`<p>${T`它自己没有酒精，兑成酒就有了。${WHO}`}</p>`""", """`<p>${[T('它自己没有酒精，兑成酒就有了。'), WHO].join(sp)}</p>`""")
rep("""const src = `<p class="fine">${d.src ? T`资料来自 ${d.src.map(([a, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(a)}</a>`).join(T('、'))}${d.on ? T`，${esc(d.on)}核对` : ''}。` : ''}${g.cat === '自己加的' || g.fresh || (X[g.id] || {}).hide === '酒精甜酸苦' ? '' : T`甜和酸是参考数，你手里那${o.brand ? T('瓶') : T('份')}会差一点；苦是我们自己打的分，最高 5 分。`}${o.brand ? T('瓶子是照着真瓶的样子做的，不是厂家的图。') : ''}</p>`;""",
    """const SL = d.src && YU.list(d.src.map(([a, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(a)}</a>`)), src = `<p class="fine">${[d.src ? d.on ? T`资料来自 ${SL}，${esc(d.on)}核对。¦第一个空格子是几个网站的名字，第二个是年月` : T`资料来自 ${SL}。¦空格子是几个网站的名字` : '', g.cat === '自己加的' || g.fresh || (X[g.id] || {}).hide === '酒精甜酸苦' ? '' : o.brand ? T('甜和酸是参考数，你手里那瓶会差一点；苦是我们自己打的分，最高 5 分。') : T('甜和酸是参考数，你手里那份会差一点；苦是我们自己打的分，最高 5 分。'), o.brand ? T('瓶子是照着真瓶的样子做的，不是厂家的图。') : ''].filter(Boolean).join(sp)}</p>`;""")
rep("""aka: [d.aka && T`也叫${d.aka}。`, d.like && T`${d.like}。`].filter(Boolean).join(''), say: d.say && can(d.say[0]) ? d.say : null,""",
    """aka: [d.aka && T`也叫${d.aka}。`, d.like && full(d.like)].filter(Boolean).join(sp), say: d.say && (Z || d.say[0].slice(0, 2) !== YU.lang) && can(d.say[0]) ? d.say : null, /* 本来就是自己国家的话，不用教怎么念 */""")
rep("""<nav class="jump" aria-label="${T`跳到`}">""", """<nav class="jump" aria-label="${T('跳到¦读屏念的，后头是几个页签')}">""")
rep("""<h3>${T`接着看`}</h3>""", """<h3>${T('接着看¦小标题，底下是几样别的原料')}</h3>""")
rep("""  /* 页面上用宋体写的那些字，拿去把网页字体里缺的补上 */
  const serif = () => Object""", """  /* 页面上用宋体写的那些字，拿去把网页字体里缺的补上（只有中文页用得着） */
  const serif = () => !Z ? '' : Object""")
rep(""".join('') + T('闻喝咽下去没开了坏别信这句常听说其实怎么用从哪来顺便一说接着看搞混能放多久有它办倒进水里沉还是浮瓶里还剩多少容易出错的地方拿它调什么味道挑之前') + CH""", """.join('') + '闻喝咽下去没开了坏别信这句常听说其实怎么用从哪来顺便一说接着看搞混能放多久有它办倒进水里沉还是浮瓶里还剩多少容易出错的地方拿它调什么味道挑之前' + CH""")

# 改名工具把导出的 T 也改成了 TX，外头（app.js）认的还是 ABOUT.T
rep("lack: lackSay, TX };", "lack: lackSay, T: TX };")
# 沉浮那句有两样写在小表里（奶油、橄榄油），显示的时候才译
rep("if (X[g.id] && X[g.id].fall) return X[g.id].fall;", "if (X[g.id] && X[g.id].fall) return T(X[g.id].fall);")

# 这几个按钮点来点去的时候 app.js 会重写它们的字，钥匙用同一条，译者只翻一回
rep("""T`把${esc(g.zh)}拿掉，看看差多少`""", """T`把${esc(g.zh)}拿掉，看看差多少¦按钮，空格子是原料名`""")
rep("""T`换到${esc(o.top.zh)}里看看`""", """T`换到${esc(o.top.zh)}里看看¦按钮，空格子是酒名`""")
rep("""T('记错了，去掉')""", """T('记错了，去掉¦按钮，去掉记下的开瓶日期')""")
rep("""T('今天开的，帮我记着')""", """T('今天开的，帮我记着¦按钮，记下开瓶日期')""")

io.open(Y + 'src/js/about.js', 'w', encoding='utf8').write(s)
print('ok', len(s))

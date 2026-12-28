import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
# app2.js（自动套好的）→ app3.js：第一段，开头到吧台、读数、结果页、自由调。一处一处改，原文必须正好出现一次
import sys, io
Y = (_CAO + '/gong3/yu/')
s = io.open(Y + 'zhu-gong/app2.js', encoding='utf8').read()
bad = 0
def rep(a, b, n=1):
    global s, bad
    c = s.count(a)
    if c != n:
        print('!! 出现 %d 次，该是 %d 次：%s' % (c, n, a[:150])); bad += 1; return
    s = s.replace(a, b)

# ---------- 小工具 ----------
rep("""fmt = n => String(Math.round(n * 10) / 10);
""", """fmt = n => Z ? String(Math.round(n * 10) / 10) : YU.num(Math.round(n * 10) / 10);
""")
rep("""(() => {
  const $ = id => document.getElementById(id), {""", """(() => {
  const Z = YU.zh; /* 中文页。外文页的数据在 about.js 开头换成了译文，中文原名在 zh0、sub0、say0、line0 里 */
  const $ = id => document.getElementById(id), {""")
rep("""  const store = { get(k, d)""", """  /* 中文用全角空格隔开的几样，外文用一个点；中文的逗号、句号，外文换成自己的 */
  const SEP = Z ? '　' : ' · ', COMMA = Z ? '，' : ', ', STOP = Z ? '。' : '. ', sp = Z ? '' : ' ', NB = Z ? ' ' : '\\u00a0', full_ = x => Z ? `${x}。` : /[.!?…]$/.test(x) ? x : `${x}.`;
  const zh0 = o => o.zh0 || o.zh, low = x => x.charAt(0).toLowerCase() + x.slice(1);
  /* 分类、口味里头存的是中文，程序要比；显示的时候才译。同一个词别处还有别的意思（“糖浆”也是一样原料的名字，“气泡”也是一种口味），所以分类单独写一份 */
  const CATN = { 基酒: T('基酒¦原料分类'), 利口酒: T('利口酒¦原料分类'), 葡萄酒和清酒: T('葡萄酒和清酒¦原料分类'), 苦精: T('苦精¦原料分类'), 果汁: T('果汁¦原料分类'), 糖浆: T('糖浆¦原料分类'), 气泡: T('气泡¦原料分类，苏打水、汤力水、可乐这些带汽的'), 其他: T('其他¦原料分类'), 自己加的: T('自己加的¦原料分类，用的人自己加进来的') };
  const catN = c => CATN[c] || T(c), tasteN = t => t === '气泡' ? T('气泡¦口味，说一杯酒是带汽的') : T(t), tastes = l => Z ? l.join('、') : l.map((t, i) => i ? low(tasteN(t)) : tasteN(t)).join(', ');
  /* 重音不重音、大写小写都当一样：搜索、比两个名字是不是同一个 */
  const fold = x => Z ? x.toLowerCase() : x.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/[‘’]/g, "'");
  /* 外文页搜东西时多认的叫法：牌子名、别国的写法。中文的别名在数据里（ALIAS） */
  const ALSO = Z ? {} : { triple: 'Cointreau', orangecur: 'Grand Marnier Cointreau', kahlua: 'Kahlúa Tia Maria', elder: 'St-Germain Saint-Germain', dvermouth: 'Noilly Prat', svermouth: 'vermouth rosso', bourbon: 'whisky', rye: 'whisky', scotch: 'whisky whiskey', islay: 'whisky whiskey scotch', malt: 'whisky whiskey scotch', jwhisky: 'whiskey', newmake: 'whisky whiskey', cognac: 'brandy', pisco: 'brandy', grappa: 'brandy', calvados: 'brandy', prosecco: 'sparkling wine', champagne: 'sparkling wine', soda: 'club soda seltzer sparkling water', sprite: 'Sprite 7Up', cola: 'Coca-Cola Coke Pepsi', tonic: 'Schweppes', syrup: 'sugar syrup', rich: 'sugar syrup', espresso: 'coffee', lager: 'beer', cream: 'heavy cream' };
  const enOf = d => !d.en || !Z && fold(d.en) === fold(d.zh) ? '' : d.en; /* 名字底下那行外文名：外文页里跟名字一样就不写第二遍 */
  const noBr = x => x.replace(Z ? /（.*）/ : /\\s*\\(.*\\)/, ''); /* 去掉用量后头括号里那截 */
  const store = { get(k, d)""")
rep("""cat: T('自己加的'), sugar""", """cat: '自己加的', sugar""")
rep("""T`约 ${Math.round(s.abv)} 度`; }, quarter""", """T`约 ${Math.round(s.abv)} 度¦酒精度`; }, quarter""")
rep("""  const amt = (i, u = unit) => i.say || amount(i.ml, i.about, i.id, u), amount = (ml, about, id, u = unit) => { const p = about ? T('约 ') : ''; if (BIT.has(id) && ml <= 3) return T`${Math.max(1, Math.round(ml))} 甩（约 ${fmt(ml)} ml）`; return u === 'oz' ? ml < 6 ? T`${p}${quarter(ml / 5)} 吧勺` : `${p}${quarter(ml / 30)} oz` : `${p}${fmt(ml)} ml`; };""",
    """  const amt = (i, u = unit) => i.say || amount(i.ml, i.about, i.id, u), amount = (ml, about, id, u = unit) => {
    if (BIT.has(id) && ml <= 3) return T`${Math.max(1, Math.round(ml))} 甩（约 ${fmt(ml)} ml）¦用量，括号照样留着`; if (u === 'oz' && ml < 6) return about ? T`约 ${quarter(ml / 5)} 吧勺¦用量，空格子是一、一又二分之一这样的数` : T`${quarter(ml / 5)} 吧勺¦用量，空格子是一、一又二分之一这样的数`;
    const q = u === 'oz' ? `${quarter(ml / 30)}${NB}oz` : `${fmt(ml)}${NB}ml`; return about ? T`约 ${q}¦用量，空格子是几毫升` : q; };""")
rep("""z.textContent = T('口');""", """z.textContent = Z ? '口' : 'M';""")

# ---------- 首页 ----------
rep("""$('iName').textContent = d.zh; $('iEn').textContent = d.en || ''; $('iLine').textContent = d.line || ''; $('iFacts').innerHTML = `${T`${esc(d.taste.slice(0, 4).join(T('、')))}`}　<span>${abvText(d)}</span><span class="n">　${T`${i + 1}/${deck.length}`}</span>`;""",
    """$('iName').textContent = d.zh; $('iEn').textContent = enOf(d); if (!Z) $('iEn').hidden = !enOf(d); $('iLine').textContent = d.line || ''; $('iFacts').innerHTML = `${esc(tastes(d.taste.slice(0, Z || W >= 376 ? 4 : 3)))}${SEP}<span>${abvText(d)}</span><span class="n">${SEP}${i + 1}/${deck.length}</span>`;""")
rep("""if (h >= 4 && h < 17) $('hDay').textContent = T('今天'); }""", """if (h >= 4 && h < 17) Z ? $('hDay').textContent = '今天' : $('hTitle').innerHTML = T('今天，<br>调一杯。¦首页大标题，两行，白天用这句'); }""")
rep("""T`${d.zh}，第 ${i + 1} 杯，共 ${deck.length} 杯。左右滑动或按方向键换一杯`""", """T`${d.zh}，第 ${i + 1} 杯，共 ${deck.length} 杯。左右滑动或按方向键换一杯¦读屏念的`""")

# ---------- 吧台：每一步的标题、提示、按钮 ----------
rep("""  const VES = () => ({ shake: T('摇壶'), stir: T('调酒杯'), blend: T('搅拌机') })[D.how] || T('杯子'), heavy = g => g.density > 1.1, isB = g => BIT.has(g.id);""",
    """  const VES = (a, b, c) => D.how === 'stir' ? b : D.how === 'blend' ? c : a, heavy = g => g.density > 1.1, isB = g => BIT.has(g.id), spray = i => (i.say0 || i.say || '')[0] === '喷'; /* VES：摇壶、调酒杯、搅拌机，三句里挑一句 */""")
rep("""    pour: s => [`${ADD.has(s.g.id) ? T('加') : T('倒')}${s.g.zh}`, s.soft ? (heavy(s.g) ? T('慢慢倒，它会自己沉下去，别搅') : T('慢慢铺在上面，别冲散了')) : s.on === 'work' ? T`按住画面，先倒进${VES()}，松手就停` : T('按住画面倒酒，松手就停'), T('按住倒')],
    dash: s => (s.i.say || '')[0] === '喷' ? [T`喷${s.g.zh}`, T('点一下，在杯壁上喷一层'), T('喷一下')] : isB(s.g) ? [T`甩${s.g.zh}`, T('瓶口朝下，点一下甩一下'), T('甩一下')] : [T`滴${s.g.zh}`, T('点一下，滴一下'), T('滴一下')],
    ice: s => s.size < 1 ? [T('加碎冰'), T('点一下撒一把，按住连着撒'), T('撒一把')] : [s.size > 2 ? T('放一块大冰') : s.on === 'work' ? T`往${VES()}里加冰` : T('加冰'), s.n > 1 ? T('点一下掉一块，按住连着掉') : T('点一下放进去'), s.n > 1 ? T('加一块') : T('放冰')],
    stir: s => [T('搅拌'), s.light ? T('在杯子上画圈，轻轻几下就够') : T('在杯子上画圈，搅到冰透'), T('按住搅')], shake: () => [T('摇'), T('抓住摇壶上下甩，越快越冰'), T('按住摇')], blend: () => [T('打成冰沙'), T('按住别松，打到没有冰碴'), T('按住打')],
    strain: () => D.how === 'blend' ? [T('倒进杯子'), T('按住往外倒，冰沙全倒出来'), T('按住倒')] : [T('滤进杯子'), T`按住往外倒，冰留在${D.how === 'stir' ? T('调酒杯里') : T('壶里')}`, T('按住倒')],
    muddle: () => [T`捣压${D.muddle[1]}`, 'mint basil'.includes(D.muddle[0]) ? T('轻轻压几下出香味，别捣烂') : T('压几下，把味道挤出来'), T('压一下')], rim: s => [T`蘸${s.name}边`, T('沿着杯口画圈，蘸半圈就好'), T('按住蘸')], garnish: s => [`${s.g === 'nutmeg' ? T('撒') : T('放')}${GARN[s.g]}`, T('点一下放上去'), T('放上去')],""",
    """    pour: s => [ADD.has(s.g.id) ? T`加${s.g.zh}¦步骤标题，空格子是原料名` : T`倒${s.g.zh}¦步骤标题，空格子是原料名`, s.soft ? (heavy(s.g) ? T('慢慢倒，它会自己沉下去，别搅') : T('慢慢铺在上面，别冲散了')) : s.on === 'work' ? VES(T('按住画面，先倒进摇壶，松手就停'), T('按住画面，先倒进调酒杯，松手就停'), T('按住画面，先倒进搅拌机，松手就停')) : T('按住画面倒酒，松手就停'), T('按住倒')],
    dash: s => spray(s.i) ? [T`喷${s.g.zh}¦步骤标题，空格子是原料名`, T('点一下，在杯壁上喷一层'), T('喷一下')] : isB(s.g) ? [T`甩${s.g.zh}¦步骤标题，空格子是一种苦精`, T('瓶口朝下，点一下甩一下'), T('甩一下')] : [T`滴${s.g.zh}¦步骤标题，空格子是原料名`, T('点一下，滴一下'), T('滴一下')],
    ice: s => s.size < 1 ? [T('加碎冰¦步骤标题'), T('点一下撒一把，按住连着撒'), T('撒一把')] : [s.size > 2 ? T('放一块大冰¦步骤标题') : s.on === 'work' ? VES(T('往摇壶里加冰¦步骤标题'), T('往调酒杯里加冰¦步骤标题'), T('往搅拌机里加冰¦步骤标题')) : T('加冰¦步骤标题'), s.n > 1 ? T('点一下掉一块，按住连着掉') : T('点一下放进去'), s.n > 1 ? T('加一块') : T('放冰')],
    stir: s => [T('搅拌¦步骤标题'), s.light ? T('在杯子上画圈，轻轻几下就够') : T('在杯子上画圈，搅到冰透'), T('按住搅')], shake: () => [T('摇¦步骤标题'), T('抓住摇壶上下甩，越快越冰'), T('按住摇')], blend: () => [T('打成冰沙¦步骤标题'), T('按住别松，打到没有冰碴'), T('按住打')],
    strain: () => D.how === 'blend' ? [T('倒进杯子¦步骤标题'), T('按住往外倒，冰沙全倒出来'), T('按住倒')] : [T('滤进杯子¦步骤标题'), D.how === 'stir' ? T('按住往外倒，冰留在调酒杯里') : T('按住往外倒，冰留在壶里'), T('按住倒')],
    muddle: () => [T`捣压${D.muddle[1]}¦步骤标题，空格子是薄荷、青柠、生姜这些`, 'mint basil'.includes(D.muddle[0]) ? T('轻轻压几下出香味，别捣烂') : T('压几下，把味道挤出来'), T('压一下')], rim: s => [T`蘸${T(s.name)}边¦步骤标题，空格子是盐、紫苏盐、可可粉`, T('沿着杯口画圈，蘸半圈就好'), T('按住蘸')], garnish: s => [s.g === 'nutmeg' ? T`撒${GARN[s.g]}¦步骤标题，空格子是肉豆蔻粉` : T`放${GARN[s.g]}¦步骤标题，空格子是装饰，像橙片、樱桃`, T('点一下放上去'), T('放上去')],""")
rep("""document.title = T`调一杯${d.zh}`;""", """document.title = T`调一杯${d.zh}¦浏览器标签上的字`;""")
rep("""esc(s.i ? amt(s.i, 'ml').replace(/（.*）/, '') : s.t === 'ice' && s.size >= 1 && s.n > 1 ? T`${s.n} 块` : '')""", """esc(s.i ? noBr(amt(s.i, 'ml')) : s.t === 'ice' && s.size >= 1 && s.n > 1 ? T`${s.n} 块¦几块冰` : '')""")
rep("""$('sTitle').style.setProperty('--n', [...t].length);""", """$('sTitle').style.setProperty('--n', Z ? [...t].length : titleW(t));""")
rep("""$('say').textContent = T`${t}${cur.t === 'pour' ? T` ${fmt(cur.ml)} 毫升` : ''}，${h}`;""", """$('say').textContent = cur.t === 'pour' ? T`${t} ${fmt(cur.ml)} 毫升，${h}¦读屏念的：这一步的标题、多少毫升、怎么做` : `${t}${COMMA}${h}`;""")
rep("""T('全放好') : T('替我来')""", """T('全放好¦按钮，一下子全放进去') : T('替我来¦按钮，这一步让程序代劳')""")
rep("""$('sTip').textContent = T`${['stir', 'shake', 'rim'].includes(cur.t) ? T('按住空格键也行') : T('按住画面或空格键也行')}，回车跳过`;""", """$('sTip').textContent = ['stir', 'shake', 'rim'].includes(cur.t) ? T('按住空格键也行，回车跳过') : T('按住画面或空格键也行，回车跳过');""")
rep("""T`${g.zh} ${Math.round(serve.liq.parts[g.id] || 0)} 毫升，杯里共 ${Math.round(serve.liq.vol)} 毫升`""", """T`${g.zh} ${Math.round(serve.liq.parts[g.id] || 0)} 毫升，杯里共 ${Math.round(serve.liq.vol)} 毫升¦读屏念的，第一个空格子是原料名`""")
rep("""T`做到 ${$('sRead').textContent.replace('/ ', T('，共 '))}`""", """T`做到 ${$('sRead').textContent.replace('/ ', Z ? '，共 ' : ' / ')}¦读屏念的，空格子是几分之几或百分之几`""")
rep("""toast(T('满了'));""", """toast(T('满了¦杯子满了'));""")
rep("""const n = g.zh.slice(0, 6), H2 = 230;""", """const n = g.zh.slice(0, Z ? 6 : 22), H2 = 230;""")

# ---------- 读数 ----------
rep("""txt = `${s.k}<small>/ ${s.n} ${isB(s.g) || (s.i.say || '')[0] === '喷' ? T('下') : T('滴')}</small>`; p = s.k / s.n; }""", """txt = isB(s.g) || spray(s.i) ? T`${s.k}<small>/ ${s.n} 下</small>¦大号读数，甩了几下、共几下` : T`${s.k}<small>/ ${s.n} 滴</small>¦大号读数，滴了几滴、共几滴`; p = s.k / s.n; }""")
rep("""txt = `${T`${s.k}<small>/ 5 下</small>`}`; p""", """txt = T`${s.k}<small>/ 5 下</small>¦大号读数，压了几下、共五下`; p""")

# ---------- 结果页 ----------
rep("""  const EFFECT = (g, more) => g.id === 'water' ? (more ? T('会偏淡') : T('会偏浓')) : g.acid > 3 ? (more ? T('会更酸') : T('酸度不够')) : g.cat === '糖浆' ? (more ? T('会偏甜') : T('会不够甜')) : g.bitter >= 2.5 ? (more ? T('会更苦') : T('苦味不够')) : g.fizz ? (more ? T('会偏淡') : T('气泡不够')) : g.abv >= 30 ? (more ? T('会更冲') : T('酒味偏淡')) : (more ? T('味道会偏重') : T('味道会偏轻'));""",
    """  const EFFECT = (g, more) => g.id === 'water' ? (more ? T('会偏淡¦说整杯酒，接在“某样多了几毫升，”后头') : T('会偏浓¦说整杯酒，接在“某样少了几毫升，”后头')) : g.acid > 3 ? (more ? T('会更酸¦说整杯酒，接在“某样多了几毫升，”后头') : T('酸度不够¦说整杯酒，接在“某样少了几毫升，”后头')) : g.cat === '糖浆' ? (more ? T('会偏甜¦说整杯酒，接在“某样多了几毫升，”后头') : T('会不够甜¦说整杯酒，接在“某样少了几毫升，”后头')) : g.bitter >= 2.5 ? (more ? T('会更苦¦说整杯酒，接在“某样多了几毫升，”后头') : T('苦味不够¦说整杯酒，接在“某样少了几毫升，”后头')) : g.fizz ? (more ? T('会偏淡¦说整杯酒，接在“某样多了几毫升，”后头') : T('气泡不够¦说整杯酒，接在“某样少了几毫升，”后头')) : g.abv >= 30 ? (more ? T('会更冲¦说整杯酒，接在“某样多了几毫升，”后头') : T('酒味偏淡¦说整杯酒，接在“某样少了几毫升，”后头')) : (more ? T('味道会偏重¦说整杯酒，接在“某样多了几毫升，”后头') : T('味道会偏轻¦说整杯酒，接在“某样少了几毫升，”后头'));""")
rep("""row(T('相近的'), k.near)}${row(T('再进一步'), k.up)}""", """row(T('相近的¦左边的小标，右边是几杯差不多的酒'), k.near)}${row(T('再进一步¦左边的小标，右边是几杯步骤更多的酒'), k.up)}""")
rep("""const say = demo ? T('看会了吧，换你来倒') : `${worst.p < .07 ? T('倒得都很准') : T`${worst.g.zh}${worst.e > 0 ? T('多') : T('少')}了 ${fmt(Math.abs(worst.e))} ml，${EFFECT(worst.g, worst.e > 0)}`}${rec && score > rec ? T`。比上次高了 ${score - rec} 分` : ''}`;""",
    """const say = demo ? T('看会了吧，换你来倒') : [worst.p < .07 ? T('倒得都很准') : worst.e > 0 ? T`${worst.g.zh}多了 ${fmt(Math.abs(worst.e))} ml，${EFFECT(worst.g, true)}¦空格子是原料名、毫升数、“会更酸”这样半句` : T`${worst.g.zh}少了 ${fmt(Math.abs(worst.e))} ml，${EFFECT(worst.g, false)}¦空格子是原料名、毫升数、“酸度不够”这样半句`, rec && score > rec ? T`比上次高了 ${score - rec} 分` : ''].filter(Boolean).join(STOP);""")
rep("""<h2>${T`${esc(D.zh)}好了`}</h2>${D.en ? `<p class="en">${esc(D.en)}</p>` : ''}</div>""", """<h2>${T`${esc(D.zh)}好了¦结果页的大标题，空格子是酒名`}</h2>${enOf(D) ? `<p class="en">${esc(D.en)}</p>` : ''}</div>""")
rep("""${demo ? T('示范') : score}</b>""", """${demo ? T('示范¦大号字，这一杯是程序替人倒的，不打分') : score}</b>""")
rep("""${x.auto && !demo ? T('代倒 ') : ''}${fmt(x.ml)} / ${fmt(x.want)} ml</span>""", """${x.auto && !demo ? T('代倒¦小字，写在数字前头：这一样是程序替人倒的') + ' ' : ''}${fmt(x.ml)} / ${fmt(x.want)}${NB}ml</span>""")
rep("""${sp.abv < .5 ? T('这杯没有酒精') : T`酒精度约 ${Math.round(sp.abv)} 度，含酒精约 ${fmt(sp.g)} 克${wet ? T('，已经算上化冰的水') : ''}`}</p>""", """${has.abv < .5 ? T('这杯没有酒精') : wet ? T`酒精度约 ${Math.round(has.abv)} 度，含酒精约 ${fmt(has.g)} 克，已经算上化冰的水` : T`酒精度约 ${Math.round(has.abv)} 度，含酒精约 ${fmt(has.g)} 克`}</p>""")
rep("""    const sp = spec({ ...D, items: log.map""", """    const has = spec({ ...D, items: log.map""")
rep("""${T`自己倒一次`}</button>`""", """${T('自己倒一次')}</button>`""")
rep("""${T`重调`}</button>`}</div>""", """${T('重调¦按钮，这杯再来一遍')}</button>`}</div>""")
rep("""${T`接着试：${esc(nx.zh)}`}""", """${T`接着试：${esc(nx.zh)}¦按钮，空格子是下一杯的酒名`}""")
rep("""$('say').textContent = T`${D.zh}好了，${demo ? '' : score + T(' 分，')}${say}`;""", """$('say').textContent = demo ? T`${D.zh}好了，${say}¦读屏念的` : T`${D.zh}好了，${score} 分，${say}¦读屏念的`;""")

# ---------- 自由调 ----------
rep("""zh: T('自由调'), items: []""", """zh: T('自由调¦吧台顶上的名字'), items: []""")
rep("""undo = [], fCat = T('基酒'), glassI""", """undo = [], fCat = '基酒', glassI""")
rep("""document.title = T('自由调'); $('bName').textContent = T('自由调');""", """document.title = $('bName').textContent = T('自由调¦吧台顶上的名字');""")
rep("""  const brkName = g => { if (!BRK[g.id]) return esc(g.zh);""", """  const brkName = g => { if (!Z || !BRK[g.id]) return esc(g.zh);""")
rep("""  const two = g => { const k = BRK[g.id],""", """  const two = g => { const k = Z && BRK[g.id],""")
rep("""cats = [...CATS, ...(Object.keys(APP.custom).length ? [T('自己加的')] : [])], L = allIng()""", """cats = KINDS(), L = allIng()""")
rep("""data-c="${esc(c)}"${lay === 'p' && c === '葡萄酒和清酒' ? ` ${T`aria-label="${c}">葡萄酒`}` : `>${esc(c)}`}</button>`).join('');""", """data-c="${esc(c)}"${lay === 'p' && c === '葡萄酒和清酒' ? ` aria-label="${esc(catN(c))}">${T('葡萄酒¦酒架上的一类，葡萄酒和清酒，手机上窄，写短的')}` : `>${esc(catN(c))}`}</button>`).join('');""")
rep("""${lay ? ` aria-label="${esc(i.zh)}"` : ''}><i></i>${lay && !(lay === 'p' && W >= 600) ? `<span>${brkName(i)}</span>` : esc(i.zh)}</button>`).join('');""", """${lay ? ` aria-label="${esc(i.zh)}"` : ''}><i></i>${lay && !(lay === 'p' && W >= 600) ? `<span${Z ? '' : ` style="--w:${word(i.zh)}"`}>${brkName(i)}</span>` : esc(i.zh)}</button>`).join('');""")
rep("""$('fAll').textContent = T`全部 ${L.length}`;""", """$('fAll').textContent = T`全部 ${L.length}¦按钮，这一类共几样`;""")
rep("""$('say').textContent = T('拿起') + g.zh;""", """$('say').textContent = T`拿起${g.zh}¦读屏念的`;""")
rep("""    let c0 = fCat; const cats = [...CATS, ...(Object.keys(APP.custom).length ? [T('自己加的')] : [])];
    sheet(`<h2>${T`全部原料<small>${allIng().length} 样</small>`}</h2><div class="all"><div role="tablist" aria-label="${T`原料分类`}" aria-orientation="vertical"></div><div role="listbox" aria-label="${T`原料`}"></div></div>`);""",
    """    let c0 = fCat; const cats = KINDS();
    sheet(`<h2>${T`全部原料<small>${allIng().length} 样</small>`}</h2><div class="all"><div role="tablist" aria-label="${T('原料分类')}" aria-orientation="vertical"></div><div role="listbox" aria-label="${T('原料')}"></div></div>`);""")
rep("""<span>${c === '葡萄酒和清酒' ? `${T`葡萄酒<br>和清酒`}` : esc(c)}</span></button>`).join('');""", """<span>${Z && c === '葡萄酒和清酒' ? '葡萄酒<br>和清酒' : esc(catN(c))}</span></button>`).join('');""")
rep("""<small>${i.abv ? T`${fmt(i.abv)} 度` : ''}</small></button>`).join(''); L.scrollTop = 0;""", """<small>${i.abv ? T`${fmt(i.abv)} 度¦酒精度，写在原料名底下或后头` : ''}</small></button>`).join(''); L.scrollTop = 0;""")
rep("""T('刚倒了一样，再加点别的') : T`现在还是纯${ing(d.items[0].id).zh}，再加点别的`; if (n.c > .97 && !lack && !more) return T`这就是${n.d.zh}`;""", """T('刚倒了一样，再加点别的') : T`现在还是纯${ing(d.items[0].id).zh}，再加点别的¦空格子是原料名`; if (n.c > .97 && !lack && !more) return T`这就是${n.d.zh}¦空格子是酒名`;""")
rep("""return lack ? T`有点像${n.d.zh}，还差${ing(lack.id).zh}` : T`有 ${like}% 像${n.d.zh}`;""", """return lack ? T`有点像${n.d.zh}，还差${ing(lack.id).zh}¦第一个空格子是酒名，第二个是原料名` : T`有 ${like}% 像${n.d.zh}¦第二个空格子是酒名`;""")
rep("""  const KEEP = [T('摇壶'), T('调酒杯'), T('搅拌机'), T('沉下去'), T('柠檬会结块'), T('别这么放'), T('盖子已经飞了')]; let zhRe;
  const clauses = (t, per, max) => {
""", """  const KEEP = ['摇壶', '调酒杯', '搅拌机', '沉下去', '柠檬会结块', '别这么放', '盖子已经飞了']; let zhRe; /* 只管中文，外文按词折行就行 */
  const clauses = (t, per, max) => {
    if (!Z) return esc(t);
""")
rep(""": `${T`${n}<small>ml　${esc(g.zh)}</small>`}`); $('fRead')""", """: `${n}<small>ml${SEP}${esc(g.zh)}</small>`); $('fRead')""")
rep("""  const noSub = ({ sub: s }) => !s ? T('自己加的原料') : s.startsWith('自己做') ? s : s.startsWith('家里') ? T`用${s}就行` : T`家里没有的话：${s}`;""",
    """  const noSub = ({ sub: s, sub0: r = s }) => !s ? T('自己加的原料') : r.startsWith('自己做') ? s : r.startsWith('家里') ? T`用${s}就行¦空格子像“家里的普通酱油”` : T`家里没有的话：${s}¦空格子是拿什么顶替`;""")
rep("""deg = s && (s.abv < .5 ? T('无酒精') : T`约 ${Math.round(s.abv)} 度`), hand = `${esc(g.zh)}${g.abv ? T`，${fmt(g.abv)} 度` : ''}`;""", """deg = s && (s.abv < .5 ? T('无酒精') : T`约 ${Math.round(s.abv)} 度¦酒精度`), hand = g.abv ? T`${esc(g.zh)}，${fmt(g.abv)} 度¦手里拿的这瓶：原料名和酒精度` : esc(g.zh);""")
rep("""relay.s && z[0] !== '<' && t.length > per * 2 ? '' : `<p>${W < 375 ? '' : T`${d.items.length} 样 · `}${Math.round(v)} ml · ${deg}</p>`}` : `<b>${T`选一瓶，按住倒`}</b><p>${hand}</p>`); }""", """relay.s && z[0] !== '<' && t.length > per * (Z ? 2 : 4) ? '' : `<p>${W < (Z ? 375 : 600) ? '' : T`${d.items.length} 样¦放了几样原料` + ' · '}${Math.round(v)}${NB}ml · ${deg}</p>`}` : `<b>${T('选一瓶，按住倒')}</b><p>${hand}</p>`); }""")
rep("""<p>${hand}<span>${T`。${esc(noSub(g))}`}</span></p>`);""", """<p>${hand}<span>${STOP}${esc(noSub(g))}</span></p>`);""")
rep("""T`杯里共 ${Math.round(v)} ml，${deg}`""", """T`杯里共 ${Math.round(v)} ml，${deg}¦第二个空格子是“约多少度”或“无酒精”`""")
rep("""<p>${T`${d.items.slice(-4).map((i, k, L) => `<span>${esc(ing(i.id).zh)} ${Math.round(i.ml)}${k === L.length - 1 ? ' ml' : ''}</span>`).join(T('　'))}`}　<span>${deg}</span></p>` : `<b>${T`选一瓶，按住倒`}</b><p>${T`${hand}。${esc(noSub(g))}`}</p>`);""", """<p>${d.items.slice(-4).map((i, k, L) => `<span>${esc(ing(i.id).zh)} ${Math.round(i.ml)}${k === L.length - 1 ? ' ml' : ''}</span>`).join(SEP)}${SEP}<span>${deg}</span></p>` : `<b>${T('选一瓶，按住倒')}</b><p>${hand}${STOP}${esc(noSub(g))}</p>`);""")
rep("""T`${serve.g.zh}小，洒了 ${Math.round(lost)} ml` : o.ice.length > serve.ice.length ? T`${serve.g.zh}窄，冰只留了 ${serve.ice.length} 块` : serve.g.zh);""", """T`${serve.g.zh}小，洒了 ${Math.round(lost)} ml¦空格子是杯子名和毫升数` : o.ice.length > serve.ice.length ? T`${serve.g.zh}窄，冰只留了 ${serve.ice.length} 块¦第一个空格子是杯子名` : serve.g.zh);""")
rep("""{ ice: T`杯里 ${serve.ice.length} 块冰`, stir: did.stir ? T`搅了 ${did.stir} 次` : T('先倒点酒'), shake: did.shake ? T`摇了 ${did.shake} 次` : T('先倒点酒'), undo: T`撤回了，杯里 ${Math.round(serve.liq.vol)} 毫升，${serve.ice.length} 块冰`, clear: T('倒掉了，杯子空了') }[t];""", """{ ice: T`杯里 ${serve.ice.length} 块冰¦读屏念的`, stir: did.stir ? T`搅了 ${did.stir} 次¦读屏念的` : T('先倒点酒'), shake: did.shake ? T`摇了 ${did.shake} 次¦读屏念的` : T('先倒点酒'), undo: T`撤回了，杯里 ${Math.round(serve.liq.vol)} 毫升，${serve.ice.length} 块冰¦读屏念的`, clear: T('倒掉了，杯子空了') }[t];""")
rep("""o.push(T('酸')); if (s.sugar / s.ml > .06) o.push(T('甜')); if (s.bitter > 1.2) o.push(T('苦')); if (s.abv > 22) o.push(T('烈')); if (h(i => i.fizz)) o.push(T('气泡')); if (h(i => i.cat === '果汁')) o.push(T('果香')); return o.length ? o : [T('清爽')]; };""", """o.push('酸'); if (s.sugar / s.ml > .06) o.push('甜'); if (s.bitter > 1.2) o.push('苦'); if (s.abv > 22) o.push('烈'); if (h(i => i.fizz)) o.push('气泡'); if (h(i => i.cat === '果汁')) o.push('果香'); return o.length ? o : ['清爽']; };""")
# 外文标题有多宽、名字里最长的那个词有几个字母
rep("""  /* 每一步的提示也这样断。老排法是整行宽，照旧 */""", """  /* 外文的步骤标题：两行里长的那一行大约合几个汉字宽，样式里照它定字号。word：名字里最长的词几个字母，酒架上的字号照它缩 */
  const titleW = t => { const w = t.split(' '), len = t.length; let a = 0, best = len; if (len > 15) for (const x of w) { a += x.length + 1; best = Math.min(best, Math.max(a - 1, len - a)); } return Math.max(5, best * .46).toFixed(1); }, word = t => Math.max(...t.split(/[\\s-]+/).map(x => x.length));
  /* 每一步的提示也这样断。老排法是整行宽，照旧 */""")

if bad: sys.exit(1)
io.open(Y + 'zhu-gong/app3.js', 'w', encoding='utf8').write(s)
print('ok', len(s))

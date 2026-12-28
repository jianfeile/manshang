import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
# app3.js → app4.js：第二段，配方、酒柜、写配方、分享码、海报、酒单、格子柜
import sys, io
Y = (_CAO + '/gong3/yu/')
s = io.open(Y + 'zhu-gong/app3.js', encoding='utf8').read()
bad = 0
def rep(a, b, n=1):
    global s, bad
    c = s.count(a)
    if c != n:
        print('!! 出现 %d 次，该是 %d 次：%s' % (c, n, a[:150])); bad += 1; return
    s = s.replace(a, b)

# ---------- 配方的步骤 ----------
rep("""extras = d => [...(d.add || []), d.rim && [d.rim, T('蘸杯口')], d.salt && [T('盐'), T('一小撮')]].filter(Boolean);""",
    """extras = d => [...(d.add || []), d.rim && [T(d.rim), T('蘸杯口¦配方表里写在用量那一栏')], d.salt && [T('盐¦配方表里的一样料'), T('一小撮¦配方表里写在用量那一栏')]].filter(Boolean);""")
rep("""  const NUT = { orgeat: T('杏仁'), falernum: T('杏仁'), walnut: T('核桃'), buckw: T('荞麦'), bloodymix: T('鱼（伍斯特酱里有鳀鱼）、大豆、麸质（小麦、大麦）、芥末') };""",
    """  const NUT = { orgeat: T('杏仁¦接在“含”后头，过敏提醒'), falernum: T('杏仁¦接在“含”后头，过敏提醒'), walnut: T('核桃¦接在“含”后头，过敏提醒'), buckw: T('荞麦¦接在“含”后头，过敏提醒'), bloodymix: T('鱼（伍斯特酱里有鳀鱼）、大豆、麸质（小麦、大麦）、芥末¦接在“含”后头，过敏提醒') };""")
rep("""G = E.G[d.glass].zh, zh = i => ingOf(d, i.id).zh, join = l => l.map(zh).join(T('、')), top""", """G = E.G[d.glass].zh, zh = i => ingOf(d, i.id).zh, join = l => YU.list(l.map(zh), 1), top""")
rep("""iceT = d.crushed ? T('碎冰') : T('冰块'), few = d.big ? T('一块大冰') : d.crushed ? '' : ['', T('一块冰'), T('两块冰')][d.ice] || '', mud = d.muddle && T`${d.muddle[1]}（${d.muddle[2]}）`, o = [];""",
    """few = d.big ? 3 : d.crushed ? 0 : d.ice < 3 ? d.ice : 0, mud = d.muddle, add = d.add && YU.list(d.add.map(x => x[0]), 1), o = []; /* few：1 一块冰、2 两块冰、3 一块大冰、0 装满 */""")
rep("""o.push(T`含${nut.join(T('、'))}，对它过敏的人别喝`);""", """o.push(T`含${YU.list(nut, 1)}，对它过敏的人别喝¦空格子是“杏仁”“核桃”这些`);""")
rep("""o.push(T`先把${G}放进冷冻室冰几分钟`); if (d.rim) o.push(T`杯口用青柠擦半圈，蘸上${d.rim}`);""", """o.push(T`先把${G}放进冷冻室冰几分钟¦空格子是杯子名`); if (d.rim) o.push(T`杯口用青柠擦半圈，蘸上${T(d.rim)}¦空格子是盐、紫苏盐、可可粉`);""")
rep("""      if (pre.length) o.push(d.wash || T`${join(pre)}在杯子里转一圈，挂在杯壁上`);
      if (mud) o.push(T`${mud}放进${d.how === 'stir' ? T('调酒杯') : T('摇壶')}，压出味道`); const all = join(rest) + (d.add ? T`，再放${d.add.map(x => x[0]).join(T('、'))}` : ''), c = d.add ? T('，') : '';
      if (d.mix) o.push(d.mix); else if (rest.length) o.push(d.how === 'shake' ? d.dry === 1 ? T`${all}${c}先不加冰摇出泡沫，再加冰用力摇到壶身结霜` : T`${all}${c}加冰，用力摇到壶身结霜${d.dry === 2 ? T('，把冰滤掉再空摇一遍，打出泡沫') : ''}` : d.how === 'stir' ? T`${all}倒进调酒杯，加冰搅到冰透` : T`${all}${c}加冰，用搅拌机打成冰沙`);
      o.push(d.how === 'blend' ? T`倒进${G}` : (d.fine ? T('滤冰器下面再接一个细网，') : '') + (!d.ice ? T`滤进${d.pre ? T('熏好') : T('冰过')}的${G}` : few ? T`滤进放了${few}的${G}` : T`滤进装满${iceT}的${G}`));
""", """      if (pre.length) o.push(d.wash || T`${join(pre)}在杯子里转一圈，挂在杯壁上¦空格子是原料名`);
      if (mud) o.push(d.how === 'stir' ? T`${mud[1]}（${mud[2]}）放进调酒杯，压出味道¦空格子是料名和用量` : T`${mud[1]}（${mud[2]}）放进摇壶，压出味道¦空格子是料名和用量`); const all = join(rest);
      if (d.mix) o.push(d.mix); else if (rest.length) {
        if (add) o.push(d.how === 'shake' ? d.dry === 1 ? T`${all}，再放${add}，先不加冰摇出泡沫，再加冰用力摇到壶身结霜¦空格子是一串原料名，第二个是小料，像香菜、辣椒` : d.dry === 2 ? T`${all}，再放${add}，加冰，用力摇到壶身结霜，把冰滤掉再空摇一遍，打出泡沫¦空格子是一串原料名，第二个是小料，像香菜、辣椒` : T`${all}，再放${add}，加冰，用力摇到壶身结霜¦空格子是一串原料名，第二个是小料，像香菜、辣椒` : d.how === 'stir' ? T`${all}，再放${add}倒进调酒杯，加冰搅到冰透¦空格子是一串原料名，第二个是小料，像香菜、辣椒` : T`${all}，再放${add}，加冰，用搅拌机打成冰沙¦空格子是一串原料名，第二个是小料，像香菜、辣椒`);
        else o.push(d.how === 'shake' ? d.dry === 1 ? T`${all}先不加冰摇出泡沫，再加冰用力摇到壶身结霜¦空格子是一串原料名` : d.dry === 2 ? T`${all}加冰，用力摇到壶身结霜，把冰滤掉再空摇一遍，打出泡沫¦空格子是一串原料名` : T`${all}加冰，用力摇到壶身结霜¦空格子是一串原料名` : d.how === 'stir' ? T`${all}倒进调酒杯，加冰搅到冰透¦空格子是一串原料名` : T`${all}加冰，用搅拌机打成冰沙¦空格子是一串原料名`); }
      o.push(d.how === 'blend' ? T`倒进${G}¦空格子是杯子名` : [d.fine ? T('滤冰器下面再接一个细网') : '', !d.ice ? d.pre ? T`滤进熏好的${G}¦空格子是杯子名` : T`滤进冰过的${G}¦空格子是杯子名` : few === 3 ? T`滤进放了一块大冰的${G}¦空格子是杯子名` : few === 2 ? T`滤进放了两块冰的${G}¦空格子是杯子名` : few ? T`滤进放了一块冰的${G}¦空格子是杯子名` : d.crushed ? T`滤进装满碎冰的${G}¦空格子是杯子名` : T`滤进装满冰块的${G}¦空格子是杯子名`].filter(Boolean).join(Z ? '，' : '. '));
""")
rep("""      if (pre.length || mud) o.push([join(pre), mud].filter(Boolean).join(T('、')) + (mud ? T('放进杯里，轻轻压出味道') : T('放进杯底搅匀'))); if (d.ice) o.push((few ? T`${G}里放${few}` : T`${G}装满${iceT}`) + (d.salt ? T('，撒一小撮盐') : ''));
      if (rest.length) o.push(`${rest.length > 1 ? T('依次倒入') : T('倒入')}${join(rest)}`); if (!d.nostir""", """      if (pre.length || mud) o.push(!mud ? T`${join(pre)}放进杯底搅匀¦空格子是一串原料名` : pre.length ? T`${join(pre)}、${mud[1]}（${mud[2]}）放进杯里，轻轻压出味道¦第一个空格子是一串原料名，后两个是要压的料和用量` : T`${mud[1]}（${mud[2]}）放进杯里，轻轻压出味道¦空格子是要压的料和用量`);
      if (d.ice) o.push([few === 3 ? T`${G}里放一块大冰¦空格子是杯子名` : few === 2 ? T`${G}里放两块冰¦空格子是杯子名` : few ? T`${G}里放一块冰¦空格子是杯子名` : d.crushed ? T`${G}装满碎冰¦空格子是杯子名` : T`${G}装满冰块¦空格子是杯子名`, d.salt ? T('撒一小撮盐') : ''].filter(Boolean).join(Z ? '，' : '. '));
      if (rest.length) o.push(rest.length > 1 ? T`依次倒入${join(rest)}¦空格子是一串原料名` : T`倒入${join(rest)}¦空格子是原料名`); if (!d.nostir""")
rep("""o.push(T`用${join(top)}补满`);""", """o.push(T`用${join(top)}补满¦空格子是原料名，多半是气泡水、香槟`);""")
rep("""T`${join(dn)}绕圈淋在碎冰上，让它自己往下渗` : T`${join(dn)}沿杯壁慢慢倒，让它沉到杯底，别搅`); if (up.length) o.push(T`${join(up)}贴着勺背慢慢倒，别搅`); }""", """T`${join(dn)}绕圈淋在碎冰上，让它自己往下渗¦空格子是原料名` : T`${join(dn)}沿杯壁慢慢倒，让它沉到杯底，别搅¦空格子是原料名`); if (up.length) o.push(T`${join(up)}贴着勺背慢慢倒，别搅¦空格子是原料名`); }""")
rep("""if (d.garn.length) o.push(T`${d.garn[0] === 'nutmeg' ? T('撒') : T('放')}上${d.garn.map(x => GARN[x]).join(T('、'))}`); return o;""", """if (d.garn.length) { const g = YU.list(d.garn.map(x => GARN[x]), 1); o.push(d.garn[0] === 'nutmeg' ? T`撒上${g}¦空格子是肉豆蔻粉` : T`放上${g}¦空格子是装饰，像橙片、樱桃`); } return o;""")

# ---------- 配方卡 ----------
rep("""say = s => /^(自己做|家里)/.test(s) ? noSub({ sub: s }) : T`没有的话：${s}`, tip = (id, sub) => { const x = stand(id); return !own.size || OPT.has(id) ? (sub ? say(sub) : '') : got(id) ? short(id, d) ? T('家里那瓶不够一杯了') : '' : x ? T`用你酒柜里的${nameOf(x)}代替` : `${own.has(id) ? T('家里那瓶用完了') : T('酒柜里没有')}${sub ? sub.startsWith('自己做') ? T`，${sub}` : T`，可以换：${sub}` : ''}`; }, row""",
    """say = g => /^(自己做|家里)/.test(g.sub0 || g.sub) ? noSub(g) : T`没有的话：${g.sub}¦空格子是拿什么顶替`, tip = (id, g) => { const x = stand(id), sub = g && g.sub; return !own.size || OPT.has(id) ? (sub ? say(g) : '') : got(id) ? short(id, d) ? T('家里那瓶不够一杯了') : '' : x ? T`用你酒柜里的${nameOf(x)}代替¦空格子是原料名` : [own.has(id) ? T('家里那瓶用完了') : T('酒柜里没有'), sub ? (g.sub0 || sub).startsWith('自己做') ? sub : T`可以换：${sub}¦空格子是拿什么顶替` : ''].filter(Boolean).join(Z ? '，' : '. '); }, row""")
rep("""<p class="en">${esc(d.en || T('自己的配方'))}</p><div class="line"><p>${T`${abvText(d)}，用${E.G[d.glass].zh}`}</p><div class="seg" role="group" aria-label="${T`单位`}">""",
    """${Z || !d.en || enOf(d) ? `<p class="en">${esc(d.en || T('自己的配方¦酒名底下的小字'))}</p>` : ''}<div class="line"><p>${T`${abvText(d)}，用${E.G[d.glass].zh}¦第一个空格子是“约多少度”或“无酒精”，第二个是杯子名`}</p><div class="seg" role="group" aria-label="${T('单位')}">""")
rep("""own.size ? tip(MUD[d.muddle[0]], '') : '', look""", """own.size ? tip(MUD[d.muddle[0]]) : '', look""")
rep("""return row(g.zh, amt(i), tip(i.id, g.sub), look""", """return row(g.zh, amt(i), tip(i.id, g), look""")
rep("""${d.garn.length ? row(T('装饰'), d.garn.map(x => GARN[x]).join(T('、'))) : ''}</tbody></table><h3>${T`怎么做`}</h3>""", """${d.garn.length ? row(T('装饰'), YU.list(d.garn.map(x => GARN[x]))) : ''}</tbody></table><h3>${T('怎么做')}</h3>""")
rep("""<p class="fine">${T`${d.mine ? T('自己写的配方，只存在这台设备上') : d.by ? T`${esc(d.team || T`${byZh(d)}（${MASTERS[d.by].en}）的作品`)}。用量来自 ${d.url ? ext(d.url, d.src) : esc(d.src)}${d.adapt ? T(' 的改编版') : ''}${d.note ? T`。${esc(d.note)}` : ''}` : T`用量来自 ${esc(d.src)}`}。含酒精约 ${fmt(s.g)} 克。${best ? T`你的最好成绩 ${best} 分。` : ''}`}</p>${kinRow(d)}""",
    """<p class="fine">${[...(d.mine ? [T('自己写的配方，只存在这台设备上。')] : d.by ? [d.team ? full_(esc(d.team)) : Z ? `${esc(byZh(d))}（${esc(MASTERS[d.by].en)}）的作品。` : T`${esc(byZh(d))}的作品。¦空格子是调酒师的名字`, d.adapt ? T`用量来自 ${d.url ? ext(d.url, d.src) : esc(d.src)} 的改编版。¦空格子是一本杂志或一个网站的名字` : T`用量来自 ${d.url ? ext(d.url, d.src) : esc(d.src)}。¦空格子是一本杂志或一个网站的名字`, d.note && full_(esc(d.note))] : [T`用量来自 ${esc(d.src)}。¦空格子是一本杂志或一个网站的名字`]), T`含酒精约 ${fmt(s.g)} 克。`, best && T`你的最好成绩 ${best} 分。`].filter(Boolean).join(sp)}</p>${kinRow(d)}""")
rep("""type="button">${T`改`}</button>""", """type="button">${T('改¦按钮，改自己写的配方')}</button>""")
rep("""b.textContent = T('确定删除？'); } }; }""", """b.textContent = T('确定删除？¦按钮，再点一下才真删'); } }; }""")
rep("""    return T`${d.zh}${d.en ? ' ' + d.en : ''}\\n${lines(d).join('\\n')}${d.garn.length ? T`\\n装饰：${d.garn.map(x => GARN[x]).join(T('、'))}` : ''}\\n做法：${stepText(d).join(T('；'))}\\n${link ? T`上手调：${link}` : T`满上分享码：${code}${pub ? T`\\n打开 ${pub} ，在酒单里粘贴分享码` : ''}`}`;""",
    """    return [d.zh + (Z ? d.en ? ' ' + d.en : '' : enOf(d) ? ` (${enOf(d)})` : ''), ...lines(d), d.garn.length && T`装饰：${YU.list(d.garn.map(x => GARN[x]))}¦发给朋友的整段配方里的一行`, T`做法：${stepText(d).join(Z ? '；' : '. ')}¦发给朋友的整段配方里的一行`, link ? T`上手调：${link}¦发给朋友的整段配方里的最后一行，空格子是网址` : T`满上分享码：${code}¦发给朋友的整段配方里的一行`, !link && pub && T`打开 ${pub} ，在酒单里粘贴分享码¦空格子是网址`].filter(Boolean).join('\\n');""")
rep("""b.textContent = T('已复制，去粘贴'); }""", """b.textContent = T('已复制，去粘贴¦按钮上的字，点完变成这句'); }""")
rep("""b.textContent = T('长按文字复制'); }""", """b.textContent = T('长按文字复制¦按钮上的字，点完变成这句'); }""")

# ---------- 酒柜（画不出 3D 时的那张单子） ----------
rep("""$('cStat').textContent = own.size ? T`现在能调 ${can} 杯${tip[0] ? T`。再添一样${nameOf(tip[0][0])}，能多调 ${tip[0][1]} 杯` : ''}` : tapOwn""", """$('cStat').textContent = own.size ? [T`现在能调 ${can} 杯`, tip[0] && T`再添一样${nameOf(tip[0][0])}，能多调 ${tip[0][1]} 杯¦第一个空格子是原料名`].filter(Boolean).join(STOP) : tapOwn""")
rep("""$('cGo').textContent = can ? T`看这 ${can} 杯` : T('看还差什么'); };
    const cats = [...CATS, ...(Object.keys(APP.custom).length ? [T('自己加的')] : [])], of""", """$('cGo').textContent = can ? T`看这 ${can} 杯¦按钮，看现在能调的那几杯` : T('看还差什么¦按钮'); };
    const cats = KINDS(), of""")
rep("""${cats.map(c => `<h3>${c}</h3>""", """${cats.map(c => `<h3>${catN(c)}</h3>""")
rep("""role="group" aria-label="${T`点一下做什么`}"><span>${T`点一下`}</span><button type="button" data-t="0" aria-pressed="${!tapOwn}">${T`看介绍`}</button><button type="button" data-t="1" aria-pressed="${tapOwn}">${T`记成家里有`}</button></div>""", """role="group" aria-label="${T('点一下做什么')}"><span>${T('点一下¦后头跟着两个选项：看介绍、记成家里有')}</span><button type="button" data-t="0" aria-pressed="${!tapOwn}">${T('看介绍¦选项，跟在“点一下”后头')}</button><button type="button" data-t="1" aria-pressed="${tapOwn}">${T('记成家里有¦选项，跟在“点一下”后头')}</button></div>""")

# ---------- 写配方 ----------
rep("""<input id="wName" maxlength="6" placeholder="${T`最多 6 个字`}" value""", """<input id="wName" maxlength="${Z ? 6 : 22}" placeholder="${T`最多 ${Z ? 6 : 22} 个字¦输入框里的灰字`}" value""")
rep("""<label>${T`原料名`}<input id="wN" maxlength="8"></label>""", """<label>${T('原料名')}<input id="wN" maxlength="${Z ? 8 : 22}"></label>""")
rep("""<h3>${T`原料`}</h3>""", """<h3>${T('原料')}</h3>""")
rep("""${opt('tinted', T('透明'), '')}${opt('cloudy', T('有点浑'), '')}${opt('opaque', T('不透明'), '')}""", """${opt('tinted', T('透明¦这样原料看着什么样'), '')}${opt('cloudy', T('有点浑¦这样原料看着什么样'), '')}${opt('opaque', T('不透明¦这样原料看着什么样'), '')}""")
rep("""${[[0, T('不加')], ...(few ? [[['1.0', 2][few - 1], [T('一块'), T('两块')][few - 1]]] : []), [1, T('一块大冰')], [3, T('三块')], [4, T('四块')], [18, T('碎冰')]].map(""", """${[[0, T('不加¦杯里的冰')], ...(few ? [[['1.0', 2][few - 1], [T('一块¦杯里的冰'), T('两块¦杯里的冰')][few - 1]]] : []), [1, T('一块大冰¦杯里的冰')], [3, T('三块¦杯里的冰')], [4, T('四块¦杯里的冰')], [18, T('碎冰¦杯里的冰')]].map(""")
rep("""${opt('', T('不放'), '')}""", """${opt('', T('不放¦不放装饰'), '')}""")
rep("""${[...CATS, T('自己加的')].map(c => { const l = allIng().filter(g => g.cat === c); return l.length ? `<optgroup label="${c}">""", """${[...CATS, '自己加的'].map(c => { const l = allIng().filter(g => g.cat === c); return l.length ? `<optgroup label="${catN(c)}">""")
rep("""if (tot > room) return bad(T`一共 ${fmt(tot)} ml，${g.zh}${w.ice ? T('加了冰以后') : ''}只装得下约 ${Math.floor(room / 5) * 5} ml，换大一点的杯子或减量`, $('wG'));""", """if (tot > room) return bad(w.ice ? T`一共 ${fmt(tot)} ml，${g.zh}加了冰以后只装得下约 ${Math.floor(room / 5) * 5} ml，换大一点的杯子或减量¦第二个空格子是杯子名` : T`一共 ${fmt(tot)} ml，${g.zh}只装得下约 ${Math.floor(room / 5) * 5} ml，换大一点的杯子或减量¦第二个空格子是杯子名`, $('wG'));""")

# ---------- 分享码：三种语言通用，里头存中文原名；拉丁字母的名字放宽到 22 个 ----------
rep("""$('pGo').onclick = () => { const m = $('pT').value.match(/(?:分享码：|#r-)\\s*([a-z0-9]+)/i) || $('pT').value.match(/\\b([a-z0-9]{16,})\\b/i), d = m && decode(m[1]); if (!d)""",
    """$('pGo').onclick = () => { const v = $('pT').value, m = v.match(/(?:分享码：|#r-)\\s*([a-z0-9]+)/i); let d = m && decode(m[1]); if (!d) for (const x of v.match(/\\b[a-z0-9]{16,}\\b/gi) || []) if (d = decode(x)) break; /* 哪种语言的页发出来的都认得：整段里头够长、解得开的那一串就是 */ if (!d)""")
rep("""  function encode(d) { const enc""", """  const clip = (x, n) => x.slice(0, YU.HAN.test(x) ? n : 22); /* 汉字的名字最多 n 个字，拉丁字母的 22 个 */
  function encode(d) { const enc""")
rep("""str(d.zh); str((d.line || '').slice(0, 60)); let c = 7;""", """str(zh0(d)); str((d.line0 || d.line || '').slice(0, 60)); let c = 7;""")
rep("""zh = str().slice(0, 8), was = customList""", """zh = clip(str(), 8), was = customList""")
rep("""const zh = str().slice(0, 6), line = str().slice(0, 60), same = DRINKS.find(d => d.zh.slice(0, 6) === zh && d.glass""", """const nm = str(), zh = clip(nm, 6), line = str().slice(0, 60), same = DRINKS.find(d => zh0(d).slice(0, 6) === nm.slice(0, 6) && d.glass""")

# ---------- 海报 ----------
rep("""    wr(d.zh, m - 4, 168, `400 88px ${F}`, ink); if (d.en) wr(d.en, m, 232, `italic 400 46px ${I}`, soft); wr(T('满上'), s - m, 128, `400 36px ${F}`, ink, 'right'); if (score) { const w = wr(T('分'), s - m""",
    """    const small = (t, z, f, max) => { if (!Z) for (x.font = f(z); z > 12 && x.measureText(t).width > max; x.font = f(z)) z -= 1; return f(z); }; /* 外文名长，放不下就缩小一点 */
    wr(d.zh, m - 4, 168, small(d.zh, 88, z => `400 ${z}px ${F}`, s - m * 2 - 130), ink); if (enOf(d)) wr(d.en, m, 232, `italic 400 46px ${I}`, soft); wr(T('满上¦网站名，海报右上角'), s - m, 128, `400 36px ${F}`, ink, 'right'); if (score) { const w = wr(T('分¦海报上，跟在大号分数后头'), s - m""")
rep("""i.say ? i.say.replace(/（.*/, '') : `${fmt(i.ml)} ml`])]""", """i.say ? Z ? i.say.replace(/（.*/, '') : noBr(i.say) : `${fmt(i.ml)}${NB}ml`])]""")
rep("""wr(L[k][0], X, Y, `400 25px ${B}`, ink); wr(L[k][1], X + cw2, Y, `400 25px ${B}`, soft, 'right'); }""", """const w1 = wr(L[k][1], X + cw2, Y, `400 25px ${B}`, soft, 'right'); wr(L[k][0], X, Y, small(L[k][0], 25, z => `400 ${z}px ${B}`, cw2 - w1 - 14), ink); }""")
rep("""name = `${d.zh}.jpg`;""", """name = `${Z ? d.zh : d.zh.replace(/[\\\\/:*?"<>|]/g, ' ')}.jpg`;""")
rep("""b.textContent = T('没有保存，长按图片也可以'); }""", """b.textContent = T('没有保存，长按图片也可以¦按钮上的字，没存成时变成这句'); }""")
rep("""<img alt="${T`${esc(d.zh)}的海报`}" """, """<img alt="${T`${esc(d.zh)}的海报¦空格子是酒名`}" """)

# ---------- 酒单 ----------
rep("""aria-pressed="${F.taste.has(t)}">${t}</button>`).join('');""", """aria-pressed="${F.taste.has(t)}">${tasteN(t)}</button>`).join('');""")
rep("""{ mine: T('我的配方') } : {};""", """{ mine: T('我的配方¦筛选，自己写的那几杯') } : {};""")
rep("""${T`我家能调的`}</button>`""", """${T('我家能调的¦筛选，照家里有的料')}</button>`""")
rep("""chips(); const q = F.q.trim().toLowerCase(), hit""", """chips(); const q = fold(F.q.trim()), names = o => [o.zh, o.zh0, o.en], hit""")
rep("""(!q || [d.zh, d.en, ALIAS[d.id], ...(d.by ? [MASTERS[d.by].zh, MASTERS[d.by].en, T('大师')] : []), ...d.items.flatMap(i => { const g = ingOf(d, i.id); return [g.zh, g.en, ALIAS[i.id]]; }), ...(d.muddle ? [d.muddle[1], ALIAS[d.muddle[0]]] : []), ...d.garn.map(g => GARN[g]), d.rim, ...(d.add || []).map(x => x[0]), d.salt && T('盐')].some(x => x && x.toLowerCase().includes(q)));""",
    """(!q || ((L, w) => w.every(k => L.some(x => x && x.includes(k))))([...names(d), ALIAS[d.id], ...(d.by ? [...names(MASTERS[d.by]), T('大师¦搜索用的词')] : []), ...d.items.flatMap(i => [...names(ingOf(d, i.id)), ALIAS[i.id], ALSO[i.id]]), ...(d.muddle ? [d.muddle[1], ALIAS[d.muddle[0]]] : []), ...d.garn.map(g => GARN[g]), d.rim && T(d.rim), ...(d.add || []).map(x => x[0]), d.salt && T('盐¦配方表里的一样料')].map(x => x && fold(x)), Z ? [q] : q.split(/\\s+/))); /* 外文一个词一个词找，都找到才算 */""")
rep("""T`${can} 杯现在就能调，${L.length - can} 杯只差一样` : L.length ? T`${L.length} 杯，${dead ? T('都能看配方') : T('每一杯都能上手调')}` : T('0 杯');""", """T`${can} 杯现在就能调，${L.length - can} 杯只差一样` : L.length ? dead ? T`${L.length} 杯，都能看配方` : T`${L.length} 杯，每一杯都能上手调` : T('0 杯¦筛完一杯也不剩');""")
rep("""$('buy').textContent = tip.length ? T`最值得添的：${tip.map(([i, n]) => T`${nameOf(i)}（多 ${n} 杯）`).join(T('，'))}` : '';""", """$('buy').textContent = tip.length ? T`最值得添的：${tip.map(([i, n]) => T`${nameOf(i)}（多 ${n} 杯）¦原料名，添上它能多调几杯`).join(COMMA)}¦空格子是一串原料` : '';""")
rep("""const tag = m && !m.length ? T('现在能调') : m && m.length === 1 ? T`差${nameOf(m[0])}` : d.mine ? T('我的配方') : ''; return card(n, d.id, d.zh, d.en || T('自己的配方'), T`${d.taste.slice(0, 3).join(T('、'))}　${abvText(d)}${best[d.id] ? T`　最好 ${best[d.id]} 分` : ''}${tag ? T`　${tag}` : ''}`); }).join('');""",
    """const tag = m && !m.length ? T('现在能调') : m && m.length === 1 ? T`差${nameOf(m[0])}¦家里就差这一样，格子里的小字` : d.mine ? T('我的配方') : ''; return card(n, d.id, d.zh, d.en ? enOf(d) : T('自己的配方¦酒名底下的小字'), [tastes(d.taste.slice(0, 3)), abvText(d), best[d.id] && T`最好 ${best[d.id]} 分`, tag].filter(Boolean).join(SEP)); }).join('');""")
rep("""sub: m && !m.length ? T('能调') : m && m.length === 1 ? T`差${nameOf(m[0])}` : d.mine ? T('我的配方') : best[d.id] ? T`${abvText(d)}　${best[d.id]} 分` : byZh(d) || abvText(d)""", """sub: m && !m.length ? T('能调¦格子柜里酒名底下的小字') : m && m.length === 1 ? T`差${nameOf(m[0])}¦家里就差这一样，格子里的小字` : d.mine ? T('我的配方') : best[d.id] ? abvText(d) + SEP + T`${best[d.id]} 分¦得分，格子里的小字` : byZh(d) || abvText(d)""")
rep("""<h3>${esc(zh)}</h3><p class="en">${esc(en)}</p><p class="f">${esc(f)}</p></button></li>`;""", """<h3>${esc(zh)}</h3>${Z || en ? `<p class="en">${esc(en)}</p>` : ''}<p class="f">${esc(f)}</p></button></li>`;""")
rep("""${k ? esc(MASTERS[k].nick) : T('全部')}</button>`).join('');""", """${k ? esc(MASTERS[k].nick) : T('全部¦筛选，一个也不挑')}</button>`).join('');""")
rep("""$('lCount').textContent = m ? T`${L.length} 杯` : T`${ids.length} 位调酒师，${L.length} 杯，${dead ? T('都能看配方') : T('都能上手调')}`;""", """$('lCount').textContent = m ? T`${L.length} 杯¦这位调酒师的作品有几杯` : dead ? T`${ids.length} 位调酒师，${L.length} 杯，都能看配方` : T`${ids.length} 位调酒师，${L.length} 杯，都能上手调`;""")
rep("""`<b>${esc(m.zh)}</b><span class="nb">${esc(m.en)}</span><br>""", """`<b>${esc(m.zh)}</b>${enOf(m) ? `<span class="nb">${esc(m.en)}</span>` : ''}<br>""")
rep("""T`头衔出处${T('一二')[i]}` : T('这些头衔的出处')""", """T`头衔出处${Z ? '一二'[i] : i + 1}¦链接，空格子是第几个` : T('这些头衔的出处¦链接')""")
rep("""$('grid').innerHTML = L.map((d, n) => card(n, d.id, d.zh, d.en, T`${byZh(d)}　${abvText(d)}`)).join('');""", """$('grid').innerHTML = L.map((d, n) => card(n, d.id, d.zh, enOf(d), byZh(d) + SEP + abvText(d))).join('');""")

# ---------- 我的酒柜 ----------
rep("""({ id, zh, cat: T('其他'), fresh: 1 }))], KINDS = () => [...CATS, ...(Object.keys(APP.custom).length ? [T('自己加的')] : [])];""", """({ id, zh, cat: '其他', fresh: 1 }))], KINDS = () => [...CATS, ...(Object.keys(APP.custom).length ? ['自己加的'] : [])]; /* 分类里头一律是中文，显示时过 catN */""")
rep("""$('lCount').textContent = own.size ? T`家里有 ${[...own].filter(got).length} 样，现在能调 ${can} 杯${tip[0] ? T`。再添一样${nameOf(tip[0][0])}，能多调 ${tip[0][1]} 杯` : ''}` : tapOwn""", """$('lCount').textContent = own.size ? [T`家里有 ${[...own].filter(got).length} 样，现在能调 ${can} 杯`, tip[0] && T`再添一样${nameOf(tip[0][0])}，能多调 ${tip[0][1]} 杯¦第一个空格子是原料名`].filter(Boolean).join(STOP) : tapOwn""")
rep("""$('bGo').textContent = can ? T`看这 ${can} 杯` : T('看还差什么');""", """$('bGo').textContent = can ? T`看这 ${can} 杯¦按钮，看现在能调的那几杯` : T('看还差什么¦按钮');""")
rep("""got(g.id) ? T('家里有') : T('用完了') : g.fresh ? T('鲜') : BOT.has(g.id) ? BOT.DEF[g.id].short : g.abv >= .5 ? T`${fmt(g.abv)} 度` : T('无酒精');""", """got(g.id) ? T('家里有¦格子里原料名底下的小字') : T('用完了¦格子里原料名底下的小字') : g.fresh ? T('鲜¦格子里原料名底下的小字，说这是新鲜的料') : BOT.has(g.id) ? T(BOT.DEF[g.id].short) : g.abv >= .5 ? T`${fmt(g.abv)} 度¦酒精度，写在原料名底下或后头` : T('无酒精');""")
rep("""${esc(k || T('全部'))}</button>`).join('');""", """${esc(k ? catN(k) : T('全部¦筛选，一个也不挑'))}</button>`).join('');""")
rep("""card(n, g.id, g.zh, BOT.has(g.id) ? BOT.DEF[g.id].en : g.en || '', bSub(g),""", """card(n, g.id, g.zh, enOf({ zh: g.zh, en: BOT.has(g.id) ? BOT.DEF[g.id].en : g.en }), bSub(g),""")
rep("""const n = [...g.zh].slice(0, 6), z = Math.min(58, (h - 44) / n.length); c.fillStyle = '#1b1b1a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font""", """c.fillStyle = '#1b1b1a'; c.textAlign = 'center'; c.textBaseline = 'middle'; if (!YU.HAN.test(g.zh) && (!Z || [...g.zh].length > 8)) return lieTag(c, g.zh, w, h, F); const n = [...g.zh].slice(0, 6), z = Math.min(58, (h - 44) / n.length); c.font""")
rep("""  const TAG = new Map(); function wallTag(g) {""", """  /* 拉丁字母的名字横着写、整个转过来贴，长的断成两行 */
  const lieTag = (c, t, w, h, F) => { const l = titleRows(t.slice(0, 22)); let z = l.length > 1 ? 50 : 54; const font = () => { c.font = `400 ${z}px ${F}`; }; for (font(); z > 12 && Math.max(...l.map(x => c.measureText(x).width)) > h - 44; font()) z--; c.translate(w / 2, h / 2); c.rotate(-Math.PI / 2); l.forEach((x, i) => c.fillText(x, 0, (i - (l.length - 1) / 2) * z * 1.05)); };
  const TAG = new Map(); function wallTag(g) {""")
rep("""[T('利口酒'), T('葡萄酒和清酒'), T('苦精')].includes(g.cat)""", """['利口酒', '葡萄酒和清酒', '苦精'].includes(g.cat)""")
# titleRows：把一句外文断成差不多长的两行
rep("""  const titleW = t => { const w = t.split(' '), len = t.length; let a = 0, best = len; if (len > 15) for (const x of w) { a += x.length + 1; best = Math.min(best, Math.max(a - 1, len - a)); } return Math.max(5, best * .46).toFixed(1); }, word""",
    """  const titleRows = t => { const w = t.split(' '); let b = [t], m = t.length; if (m > 15) for (let i = 1; i < w.length; i++) { const l = [w.slice(0, i).join(' '), w.slice(i).join(' ')], k = Math.max(l[0].length, l[1].length); if (k < m) { m = k; b = l; } } return b; }, titleW = t => Math.max(5, Math.max(...titleRows(t).map(x => x.length)) * .46).toFixed(1), word""")

if bad: sys.exit(1)
io.open(Y + 'zhu-gong/app4.js', 'w', encoding='utf8').write(s)
print('ok', len(s))

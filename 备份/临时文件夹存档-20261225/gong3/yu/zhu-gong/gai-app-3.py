import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
# app4.js → src/js/app.js：第三段，推近了看、旁边那一杯、声音、字体、开头的换语言
import sys, io
Y = (_CAO + '/gong3/yu/')
s = io.open(Y + 'zhu-gong/app4.js', encoding='utf8').read()
bad = 0
def rep(a, b, n=1):
    global s, bad
    c = s.count(a)
    if c != n:
        print('!! 出现 %d 次，该是 %d 次：%s' % (c, n, a[:150])); bad += 1; return
    s = s.replace(a, b)

# ---------- 推进一格看 ----------
rep("""$('kName').textContent = d.zh; $('kEn').textContent = d.en || ''; $('kEn').hidden = !d.en; $('kBy').textContent = it.g ? d.by : d.by ? (d.team || T`${byZh(d)}的作品`) + (d.year ? T`，${d.year} 年` : '') : '';""",
    """$('kName').textContent = d.zh; $('kEn').textContent = enOf(d); $('kEn').hidden = !enOf(d); const by = d.by && !it.g ? d.team || T`${byZh(d)}的作品¦空格子是调酒师的名字` : ''; $('kBy').textContent = it.g ? d.by : by && d.year ? T`${by}，${d.year} 年¦第一个空格子是“某人的作品”那半句，第二个是年份` : by;""")
rep("""$('kFacts').textContent = it.g ? d.facts : T`${d.taste.slice(0, 4).join(T('、'))}　${abvText(d)}`; const on""", """$('kFacts').textContent = it.g ? d.facts : tastes(d.taste.slice(0, 4)) + SEP + abvText(d); const on""")
rep("""  const kAmt = i => i ? amt(i).replace(/（约.*?）$/, '').replace(/ml/g, T('毫升')).replace(/^(\\S+) 甩$/, T('甩 $1 下')).replace(/^(?=[\\d¼½¾]|满|约)/, T('放 ')).replace('放 约', T('放约')).replace('放 满', T('放满')) : '';
  const kUse = (d, id) => { const i = d.items.find(x => x.id === id); return i ? kAmt(i) : d.muddle && MUD[d.muddle[0]] === id ? T`放 ${d.muddle[2]}` : d.garn.includes(id) ? T('当装饰') : ''; };""",
    """  const kAmt = i => !i ? '' : !Z ? noBr(amt(i)) : amt(i).replace(/（约.*?）$/, '').replace(/ml/g, '毫升').replace(/^(\\S+) 甩$/, '甩 $1 下').replace(/^(?=[\\d¼½¾]|满|约)/, '放 ').replace('放 约', '放约').replace('放 满', '放满');
  const kUse = (d, id) => { const i = d.items.find(x => x.id === id); return i ? kAmt(i) : d.muddle && MUD[d.muddle[0]] === id ? (Z ? '放 ' : '') + d.muddle[2] : d.garn.includes(id) ? T('当装饰¦写在酒名右边，代替用量') : ''; };""")
rep("""amt: kUse(d, g.id), say: (d.taste || []).slice(0, 3).join(T('、')), lack""", """amt: kUse(d, g.id), say: tastes((d.taste || []).slice(0, 3)), lack""")
rep("""$('kBy').textContent = [brand && !dead && by.zh !== g.zh && T`瓶子是照着${(ab && ab.by || by.zh).replace(/^(?=[A-Za-z])/, ' ')}做的${by.abv && Math.abs(by.abv - g.abv) > .4 ? T`，那瓶 ${fmt(by.abv)} 度` : ''}。`, by && ab && ab.dots && !dead && T('瓶身上有小圆点，点哪儿讲哪儿。')].filter(Boolean).join('');""",
    """const like = Z ? brand && (ab && ab.by || by.zh).replace(/^(?=[A-Za-z])/, ' ') : brand && (ab && ab.by || by.en); $('kBy').textContent = [brand && !dead && by.zh !== zh0(g) && (by.abv && Math.abs(by.abv - g.abv) > .4 ? T`瓶子是照着${like}做的，那瓶 ${fmt(by.abv)} 度。¦第一个空格子是牌子和酒名，第二个是酒精度` : T`瓶子是照着${like}做的。¦空格子是牌子和酒名`), by && ab && ab.dots && !dead && T('瓶身上有小圆点，点哪儿讲哪儿。')].filter(Boolean).join(sp);""")
rep("""T('这是你自己加的。') : T`这一样的介绍还没写，先看看${[!g.fresh && T('它的数字'), used.length && T('拿它调什么')].filter(Boolean).join(T('，和'))}。`);""",
    """T('这是你自己加的。') : g.fresh ? used.length ? T('这一样的介绍还没写，先看看拿它调什么。') : T('这一样的介绍还没写，先看看。') : used.length ? T('这一样的介绍还没写，先看看它的数字，和拿它调什么。') : T('这一样的介绍还没写，先看看它的数字。'));""")
rep("""w.textContent = T`瓶子旁边这杯是“${d.zh}”。`; };""", """w.textContent = T`瓶子旁边这杯是“${d.zh}”。¦空格子是酒名`; };""")
rep("""$('kSay').textContent = T('听听怎么念'); }""", """$('kSay').textContent = T('听听怎么念¦按钮，念一遍外文原名'); }""")
rep("""$('kSay').textContent = T('正在念……');""", """$('kSay').textContent = T('正在念……¦按钮上的字，正念着');""")
rep("""b.textContent = o[id] ? T('记错了，去掉') : T('今天开的，帮我记着'); kMineLine(id);""", """b.textContent = o[id] ? T('记错了，去掉¦按钮，去掉记下的开瓶日期') : T('今天开的，帮我记着¦按钮，记下开瓶日期'); kMineLine(id);""")
rep("""b.textContent = o[id] ? T('记错了，去掉') : T('今天开的，帮我记着'); } if (s)""", """b.textContent = o[id] ? T('记错了，去掉¦按钮，去掉记下的开瓶日期') : T('今天开的，帮我记着¦按钮，记下开瓶日期'); } if (s)""")
rep("""$('kNow').textContent = kSeen ? T`${$('kName').textContent}。${$('kLine').textContent}` : '';""", """$('kNow').textContent = kSeen ? $('kName').textContent + STOP + $('kLine').textContent : '';""")

# ---------- 旁边那一杯 ----------
rep("""b.textContent = sw ? on ? T`换回${zh}` : T`换到${b.dataset.in}里看看` : on ? T`把${zh}放回去` : T`把${zh}拿掉，看看差多少`; const h""", """b.textContent = sw ? on ? T`换回${zh}¦按钮，空格子是原料名` : T`换到${b.dataset.in}里看看¦按钮，空格子是酒名` : on ? T`把${zh}放回去¦按钮，空格子是原料名` : T`把${zh}拿掉，看看差多少¦按钮，空格子是原料名`; const h""")
rep("""T`${d.zh}，没放${s.g.zh}` : T`${d.zh}，${s.g.zh}换成${ING[m.off].zh}`;""", """T`${d.zh}，没放${s.g.zh}¦酒名和原料名，写在瓶子旁边那杯底下的小字` : T`${d.zh}，${s.g.zh}换成${ING[m.off].zh}¦酒名和两样原料，写在瓶子旁边那杯底下的小字`;""")
rep("""cap: T`旁边是${ING[id].zh}，点它看介绍`,""", """cap: T`旁边是${ING[id].zh}，点它看介绍¦小字，空格子是原料名`,""")
rep("""T`往一杯水里甩几下${g.zh}`, 6) :""", """T`往一杯水里甩几下${g.zh}¦小字，空格子是一种苦精`, 6) :""")
rep("""T`往一杯水里倒 45 毫升${g.zh}`, 45);""", """T`往一杯水里倒 45 毫升${g.zh}¦小字，空格子是原料名`, 45);""")
rep("""T`${g.cat === '苦精' ? T('几滴') : T`${ml} 毫升`}，什么都没加`, first""", """g.cat === '苦精' ? T('几滴，什么都没加') : T`${ml} 毫升，什么都没加`, first""")
rep("""p.innerHTML = T`先写好这 ${l.length} 样，点名字直接看：${l.map(id => `<button type="button" data-id="${id}">${esc(ING[id].zh)}</button>`).join('')}`; p.onclick""", """p.innerHTML = T`先写好这 ${l.length} 样，点名字直接看：¦后头跟着几个原料名` + l.map(id => `<button type="button" data-id="${id}">${esc(ING[id].zh)}</button>`).join(''); p.onclick""")

# ---------- 瓶子拿近了看 ----------
rep("""return { zh: g.zh, en: b ? b.en : g.en || '', by: b ? b.zh : '', line: !g.sub ? '' : /^(自己做|家里|可以不放)/.test(g.sub) ? noSub(g) : T`家里没有的话，可以换成：${g.sub}`, facts: `${g.abv >= .5 ? T`约 ${fmt(g.abv)} 度` : T('无酒精')}${n ? T`　${n} 杯酒用到它` : ''}` }; }""",
    """return { zh: g.zh, en: b ? b.en : g.en || '', by: b ? Z ? b.zh : b.en : '', line: !g.sub ? '' : /^(自己做|家里|可以不放)/.test(g.sub0 || g.sub) ? noSub(g) : T`家里没有的话，可以换成：${g.sub}¦空格子是拿什么顶替`, facts: [g.abv >= .5 ? T`约 ${fmt(g.abv)} 度¦酒精度` : T('无酒精'), n && T`${n} 杯酒用到它`].filter(Boolean).join(SEP) }; }""")
rep("""got(g.id) ? T('家里有了') : T('又买了一瓶') : T('我家有这样') : T('上手调这杯');""", """got(g.id) ? T('家里有了¦按钮，已经记上了，再点就去掉') : T('又买了一瓶¦按钮，用完了的这样又有了') : T('我家有这样¦按钮，记成家里有') : T('上手调这杯');""")
rep("""({ 酒名: d.zh, 英文: d.en, 口味: d.taste.join(' '), 杯子: E.G[d.glass].zh, 配方: lines(d).join(T('，')), 做法: stepText(d).join(T('；')) })""", """({ [T('酒名¦导出表格的表头')]: d.zh, [T('英文¦导出表格的表头，写着外文名的一列')]: d.en, [T('口味¦导出表格的表头')]: Z ? d.taste.join(' ') : tastes(d.taste), [T('杯子¦导出表格的表头')]: E.G[d.glass].zh, [T('配方¦导出表格的表头')]: lines(d).join(COMMA), [T('做法¦导出表格的表头')]: stepText(d).join(Z ? '；' : '. ') })""")

# ---------- 网页字体 ----------
rep("""[...s].every(c => c < T('\\u3400') || sayT""", """[...s].every(c => c < '\\u3400' || sayT""")
rep("""  function fonts() {
    const uniq = s => [...new Set(s.replace(/\\s/g, ''))].sort().join(''), han = f => String(f).replace(/[^\\u3400-\\u9fff]/g, '');""",
    """  function fonts() {
    /* 外文页：标题用 Instrument Serif，手写批注用 Caveat，中文的一个字也不取（sayT 空着，后面补字的那几处自己就停了） */
    if (!Z) { Promise.all([css('family=Instrument+Serif:ital@0;1'), css('family=Caveat')]).then(() => Promise.all([document.fonts.load('40px "Instrument Serif"', 'A'), document.fonts.load('italic 40px "Instrument Serif"', 'A'), document.fonts.load('24px "Caveat"', 'A')])).then(() => relabel()).catch(() => { }); return; }
    const uniq = s => [...new Set(s.replace(/\\s/g, ''))].sort().join(''), han = f => String(f).replace(/¦[^'`]*/g, '').replace(/[^\\u3400-\\u9fff]/g, ''); /* ¦ 后头是写给译者看的，不上屏 */""")
rep("""Object.values(MASTERS).map(m => m.zh).join('') + T('大师') + han(verdict) + han(VES) + Object.values(TXT).map(han).join('') + T('自己加的“”') + T('满上今晚天""", """Object.values(MASTERS).map(m => m.zh).join('') + '大师' + han(verdict) + '摇壶调酒杯搅拌机杯子' + Object.values(TXT).map(han).join('') + '自己加的“”' + '满上今晚天""")
rep("""选瓶按住海报0123456789')), hand = uniq(han(NOTE) + T('，让它""", """选瓶按住海报0123456789'), hand = uniq(han(NOTE) + '，让它""")
rep("""停把汁水压出来咸口酸后笔气完'));""", """停把汁水压出来咸口酸后笔气完');""")
rep("""c >= T('\\u3400') && !say""", """c >= '\\u3400' && !say""")
rep("""document.fonts.load('40px "Noto Serif SC"', T('满上'))""", """document.fonts.load('40px "Noto Serif SC"', '满上')""")

# ---------- “全部原料”那一层：外文名字照最长的词缩字号 ----------
rep("""style="--c:${esc(i.color)}"><i></i><span>${two(i)}</span>""", """style="--c:${esc(i.color)}${Z ? '' : `;--w:${word(i.zh)}`}"><i></i><span>${two(i)}</span>""")

# ---------- 换语言：选单停在现在这一种上，红酒那边跟着同一种语言 ----------
rep("""  /* ================= 声音按钮 ================= */""", """  /* ================= 换语言 ================= */
  for (const x of document.querySelectorAll('.yu select')) x.value = YU.lang; for (const a of document.querySelectorAll('a[data-yu]')) a.dataset.yu === YU.lang ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); if (!Z) $('goWine').href = 'hong/' + YU.page();

  /* ================= 声音按钮 ================= */""")

if bad: sys.exit(1)
io.open(Y + 'zhu-gong/app5.js', 'w', encoding='utf8').write(s)
print('ok', len(s))

# -*- coding: utf-8 -*-
"""把红酒页主程序 hong.js 改成三种话的：第一半（名录、价钱、口味、筛选、搜、产区说明、柜子）。
   每一条都要求原文在那一行里正好出现一次；源头变了就停下来报哪一行。由 gai.py 调用。"""
P = []
def S(line, old, new): P.append(('S', line, old, new))
def L(line, new): P.append(('L', line, new))
def A(line, new): P.append(('A', line, new))

# ---------------------------------------------------------------- 开头
A("  const calm = matchMedia(", r'''
  /* ---------- 三种话 ---------- 中文页（ZH）的字一个都不许变。外文页：这里写死的句子过 T，拿中文原句查字典（js/yu.js）；名录、长介绍换成 data/<语言>/ 里译好的；分级、口味词、店名这些程序要认的小词，数据里还是中文，显示的时候过 T */
  const ZH = YU.zh, LG = YU.lang, FR = LG === 'fr', nu = n => ZH ? n : YU.num(n), cap = s => ZH ? s : s.charAt(0).toUpperCase() + s.slice(1), low = s => ZH || /^.[A-ZÀ-Þ]/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1);
  /* 标点：中文用全角的，外文用半角的 */
  const SEP = ZH ? '，' : ', ', GAP = ZH ? '　' : ' · ', PLUS = ZH ? '＋' : ' + ', COL = ZH ? '：' : FR ? '\u00a0: ' : ': ', par = s => ZH ? `（${s}）` : ` (${s})`, bare = s => s.replace(ZH ? /（.*/ : /\s*[（(].*/, ''), run = (...a) => a.filter(Boolean).join(ZH ? '' : ' '), dec = s => FR ? String(s).replace(/(\d)\.(?=\d)/g, '$1,') : s;''')

# ---------------------------------------------------------------- 名录
S("  const up = id =>", "w.gr ||= [];", "if (!ZH) { w.zh ||= w.name; w.mz ||= w.maker; w.short ||= w.zh; } w.gr ||= [];")
S("  const R = new Map(D.regions", "for (const r of D.regions) { r.kids = []; }", "for (const r of D.regions) { r.kids = []; if (!ZH) r.zh ||= r.name; }")

# ---------------------------------------------------------------- 价钱
S("  const CUR = {", "money = (p, c) => CUR[c] ?", "money = (p, c) => !ZH ? wr$(num$(p), c) : CUR[c] ?")
A("  const CUR = {", r'''  /* 外文页写钱：英文 €28，法文 28 €；人民币在价钱表里写 yuan，自己挑了用人民币看的时候写 ¥；不常见的写代码（250 SEK） */
  const PAY = ['EUR', 'GBP', 'USD', 'CNY'], num$ = n => n >= 100 || !(n % 1) ? YU.num(Math.round(n)) : YU.num(n, { minimumFractionDigits: 2, maximumFractionDigits: 2 }), wr$ = (s, c, sm) => c === 'CNY' && !sm ? `${s}\u00a0${FR ? 'yuans' : 'yuan'}` : FR ? `${s}\u00a0${{ EUR: '€', GBP: '£', USD: '$', CAD: '$\u00a0CA', AUD: '$\u00a0AU', NZD: '$\u00a0NZ', HKD: '$\u00a0HK', CNY: '¥' }[c] || c}` : CUR[c] ? CUR[c] + s : `${s}\u00a0${c}`;''')
S("  const day = d =>", "return m ? `", "return !m ? '' : !ZH ? dayF(m[0], +m[1] !== YEAR) : `")
S("  const day = d =>", " 日` : ''; };", " 日`; }, dayF = (d, y) => { const s = YU.day(d, y ? { year: 'numeric' } : {}); return FR ? s.replace(/^1 /, '1er ') : s; };")
S("  const old = p =>", r"""when = p => /^\d{4}$/.test(p.d || '') ? p.d + ' 年的价' : /^\d{4}-\d\d-\d\d/.test(p.d || '') ? `${day(p.d)}查` : /^\d{4}-\d\d/.test(p.d || '') ? `${+p.d.slice(0, 4) === YEAR ? '' : p.d.slice(0, 4) + ' 年 '}${+p.d.slice(5, 7)} 月的价` : '';""",
  r"""seen$ = s => T`${s}的价¦0 是“2025 年 9 月”或者“2024 年”，看到这个价的时候`, when = p => { const d = p.d || ''; return /^\d{4}$/.test(d) ? seen$(ZH ? d + ' 年' : d) : /^\d{4}-\d\d-\d\d/.test(d) ? T`${day(d)}查¦0 是“12 月 24 日”这样的日子，哪天看到的价` : /^\d{4}-\d\d/.test(d) ? seen$(ZH ? `${+d.slice(0, 4) === YEAR ? '' : d.slice(0, 4) + ' 年 '}${+d.slice(5, 7)} 月` : dayF(d.slice(0, 7), +d.slice(0, 4) !== YEAR)) : ''; };""")
S("  const best = w =>", "const best = w => EU() ?", "const best = w => EU() || !ZH ?")
S("  const best = w =>", "cash = p => { const e = EU()", r"trim$ = v => { const k = cur$ === 'CNY' ? v < 100 ? 1 : v < 1000 ? 10 : v < 10000 ? 100 : 1000 : v < 20 ? 1 : v < 200 ? 5 : v < 2000 ? 10 : 100; return Math.round(v / k) * k; }, cash = p => { if (!ZH) { const s = p.c === cur$ && per(p) === 1; return [s ? '' : '≈', wr$(s ? num$(p.p) : YU.num(trim$(eur(p) * rate(cur$))), cur$, 1), '']; } const e = EU()")
S("  let cur$ =", "let cur$ = store.get('cur', 'CNY') === 'EUR' ? 'EUR' : 'CNY';", "let cur$ = ZH ? store.get('cur', 'CNY') === 'EUR' ? 'EUR' : 'CNY' : (c => PAY.includes(c) ? c : 'EUR')(store.get('cur2', 'EUR'));")
S("  let cur$ =", "say$ = n => { if (!EU())", "say$ = n => { if (!ZH) return wr$(YU.num(trim$(n / D.rate.CNY * rate(cur$))), cur$, 1); if (!EU())")
S("  const BAND = [", ", band = i => BAND[i][+EU()];", r""", CUTS = { EUR: [15, 40, 70, 140, 420], GBP: [12, 35, 60, 120, 350], USD: [15, 45, 75, 150, 450], CNY: [100, 300, 500, 1000, 3000] }, LIM = { song: { EUR: 40, GBP: 35, USD: 45, CNY: 300 }, ri: { EUR: 20, GBP: 18, USD: 22, CNY: 150 } };
  /* 外文页的价钱档：挑了哪种钱，就按那种钱的整数分 */
  const amt = n => wr$(YU.num(n), cur$, 1), val$ = w => cost(w) / D.rate.CNY * rate(cur$), under$ = n => T`${amt(n)}以内¦价钱档，0 是写好的价，比如 15 €`, band = i => { if (ZH) return BAND[i][+EU()]; const a = CUTS[cur$][i - 1], b = CUTS[cur$][i]; return !a ? under$(b) : !b ? T`${amt(a)}以上¦价钱档，0 是写好的价，比如 420 €` : FR ? `${YU.num(a)}–${amt(b)}` : `${amt(a)}–${YU.num(b)}`; }, inBand = (w, i) => { const [v, a, b] = ZH ? [cost(w), BAND[i][2], BAND[i][3]] : [val$(w), CUTS[cur$][i - 1] || 0, CUTS[cur$][i] || 1e12]; return v >= a && v < b; };""")

# ---------------------------------------------------------------- 状态、口味
S("  const STATE =", "zao: ['还早',", "zao: [T('还早¦状态'),")
S("  const STATE =", "ke: ['能喝了',", "ke: [T('能喝了¦状态'),")
S("  const STATE =", "hao: ['正好',", "hao: [T('正好¦状态'),")
S("  const STATE =", "zhua: ['该抓紧',", "zhua: [T('该抓紧¦状态'),")
S("  const STATE =", "guo: ['多半过了',", "guo: [T('多半过了¦状态'),")
L("  const LEV = [", r'''  const LEV = [['body', T('轻重¦口味尺子'), [T('轻¦轻重'), T('偏轻¦轻重'), T('不轻不重¦轻重'), T('偏厚¦轻重'), T('很厚¦轻重')]], ['tan', T('涩¦口味尺子'), [T('几乎没有¦涩'), T('不太涩¦涩'), T('有一点¦涩'), T('挺涩¦涩'), T('很涩¦涩')]], ['acid', T('酸¦口味尺子'), [T('很低¦酸'), T('偏低¦酸'), T('适中¦酸'), T('偏高¦酸'), T('很高¦酸')]], ['alc', T('酒劲¦口味尺子'), [T('低¦酒劲'), T('偏低¦酒劲'), T('适中¦酒劲'), T('偏高¦酒劲'), T('高¦酒劲')]]];''')
for a in ['轻巧好入口', '酸爽开胃', '柔顺不涩', '厚实浓郁', '涩劲足', '带甜味', '带气泡']:
    S("  const TASTE =", "['" + a + "',", "[T('" + a + "'),")
L("  const rung = (w, i) =>", r'''  /* 口味一句话分两截：前一截说轻重，后一截挑最显眼的一样 */
  const FEEL = [T('轻¦口味一句话的前半截，说这酒的轻重'), T('偏轻¦口味一句话的前半截'), T('不轻不重¦口味一句话的前半截'), T('偏厚¦口味一句话的前半截'), T('很厚¦口味一句话的前半截')], FEEL2 = [T('几乎不涩¦口味一句话的后半截'), T('不太涩¦口味一句话的后半截'), T('有点涩¦口味一句话的后半截'), T('挺涩¦口味一句话的后半截'), T('很涩¦口味一句话的后半截')];
  const rung = (w, i) => clamp(Math.round(w.lev[i]), 1, 5) - 1, feel = w => { const t = rung(w, 1); return FEEL[rung(w, 0)] + SEP + (w.sweet ? w.sweet > 1 ? T('甜口¦口味一句话的后半截') : T('带甜¦口味一句话的后半截') : w.fizz && t < 3 ? T('带气¦口味一句话的后半截') : t === 2 && w.lev[2] >= 4 ? T('酸爽¦口味一句话的后半截') : FEEL2[t]); };''')

# ---------------------------------------------------------------- 搜
A("  const flat = s =>", r'''  /* 两个名字其实是一个：外文页上“译名”常常就是原文名，别写两遍 */ const twin = (a, b) => !ZH && sq(a) === sq(b);
  /* 外文页：没对上的时候先扔掉的虚字 */ const STOP = new Set('le la les un une des du de et a au aux avec pour sur mon ma vin vins rouge rouges bouteille bouteilles quel quelle the an of with for and my wine wines red reds bottle bottles some from in'.split(' '));''')
S("  for (const w of WS) { const N = [", "w.cls].filter(Boolean); w.nm", "w.cls, !ZH && T(w.cls)].filter(Boolean); w.nm")
S("    const all = L => WS.filter(", "/* 酒标上的“一级园", "if (!ZH && k.length > 1 && !all(k).length) { const l = k.filter(x => !STOP.has(x)); if (l.length) k = l; } /* 酒标上的“一级园")

# ---------------------------------------------------------------- 替我挑、档次
S("  const dv = w =>", "two = w => (w.fd2 ??= (w.fd || '').split('|').slice(0, 2).join('|')), one1 = w => (w.fd || '').split('|')[0];",
  "/* 配菜拿中文菜名认：译本里 fd 是译名，原来的中文在 fz 里 */ fz = w => w.fz || w.fd || '', two = w => (w.fd2 ??= fz(w).split('|').slice(0, 2).join('|')), one1 = w => fz(w).split('|')[0];")
S("  const KIT = {", "ruan: ['怕酸怕涩的',", "ruan: [T('怕酸怕涩的'),")
S("  const KIT = {", "w => cost(w) >= 300 &&", "w => (ZH ? cost(w) >= 300 : val$(w) >= LIM.song[cur$]) &&")
S("  const KIT = {", "w => best(w) && cost(w) <= 150]", "w => best(w) && (ZH ? cost(w) <= 150 : val$(w) <= LIM.ri[cur$])]")
S("  const KIT = {", "kai: ['今晚就能开',", "kai: [T('今晚就能开'),")
S("  const KIT = {", "fang: ['买了放着',", "fang: [T('买了放着'),")
S("    niu: ['牛排羊排',", "niu: ['牛排羊排',", "niu: [T('牛排羊排¦一类菜'),")
S("    niu: ['牛排羊排',", "dun: ['红烧炖肉',", "dun: [T('红烧炖肉¦一类菜'),")
S("    niu: ['牛排羊排',", "cai: ['家常小炒',", "cai: [T('家常小炒¦一类菜'),")
S("    niu: ['牛排羊排',", "ji: ['鸡鸭',", "ji: [T('鸡鸭¦一类菜'),")
S("    niu: ['牛排羊排',", "huo: ['烧烤火锅',", "huo: [T('烧烤火锅¦一类菜'),")
S("    niu: ['牛排羊排',", "yu: ['鱼虾',", "yu: [T('鱼虾¦一类菜'),")
S("    niu: ['牛排羊排',", "tang: ['甜点和奶酪',", "tang: [T('甜点和奶酪¦一类菜'),")
S("    niu: ['牛排羊排',", "|鱼(?!香)|虾|海参|蟹|贝|三文|鳝|鱿/.test(w.fd || '')" if False else "/鱼(?!香)|虾|海参|蟹|贝|三文|鳝|鱿/.test(w.fd || '')", "/鱼(?!香)|虾|海参|蟹|贝|三文|鳝|鱿/.test(fz(w))")
S("    niu: ['牛排羊排',", "/奶酪|芝士|巧克力|蛋糕|甜点|布丁|山楂/.test(w.fd || '')", "/奶酪|芝士|巧克力|蛋糕|甜点|布丁|山楂/.test(fz(w))")
A("    niu: ['牛排羊排',", r'''  /* 外文页：没有“国内有标价的”这一样；带价钱的两样，名字跟着挑的那种钱走 */
  if (!ZH) delete KIT.guo; const kitN = k => ZH || !LIM[k] ? KIT[k][0] : k === 'song' ? T`送人拿得出手（${amt(LIM.song[cur$])}起）¦筛选按钮，0 是写好的价，比如 40 €` : T`天天喝的（${amt(LIM.ri[cur$])}以内）¦筛选按钮，0 是写好的价，比如 20 €`;''')
S("  const RK = D.ranks || [],", "return a === 'tier' ? b : r ? (b ? `${r.zh} ${r.lv[b - 1]}` : r.zh) : '';", "return a === 'tier' ? cap(T(b)) : r ? (b ? T(r.zh) + (ZH ? ' ' : ' · ') + T(r.lv[b - 1]) : T(r.zh)) : '';")
S("  const TIER = {", "名庄: '名气大、价也高的。'", "名庄: T('名气大、价也高的。')")
S("  const TIER = {", "代表: '最能代表那个地方的。'", "代表: T('最能代表那个地方的。')")
S("  const TIER = {", "常见: '铺子里、超市里好找的。'", "常见: T('铺子里、超市里好找的。')")
S("  const TIER = {", "新锐: '这些年冒头的，名气还不大。'", "新锐: T('这些年冒头的，名气还不大。')")
for a in ["西班牙的“单一庄园”（Vino de Pago）：一座庄园自己的地，就算一个法定产区。先收了一款。", "1855 年巴黎办博览会，波尔多的酒商给酒庄排的五个等级，到现在只动过两回。榜上一共 61 家，这里一家不缺。送礼时提这个，懂酒的人都认得。", "圣埃美隆自己排的名次，大概十年重排一次，最近一次是 2022 年。一级有 14 家，这里都有；底下的列级庄有 71 家，先收了几家。", "格拉夫的列级，1959 年定下来的，不分高低。现在做红酒的有 12 家，这里都有。", "中级庄，梅多克里没进 1855 那张名单的好酒庄，每隔几年重评，分三档。", "勃艮第排的是地，不是酒庄：特级园最高，往下是一级园、村级、大区级。", "博若莱分三层，十个特级村最高，往下是村庄级、大区级。", "意大利管得最严的一档产区，瓶口贴着带编号的封签。", "里奥哈按出厂前存了多久分：特级珍藏至少五年，珍藏三年，陈酿两年。", "澳大利亚拍卖行兰顿照历年拍卖的成绩排的，2023 年版分两档。", "宁夏贺兰山东麓自己评的，从五级往上升，还没有一级。"]:
    S("  const TIER = {", "'" + a + "'", "T('" + a + "')")
S("  const hit = w =>", "best(w) && cost(w) >= BAND[F.p][2] && cost(w) < BAND[F.p][3])", "best(w) && inBand(w, F.p))")
S("  const hit = w =>", "(w.fd || '').includes(F.f)", "goes(w, F.f)")
A("  const hit = w =>", r'''  /* 配某一道菜：外文页连当地家常菜（D.lei，按酒的类型分）一起找，不管重音 */ const LEI = D.lei || {}, goes = (w, f) => ZH ? (w.fd || '').includes(f) : (w.fdx ??= flat([w.fd, ...(LEI[w.type] || [])].join(' | '))).includes(flat(f));''')
for a in ['先看名气大的', '价钱低的在前', '价钱高的在前', '现在正好喝的在前']:
    S("  const SORT = {", "['" + a + "',", "[T('" + a + "'),")

# ---------------------------------------------------------------- 按需要去取
S("  D.geo = (k, d) =>", "D.say = d => Object.assign(D.text ||= {}, glue(d)); D.rsay = d => Object.assign(D.rtext ||= {}, glue(d));",
  "/* 外文页两份都可能来：data/<语言>/ 里译好的放 text、rtext，中文原来的放 text0、rtext0 */ const own = () => ZH || ((document.currentScript || {}).src || '').includes(`data/${LG}/`), into = (k, d) => Object.assign(D[own() ? k : k + '0'] ||= {}, glue(d)); D.say = d => into('text', d); D.rsay = d => into('rtext', d);")
S(" geo = cc =>", "text = w => w.tc >= 0 ? grab(`data/t-${w.tc}.js`).then(() => 1, () => 0) : Promise.resolve(0);",
  "text = w => !(w.tc >= 0) ? Promise.resolve(0) : (ZH || D.yi && !D.yi.w.includes(w.id) ? Promise.resolve() : grab(`data/${LG}/t-${w.tc}.js`).catch(() => { })).then(() => !ZH && (D.text || {})[w.id] ? 1 : grab(`data/t-${w.tc}.js`).then(() => 1, () => 0));")
A(" geo = cc =>", r'''  /* 这一款的长介绍。外文页还没译的：能算的照样是外文（价、怎么喝、差不多的），成段的话只有中文，整篇放在最底下（cn） */
  const words = w => { const a = (D.text || {})[w.id]; if (a || ZH) return a || {}; const z = (D.text0 || {})[w.id]; return z ? { cn: z, one: w.one || z.one, ps: z.ps, rel: z.rel, gu: z.gu, serve: z.serve, alt: (z.alt || []).map(x => [x[0]]) } : {}; };''')

# ---------------------------------------------------------------- 这个地方的介绍
A("  /* 这个地方的介绍 */", r'''  const rhtml = (l, z) => l.map(([h, x]) => Array.isArray(x) ? `<p class="src">${esc(h)}${z ? '：' : COL}${x.map(([a, u]) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(a)}</a>` : esc(a)).join(z ? '、' : ', ')}</p>` : `<h3>${esc(h)}</h3><p>${esc(x)}</p>`).join('');
  /* 外文页：这个地方的长文还只有中文的。名单在 D.yi.rz 里，点开“细说”才去取中文那份；没给名单就一开始把中文那份也取来（见最底下） */ const YR = !ZH && D.yi && D.yi.rz, onlyZh = id => !ZH && !(D.rtext || {})[id] && (YR ? YR.includes(id) : !!(D.rtext0 || {})[id]);''')
S("    $('crumb').innerHTML", 'data-r="">世界</button>', 'data-r="">${T(\'世界\')}</button>')
S("    $('crumb').innerHTML", "r ? r.zh : '红酒，按产地翻'", "r ? r.zh : T('红酒，按产地翻')")
S("    $('crumb').innerHTML", "$('rEn').hidden = !r;", "$('rEn').hidden = !r || twin(r.zh, r.name);")
S("    $('crumb').innerHTML", "看这 ${c} 款酒", "${T`看这 ${nu(c)} 款酒`}")
S("    $('crumb').innerHTML", "[['k', '替我挑'], ['p', '按价钱'], ['t', '按口味'], ['d', '配菜'], ['s', '现在能喝']]", "[['k', T('替我挑')], ['p', T('按价钱')], ['t', T('按口味')], ['d', T('配菜¦首页按钮，按配什么菜来找')], ['s', T('现在能喝')]]")
S("    $('rLine').textContent", "`${WS.length} 款红酒，来自 ${TOP.filter(x => x.count0).length} 个国家；地图上标了 ${D.regions.filter(x => x.level > 1).length} 个产区。", "T`${nu(WS.length)} 款红酒，来自 ${TOP.filter(x => x.count0).length} 个国家；地图上标了 ${nu(D.regions.filter(x => x.level > 1).length)} 个产区。")
S("    const facts = r ?", "['红葡萄', r.gr.map(gz).join('、')]", "[T('红葡萄'), YU.list(r.gr.map(gz))]")
S("    const facts = r ?", "['这里收了', `${c}\\u00a0款${on() ? '合你条件的' : ''}${priceSpan(at)}`]", "[T('这里收了'), gotLine(c)]")
S("    const facts = r ?", "`<span>${on() ? '这里没有合你条件的。' : '这里还没收酒。'}${l.length ? '附近有：' : ''}</span>", "`<span>${run(on() ? T('这里没有合你条件的。') : T('这里还没收酒。'), l.length && T('附近有：'))}</span>")
S("    $('rMore').innerHTML", """long ? long.map(([h, x]) => Array.isArray(x) ? `<p class="src">${esc(h)}：${x.map(([a, u]) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(a)}</a>` : esc(a)).join('、')}</p>` : `<h3>${esc(h)}</h3><p>${esc(x)}</p>`).join('') + '<button type="button" class="sub" data-fold>收起来</button>' : '';""",
  """long || zw ? (long ? rhtml(long, ZH) : `<p class="nozh">${T('这个地方的细说暂时只有中文。')}</p>${(D.rtext0 || {})[at] ? `<div class="zw" lang="zh-CN">${rhtml(D.rtext0[at], 1)}</div>` : ''}`) + `<button type="button" class="sub" data-fold>${T('收起来')}</button>` : '';""")
S("    $('rMore').innerHTML", "    $('rMore').innerHTML = ", "    const zw = r && onlyZh(at); $('rMore').innerHTML = ")
S("    $('rMore').innerHTML", "$('rBtn').hidden = !long &&", "$('rBtn').hidden = !long && !zw &&")
S("  function years(id)", "['好年份', `${top.slice(0, 7).join('、')}${low.length ? `。差一点的：${low.slice(0, 4).join('、')}` : ''}`]", "[T('好年份'), low.length ? T`${YU.list(top.slice(0, 7))}。差一点的：${YU.list(low.slice(0, 4))}¦两个空都是一串年份` : YU.list(top.slice(0, 7))]")
S("  const CONT = [", "['亚洲',", "[T('亚洲'),")
S("  const CONT = [", "['欧洲',", "[T('欧洲'),")
S("  const CONT = [", "['美洲',", "[T('美洲'),")
S("  const CONT = [", "['大洋洲',", "[T('大洋洲'),")
S("  const CONT = [", "['非洲',", "[T('非洲'),")
S("    if (!r) { /*", "[['别处',", "[[T('别处¦大洲名单里没归进去的国家'),")
S("    if (!r) { /*", "<p>还没收酒的</p>", "<p>${T('还没收酒的¦小标题，后面是国家名')}</p>")
S("    if (!r) { /*", "${none.length} 个国家</button>", "${T`${none.length} 个国家`}</button>")
S("    const cap = innerWidth < 1000", "${r.level === 1 ? '往下分' : '再往下分'}", "${r.level === 1 ? T('往下分¦小标题，后面是这个国家底下的产区') : T('再往下分¦小标题，后面是更小的产区')}")
S("    const cap = innerWidth < 1000", "还有 ${kids.length - cap} 个</button>", "${T`还有 ${kids.length - cap} 个¦按钮，还有几个产区没列出来`}</button>")
L("  function priceSpan(id)", r'''  /* “这里收了”那一行：几款、从多少钱到多少钱、一半不超过多少 */
  function gotLine(c) {
    const a = HIT.filter(w => under(w, at)), l = a.filter(best).map(cost).sort((x, y) => x - y), k = nu(c), f = on(), lo = say$(l[0]), hi = say$(l[l.length - 1]), mid = say$(l[l.length >> 1]);
    const s = l.length > 4 ? f ? T`${k}\u00a0款合你条件的，${lo}到 ${hi}，一半不超过 ${mid}¦后三个空是写好的价` : T`${k}\u00a0款，${lo}到 ${hi}，一半不超过 ${mid}¦后三个空是写好的价` : l.length > 1 ? f ? T`${k}\u00a0款合你条件的，${lo}到 ${hi}¦后两个空是写好的价` : T`${k}\u00a0款，${lo}到 ${hi}¦后两个空是写好的价` : f ? T`${k}\u00a0款合你条件的` : T`${k}\u00a0款`;
    return s + (l.length > 1 && a.filter(w => w.tier === '名庄').length > a.length * .5 ? T('。收的多半是名庄，同一个地方的普通酒便宜得多¦接在“12 款，28 € 到 420 €，一半不超过 60 €”后头，译文开头照样带句号和空格，末尾不带') : '');
  }''')
S("  const box$ = () =>", "我有的 ${cellar.size}", "${T`我有的 ${cellar.size}¦按钮，后头是几瓶`}")
S("  const box$ = () =>", "想买的 ${wish.size}", "${T`想买的 ${wish.size}¦按钮，后头是几瓶`}")

# ---------------------------------------------------------------- 柜子
S("  const vtx = w =>", "zh: w.zh,", "zh: w.han || w.zh,")
S("const brief = s =>", "s.replace(/（[^）]*）/g, '')", "s.replace(ZH ? /（[^）]*）/g : /\\s*[（(][^）)]*[）)]/g, '')")
S("  const plate = r =>", "name: r.name.replace(/\\s*\\([^)]*\\)/g, ''), zh: brief(r.zh),", "name: twin(brief(r.zh), brief(r.name)) ? '' : r.name.replace(/\\s*\\([^)]*\\)/g, ''), zh: brief(r.zh),")
S("  const price = w =>", "if (!p) return '没查到价'; const [a, b, c] = cash(p); return", "if (!p) return T('没查到价'); const [a, b, c] = cash(p); if (!ZH) { const s = (a ? a + '\\u00a0' : '') + b; return stale(p) ? T`${s}（旧价）¦0 是写好的价，这个价是好久以前看到的` : s; } return")
S("  const tail = w =>", "[(y ? y + ' 年的，' : '') + stat(w, y), 1]", "[y ? T`${y} 年的，${stat(w, y)}¦柜子上瓶子底下的小字，1 是“还早”“正好”这样的状态` : cap(stat(w, y)), 1]")
S("  const tail = w =>", "[y ? `我有 ${y} 年的` : '我有这瓶', 1]", "[y ? T`我有 ${y} 年的¦柜子上瓶子底下的小字` : T('我有这瓶'), 1]")
S("  const tail = w =>", "['想买　' + price(w), 1]", "[T`想买　${price(w)}¦柜子上瓶子底下的小字，0 是写好的价`, 1]")
S("      for (const k of kids) {", "few ? `看全 ${a.length} 款 ›` : `${a.length} 款`", "few ? T`看全 ${nu(a.length)} 款 ›¦柜子上牌子底下的小字` : T`${nu(a.length)} 款`")
S("      const rest = l.filter(", "name: '没细分的', sub: `${rest.length} 款`", "name: T('没细分的¦柜子上牌子的名字，底下是没写明哪个小产区的酒'), sub: T`${nu(rest.length)} 款`")
S("    shown = out; const else_", "`${esc(R.get(at).zh)}这儿没有合条件的，别处有 ${else_} 款。<button type=\"button\" data-r=\"\">到全世界看</button>` : '没有合条件的。去掉一两个条件试试。'", "`${T`${esc(R.get(at).zh)}这儿没有合条件的，别处有 ${nu(else_)} 款。¦0 是产区名`}<button type=\"button\" data-r=\"\">${T('到全世界看')}</button>` : T('没有合条件的。去掉一两个条件试试。')")
S("    shown = out; const else_", "return `这个地方还没收酒。<button", "return `${T('这个地方还没收酒。')}<button")
S("    shown = out; const else_", "p ? `去看${esc(p.zh)}的 ${n(p.id)} 款` : '回到世界，看看别的国家'", "p ? T`去看${esc(p.zh)}的 ${nu(n(p.id))} 款¦按钮，0 是上一级产区的名字` : T('回到世界，看看别的国家')")
S("    shown = out; const else_", "`再摆 ${Math.min(left, bat)} 款（还有 ${left} 款）`", "T`再摆 ${nu(Math.min(left, bat))} 款（还有 ${nu(left)} 款）`")
S("    $('cnt').innerHTML", 'data-r="">世界</button>', 'data-r="">${T(\'世界\')}</button>')
S("    $('cnt').innerHTML", """${F.q ? `搜“${esc(F.q)}”，${ASK.loose || ASK.part ? '没有正好对上的，差一点的有 ' : ASK.drop && ASK.drop.length ? `没认出“${esc(ASK.drop.join(' '))}”，别的对得上的有 ` : ''}` : F.mine ? '我有的，' : F.want ? '想买的，' : F.f ? `配“${esc(F.f)}”，` : ''}${l.length} 款${cutn ? '。每个地方先摆几瓶，点牌子看全' : ''}</span>${on() ? '<button type="button" id="off">不筛了</button>' : ''}<button type="button" id="cur">价钱换成${EU() ? '人民币' : '欧元'}</button>`;""",
  """${tally(l.length)}${cutn ? T('。每个地方先摆几瓶，点牌子看全¦接在“397 款”后头，译文开头照样带句号和空格，末尾不带') : ''}</span>${on() ? `<button type="button" id="off">${T('不筛了')}</button>` : ''}${ZH ? `<button type="button" id="cur">价钱换成${EU() ? '人民币' : '欧元'}</button>` : `<span class="cur" role="group" aria-label="${T('价钱用哪种钱看')}">${PAY.map(c => `<button type="button" data-cur="${c}" aria-pressed="${c === cur$}">${c}</button>`).join('')}</span>`}`;""")
S("    grid.innerHTML = out.map(", "${esc(x.sub.replace(' ›', ''))}，点开只看这里", "${esc(x.sub.replace(' ›', ''))}${SEP}${T('点开只看这里¦接在“看全 169 款，”后头，小写开头')}")
S("    grid.innerHTML = out.map(", """<p class="en">${esc(x.w.name)}</p><p class="f">${esc(x.sub)}，${esc(feel(x.w))}</p>""", """${twin(x.w.zh, x.w.name) ? '' : `<p class="en">${esc(x.w.name)}</p>`}<p class="f">${esc(x.sub)}${SEP}${esc(feel(x.w))}</p>""")
A("  const clearF = () =>", r'''  /* 柜子头上那句：搜的是什么、有几款 */
  const tally = m => { const k = nu(m), q = esc(F.q); return F.q ? ASK.loose || ASK.part ? T`搜“${q}”，没有正好对上的，差一点的有 ${k} 款` : ASK.drop && ASK.drop.length ? T`搜“${q}”，没认出“${esc(ASK.drop.join(' '))}”，别的对得上的有 ${k} 款` : T`搜“${q}”，${k} 款` : F.mine ? T`我有的，${k} 款` : F.want ? T`想买的，${k} 款` : F.f ? T`配“${esc(F.f)}”，${k} 款¦0 是菜名` : T`${k} 款`; };''')
S("  $('cnt').onclick = $('none')", "else if (b.id === 'off') hold(clearF);", "else if (b.dataset.cur) { cur$ = b.dataset.cur; store.set('cur2', cur$); hold(again); } else if (b.id === 'off') hold(clearF);")

# ---------------------------------------------------------------- 筛选条
S("  const SF = {", "{ yes: '能喝的都算', zao: '还早，先放着', ke: '能喝，再放更好', hao: '正是时候', zhua: '该抓紧喝', guo: '多半过了' }", "{ yes: T('能喝的都算'), zao: T('还早，先放着'), ke: T('能喝，再放更好'), hao: T('正是时候'), zhua: T('该抓紧喝'), guo: T('多半过了¦筛选按钮') }")
S("  const SF = {", "KIT[k][0].replace(/（.*/, '')).join('＋')", "bare(kitN(k))).join(PLUS)")
S("  const SF = {", "['k', '替我挑',", "['k', T('替我挑'),")
S("  const SF = {", "['d', '配什么菜', () => (x => x && '配' + x)([kn(1), F.f].filter(Boolean).join('＋'))]", "['d', T('配什么菜'), () => (x => x && T`配${x}¦筛选条上，0 是菜名，或者“牛排羊排”这样的一类菜`)([low(kn(1)), F.f].filter(Boolean).join(PLUS))]")
S("  const SF = {", "['p', '价钱',", "['p', T('价钱'),")
S("  const SF = {", "['t', '口味',", "['t', T('口味'),")
S("  const SF = {", "['s', '现在能不能喝',", "['s', T('现在能不能喝'),")
S("  const SF = {", "['g', '葡萄',", "['g', T('葡萄'),")
S("  const SF = {", "['c', '档次',", "['c', T('档次'),")
S("  const SF = {", "['sort', '排法',", "['sort', T('排法'),")
S("    const box = (k, zh, m, o) =>", "box('mine', '我有的',", "box('mine', T('我有的¦筛选条上，后头跟着几瓶'),")
S("    const box = (k, zh, m, o) =>", "box('want', '想买的',", "box('want', T('想买的¦筛选条上，后头跟着几瓶'),")
S("    const cnt = f =>", "还有 ${l.length - m} 种</button>", "${T`还有 ${l.length - m} 种¦按钮，还有几种葡萄没列出来`}</button>")
S("    const cnt = f =>", "`<i>${c}</i>`", "`<i>${nu(c)}</i>`")
S("    const kitB = k =>", "b(k, KIT[k][0],", "b(k, kitN(k),")
S("    if (open === 'k') { h =", "say = '能一起点两三样，比如“怕酸怕涩的”加“今晚就能开”。';", "say = T('能一起点两三样，比如“怕酸怕涩的”加“今晚就能开”。');")
S("    if (open === 'k') { h =", "say = '想配某一道菜，在最上面搜菜名就行，比如“红烧肉”。';", "say = T('想配某一道菜，在最上面搜菜名就行，比如“红烧肉”。¦外文换一道当地人熟的菜');")
S("    if (open === 'k') { h =", "inBand" if False else "BAND.map((x, i) => b(i, band(i), F.p === i, cnt(() => { F.p = i; }))).join('') + kitB('guo'); say = '国内有标价的按国内的算；没有的，拿国外的标价折成人民币，没算关税和运费。';", "BAND.map((x, i) => b(i, band(i), F.p === i, cnt(() => { F.p = i; }))).join('') + (ZH ? kitB('guo') : ''); say = ZH ? '国内有标价的按国内的算；没有的，拿国外的标价折成人民币，没算关税和运费。' : T('价钱是在各国店里看到的标价，折成你挑的那种钱，没算关税和运费。');")
S("    if (open === 's') { h =", "say = '按每款酒现在在卖的那一年算的。家里那瓶是哪年的，点开酒再选。';", "say = T('按每款酒现在在卖的那一年算的。家里那瓶是哪年的，点开酒再选。');")
S("    if (open === 'c') { h =", "say = a === 'tier' ? TIER[i] : RSAY[a] || '名庄是名气大、价也高的；代表是最能代表那个地方的；常见的铺子里好找；新锐是这些年冒头的；平价的一百来块以下。后面几样是官方或行里排的名次，点一个看它是什么。';",
  "say = a === 'tier' ? ZH || i !== '平价' ? TIER[i] : T`${amt(CUTS[cur$][0])}以下的。¦“平价”那一档的说明，0 是写好的价` : RSAY[a] || (ZH ? '名庄是名气大、价也高的；代表是最能代表那个地方的；常见的铺子里好找；新锐是这些年冒头的；平价的一百来块以下。后面几样是官方或行里排的名次，点一个看它是什么。' : T`名庄是名气大、价也高的；代表是最能代表那个地方的；常见的铺子里好找；新锐是这些年冒头的；平价的在 ${amt(CUTS[cur$][0])}以下。后面几样是官方或行里排的名次，点一个看它是什么。`);")
S("    if (open === 'c') { h =", "return b(c, x ? x.lv[i - 1] : gradeOf(c),", "return b(c, x ? T(x.lv[i - 1]) : gradeOf(c),")

# ---------------------------------------------------------------- 搜到的
L("  const WORD = [", r'''  /* 照意思找：几样常说的话对到“替我挑”“口味”“档次”上。先压平再比，外文没有重音 */
  const WORD = ZH ? [[/不涩|怕涩|怕酸|柔顺|顺口|好入口/, 'ruan'], [/送礼|^送|送给|送人|过节|拜年|礼品|礼盒|礼物|请客|宴客/, 'song'], [/便宜|口粮|天天喝|日常喝/, 'ri'], [/牛排|羊排|牛柳|战斧/, 'niu'], [/炖|红烧|卤|牛腩|羊肉|牛肉/, 'dun'], [/火锅|烧烤|烤串|撸串/, 'huo'], [/家常|下饭|炒菜|小炒/, 'cai'], [/鸡|鸭|鹅/, 'ji'], [/鱼|虾|海鲜|蟹/, 'yu'], [/甜点|蛋糕|巧克力|奶酪/, 'tang'], [/今晚|马上喝|现在能喝/, 'kai'], [/收藏|窖藏|能放|放着/, 'fang'], [/国内|京东|天猫|淘宝/, 'guo'], [/甜/, 't:tian'], [/酸/, 't:suan'], [/浓|厚重|饱满/, 't:hou'], [/清爽|轻|淡/, 't:qing'], [/气泡|带气/, 't:qi'], [/贵的|高档|高端|名庄|顶级|好酒/, 'c:tier/名庄']]
    : FR ? [[/(?:peu|pas|sans|moins) (?:de )?(?:tann|acid)|souple|facile a boire/, 'ruan'], [/cadeau|offrir|invite|anniversaire|\bnoel\b/, 'song'], [/pas cher|bon marche|petit (?:prix|budget)|quotidien|tous les (?:jours|soirs)|en semaine/, 'ri'], [/steak|entrecote|cote de boeuf|onglet|magret|agneau|gigot|viande rouge/, 'niu'], [/daube|ragout|mijot|bourguignon|pot[- ]au[- ]feu|brais|joue|civet|boeuf|cassoulet/, 'dun'], [/barbecue|grillade|brochette|merguez|fondue/, 'huo'], [/legume|\bsaute\b|\bwok\b|\briz\b|cuisine de tous/, 'cai'], [/poulet|volaille|canard|pintade|dinde|\boie\b/, 'ji'], [/poisson|crevette|fruits de mer|saumon|\bthon\b|crabe|homard/, 'yu'], [/dessert|gateau|chocolat|fromage/, 'tang'], [/ce soir|maintenant|tout de suite|pret a boire/, 'kai'], [/\bgarder\b|de garde|\bcave\b|vieillir|conserver/, 'fang'], [/sucre|moelleux|\bdoux\b/, 't:tian'], [/acid|\bvif\b|\bfrais\b|fraicheur/, 't:suan'], [/puissant|corse|charpente|\briche|concentre|\bample/, 't:hou'], [/leger|fluide/, 't:qing'], [/tanni/, 't:se'], [/grand nom|prestig|haut de gamme|\bcher\b|celebre/, 'c:tier/名庄']]
      : [[/(?:not|no|low|less) (?:in )?(?:tann|acid)|smooth|\bsoft\b|easy[- ]drinking/, 'ruan'], [/\bgift|present\b|birthday|christmas|impress|dinner party/, 'song'], [/cheap|budget|every ?day|weeknight|bargain|affordable|good value/, 'ri'], [/steak|rib ?eye|sirloin|\blamb|red meat/, 'niu'], [/stew|brais|pot roast|casserole|bourguignon|short rib|\bbeef/, 'dun'], [/barbecue|\bbbq\b|grill|kebab|skewer|hot ?pot/, 'huo'], [/stir[- ]?fr|vegetable|tofu|home cooking/, 'cai'], [/chicken|\bduck|goose|turkey|poultry/, 'ji'], [/\bfish|prawn|shrimp|seafood|salmon|\btuna\b|\bcrab|lobster/, 'yu'], [/dessert|\bcake|chocolate|cheese/, 'tang'], [/tonight|right now|drink now|ready to drink/, 'kai'], [/cellar|to keep|lay down|\bageing|\baging|\bage\b/, 'fang'], [/sweet/, 't:tian'], [/acid|crisp|\bfresh/, 't:suan'], [/full[- ]?bod|\bbold\b|\brich\b|powerful|\bbig red/, 't:hou'], [/\blight/, 't:qing'], [/tanni|grippy/, 't:se'], [/big name|famous|prestig|luxur|expensive|top[- ]end/, 'c:tier/名庄']];
  const WHITE = ZH ? /白葡萄酒|干白|白酒|冰酒|冰白|起泡|气泡酒|香槟|桃红|粉红|甜白|贵腐|雷司令|霞多丽|长相思|灰皮诺|琼瑶浆|滴金|伊甘|莫斯卡托|普罗塞克|white wine|vin blanc|champagne|ice ?wine|prosecco|riesling|chardonnay|sauvignon blanc|yquem|moscato/ : /vins? blancs?\b|white wines?\b|\bwhites?$|\bblancs? sec|champagne|cremant|\bcava\b|effervescent|petillant|sparkling|ice ?wine|vins? de glace|prosecco|riesling|chardonnay|sauvignon blanc|chenin|viognier|pinot gri[sg]|gewurztraminer|\byquem|sauternes|moscato|vins? roses?\b|\brose wines?/, NOT = ZH ? /怕|不|别|少/ : FR ? /\b(?:pas|peu|sans|moins|trop)\b/ : /\b(?:not|no|less|without|too|low)\b/;''')
S("  const dish = s =>", "const dish = s => { const t =", """const dish = s => { if (!ZH) { /* 先整句找，再从长的字找起 */ const l = s.split(/[^\\p{L}\\p{N}]+/u).filter(x => x.length > 2 && !STOP.has(flat(x))).sort((a, b) => b.length - a.length); for (const x of [s.trim(), ...l.flatMap(x => /s$/i.test(x) ? [x, x.slice(0, -1)] : [x])]) if (flat(x).length > 2) { const c = WS.filter(w => goes(w, x)).length; if (c) return [x, c]; } return null; } const t =""")
S("  function look(s) {", "/怕|不|别|少/.test(raw)", "NOT.test(raw)")
S("    const okR = rs.filter(", "`${p.v} 年份的价`", "T`${p.v} 年份的价`")
S("    const okR = rs.filter(", "'没含税'", "T('没含税')")
S("    const okR = rs.filter(", "${a.join('，')}", "${a.join(SEP)}")
S("    const wr = w =>", "((R.get(w.reg) || {}).zh || '').includes(w.cls) ? '' : w.cls, born(w, o) ? `看 ${y} 年的` : '']", "((R.get(w.reg) || {}).zh || '').includes(w.cls) ? '' : T(w.cls), born(w, o) ? T`看 ${y} 年的¦搜到的酒底下的小字，点开就看这一年` : '']")
S("    const wr = w =>", "cost$(w), w.name), hw = o.part ? '没有样样都对上的，最像的是这些' : o.loose ? '没有正好对上的，是不是这些' : o.drop.length ? `没认出“${esc(o.drop.join(' '))}”，先按“${esc(o.k.filter(x => !o.drop.includes(x)).join(' '))}”找的` : '酒';",
  "cost$(w), twin(w.zh, w.name) ? '' : w.name), hw = o.part ? T('没有样样都对上的，最像的是这些') : o.loose ? T('没有正好对上的，是不是这些') : o.drop.length ? T`没认出“${esc(o.drop.join(' '))}”，先按“${esc(o.k.filter(x => !o.drop.includes(x)).join(' '))}”找的` : T('酒¦搜到的分栏，小标题');")
S("    const A = part(", "part('产区',", "part(T('产区¦搜到的分栏，小标题'),")
S("    const A = part(", "r.count0 ? `${r.count0} 款` : '', r.name)", "r.count0 ? T`${nu(r.count0)} 款` : '', twin(r.zh, r.name) ? '' : r.name)")
S("    const A = part(", "${l.length} 款都摆出来</button>", "${T`${nu(l.length)} 款都摆出来¦按钮`}</button>")
S("    const A = part(", "part('名字差一点的',", "part(T('名字差一点的¦搜到的分栏，小标题'),")
S("    const A = part(", "part('葡萄',", "part(T('葡萄'),")
S("    const A = part(", "G[g].zh, G[g].name || '', `${c} 款`)", "G[g].zh, twin(G[g].zh, G[g].name) ? '' : G[g].name || '', T`${nu(c)} 款`)")
S("    const A = part(", "part('照你说的挑',", "part(T('照你说的挑¦搜到的分栏，小标题'),")
S("    const A = part(", "[z, f] = t || KIT[k];", "[z, f] = t || [kitN(k), KIT[k][1]];")
S("    const A = part(", "(!t && KIT[k][2] ? '配' : '') + z, '点了就只摆这些', `${WS.filter(f).length} 款`)", "!t && KIT[k][2] ? T`配${low(z)}¦筛选条上，0 是菜名，或者“牛排羊排”这样的一类菜` : z, T('点了就只摆这些'), T`${nu(WS.filter(f).length)} 款`)")
S("    const A = part(", "`配“${d[0]}”的`, '配菜里点了名的', `${d[1]} 款`)", "T`配“${d[0]}”的¦0 是菜名`, T('配菜里点了名的'), T`${nu(d[1])} 款`)")
S("    const any = okR.length ||", "white ? '这里只收红的。白葡萄酒、香槟、冰酒以后再加。' : any ? '' : o.none ? `${o.y ? '' : `这里 ${WS.length} 款都是红酒。`}再加上酒名或者产区，比如“拉菲 2010”。` : `还没有“${esc(s)}”。看看酒标上有没有地名，比如 Pauillac、Saint-Émilion，打地名能看那一带的酒是什么味、多少钱。`;",
  "white ? T('这里只收红的。白葡萄酒、香槟、冰酒以后再加。') : any ? '' : o.none ? run(o.y ? '' : T`这里 ${nu(WS.length)} 款都是红酒。`, T('再加上酒名或者产区，比如“拉菲 2010”。')) : T`还没有“${esc(s)}”。看看酒标上有没有地名，比如 Pauillac、Saint-Émilion，打地名能看那一带的酒是什么味、多少钱。`;")
S("  for (const id of ['crumb', 'rKids', 'rNone'])", "B.textContent = v ? '细说这个地方' : '收起来';", "B.textContent = v ? T('细说这个地方') : T('收起来'); if (!v && onlyZh(at) && !D.rtext0) grab('data/r.js').then(here).catch(() => { });")

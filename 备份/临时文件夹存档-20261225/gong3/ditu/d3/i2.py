"""主程序按三份试用报告改"""
from ti import sub

# ================= 数据整理：名园归到村里；拉塔希统一叫法；四舍五入跟算年份的一样；大瓶折成普通一瓶在页面里算
sub('zl.py', [
 ("W('regions.json', R)", """VIL = {'gevrey': 'chambertin clos-de-beze chapelle-chambertin charmes-chambertin mazoyeres-chambertin griotte-chambertin latricieres-chambertin mazis-chambertin ruchottes-chambertin', 'morey': 'clos-de-la-roche clos-saint-denis clos-des-lambrays clos-de-tart', 'chambolle': 'musigny bonnes-mares', 'vougeot': 'clos-de-vougeot', 'vosne': 'echezeaux grands-echezeaux richebourg romanee-saint-vivant la-romanee romanee-conti la-tache la-grande-rue'}
INV = {'fr-bourgogne-' + k: 'fr-bourgogne-' + v for v, l in VIL.items() for k in l.split()}  # 名园放到它在的那个村底下
for r in R:
    if r['id'] in INV: r['parent'] = INV[r['id']]
    if r['id'] == 'fr-bourgogne-la-tache': r['zh'] = '拉塔希'; r['aka'] = [*r['aka'], '踏雪园', '踏雪']
W('regions.json', R)"""),
 ("w['win'] = [a, round(a + (b - a) * .25), round(a + (b - a) * .7), b]", "w['win'] = [a, int(a + (b - a) * .25 + .5), int(a + (b - a) * .7 + .5), b]"),
])
sub('zuo.py', [("  (\"    items.forEach((it, i) => { const X =\"", "  (\"narrow ? 2 : 1), L.x0\" if False else \"Math.max(Math.ceil(n / cols), narrow ? 2 : 1)\", \"Math.max(Math.ceil(n / cols), 1)\"),\n  (\"    items.forEach((it, i) => { const X =\"")])

# ================= 主程序
sub('hong.js', [
 # 文字：数字和单位别拆成两行
 ("  const calm = matchMedia(", "  /* 数字和后面的单位别拆在两行 */ const glue = s => typeof s === 'string' ? s.replace(/(\\d) (?=[\\u3400-\\u9fff°%])/g, '$1\\u00a0') : Array.isArray(s) ? s.map(glue) : s && typeof s === 'object' ? Object.fromEntries(Object.entries(s).map(([k, v]) => [k, glue(v)])) : s;\n  const calm = matchMedia("),
 ("D.say = d => Object.assign(D.text ||= {}, d); D.rsay = d => Object.assign(D.rtext ||= {}, d);", "D.say = d => Object.assign(D.text ||= {}, glue(d)); D.rsay = d => Object.assign(D.rtext ||= {}, glue(d)); for (const r of D.regions) { r.one = glue(r.one); r.known = glue(r.known); }"),
 # 价钱：大瓶、小瓶都折成普通一瓶再比
 ("ILS: '谢克尔',", "ILS: '谢克尔', SGD: '新加坡元',"),
 ("const eur = p => p && rate(p.c) ? p.p / rate(p.c) : 0, cny = p => p ? p.c === 'CNY' ? p.p : eur(p) * D.rate.CNY : 0,", "const per = p => p.ml && p.ml !== 750 ? 750 / p.ml : 1, eur = p => p && rate(p.c) ? p.p / rate(p.c) * per(p) : 0, cny = p => p ? p.c === 'CNY' ? p.p * per(p) : eur(p) * D.rate.CNY : 0,"),
 ("cash = p => { const e = EU(), same = p.c === (e ? 'EUR' : 'CNY'),", "cash = p => { const e = EU(), same = p.c === (e ? 'EUR' : 'CNY') && per(p) === 1,"),
 # 不标年份的：买来就喝，一律算正好
 ("return { ...q, k: n < q.a ?", "return { ...q, k: w.nv ? 'hao' : n < q.a ?"),
 # 地图上让开的两块：按钮、右边的说明
 ("block: () => { const a = $('mBtns').getBoundingClientRect(), b = map.getBoundingClientRect(); return [a.left - b.left - 4, a.top - b.top - 4, a.right - b.left + 4, a.bottom - b.top + 4]; }", "block: () => { const b = map.getBoundingClientRect(); return (side() ? ['mBtns', 'here'] : ['mBtns']).map(i => { const a = $(i).getBoundingClientRect(); return [a.left - b.left - 4, a.top - b.top - 4, a.right - b.left + 4, a.bottom - b.top + 4]; }); }"),
 # 走到一个产区：图形到齐了再对一次镜头；自己挪过去的也记一步，按返回能回来；说明从头看起
 ("const cc = id ? land(id).id : ''; if (cc) geo(cc).then(() => { if (at === id) MAP.wake(); });", "const cc = id ? land(id).id : '', late = cc && D.has.geo.includes(cc) && !GOT.has(`geo/${cc}.js`); if (cc) geo(cc).then(() => { if (at !== id) return; if (late && !o.soft && !MAP.touched) MAP.focus(id, o.now); MAP.wake(); }); MAP.touched = false; if (!same) $('here').scrollTop = 0;"),
 ("o.soft ? history.replaceState({ r: id }, '', u) : history.pushState({ r: id }, '', u); }", "const t = performance.now(), again_ = o.soft && t - softT < 1800; softT = o.soft ? t : -1e9; again_ ? history.replaceState({ r: id }, '', u) : history.pushState({ r: id }, '', u); }"),
 ("  /* ================= 走到一个产区 ================= */\n", "  /* ================= 走到一个产区 ================= */\n  let softT = -1e9;\n"),
 # 这个地方的介绍
 ("c && ['这里收了', `${c} 款${on() ? '合你条件的' : ''}${priceSpan(at)}`], years(at)]", "c && ['这里收了', `${c}\\u00a0款${on() ? '合你条件的' : ''}${priceSpan(at)}`], years(at)]"),
 ("$('rFacts').innerHTML = facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('');", "$('rFacts').innerHTML = facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join(''); { /* 一款都没有：说清楚，再指个附近有的 */ const l = r && !c ? nearby(r) : [], e = $('rNone'); e.hidden = !r || !!c; e.innerHTML = e.hidden ? '' : `<span>${on() ? '这里没有合你条件的。' : '这里还没收酒。'}${l.length ? '附近有：' : ''}</span>${l.map(k => `<button type=\"button\" data-r=\"${k.id}\">${esc(k.zh)}<i>${n(k.id)}</i></button>`).join('')}`; }"),
 ("</a>` : esc(a)).join('、')}</p>` : `<h3>${esc(h)}</h3><p>${esc(x)}</p>`).join('') : '';", "</a>` : esc(a)).join('、')}</p>` : `<h3>${esc(h)}</h3><p>${esc(x)}</p>`).join('') + '<button type=\"button\" class=\"sub\" data-fold>收起来</button>' : '';"),
 ("$('rKids').innerHTML = kids.length ? kidsOf(r, kids) : ''; needFont($('here').textContent);", "$('rKids').innerHTML = kids.length ? kidsOf(r, kids) : ''; needFont($('here').textContent); down();"),
 # 附近有酒的地方：先找同一个上级里的，再往上找，挑离得最近的三个
 ("  /* 近二十来年里哪几年好、哪几年差 */", "  const far = (a, b) => { const k = Math.PI / 180, x = (a.lon - b.lon) * k * Math.cos((a.lat + b.lat) / 2 * k), y = (a.lat - b.lat) * k; return x * x + y * y; }, nearby = r => { for (let p = R.get(r.parent); p; p = R.get(p.parent)) { const l = p.kids.filter(k => k !== r && !up(r.id).includes(k) && n(k.id)); if (l.length) return l.sort((a, b) => far(a, r) - far(b, r)).slice(0, 3); } return TOP.filter(k => k !== r && n(k.id)).sort((a, b) => far(a, r) - far(b, r)).slice(0, 3); };\n  /* 右边那张说明没到底时，底下写一句“往下还有” */\n  const down = () => { const h = $('here'); $('rDown').hidden = !side() || h.scrollHeight - h.clientHeight - h.scrollTop < 30; }; $('here').addEventListener('scroll', down, { passive: true }); $('rDown').onclick = () => $('here').scrollBy({ top: $('here').clientHeight * .7, behavior: calm.matches ? 'instant' : 'smooth' });\n  /* 近二十来年里哪几年好、哪几年差 */"),
 ("['大洋洲', 'au nz'], ['亚洲', 'cn jp ge am az tr il lb sy jo in th kr kz uz'], ['非洲', 'za ma dz tn eg et']]", "['大洋洲', 'au nz'], ['非洲', 'za ma dz tn eg et']]"),
 ("const CONT = [['欧洲',", "const CONT = [['亚洲', 'cn jp ge am az tr il lb sy jo in th kr kz uz vn id'], ['欧洲',"),
 ("if (!r) return CONT.map(([z, l]) => [z, kids.filter(k => l.includes(k.id))]).concat([['别处', kids.filter(k => !CONT.some(c => c[1].includes(k.id)))]]).filter(x => x[1].length).map(([z, l]) => `<p>${z}</p>${l.map(kid).join('')}`).join('');", "if (!r) { /* 还没收酒的国家收成一个，点了再摊开 */ const none = kids.filter(k => !n(k.id)), have = kids.filter(k => n(k.id)); return CONT.map(([z, l]) => [z, have.filter(k => l.includes(k.id))]).concat([['别处', have.filter(k => !CONT.some(c => c[1].includes(k.id)))]]).filter(x => x[1].length).map(([z, l]) => `<p>${z}</p>${l.map(kid).join('')}`).join('') + (none.length ? `<p>还没收酒的</p>${allKids === '-' ? none.map(kid).join('') : `<button type=\"button\" class=\"all\" data-all=\"-\">${none.length} 个国家</button>`}` : ''); }"),
 ("return l.length > 1 ? `，${say$(l[0])}到 ${say$(l[l.length - 1])}，一半不超过 ${say$(l[l.length >> 1])}${", "return l.length > 1 ? `，${say$(l[0])}到 ${say$(l[l.length - 1])}${l.length > 4 ? `，一半不超过 ${say$(l[l.length >> 1])}` : ''}${"),
 # 柜子
 ("name: '别处的', sub: `${rest.length} 款`", "name: '没细分的', sub: `${rest.length} 款`"),
 (": '没有合条件的。去掉一两个条件试试。' : '这个地方还没收酒。';", ": '没有合条件的。去掉一两个条件试试。' : (() => { const p = up(at).reverse().slice(1).find(q => n(q.id)); return `这个地方还没收酒。<button type=\"button\" data-r=\"${p ? p.id : ''}\">${p ? `去看${esc(p.zh)}的 ${n(p.id)} 款` : '回到世界，看看别的国家'}</button>`; })(); $('sift').hidden = $('cnt').hidden = !l.length && !on(); if (!l.length && !on()) $('opts').hidden = true;"),
 # 筛选条点开以后，选项要是掉在屏幕外头，把页面带上来一点
 ("$('tabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.k; hold(() => k === 'mine' || k === 'want' ? boxOn(k) : tab(k));", "const showOpts = () => { if ($('opts').hidden) return; const y = $('opts').getBoundingClientRect().bottom - innerHeight + 90; if (y > 0) scrollBy({ top: Math.min(y, shTop()), behavior: calm.matches ? 'instant' : 'smooth' }); };\n  $('tabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.k; hold(() => k === 'mine' || k === 'want' ? boxOn(k) : tab(k)); showOpts();"),
 # 细说：展开后滚到第一行，末尾也能收
 ("$('rBtn').onclick = () => { $('rMore').hidden = !$('rMore').hidden; $('rBtn').setAttribute('aria-expanded', !$('rMore').hidden); $('rBtn').textContent = $('rMore').hidden ? '细说这个地方' : '收起来'; };", "const fold = v => { const M = $('rMore'), B = $('rBtn'), S = side() ? $('here') : null; M.hidden = v; B.setAttribute('aria-expanded', !v); B.textContent = v ? '细说这个地方' : '收起来'; const y = B.getBoundingClientRect().top - (S ? S.getBoundingClientRect().top + 12 : v ? innerHeight * .4 : 0); if (S) S.scrollBy({ top: y, behavior: calm.matches ? 'instant' : 'smooth' }); else if (v && y < 0) scrollBy({ top: y, behavior: 'instant' }); down(); }; $('rBtn').onclick = () => fold(!$('rMore').hidden); $('rMore').onclick = e => { if (e.target.closest('[data-fold]')) fold(true); };"),
 ("for (const id of ['crumb', 'rKids']) $(id).onclick", "for (const id of ['crumb', 'rKids', 'rNone']) $(id).onclick"),
 # 小地图：等底图也到了再画
 ("m(); geo(w.cc).then(() => { if (c.isConnected) m(); }); }", "m(); Promise.all([geo(w.cc), grab('geo/base.js').catch(() => { })]).then(() => { if (c.isConnected) m(); }); }"),
 # 价钱表：括号里的话挪到第二行；大瓶写清楚合多少
 ("const row = p => `<tr${picked && p.v === vy ? ' class=\"me\"' : ''}>", "const shop = s => { const m = /^(.+?)（(.+)）$/.exec(s || ''); return m ? [m[1], m[2]] : [s || '', '']; }, row = p => `<tr${picked && p.v === vy ? ' class=\"me\"' : ''}>"),
 ("`<small>${[p.c === 'CNY' ? '' : `约 ${yuan(cny(p))}`, p.tx === 0 ? '没含税' : '', p.k || ''].filter(Boolean).join('，')}</small>`", "`<small>${[per(p) !== 1 ? `合普通一瓶约 ${yuan(cny(p))}` : p.c === 'CNY' ? '' : `约 ${yuan(cny(p))}`, p.tx === 0 ? '没含税' : '', p.k || ''].filter(Boolean).join('，')}</small>`"),
 ("${p.c === 'CNY' && !p.k && p.tx !== 0 ? '' :", "${p.c === 'CNY' && !p.k && p.tx !== 0 && per(p) === 1 ? '' :"),
 ("<td>${p.u ? link(p.u, p.s || '网页') : esc(p.s || '')}<small>${when(p)}</small></td>", "<td>${p.u ? link(p.u, shop(p.s)[0] || '网页') : esc(shop(p.s)[0])}<small>${[shop(p.s)[1], when(p)].filter(Boolean).map(esc).join('<br>')}</small></td>"),
 ("`${EU() && p.c === 'EUR' ? '标价' : '国外标价'}${q ? ' ' + money(p.p, p.c) : ''}`,", "`${EU() && p.c === 'EUR' ? '标价' : '国外标价'}${q ? ' ' + money(p.p, p.c) : ''}`, per(p) !== 1 ? `${p.ml} 毫升一瓶的，折成普通一瓶` : '',"),
 ("q = p && p.c !== (EU() ? 'EUR' : 'CNY');", "q = p && (p.c !== (EU() ? 'EUR' : 'CNY') || per(p) !== 1);"),
 # 收成那一行说清楚圆点是什么
 ("${esc(st.v.zh)} ${vy} 年</b>${'●'", "${esc(st.v.zh)} ${vy} 年收成</b>${'●'"),
 # 滚到最底，亮最后一段
 ("k = lock || k; if (k === atS) return;", "if (roll.scrollTop + roll.clientHeight >= roll.scrollHeight - 4 && roll.scrollTop > 4) { const l = $('kMore').querySelectorAll('section'); if (l.length) k = l[l.length - 1].dataset.k; } k = lock || k; if (k === atS) return;"),
 # 回到整个地球：键一直在，用不上时变灰
 ("$('mAll').onclick = () => go('');", "$('mAll').onclick = () => at ? go('') : MAP.focus(''); $('toShelf').onclick = () => { toShelf('instant'); const b = $('tabs').querySelector('button'); b && b.focus({ preventScroll: true }); };"),
 ("last = t; if (mapSee && !pk.open) MAP.tick(t);", "last = t; if (mapSee && !pk.open) { MAP.tick(t); const a = !MAP.away; if (a !== $('mAll').disabled) $('mAll').disabled = a; }"),
])
# 手动挪过地图就别再自己对镜头
sub('map.js', [("fly = null; vel = [0, 0]; spin = 0; if (P.size === 2)", "fly = null; vel = [0, 0]; spin = 0; API.touched = true; if (P.size === 2)"),
 ("el.addEventListener('wheel', e => { e.preventDefault(); fly = null; spin = 0;", "el.addEventListener('wheel', e => { e.preventDefault(); fly = null; spin = 0; API.touched = true;"),
 ("  return { mini, init,", "  const API = { touched: false, mini, init,"),
 ("get flying() { return !!fly; } };\n})();", "get flying() { return !!fly; } }; return API;\n})();"),
])

# ================= 页面
sub('index.html', [
 ("<canvas id=\"gl\" aria-hidden=\"true\"></canvas>\n<header>", "<canvas id=\"gl\" aria-hidden=\"true\"></canvas>\n<button id=\"toShelf\" type=\"button\">跳到酒柜</button>\n<header>"),
 ("<canvas id=\"mTop\" aria-hidden=\"true\"></canvas>", "<canvas id=\"mTop\" tabindex=\"0\" role=\"img\" aria-label=\"产区地图，方向键挪，加减号放大缩小，回车进中间那个地方\"></canvas>"),
 ("<dl id=\"rFacts\"></dl>", "<dl id=\"rFacts\"></dl>\n    <p id=\"rNone\" hidden></p>"),
 ("aria-controls=\"rMore\">细说这个地方</button><div id=\"rMore\" hidden></div>", "aria-controls=\"rMore\">细说这个地方</button><div id=\"rMore\" hidden></div><button id=\"rDown\" type=\"button\" hidden>往下还有</button>"),
])

# ================= 样式
sub('hong.css', [
 ("--g:20px;", "--g:24px;"), ("--head:54px;", "--head:62px;"), ("{:root{--g:64px;--head:76px}}", "{:root{--g:64px;--head:84px}}"),
 ("@media(min-width:900px){.logo{font-size:28px}header b{font-size:20px}}", "#toShelf{position:absolute;z-index:9;left:var(--l);top:-60px;padding:8px 16px;background:var(--ink);color:var(--white)}#toShelf:focus{top:10px}"),
 # 搜索：六百往上用浮层，跟右边那张说明一样宽
 ("@media(min-width:900px){#sug{left:auto;right:var(--r);width:440px;padding:2px 20px 10px;border:1px solid var(--line);border-top:0}}", "@media(min-width:600px){#find{flex:0 0 clamp(330px,29vw,440px)}#sug{left:auto;right:var(--r);width:clamp(330px,29vw,440px);top:calc(var(--t) + var(--head)/2 + 23px);max-height:calc(100dvh - var(--t) - var(--head)/2 - 40px);padding:2px 20px 10px;border:1px solid var(--line)}}"),
 # 回到整个地球那个键一直占着位置
 ("#mAll{visibility:hidden;height:0!important;border:0!important}#map.in #mAll{visibility:visible;height:44px!important;border-top:1px solid var(--line)!important}", "#mAll:disabled{color:#c4c4bf}"),
 # 面包屑：箭头跟着前一个词走
 ("#crumb>*+*::before{content:\"›\";display:inline-block;margin:0 9px;color:var(--mute);text-decoration:none}", "#crumb>*:not(:last-child)::after{content:\"›\";display:inline-block;margin:0 9px;color:var(--mute);text-decoration:none}#crumb button:first-child{padding:0 0 0 8px;margin-left:-8px}"),
 ("#here h1{font:400 34px/1.25 var(--disp);letter-spacing:.01em}", "#here h1,#kInfo h2,#kTri em.cjk{word-break:keep-all;overflow-wrap:anywhere;text-wrap:balance}#here h1{font:400 34px/1.25 var(--disp);letter-spacing:.01em}#rLine,#rKnown,#rMore,#rFacts{max-width:608px}#rLine,#rKnown,#rMore p,#kMore p,#kMore dd,#kLine{text-wrap:pretty}"),
 ("#rKids p{flex:1 0 100%;font-size:14px;color:var(--mute)}", "#rKids p{flex:1 0 100%;font-size:14px;color:var(--mute);margin-bottom:-8px}#rKids p:not(:first-child){margin-top:14px}#rNone{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 16px;margin-top:12px;font-size:15px}#rNone span{color:var(--soft)}#rNone button{min-height:44px;color:var(--acc);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:6px}#rNone i{margin-left:4px;font-size:13px}#rDown{display:none}"),
 ("#rMore .src a{color:inherit;text-decoration:underline;text-underline-offset:3px;text-decoration-color:var(--line)}", "#rMore .src{line-height:2.3}#rMore .src a{color:var(--acc);padding:7px 0;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}#rMore .sub{color:var(--soft);font-size:15px;margin-top:8px}"),
 # 选中的都一个样：黑字，底下一道赤陶线
 ("#tabs .on{color:var(--acc);font-weight:500}", "#tabs .on{color:var(--ink);font-weight:500;background:linear-gradient(var(--acc),var(--acc)) 11px calc(100% - 8px)/calc(100% - 22px) 2px no-repeat}"),
 ("#cnt .pth>*+*::before{content:\"›\";display:inline-block;margin:0 8px;color:var(--mute)}", "#cnt .pth>*:not(:last-child)::after{content:\"›\";display:inline-block;margin:0 8px;color:var(--mute)}"),
 ("#cnt button{min-height:36px;", "#cnt button{min-height:44px;"),
 ("#grid h3{font:400 16px/1.4 var(--disp)}", "#grid h3{font:400 16px/1.4 var(--disp)}"),
 ("footer{background:var(--paper);", "footer p{max-width:48em}footer{background:var(--paper);"),
 (".fine a,#kMore a{color:var(--acc);", ".fine a,#kMore .fine a{padding:8px 0}footer a,.fine a,#kMore a{color:var(--acc);") if False else ("footer a,.fine a,#kMore a{color:var(--acc);", ".fine a{padding:8px 0}footer a,.fine a,#kMore a{color:var(--acc);"),
 # 电脑：地图矮一截，底下露出酒柜的头；说明不透明；底边淡出去，写一句“往下还有”
 ("main{display:block}#map{height:calc(100vh - var(--head) - 58px);min-height:460px}", "main{display:block}#map{height:calc(100vh - var(--head) - 150px);min-height:430px}"),
 ("max-height:calc(100vh - var(--head) - 58px - 52px);", "max-height:max(378px,calc(100vh - var(--head) - 150px - 52px));"),
 ("background:rgb(251 251 250/.94);border:0;box-shadow:0 0 0 1px var(--line),0 18px 50px rgb(27 27 26/.07);padding:24px 30px 24px}", "background:var(--paper);border:0;box-shadow:0 0 0 1px var(--line),0 18px 50px rgb(27 27 26/.07);padding:24px 30px 24px}#rDown{display:block;position:sticky;bottom:-24px;width:calc(100% + 60px);margin:0 -30px -24px;padding:34px 30px 12px;text-align:left;font-size:14px;color:var(--acc);background:linear-gradient(transparent,var(--paper) 58%)}#sift,#cnt,#none{--l:max(64px,calc(50% - 776px))}#tabs{--l:inherit}"),
 # 点开一款
 ("#kInfo h2:focus{outline:0}", "#kInfo h2:focus{outline:0}#kMore>section,#kSheet .txt,#kTri{max-width:608px}"),
 (".k{display:inline-block;margin-right:.9em;font-weight:400;color:var(--mute)}", ".k{display:inline-block;margin-right:.7em;font:400 17px/1.4 var(--disp);color:var(--mute)}"),
 (".tag em{font:italic 400 25px/1.1 var(--en)}", ".tag em{font:italic 400 25px/1.1 var(--en)}.tag em,.uses span,#kTri em,.ask b,.en{font-synthesis:none}.tag+p{margin-top:14px}.life+p,.life+#nowT{margin-top:14px}"),
 ("#bar .a{background:#6f6a75}#bar .b{background:#9a5a5f}#bar .c{background:#7a202c}#bar .d{background:#a8623c}#bar .e{background:#d9d3c8}", "#bar .a{background:#767672}#bar .b{background:#5d5d59}#bar .c{background:var(--acc)}#bar .d{background:#767672}#bar .e{background:#dcdcd8}"),
 ("height:3px;width:calc(var(--k)*100%);background:var(--wine);", "height:2px;width:calc(var(--k)*100%);background:var(--ink);"),
 ("border-radius:50%;background:var(--wine)}", "border-radius:50%;background:var(--acc)}"),
 (".where button+button::before{content:\"›\";display:inline-block;margin:0 9px;color:var(--mute)}", ".where button:not(:last-child)::after{content:\"›\";display:inline-block;margin:0 9px;color:var(--mute)}"),
 ("#kMore>*,#kSheet .txt,#kTri{max-width:38em}", ".act .main{flex:0 1 auto}"),
 # 矮一点的手机：瓶子让一让
 ("@media(max-width:559px) and (max-height:540px){#kGap{height:calc(50dvh - 34px)}", "@media(min-width:560px) and (max-aspect-ratio:6/5){.act .main{flex:0 1 300px}}@media(max-width:379px){#kTri em.cjk{font-size:17px}}\n@media(max-width:559px) and (max-height:700px){#kGap{height:calc(50dvh - 44px)}}\n@media(max-width:559px) and (max-height:540px){#kGap{height:calc(50dvh - 34px)}"),
])

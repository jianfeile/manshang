#!/usr/bin/env node
/* 写进网站以前，红酒那一块先补一遍：一到三是样子单独放着没事、跟网站放到一起才会出错；四到十是代码里的小毛病；十一往后是“页面说得比资料硬”、该说没说的地方；资料里查出来写错的字和数在 补资料.json。
   用法（在交接包根目录跑）：
     node 最终方案/任务/P4-改法/补样子.mjs [<红酒文件夹>] [--试]      不写就是 最终方案/任务/红酒（里面要有 页面/ 和 内容/）
   补完重装一遍（命令在 P4 卡 P4.8）。每处原文要正好出现一次，对不上就停，一个字都不写；补过的不会再补。
   资料补过的酒，会记一笔（那一款多一项 "补"，不进网页），以后再跑就不碰它：后来更新过的价、比例、出处不会被改回去。要从头再补，先把原稿拷回来。 */
import { readFileSync, writeFileSync, existsSync, mkdirSync, copyFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path'; import { fileURLToPath } from 'node:url';
const av = process.argv.slice(2), dry = av.includes('--试'), D = av.find(x => x !== '--试') || '最终方案/任务/红酒', JIE = 'bot/dev/out/jie/js', SEVEN = ['liquid', 'shaders', 'engine', 'audio', 'glass', 'bottle', 'wall'].map(f => f + '.js');
const stop = m => { console.error(m + '\n一个字都没写。'); process.exit(1); };
if (av.filter(x => x !== '--试').length > 1 || /^[-—–]/.test(D)) stop('不认得这种写法：' + av.join(' ')); /* “—试”“--dry”这种写错的开关，不能当没写 */
const E = [
  /* 一、首页关了声音，进了红酒页还会响：两页共用 ms.snd，这里没读。在首页改了开关再按“前进”回来（页面没重载）也跟着变 */
  ['页面/hong.js', `for (const e of ['click', 'keydown']) addEventListener(e, () => SND.unlock(), { passive: true });\n`,
   `{ /* 声音开没开，跟首页那个按钮走 */ const s = () => { const v = store.get('snd', true) !== false; if (v !== SND.want) SND.toggle(v); }; s(); addEventListener('pageshow', e => { if (e.persisted) s(); }); }\n  for (const e of ['click', 'keydown']) addEventListener(e, () => SND.unlock(), { passive: true });\n`, `store.get('snd', true)`],
  /* 二、“想买的”存在 ms.want。以后首页的“想买清单”（P7.4）存同一个名字，装的是原料。这里存的时候只换自己认得的，别家的原样留着 */
  ['页面/hong.js', `store.set('want', [...wish]); };`, `const o = store.get('want', []); store.set('want', [...(Array.isArray(o) ? o.filter(i => !W_.has(i)) : []), ...wish]); };`, `o.filter(i => !W_.has(i))`],
  /* 读的时候也认一下：“想买的”存坏了、不是一串，原来整页起不来；“我有的”里的年份不像年份，就当没选 */
  ['页面/hong.js', `wish = new Set(store.get('want', []) || [])`, `wish = new Set((o => Array.isArray(o) ? o : [])(store.get('want', [])))`, `wish = new Set((o => Array.isArray(o)`],
  ['页面/hong.js', `Object.entries(v || {}))(store.get('cellar', {})))`, `Object.entries(v || {}).map(([i, y]) => [i, y >= 1900 && y <= YEAR ? +y : 0]))(store.get('cellar', {})))`, `y >= 1900 && y <= YEAR ? +y : 0`],
  /* 三、装配要用的七份公用代码，原来从 bot/dev/out/jie/ 拿。那是“点开看介绍”的临时副本，哪天清掉或者换了底，红酒就装不出一样的来了。改成自己带一份 */
  ['页面/zuo.py', `FROM = f'{ROOT}/bot/dev/out/jie/js'; OUT`, `FROM = f'{HERE}/公用'; OUT`, `FROM = f'{HERE}/公用'`],
  /* 四、手机切出去再回来，浏览器有时会把 3D 画面收走。等 3 秒还没还回来，就换成文字列表（跟画不出 3D 时一样）；原来是一片空白 */
  ['页面/hong.js', `cv.addEventListener('webglcontextlost', e => e.preventDefault()); cv.addEventListener('webglcontextrestored', () => { E.lost();`,
   `let gone = 0; const lost = () => { clearTimeout(gone); gone = setTimeout(() => { if (live && !document.hidden && E.gl.isContextLost()) noGL(); }, 3000); }; cv.addEventListener('webglcontextlost', e => { e.preventDefault(); lost(); }); document.addEventListener('visibilitychange', () => { if (live && !document.hidden && E.gl.isContextLost()) lost(); }); cv.addEventListener('webglcontextrestored', () => { clearTimeout(gone); if (!live) return; E.lost();`, `let gone = 0; const lost`],
  /* 换成文字以后浏览器才把画面还回来，那块画布是纯黑的，会盖在字底下，所以藏掉。正倒着的酒也停下，不然水声一直响 */
  ['页面/hong.js', `function noGL() { live = false; dead = true;`, `function noGL() { cupOff(); cv.style.visibility = 'hidden'; live = false; dead = true;`, `cv.style.visibility = 'hidden'`],
  /* 五、有 5 条价只写了年份：页面不写日期，几年前的价也不标旧。改成写“2022 年的价”，新旧按那年年中算 */
  ['页面/hong.js', `(p.d || '2000-01') + '-15')) / 864e5 > 45`, `(/^\\d{4}$/.test(p.d || '') ? p.d + '-07' : p.d || '2000-01') + '-15')) / 864e5 > 45`, `'-07' : p.d || '2000-01') + '-15')) / 864e5 > 45`],
  ['页面/hong.js', `when = p => /^\\d{4}-\\d\\d-\\d\\d/`, `when = p => /^\\d{4}$/.test(p.d || '') ? p.d + ' 年的价' : /^\\d{4}-\\d\\d-\\d\\d/`, `? p.d + ' 年的价'`],
  ['页面/hong.js', `(p.d || '2000-01') + '-15')) / 864e5 > 300`, `(/^\\d{4}$/.test(p.d || '') ? p.d + '-07' : p.d || '2000-01') + '-15')) / 864e5 > 300`, `'-07' : p.d || '2000-01') + '-15')) / 864e5 > 300`],
  /* 六、别人转来的网址要是被截断过（末尾剩半个 %），整页起不来 */
  ['页面/hong.js', `const h = decodeURIComponent(location.hash.slice(1)), st = history.state || {};`, `let h = ''; try { h = decodeURIComponent(location.hash.slice(1)); } catch { } const st = history.state || {};`, `let h = ''; try { h = decodeURIComponent(`],
  /* 七、地图底下白开着一块给山影用的 3D 画布。这一版没有山影，不开了，手机省点内存 */
  ['页面/hong.js', `{ gl: $('mHill'), calm:`, `{ gl: D.has.hill && D.has.hill.length ? $('mHill') : null, calm:`, `D.has.hill.length ? $('mHill') : null`],
  /* 八、搜索框里打的字会跟着拿去谷歌取字体。改成只拿搜到的名字去取 */
  ['页面/hong.js', `needFont(sug.textContent);`, `needFont([...sug.querySelectorAll('button b')].map(b => b.textContent).join(''));`, `sug.querySelectorAll('button b')`],
  /* 九、清单那份脚本带上版本号：以后换了资料，浏览器手里的旧清单不会拿去配新介绍 */
  ['页面/zuo.py', `wr(f'{OUT}/index.html', rd(f'{HERE}/index.html'))`, `ver = re.search(r'"ver":\\s*"?([\\w.-]+)', rd(f'{HERE}/{DATA}/data/list.js')); assert ver, 'list.js 里没有版本号'; page = rd(f'{HERE}/index.html'); assert page.count('"data/list.js"') == 1; wr(f'{OUT}/index.html', page.replace('"data/list.js"', f'"data/list.js?v={ver[1]}"'))`, `data/list.js?v=`],
  ['页面/he.mjs', `J(g.shapes) + J(vint)].reduce(`, `J(g.shapes) + J(vint) + J(G) + J(sil) + J(ranks) + J(FAKE.all) + ['types', 'serve', 'rate'].map(f => J(rd(f + '.json', {}))).join('')].reduce(`, `['types', 'serve', 'rate'].map(f => J(rd(f`], /* 原来只换汇率，版本号不变 */
  /* 十、数“公开以前要清的店”的脚本，路径还是搬进来以前的，找不到文件夹也不吭声，三家全数成 0，看着像已经清干净了 */
  ['页面/tong-ji.mjs', `'/../hong/内容/nei/'`, `'/../内容/nei/'`, `+ '/../内容/nei/'`],
  ['页面/tong-ji.mjs', `if (fs.existsSync(N)) for (const f of`, `if (!fs.existsSync(N)) { console.error('没找到 ' + N); process.exit(1); } for (const f of`, `console.error('没找到 ' + N)`],
  /* 有 11 款店名写的是“京东六瓶装折的”这类，网址其实是什么值得买；3 款写着 Tesco、Morrisons，网址其实是 Trolley。光按店名数会漏 */
  ['页面/tong-ji.mjs', `for (const k of KEY) if (P.includes(k)) (src[k]`, `for (const k of KEY) if (P.includes(k) || AT[k] && P.includes(AT[k])) (src[k]`, `AT[k] && P.includes(AT[k])`],
  ['页面/tong-ji.mjs', `const ids = new Set(w.map(o => o.id));`, `const AT = { 什么值得买: 'smzdm.com', 买购网: 'maigoo.com', 'Gall & Gall': 'gall.nl', Trolley: 'trolley.co.uk' }, ids = new Set(w.map(o => o.id));`, `const AT = { 什么值得买`],
  /* 十一、555 款的酒精度是写稿的人估的（整个估、只查到一头、拿别的年份凑的都算），原稿都记着，页面却当实数写。认出来，写成“约 13.5–14.5 度”，再说一句 */
  ['内容/mai.py', `# —— 味道的出处\n`, `# —— 酒精度是不是估的\ndef ag(w):\n    if w['id'] in ('w-quintarelli-amarone', 'w-daumas-gassac'): return 0  # 那句说的是轻重、涩、酸，度数是查到的\n    if w['id'] in ('w-changyu-duomingli', 'w-changyu-texuan-cabernet', 'w-changyu-youxuan-cabernet', 'w-cruet-mondeuse', 'w-mont-perat', 'w-faiveley-clos-des-cortons', 'w-drouhin-cote-de-beaune-villages'): return 1  # 原稿的说法绕，程序认不出来，人看过\n    for x in w.get('fact') or []:\n        r = [str(y) for y in x] if isinstance(x, list) else [str(x)]; cs = re.split(r'[；;。]', r[0]); why = r[1] if len(r) > 1 and not r[1].startswith('http') else ''\n        for c in cs:\n            if re.search(r'酒精|度数', c) and (re.search(r'估|(按|照).{0,20}(同类|这类酒|一般的?范围|一般的?样子|一般写)', c) or len(cs) == 1 and re.search(r'估|同类', why)): return 1\n    return 0\n# —— 味道的出处\n`, `def ag(w):`],
  ['页面/zl.py', `        mai.strip(w); w.pop('fact', None);`, `        if mai.ag(w): w['ag'] = 1\n        mai.strip(w); w.pop('fact', None);`, `w['ag'] = 1`],
  ['页面/he.mjs', `'pctv', 'abv', 'lev',`, `'pctv', 'abv', 'ag', 'lev',`, `'abv', 'ag', 'lev',`],
  ['页面/hong.js', `<small>\${esc(w.abv)} 度</small>`, `<small>\${w.ag ? '约 ' : ''}\${esc(w.abv)} 度</small>`, `<small>\${w.ag ? '约 '`],
  ['页面/hong.js', `'没找到这一款自己的酒评，写的是这类酒通常的味道。'][T.gu || 0]}</p>`, `'没找到这一款自己的酒评，写的是这类酒通常的味道。'][T.gu || 0]}\${w.ag ? '酒精度是估的，别当准数。' : ''}</p>`, `酒精度是估的，别当准数。`],
  /* 十二、29 款的味道有几样是照同类写的，页面却说“照酒庄和酒评的说法写的”：有的记在 fact 第二列，有的用词没认出来 */
  ['内容/mai.py', `    for x in w.get('fact') or []:\n        for seg in`, `    for x in w.get('fact') or []:\n        if not isinstance(x, str) and len(x) > 1 and re.search(r'味道.*(同类|一般的?样子)', str(x[1])): best = max(best, 1)\n        for seg in`, `re.search(r'味道.*(同类|一般的?样子)', str(x[1]))`],
  ['内容/mai.py', `|颜色|莓|樱桃|李子')`, `|颜色|莓|樱桃|李子|果子|黑加仑|紫罗兰|玫瑰|甘草|入口')`, `|李子|果子|黑加仑|`],
  ['内容/mai.py', `NOT = {'w-concha-y-toro-reserva-cabernet', 'w-pegasus-bay-pinot-noir', 'w-caro'}\n`, `NOT = {'w-pegasus-bay-pinot-noir', 'w-caro'}\nYOU = {'w-casillero-carmenere', 'w-iwanohara-muscat-bailey-a', 'w-jaboulet-thalabert', 'w-phelan-segur', 'w-voerzio-barolo'}  # 原稿的说法绕，程序认不出来，人看过，有几样是照同类写的\n`, `YOU = {'w-casillero-carmenere'`],
  ['内容/mai.py', `    if w['id'] in NOT: return 0\n    best = 0\n`, `    if w['id'] in NOT: return 0\n    best = int(w['id'] in YOU)\n`, `best = int(w['id'] in YOU)`],
  /* 十三、顶上那格：没有现价、但价钱表里有一条能参考的，别只说“没查到”；没标年份、标着售罄、促销的，当场说；参考价、报道价、建议零售价不叫“现价”；过了 300 天，柜子上写着“旧价”，点开那一格还叫“参考价”，两边对齐 */
  ['页面/hong.js', `].filter(Boolean).join('<br>') : '到店里问问'}</small>`, `].filter(Boolean).join('<br>') : (((D.text || {})[w.id] || {}).ps || w.ps || []).length ? '下面有能参考的' : '到店里问问'}</small>`, `下面有能参考的`],
  ['页面/hong.js', `: p.v ? \`\${p.v} 年份\` : '', p.tx === 0 ? '没含税' : '', when(p)]`, `: p.v ? \`\${p.v} 年份\` : w.nv ? '' : /^(标|价目上写着) 20\\d\\d(\\/20\\d\\d)?$/.test(p.k || '') ? p.k + ' 年份' : '没标年份', p.tx === 0 ? '没含税' : '', /售罄|售完|卖完/.test(p.k || '') ? '标着售罄' : /缺货|断货/.test(p.k || '') ? '标着缺货' : /促销(?!前)|活动(到手)?价|打折价|折后|清仓|特价|券后/.test(p.k || '') ? '促销价' : '', when(p)]`, `? '标着售罄' :`],
  /* 价钱表里同一条，左边那格也别写“没标年份” */
  ['页面/hong.js', `<td>\${p.v ? p.v + ' 年' : '没标年份'}`, `<td>\${p.v ? p.v + ' 年' : (/^(?:标|价目上写着) (20\\d\\d(?:\\/20\\d\\d)?)$/.exec(p.k || '') || [, '没标年份'])[1]}`, `|| [, '没标年份'])[1]}`],
  ['页面/hong.js', `<b>\${old(p) ? '参考价' : '现价'}</b>`, `<b>\${stale(p) ? '旧价' : old(p) || p && /参考价|报道|建议/.test((p.k || '') + (p.s || '')) ? '参考价' : '现价'}</b>`, `/参考价|报道|建议/.test(`],
  /* 十四、只有国内标价的，换成看欧元就变“没查到” */
  ['页面/hong.js', `const best = w => EU() ? w.now : w.dom || w.now,`, `const best = w => EU() ? w.now || w.dom : w.dom || w.now,`, `EU() ? w.now || w.dom :`],
  /* 同一个毛病：筛“国内有标价的”，换成看欧元就少二十多款 */
  ['页面/hong.js', `guo: ['国内有标价的', w => (best(w) || {}).c === 'CNY']`, `guo: ['国内有标价的', w => !!w.dom || (w.now || {}).c === 'CNY']`, `w => !!w.dom || (w.now || {}).c === 'CNY'`],
  /* 十五、酒标下面那句“图案是新疆的轮廓”不对：画的是手画的产区，不是省界 */
  ['页面/hong.js', `<br>酒标是我们自己排的，上面的图案是\${esc(R.get(w.reg).zh)}的轮廓。`, `<br>酒标是我们自己排的，上面的图案是手画的\${D.sil[w.reg] ? \`，画的是\${esc(R.get(w.reg).zh)}，画个大概，不是行政边界\` : ''}。`, `<br>酒标是我们自己排的，上面的图案是手画的`],
  ['页面/hong.js', `<p class="fine">酒标是我们自己排的，上面的图案是\${esc(R.get(w.reg).zh)}的轮廓。`, `<p class="fine">酒标是我们自己排的，上面的图案是手画的\${D.sil[w.reg] ? \`，画的是\${esc(R.get(w.reg).zh)}，画个大概，不是行政边界\` : ''}。`, `<p class="fine">酒标是我们自己排的，上面的图案是手画的`],
  ['页面/hong.js', `BAM: '波黑马克' }`, `BAM: '波黑马克', MDL: '摩尔多瓦列伊' }`, `MDL: '摩尔多瓦列伊'`],
  /* 十六、定好的规矩是卖酒的站只写名字、不放链接。漏了 16 条，都在“出处”和“怎么看真假”里 */
  ['内容/mai.py', `cloudwine.com.au elmundodelvino.cl theyountroom.com'''.split())`, `cloudwine.com.au elmundodelvino.cl theyountroom.com vendre-mes-vins.fr croatiarevealed.com fairviewmarketplace.co.za vinoptimo.com wineontable.com.tw grapedistrict.nl'''.split())`, `wineontable.com.tw grapedistrict.nl`],
  /* 出处的名字里自己就写着“网店”的 8 条（多半是酒庄自己的网店），也只写名字 */
  ['内容/mai.py', `if not (shop(u) or u in used) else [a] for a, u in`, `if not (shop(u) or u in used or '网店' in a) else [a] for a, u in`, `or '网店' in a)`],
  ['内容/mai.py', `r'/(shop|store|boutique|tienda|buy|cart|checkout|collections/[^/]+/products|products?/[^/]+/buy)(/|$)'`, `r'/([a-z]+-)?(shop|store|boutique|tienda(online)?|negozio|loja|acheter|buy|cart|checkout)(-[a-z-]+)?(/|$)|/collections/[^/]+/products|/products?/[^/]+/buy(/|$)'`, `tienda(online)?|negozio|loja|acheter`],
  ['页面/zl.py', `W('zhenjia.json', rd(C + '真假.json', None) if os.path.exists(C + '真假.ok') else dict(wines={}, all=None))\n`, `ZJ = rd(C + '真假.json', None) if os.path.exists(C + '真假.ok') else dict(wines={}, all=None)\nfor f in [ZJ.get('all'), *ZJ['wines'].values()]:\n    if f and f.get('src'): f['src'] = [[a[0]] if len(a) > 1 and mai.shop(a[1]) else a for a in f['src']]\nW('zhenjia.json', ZJ)\n`, `ZJ = rd(C + '真假.json', None)`],
  /* 十七、写稿自查的拦截名单没跟上“不许引的店”；条款不许转载、公开以前要清的三家，当提醒报 */
  ['内容/yan.mjs', `|vivino|wine-searcher|online-price-watch/i;`, `|vivino|wine-searcher|online-price-watch|rakuten\\.co\\.jp|[/.]vino\\.com|cloudwine\\.com\\.au|caves-carriere\\.fr|elmundodelvino\\.cl|theyountroom\\.com|benchmarkwine/i, GONG = /smzdm\\.com|maigoo\\.com|gall\\.nl/i;`, `caves-carriere\\.fr|elmundodelvino`],
  ['内容/yan.mjs', `E(n, \`\${k} 这家不许引：\${p.u}\`); };`, `E(n, \`\${k} 这家不许引：\${p.u}\`); if (GONG.test(p.u || '')) W(n, \`\${k} 公开以前要换掉，新写的别再用：\${p.u}\`); };`, `if (GONG.test(p.u || ''))`],
  /* 十八、十三处产区介绍说了“最好、顶尖、公认”，或者用了自家规格不许用的酒评词 */
  ['页面/zl.py', `# 有远岛的国家，按本土定画面`, `GAIR.update({'us-sb-santamaria': {'known': '加州出名的黑皮诺产地。'}, 'cl-cachapoal': {'known': '佳美娜出名；和科尔查瓜合称拉佩尔谷。'}, 'au-adelaidehills': {'known': '黑皮诺出名，离城二十来分钟。'}, 'it-friuli-collio': {'known': '白葡萄酒出名，红的是配角。'}, 'au-beechworth': {'known': '小酒庄为主，霞多丽出名。'}, 'ro-oltenia': {'one': '做红酒出名，黑果味足，酒身厚，软。'}, 'il-galilee': {'one': '地势高、风凉、土不存水，赤霞珠果味足、酸也够。'}, 'fr-bourgogne-musigny': {'one': '香气细，力气藏在里头，丰满，味道留得久，能放十五到三十年。'}, 'fr-bourgogne-la-romanee': {'one': '松露、果干、甘草香，浓，味道留得久，保存得好能放几十年。'}, 'nz-hb-bridgepa': {'one': '老河道冲出来的砾石地，排水好，西拉香、涩味软，香料味留得久；梅洛圆润。'}, 'us-willamette-dundee': {'one': '红色火山土，黑皮诺果味纯净、酸度明亮，味道深却不重，匀称。'}, 'ge-racha-khvanchkara': {'one': '半甜，树莓、覆盆子味，丝绒一样软，酸压得住甜。'}, 'cn-beijing': {'known': '周末就能逛的酒庄，房山、延庆、密云都有。'}})\n# 有远岛的国家，按本土定画面`, `'us-sb-santamaria': {'known': '加州出名的黑皮诺产地。'}`],
  /* 十九、头一屏写“57 个国家”，其实有酒的是 44 个，另外 13 个只有产区介绍；也没说这不是市面上的全部 */
  ['页面/hong.js', `\`\${WS.length} 款红酒，\${D.regions.filter(x => x.level > 1).length} 个产区，\${TOP.length} 个国家。转转地球，`, `\`\${WS.length} 款红酒，来自 \${TOP.filter(x => x.count0).length} 个国家；地图上标了 \${D.regions.filter(x => x.level > 1).length} 个产区。转转地球，`, `来自 \${TOP.filter(x => x.count0).length} 个国家`],
  ['页面/hong.js', `$('foot').innerHTML = \`地图是手画的示意图，`, `$('foot').innerHTML = \`这里收了 \${WS.length} 款，不是市面上的全部。柜子上先摆哪瓶，是我们照名气自己排的，不是评比。<br>地图是手画的示意图，`, `不是市面上的全部。柜子上先摆哪瓶`],
  /* 二十、出处：加拿大 BC 省那份价目，许可上写着用了就得注明；汇率、Open Prices、OpenStreetMap 也一样 */
  ['页面/hong.js', `正在吃药的，都别喝。\`;`, `正在吃药的，都别喝。<br>资料出处：加拿大 BC 省的价目 Contains information licensed under the <a href="https://www2.gov.bc.ca/gov/content/data/policy-standards/data-policies/open-data/open-government-licence-bc" target="_blank" rel="noopener noreferrer">Open Government Licence – British Columbia</a>；有一款的价来自 Open Prices（ODbL）；主要币种的汇率来自欧洲央行，\${D.rate.day} 的，只供参考；一部分酒庄的位置来自 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a>。\`;`, `Open Government Licence – British Columbia</a>`],
  /* 二十一、两个小漏：“带气泡”一直是 0 款，点不了（起泡的那款没记上）；档次里点“西班牙单一庄园”，没有说明 */
  ['页面/zl.py', `w['sweet'] = 2  # 2＝真甜的，1＝带一点甜头`, `w['sweet'] = 2\n        if w.get('type') == 'fizz': w['fizz'] = 1  # 带气泡的。上一行的 2＝真甜的，1＝带一点甜头`, `w['fizz'] = 1`],
  ['页面/hong.js', `RSAY = { 1855:`, `RSAY = { vp: '西班牙的“单一庄园”（Vino de Pago）：一座庄园自己的地，就算一个法定产区。先收了一款。', 1855:`, `RSAY = { vp:`],
  /* 二十二、比价网 Trolley 也数进“公开以前要清的店” */
  ['页面/tong-ji.mjs', `'Gall & Gall', 'Vinissimus'`, `'Gall & Gall', 'Trolley', 'Vinissimus'`, `'Trolley', 'Vinissimus'`],
  /* 二十三、伦敦酒商 Farr 的价差不多都是整箱（三瓶、六瓶、十二瓶）的保税价折出来的，单买买不到这个数；49 条没写明。罗曼尼康帝、拉塔希、真理酒庄 愉悦这三款是按单瓶标的，不加 */
  ['页面/zl.py', `        mai.strip(w); w.pop('fact', None);`, `        for p in [w.get('now') or {}, *(w.get('ps') or [])]:\n            if 'Farr' in (p.get('s') or '') and '英国保税' in (p.get('k') or '') and '折单瓶' not in p['k'] and w['id'] not in ('w-romanee-conti', 'w-drc-la-tache', 'w-verite-la-joie'): p['k'] += '，整箱折单瓶'\n        mai.strip(w); w.pop('fact', None);`, `if 'Farr' in (p.get('s') or '')`],
  /* 二十四、两个自查脚本把“今年”写死成 2026（三处），过了元旦就查不准 */
  ['内容/dui.mjs', `NOW = 2026;`, `NOW = new Date().getFullYear();`, `NOW = new Date().getFullYear();`],
  ['内容/yan.mjs', `w.y1 > 2026) E(n,`, `w.y1 > new Date().getFullYear()) E(n,`, `w.y1 > new Date().getFullYear()`],
  ['内容/yan.mjs', `NOW = 2026; /* 跟网页里 win()`, `NOW = new Date().getFullYear(); /* 跟网页里 win()`, `NOW = new Date().getFullYear(); /* 跟网页里 win()`],
  /* 出处最多五条，放宽到六条：有四款核对以后多了一条官方的，原来那五条正文都用着，哪条都不该挤掉 */
  ['内容/yan.mjs', `pair('src', 2, 5);`, `pair('src', 2, 6);`, `pair('src', 2, 6);`],
  ['内容/规格.md', `- \`src\` 二到五个，`, `- \`src\` 二到六个，`, `- \`src\` 二到六个，`],
];
const F = {}; let n = 0, was = 0;
for (const [f, o, w, sign] of E) { const s = F[f] ??= readFileSync(join(D, f), 'utf8'); if (s.includes(sign)) { was++; continue; } const k = s.split(o).length - 1; if (k !== 1) stop(`${f} 里这段出现了 ${k} 次（要正好 1 次）：\n${o.slice(0, 160)}`); F[f] = s.replace(o, () => w); n++; }
/* 资料：补资料.json 里按酒款 id 记着要换的字、要改的数 */
const fix = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), '补资料.json'), 'utf8')), NEI = join(D, '内容/nei'), dirty = new Set(); let zi = 0, had = 0, kuan = 0, same = 0;
for (const f of readdirSync(NEI).filter(x => x.endsWith('.json'))) {
  const raw = readFileSync(join(NEI, f), 'utf8'); if (!Object.keys(fix).some(id => raw.includes(`"${id}"`))) continue; const L = JSON.parse(raw);
  for (let i = 0; i < L.length; i++) {
    const x = fix[L[i].id]; if (!x) continue; x.seen = 1; if (L[i].补) { had++; continue; } let w = L[i];
    for (const part of ['字', '依据']) for (const [a, b] of x[part] || []) {
      /* 正文和依据分开换：同一句话两边都有时，只动该动的那边。整段都删掉的，空段也去掉 */
      const { fact, ...rest } = w, isF = part === '依据'; let t = JSON.stringify(isF ? fact : rest); const q = s => JSON.stringify(s).slice(1, -1), k = t.split(q(a)).length - 1;
      if (k === 1) { t = t.replace(q(a), () => q(b)); let o = JSON.parse(t); if (!b && !isF) for (const c in o.text) if (Array.isArray(o.text[c])) o.text[c] = o.text[c].filter(x => x !== ''); w = isF ? { ...w, fact: o } : Object.fromEntries(Object.keys(w).map(c => [c, c === 'fact' ? fact : o[c]])); zi++; } else stop(`${f} 的 ${L[i].id}（${part}）这句出现了 ${k} 次（要正好 1 次）：\n${a.slice(0, 120)}`);
    }
    for (const k in x.改 || {}) if (JSON.stringify(w[k]) !== JSON.stringify(x.改[k])) { w[k] = x.改[k]; zi++; } else same++;
    for (const k in x.段 || {}) if (JSON.stringify(w.text[k]) !== JSON.stringify(x.段[k])) { w.text[k] = x.段[k]; zi++; } else same++;
    for (const k in x.现价 || {}) { if (!w.now) stop(`${L[i].id} 没有现价，改不了`); if (w.now[k] !== x.现价[k]) { w.now[k] = x.现价[k]; zi++; } else same++; }
    for (const [s, v, k0, k1] of x.别家价 || []) { const p = (w.ps || []).filter(p => p.s === s && (p.v || null) === v && ((p.k || null) === k0 || p.k === k1)); if (p.length !== 1) stop(`${L[i].id} 的价钱表里，${s} ${v || '没标年份'} 那条找到 ${p.length} 条（要正好 1 条）`); if (p[0].k === k1) same++; else { p[0].k = k1; zi++; } }
    for (const s of x.去价 || []) { const n0 = (w.ps || []).length; w.ps = (w.ps || []).filter(p => p.s !== s); if (w.ps.length !== n0) zi++; else same++; }
    for (const [k, A] of [['加出处', () => w.text.src ??= []], ['加依据', () => w.fact ??= []]]) for (const r of x[k] || []) if (A().some(y => y[0] === r[0] && y[1] === r[1])) same++; else { A().push(r); zi++; }
    w.补 = '2026-12-25'; L[i] = w; dirty.add(f); kuan++;
  }
  if (dirty.has(f)) F['内容/nei/' + f] = JSON.stringify(L, null, 1) + (raw.endsWith('\n') ? '\n' : '');
}
for (const id in fix) if (id[0] !== '_' && !fix[id].seen) stop(`补资料.json 里的 ${id} 在 ${NEI} 里没找到`);
const G = join(D, '页面/公用'), need = SEVEN.filter(f => !existsSync(join(G, f))), lost = need.filter(f => !existsSync(join(JIE, f))); if (lost.length) stop(`${JIE} 里没有 ${lost.join('、')}，公用代码拷不过来`);
if (!dry) { for (const f in F) writeFileSync(join(D, f), F[f]); if (need.length) { mkdirSync(G, { recursive: true }); for (const f of need) copyFileSync(join(JIE, f), join(G, f)); } }
console.log(`${dry ? '只是试，没有写。' : ''}代码 ${n} 处${dry ? '对得上' : '补好了'}${was ? `，${was} 处早就补过` : ''}；资料 ${kuan} 款 ${zi} 处${dry ? '对得上' : '改好了'}${same ? `，${same} 处原稿本来就是这样` : ''}${had ? `，${had} 款早就补过，没再碰` : ''}；公用代码${need.length ? `${dry ? '要拷' : '拷了'} ${need.length} 份` : '七份都在'}：${D}`);

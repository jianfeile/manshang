#!/usr/bin/env node
/* 把红酒那一页写进网站。项目主人点了头才跑（《05》最上面第 6 行），没点头只许拿副本试。
   用法（在交接包根目录跑）：
     node 最终方案/任务/P4-改法/写进网站.mjs <目录> [--从 <装好的那一页>] [--试]
   <目录> 是 bot 本身，或者拷出来的一份。--从 不写就是 bot/dev/out/hong。--试 只看对不对得上，不写。
   做两件：
   一、把装好的那一页拷进 <目录>/hong/。只拷名单上的（页面 1、样式 1、程序 11、资料和地图照 list.js 里写的份数；有法文、英文的，连 fr.html、en.html 和 data/fr/、data/en/，还有主站 yu/ 里归红酒的那两本字典），少一份、多一份都停；<目录>/hong/ 里旧的、名单上没有的删掉。
   二、首页加一个“红酒”的链接：index.html 五处（前两处改的是给原平台看的那一行介绍 claude:search，公开以前要是把那一行去掉了，就跳过；第三处是网页自己的简介），css/style.css 两处；手机试用的小服务 dev/phone.mjs 三处；上一层的 核对文件.mjs 两处（加一段查红酒的，就是旁边的 自检那一段.js；以后那一段改了，再跑一遍会换成新的）。副本里没有后两个文件就跳过。
   哪处原文对不上就停，一个字都不写。跑第二遍：首页已经加过的不再加，那一页照新的再拷一遍（以后更新红酒就是这样跑）。 */
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync, mkdirSync, rmSync, copyFileSync, rmdirSync } from 'node:fs';
import { join, dirname, resolve, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
const HERE = dirname(fileURLToPath(import.meta.url));
const av = process.argv.slice(2), dry = av.includes('--试'), k = av.indexOf('--从'), FROM = k >= 0 ? av[k + 1] : 'bot/dev/out/hong', dir = av.filter((x, i) => x !== '--试' && x !== '--从' && (k < 0 || i !== k + 1))[0];
const stop = m => { console.error(m + '\n一个字都没写。'); process.exit(1); };
const odd = av.filter((x, i) => x !== '--试' && x !== '--从' && x !== dir && (k < 0 || i !== k + 1)); if (k >= 0 && !av[k + 1]) stop('--从 后面没写文件夹'); if (odd.length || /^[-—–]/.test(dir || '')) stop('不认得这种写法：' + (odd.join(' ') || dir)); /* “—试”“--dry”这种写错的开关，不能当没写 */
if (!dir) stop('用法见文件开头。'); if (!existsSync(join(dir, 'index.html'))) stop(dir + ' 里没有 index.html'); if (!existsSync(join(FROM, 'data/list.js'))) stop(FROM + ' 里没有装好的红酒页（data/list.js）'); if (!readFileSync(join(FROM, 'js/hong.js'), 'utf8').includes('Open Government Licence')) stop(FROM + ' 是没补过的那一版，先照 P4.8 补一遍、重装');
/* ---- 名单 ---- */
const walk = (d, b = '') => existsSync(join(d, b)) ? readdirSync(join(d, b)).filter(f => !f.startsWith('.') && !f.startsWith('_')).flatMap(f => { const r = b ? b + '/' + f : f; return statSync(join(d, r)).isDirectory() ? walk(d, r) : [r]; }) : [];
const c = vm.createContext({}); c.window = c; vm.runInContext(readFileSync(join(FROM, 'data/list.js'), 'utf8'), c, { timeout: 8000 }); const H = c.HONG;
const html = readFileSync(join(FROM, 'index.html'), 'utf8'), js = [...html.matchAll(/<script src="([^"?]+)[^"]*"/g)].map(m => m[1]).filter(f => f.startsWith('js/'));
const txt = ['list.js', ...(H.has.rtext ? ['r.js'] : []), ...Array.from({ length: H.has.text }, (_, i) => `t-${i}.js`)];
/* 法文、英文（P9）：各一张网页，加它载的程序，加 data/fr/、data/en/（清单的 has.tn 写着哪几份长介绍有译本，没写就跟中文一样多）。没有就当只有中文 */
const src = f => [...readFileSync(join(FROM, f), 'utf8').matchAll(/<script src="([^"?]+)[^"]*"/g)].map(m => m[1]), has = l => { const x = vm.createContext({}); x.window = x; vm.runInContext(readFileSync(join(FROM, `data/${l}/list.js`), 'utf8'), x, { timeout: 8000 }); return x.HONG.has; };
const LANG = ['fr', 'en'].filter(l => existsSync(join(FROM, l + '.html'))), abroad = LANG.flatMap(l => { if (!existsSync(join(FROM, `data/${l}/list.js`))) stop(`有 ${l}.html，没有 data/${l}/list.js`); const h = has(l); return [l + '.html', ...src(l + '.html').filter(f => /^(js|yu)\//.test(f)), ...(h.tn ? ['list.js', ...(h.rtext ? ['r.js'] : []), ...Array.from(h.tn, i => `t-${i}.js`)] : txt).map(f => `data/${l}/${f}`)]; });
/* 用主站的那几份：yu/xx-hong.js 是红酒自己的字典，跟着一起换；js/yu.js 是全站公用的，网站里得先有、还得一样 */
const up = [...new Set(['index.html', ...LANG.map(l => l + '.html')].flatMap(src).filter(f => f.startsWith('../')).map(f => f.slice(3)))], mine = up.filter(f => /^yu\/(fr|en)-hong\.js$/.test(f)), pub = up.filter(f => !mine.includes(f));
for (const f of up) if (!existsSync(join(FROM, '..', f))) stop(`装好的那一页要用主站的 ${f}，它旁边没有`); for (const f of pub) if (!existsSync(join(dir, f)) || !readFileSync(join(dir, f)).equals(readFileSync(join(FROM, '..', f)))) stop(`装好的那一页要用主站的 ${f}，网站里${existsSync(join(dir, f)) ? '的跟它不一样' : '还没有'}。先照 任务/P9-英文和法语.md 把三种语言整份写进去，再单独更新红酒`);
const want = [...new Set(['index.html', 'css/hong.css', ...js, ...txt.map(f => 'data/' + f), 'geo/base.js', ...H.has.geo.map(g => `geo/${g}.js`), ...(H.has.fine || []).map(g => `geo/fine-${g}.js`), ...[H.has.hill || []].flat().map(h => 'geo/' + (h.f || h)), ...abroad])] /* fine 是放大以后才载的细边界，hill 是山影图；老的清单里没有 */, have = walk(FROM);
{ const lost = ['fr', 'en'].filter(l => existsSync(join(dir, 'hong', l + '.html')) && !LANG.includes(l)); if (lost.length) stop(`网站里有${lost.map(l => ({ fr: '法文', en: '英文' })[l]).join('、')}的红酒页，装好的这一份没有，写进去会把它们删掉。先照 任务/P9-英文和法语.md 把三种语言都生成了再来`); }
const miss = want.filter(f => !have.includes(f)), more = have.filter(f => !want.includes(f)); if (miss.length) stop('装好的那一页少了：' + miss.join('、')); if (more.length) stop('装好的那一页多了名单上没有的：' + more.join('、'));
/* ---- 首页 ---- 每条：[文件, 原文, 新文, 这句在就说明加过了, 文件里没有这个词就跳过] */
const E = [
  ['index.html', '满上是一个可以上手的鸡尾酒调酒台。左右滑动', '满上是一个可以上手的鸡尾酒调酒台，外加一整块红酒。左右滑动', '外加一整块红酒', 'claude:search'],
  ['index.html', '画面是影棚白底的实时 3D 玻璃杯。类似：鸡尾酒模拟器、调酒小游戏、电子酒单。', '红酒单独一页：转转地球，从国家一路放大到村子，看哪儿出什么酒；一千二百多款红酒，点开有现在多少钱、能不能喝、什么味道、怎么喝、配什么菜，能按葡萄、价钱、口味筛。画面是影棚白底的实时 3D。类似：鸡尾酒模拟器、调酒小游戏、电子酒单、红酒产区地图。', /红酒单独一[页块]：/, 'claude:search'],
  ['index.html', '63 款作品，每一杯都能上手调。">', '63 款作品，每一杯都能上手调；另有一千二百多款红酒，能按产区在地图上找。">', '能按产区在地图上找'],
  ['index.html', '<link rel="icon" href="data:,">\n', `<link rel="icon" href="data:,">\n<script>if (location.hash === '#hong') location.replace('hong/index.html');</script>\n`, `'#hong'`],
  ['index.html', '<button id="goCab" type="button"><span class="xl">我的</span>酒柜</button>\n', '<button id="goCab" type="button"><span class="xl">我的</span>酒柜</button>\n        <a id="goWine" href="hong/index.html">红酒</a>\n', 'id="goWine"'],
  ['css/style.css', 'nav button,.snd,#bBack{', 'nav a{display:inline-flex;align-items:center;text-decoration:none}nav button,nav a,.snd,#bBack{', 'nav a{'],
  ['css/style.css', null, '#hero .logo{flex:none;white-space:nowrap}@media(max-width:379px){#hero nav{gap:12px}}@media(max-width:339px){#hero nav{gap:7px}#hero header{gap:8px}}\n', '@media(max-width:379px){#hero nav{gap:12px}}'],
  ['dev/phone.mjs', `if (p === '/') p = '/index.html';`, `if (p === '/' || p === '/hong/') p += 'index.html';`, /p === '\/hong\/'|p\.endsWith\('\/'\)/],
  ['dev/phone.mjs', '(css|js|labels)\\/', '(css|js|labels|hong)\\/', 'labels|hong)'],
  ['dev/phone.mjs', `if (f === '/index.html') { if (!met.has(ip))`, `if (f.endsWith('/index.html')) { if (!met.has(ip))`, /f\.endsWith\('(\/index)?\.html'\)/],
];
const Z = '../核对文件.mjs', F = {}, T = {}, times = (s, o) => s.split(o).length - 1; let n = 0, was = 0, skip = 0;
for (const [f, o, w, sign, gate] of E) {
  if (!existsSync(join(dir, f))) { if (/^dev\//.test(f)) { skip++; continue; } stop('没有 ' + f); } F[f] ??= readFileSync(join(dir, f), 'utf8'); if (typeof sign === 'string' ? F[f].includes(sign) : sign.test(F[f])) { was++; continue; } if (gate && !F[f].includes(gate)) { skip++; continue; }
  if (o === null) F[f] = F[f].replace(/\n*$/, '\n') + w; else { if (times(F[f], o) !== 1) stop(`${f} 里这段出现了 ${times(F[f], o)} 次（要正好 1 次）：\n${o.slice(0, 160)}`); F[f] = F[f].replace(o, () => w); } T[f] = 1; n++;
}
/* 自检：没有就加上，有、但不是现在这一份，就换成现在这一份。只有目录叫 bot 才碰它上一层的 核对文件.mjs，副本放在 bot 旁边时别改到正主 */
if (basename(resolve(dir)) === 'bot' && existsSync(join(dir, Z))) {
  const A = '/* 红酒那一页（hong/）：', B = `console.log('原料和模型 '`, L = 'console.log(hongSay);\n', X = readFileSync(join(HERE, '自检那一段.js'), 'utf8'); let c = readFileSync(join(dir, Z), 'utf8'); if (!X.startsWith(A)) stop('自检那一段.js 开头不对'); if (times(c, B) !== 1 || times(c, A) > 1) stop('核对文件.mjs 里找不到放自检的地方');
  const i = c.indexOf(A), yu = c.indexOf('/* 三种语言（'), j = yu > i && i >= 0 ? yu : c.indexOf(B), now = i < 0 ? '' : c.slice(i, j); /* 红酒那段后面可能还有“三种语言”那一段，别一起换掉 */ if (now === X) was++; else { c = c.slice(0, i < 0 ? j : i) + X + c.slice(j); n++; T[Z] = 1; } if (c.includes('console.log(hongSay)')) was++; else { c = c.replace(/\n*$/, '\n') + L; n++; T[Z] = 1; } F[Z] = c;
} else skip += 2;
/* ---- 写 ---- */
const to = join(dir, 'hong'), old = walk(to), gone = old.filter(f => !want.includes(f)), same = (a, b) => existsSync(b) && readFileSync(a).equals(readFileSync(b)), ch = want.filter(f => !same(join(FROM, f), join(to, f))), dic = mine.filter(f => !same(join(FROM, '..', f), join(dir, f))), kb = want.reduce((s, f) => s + statSync(join(FROM, f)).size, 0);
if (!dry) { if (T[Z]) { writeFileSync(join(dir, Z), F[Z]); delete T[Z]; } /* 自检先装上：后面写到一半断了，它会报 */ for (const f of ch) { mkdirSync(dirname(join(to, f)), { recursive: true }); copyFileSync(join(FROM, f), join(to, f)); } for (const f of dic) { mkdirSync(dirname(join(dir, f)), { recursive: true }); copyFileSync(join(FROM, '..', f), join(dir, f)); } for (const f of gone) rmSync(join(to, f)); for (const f in T) writeFileSync(join(dir, f), F[f]); }
console.log(`${dry ? '只是试，没有写。' : ''}红酒那一页：${want.length} 份，${(kb / 1048576).toFixed(1)} MB；这次${dry ? '要' : ''}换 ${ch.length} 份${gone.length ? `，去掉 ${gone.length} 份旧的` : ''}${dic.length ? `，另换字典 ${dic.join('、')}` : ''}。`);
console.log(`首页和小服务：${n} 处${dry ? '对得上' : '改好了'}${was ? `，${was} 处早就加过` : ''}${skip ? `，${skip} 处跳过（没有那个文件，或者那一行已经去掉了）` : ''}。`);

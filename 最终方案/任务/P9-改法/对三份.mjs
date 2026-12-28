#!/usr/bin/env node
/* 中文、法文、英文三份对一遍账。只读文件，不开浏览器、不上网、不改任何东西。
   用法（在交接包根目录跑）：
     node 最终方案/任务/P9-改法/对三份.mjs <网站文件夹> [--列 30] [--发布]
   <网站文件夹> 里有 index.html；里头有 hong/ 就连红酒那一页一起对。只给红酒那一页的文件夹（里面有 data/list.js）也行。
   还没有 fr.html、en.html 的，说一声就过，不算错。--列 每一样最多列几处（不写是 6 处）。--发布 公开以前跑：还没译的字、没写 hreflang、字典没带版本号、有哪一样没查成，平时记一笔，这时候算错。
   对六样：
   一、网页：法文、英文那两张跟中文的骨架一样（带 id 的格子一个不多一个不少、先后一样；写了 data-y 的那一段是整段换掉的，里头的格子不比），程序一份不少、先后一样，要的字典和资料都在；载的是自己那种语言的资料，链接不跳去中文页；三张都有换语言的开关；网页里写死的字不剩中文。
   二、字典：两种语言的钥匙一样多；译文不空、没有汉字；空格子 {0} {1} 不多；<b> 这类标签个数一样。再把代码里每一句 T('…')、资料里显示时才换的那些字，逐条到字典里找，缺的列出来（两本一起缺也看得出来）。
   三、主站的名字：把外文页要的程序在内存里跑一遍，酒名、原料名、杯子、装饰、调酒师不许还是中文。
   四、红酒的资料：三份清单里不是字的格子（价、日期、年份、坐标、id、网址）必须一模一样：外文页上的老价，多半是改了价没重新生成。网页上写的 ?v= 跟各自那份清单对得上。
   五、红酒的长介绍、产区细说：外文资料里只放译好的，没译的网页自己去拿中文那份；放了的就得整篇译完，不许译一半。正文里写着的价（数后头跟着欧、元、镑……），译文里一个都不能少。
   六、原料的详细介绍（js/about/）：外文那几份跟中文一样多，数和网址一样，不剩中文。
   再看一眼有没有试排版用的假字忘了换。
   看不出来的：中文改了话、数没动，译文还是旧的。这一样靠译的时候存下来的源文去比（任务卡 P9.7 第 4 条）。
   退出码：有错 1，没错 0。“记一笔”的不算错，要人看一眼。 */
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs'; import { join, dirname } from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url'; import { execFileSync } from 'node:child_process'; import { createHash } from 'node:crypto';
export const HAN = /[\u3400-\u9fff]/, CJK = /[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/, NAME = { fr: '法文', en: '英文' };
/* 照旧存中文、显示时才过 T() 的几样（程序拿它分组、筛选）。以后多了少了，改这里 */
export const KEEP = /(^|\.)(tier|cls|lcls|kw|ranks|rk|k|s|winb|pctv|shape|look|type|types|serve|fz|fake)(\.|$)/;
/* 本来就该有汉字的：酒标上印着的那几个字、中文别名（搜索用） */
const PRINT = /(^|\.)(label\.#\.0|aka|mz|han)(\.|$)/;
/* 外文清单比中文多出来的几格，是装的时候故意加的：has.tn 哪几份长介绍有译本、has.rz 哪些产区细说还只有中文、lei 当地家常菜、fz 配菜的中文底稿（筛菜用）、han 国产酒的中文名、cn 这一篇还是中文 */
const MORE = /(^|\.)(tn|rz|lei|yi|fz|han|mz|aka|cn)$/;
/* 网址、id 这种必须一个字不差 */ const FIX = /^(https?:\/\/|[a-z0-9]+([-_][a-z0-9]+)+$)/, many = s => (s.replace(/满上/g, '').match(/[\u3400-\u9fff]/g) || []).length;
let SHOW = 6, OUT = false; /* 每样列几处；是不是要公开 */
export const hao = f => createHash('sha1').update(readFileSync(f)).digest('hex').slice(0, 8); /* 字典网址后面的号：照内容算 */
const rd = f => readFileSync(f, 'utf8'), uniq = a => [...new Set(a)], some = (a, sep = '、', n = SHOW) => a.slice(0, n).join(sep) + (a.length > n ? `${sep}…共 ${a.length} 处` : ''), later = (E, N, x) => (OUT ? E : N).push(x);
export const scripts = html => [...html.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<script\b[^>]*\bsrc="([^"?]+)[^"]*"/g)].map(m => m[1]).filter(f => !/^(https?:)?\/\//.test(f));
const box = html => [...html.replace(/<!--[\s\S]*?-->|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').matchAll(/<([a-z][\w-]*)\b[^>]*?\sid="([^"]+)"/g)].map(m => m[1] + '#' + m[2]);
/* 标了 data-y 的整段换成译文，里头的格子（比如首页大标题里的 #hDay）外文页本来就没有 */
const skin = h => h.replace(/(<([a-z0-9]+)\b[^>]*?\sdata-y="[^"]*"[^>]*>)[\s\S]*?<\/\2>/g, '$1</$2>');
const words = html => { const h = html.replace(/<!--[\s\S]*?-->|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ''); return [...[...h.matchAll(/>([^<>]+)</g)].map(m => m[1]), ...[...h.matchAll(/\s(?:aria-label|title|placeholder|content|alt|value)="([^"]*)"/g)].map(m => m[1])]; };
const NUMS = s => String(s).replace(/(\d)[ \u00a0\u202f~](?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/,/g, '.').match(/\d+(?:\.\d+)?/g) || [];

/* 一张网页一张网页地对 */
function pages(dir, tag, E, N) {
  const zh = rd(join(dir, 'index.html')), ids = box(skin(zh)), src = scripts(zh), L = ['fr', 'en'].filter(l => existsSync(join(dir, l + '.html')));
  if (L.length === 1) E.push(`${tag}：只有${NAME[L[0]]}，少了${NAME[L[0] === 'fr' ? 'en' : 'fr']}那一张`);
  for (const l of L.length ? ['zh', ...L] : []) { const h = l === 'zh' ? zh : rd(join(dir, l + '.html')), no = ['zh', 'fr', 'en'].filter(x => !new RegExp(`<a\\b[^>]*\\bdata-yu="${x}"`).test(h) || !new RegExp(`<option\\b[^>]*\\bvalue="${x}"`).test(h)); if (no.length) E.push(`${tag}${l === 'zh' ? '中文' : NAME[l]}页：换语言的开关不全，缺 ${no.join('、')}（电脑上的三个字、手机上的选单，两样都要有三种）`); }
  for (const l of L) {
    const h = rd(join(dir, l + '.html')), w = `${tag}${NAME[l]}页：`; if (!new RegExp(`<html\\b[^>]*\\blang="${l}`).test(h)) E.push(w + `<html lang> 不是 ${l}，程序会当成别的语言`);
    const b = box(h), lost = ids.filter(x => !b.includes(x)), more = b.filter(x => !ids.includes(x)); if (lost.length) E.push(w + '少了格子 ' + some(lost) + '（中文页改过，这一张没重新生成？）'); if (more.length) E.push(w + '多了格子 ' + some(more)); if (!lost.length && !more.length && b.join() !== ids.join()) E.push(w + '格子的先后跟中文页不一样');
    const s = scripts(h); { const z = s.filter(f => /(^|\/)data\/[\w-]+\.js$/.test(f) && !/^js\//.test(f) || /js\/about\/(?!00-)\d\d-/.test(f)); if (z.length) E.push(w + '载的是中文那一份：' + some(z)); const go = uniq([...h.replace(/<a\b[^>]*\bdata-yu=[^>]*>|<link\b[^>]*\bhreflang=[^>]*>/g, '').matchAll(/["']((?:\.\.\/|hong\/)?index\.html)/g)].map(m => m[1])); if (go.length) E.push(w + '还有链接跳去中文页：' + go.join('、')); }
    const as = s.map(f => f.replace(`data/${l}/`, 'data/').replace(`js/about/${l}/`, 'js/about/')), gone = src.filter(f => !as.includes(f)); if (gone.length) E.push(w + '少了程序 ' + gone.join('、')); else if (as.filter(f => src.includes(f)).join() !== src.join()) E.push(w + '程序的先后跟中文页不一样');
    for (const f of s) if (!existsSync(join(dir, f))) E.push(w + '要的文件不在：' + f); const add = as.filter(f => !src.includes(f)); for (const f of add) if (!/(^|\/)yu\//.test(f)) E.push(w + '多了一份不认得的程序：' + f); if (src.some(f => /(^|\/)yu\.js$/.test(f)) && !add.length) E.push(w + '没有载字典');
    { const bare = [...h.matchAll(/<script\b[^>]*\bsrc="((?:\.\.\/)?yu\/[^"]+)"/g)].map(m => m[1]).filter(f => !/\?v=/.test(f)); if (bare.length) later(E, N, w + '字典的网址没带版本号，公开以后改了译文，老客人的浏览器还会拿旧的（跑一下 版本号.mjs）：' + bare.join('、'));
      const old = [...h.matchAll(/<script\b[^>]*\bsrc="((?:\.\.\/)?yu\/[^"?]+)\?v=([\w.-]+)"/g)].filter(m => existsSync(join(dir, m[1])) && hao(join(dir, m[1])) !== m[2]); if (old.length) E.push(w + '字典改过，网址后面的版本号没跟着换，老客人的浏览器会拿旧的（跑一下 版本号.mjs）：' + old.map(m => m[1]).join('、')); }
    const css = [...h.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"?]+)/g)].map(m => m[1]).filter(f => !/^(https?:)?\/\//.test(f)); for (const f of [...zh.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"?]+)/g)].map(m => m[1])) if (!/^(https?:)?\/\//.test(f) && !css.includes(f)) E.push(w + '没接样式 ' + f);
    const left = uniq(words(h).filter(x => CJK.test(x.replace(/满上|中文|^\s*中\s*$/g, '')))); if (left.length) E.push(w + `还剩 ${left.length} 处写死的中文：` + some(left.map(x => x.trim().slice(0, 30)), ' ｜ '));
    if (!/hreflang=/.test(h.split('</head>')[0])) later(E, N, w + '<head> 里没有 hreflang（公开以前补，让搜索引擎认得三种语言是同一页）');
  }
  return L;
}
/* 代码里每一句 T('…')、T`…`：用 node 自己带的 acorn 读，里外套着的也抽得出来。读不了就说一声，不算错 */
const PULL = `const a=require('internal/deps/acorn/acorn/dist/acorn'),w=require('internal/deps/acorn/acorn-walk/dist/walk'),fs=require('fs'),o=new Set();for(const f of process.argv.slice(1))w.full(a.parse(fs.readFileSync(f,'utf8'),{ecmaVersion:'latest',sourceType:'script'}),n=>{let k=null;if(n.type==='TaggedTemplateExpression'&&n.tag.name==='T')k=n.quasi.quasis.map((q,i)=>(i?'{'+(i-1)+'}':'')+q.value.cooked).join('');else if(n.type==='CallExpression'&&n.callee.name==='T'&&n.arguments[0]&&n.arguments[0].type==='Literal'&&typeof n.arguments[0].value==='string')k=n.arguments[0].value;if(k!==null&&/[\\u3000-\\u303f\\u3400-\\u9fff\\uff00-\\uffef]/.test(k))o.add(k.replace(/\\u00a0/g,' '));});process.stdout.write(JSON.stringify([...o]))`;
const pull = files => { try { return files.length ? JSON.parse(execFileSync(process.execPath, ['--expose-internals', '--no-warnings', '-e', PULL, ...files], { encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] })) : []; } catch { return null; } };
/* 清单、长介绍里照旧存着中文、显示时才换的那些字。fz 是筛菜用的底稿，han、label、aka 本来就是中文，长文没译的整篇是中文，都不算 */
const shown = (o, p, S) => { if (typeof o === 'string') { if (HAN.test(o) && !PRINT.test(p) && !/(^|\.)fz$/.test(p)) S.add(o.replace(/\u00a0/g, ' ')); } else if (o && typeof o === 'object') for (const k in o) shown(o[k], Array.isArray(o) ? p + '.#' : (p ? p + '.' : '') + k, S); return S; };
/* 字典：YU.add('fr', {…}) 记下来对 */
function dicts(dir, tag, L, E, N) {
  const yu = ['js/yu.js', '../js/yu.js'].map(f => join(dir, f)).find(existsSync); if (!yu || !L.length) return; const got = {}, code = scripts(rd(join(dir, 'index.html'))).filter(f => /(^|\/)js\//.test(f) && !/(^|\/)yu\.js$|js\/about\/\d\d-/.test(f)).map(f => join(dir, f)).filter(existsSync), K = pull(code); if (!K) later(E, N, `${tag}代码里的 T('…') 抽不出来（这台电脑上的 node 不带那个读代码的东西），缺没缺译这一条没查`);
  for (const l of L) {
    const o = got[l] = {}, c = vm.createContext({ console, document: { documentElement: { lang: l } }, localStorage: { getItem() { }, setItem() { } }, location: { hash: '' }, addEventListener() { } }); c.window = c; vm.runInContext(rd(yu), c, { filename: yu });
    const add = c.YU.add; c.YU.add = (g, d) => { if (g !== l) E.push(`${tag}${NAME[l]}字典里混进了 ${g} 的译文`); Object.assign(o, JSON.parse(JSON.stringify(d))); return add(g, d); };
    for (const f of scripts(rd(join(dir, l + '.html'))).filter(f => /(^|\/)yu\//.test(f))) if (existsSync(join(dir, f))) try { vm.runInContext(rd(join(dir, f)), c, { filename: f, timeout: 5000 }); } catch (e) { E.push(`${tag}字典跑不起来：${f} ${e.message}`); }
    const slot = s => uniq([...String(s).matchAll(/\{(\d+)[^{}]*\}/g)].map(m => m[1])).sort(), tags = s => (String(s).match(/<\/?[a-z]+/g) || []).sort().join(); let n = 0;
    for (const [k, v] of Object.entries(o)) { const at = `${tag}${NAME[l]}字典：“${k.slice(0, 26)}”`; n++; if (typeof v !== 'string' || !v.trim()) { E.push(at + '译文是空的'); continue; } if (/^中文?$/.test(k) && v === k) continue; /* 换语言那几个字，各种语言里都写各自的 */ if (CJK.test(v.replace(/满上/g, ''))) E.push(at + '译文里还有中文：' + v.slice(0, 40)); const a = slot(k), b = slot(v), x = b.filter(i => !a.includes(i)), y = a.filter(i => !b.includes(i)); if (x.length) E.push(at + `多了空格子 {${x}}`); if (y.length) N.push(at + `没用上空格子 {${y}}`); if (tags(k.replace(/¦.*$/s, '')) !== tags(v)) E.push(at + '标签对不上：' + v.slice(0, 60)); }
    { const need = new Set(K || []); if (existsSync(join(dir, 'data', l, 'list.js'))) try { const F = load(dir, l); shown(F.base, '', need); for (const x of [F.T, F.R]) for (const id in x) shown(x[id], '', need); } catch { } const lack = [...need].filter(k => !(k in o)); if (lack.length) later(E, N, `${tag}${NAME[l]}字典里缺 ${lack.length} 条，页面上会露出中文：` + some(lack.map(k => '“' + k.slice(0, 30) + '”'))); }
    N.push(`${tag}${NAME[l]}字典 ${n} 条`);
  }
  if (L.length === 2) for (const [a, b] of [['fr', 'en'], ['en', 'fr']]) { const x = Object.keys(got[a]).filter(k => !(k in got[b])); if (x.length) E.push(`${tag}${NAME[b]}字典比${NAME[a]}少 ${x.length} 条：` + some(x.map(s => '“' + s.slice(0, 16) + '”'))); }
}
/* 中文里三位数以上的数（年份、价钱、产量），译文里都得找得到。440 万对 4,4 millions、750 毫升对 75 cl 这种换了单位的也算找到 */
const big = z => NUMS(z.replace(/(\d+(?:\.\d+)?)\s*([万亿])/g, (_, x, u) => String(Math.round(+x * (u === '万' ? 1e4 : 1e8))))).map(Number).filter(x => x >= 100);
const lost = (z, t) => { const L = NUMS(t).map(Number); for (const m of t.matchAll(/(\d+(?:[.,]\d+)?)[\s\u00a0\u202f~]*(milliards?|billions?|millions?|cl\b|litres?\b|l\b)/gi)) L.push(+m[1].replace(',', '.') * (/^(milliard|billion)/i.test(m[2]) ? 1e9 : /^mill/i.test(m[2]) ? 1e6 : /^cl/i.test(m[2]) ? 10 : 1e3)); return big(z).filter(x => !L.some(y => Math.abs(x - y) < x * 1e-6)); };
/* 主站的名字：照外文页载的先后，把字典、资料、换名字的那一段在内存里跑一遍。换名字的那段没带上，字典再全也没用 */
function names(dir, L, E, N) {
  for (const l of L) {
    const c = vm.createContext({ console, document: { documentElement: { lang: l }, addEventListener() { }, querySelector() { return null; }, getElementById() { return null; } }, localStorage: { getItem() { return null; }, setItem() { } }, location: { hash: '' }, addEventListener() { }, matchMedia: () => ({ matches: false, addEventListener() { } }) }); c.window = c; let now = '';
    try { for (const f of scripts(rd(join(dir, l + '.html'))).filter(f => /^yu\/|^js\/(yu|glass|data|masters|huan|about)\.js$/.test(f))) { now = f; vm.runInContext(rd(join(dir, f)), c, { filename: f, timeout: 8000 }); } } catch (e) { later(E, N, `主站${NAME[l]}页的名字没查成（${now}：${String(e.message).slice(0, 80)}）`); continue; }
    const D = c.DATA; if (!D) { later(E, N, `主站${NAME[l]}页的名字没查成（没有 DATA）`); continue; } const left = []; for (const [n, a] of [['原料', Object.values(D.ING || {}).map(x => x.zh)], ['酒', (D.DRINKS || []).map(x => x.zh)], ['杯子', Object.values(c.GLASS || {}).map(x => x.zh)], ['装饰', Object.values(D.GARN || {})], ['调酒师', Object.values(D.MASTERS || {}).map(x => x.zh)]]) { const x = a.filter(v => HAN.test(String(v))); if (x.length) left.push(`${n} ${x.length}/${a.length}（${x[0]}……）`); }
    if (left.length) E.push(`主站${NAME[l]}页的名字还是中文：${left.join('，')}。字典里没译，或者换名字的那一段（js/about.js 开头 if (!Z) 那一段）没带上`);
  }
}
/* 正文里写着的价：数后头跟着钱的名字。两头都写着的（十二到十五欧）两个都算 */
const CASH = /(\d+(?:\.\d+)?)(?:\s*(?:[–—\-~～至到、和或])\s*(\d+(?:\.\d+)?))?\s*(?:多|来|左右|上下)?\s*(?:欧元?|英镑|镑|美元|美金|加元|澳元|新西兰元|瑞郎|日元|日圆|港币|港元|兰特|比索|雷亚尔|卢布|克朗|福林|兹罗提|列伊|列弗|第纳尔|拉里|里拉|谢克尔|人民币|块|元)/g;
const cash = (z, t) => { const want = [...z.replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/(\d+(?:\.\d+)?)\s*([万亿])/g, (_, x, u) => String(Math.round(+x * (u === '万' ? 1e4 : 1e8)))).matchAll(CASH)].flatMap(m => [m[1], m[2]]).filter(Boolean).map(Number); if (!want.length) return []; const L = NUMS(t).map(Number); for (const m of t.matchAll(/(\d+(?:[.,]\d+)?)[\s\u00a0\u202f~]*(milliards?|billions?|millions?)/gi)) L.push(+m[1].replace(',', '.') * (/^(milliard|billion)/i.test(m[2]) ? 1e9 : 1e6)); return want.filter(x => !L.some(y => Math.abs(x - y) < x * 1e-6 + 1e-9)); };
/* 两份资料并排往里走。done 译了的、kept 照旧中文的、other 本来没有中文但写法不一样的，都按格子数；bad 是错。say 记一句话译没译 */
const n_ = o => Object.values(o).reduce((x, y) => x + y, 0), top_ = o => Object.entries(o).sort((x, y) => y[1] - x[1]).slice(0, 14).map(([k, c]) => `${k} ${c}`).join('，');
function pair(key) {
  const m = { done: {}, kept: {}, other: {}, bad: {}, some: [], num: [], cash: [] }, no = m.no = (why, at) => { (m.bad[why] ??= []).push(at); }, up = (o, p) => { o[p] = (o[p] || 0) + 1; }, SAME = '不是字的格子不一样（价、日期、网址……），多半是改完没重新生成';
  m.walk = (a, b, p, at, say) => {
    if (typeof a === 'string') {
      if (typeof b !== 'string') return no('这一格不是字了', at);
      if (!CJK.test(a)) { if (a !== b && (FIX.test(a) || NUMS(a).join() !== NUMS(b).join())) no(SAME, `${at}：${a.slice(0, 40)} ≠ ${b.slice(0, 40)}`); else if (a !== b) up(m.other, p); return; }
      const t = b.replace(/（别配）$/, '').replace(/满上/g, ''); /* “（别配）”这个尾巴是程序认的，页面上会换成外文 */
      if (a === b || many(t) > 6 && !PRINT.test(p)) { if (a !== b) no('译文里还有整句中文', `${at}：${b.slice(0, 40)}`); up(m.kept, p); say?.(0, p); return; }
      if (!t.trim()) no('译成空的了', at); if (CJK.test(t) && !PRINT.test(p)) m.some.push(`${at}：${b.slice(0, 50)}`); { const c = cash(a, b), x = lost(a, b).filter(v => !c.includes(v)); if (c.length) m.cash.push(`${at}：缺 ${c.join('、')}`); if (x.length) m.num.push(`${at}：${x.join('、')}`); } up(m.done, p); say?.(1, p); return;
    }
    if (a === null || typeof a !== 'object') { if (a !== b) no(SAME, `${at}：${a} ≠ ${JSON.stringify(b)?.slice(0, 40)}`); return; }
    if (b === null || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return no('格子的样子变了', at); const q = k => (p ? p + '.' : '') + k; if (/(^|\.)aka$/.test(p)) return; /* 别名各说各的 */
    const ka = Object.keys(a), kb = Object.keys(b), less = ka.filter(k => !(k in b) && !/^aka$/.test(k)), more = kb.filter(k => !(k in a) && !MORE.test(q(k)) && !(b[k] && typeof b[k] === 'object' && !Object.keys(b[k]).length)); /* 多出来一个空格子不碍事 */
    if (Array.isArray(a) ? ka.length !== kb.length : less.length || more.length) no(Array.isArray(a) ? '条数不一样' : '格子多了或少了', `${at}：${Array.isArray(a) ? `${ka.length} 条 ≠ ${kb.length} 条` : [...less.map(k => '少 ' + k), ...more.map(k => '多 ' + k)].slice(0, 4).join('、')}`);
    for (const k of ka) if (k in b) m.walk(a[k], b[k], q(Array.isArray(a) ? '#' : key(k)), at + '.' + (Array.isArray(a) && a[k] && a[k].id ? a[k].id : k), say);
  };
  m.tell = (w, E, N) => { if (m.cash.length) E.push(`${w}正文里的价，译文里没有，${m.cash.length} 处（中文改过、译文没跟上，或者译错了；价钱要写成数字）：${some(m.cash, ' ｜ ')}`); if (m.num.length) N.push(`${w}译文里找不到中文里的数，${m.num.length} 处：${some(m.num, ' ｜ ')}（换了说法的不算错；年份对不上，多半是中文改过、译文没跟上，要补翻）`); if (m.some.length) N.push(`${w}译文里夹着汉字 ${m.some.length} 处（酒标上印的字可以，别的不行）：${some(m.some, ' ｜ ')}`); for (const k in m.bad) E.push(`${w}${k}，${m.bad[k].length} 处：${some(m.bad[k], ' ｜ ')}`); }; return m;
}
/* 红酒三份资料 */
export function load(dir, l) {
  const D = join(dir, 'data', l || ''), c = vm.createContext({}); c.window = c; const run = f => vm.runInContext(rd(join(D, f)), c, { filename: f, timeout: 20000 }); run('list.js'); const H = c.HONG, base = JSON.parse(JSON.stringify(H)), T = {}, R = {}; H.say = o => Object.assign(T, o); H.rsay = o => Object.assign(R, o);
  if (H.has.rtext && existsSync(join(D, 'r.js'))) run('r.js'); for (let i = 0; i < H.has.text; i++) if (existsSync(join(D, `t-${i}.js`))) run(`t-${i}.js`); return { base, T: JSON.parse(JSON.stringify(T)), R: JSON.parse(JSON.stringify(R)) };
}
/* 一份清单该配哪几份资料。外文的写着 has.tn 就只有那几份长介绍，没写就跟中文一样多 */
export const parts = b => ['list.js', ...(b.has.rtext ? ['r.js'] : []), ...(b.has.tn || Array.from({ length: b.has.text }, (_, i) => i)).map(i => `t-${i}.js`)];
function wine(dir, L, E, N) {
  if (!L.length) return; const Z = load(dir), verOf = (f, re) => (rd(join(dir, f)).match(re) || [])[1]; { const v = verOf('index.html', /["']data\/list\.js\?v=([\w.-]+)/); if (Z.base.ver && v !== Z.base.ver) E.push(`红酒中文页上写的版本号 ${v || '（没写）'} 跟资料里的 ${Z.base.ver} 对不上，浏览器会拿旧的`); } const known = new Set([...Z.base.wines.map(w => w.id), ...Z.base.regions.map(r => r.id), ...Object.keys(Z.base.types || {}), ...Object.keys(Z.base.grapes || {})]);
  const key = k => /^\d{4}$/.test(k) ? '年' : /^\d+$/.test(k) ? '#' : known.has(k) ? '*' : k;
  for (const l of L) {
    const w = `红酒${NAME[l]}资料：`, D = join(dir, 'data', l); if (!existsSync(join(D, 'list.js'))) { E.push(w + `没有 data/${l}/list.js`); continue; } let F; try { F = load(dir, l); } catch (e) { E.push(w + '跑不起来：' + e.message); continue; }
    const want = parts(F.base), lack = want.filter(f => !existsSync(join(D, f))), extra = readdirSync(D).filter(f => !f.startsWith('.') && !want.includes(f)); if (lack.length) E.push(w + '少了 ' + some(lack)); if (extra.length) E.push(w + '多了 ' + some(extra) + '（清单的 has.tn 里没写，网页不会去拿）');
    const m = pair(key), no = m.no, { ver: v1, ...za } = Z.base, { ver: v2, ...fa } = F.base;
    /* 先看款数和先后。对不上就按 id 配好对再往下比，不然一错位，后面一千多款全跟着报 */
    for (const [k, nm] of [['wines', '酒'], ['regions', '产区']]) { const a = za[k].map(x => x.id), b = fa[k].map(x => x.id); if (a.join() === b.join()) continue; const less = a.filter(x => !b.includes(x)), more = b.filter(x => !a.includes(x)), by = new Map(fa[k].map(x => [x.id, x])); E.push(`${w}${nm}对不上：${[less.length && '少了 ' + some(less), more.length && '多了 ' + some(more), !less.length && !more.length && '先后不一样'].filter(Boolean).join('，')}（中文改过、这一份没重新生成？）`); fa[k] = za[k].map(x => by.get(x.id) || x); }
    m.walk(za, fa, '', '清单');
    N.push(`${w}清单译了 ${n_(m.done)} 条，照旧中文 ${n_(m.kept)} 条`); const odd = Object.entries(m.kept).filter(([p]) => !KEEP.test(p) && !PRINT.test(p)); if (odd.length) later(E, N, `${w}清单里照旧是中文、又不在“程序要认”的那几样里的：${top_(Object.fromEntries(odd))}（该译的漏了？还是名单要加？）`);
    if (n_(m.other)) N.push(`${w}本来就没有中文、但两边写法不一样的：${top_(m.other)}（地名、小数点换写法是对的，看一眼有没有不该换的）`);
    { const by = new Map(F.base.wines.map(x => [x.id, x])); for (const x of Z.base.wines) { const y = by.get(x.id); if (y && y.fz !== undefined && y.fz !== x.fd) no('配菜的中文底稿跟中文清单不一样，按菜找酒会找错', x.id); } const nm = F.base.wines.filter(x => HAN.test(x.zh + x.short)); if (nm.length) no('酒名里还有中文', some(nm.map(x => `${x.id}（${x.zh}）`))); const lei = JSON.stringify(F.base.lei || {}); if (CJK.test(lei)) no('家常菜里还有中文', lei.match(CJK).index + ''); }
    const tn = F.base.has.tn, rz = F.base.has.rz;
    for (const [nm, a, b] of [['长介绍', Z.T, F.T], ['产区细说', Z.R, F.R]]) {
      let all = 0, non = 0; const half = [], R = nm === '产区细说'; for (const id in b) if (!(id in a)) no(nm + '写的是中文那份里没有的', id);
      for (const id in a) { if (!(id in b)) { if (R ? rz && !rz.includes(id) : !tn) no(R ? '产区细说没译，又没写进 has.rz，点“细说”会是空的' : nm + '少了整篇', id); non++; continue; } let y = 0, z = 0; m.walk(a[id], b[id], '*', id, (ok, p) => { if (PRINT.test(p) || /(^|\.)(one|ps|rel|src|serve)(\.|$)/.test(p)) return; ok ? y++ : z++; }); if (y && z) half.push(`${id}（${z} 句没译）`); else if (y) all++; else non++; }
      N.push(`${w}${nm}译了 ${all} 篇，还是中文 ${non} 篇`); if (half.length) E.push(`${w}${nm}有 ${half.length} 篇译了一半：${some(half)}`);
    }
    m.tell(w, E, N); if (v1 && v1 === v2) N.push(w + '版本号跟中文的一样。以后只改译文、中文没动，这个号就不变，浏览器会一直拿旧的：外文那份要按自己的内容算');
    const v = verOf(l + '.html', new RegExp(`data/${l}/list\\.js\\?v=([\\w.-]+)`)); if (F.base.ver && v !== F.base.ver) E.push(`${w}网页上写的版本号 ${v || '（没写）'} 跟资料里的 ${F.base.ver} 对不上，浏览器会拿旧的`);
  }
}
/* 原料的详细介绍：js/about/NN-x.js 对 js/about/<语言>/NN-x.js。00- 开头的是公用的表，不译 */
function about(dir, L, E, N) {
  const D = join(dir, 'js/about'); if (!L.length || !existsSync(D)) return; const files = d => readdirSync(d).filter(f => /^\d\d-.*\.js$/.test(f) && !/^00-/.test(f)).sort();
  const get = d => { const o = {}, c = vm.createContext({ ABOUT: { add: (id, x) => { o[id] = x; }, table() { } } }); c.window = c; for (const f of files(d)) vm.runInContext(rd(join(d, f)), c, { filename: f, timeout: 5000 }); return JSON.parse(JSON.stringify(o)); }, zh = get(D);
  for (const l of L) {
    const w = `原料介绍${NAME[l]}：`, d = join(D, l); if (!existsSync(d)) { E.push(w + `没有 js/about/${l}/`); continue; } const a = files(D), b = files(d), lack = a.filter(f => !b.includes(f)), extra = b.filter(f => !a.includes(f)); if (lack.length) E.push(w + '少了 ' + some(lack)); if (extra.length) E.push(w + '多了 ' + some(extra));
    let f; try { f = get(d); } catch (e) { E.push(w + '跑不起来：' + e.message); continue; } const m = pair(k => /^\d+$/.test(k) ? '#' : k in zh ? '*' : k), half = []; let all = 0, non = 0;
    for (const id in zh) { if (!(id in f)) { if (!lack.length) m.no('少了一篇', id); continue; } let y = 0, z = 0; m.walk(zh[id], f[id], '*', id, (ok, p) => { if (!PRINT.test(p)) ok ? y++ : z++; }); if (y && z) half.push(`${id}（${z} 句没译）`); else if (y) all++; else non++; }
    N.push(`${w}译了 ${all} 篇，还是中文 ${non} 篇`); if (half.length) E.push(`${w}有 ${half.length} 篇译了一半：${some(half)}`); m.tell(w, E, N);
  }
}
/* 试排版时顶上去的假字（开发会话的 ye.mjs、shu-xin.mjs 加 --jia），忘了换成真译文就会写进网站。那两串词，连着五个一样就算 */
const JIA = new RegExp(['été forêt déjà raisin très âpre où ça vigne côté bœuf léger une à façon château pièce', 'autumn light through cellar with a bright river stone and older vintage that warm'].flatMap(w => { const a = w.split(' '); return a.map((_, i) => [0, 1, 2, 3, 4].map(j => a[(i + j) % a.length]).join(' ')); }).join('|'), 'i');
function fakes(dir, tag, L, E) { const f = []; for (const l of L) { f.push(l + '.html', ...scripts(rd(join(dir, l + '.html'))).filter(x => /(^|\/)yu\/|\/(fr|en)\//.test(x))); for (const d of ['data/' + l]) if (existsSync(join(dir, d))) f.push(...readdirSync(join(dir, d)).filter(x => x.endsWith('.js')).map(x => d + '/' + x)); } const bad = uniq(f).filter(x => existsSync(join(dir, x)) && JIA.test(rd(join(dir, x)))); if (bad.length) E.push(`${tag}：里头有试排版用的假字，不是真译文，不能写进网站：${some(bad)}`); }
/* pub：是不是要公开；show：每样列几处 */
export function dui(dir, { pub = false, show = 6 } = {}) {
  OUT = pub; SHOW = show; const E = [], N = [], wineOnly = existsSync(join(dir, 'data/list.js')); let any = 0;
  if (!wineOnly) { const L = pages(dir, '主站', E, N); any += L.length; dicts(dir, '主站', L, E, N); names(dir, L, E, N); about(dir, L, E, N); fakes(dir, '主站', L, E); }
  const h = wineOnly ? dir : join(dir, 'hong'); if (existsSync(join(h, 'data/list.js'))) { const L = pages(h, '红酒', E, N); any += L.length; dicts(h, '红酒', L, E, N); wine(h, L, E, N); fakes(h, '红酒', L, E); if (!wineOnly && (existsSync(join(dir, 'fr.html')) !== existsSync(join(h, 'fr.html')) || existsSync(join(dir, 'en.html')) !== existsSync(join(h, 'en.html')))) E.push('主站和红酒那一页的语言不一样多，点过去会找不到网页'); }
  return { E, N, any };
}
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1] || process.argv[1]?.endsWith('对三份.mjs')) {
  const av = process.argv.slice(2), k = av.indexOf('--列'), n = k >= 0 ? +av[k + 1] : 0, pub = av.includes('--发布'), rest = av.filter((x, i) => x !== '--发布' && x !== '--列' && (k < 0 || i !== k + 1)), dir = rest[0];
  if (rest.length !== 1 || /^[-—–]/.test(dir) || k >= 0 && !(n > 0) || !existsSync(join(dir, 'index.html')) || !statSync(dir).isDirectory()) { console.error('用法见文件开头：一个里面有 index.html 的文件夹，后面可以加 --列 30、--发布'); process.exit(2); }
  const { E, N, any } = dui(dir, { pub, show: n || 6 }); if (!any && !E.length) { console.log('这里只有中文，没有 fr.html、en.html，没什么可对的。'); process.exit(0); }
  for (const x of N) console.log('记一笔  ' + x); for (const x of E) console.log('错      ' + x); console.log(E.length ? `有 ${E.length} 条错。` : pub ? '三份对得上，一条不缺，可以公开（要请人看的几样，照任务卡 P9.9）。' : '三份对得上，没有错。'); process.exit(E.length ? 1 : 0);
}

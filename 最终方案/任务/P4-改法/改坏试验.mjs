#!/usr/bin/env node
/* 看“自检那一段”是不是真管用：在临时文件夹里拷一份网站，装上红酒页，一次弄坏一处，自检都要报错（只有中文的 55 处，有真地图的再加 4 处，有法文、英文的再加 8 处）。不碰网站，不用渲染服务，跑完自己删。
   用法（在交接包根目录跑）：node 最终方案/任务/P4-改法/改坏试验.mjs [--从 <装好的那一页，默认 bot/dev/out/hong>]
   拦不住、只能靠开页面看的：新清单配旧介绍、产区经纬度写反、程序语法没错但逻辑写错。这几样归 quan.mjs、gn.mjs、ditu.mjs。 */
import { cpSync, existsSync, readdirSync, mkdtempSync, readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs'; import { join, dirname } from 'node:path'; import { tmpdir } from 'node:os'; import { fileURLToPath } from 'node:url'; import { spawnSync } from 'node:child_process';
const D = mkdtempSync(join(tmpdir(), 'p4-')), B = join(D, 'bot'), P = f => join(B, 'hong', f); mkdirSync(join(B, 'dev'), { recursive: true });
/* 改一份文件，返回怎么还原。fn 收原文、回新文；原文没变就是没弄坏，当场报错 */
const ed = (f, fn) => () => { const s = readFileSync(f, 'utf8'), t = fn(s); if (t === s) throw Error('没弄坏 ' + f); writeFileSync(f, t); return () => writeFileSync(f, s); };
const sub = (f, a, b) => ed(f, s => { if (!s.includes(a)) throw Error('找不到要弄坏的那句：' + a); return s.replace(a, () => b); });
/* 资料文件是“名字(一大串 JSON)”，拆开改完再装回去，不靠某个价钱、某句话在不在 */
const js = (f, fn) => ed(P(f), s => { const a = s.indexOf('{'), b = s.lastIndexOf('}') + 1, o = JSON.parse(s.slice(a, b)); fn(o); return s.slice(0, a) + JSON.stringify(o) + s.slice(b); });
const L = fn => js('data/list.js', fn), wine = (id, fn) => L(o => fn(o.wines.find(w => w.id === id))), first = (f, fn) => js(f, o => fn(o[Object.keys(o)[0]])), nose = t => first('data/t-0.js', o => { o.nose = t + o.nose; }), src = (u, a = '某家店') => first('data/t-0.js', o => { o.src = [[a, u]]; });
const T = {
  /* 文件 */
  '少一份介绍': () => { const f = P('data/t-7.js'), s = readFileSync(f); rmSync(f); return () => writeFileSync(f, s); }, '多一张图': () => { writeFileSync(P('多的.webp'), 'x'); return () => rmSync(P('多的.webp')); },
  '主程序有语法错': sub(P('js/hong.js'), 'const $ = id =>', 'const $ = = id =>'), '主程序只剩后一半': ed(P('js/hong.js'), s => s.slice(s.length / 2 | 0)), '地图程序是空的': ed(P('js/map.js'), () => ' '), '画面程序是空的': ed(P('js/engine.js'), () => ' '),
  '样式表是空的': ed(P('css/hong.css'), () => ' '), '页里没接样式表': sub(P('index.html'), '<link rel="stylesheet" href="css/hong.css">', ''), '主程序排到最前': ed(P('index.html'), s => { const m = '<script src="js/hong.js"></script>'; return s.replace(m, '').replace('<script src="js/glass.js">', () => m + '<script src="js/glass.js">'); }),
  '海岸线是空的': ed(P('geo/base.js'), () => ' '), '法国地图是空的': ed(P('geo/fr.js'), () => ' '), '版本号跟清单对不上': ed(P('index.html'), s => s.replace(/list\.js\?v=\w+/, 'list.js?v=000000')), '页里少一个按钮': sub(P('index.html'), 'id="kX"', 'id="kY"'),
  /* 首页 */
  '首页的链接没了': sub(join(B, 'index.html'), 'href="hong/index.html"', 'href="#"'), '首页的链接藏起来了': sub(join(B, 'index.html'), '<a id="goWine" ', '<a id="goWine" hidden '), '首页的链接写在注释里': ed(join(B, 'index.html'), s => s.replace(/<a id="goWine"[^>]*>红酒<\/a>/, m => `<!--${m}-->`)),
  '首页那个链接没样式': sub(join(B, 'css/style.css'), 'nav a{display:inline-flex;align-items:center;text-decoration:none}', ''), '回首页的链接没了': sub(P('index.html'), 'href="../index.html"', 'href="#"'), '手机试用的小服务没放行': sub(join(B, 'dev/phone.mjs'), 'labels|hong)', 'labels)'),
  /* 清单 */
  '产区写错': wine('w-margaux', w => { w.reg += 'x'; }), '葡萄写错': wine('w-lafite', w => { w.gr = ['cabernet-sauvignom']; }), '两款同一个 id': wine('w-lafite', w => { w.id = 'w-latour'; }), '一款的介绍指错份': wine('w-lafite', w => { w.tc = (w.tc + 1) % 30; }), '所有酒都没写介绍在哪份': L(o => { for (const w of o.wines) delete w.tc; }),
  '名字空了': wine('w-lafite', w => { w.zh = ''; }), '没了默认年份': wine('w-lafite', w => { delete w.vin; }), '年份写成 3019': wine('w-lafite', w => { w.vin = 3019; }), '口味没了': wine('w-lafite', w => { delete w.lev; }), '口味写成 9': wine('w-lafite', w => { w.lev = [9, 9, 9, 9]; }),
  '年份表没了': L(o => { delete o.vint; }), '怎么喝那张表没了': L(o => { delete o.serve; }), '人民币汇率错十倍': L(o => { o.rate.CNY *= 10; }),
  '价钱是 0': wine('w-lafite', w => { w.now.p = 0; }), '价钱多三个零': wine('w-lafite', w => { w.now.p *= 1000; }), '价的年份写成 3019': wine('w-lafite', w => { w.now.v = 3019; }), '日期在后头': wine('w-lafite', w => { w.now.d = '2036-12-25'; }), '没有汇率的币种': wine('w-lafite', w => { w.now.c = 'XXX'; }), '价钱旁边放了店家链接': wine('w-lafite', w => { w.now.u = 'https://example.com/x'; }),
  /* 介绍 */
  '上市价旁边放了店家链接': first('data/t-0.js', o => { o.rel = { p: 500, c: 'EUR', d: '2026-06', u: 'https://www.lacaveduchateau.com/lafite' }; }), '写了分数（95 分）': nose('酒评家给了 95 分，'), '写了分数（95 points）': nose('有人给 95 points，'), '写了分数（95/100）': nose('得了 95/100，'), '写了分数（九十五分）': nose('酒评家给了九十五分，'),
  '用了不许抄价的店': nose('Vivino 上有，'), '“差不多的”指空了': first('data/t-1.js', o => { o.alt = [['w-meiyou', '没有这款']]; }), '字坏了': nose('undefined '), '出处放了卖酒的链接（网址里带 shop）': src('https://example.com/shop/a'), '出处放了卖酒的链接（Xtrawine）': src('https://www.xtrawine.com/en/wines/abc'), '出处放了卖酒的链接（Farr）': src('https://www.farrvintners.com/wine.php?wine=1'), '出处写着网店，还带着链接': src('https://www.example.com/wines', '酒庄网店：这一款'),
  '产区细说里放了卖酒的链接': ed(P('data/r.js'), s => s.replace(/https?:\/\/[^"]+/, 'https://www.vinissimus.fr/abc')),
  /* 程序 */
  '页脚少了出处': sub(P('js/hong.js'), 'Open Government Licence', ''), '程序连了别处': sub(P('js/hong.js'), 'https://fonts.googleapis.com/css2?', 'https://example.com/css2?'), '页里引了别处的图（网址不带 https）': sub(P('index.html'), '</main>', '<img src="//example.com/a.png"></main>'), '程序往别处发东西': ed(P('js/hong.js'), s => s + "\nnavigator.sendBeacon('//example.com/x', location.href);\n"),
};
const at = process.argv.indexOf('--从'), from = at < 0 ? 'bot/dev/out/hong' : process.argv[at + 1];
/* 有真地图（细边界、山影图）的，再多弄坏四处 */
if (existsSync(join(from, 'geo/fine-fr.js'))) { const no = f => () => { const s = readFileSync(P(f)); rmSync(P(f)); return () => writeFileSync(P(f), s); }; Object.assign(T, { '细边界少一份': no('geo/fine-fr.js'), '山影图少一张': no('geo/hill-w.webp'), '山影图坏了': () => { const f = P('geo/hill-w.webp'), s = readFileSync(f); writeFileSync(f, Buffer.alloc(s.length)); return () => writeFileSync(f, s); }, '细边界有语法错': ed(P('geo/fine-fr.js'), s => s.replace('(', '((')) }); }
/* 装好的那一页有法文、英文，就再多弄坏八处 */
const YU = existsSync(join(from, 'fr.html')), one = l => `data/${l}/` + readdirSync(join(from, 'data', l)).find(f => /^t-\d+\.js$/.test(f)); /* 有译本的头一份长介绍 */
if (YU) Object.assign(T, {
  '法文少一份介绍': () => { const f = P(one('fr')), s = readFileSync(f); rmSync(f); return () => writeFileSync(f, s); }, '多一张别的语言的网页': () => { writeFileSync(P('de.html'), '<html lang="de">'); return () => rmSync(P('de.html')); }, '英文资料有语法错': ed(P(one('en')), s => s.replace('(', '((')),
  '法文出处放了卖酒的链接': first(one('fr'), o => { o.src = [['un caviste', 'https://www.vinissimus.fr/abc']]; }), '英文写了分数': first(one('en'), o => { o.nose = 'Rated 95 points, ' + o.nose; }), '法文写了保健的话': first(one('fr'), o => { o.nose = 'Bon pour la santé. ' + o.nose; }),
  '红酒的法文字典不在': () => { const f = join(B, 'yu/fr-hong.js'), s = readFileSync(f); rmSync(f); return () => writeFileSync(f, s); }, '公用的 yu.js 不在': () => { const f = join(B, 'js/yu.js'), s = readFileSync(f); rmSync(f); return () => writeFileSync(f, s); } });
try {
  cpSync('核对文件.mjs', join(D, '核对文件.mjs')); for (const f of ['index.html', 'css', 'js', 'labels', 'dev/kit.js', 'dev/ids.json', 'dev/cols.json', 'dev/art', 'dev/review', 'dev/test', 'dev/phone.mjs']) cpSync(join('bot', f), join(B, f), { recursive: true }); if (YU) for (const f of ['js/yu.js', 'yu']) cpSync(join(from, '..', f), join(B, f), { recursive: true });
  const put = spawnSync('node', [join(dirname(fileURLToPath(import.meta.url)), '写进网站.mjs'), B, ...process.argv.slice(2)], { encoding: 'utf8' }), run = () => spawnSync('node', ['核对文件.mjs'], { cwd: D, encoding: 'utf8' }), why = r => ((r.stderr || '').match(/AssertionError[^:]*: ([^\n]+)/) || (r.stderr || '').match(/(\w*Error[^\n]*)/) || [, '（没报原因）'])[1].slice(0, 110);
  const ok = put.status ? put : run(); if (ok.status) { console.log(put.status ? '装不进去：' + (put.stderr || '').trim().split('\n')[0] : '没弄坏就报错了：' + why(ok)); process.exitCode = 1; } else {
    console.log('没弄坏：过。' + ok.stdout.trim().split('\n').at(-1)); let bad = 0;
    for (const k in T) { const undo = T[k](), r = run(); undo(); if (r.status) console.log(`${k}：拦下了。${why(r)}`); else { bad++; console.log(`${k}：没拦住！`); } }
    const e = run(); if (e.status) { bad++; console.log('还原以后还报错：' + why(e)); } console.log(bad ? `有 ${bad} 处没拦住` : `${Object.keys(T).length} 处全拦下了，还原以后照样过`); process.exitCode = bad ? 1 : 0;
  }
} finally { rmSync(D, { recursive: true, force: true }); }

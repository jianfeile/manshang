#!/usr/bin/env node
/* 把装好的整站（副本）整份写进网站。项目主人对副本里的每一样都点过头才用；只点头一部分的，看 任务/P9-英文和法语.md 的 P9.6 乙。
   用法（在交接包根目录跑）：
     node 最终方案/任务/P9-改法/整份写进网站.mjs <装好的整站> <网站目录> --备份 <新文件夹> [--底子 <指纹.json>] [--合过了 js/a.js,css/b.css] [--照去] [--试]
     node 最终方案/任务/P9-改法/整份写进网站.mjs --退回 <备份文件夹> <网站目录> [--照退]
     node 最终方案/任务/P9-改法/整份写进网站.mjs --拷一份 <网站目录> <新文件夹>
   <网站目录> 是 bot 本身，或者拷出来的一份。

   底子是什么：副本从网站分出去那一刻，网站每个文件的指纹。拿它才分得清“网站后来改的”和“副本改的”。一个文件：网站这边没动过，就换成副本里的；副本里没动过，就留网站的；两边都动过、又不一样，停下来列出来，一个字都不写。
     · 从链接那份（bot/dev/out/yc，2026-12-25 05:14 分出去的）做出来的副本，不写 --底子，用旁边的 底子-20261225.json。
     · 要从网站重新拷一份开工，用 --拷一份：只拷网站自己的东西，指纹同一刻存成 <新文件夹>.底子.json，写的时候自己会去找它。别自己 cp 完再补记指纹，中间网站动过就会记错。
     · 写进去一次以后，下次再写同一份副本，加 --底子 <那次的备份>/下次的底子.json（脚本会存好、会说）。
     · 底子记旧了不要紧，顶多多停几次；记新了会把网站后来的改动悄悄盖掉。所以拿不准就用旧的。
   --合过了：列出来的那几份两边都改过，网站的改动你已经并进副本了，用副本的。看过再写，写了它就不再拦。P3（首页能加栏目、显存两处）不用写：先跑 补P3.mjs，它自己认得。
   --照去：副本里少了网站有的文件，照写会从网站上删掉。平时停下来，真要删才加。
   只收网站自己的东西：index.html、fr.html、en.html、css、js、labels、hong、yu。混进别的（只给样子用的网页、_ 开头的）就停。有法文、英文的，写之前先跑一遍 对三份.mjs，有错就停。
   顺手做两件：手机试用的小服务放行新网页；上一层的 核对文件.mjs 加上“红酒”和“三种语言”两段（目录叫 bot 才碰它）。
   写之前先把要换的旧文件存进 --备份 的文件夹。写坏了、写到一半断了，都用 --退回 一条命令还原。后来又单独更新过红酒的，先退后面那次，再退这次。 */
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync, mkdirSync, copyFileSync, rmSync, rmdirSync } from 'node:fs'; import { join, dirname, resolve, basename } from 'node:path'; import { createHash } from 'node:crypto'; import { fileURLToPath } from 'node:url'; import { execFileSync } from 'node:child_process'; import { dui } from './对三份.mjs';
const HERE = dirname(fileURLToPath(import.meta.url)), av = process.argv.slice(2), stop = m => { console.error(m + '\n一个字都没写。'); process.exit(1); }, list = (a, n = 20) => '\n  ' + a.slice(0, n).join('\n  ') + (a.length > n ? `\n  ……共 ${a.length} 份` : '');
const PAGES = ['index.html', 'fr.html', 'en.html'], DIRS = ['css', 'js', 'labels', 'hong', 'yu'], sha = f => createHash('sha1').update(readFileSync(f)).digest('hex'), rd = f => readFileSync(f, 'utf8');
const walk = (d, b) => existsSync(join(d, b)) ? readdirSync(join(d, b)).filter(f => !f.startsWith('.')).flatMap(f => statSync(join(d, b, f)).isDirectory() ? walk(d, b + '/' + f) : [b + '/' + f]) : [];
const all = d => [...PAGES.filter(f => existsSync(join(d, f))), ...DIRS.flatMap(x => walk(d, x))], print = d => Object.fromEntries(all(d).map(f => [f, sha(join(d, f))]));
const put = (a, b) => { mkdirSync(dirname(b), { recursive: true }); copyFileSync(a, b); }, tidy = (d, f) => { for (let p = dirname(join(d, f)); resolve(p) !== resolve(d); p = dirname(p)) { try { rmdirSync(p); } catch { return; } } }, inBak = f => f.startsWith('../') ? '上一层/' + f.slice(3) : f;
/* 底子文件：第一格记着是给哪一份副本用的，后面一个文件一行 */
const save = (o, who, p) => writeFileSync(o, JSON.stringify({ '//副本': who, ...p }, null, 0).replace(/","/g, '",\n"'));

if (av[0] === '--记底子') stop('--记底子 换成 --拷一份 了：拷副本和记指纹要在同一刻做，分开做会记错。用法见文件开头');
if (av[0] === '--拷一份') {
  const [, d, o, ...more] = av; if (!d || !o || more.length || /^-/.test(d + o) || !existsSync(join(d, 'index.html'))) stop('用法见文件开头：--拷一份 <网站目录> <新文件夹>'); const N = o.replace(/\/+$/, ''), J = N + '.底子.json'; for (const f of [N, J]) if (existsSync(f)) stop(f + ' 已经有了，换个名字');
  const p = print(d); for (const f in p) put(join(d, f), join(N, f)); const q = print(N), p2 = print(d), bad = Object.keys({ ...p, ...p2 }).filter(f => p[f] !== q[f] || p[f] !== p2[f]); if (bad.length) { rmSync(N, { recursive: true, force: true }); stop('拷的时候网站正在改，拷的那份已经拿掉，等它改完再来：' + list(bad)); }
  save(J, basename(N), p); console.log(`拷好了：${N}，${Object.keys(p).length} 份。底子存在 ${J}，以后写回网站时自己会找它，别删。`); process.exit(0);
}
if (av[0] === '--退回') {
  const [, b, d, ...more] = av, L = b && join(b, '清单.json'), force = more.includes('--照退'); if (!d || more.some(x => x !== '--照退') || !existsSync(L)) stop('用法见文件开头；备份文件夹里要有 清单.json');
  const { 换: ch, 加: add, 去: gone, 写成: now, 之前: was } = JSON.parse(rd(L)), cur = f => existsSync(join(d, f)) ? sha(join(d, f)) : undefined, oldOf = f => sha(join(b, inBak(f)));
  /* 写到一半断了的那几份还是旧样子，不算有人改过 */
  const moved = [...ch.filter(f => ![now[f], oldOf(f)].includes(cur(f))), ...add.filter(f => ![now[f], undefined].includes(cur(f)))], ups = f => { const o = []; for (let p = dirname(f); p !== '.' && !p.startsWith('..'); p = dirname(p)) o.push(p + '/'); return o; };
  /* 这次写才有的那几个文件夹（hong/、yu/、js/about/……），里头后来又多出来的也要一起收走，不然退回以后剩半截。别处新加的不管 */
  const fresh = was ? new Set(add.flatMap(ups).filter(p => !Object.keys(was).some(f => f.startsWith(p)))) : new Set(), late = all(d).filter(f => was && !(f in was) && !add.includes(f) && ups(f).some(p => fresh.has(p)));
  if ((moved.length || late.length) && !force) stop(`写进去以后又动过${moved.length ? `，这几份被改了：${list(moved)}` : ''}${late.length ? `${moved.length ? '\n' : '，'}又多出来这几份：${list(late)}` : ''}\n多半是后来又单独更新过红酒：先退后面那次，再退这次。看过了、就是要一起退掉，加 --照退（会先把现在的样子存进 ${join(b, '退回时换下来的')}）`);
  const X = join(b, '退回时换下来的'); if (force) for (const f of [...moved, ...late]) if (existsSync(join(d, f))) put(join(d, f), join(X, inBak(f)));
  for (const f of [...ch, ...gone]) put(join(b, inBak(f)), join(d, f)); for (const f of [...add, ...(force ? late : [])]) { rmSync(join(d, f), { force: true }); tidy(d, f); }
  const p = print(d), diff = was ? Object.keys({ ...p, ...was }).filter(f => p[f] !== was[f]) : []; console.log(`退回去了：还原 ${ch.length + gone.length} 份，去掉 ${add.length + (force ? late.length : 0)} 份。${was ? diff.length ? `跟写之前比还差这几份，是后来别处改的，没动：${list(diff)}` : '跟写之前一个字节不差。' : ''}`); console.log('手机试用的小服务要是开着，关掉重开。下次再写，底子用这次写之前的那一份，别用 下次的底子.json。'); process.exit(0);
}
const SW = ['--备份', '--底子', '--合过了'], opt = k => { const i = av.indexOf(k); return i < 0 ? undefined : av[i + 1] && !/^-/.test(av[i + 1]) ? av[i + 1] : stop(k + ' 后面没写东西'); }, dry = av.includes('--试'), BK = opt('--备份'), DONE = (opt('--合过了') || '').split(/[,，、]/).filter(Boolean), [FROM, TO, ...odd] = av.filter((x, i) => !x.startsWith('--') && !SW.includes(av[i - 1]));
if (av.some(x => /^[-—–]/.test(x) && ![...SW, '--试', '--照去'].includes(x)) || odd.length) stop('不认得这种写法，用法见文件开头'); if (!FROM || !TO || !existsSync(join(FROM, 'index.html')) || !existsSync(join(TO, 'index.html'))) stop('用法见文件开头：两个文件夹里都要有 index.html');
const near = FROM.replace(/\/+$/, '') + '.底子.json', BASE = opt('--底子') || (existsSync(near) ? near : join(HERE, '底子-20261225.json')); if (!existsSync(BASE)) stop('没有底子的指纹：' + BASE); if (!dry && !BK) stop('要写就得给 --备份 <新文件夹>'); if (BK && existsSync(join(BK, '清单.json'))) stop(BK + ' 里已经有一份备份了，换个新文件夹');
const { '//副本': who, ...B } = JSON.parse(rd(BASE)); if (who && who !== basename(resolve(FROM))) stop(`这份底子是给副本“${who}”用的，不能给“${basename(resolve(FROM))}”用：会把网站后来的改动当成副本改过，悄悄盖掉。不写 --底子 就用最早那份，稳当`);
const alien = [...readdirSync(FROM).filter(f => !f.startsWith('.') && !PAGES.includes(f) && !DIRS.includes(f)), ...all(FROM).filter(f => /(^|\/)_/.test(f) || !/\.(html|css|js|webp|png|jpe?g|svg|woff2?|json)$/.test(f) || f.endsWith('.html') && !/^(hong\/)?(index|fr|en)\.html$/.test(f))]; if (alien.length) stop('副本里有不是网站的东西，先拿掉：' + list(alien));

/* ---- 三方对账 ---- */
const O = print(TO), T = print(FROM), take = [], add = [], gone = [], keep = []; let clash = []; const merged = [];
for (const f of new Set([...Object.keys(O), ...Object.keys(T)])) { const b = B[f], o = O[f], t = T[f]; if (o === t) continue; if (t === undefined) { if (b === undefined) keep.push(f); else if (o === b) gone.push(f); else clash.push([f, '副本里去掉了，网站这边又改过']); } else if (o === undefined) { if (b === undefined) add.push(f); else if (t === b) keep.push(f); else clash.push([f, '网站这边去掉了，副本里又改过']); } else if (t === b) keep.push(f); else if (o === b) take.push(f); else clash.push([f, '两边都改过']); }
/* P3（2026-12-25 07:03–07:17 写进网站）比链接那份晚。网站还是 P3 那个样子、副本里又认得出 P3，就算并好了；认不出就停，叫人去补 */
const P3 = { 'js/app.js': ['a643f24b19bc1483e8c33ee5d1885515f620c4cd', /const COLS = \[/, /const PACKS = /, /function drawA\(/, /ready\.has\(/], 'js/bottle.js': ['987b4375a3a596f9a1bcaccd73f3372bd545ce78', /function lower\(id\)/, /set cap\(n\)/] }, hasP3 = (d, f) => existsSync(join(d, f)) && P3[f].slice(1).every(re => re.test(rd(join(d, f)))), noP3 = Object.keys(P3).filter(f => hasP3(TO, f) && f in T && !hasP3(FROM, f));
if (noP3.length) stop(`副本的 ${noP3.join('、')} 里没有 P3（首页能加栏目、显存两处），照写会把网站的 P3 盖掉。先跑：\n  node 最终方案/任务/P9-改法/补P3.mjs ${join(FROM, 'js/app.js')} ${join(FROM, 'js/bottle.js')}`);
clash = clash.filter(([f, why]) => { if (why === '两边都改过' && P3[f] && O[f] === P3[f][0]) { take.push(f); merged.push(f + '（网站改的就是 P3，副本里已经补上）'); return false; } if (DONE.includes(f)) { (T[f] === undefined ? gone : O[f] === undefined ? add : take).push(f); merged.push(f + '（你说合过了）'); return false; } return true; });
{ const no = DONE.filter(f => !merged.some(m => m.startsWith(f + '（'))); if (no.length) stop('--合过了 里这几份并没有两边都改过，多半是写错了名字：' + no.join('、')); }
if (clash.length) { const old = existsSync('备份') ? readdirSync('备份').map(x => join('备份', x, '下次的底子.json')).filter(f => existsSync(f) && JSON.parse(rd(f))['//副本'] === basename(resolve(FROM))) : []; stop(`这 ${clash.length} 份，网站和副本从分家以后都改过：${list(clash.map(([f, w]) => `${f}（${w}）`), 40)}\n把网站那边的改动并进副本，再加 --合过了 ${clash.slice(0, 3).map(x => x[0]).join(',')}${clash.length > 3 ? ',…' : ''}${old.length && !opt('--底子') ? `\n要是这份副本以前整份写过，多半是忘了 --底子：${old.sort((a, b) => statSync(a).mtimeMs - statSync(b).mtimeMs).pop()}` : ''}`); }
if (gone.length && !av.includes('--照去')) stop(`副本里少了网站现在有的 ${gone.length} 份，照写会从网站上删掉。先看是不是漏拷了；真要删，加 --照去：${list(gone)}`);
if (PAGES.slice(1).some(f => T[f])) { const r = dui(FROM); if (r.E.length) stop(`副本自己的三种语言就对不上（${r.E.length} 条），先改好副本（node 最终方案/任务/P9-改法/对三份.mjs ${FROM}）：${list(r.E.map(x => x.slice(0, 200)), 8)}`); }

/* 以后单独更新红酒用的 P4-改法/写进网站.mjs，会给中文首页补几句。副本里现在就有，三张网页才一直一样 */
let hint = ''; if (T['hong/index.html'] && existsSync(join(FROM, 'hong/data/list.js'))) try { const o = execFileSync('node', [join(HERE, '../P4-改法/写进网站.mjs'), FROM, '--从', join(FROM, 'hong'), '--试'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }), n = +(o.match(/首页和小服务：(\d+) 处对得上/) || [])[1]; if (n) hint = `\n记一笔：以后单独更新红酒，那个脚本还会改中文首页 ${n} 处（多半是网页简介里“另有一千二百多款红酒”那半句）。最好现在就写进副本，连译文一起`; } catch (e) { stop('副本里的红酒那一页，单独更新用的脚本不认：' + String(e.stderr || e.message).trim().split('\n')[0]); }

/* ---- 小服务和自检 ---- */
const X = {}, edit = (f, L) => { const p = join(TO, f); if (!existsSync(p)) return; let s = rd(p); const was = s; for (const [sign, olds, now] of L) { if (s.includes(sign)) continue; const o = olds.find(x => s.split(x).length === 2); if (!o) stop(`${f} 里找不到要改的那句：${olds[0].slice(0, 80)}`); s = s.replace(o, () => now); } if (s !== was) X[f] = s; };
edit('dev/phone.mjs', [
  [`if (p.endsWith('/')) p += 'index.html';`, [`if (p === '/' || p === '/hong/') p += 'index.html';`, `if (p === '/') p = '/index.html';`], `if (p.endsWith('/')) p += 'index.html';`],
  [`/^\\/(index|fr|en)\\.html$/.test(f) || /^\\/(css|js|yu|labels|hong)\\/`, [`f === '/index.html' || /^\\/(css|js|labels|hong)\\/`, `f === '/index.html' || /^\\/(css|js|labels)\\/`], `/^\\/(index|fr|en)\\.html$/.test(f) || /^\\/(css|js|yu|labels|hong)\\/`],
  [`if (f.endsWith('.html')) { if (!met.has(ip))`, [`if (f.endsWith('/index.html')) { if (!met.has(ip))`, `if (f === '/index.html') { if (!met.has(ip))`], `if (f.endsWith('.html')) { if (!met.has(ip))`]]);
const Z = '../核对文件.mjs', langs = PAGES.slice(1).some(f => T[f] || O[f]); if (basename(resolve(TO)) === 'bot' && existsSync(join(TO, Z))) {
  let c = rd(join(TO, Z)); const was = c, AT = `console.log('原料和模型 '`; if (c.split(AT).length !== 2) stop('核对文件.mjs 里找不到放自检的地方');
  const sec = (head, file, last) => { const x = rd(file); if (!x.startsWith(head)) stop(basename(file) + ' 开头不对'); const i = c.indexOf(head), tail = c.slice(i < 0 ? 0 : i), next = i < 0 ? -1 : i + Math.min(...['/* 三种语言（', AT].map(m => { const j = tail.indexOf(m, 1); return j < 0 ? 1e9 : j; })); c = i < 0 ? c.replace(AT, () => x + AT) : c.slice(0, i) + x + c.slice(next); if (!c.includes(last.trim())) c = c.replace(/\n*$/, '\n') + last; };
  /* 自检会照网页的顺序把每份程序跑一遍；yu.js 要看网页是哪国话，给它垫一个假的 */
  if (T['js/yu.js'] && !c.includes("f==='js/yu.js'")) { const o = "for (const f of files) if (!/^js\\/(shaders|engine|cups|audio|wall|app)\\.js$/.test(f)) load(f);"; if (c.split(o).length !== 2) stop('核对文件.mjs 里找不到逐份加载的那一句'); c = c.replace(o, () => "for (const f of files) if (f==='js/yu.js') { /* 它要看网页是哪国话，垫一个中文的，跑完拿掉 */ ctx.document={documentElement:{lang:'zh-CN'}}; ctx.addEventListener=()=>{}; load(f); delete ctx.document; } else " + o.slice(o.indexOf('if ('))); }
  if (T['hong/index.html'] || O['hong/index.html']) sec('/* 红酒那一页（hong/）：', join(HERE, '../P4-改法/自检那一段.js'), 'console.log(hongSay);\n'); if (langs) { sec('/* 三种语言（', join(HERE, '自检-语言.js'), 'console.log(yuSay);\n'); X['dev/对三份.mjs'] = rd(join(HERE, '对三份.mjs')); } if (c !== was) X[Z] = c;
}

/* ---- 写 ---- */
const xs = Object.keys(X).filter(f => !existsSync(join(TO, f)) || rd(join(TO, f)) !== X[f]), xnew = xs.filter(f => !existsSync(join(TO, f))), xold = xs.filter(f => !xnew.includes(f)), group = a => { const g = {}; for (const f of a) { const k = f.split('/').slice(0, f.startsWith('hong/data') ? 3 : 2).join('/').replace(/\/[^/]+\.\w+$/, '/'); (g[k] ??= []).push(f); } return Object.entries(g).map(([k, v]) => v.length > 3 ? `${k} ${v.length} 份` : v.join('、')).join('；'); };
if (!dry) {
  for (const f of [...take, ...gone, ...xold]) put(join(TO, f), join(BK, inBak(f))); mkdirSync(BK, { recursive: true }); const now = Object.fromEntries([...take, ...add].map(f => [f, T[f]])); for (const f of xs) now[f] = createHash('sha1').update(X[f]).digest('hex'); writeFileSync(join(BK, '清单.json'), JSON.stringify({ 副本: FROM, 网站: TO, 底子: BASE, 换: [...take, ...xold], 加: [...add, ...xnew], 去: gone, 写成: now, 之前: O }, null, 1));
  /* 下次再写同一份副本，要拿这一刻的副本当底（不是网站：留着网站自己的那几份，副本里还是旧的） */ save(join(BK, '下次的底子.json'), basename(resolve(FROM)), T);
  for (const f of xs) { mkdirSync(dirname(join(TO, f)), { recursive: true }); writeFileSync(join(TO, f), X[f]); } for (const f of [...take, ...add]) put(join(FROM, f), join(TO, f)); for (const f of gone) { rmSync(join(TO, f)); tidy(TO, f); }
  for (const f of [...take, ...add, ...xs]) if (/\.m?js$/.test(f)) try { execFileSync('node', ['--check', join(TO, f)], { stdio: 'pipe' }); } catch { console.error(`写进去了，可 ${f} 语法不过；用 --退回 ${BK} ${TO} 还原。`); process.exit(1); }
}
console.log(`${dry ? '只是试，没有写。' : '写好了。'}底子用的是 ${basename(BASE)}\n换 ${take.length} 份：${group(take) || '没有'}\n加 ${add.length} 份：${group(add) || '没有'}${gone.length ? `\n去掉 ${gone.length} 份：${group(gone)}` : ''}${keep.length ? `\n留着网站自己的 ${keep.length} 份：${group(keep)}` : ''}${merged.length ? `\n两边都改过、用副本的 ${merged.length} 份：${merged.join('；')}` : ''}\n小服务和自检：${xs.length ? xs.join('、') : '不用改'}${hint}`);
if (!dry) console.log(`旧的存在 ${BK}。接着跑 node 核对文件.mjs。${xs.includes('dev/phone.mjs') ? '\n手机试用的小服务改了，正开着的话关掉重开，不然新网页打不开。' : ''}\n下次再整份写这一份副本，加 --底子 ${join(BK, '下次的底子.json')}`);

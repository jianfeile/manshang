#!/usr/bin/env node
/* 把 P3（首页以后能加栏目、显存两处修补）补进副本。
   为什么要补：链接那份（bot/dev/out/yc）是 2026-12-25 05:14 从网站分出去的，P3 是 07:03 到 07:17 才写进网站，所以链接那份、照它做的多语言副本里都没有 P3。
   不补就整份写进网站，P3 会被旧代码盖掉。
   用法（在交接包根目录跑）：
     node 最终方案/任务/P9-改法/补P3.mjs <app.js> <bottle.js> [--试]
   套过字的（一句句 T('…')）、没套过字的都认。每一处原文必须正好出现一次；有一处对不上，两份都不写。已经补过的，说一声就过。
   只认带着“点开看介绍”的那种代码。没有介绍的，直接拿网站现在的代码当底子就行，那里头本来就有 P3。 */
import { readFileSync, writeFileSync } from 'node:fs'; import { execFileSync } from 'node:child_process'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
const av = process.argv.slice(2), dry = av.includes('--试'), [APP, BOTTLE, ...odd] = av.filter(x => x !== '--试'); if (!APP || !BOTTLE || odd.length || av.some(x => /^[-—–]/.test(x) && x !== '--试')) { console.error('用法见文件开头：要给 app.js 和 bottle.js 两个文件'); process.exit(2); }
const app = readFileSync(APP, 'utf8'), bottle = readFileSync(BOTTLE, 'utf8'), YU = /\bYU\b/.test(app), t = s => YU ? `T('${s}')` : `'${s}'`, bad = [];
const put = (name, s, list) => { let done = 0; for (const [a, b] of list) { const n = s.split(a).length - 1; if (n !== 1) { bad.push(`${name}：这一句出现 ${n} 次，该是 1 次：${a.slice(0, 110)}`); continue; } s = s.replace(a, () => b); done++; } return [s, done]; };

const A = [
  /* P3.2 页签改成一张栏目表 */
  [`v = v === 'M' ? 'M' : 'A'; if (tab !== v) setTab(v);`, `v = typeof v === 'string' && col(v) ? v : 'A'; if (tab !== v) setTab(v);`],
  [`    if (tab === 'M') return masterWall(); if (tab === 'B' && !dead) return shelfWall(); const can = L.filter(`, `    const c = col(tab), u = c.gl && dead ? col('A') : c; if (u.need && !ready.has(u.need)) return wait(u); u.draw(L, q); fitLive();\n  }\n  function drawA(L, q) {\n    const can = L.filter(`],
  [`  function setTab(v) { if (tab === v) return; tab = v; for (const k of ['A', 'M', 'B']) { $('tab' + k).setAttribute('aria-pressed', v === k); $('for' + k).hidden = v !== k; } list();`, [
    `  const COLS = [{ id: 'A', btn: 'tabA', box: 'forA', draw: drawA, tap: 'peek' }, { id: 'M', btn: 'tabM', box: 'forM', draw: masterWall, tap: 'peek' }, { id: 'B', btn: 'tabB', box: 'forB', draw: shelfWall, tap: 'flip', hold: true, gl: true }], col = id => COLS.find(c => c.id === id), fitLive = () => { const L = WALL.L; BOT.cap = L.cols * (Math.floor(H / L.ch) + 4); };`,
    `  const PACKS = {}; /* 栏目文件清单：组名 → 按顺序加载的文件（相对 bot/），和 dev/cols.json 同名组的 run 一样。这一句保持单行，核对文件.mjs 要读 */`,
    `  const pulled = {}, going = {}, ready = new Set(), pull = u => pulled[u] || (pulled[u] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = u; s.onload = () => ok(1); s.onerror = () => { s.remove(); delete pulled[u]; no(Error('没载到 ' + u)); }; document.head.append(s); }));`,
    `  const need = n => going[n] || (PACKS[n] ? going[n] = PACKS[n].reduce((p, u) => p.then(() => pull(u)), Promise.resolve()).then(() => { ready.add(n); return 1; }, e => { delete going[n]; throw e; }) : Promise.reject(Error('没有这一组 ' + n)));`,
    `  function wait(c) { $('lCount').textContent = ${t('正在取…')}; $('none').hidden = true; $('grid').innerHTML = ''; if (!dead) WALL.set([]); need(c.need).then(() => { if (c.font) colFont(c.font()); if (tab === c.id) list(); }, () => { if (tab !== c.id) return; $('lCount').textContent = ''; $('none').hidden = false; $('none').innerHTML = ${YU ? "`<span role=\"alert\"><button class=\"sub\" id=\"again\" type=\"button\">${T('没载到，点一下再试')}</button></span>`" : `'<span role="alert"><button class="sub" id="again" type="button">没载到，点一下再试</button></span>'`}; $('again').onclick = () => { $(c.btn).focus({ preventScroll: true }); list(); }; }); }`,
    `  const colFont = t => { const add = [...new Set(t)].filter(c => c >= '\\u3400' && !sayT.includes(c)).sort().join(''); if (!sayT || !add) return; sayT += add; (fullF ? Promise.resolve() : css('family=Noto+Serif+SC&text=' + encodeURIComponent(add))).then(() => document.fonts.load('40px "Noto Serif SC"', add)).then(relabel).catch(() => { }); };`,
    `  function setTab(v) { if (tab === v || !col(v)) return; tab = v; for (const c of COLS) { $(c.btn).setAttribute('aria-pressed', v === c.id); $(c.box).hidden = v !== c.id; } list();`].join('\n')],
  /* 拿近了看：栏目自己给卡片、给按钮 */
  [`const d = it.d || bottleCard(it.g); kBtns(it);`, `const d = it.card ? it.card() : it.d || bottleCard(it.g), plain = !!(it.card || it.g); kBtns(it);`],
  ...(YU ? [[`const by = d.by && !it.g ? d.team`, `const by = d.by && !plain ? d.team`]] : []),
  [`$('kBy').textContent = it.g ? d.by :`, `$('kBy').textContent = plain ? d.by :`],
  [`$('kFacts').textContent = it.g ? d.facts :`, `$('kFacts').textContent = plain ? d.facts :`],
  [`pk.classList.toggle('long', !!it.g);`, `pk.classList.toggle('long', !!(it.card ? d.more : it.g));`],
  [`const g = it.g, stay = kStay`, `const g = it.card ? null : it.g, stay = kStay`],
  [`if (!g) { $('kMore').innerHTML = ''; return; }`, `if (!g) { $('kMore').innerHTML = it.card && it.card().more || ''; kRoll.scrollTop = 0; return; }`],
  [`const kBtns = it => { const g = it.g;`, `const kBtns = it => { if (it.acts) { const a = it.acts(); $('kGo').textContent = a.go.text; $('kGo').classList.toggle('has', !!a.go.has); $('kRec').hidden = !a.rec; if (a.rec) $('kRec').textContent = a.rec.text; return; } const g = it.g;`],
  [`const it = WALL.at(pi); if (it.d) return open('mix-' + it.d.id);`, `const it = WALL.at(pi); if (it.acts) { it.acts().go.run(it); return kBtns(it); } if (it.d) return open('mix-' + it.d.id);`],
  [`const it = WALL.at(pi); if (it.d) return recipe(it.d);`, `const it = WALL.at(pi); if (it.acts) { const a = it.acts(); return a.rec && a.rec.run(it); } if (it.d) return recipe(it.d);`],
  /* 点、按住、右键、回车：看栏目表，不再认死“B” */
  [`if (dead) return recipe(find(b.dataset.id)); tab === 'B' && tapOwn ? flip(`, `const c = col(tab); if (dead) return c.open ? c.open(b.dataset.id) : recipe(find(b.dataset.id)); c.tap === 'flip' && tapOwn ? flip(`],
  [`if (!b || dead || tab !== 'B' || e.button) return;`, `if (!b || dead || !col(tab).hold || e.button) return;`],
  [`if (!b || dead || tab !== 'B') return; e.preventDefault();`, `if (!b || dead || !col(tab).hold) return; e.preventDefault();`],
  [`e.shiftKey && tab === 'B' && !dead`, `e.shiftKey && col(tab).hold && !dead`],
  [`WALL.peek.on && WALL.aim(); pageW = 0;`, `WALL.peek.on && WALL.aim(); fitLive(); pageW = 0;`],
  [`hold, nearest, vec });`, `hold, nearest, vec, cols: COLS, setTab, need, packs: PACKS });`],
  [`mode: () => mode }))`, `mode: () => mode, tab: () => tab }))`],
  /* P3.4 显存：先热八瓶；放回去的瓶子退掉清晰酒标 */
  [`const q = [...new Set(d.items.map(i => i.id))], f = () => { if (D !== d`, `const q = [...new Set(d.items.map(i => i.id))].slice(0, 8), f = () => { if (D !== d`],
  [`near(v) { this.tools[0].hi = v; }`, `near(v) { this.tools[0].hi = v; if (!v) BOT.lower(g.id); }`]];
const B = [
  [`LIVE = new Map(), N = 512; let K = null,`, `LIVE = new Map(), HOT = new Map(), N = 512; let CAP = 56; let K = null,`],
  [`if (LIVE.size > 56) free(LIVE.keys().next().value); return L;`, `while (LIVE.size > CAP) free(LIVE.keys().next().value); return L;`],
  [`if (!L) return; LIVE.delete(id); if (!K.gl().isContextLost()) {`, `if (!L) return; LIVE.delete(id); HOT.delete(id); if (!K.gl().isContextLost()) {`],
  [`if (hi && L.hi !== 2 && MP.hi[L.id]) {`, `if (hi && L.hi !== 2 && MP.hi[L.id]) {`],
  [`if (!MP) return null; if (L.hi === 1) return L.tex;`, `if (!MP) return null; if (hi) L.want = 1; if (L.hi === 1) { if (hi && L.one) hot(L); return L.tex; }`],
  [`if (LIVE.get(L.id) !== L || !b) return; const t = K.texture(b), m = MP.hi[L.id];`, `if (LIVE.get(L.id) !== L || !b) return; if (!L.want) { L.hi = 0; b.close && b.close(); return; } const t = K.texture(b), m = MP.hi[L.id];`],
  [`L.one = t; L.hi = 1; b.close && b.close(); wake(L.id);`, `L.one = t; L.hi = 1; b.close && b.close(); hot(L); wake(L.id);`],
  [`set wake(f) { wake = f; }, LIVE, lost() { LIVE.clear(); SHEET.length`, `set wake(f) { wake = f; }, LIVE, lower, get cap() { return CAP; }, set cap(n) { CAP = clamp(Math.round(n) || 56, 56, 120); }, lost() { LIVE.clear(); HOT.clear(); SHEET.length`]];
const LOWER = `  /* 清晰酒标退回小图。只管从 labels/<id>.webp 载来的那一张（L.one）；制作模式现画的不动 */
  function lower(id) { HOT.delete(id); const L = LIVE.get(id); if (!L) return; L.want = 0; if (L.hi !== 1 || !L.one) return; if (!K.gl().isContextLost()) K.gl().deleteTexture(L.one); L.one = null; L.tex = null; L.hi = 0; }
  const hot = L => { HOT.delete(L.id); HOT.set(L.id, 1); while (HOT.size > 8) lower(HOT.keys().next().value); };
`;

let app2 = app, bot2 = bottle, na = 0, nb = 0;
if (/const COLS = \[/.test(app)) console.log('app.js 里已经有 P3，不动。'); else { if (!/function kPage\(/.test(app)) bad.push('app.js 里没有“点开看介绍”，这个脚本不认；拿网站现在的代码当底子就行'); else [app2, na] = put('app.js', app, A); }
if (/function lower\(id\)/.test(bottle)) console.log('bottle.js 里已经有 P3，不动。'); else { [bot2, nb] = put('bottle.js', bottle, B); const i = bot2.search(/\n\s*function free\(id\)/), j = i < 0 ? -1 : bot2.indexOf('\n', bot2.indexOf('\n', i + 1) + 1); if (j < 0) bad.push('bottle.js 里找不到 free 那一行'); else { bot2 = bot2.slice(0, j + 1) + LOWER + bot2.slice(j + 1); nb++; } }
if (bad.length) { console.error('有 ' + bad.length + ' 处对不上，一个字都没写：\n  ' + bad.join('\n  ')); process.exit(1); }
for (const [n, s] of [['app', app2], ['bottle', bot2]]) { const f = join(tmpdir(), `bu-p3-${n}-${process.pid}.js`); writeFileSync(f, s); try { execFileSync('node', ['--check', f], { stdio: 'pipe' }); } catch (e) { console.error(`${n}.js 补完语法不过，一个字都没写：` + String(e.stderr).slice(0, 400)); process.exit(1); } }
if (!na && !nb) { console.log('两份都有 P3，没有要补的，一个字没动。'); process.exit(0); }
if (!dry) { if (app2 !== app) writeFileSync(APP, app2); if (bot2 !== bottle) writeFileSync(BOTTLE, bot2); }
console.log(`${dry ? '只是试，没有写。' : '补好了。'}app.js ${na} 处，bottle.js ${nb} 处；${YU && na ? '是套过字的代码，多了两句要译：正在取… ｜ 没载到，点一下再试' : YU ? '是套过字的代码' : '是没套字的代码'}。`);

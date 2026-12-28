#!/usr/bin/env node
/* P3 的栏目回归：把首页三个页签（酒单、大师、我的酒柜）每个状态的样子和数据存下来，改完再存一遍，拿 cmp.mjs 对。
   状态表照任务卡 P3.1 做法第 4、5、6 步。只在渲染服务的无头浏览器里点，不写任何网站文件；本机存储的写入由代码甲拦下来，只记不存。
   用法（在交接包根目录跑，渲染服务要开着）：
     node 最终方案/工具/回归/P3/run.mjs <批次>                         全部
     node 最终方案/工具/回归/P3/run.mjs <批次> 单 大师 酒柜             只跑几组（组名见下面 GROUPS）
     node 最终方案/工具/回归/P3/run.mjs <批次> --站 /dev/out/p3a/index.html   换一份网站副本来跑（副本要在 bot/ 下面）
     --存 <目录>   返回存到哪，从交接包根目录写起，写绝对路径也行，默认 最终方案/验收/P3/<批次>/；第一次留底写 --存 最终方案/工具/回归/P3/基线/base1
     --只 m390     只跑一种屏幕
     MS_PORT=18792 换渲染服务的端口
   图存在 bot/dev/out/p3-<批次>-<屏幕>-<状态>.jpg，也拷一份到存放目录的 图/。
   “点开看介绍”写进网站以后，酒柜里轻点是看介绍、按住才是点亮。脚本自己看副本里有没有那个小开关（#bTap），有就先拨到“记成家里有”再走 S10、S11，
   这样两种网站走的是同一串操作；默认的点法另外拍 N1、N2 两张。 */
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { post, PRE, POST, ROOT, restore } from './公用.mjs';
const HERE = dirname(fileURLToPath(import.meta.url)), J = JSON.stringify;
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf(k); return i < 0 ? d : argv.splice(i, 2)[1]; };
const SITE = opt('--站', '/index.html'), OUT0 = opt('--存', ''), ONLY = opt('--只', ''), [batch, ...pick] = argv;
if (!batch || !/^[A-Za-z0-9_]+$/.test(batch)) { console.error('批次名只能用字母、数字、下划线。用法见文件开头'); process.exit(1); }
const OUT = OUT0 ? resolve(ROOT, OUT0) : join(ROOT, '最终方案/验收/P3', batch); mkdirSync(join(OUT, '图'), { recursive: true });
const NEW = readFileSync(join(ROOT, 'bot', SITE), 'utf8').includes('id="bTap"');
const code = f => readFileSync(join(HERE, f), 'utf8').trim(), SNAP = code('代码甲-快照.js'), COUNT = code('代码丙-数瓶子.js'), SWEEP = code('代码丙-扫一遍.js');

const VP = { m390: [390, 844, 2, true], d1440: [1440, 900, 1, false], n360: [360, 844, 2, true], n375: [375, 844, 2, true], n430: [430, 932, 2, true], n620: [620, 900, 1, false] };
let seq = 0; const W = ms => ({ wait: ms }), EV = s => ({ ev: s }), run = s => EV(/^\s*(return|const|let|for|while|await)\b/.test(s) ? s : `(()=>{${s};return 1})()`);
const into = sel => [run(`document.querySelector(${J(sel)}).scrollIntoView({block:'center',behavior:'instant'})`), W(900)], TAP = sel => [...into(sel), { tap: sel }], HOLD = sel => [...into(sel), { down: sel }, W(700), { up: 1 }];
const open = (hash = '', up = true) => [{ goto: `${SITE}?k=${++seq}${hash}` }, { until: "document.body.classList.contains('ready')&&document.fonts.status==='loaded'", ms: 20000 }, W(1500), EV(SNAP), ...(up ? [run("document.getElementById('list').scrollIntoView({behavior:'instant'})")] : [])];
const SHEETS = { until: "performance.getEntriesByType('resource').filter(e=>/labels\\/sheet-/.test(e.name)).length>=4", ms: 20000 };
const OLDTAP = NEW ? [run("document.querySelector('#bTap [data-t=\"1\"]').click()"), W(300)] : [];
/* 看介绍的时候，瓶子旁边会往小杯里倒一次。等它倒完、酒面不动了再拍，不然两遍拍到的酒柱不一样长 */
const POURED = NEW ? [{ until: "(()=>{const b=(WALL.items.find(z=>z.body&&z.body.cup)||{}).body;if(!b||b.stream){window.__pt=0;return false}window.__pt=window.__pt||performance.now();return performance.now()-window.__pt>2000})()", ms: 15000 }] : [];
const snap = tag => [{ until: '!WALL.busy', ms: 8000 }, W(1500), { ev: `__snap(${J(tag)})`, 名: tag }];
let vp = ''; const file = tag => `p3-${batch}-${vp}-${tag}.jpg`, ST = tag => [...snap(tag), { rect: '.lhead', 框: tag + '/头' }, { rect: '#wall', 框: tag + '/柜' }, { shot: file(tag) }];
const Q = v => run(`const e=document.getElementById('q');e.value=${J(v)};e.dispatchEvent(new InputEvent('input',{bubbles:true}))`), GIN = '#grid .card[data-id="gin"]', away = d => d ? [{ move: [2, 2] }] : [];
const fire = (sel, js) => [...into(sel), run(`document.querySelector(${J(sel)}).dispatchEvent(${js})`)];

/* 每组：[给哪几种屏幕, 步骤]。d 是不是电脑 */
const GROUPS = {
  单: [['m390', 'd1440'], () => [...open(), ...ST('S1'), ...TAP('#fBase [data-b="gin"]'), ...ST('S2'), ...TAP('#fBase [data-b="gin"]'), Q('没有这杯'), ...ST('S3')]],
  窄: [['n360', 'n375', 'n430', 'n620'], () => [...open(), ...ST('S1')]],
  大师: [['m390', 'd1440'], d => [...open(), ...TAP('#tabM'), ...ST('S4'), ...TAP('#grid .card[data-n="0"]'), ...ST('S5'), { tap: '#kNext' }, ...(d ? [W(900), { key: ['ArrowRight', 'ArrowRight', 39] }] : []), ...ST('S6'), { tap: '#kRec' }, W(700), ...ST('S7'), { tap: '#dX' }, W(700), { tap: '#kX' }, W(700), ...ST('S8')]],
  酒柜: [['m390', 'd1440'], () => [...open(), ...TAP('#tabB'), SHEETS, ...ST('S9'), ...OLDTAP, ...TAP('#grid .card[data-id="vodka"]'), ...ST('S10'), ...HOLD(GIN), ...POURED, ...ST('S11'), { tap: '#kGo' }, W(500), ...ST('S12')]],
  酒柜二: [['m390', 'd1440'], () => [...open(), ...TAP('#tabB'), SHEETS, W(1200), ...OLDTAP, ...HOLD(GIN), W(1200), { tap: '#kRec' }, W(1500), ...snap('S13'), { shot: file('S13') }, ...open(), ...TAP('#grid .card[data-n="0"]'), W(1200), { tap: '#kGo' }, W(2000), ...snap('S14')]],
  放回: [['m390', 'd1440'], d => [...open(), ...TAP('#tabB'), SHEETS, W(1200), ...OLDTAP, ...into(GIN), ...away(d), W(1000), ...snap('S15a'), { rect: GIN, 框: 'S15a/格' }, { shot: file('S15a') }, ...HOLD(GIN), W(2000), ...snap('S15p'), { rect: GIN, 框: 'S15p/格' }, { shot: file('S15p') }, { tap: '#kX' }, ...away(d), W(2000), ...snap('S15b'), { rect: GIN, 框: 'S15b/格' }, { shot: file('S15b') }]],
  入口: [['m390', 'd1440'], () => ['goMas', 'iAll', 'goCab'].flatMap(i => [...open('', false), run(`const e=document.getElementById('${i}');if(!e.getClientRects().length)return '看不见';e.scrollIntoView({block:'center',behavior:'instant'})`), W(900), EV(`(()=>{const e=document.getElementById('${i}');if(e.getClientRects().length)e.click();return e.getClientRects().length})()`), W(1500), ...snap('X-' + i)])],
  键鼠: [['d1440'], () => [...open(), ...TAP('#tabB'), SHEETS, W(1200), ...fire(GIN, "new MouseEvent('contextmenu',{bubbles:true,cancelable:true})"), W(900), ...snap('X-右键'), ...open(), ...TAP('#tabB'), SHEETS, W(1200), ...fire(GIN, "new KeyboardEvent('keydown',{key:'Enter',shiftKey:true,bubbles:true,cancelable:true})"), W(900), ...snap('X-Shift回车')]],
  地址: [['m390', 'd1440'], () => [['无', ''], ['mojito', '#mojito'], ['mix', '#mix-negroni'], ['nope', '#mix-nope'], ['free', '#free'], ['码A', '#r-6peygitf49kxb588w4e0wv9391qr524vxqoyomv5gak1d5fnca7zrggt65hgpzw0ch09yra8dudhxzr1pltf30fezj88pwodsnttjkogj6k2428y58pvx4ta28v50qwd8pog'], ['码坏', '#r-abc'], ['wine', '#wine']].flatMap(([n, h]) => [...open(h, false), W(800), { ev: `__snap(${J('R-' + n)})`, 名: 'R-' + n }])],
  显存: [['d1440'], () => [...open(), ...TAP('#tabB'), SHEETS, run("document.getElementById('wall').scrollIntoView({behavior:'instant'})"), { until: '!WALL.busy', ms: 9000 }, W(1500), EV(COUNT), { ev: SWEEP, 名: '扫1' }, { ev: SWEEP, 名: '扫2' }, ...fire(GIN, "new KeyboardEvent('keydown',{key:'Enter',shiftKey:true,bubbles:true,cancelable:true})"), ...(NEW ? [W(600), run("const b=document.getElementById('kX');if(document.getElementById('pk').open)b.click();document.querySelector('#bTap [data-t=\"1\"]').click()"), W(900), ...fire(GIN, "new KeyboardEvent('keydown',{key:'Enter',shiftKey:true,bubbles:true,cancelable:true})")] : []), W(2500), { ev: "JSON.stringify({开着:document.getElementById('pk').open,hi:BOT.LIVE.get('gin').hi})", 名: '推近' }, run("document.getElementById('kX').click()"), W(1800), { ev: "JSON.stringify({hi:BOT.LIVE.get('gin').hi,one:!!BOT.LIVE.get('gin').one,cap:BOT.cap||56,在场:BOT.LIVE.size,清晰图请求:performance.getEntriesByType('resource').filter(e=>/labels\\/gin\\.webp/.test(e.name)).length})", 名: '放回' }]],
  分享码: [['m390'], () => [...open(), { ev: code('代码己-分享码.js'), 名: '分享码' }]],
  ...(NEW ? { 新点法: [['m390', 'd1440'], () => [...open(), ...TAP('#tabB'), SHEETS, W(1200), ...TAP('#grid .card[data-id="vodka"]'), ...POURED, ...ST('N1'), { tap: '#kX' }, W(900), ...HOLD(GIN), W(500), ...ST('N2')]] } : {}),
};
const bad = pick.filter(p => !GROUPS[p]); if (bad.length) { console.error('没有这一组：' + bad.join('、') + '。有：' + Object.keys(GROUPS).join('、')); process.exit(1); }
const t0 = Date.now(); let n = 0, wrong = 0;
for (const [g, [vps, mk]] of Object.entries(GROUPS)) {
  if (pick.length && !pick.includes(g)) continue;
  for (vp of vps) {
    if (ONLY && ONLY !== vp) continue;
    const [w, h, dpr, mobile] = VP[vp], steps = [EV(PRE), ...mk(!mobile), { goto: SITE + '?prep=1' }, EV(POST)], t1 = Date.now(); let r, err;
    for (let i = 0; i < 2 && !r; i++) try { r = await post({ url: SITE + '?prep=1', mobile, w, h, dpr, timeout: 275000, steps: steps.map(({ 名, 框, ...s }) => s) }); } catch (e) { err = e; await new Promise(k => setTimeout(k, 4000)); }
    if (!r) { console.log(`${vp} ${g}：没跑成，${err.message}`); wrong++; continue; }
    const snaps = {}, boxes = {}, other = {}, errs = [];
    steps.forEach((s, i) => { const o = r.out[i]; if (o && o.error) errs.push(`第 ${i} 步 ${J(s).slice(0, 90)}：${o.error}`); if (s.框) boxes[s.框] = o; if (s.名) { let v = o && o.ev !== undefined ? o.ev : o; try { v = JSON.parse(v); } catch { } (v && v.tag ? snaps : other)[s.名] = v; } });
    const last = r.out[steps.length - 1], logs = (r.logs || []).filter(x => !/favicon/.test(J(x)));
    writeFileSync(join(OUT, `${vp}-${g}.json`), J({ 批次: batch, 站: SITE, 屏幕: vp, 组: g, snaps, boxes, other, logs, errs, 收工: last && last.ev ? last.ev : last }, null, 1) + '\n');
    for (const s of steps) if (s.shot && existsSync(join(ROOT, 'bot/dev/out', s.shot))) copyFileSync(join(ROOT, 'bot/dev/out', s.shot), join(OUT, '图', s.shot));
    const want = steps.filter(s => s.名).length, had = Object.keys(snaps).length + Object.keys(other).length, miss = want - had; n++; if (errs.length || logs.length || miss) wrong++;
    console.log(`${vp} ${g}　${Object.keys(snaps).join(' ') || Object.keys(other).join(' ')}　${Math.round((Date.now() - t1) / 1000)} 秒${logs.length ? '　页面报错 ' + J(logs).slice(0, 200) : ''}${errs.length ? '　出错 ' + errs.slice(0, 2).join('；') : ''}`);
  }
}
await restore();
console.log(`跑了 ${n} 单，${wrong} 单有问题，共 ${Math.round((Date.now() - t0) / 1000)} 秒。存在 ${OUT.replace(ROOT + '/', '')}`); if (wrong) process.exitCode = 1;

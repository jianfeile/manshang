// 早先想好的几处改法（早就写进 zuo.py 了，留着对照）和十几条走法。liu、luan3 会引它，平时不套
import { all, tap, click, esc, back, fwd, js, see, w, log, yang, who, rec, card, goto, mark, hit, PC, shot, dbl } from './lib2.mjs';
const MOJ = '6pf39q9wyqojafq7flrzb1yq1xnqv815u7habiiq1u9wal58mrjauqhskni0lom166jtixx9gw1fvsyxfg5bfcpmq19npbyday5s0ugvp3ghq4wx74nv1i902fp5svn0jmlk', PAL = '1662lfhjraspdjeeukyqao0s3zboszhqvwd';
const mine = { 'ms.mine': [{ id: 'my-test1', zh: '小雨', mine: 1, en: '', base: '', src: '', glass: 'rocks', how: 'shake', ice: 0, garn: [], taste: ['酸'], line: '', items: [{ id: 'gin', ml: 45, tag: '' }, { id: 'lemon', ml: 20, tag: '' }] }] };
const openAll = js(`const b=document.querySelector('#kMore [data-all]'); if(b) b.click(); return b?1:'没有全部'`, 500);
const ml = n => js(`const i=document.querySelector('#wIng input[data-m="0"]'); i.value=${n}; i.dispatchEvent(new Event('input',{bubbles:true})); return i.value`, 200);
const stuck = ms => js(`const f=()=>{ document.removeEventListener('click',f); K.hang(${ms}); }; document.addEventListener('click',f); return 1`);
/* 想好的改法，一处一对 */
export const P = [
  // 1 自己的配方存了、删了：底下收着的那几层一起放掉
  [`function keepMine() { store.set('mine'`, `function keepMine() { kDrop(0); store.set('mine'`],
  // 2 自己弹出来的那张，人点过一下就算一层
  [`dlg.addEventListener('close', () => { if (!dlg.open) kFree = false; kHist(); if (pk.open) kRows(); });`, `dlg.addEventListener('close', () => { if (!dlg.open) kFree = false; kHist(); if (pk.open) kRows(); }); dlg.addEventListener('click', e => { if (kFree && e.target !== dlg && !e.target.closest('#dX')) { kFree = false; kHist(); } }, true);`],
  // 3 同一个标签页里贴进分享链接：这一格本来就是多出来的，就算第一层
  [`let kUnder = false, kBusy = -1e4,`, `let kUp = false, kUnder = false, kBusy = 0, kBT = 0,`],
  [`leave(); if (!x) { history.replaceState(null, '', bare()); kFree = true; return badLink(); } history.replaceState(null, '', '#' + x.id); saveMine(x); toHome(x.id); kFree = true; recipe(x); return; }`, `leave(); const one = kUp ? 1 : null; kFree = !kUp; if (!x) { history.replaceState(one, '', bare()); return badLink(); } history.replaceState(one, '', '#' + x.id); saveMine(x); toHome(x.id); recipe(x); return; }`],
  [`route(); if (mode === 'home') setActive(Math.round(at)); start();`, `route(); kUp = true; if (mode === 'home') setActive(Math.round(at)); start();`],
  // 4 介绍一开一关，也算“刚换了画面”
  [`kUnder = dlg.open; pk.showModal(); kHist();`, `kUnder = dlg.open; pk.showModal(); swapT = performance.now(); kHist();`],
  [`$('kX').onclick = () => pk.close();`, `$('kX').onclick = () => { pk.close(); swapT = performance.now(); };`],
  // 5 “全部几杯”展开过，回来还是展开的
  [`if (it) kTrail.push({ ...at, a: it.key, s: kRoll.scrollTop });`, `if (it) kTrail.push({ ...at, a: it.key, s: kRoll.scrollTop, all: !$('kMore').querySelector('[data-all]') });`],
  [`if (i >= 0) { peekAt(i); if (kLong()) kRoll.scrollTop = u.s; }`, `if (i >= 0) { peekAt(i); const b = u.all && $('kMore').querySelector('[data-all]'); b && b.click(); if (kLong()) kRoll.scrollTop = u.s; }`],
  // 6 等退完：不看钟，看有没有真退到
  [`kWait = () => performance.now() - kBusy < 4000, kBack = n => { kBusy = performance.now(); history.go(-n); };`, `kWait = () => kBusy, kBack = n => { kBusy = 1; clearTimeout(kBT); kBT = setTimeout(() => { kBT = setTimeout(() => { kBusy = 0; }, 1000); }, 3000); history.go(-n); };`],
  [`if (kWait()) { const h = kThen; kBusy = -1e4; kThen = '';`, `if (kWait()) { const h = kThen; kBusy = 0; clearTimeout(kBT); kThen = '';`],
];
const S = {
  '改后：普通三层退三次': [ tap('#goCab', 1500), tap(yang('campari'), 1300), tap(rec('negroni')), tap(who('gin'), 1500), see('三层', { deep: 3, pk: '金酒' }), back(), see('退1', { deep: 2, pk: '金巴利', dlg: '尼格罗尼' }), esc(), see('Esc', { deep: 1, pk: '金巴利', dlg: '' }), tap('#kX'), see('叉', { deep: 0, pk: '' }) ],
  '改后：删掉自己的配方': [{ store: mine }, [ tap('#iAll', 1500), tap(card('my-test1'), 1300), tap('#kRec'), tap(who('gin'), 1500), openAll, tap(rec('my-test1')), see('四层', { deep: 4 }), tap('#dDel', 600), tap('#dDel', 2000), see('删了以后', { deep: 0, pk: '', dlg: '', tab: 'A' }), tap(card('mojito'), 1300), see('再开', { deep: 1, pk: '莫吉托' }), back(), see('退', { deep: 0, pk: '' }) ]],
  '改后：改自己的配方再存': [{ store: mine }, [ tap('#iAll', 1500), tap(card('my-test1'), 1300), tap('#kRec'), tap(who('gin'), 1500), openAll, tap(rec('my-test1')), tap('#dEdit'), ml(60), tap('#wSave', 2500), see('存完以后', { deep: 0, pk: '', dlg: '', tab: 'A' }), log(`return '存着的：'+localStorage.getItem('ms.mine').slice(0,160)`) ]],
  '改后：分享链接→相近的→退→退': [{ url: 'index.html?k=1#r-' + MOJ }, [ see('打开', { deep: 0, dlg: '莫吉托' }), tap('#dBody [data-kin]'), see('点了相近的', { deep: 1 }), back(), see('退', { deep: 0, dlg: '' }) ]],
  '改后：分享链接→原料→退→退': [{ url: 'index.html?k=1#r-' + MOJ }, [ tap('#dBody .who', 1500), see('原料', { deep: 2 }), back(), see('退1', { deep: 1, dlg: '莫吉托' }), back(), see('退2', { deep: 0, dlg: '' }) ]],
  '改后：分享链接→上手调→退': [{ url: 'index.html?k=1#r-' + MOJ }, [ tap('#dGo', 2500), see('吧台', { bar: true, hash: '#mix-mojito' }), back(), see('退', { bar: false, deep: 0, dlg: '' }) ]],
  '改后：分享链接→叉': [{ url: 'index.html?k=1#r-' + MOJ }, [ tap('#dX'), see('叉', { deep: 0, dlg: '' }) ]],
  '改后：朋友的分享链接→改→退': [{ url: 'index.html?k=1#r-' + PAL }, [ tap('#dEdit'), ml(77), back(), see('退', { deep: 0, dlg: '' }) ]],
  '改后：坏链接→粘贴→导入→退': [{ url: 'index.html?k=1#r-abc123' }, [ see('打开', { deep: 0 }), tap('#bPaste'), js(`const t=K.$('pT'); t.value='${PAL}'; return 1`, 200), tap('#pGo', 1500), see('导入以后', { dlg: '晚风', deep: 1 }), back(), see('退', { deep: 0, dlg: '' }) ]],
  '改后：没3D 带#mix-→金巴利→配方→退→退': [{ url: 'no3d.html?k=1#mix-negroni' }, [ see('打开', { deep: 0, dlg: '尼格罗尼' }), tap(who('campari'), 1300), see('金巴利', { deep: 2 }), tap('#kMore [data-d].sub', 1300), see('配方', { deep: 2 }), back(), see('退1', { deep: 1, pk: '金巴利', dlg: '' }), back(), see('退2', { deep: 0, pk: '', dlg: '' }) ]],
  '改后：同页贴分享链接（什么都没开）→退': [ js(`location.hash='#r-${MOJ}'; return 1`, 1500), see('弹出来', { dlg: '莫吉托' }), back(), see('退', { deep: 0, dlg: '' }) ],
  '改后：同页贴分享链接（什么都没开）→叉→看配方→退': [ js(`location.hash='#r-${MOJ}'; return 1`, 1500), tap('#dX'), see('叉', { deep: 0, dlg: '' }), tap('#iRec'), see('看配方', { deep: 1 }), back(), see('退', { deep: 0, dlg: '' }) ],
  '改后：同页贴分享链接（先开着两层）→退→退': [ tap('#goCab', 1500), tap(yang('campari'), 1300), tap(rec('negroni')), js(`location.hash='#r-${MOJ}'; return 1`, 1500), see('弹出来', { dlg: '莫吉托', pk: '' }), back(), see('退1', {}), back(), see('退2', {}) ],
  '改后：叉连点两下': [ tap('#goCab', 1500), tap(card('chartreuse'), 1500), ...dbl('#kX', 100), see('连点叉以后', { pk: '', deep: 0 }) ],
  '改后：展开全部几杯再回来': [ tap('#goCab', 1500), tap(card('gin'), 1300), openAll, js(`const l=[...document.querySelectorAll('#kMore .uses [data-d].sub')].filter(x=>x.getClientRects().length); const b=l[14]; b.id='kuB'; b.scrollIntoView({block:'center'}); await K.W(300); window.__r=[b.dataset.d,Math.round(b.getBoundingClientRect().top)]; return 1`, 400), tap('#kuB'), tap('#dBody tr:nth-child(2) .who', 1500), see('又一样', { deep: 3 }), back(), back(), see('退回来', { deep: 1, pk: '金酒' }), log(`const b=document.querySelector('#kMore [data-d="'+window.__r[0]+'"].sub'); return '那一行原来在 '+window.__r[1]+'，现在在 '+(b&&b.getClientRects().length?Math.round(b.getBoundingClientRect().top):'没露出来')`) ],
  '改后：卡4.5秒点上手调': [ tap('#iAll', 1500), tap(card('mojito'), 1300), tap('#kRec'), stuck(4500), tap('#dGo', 7500), see('吧台', { bar: true }), back(1, 1500), see('退', { bar: false, deep: 0, pk: '', dlg: '' }) ],
};
if (process.argv[1].endsWith('fix.mjs')) await all(S, { V: 1, patch: P });

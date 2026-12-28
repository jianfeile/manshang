// 开着几层的时候网页重新载入，或者又贴进来一条分享链接，往回划有没有空按。用法 node zuihou.mjs [名字的一部分]
import { readFileSync } from 'node:fs';
import { all, tap, click, esc, back, fwd, js, see, w, log, yang, who, rec, card, hit, PC, shot } from './lib2.mjs';
const MOJ = '6pf39q9wyqojafq7flrzb1yq1xnqv815u7habiiq1u9wal58mrjauqhskni0lom166jtixx9gw1fvsyxfg5bfcpmq19npbyday5s0ugvp3ghq4wx74nv1i902fp5svn0jmlk';
const P1 = [`if (kDeep()) { history.replaceState(null, ''); history.scrollRestoration = 'auto'; }`, `if (kDeep()) { history.scrollRestoration = 'auto'; kBack(kDeep()); }`];
const P2 = [[`kSpot = null; const kTrail = [];`, `kSpot = null, kWas = 0; const kTrail = [];`],
  [`const one = kUp ? 1 : null;`, `const one = kUp ? kWas + 1 : null; kWas = 0;`],
  [`else if (kDeep() < kWant()) kFold(kDeep());`, `else if (kDeep() < kWant()) { if (/^#r-/.test(location.hash)) kWas = kWant(); kFold(kDeep()); }`]];
const xin = process.argv.includes('--xin'), gai = process.argv.includes('--gai'), pc = process.argv.includes('--pc'); process.argv = process.argv.filter(x => !x.startsWith('--'));
const patch = [];
const leave = n => log(`return '${n}：'+(window.__mark&&sessionStorage.getItem('ku-q')===location.pathname+location.search?'没反应，还在这一页（第 '+(history.state===null?0:history.state)+' 格）':'离开网站了')`);
const paste = (h = '#r-' + MOJ) => js(`location.hash='${h}'; return 1`, 1800);
const two = [ tap('#goCab', 1500), tap(yang('campari'), 1300), tap(rec('negroni')) ];
const S = {
  '载：停在第 2 格载入→往回划': [{ deep: 2 }, [ see('载入以后', { deep: 0, pk: '', dlg: '' }), back(), leave('往回划一下') ]],
  '载：停在第 1 格、地址带 #mojito 载入→往回划': [{ deep: 1, hash: '#mojito' }, [ see('载入以后', { deep: 0, pk: '', dlg: '' }), back(), leave('往回划一下') ]],
  '载：停在第 4 格载入→开两层→叉→Esc→往回划': [{ deep: 4 }, [ see('载入以后', { deep: 0 }), ...two, see('开两层', { deep: 2, pk: '金巴利', dlg: '尼格罗尼' }), tap('#dX', 1200), see('叉', { deep: 1, pk: '金巴利', dlg: '' }), esc(1200), see('Esc', { deep: 0, pk: '', dlg: '' }), back(), leave('往回划一下') ]],
  '载：停在第 2 格载入→进吧台→退→往回划': [{ deep: 2 }, [ js(`scrollTo(0,0); return 1`, 300), tap('#goFree', 2500), see('自由调', { bar: true }), back(1, 1500), see('退', { bar: false, deep: 0 }), back(), leave('再往回划一下') ]],
  '贴：开着两层贴→往回划': [ ...two, paste(), see('弹出来', { deep: 1, dlg: '莫吉托', pk: '' }), back(1, 1500), see('往回划', { deep: 0, dlg: '', pk: '' }), back(), leave('再往回划一下') ],
  '贴：开着一层贴→往回划': [ tap('#goCab', 1500), tap(yang('campari'), 1300), paste(), see('弹出来', { deep: 1, dlg: '莫吉托', pk: '' }), back(1, 1500), see('往回划', { deep: 0, dlg: '', pk: '' }), back(), leave('再往回划一下') ],
  '贴：开着四层贴→点青柠汁→退→叉': [ ...two, tap(who('gin'), 1500), tap('#kMore [data-d].sub'), see('四层', { deep: 4 }), paste(), see('弹出来', { deep: 1, dlg: '莫吉托', pk: '' }), tap(who('lime'), 1500), see('青柠汁', { deep: 2, pk: '青柠汁' }), back(1, 1500), see('退1', { deep: 1, dlg: '莫吉托', pk: '' }), tap('#dX', 1300), see('叉', { deep: 0, dlg: '', pk: '' }), back(), leave('再往回划一下') ],
  '贴：开着两层贴断掉的链接→往回划': [ ...two, paste('#r-abc123'), see('弹出来', { deep: 1, dlg: /不完整/, pk: '' }), back(1, 1500), see('往回划', { deep: 0, dlg: '', pk: '' }), back(), leave('再往回划一下') ],
  '贴：首页什么都没开就贴→往回划': [ paste(), see('弹出来', { deep: 1, dlg: '莫吉托', pk: '' }), back(1, 1500), see('往回划', { deep: 0, dlg: '', pk: '' }), back(), leave('再往回划一下') ],
};
const N = { url: 'no3d.html?k=1' };
Object.assign(S, {
  '别：开着两层贴 #mojito→往回划': [ ...two, paste('#mojito'), see('贴完', { deep: 0, dlg: '', pk: '' }), log(`return '现在是第 '+navigation.currentEntry.index+' 条'`), back(1, 1500), leave('往回划一下'), log(`return '现在是第 '+navigation.currentEntry.index+' 条，滚到 '+Math.round(scrollY)`) ],
  '别：首页贴 #mojito→往回划': [ js(`scrollTo(0,900); return 1`, 300), paste('#mojito'), see('贴完', { deep: 0, dlg: '', pk: '' }), back(1, 1500), leave('往回划一下'), log(`return '滚到 '+Math.round(scrollY)`) ],
  '别：开着两层贴 #mix-negroni→左上角离开→往回划': [ ...two, paste('#mix-negroni'), w(1500), see('进吧台', { bar: true }), tap('#bBack', 1800), see('离开', { bar: false, deep: 0 }), back(1, 1500), leave('往回划一下') ],
  '别：开着两层贴 #mix-negroni→往回划': [ ...two, paste('#mix-negroni'), w(1500), see('进吧台', { bar: true }), back(1, 1800), see('往回划', { bar: false, deep: 0, pk: '', dlg: '' }), back(1, 1500), leave('再往回划一下') ],
  '无：开着两层贴 #mix-negroni→往回划': [ N, [ tap('#goCab', 1200), tap('#dBody [data-i="campari"]', 1300), see('两层', { deep: 2 }), paste('#mix-negroni'), see('弹出来', { deep: 1, dlg: '尼格罗尼', pk: '' }), back(1, 1500), see('往回划', { deep: 0, dlg: '', pk: '' }), back(1, 1500), leave('再往回划一下') ]],
  '无：贴 r- →青柠汁→退→（有没有上手调可点）→叉→往回划': [ N, [ paste(), see('弹出来', { deep: 1, dlg: '莫吉托' }), tap(who('lime'), 1300), see('青柠汁', { deep: 2, pk: '青柠汁' }), back(1, 1400), see('退1', { deep: 1, dlg: '莫吉托', pk: '' }), log(`const v=x=>!!x&&x.getClientRects().length>0; return '看得见的进吧台按钮：'+['dGo','kGo','iGo','goFree'].filter(i=>v(document.getElementById(i))).join('、')+'（空的就是没有）'`), tap('#dX', 1300), see('叉', { deep: 0, dlg: '' }), back(1, 1500), leave('往回划一下') ]],
});
await all(S, { V: 1, patch, ...(pc ? PC : {}) });

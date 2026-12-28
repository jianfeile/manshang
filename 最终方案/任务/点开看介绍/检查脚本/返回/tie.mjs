// 从分享链接一路点进去，再一层层退回来
import { all, tap, click, esc, back, js, see, w, log, who, card, hit, PC, shot } from './lib2.mjs';
const MOJ = '6pf39q9wyqojafq7flrzb1yq1xnqv815u7habiiq1u9wal58mrjauqhskni0lom166jtixx9gw1fvsyxfg5bfcpmq19npbyday5s0ugvp3ghq4wx74nv1i902fp5svn0jmlk';
const paste = js(`location.hash='#r-${MOJ}'; return 1`, 1500), sr = log(`return '滚动谁管：'+history.scrollRestoration+'，现在滚到 '+Math.round(scrollY)`);
const S = {
  '贴链接→青柠汁→配方→原料→退三次→叉': [ paste, see('弹出来', { deep: 1, dlg: '莫吉托', y: 0 }), sr, tap(who('lime'), 1500), sr, tap('#kMore [data-d].sub'), tap('#dBody tr:nth-child(2) .who', 1500), see('四层', { deep: 4 }), sr, back(1, 1500), see('退1', { deep: 3 }), back(1, 1500), see('退2', { deep: 2, pk: '青柠汁' }), back(1, 1500), see('退3', { deep: 1, dlg: '莫吉托', tab: 'A', y: 0 }), tap('#dX', 1300), see('叉', { deep: 0, dlg: '', tab: 'A', y: 0 }) ],
  '贴链接→青柠汁→配方→原料→叉三次→叉': [ paste, tap(who('lime'), 1500), tap('#kMore [data-d].sub'), tap('#dBody tr:nth-child(2) .who', 1500), see('四层', { deep: 4 }), tap('#kX', 1500), see('叉1', { deep: 3 }), tap('#dX', 1500), see('叉2', { deep: 2, pk: '青柠汁' }), tap('#kX', 1500), see('叉3', { deep: 1, dlg: '莫吉托', tab: 'A', y: 0 }), tap('#dX', 1300), see('叉4', { deep: 0, dlg: '', tab: 'A', y: 0 }) ],
  '先滚下去 1500 再贴→青柠汁→退→叉': [ js(`scrollTo(0,1500); return 1`, 400), paste, see('弹出来', { deep: 1, dlg: '莫吉托' }), sr, tap(who('lime'), 1500), back(1, 1500), see('退1', { deep: 1, dlg: '莫吉托', tab: 'A' }), sr, tap('#dX', 1300), see('叉', { deep: 0, dlg: '' }) ],
};
const P = [[`if (!a) { if (location.hash) history.replaceState(null, '', bare()); history.scrollRestoration = 'manual'; } while (a < w) history.pushState(++a, '');`, `if (!a && location.hash) history.replaceState(null, '', bare()); history.scrollRestoration = 'manual'; while (a < w) history.pushState(++a, '');`]];
const gai = process.argv.includes('--gai'), pc = process.argv.includes('--pc'); process.argv = process.argv.filter(x => !x.startsWith('--')); await all(S, { V: 1, patch: gai ? P : null, ...(pc ? PC : {}) });

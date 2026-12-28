// 酒柜那一格底下被切掉一点，点开介绍再关掉，整页跳不跳
import { all, tap, click, esc, back, js, see, w, log, card, hit, PC, shot } from './lib2.mjs';
/* 把一格滚到屏幕底边只露出大半（底下切掉 cut 像素），点它露着的地方，再关 */
const half = (id, cut) => js(`const c=document.querySelector('#grid .card[data-id="${id}"]'); let r=c.getBoundingClientRect(); scrollBy(0, r.bottom-innerHeight-(${cut})); await K.W(500); r=c.getBoundingClientRect(); window.__y=[Math.round(scrollY),Math.round(r.top),Math.round(r.bottom)]; let d=document.createElement('i'); d.id='ku-dot'; document.documentElement.append(d); d.style.cssText='position:fixed;width:2px;height:2px;pointer-events:none;left:'+(r.left+r.width/2)+'px;top:'+(r.top+40)+'px'; return 1`);
const say = log(`const c=document.querySelector('#grid .card[data-id="'+window.__id+'"]').getBoundingClientRect(); return '点之前：滚到 '+window.__y[0]+'，那一格在 '+window.__y[1]+'～'+window.__y[2]+'；关掉以后：滚到 '+Math.round(scrollY)+'，那一格在 '+Math.round(c.top)+'～'+Math.round(c.bottom)+'（屏幕高 '+innerHeight+'），挪了 '+Math.round(scrollY-window.__y[0])`);
const one = (go, id, cut, how) => [ tap(go, 1500), js(`window.__id='${id}'; return 1`), half(id, cut), hit, w(1500), see('开着', { deep: 1 }), ...how, say ];
const S = {
  '酒柜：底下切掉 12 像素，叉': one('#goCab', 'chartreuse', 12, [tap('#kX', 1200)]),
  '酒柜：底下切掉 60 像素，往回划': one('#goCab', 'chartreuse', 60, [back(1, 1200)]),
  '酒单：底下切掉 12 像素，叉': one('#iAll', 'mojito', 12, [tap('#kX', 1200)]),
  '酒柜：翻到右边第七样再关，那一样露出来没有': [ tap('#goCab', 1500), js(`window.__id='chartreuse'; return 1`), half('chartreuse', 12), hit, w(1500), ...Array.from({ length: 7 }, () => tap('#kNext', 500)), js(`window.__id=document.querySelector('#kName').textContent; return 1`), tap('#kX', 1300), log(`const c=[...document.querySelectorAll('#grid .card')].find(x=>x.querySelector('h3').textContent===window.__id).getBoundingClientRect(); return window.__id+' 那一格在 '+Math.round(c.top)+'～'+Math.round(c.bottom)+'（屏幕高 '+innerHeight+'）'`) ],
  '酒柜：整格都露着，叉': one('#goCab', 'chartreuse', -40, [tap('#kX', 1200)]),
};
const P = [[`if (r.top < 0 || r.bottom > innerHeight) b.scrollIntoView({ block: 'center', behavior: 'instant' });`, `if (r.bottom < 40 || r.top > innerHeight - 40) b.scrollIntoView({ block: 'center', behavior: 'instant' });`]];
const gai = process.argv.includes('--gai'); process.argv = process.argv.filter(x => x !== '--gai'); await all(S, { V: 1, patch: gai ? P : null });

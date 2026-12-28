// 手机：点了章名以后，手指在瓶子上竖着划来翻介绍，章名和旁边的杯子跟不跟
import { run, show, cab, yang, st, mob, pre, post, js, nav } from './lib.mjs';
// 手机：点了章名以后，手指在上面瓶子上竖着划来翻介绍，章名和旁边的杯子跟不跟
const w = t => js(`const q=s=>document.querySelector(s); const r=document.getElementById('kRoll'), top=r.getBoundingClientRect().top; let on=''; for(const s of document.querySelectorAll('#kMore section')) if(s.getBoundingClientRect().top<=top+150) on=s.dataset.k+' '+s.querySelector('h3').textContent; return '${t}：滚到 '+Math.round(r.scrollTop)+'，眼前这段是「'+on+'」，章名亮着「'+((q('.jump [aria-pressed=true]')||{}).textContent||'无')+'」，左上角「'+q('#kCap').textContent+'」'`);
const swipeTop = [{ drag: [250, 180, 250, 30, 260] }, { wait: 700 }], swipeBot = [{ drag: [250, 600, 250, 330, 260] }, { wait: 1200 }];
show(await run([...pre({}), ...cab, yang('campari'), { wait: 2600 }, { drag: [250, 600, 250, 260, 260] }, { wait: 900 }, { drag: [250, 600, 250, 260, 260] }, { wait: 900 }, w('先往上推两把'),
  { tap: '.jump [data-j="he"]' }, { wait: 1500 }, w('手指点「用法」'),
  ...swipeTop, ...swipeTop, ...swipeTop, ...swipeTop, ...swipeTop, ...swipeTop, ...swipeTop, ...swipeTop, ...swipeTop, { wait: 1500 }, w('手指在上面瓶子上往上划九下'), { shot: 'ks-h7.jpg' },
  ...swipeBot, w('改在下面字上划一下'), { shot: 'ks-h7b.jpg' },
  { tap: '#kNext' }, { wait: 2500 }, w('点下一样（停在同一章）'), ...swipeTop, ...swipeTop, ...swipeTop, { wait: 1200 }, w('在瓶子上往上划三下'), ...post], mob));

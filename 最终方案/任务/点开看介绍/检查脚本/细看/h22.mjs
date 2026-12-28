// 拖过剩多少、记过日期，再取消“家里有了”、清空酒柜，字和柜子里的瓶子跟不跟着变
import { run, show, cab, yang, mob, pre, post, js } from './lib.mjs';
// 拖了滑块、记了日期，再取消“家里有了”、清空酒柜，那句话和柜子里的瓶子怎么样
const go = (s, i = 0) => js(`const b=document.querySelectorAll(${JSON.stringify(s)})[${i}]; if(!b) return '没有 '+${JSON.stringify(s)}; b.click(); return 1`);
const set = v => js(`const r=document.getElementById('kLeft'); r.value=${v}; r.dispatchEvent(new Event('input',{bubbles:true})); r.dispatchEvent(new Event('change',{bubbles:true})); return 1`);
const w = t => js(`const q=s=>document.querySelector(s), it=WALL.items.find(x=>x.g&&x.g.id==='campari'); return '${t}：标题下面写「'+(q('#kMine').hidden?'(藏)':q('#kMine').textContent)+'」，底下按钮「'+q('#kGo').textContent+'」，柜子里酒面高='+(it.body&&it.body.tools[0].lv===undefined?'满':it.body&&(+it.body.tools[0].lv).toFixed(1))+'，own='+localStorage.getItem('ms.own')+' left='+localStorage.getItem('ms.left')+' opened='+(JSON.parse(localStorage.getItem('ms.opened')||'{}').campari?'有':'没有')`);
show(await run([...pre({}), ...cab, yang('campari'), { wait: 1500 }, w('刚打开'), set(40), { wait: 400 }, w('滑块拖到四成'), go('#kMore [data-o]'), { wait: 300 }, w('点今天开的'), go('#kGo'), { wait: 300 }, w('点一下“家里有了”取消'), js(`const b=document.getElementById('kRoll'); b.scrollTop=0; return 1`), { wait: 700 }, { shot: 'ks-h22-a.jpg' },
  go('#kX'), { wait: 1500 }, js(`const c=document.querySelector('#grid .card[data-id="campari"]'); c.scrollIntoView({block:'center'}); return c.getAttribute('aria-pressed')+' '+document.getElementById('bClr').hidden`), { wait: 1500 }, { shot: 'ks-h22-b.jpg' }, ...post], mob));

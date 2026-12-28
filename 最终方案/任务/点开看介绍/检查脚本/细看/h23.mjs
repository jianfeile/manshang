// 两种点法（点一下看介绍、点一下记家里有）换来换去，用真的点和按住来试。加 d 是电脑
import { run, show, cab, mob, pre, post, js } from './lib.mjs';
// 两种点法换来换去，用真的点和按住
const at = id => js(`const c=document.querySelector('#grid .card[data-id="${id}"]'); const r=c.getBoundingClientRect(); return JSON.stringify([Math.round(r.left+r.width/2), Math.round(r.top+r.height/2)])`);
const top = js(`const b=document.getElementById('bTap'); b.scrollIntoView({block:'start'}); scrollBy(0,-120); return 1`);
const who = process.argv[2] === 'd' ? {} : mob;
const r0 = await run([...pre({}), ...cab, top, { wait: 800 }, at('gin'), at('vodka'), at('citron')], who); const [G, V, C] = r0.out.map(x => x && x.ev).filter(x => typeof x === 'string').slice(-3).map(JSON.parse); console.log(G, V, C);
const w = t => js(`const q=s=>document.querySelector(s); return '${t}：介绍='+(q('#pk').open?q('#kName').textContent:'没开')+' own='+localStorage.getItem('ms.own')+' 选着「'+q('#bTap [aria-pressed=true]').textContent+'」 提示「'+q('#lCount').textContent+'」'`);
const tapB = i => ({ tap: `#bTap button[data-t="${i}"]` }), close = [{ tap: '#kX' }, { wait: 900 }];
const hold = p => [{ down: p }, { wait: 620 }, { up: 1 }, { wait: 900 }];
show(await run([...pre({}), ...cab, top, { wait: 800 }, w('刚进来'), { tap: G }, { wait: 1200 }, w('点金酒'), ...close, ...hold(V), w('按住伏特加'), tapB(1), { wait: 600 }, w('换成记家里有'), { tap: G }, { wait: 900 }, w('点金酒'), { tap: G }, { wait: 900 }, w('再点金酒'), ...hold(C), w('按住柠檬伏特加'), ...close, w('关掉'), { tap: V }, { wait: 900 }, w('点伏特加'), tapB(0), { wait: 600 }, w('换回看介绍'), { tap: V }, { wait: 1200 }, w('点伏特加'), ...close,
  js(`const b=document.getElementById('tabA'); b.click(); return 1`), { wait: 900 }, js(`const b=document.getElementById('tabB'); b.click(); return 1`), { wait: 1200 }, w('去酒单又回来'), ...post], who));

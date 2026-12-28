// 关掉动画的人（calm.html）：倒进水里、拿掉、换成以后，杯子里变没变
import { run, show, cab, yang, st, mob, pre, post, js, nav } from './lib.mjs';
// 减少动态效果时：倒进水里、拿掉、换成，杯子里变没变
const C = `/dev/out/${process.env.JIE || 'jie'}/calm.html`;
const go = s => js(`const b=document.querySelector(${JSON.stringify(s)}); b.scrollIntoView({block:'center'}); b.click(); return 1`);
const liq = t => js(`const it=WALL.items.find(x=>x.g&&x.g.id==='campari'), c=it.body.cup, L=c&&c.liq; return '${t}：左上角「'+document.getElementById('kCap').textContent+'」 '+(L?'杯里 '+L.vol.toFixed(1)+' 毫升，液面高 '+(+L.level).toFixed(2)+' 厘米，还没重算='+!!L.dirty:'没有杯子')`);
show(await run([...pre({}, C), ...cab, yang('campari'), { wait: 1500 }, liq('打开'), { shot: 'ks-h10-0.jpg' },
  nav('he'), { wait: 900 }, js(`const s=document.querySelector('section[data-k=tiao]'); s.scrollIntoView({block:'start'}); return 1`), { wait: 1500 }, liq('讲到拿它调什么'), { shot: 'ks-h10-1.jpg' },
  go('#kMore [data-x]'), { wait: 1500 }, liq('点了拿掉'), { shot: 'ks-h10-2.jpg' }, go('#kMore [data-x]'), { wait: 1500 }, liq('放回去'), { shot: 'ks-h10-3.jpg' },
  js(`const s=document.querySelector('section[data-k=chen]'); s.scrollIntoView({block:'start'}); return 1`), { wait: 1500 }, go('#kMore [data-w]'), { wait: 6000 }, liq('倒进水里 6 秒以后'), { shot: 'ks-h10-4.jpg' }, ...post], mob));

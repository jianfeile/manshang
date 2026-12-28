// 手机：手指在瓶子上往下划七回翻字，亮着的小标题跟不跟
import { run, open, jump } from './g.mjs';
const st = l => ({ ev: `const k=document.getElementById('kRoll'), n=document.querySelector('.jump [aria-pressed=true]'), kr=k.getBoundingClientRect(); let vis=''; for(const s of document.querySelectorAll('#kMore section')) if(s.getBoundingClientRect().top<=kr.top+90) vis=s.querySelector('h3').textContent; return '${l}：亮着的小标题「'+(n?n.textContent:'无')+'」，屏幕上其实是「'+vis+'」，滚到 '+Math.round(k.scrollTop)+'，旁边 '+document.getElementById('kCap').textContent+'，背后页面 '+Math.round(scrollY)+'，开着 '+document.getElementById('pk').open` });
await run('a', [...open('campari'), st('刚打开'), jump('存放'), { wait: 2000 }, st('点了“存放”'),
  { drag: [190, 40, 190, 170, 400] }, { wait: 300 }, { drag: [190, 40, 190, 170, 400] }, { wait: 300 }, { drag: [190, 40, 190, 170, 400] }, { wait: 300 }, { drag: [190, 40, 190, 170, 400] }, { wait: 300 }, { drag: [190, 40, 190, 170, 400] }, { wait: 300 }, { drag: [190, 40, 190, 170, 400] }, { wait: 300 }, { drag: [190, 40, 190, 170, 400] }, { wait: 900 }, st('在瓶子上往下划七回'), { shot: 'ks-lock.jpg' },
  { drag: [190, 400, 190, 380, 300] }, { wait: 900 }, st('手指在正文上碰一下')]);

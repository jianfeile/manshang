// 手指从瓶身小圆点上起手划：瓶子转不转、底下的字翻不翻。用法 node dotdrag.mjs <屏幕 a|b|c|d> <id,id…>
import { run, open, SIZE } from './g.mjs';
import { ui } from '../../../../工具/逐瓶复查/公用.mjs';
const url = '/dev/out/' + (process.env.JIE || 'jie') + '/index.html';
const pos = { ev: `return JSON.stringify([...document.querySelectorAll('#kDots button')].filter(b=>+getComputedStyle(b).opacity>.5).map(b=>{const r=b.getBoundingClientRect(); return [b.getAttribute('aria-label'),+(r.left+22).toFixed(1),+(r.top+22).toFixed(1)]}))` };
const st = l => ({ ev: `return '${l}：瓶子转了 '+WALL.peek.rot.toFixed(2)+'，介绍滚到 '+Math.round(document.getElementById('kRoll').scrollTop)+'，字条'+(document.getElementById('kNote').hidden?'没开':'开了「'+document.querySelector('#kNote b').textContent+'」')` });
for (const k of (process.argv[2] || 'a').split(',')) for (const id of (process.argv[3] || 'campari').split(',')) {
  const [w, h, dpr] = SIZE[k], r = await ui({ w, h, dpr, mobile: true, url, steps: [...open(id), pos] }), P = JSON.parse(r.out.at(-1).ev), M = P[Math.floor(P.length / 2)]; console.log('==', k, id, JSON.stringify(P));
  const [n, x, y] = M; await run(k, [...open(id), st('刚打开'), { drag: [x, y, x + 100, y + 2, 350] }, { wait: 500 }, st('从圆点「' + n + '」上往右划 100'), { drag: [x, y, x + 1, y - 110, 350] }, { wait: 700 }, st('从圆点上往上划 110'), { ev: `const r=document.getElementById('kRoll'); r.scrollTop=0; WALL.turnTo(0); return 1` }, { wait: 900 }, { drag: [x + 60, y, x + 160, y + 2, 350] }, { wait: 500 }, st('从旁边 60 点起手，往右划 100'), { drag: [x + 60, y, x + 61, y - 110, 350] }, { wait: 700 }, st('从旁边 60 点起手，往上划 110')]);
}

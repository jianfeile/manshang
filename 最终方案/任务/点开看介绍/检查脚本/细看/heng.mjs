// 合上横着拿、又矮（在 Claude 的网页里）：老排法里各块的位置。用法 JIE=jie9 MS_PORT=18791 node heng.mjs 宽 高 图名头
import { ui } from '../../../../工具/逐瓶复查/公用.mjs';
const D = process.env.JIE || 'jie', [W, H, N] = process.argv.slice(2), B = `/dev/out/${D}/index.html`;
const go = h => ({ goto: `/dev/out/${D}/index.html?${N}${Math.round(Math.random() * 1e6)}${h}` }), w = ms => ({ wait: ms }), shot = n => ({ shot: `${N}-${n}.jpg` });
const pos = { ev: `const z=1; const f=document.getElementById('free'); const o={h:innerHeight,free:[f.clientHeight,f.scrollHeight]}; for(const s of ['#fStat','#fCat','#shelf','#free .btns','#fHold','.tools']){ const r=document.querySelector(s).getBoundingClientRect(); o[s]=[Math.round(r.top),Math.round(r.bottom)]; } return o` };
const r = await ui({ w: +W, h: +H, mobile: true, dpr: 2, url: B, timeout: 200000, steps: [
  { ev: `const z=1; localStorage.clear(); localStorage.setItem('ms.peek','1'); return 1` }, go('#free'), w(2600), pos, shot('a'),
  { down: '#fHold' }, w(1500), { up: 1 }, w(900), { ev: `const z=1; const b=[...document.querySelectorAll('#shelf button')].find(x=>x.textContent.includes('伏特加')); b&&b.click(); return 1` }, w(500), { down: [430, 150] }, w(1300), { up: 1 }, w(1200), pos, shot('b'),
] });
console.log(W, H, JSON.stringify((r.out || []).filter(x => x && x.ev !== undefined).map(x => x.ev)), r.error || '');

// 手指点每个小圆点的正中，看出来的是不是它自己那张字条。用法 node dottap.mjs <屏幕,屏幕…> <id,id…>
import { run, open, SIZE } from './g.mjs';
import { ui } from '../../../../工具/逐瓶复查/公用.mjs';
// 先问每个点在哪，再用手指点它的正中心，看出来的是哪张字条
const pos = { ev: `return JSON.stringify([...document.querySelectorAll('#kDots button')].map(b=>{const r=b.getBoundingClientRect(); return [b.getAttribute('aria-label'),+(r.left+22).toFixed(1),+(r.top+22).toFixed(1),+getComputedStyle(b).opacity]}))` };
for (const k of (process.argv[2] || 'a,b,c,d').split(',')) for (const id of (process.argv[3] || 'tequila,tonic').split(',')) {
  const [w, h, dpr] = SIZE[k]; const url = '/dev/out/' + (process.env.JIE || 'jie') + '/index.html';
  const r1 = await ui({ w, h, dpr, mobile: true, url, steps: [...open(id), pos] }); const P = JSON.parse(r1.out.at(-1).ev);
  const steps = [...open(id)]; P.forEach((p, i) => { if (p[3] < .5) return; steps.push({ ev: `const s=[...document.querySelectorAll('#kDots button')].find(b=>b.getAttribute('aria-expanded')==='true'); if(s) s.click(); WALL.turnTo(0); return 1` }, { wait: 700 }, { tap: [p[1], p[2]] }, { wait: 260 }, { ev: `const n=document.getElementById('kNote'); return n.hidden?'（没出来）':n.querySelector('b').textContent` }, { wait: 700 }, { shot: `ks-dot-${k}-${id}-${i}.jpg` }); });
  const r2 = await ui({ w, h, dpr, mobile: true, url, steps }); const got = r2.out.filter(x => x && typeof x.ev === 'string').map(x => x.ev);
  console.log(k, id, P.filter(p => p[3] >= .5).map((p, i) => `点「${p[0]}」的正中 → 出来「${got[i]}」${got[i] === p[0] ? '' : ' ← 错了'}`).join('；'), JSON.stringify(r2.logs).slice(0, 200));
}

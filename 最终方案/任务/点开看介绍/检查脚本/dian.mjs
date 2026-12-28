import { ui } from '../../../工具/逐瓶复查/公用.mjs';
// 小圆点挨个用手指点一遍，看出来的是不是它、字条压没压住它自己。用法: node dian.mjs <副本> <前缀> <w> <h> <m> <dpr> <id,id> 
const [, , dir, pre, w, h, m, dpr, ids] = process.argv; const url = `/dev/out/${dir}/index.html`, mob = m === '1'; let bad = 0, sn = 0;
for (const id of ids.split(',')) {
  const open = [{ wait: 1500 }, { ev: `const z=1;localStorage.removeItem('left');localStorage.removeItem('opened');document.getElementById('goCab').click()` }, { wait: 1800 }, { ev: `const b=document.querySelector('#grid .card[data-id="${id}"]'); b.scrollIntoView({block:'center'}); b.click(); document.activeElement.blur(); return 1` }, { wait: 4200 }];
  const pos = `return [...document.querySelectorAll('#kDots button')].map(b=>{const r=b.getBoundingClientRect();return [b.getAttribute('aria-label'),Math.round(r.left+22),Math.round(r.top+22),+getComputedStyle(b).opacity]})`;
  const a = await ui({ w: +w, h: +h, mobile: mob, dpr: +dpr, url, steps: [...open, { ev: pos }] }); const P = a.out.at(-1).ev || []; const line = [];
  for (const [t, x, y, o] of P) { if (!(o > .5)) { line.push(`${t}：这会儿没露出来`); continue; }
    const r = await ui({ w: +w, h: +h, mobile: mob, dpr: +dpr, url, steps: [...open, { tap: [x, y] }, { wait: 1500 }, { ev: `const n=document.getElementById('kNote'),r=n.getBoundingClientRect(),d=document.querySelector('#kDots button[aria-expanded=true]'),q=d&&d.getBoundingClientRect(); return n.hidden?null:{t:n.querySelector('b').textContent,op:getComputedStyle(n).opacity,r:[r.left,r.top,r.right,r.bottom].map(Math.round),d:q&&[q.left+22,q.top+22].map(Math.round)}` }, { shot: `${pre}${sn++}.jpg` }] });
    const v = r.out.filter(x => x && x.ev !== undefined).at(-1).ev, ok = v && v.t === t, cover = v && v.d && v.d[0] > v.r[0] - 4 && v.d[0] < v.r[2] + 4 && v.d[1] > v.r[1] - 4 && v.d[1] < v.r[3] + 4, out = v && (v.r[0] < 0 || v.r[1] < 0 || v.r[2] > +w || v.r[3] > +h); if (!ok || cover || out) bad++;
    line.push(`${t} @${x},${y} → ${v ? v.t : '没出来'}${ok ? '' : ' 错'}${cover ? ' 压住自己了' : ''}${out ? ' 出界' : ''}`); }
  console.log(id, line.join(' ｜ '), JSON.stringify(a.logs).slice(0, 200));
}
console.log(bad ? `有 ${bad} 处不对` : '全对');

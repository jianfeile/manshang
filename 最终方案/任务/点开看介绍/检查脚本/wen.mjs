import { ui } from '../../../工具/逐瓶复查/公用.mjs';
import fs from 'fs';
// 用法: node wen.mjs <出文件> <w> <h> <mobile> <dpr> <id,id…>  把每样介绍页上看得见的字全抄下来
const [, , out, w, h, m, dpr, ids] = process.argv, mob = m === '1';
const steps = [{ wait: 1500 }, { ev: `document.getElementById('goCab').click()` }, { wait: 1900 }];
for (const id of ids.split(',')) steps.push(
  { ev: `const b=document.querySelector('#grid .card[data-id="${id}"]'); b.scrollIntoView({block:'center'}); return 1` }, { wait: 500 },
  { ev: `const b=document.querySelector('#grid .card[data-id="${id}"]'); b.click(); return 1` }, { wait: 1500 },
  { ev: `const v=e=>{const s=getComputedStyle(e);return s.display!=='none'&&s.visibility!=='hidden'}; const t=document.getElementById('kRoll').innerText; const n=[...document.querySelectorAll('#kDots button')].map(b=>b.getAttribute('aria-label')||b.textContent); return 'ID ${id}\\n'+t+'\\n[瓶身上的小圆点] '+JSON.stringify(n)` },
  { key: ['Escape', 'Escape', 27, 60] }, { wait: 600 });
const r = await ui({ w: +w, h: +h, mobile: mob, dpr: +dpr, url: '/dev/out/' + (process.env.JIE || 'jie') + '/index.html', steps });
const T = r.out.filter(x => x && typeof x.ev === 'string' && x.ev.startsWith('ID ')).map(x => x.ev); fs.writeFileSync(out, T.join('\n\n==========\n\n'));
console.log(T.length, T.map(t => t.length).join(' '), JSON.stringify(r.logs).slice(0, 600), JSON.stringify(r.out.filter(x => x && x.error)).slice(0, 600), r.error || '');

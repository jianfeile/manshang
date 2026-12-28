import { ui } from '../../../工具/逐瓶复查/公用.mjs';
// 用法: node jie2.mjs <前缀> <w> <h> <mobile 0/1> <dpr> <id> <段,段,段…>   段=top 或 wei lai zuo he tiao chen huan…；he:1 表示再点第 2 种喝法
const [, , pre, w, h, m, dpr, id, secs = 'top,he,tiao,chen'] = process.argv, mob = m === '1';
const steps = [ { wait: 1500 }, { ev: `document.getElementById('goCab').click()` }, { wait: 1900 },
  { ev: `const b=document.querySelector('#grid .card[data-id="${id}"]'); b.scrollIntoView({block:'center'}); return !!b` }, { wait: 700 },
  { ev: `const b=document.querySelector('#grid .card[data-id="${id}"]'); b.click(); document.activeElement && document.activeElement.blur(); return document.getElementById('pk').open` }, { wait: 3200 } ];
secs.split(',').forEach((s, i) => { const [k, n] = s.split(':'); if (k !== 'top') { steps.push({ ev: `const b=document.querySelector('.jump [data-j="${k}"]'); b.click(); document.activeElement.blur(); return !!b` }, { wait: 2600 }); if (n) steps.push({ ev: `const b=document.querySelectorAll('.ways [data-s]')[${n}]; b.click(); document.activeElement.blur(); return !!b` }, { wait: 2200 }); if (k === 'chen') steps.push({ wait: 2600 }); } steps.push({ shot: pre + i + '.jpg' }); });
const r = await ui({ w: +w, h: +h, mobile: mob, dpr: +dpr, url: '/dev/out/' + (process.env.JIE || 'jie') + '/index.html', steps });
console.log(JSON.stringify(r.out.filter(x => x && (x.error || x.ev !== undefined))).slice(0, 700), JSON.stringify(r.logs).slice(0, 1200), r.error || '');

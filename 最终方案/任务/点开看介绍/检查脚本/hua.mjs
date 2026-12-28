import { ui } from '../../../工具/逐瓶复查/公用.mjs';
// 手机：在瓶子上横着划是转瓶子，竖着划是翻介绍，点旁边那瓶去看它
const st = { ev: `return 'scroll '+Math.round(document.getElementById('kRoll').scrollTop)+' 名字 '+document.getElementById('kName').textContent+' 开着 '+document.getElementById('pk').open` };
const steps = [{ wait: 1500 }, { ev: `document.getElementById('goCab').click()` }, { wait: 1900 },
  { ev: `const b=document.querySelector('#grid .card[data-id="campari"]'); b.scrollIntoView({block:'center'}); return 1` }, { wait: 600 },
  { ev: `const b=document.querySelector('#grid .card[data-id="campari"]'); b.click(); return 1` }, { wait: 3600 }, { shot: 'hua-0.jpg' }, st,
  { drag: [90, 170, 260, 176, 420] }, { wait: 1300 }, { shot: 'hua-1.jpg' }, st,
  { drag: [150, 210, 154, 60, 420] }, { wait: 900 }, { shot: 'hua-2.jpg' }, st,
  { ev: `const b=document.querySelector('.jump [data-j="huan"]'); b.click(); return 1` }, { wait: 2800 }, { shot: 'hua-3.jpg' }, st,
  { tap: [262, 120] }, { wait: 3000 }, { shot: 'hua-4.jpg' }, st ];
const r = await ui({ w: 390, h: 760, mobile: true, dpr: 2, url: '/dev/out/' + (process.env.JIE || 'jie') + '/index.html', steps });
console.log(r.out.filter(x => x && (x.error || typeof x.ev === 'string')).map(x => x.ev || x.error).join(' | '), JSON.stringify(r.logs).slice(0, 600), r.error || '');

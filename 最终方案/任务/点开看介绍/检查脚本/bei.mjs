import { ui } from '../../../工具/逐瓶复查/公用.mjs';
// 每样的几种喝法各拍一张（只拍上半截）：node bei.mjs <前缀> <id,id…>
const [,, pre, ids] = process.argv; const steps = [{ wait: 1200 }, { ev: `const b=document.getElementById('goCab'); b.click(); return 1` }, { wait: 1500 }];
ids.split(',').forEach(id => { steps.push({ ev: `const b=document.querySelector('#yang [data-id="${id}"]'); b.click(); return 1` }, { wait: 1300 }); for (let i = 0; i < 3; i++) steps.push({ ev: `const b=document.querySelectorAll('.ways [data-s]')[${i}]; if(!b) return 0; b.click(); document.activeElement.blur(); return 1` }, { wait: 1900 }, { shot: `${pre}-${id}-${i}.jpg` }); steps.push({ ev: `const b=document.getElementById('kX'); b.click(); return 1` }, { wait: 700 }); });
const r = await ui({ w: 390, h: 760, mobile: true, dpr: 2, url: '/dev/out/' + (process.env.JIE || 'jie') + '/index.html', steps }); console.log(JSON.stringify(r.out.filter(x => x && x.error)).slice(0, 500), JSON.stringify(r.logs).slice(0, 600), r.error || '');

import { ui } from '../../../工具/逐瓶复查/公用.mjs';
// 替换这一章：旁边换成另一瓶 → 换到那杯里看看 → 换回来；再去用法里拿掉它，切到别的杯子，看有没有收干净
const [,, pre, w, h, m, dpr, id = 'campari'] = process.argv;
const nav = t => ({ ev: `const b=[...document.querySelectorAll('.jump button')].find(x=>x.textContent==='${t}'); b.click(); document.activeElement.blur(); return 1` });
const say = { ev: `return document.getElementById('kCap').textContent+' ## '+[...document.querySelectorAll('#kMore [data-x],#kMore [data-sw]')].map(b=>b.textContent+(b.nextElementSibling.innerText?'['+b.nextElementSibling.innerText.replace(/\\n/g,' ')+']':'')).join(' ## ')` };
const steps = [{ wait: 1200 }, { ev: `const b=document.getElementById('goCab'); b.click(); return 1` }, { wait: 1600 }, { ev: `const b=document.querySelector('#yang [data-id="${id}"]'); b.click(); return 1` }, { wait: 1500 }, nav('替换'), { wait: 2600 }, { shot: `${pre}-a.jpg` },
  { ev: `const x=document.querySelector('[data-sw]'); x.scrollIntoView({block:'center'}); return 1` }, { wait: 700 }, { ev: `const x=document.querySelector('[data-sw]'); x.click(); document.activeElement.blur(); return 1` }, { wait: 2600 }, { shot: `${pre}-b.jpg` }, say,
  { ev: `const x=document.querySelector('[data-sw]'); x.click(); document.activeElement.blur(); return 1` }, { wait: 1600 }, { shot: `${pre}-c.jpg` }, say,
  { ev: `const x=document.querySelector('[data-sw]'); x.click(); document.activeElement.blur(); return 1` }, { wait: 1400 }, { ev: `const x=document.querySelector('[data-v]'); x.click(); document.activeElement.blur(); return 1` }, { wait: 1800 }, say,
  nav('用法'), { wait: 1800 }, { ev: `const x=document.querySelector('[data-x]'); x.scrollIntoView({block:'center'}); return 1` }, { wait: 1800 }, { ev: `const x=document.querySelector('[data-x]'); x.click(); document.activeElement.blur(); return 1` }, { wait: 1500 }, say,
  { ev: `const x=document.querySelectorAll('[data-c]')[2]; x.click(); document.activeElement.blur(); return 1` }, { wait: 1800 }, say, { shot: `${pre}-d.jpg` }];
const r = await ui({ w: +w, h: +h, mobile: m === '1', dpr: +dpr, url: '/dev/out/' + (process.env.JIE || 'jie') + '/index.html', steps });
console.log(r.out.map(x => x && (x.error ? '错 ' + x.error : x.ev !== undefined && x.ev !== 1 && x.ev !== true ? x.ev : '')).filter(Boolean).join('\n')); console.log('报错', JSON.stringify(r.logs).slice(0, 800), r.error || '');

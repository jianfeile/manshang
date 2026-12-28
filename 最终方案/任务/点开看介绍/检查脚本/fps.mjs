import { ui } from '../../../工具/逐瓶复查/公用.mjs';
// 每个场景 2.5 秒里跑了多少帧、最慢的一帧多久、画了几次柜子
const [, , w, h, m, dpr, id='campari'] = process.argv; const cnt = `const T=performance.now(); let n=0,last=T,worst=0; await new Promise(f=>{const t=x=>{n++; worst=Math.max(worst,x-last); last=x; x-T<2500?requestAnimationFrame(t):f()}; requestAnimationFrame(t)}); return Math.round(n/2.5)+' 帧/秒，最慢 '+Math.round(worst)+' 毫秒'`;
const go = k => ({ ev: `const b=document.querySelector('.jump [data-j="${k}"]'); if(!b) return 0; b.click(); return 1` });
const steps = [{ wait: 1500 }, { ev: `const a=['left','opened']; for (const k of a) localStorage.removeItem('ms.'+k); const b=document.getElementById('goCab'); b.click(); return 1` }, { wait: 1800 }, { ev: `const b=document.querySelector('#grid .card[data-id="${id}"]'); b.scrollIntoView({block:'center'}); b.click(); return 1` }, { ev: cnt }, { wait: 1500 }, go('he'), { ev: cnt }, go('tiao'), { ev: cnt }, go('chen'), { wait: 900 }, { ev: cnt }, go('huan'), { ev: cnt }, { wait: 4000 }, { ev: cnt }];
const r = await ui({ w: +w, h: +h, mobile: m === '1', dpr: +dpr, url: '/dev/out/' + (process.env.JIE || 'jie') + '/index.html', steps });
console.log(w, h, 'x' + dpr, r.out.filter(x => x && (x.error || x.ev !== undefined)).map(x => x.error || x.ev).filter(x => x !== 1).join(' | '), JSON.stringify(r.logs).slice(0, 500), r.error || '');

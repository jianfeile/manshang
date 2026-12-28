// 同 key2 的往回走那一段，电脑和手机各量一次
import { run, open, jump } from './g.mjs';
const back = { ev: `
const k=document.getElementById('kRoll'), F=[...k.querySelectorAll('button,a,input')].filter(e=>!e.disabled&&e.getClientRects().length&&!e.closest('.jump')); const out=[]; 
for(const e of F.reverse()){ e.focus(); await new Promise(r=>setTimeout(r,60)); const n=document.querySelector('.jump').getBoundingClientRect(), r=e.getBoundingClientRect(), kr=k.getBoundingClientRect(); if(n.top<kr.top+2 && r.top<n.bottom-1) out.push('「'+e.textContent.slice(0,14)+'」上边 '+Math.round(r.top-kr.top)+'，盖住 '+Math.round(Math.min(r.bottom,n.bottom)-r.top)+'/'+Math.round(r.height)); }
return '往回走一共 '+F.length+' 站，被小标题盖住的 '+out.length+' 站：'+out.join('；')` };
await run([1280, 800, 1], [...open('campari'), back], { mobile: false });
await run('a', [...open('campari'), back]);

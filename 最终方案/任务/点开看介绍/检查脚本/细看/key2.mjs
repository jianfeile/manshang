// 键盘：从章名一路按 Tab 往下，再往回走，焦点有没有停在被章名盖住的地方
import { run, open, jump } from './g.mjs';
const where = l => ({ ev: `const a=document.activeElement, r=a.getBoundingClientRect(), n=document.querySelector('.jump').getBoundingClientRect(), k=document.getElementById('kRoll'), ac=document.querySelector('#kInfo .act').getBoundingClientRect(); const inRoll=k.contains(a)&&!a.closest('.jump'); const cov=inRoll&&n.top<k.getBoundingClientRect().top+2?Math.max(0,Math.round(n.bottom-r.top)):0; return '${l}：'+(a===document.body?'body':(a.closest('section')?'['+a.closest('section').dataset.k+'] ':'')+'「'+(a.getAttribute('aria-label')||a.textContent).slice(0,16)+'」')+' 上边 '+Math.round(r.top)+' 高 '+Math.round(r.height)+(cov?' ← 被小标题挡住 '+cov+' 点':'')+(r.bottom>ac.top+1&&inRoll?' ← 被底下那条挡住':'')+' 滚到 '+Math.round(k.scrollTop)+' 透明度 '+getComputedStyle(a).opacity` });
const T = { key: ['Tab', 'Tab', 9] }, E = { key: ['Enter', 'Enter', 13] };
const focus = sel => ({ ev: `const e=document.querySelector('${sel}'); e.focus(); return 1` });
const tabs = (n, l) => Array.from({ length: n }, (_, i) => [T, { wait: 60 }, where(l + (i + 1))]).flat();
const press = sel => ({ ev: `const e=document.querySelector('${sel}'); e.focus(); e.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true})); e.click(); return 1` });
const ST = { key: ['Tab', 'Tab', 9] };
await run([1280, 800, 1], [...open('campari'), press('.jump [data-j="cun"]'), { wait: 1500 }, where('在“存放”上按回车以后'), ...tabs(3, 'Tab')], { mobile: false });
// 往回走：从“接着看”一路往回，看有没有停在被小标题盖住的地方
await run([1280, 800, 1], [...open('campari'), { ev: `
const k=document.getElementById('kRoll'), F=[...k.querySelectorAll('button,a,input')].filter(e=>!e.disabled&&e.getClientRects().length&&!e.closest('.jump')); const out=[]; 
for(const e of F.reverse()){ e.focus(); await new Promise(r=>setTimeout(r,60)); const n=document.querySelector('.jump').getBoundingClientRect(), r=e.getBoundingClientRect(), kr=k.getBoundingClientRect(); if(n.top<kr.top+2 && r.top<n.bottom-1) out.push('「'+e.textContent.slice(0,14)+'」上边 '+Math.round(r.top)+'，小标题下边 '+Math.round(n.bottom)+'，盖住 '+Math.round(Math.min(r.bottom,n.bottom)-r.top)+'/'+Math.round(r.height)); }
return '往回走一共 '+F.length+' 站，被小标题盖住的 '+out.length+' 站：\n'+out.join('\n')` }], { mobile: false });

// 手机里把字调大到 135%、200%：按钮切不切字、底栏多高、右边有没有撑出去
import { run, open } from './g.mjs';
// 手机里把字调大：按钮有没有切字、底栏高不高、横向有没有撑出去
const m = p => ({ ev: `const r=document.documentElement; r.style.webkitTextSizeAdjust='${p}%'; r.style.textSizeAdjust='${p}%'; await new Promise(f=>setTimeout(f,350)); const g=document.getElementById('kGo'), R=document.createRange(); R.selectNodeContents(g); const t=R.getBoundingClientRect(), b=g.getBoundingClientRect(), a=document.querySelector('#kInfo .act').getBoundingClientRect(), roll=document.getElementById('kRoll'); return '${p}%：主按钮 '+Math.round(b.width)+'/字 '+Math.round(t.width)+(t.left<b.left||t.right>b.right?' 切了':'')+'，底栏高 '+Math.round(a.height)+'，横向多 '+(roll.scrollWidth-roll.clientWidth)` });
for (const k of ['a', 'b', 'c', 'd']) { console.log('==', k); await run(k, [...open('campari'), m(100), { shot: `kz-da-${k}-1.jpg` }, m(135), { shot: `kz-da-${k}-2.jpg` }, m(200), { shot: `kz-da-${k}-3.jpg` }]); }

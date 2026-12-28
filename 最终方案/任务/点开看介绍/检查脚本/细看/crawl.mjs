// 把酒柜里每样都点开，各章、每杯、拿掉、换成都点一遍，找空字和错字（NaN、undefined）。用法 node crawl.mjs [从第几样] [到第几样]
import { run, show, cab } from './lib.mjs';
// 把酒柜里每一样都点开（calm.html 里没有等待，快），每样再把各章、每杯、拿掉、换成都点一遍，找 NaN/undefined/空白
const [,, from = 0, to = 60] = process.argv;
const js = `const raf=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))), $=id=>document.getElementById(id), bad=[], all=[], T0=Date.now();
const RX=/.{0,24}(NaN|undefined|null|Infinity|\\[object).{0,24}/;
const chk=(n,w)=>{ const t=$('kInfo').innerText.replace(/\\n/g,' ')+' '+$('kCap').textContent, m=t.match(RX); if(m) bad.push(n+' / '+w+'：'+m[0]); const h=$('kMore').innerHTML.match(/(NaN|undefined|Infinity)/); if(h&&!m) bad.push(n+' / '+w+' 页面代码里有 '+h[0]); };
const cards=[...document.querySelectorAll('#grid .card')]; const N=cards.length;
for(let i=${from};i<Math.min(N,${to});i++){ const c=document.querySelector('#grid .card[data-n="'+i+'"]'); c.click(); await raf(); const n=$('kName').textContent+'('+c.dataset.id+')';
  if(!n||!$('pk').open) bad.push(i+' 没打开'); if(!$('kLine').textContent.trim()) bad.push(n+' 一句话是空的'); chk(n,'刚打开');
  for(const s of document.querySelectorAll('#kMore section')){ const b=s.innerText.replace(s.querySelector('h3').innerText,'').trim(); if(!b) bad.push(n+' 空章：'+s.querySelector('h3').innerText); for(const d of s.querySelectorAll('dd')) if(!d.textContent.trim()) bad.push(n+' 章里有空的一条：'+s.dataset.k+' '+(d.previousElementSibling||{}).textContent); }
  const caps=[$('kCap').textContent], secs=[...document.querySelectorAll('#kMore section')].map(s=>s.dataset.k).join(' ');
  const all_=document.querySelector('#kMore [data-all]'); if(all_) all_.click();
  for(const b of [...document.querySelectorAll('#kMore [data-j]')]){ b.click(); await new Promise(r=>setTimeout(r,290)); await raf(); caps.push(b.textContent+'='+$('kCap').textContent); chk(n,b.textContent); }
  const x=document.querySelector('#kMore [data-x]');
  for(const b of [...document.querySelectorAll('#kMore [data-s]')]){ b.click(); await raf(); if(!$('kCap').textContent) bad.push(n+' 点喝法后左上角没字 '+b.textContent); chk(n,b.textContent); }
  let k=0; for(const b of [...document.querySelectorAll('#kMore [data-c]')]){ b.click(); await raf(); const d=b.querySelector('b').textContent; if($('kCap').textContent!==d) bad.push(n+' 点了'+d+'，左上角是 '+$('kCap').textContent); if(x){ x.click(); await raf(); chk(n,'从'+d+'拿掉'); if(!x.nextElementSibling.innerText.trim()) bad.push(n+' 从'+d+'拿掉，没有字'); if(!/没放/.test($('kCap').textContent)) bad.push(n+' 从'+d+'拿掉，左上角没变：'+$('kCap').textContent); x.click(); await raf(); if(x.nextElementSibling.innerText.trim()) bad.push(n+' 放回'+d+'，字没收'); } if(++k>14) break; }
  for(const b of [...document.querySelectorAll('#kMore [data-v]')]){ b.click(); await raf(); chk(n,'换瓶'+b.textContent); }
  for(const b of [...document.querySelectorAll('#kMore [data-sw]')]){ b.click(); await raf(); chk(n,'换到'+b.dataset.in); if(!/换成/.test($('kCap').textContent)) bad.push(n+' 换成'+b.dataset.sw+'，左上角没变：'+$('kCap').textContent); b.click(); await raf(); }
  all.push(i+' '+n+' ['+secs+'] '+caps.join('；')+' | '+$('kLine').textContent.slice(0,14)); if(Date.now()-T0>250000){ all.push('时间到，停在 '+i); break; }
}
return JSON.stringify({N,bad,all});`;
const r = await run([...cab, { ev: `const b=document.querySelector('#fKind button'); b.click(); return 1` }, { wait: 500 }, { ev: js, ms: 120000 }], { url: `/dev/out/${process.env.JIE || 'jie'}/calm.html`, w: 900, h: 640 });
for (const x of r.out) if (x && x.error) console.log('错', x.error); else if (x && typeof x.ev === 'string') { const j = JSON.parse(x.ev); console.log('一共', j.N, '样；有问题的', j.bad.length); console.log(j.bad.join('\n')); console.log('-----'); console.log(j.all.join('\n')); }
console.log('报错', JSON.stringify(r.logs).slice(0, 3000));

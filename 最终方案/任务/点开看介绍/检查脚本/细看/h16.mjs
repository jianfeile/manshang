// 介绍和配方来回开四十次，看弹层乱不乱
import { run, show, cab, mob, pre, post, js } from './lib.mjs';
// 从介绍里点“配方”，再在配方里点原料名过去：来回四十次，看弹层状态有没有乱
const body = js(`const sleep=ms=>new Promise(r=>setTimeout(r,ms)), $=id=>document.getElementById(id), Q=s=>[...document.querySelectorAll(s)], bad=[], seq=[]; const pk=$('pk'); pk.addEventListener('close',()=>seq.push('关')); let n=0; const order=[];
document.querySelector('#yang [data-id="campari"]').click(); await sleep(1500);
for(let i=0;i<40;i++){ const d=Q('#kMore [data-d]'); if(!d.length){ bad.push('没有配方按钮了：'+$('kName').textContent); document.getElementById('kNext').click(); await sleep(300); continue; } d[i%d.length].click(); await sleep(60+i*7%90); const w=Q('#dBody [data-who]'); if(!w.length){ bad.push('配方里没有能点的'); $('dX').click(); continue; } const b=w[(i*3+1)%w.length], id=b.dataset.who, zh=b.textContent; seq.length=0; b.click(); if(i%3===0){ const t=performance.now(); while(performance.now()-t<120); } await sleep(1900); n++; order.push(zh);
 const cap=$('kCap').textContent, it=WALL.items.find(x=>x.g&&x.g.id===id); if(!pk.open) bad.push(zh+' 没打开'); if($('kName').textContent!==(it&&it.g.zh)) bad.push('点的是'+zh+'，打开的是'+$('kName').textContent); if(!document.documentElement.classList.contains('pk')) bad.push(zh+' 打开着，但底下页面没锁住'); if(BOT.has(id)&&!cap) bad.push(zh+' 旁边没有杯子'); if(WALL.peek.k<.9) bad.push(zh+' 没拿近 k='+WALL.peek.k.toFixed(2)); if($('dlg').open) bad.push('配方还盖在上面'); }
return JSON.stringify({n,bad,order:order.join('、')});`);
const r = await run([...pre({}), ...cab, { ...body, ms: 130000 }, { shot: 'ks-h16.jpg' }, ...post], process.argv[2] === 'm' ? mob : {}); show(r);

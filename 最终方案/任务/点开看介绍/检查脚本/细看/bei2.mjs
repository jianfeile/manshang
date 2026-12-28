// 关掉一样、同一下又点开另一样：旁边那杯多久出来
import { ui } from '../../../../工具/逐瓶复查/公用.mjs';
const D = process.env.JIE || 'jie';
const LIB = `const $=i=>document.getElementById(i), W=ms=>new Promise(r=>setTimeout(r,ms)); const hit=async(s,ms=900)=>{(typeof s==='string'?document.querySelector(s):s).click(); await W(ms);};`;
for (const gap of [0, 20, 200]) {
  const r = await ui({ w: 390, h: 760, mobile: true, dpr: 1, url: `/dev/out/${D}/index.html`, timeout: 120000, steps: [{ wait: 1500 }, { ev: `${LIB} localStorage.setItem('ms.peek','1'); await hit('#goCab',1300); await hit('#yang [data-id="lime"]',1200); $('kX').click(); ${gap ? `await W(${gap});` : ''} document.querySelector('#yang [data-id="tonic"]').click(); const t=performance.now(), a=[]; for(let i=0;i<26;i++){ await W(250); a.push([Math.round(performance.now()-t), $('kCap').textContent.slice(0,16), $('kCap').hidden?'藏':'', WALL.peek.on?1:0]); } return a.filter((x,i)=>!i||x[1]!==a[i-1][1]||x[2]!==a[i-1][2]||i===a.length-1)` }] });
  console.log('隔', gap, JSON.stringify(r.out.map(x => x && x.ev).filter(Boolean)), JSON.stringify(r.errors || r.err || ''));
}

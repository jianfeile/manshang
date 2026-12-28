/* 每一款都点开看一遍：有没有 undefined/NaN、超宽、报错、空的段落。  MS_PORT=1879x node quan.mjs [副本名=hong] [宽x高] [从第几款] [到第几款] */
import { ui } from '../../../../../最终方案/工具/逐瓶复查/公用.mjs';
const [name = 'hong', size = '386x630', a = '0', b = '9999'] = process.argv.slice(2), [w, h] = size.split('x').map(Number); let bad = [], n = 0, total = 0;
for (let s = +a; s < +b; s += 120) {
  const steps = [{ wait: 2600 }, { ev: `const z=1;localStorage.clear();return D_N()`.replace('D_N()', 'APP.W_.size') }];
  for (let k = 0; k < 6; k++) steps.push({ ev: `const w8=t=>new Promise(r=>setTimeout(r,t));const ids=[...APP.W_.keys()].slice(${s + k * 20},Math.min(${s + k * 20 + 20},${b}));const out=[];for(const i of ids){try{APP.find(i);}catch(e){out.push([i,'点开报错 '+e.message]);continue}let t='';for(let j=0;j<40;j++){await w8(40);t=document.getElementById('kSheet').innerText;if(document.getElementById('kName').textContent===APP.W_.get(i).zh&&t.length>500)break}const r=document.getElementById('kRoll');if(document.getElementById('kName').textContent!==APP.W_.get(i).zh)out.push([i,'名字没换 '+document.getElementById('kName').textContent]);if(t.length<500)out.push([i,'字太少 '+t.length]);const m=t.match(/.{0,12}(undefined|NaN|null|\\[object|Infinity).{0,12}/);if(m)out.push([i,m[0]]);if(r.scrollWidth>r.clientWidth+1)out.push([i,'超宽 '+(r.scrollWidth-r.clientWidth)]);const e=[...r.querySelectorAll('dd,td,li,p,h3')].filter(x=>!x.textContent.trim()&&!x.children.length&&x.offsetHeight>4&&!x.id);if(e.length)out.push([i,'空的 '+e.map(x=>x.tagName+'.'+x.className).join(',').slice(0,60)]);const f=[...document.querySelectorAll('#kTri small,#kTri em')].filter(x=>x.scrollWidth>x.clientWidth+1);if(f.length)out.push([i,'三格里超宽 '+f.map(x=>x.textContent).join('|').slice(0,60)])}return [ids.length,out]` });
  steps.push({ ev: `return (window.__err||[]).join('|')` });
  const r = await ui({ w, h, mobile: w < 700, dpr: 1, url: `/dev/out/${name}/index.html`, timeout: 260000, steps });
  total = r.out[1].ev; for (const o of r.out.slice(2, 8)) { if (o.error) { bad.push(['—', o.error]); continue; } n += o.ev[0]; bad.push(...o.ev[1]); } if (r.out[8] && r.out[8].ev) bad.push(['页面报错', r.out[8].ev]); if (r.logs && r.logs.length) bad.push(['日志', r.logs.slice(0, 3).join(' / ').slice(0, 300)]);
  if (s + 120 >= total) break;
}
console.log(`一共 ${total} 款，看了 ${n} 款，毛病 ${bad.length} 处`); for (const x of bad) console.log(' ', x.join('：'));

/* 只看地图：node tu.mjs <图名前缀> <副本名> <宽x高[t]> <产区 id,产区 id,…（世界写 w）>  每个地方拍一张，最后把报错打出来 */
import { ui } from '../../../../../最终方案/工具/逐瓶复查/公用.mjs';
const [, , pre, dir, sz, ids] = process.argv, t = sz.endsWith('t'), [w, h] = sz.replace('t', '').split('x').map(Number), steps = [{ wait: 2600 }], n = [];
let i = 0; for (const id of ids.split(',')) { steps.push({ ev: `const z=1;const w8=t=>new Promise(r=>setTimeout(r,t));scrollTo(0,0);APP.go('${id === 'w' ? '' : id}',{now:true,force:true});await w8(1500);return [document.querySelector('#rName')?.textContent||document.querySelector('#here h1').textContent, Math.round(MAP.V?.R||0), document.querySelector('#here').scrollHeight>document.querySelector('#here').clientHeight]` }); const f = `${pre}-${w}-${i++}.jpg`; steps.push({ shot: f }); n.push(f); }
const r = await ui({ w, h, dpr: t ? 2 : 1, mobile: t, url: `/dev/out/${dir}/index.html`, timeout: 250000, steps });
console.log((r.out || []).filter(x => x.ev !== undefined || x.error).map(x => JSON.stringify(x.ev ?? x.error)).join('\n')); console.log(n.join(' ')); console.log((r.logs || []).join('|').slice(0, 1200));

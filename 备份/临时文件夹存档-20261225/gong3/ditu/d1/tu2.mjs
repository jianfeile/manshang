/* 指定从哪儿看：MS_PORT=… node tu2.mjs <图名> <副本> <宽x高[t]> 经,纬,每度几点;经,纬,每度几点… */
import { ui } from '../../../../../最终方案/工具/逐瓶复查/公用.mjs';
const [, , nm, d, sz, list] = process.argv, t = sz.endsWith('t'), [w, h] = sz.replace('t', '').split('x').map(Number); const S = [{ wait: 2600 }];
for (const [i, s] of list.split(';').entries()) { const [lo, la, k] = s.split(',').map(Number); S.push({ ev: `const z=1;const w8=t=>new Promise(r=>setTimeout(r,t));scrollTo(0,0);APP.go('',{now:true,force:true});await w8(500);MAP.spin(0);const V=MAP.V;V.lon=${lo};V.lat=${la};${k ? `V.R=${k}*180/Math.PI;` : ''}MAP.draw();MAP.wake&&MAP.wake();await w8(900);V.lon=${lo};V.lat=${la};${k ? `V.R=${k}*180/Math.PI;` : ''}MAP.draw();return [V.lon,V.lat,+(V.R*Math.PI/180).toFixed(1)]` }, { shot: `${nm}-${i}.jpg` }); }
const r = await ui({ w, h, dpr: t ? 2 : 1, mobile: t, url: `/dev/out/${d}/index.html`, timeout: 280000, steps: S }); console.log(JSON.stringify(r).slice(0, 700));

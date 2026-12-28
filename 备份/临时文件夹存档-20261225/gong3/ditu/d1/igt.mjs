/* 托斯卡纳 IGT 的名字会不会没：MS_PORT=… node igt.mjs <副本> <遍数> */
import { ui } from '../../../../../最终方案/工具/逐瓶复查/公用.mjs';
const [, , dir = 'hong-d1', N = '8'] = process.argv;
const code = `const z=1;const w8=t=>new Promise(r=>setTimeout(r,t));const O=[];for(let i=0;i<${N};i++){scrollTo(0,0);APP.go('fr',{now:true,force:true});await w8(400);APP.go('it-toscana',{now:true,force:true});const row=[];for(const t of [60,150,150,160,400,600]){await w8(t);row.push(MAP.hits.filter(h=>h.w).map(h=>h.id.replace('it-toscana','T')).join(' '));}const u=[...new Set(row)];O.push([i,u.length,...u,+MAP.V.k.toFixed(2),+MAP.V.lon.toFixed(4),+MAP.V.lat.toFixed(4)]);}return JSON.stringify(O)`;
const r = await ui({ w: 386, h: 492, dpr: 2, mobile: true, url: `/dev/out/${dir}/index.html`, timeout: 250000, steps: [{ wait: 2600 }, { ev: code }] }); const x = r.out?.[1]; try { for (const o of JSON.parse(x.ev)) console.log(JSON.stringify(o)); } catch { console.log(JSON.stringify(r).slice(0, 700)); }

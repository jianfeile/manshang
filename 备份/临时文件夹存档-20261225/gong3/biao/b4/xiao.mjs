/* 看小图：柜子里用的是缩一半画的那张。上面一排按原像素摆，下面一排缩到五十来个像素宽 */
import { ui } from '../../../../../最终方案/工具/逐瓶复查/公用.mjs';
const [pre, only = '', w = '1500', h = '1000'] = process.argv.slice(2);
const js = `const ks=${JSON.stringify(only)}.split(',').filter(Boolean),g=document.getElementById('g');const all=ks.length?ks:Object.keys(TAG.Z);g.innerHTML='';const t=[];for(const pass of [0,1]){for(const k of all){const a=performance.now(),c=TAG.draw(k);if(!pass)t.push([k,Math.round(performance.now()-a)]);c.style.width=(pass?52:c.width/1.5)+'px';const d=document.createElement('div');d.append(c);g.append(d);}const b=document.createElement('div');b.style.width='100%';g.append(b);}return {err:window.ERR,慢:t.sort((a,b)=>b[1]-a[1]).slice(0,6),合计:t.reduce((a,b)=>a+b[1],0)}`;
const r = await ui({ w: +w, h: +h, mobile: false, dpr: 1.5, url: `/dev/out/biao/index.html?f=b4&only=${only}&z=0.2`, timeout: 120000, steps: [{ until: 'window.OK===1', ms: 60000 }, { wait: 600 }, { ev: js }, { wait: 500 }, { shot: `${pre}.jpg` }] });
console.log(JSON.stringify(r.out.filter(x => x && x.ev !== undefined || x && x.error)), (r.logs || []).slice(0, 5));

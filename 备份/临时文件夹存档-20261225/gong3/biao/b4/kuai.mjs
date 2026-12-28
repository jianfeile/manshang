/* 量一量大图画得慢不慢：每款的大图（@）画三遍取中间那个，读一个像素逼它真画完 */
import { ui } from '../../../../../最终方案/工具/逐瓶复查/公用.mjs';
const js = `const out=[];for(const k of Object.keys(TAG.Z)){const v=[];for(let i=0;i<3;i++){const a=performance.now(),c=TAG.draw(k+'@');c.getContext('2d').getImageData(0,0,1,1);v.push(performance.now()-a);}v.sort((x,y)=>x-y);out.push([k,Math.round(v[1])]);}const s=(()=>{const c=TAG.draw('w-long-dai@');return [c.width,c.height]})();return {err:window.ERR,慢:out.sort((a,b)=>b[1]-a[1]).slice(0,10),合计:out.reduce((a,b)=>a+b[1],0),大图尺寸:s}`;
const r = await ui({ w: 900, h: 600, mobile: false, dpr: 1.5, url: `/dev/out/biao/index.html?f=b4&only=&z=0.2`, timeout: 120000, steps: [{ until: 'window.OK===1', ms: 60000 }, { wait: 600 }, { ev: js }] });
console.log(JSON.stringify(r.out.filter(x => x && x.ev !== undefined || x && x.error)), (r.logs || []).slice(0, 5));

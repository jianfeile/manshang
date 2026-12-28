/* 拍图：MS_PORT=18791 node kan.mjs 图名 w-a,w-b [放大=2] [宽] [高] [年份：-=原来的 0=空] [小图=0] [裁哪块 x,y,w,h（标的像素，1厘米40）] 
   先把 han 里的汉字字体取全再画，免得有的字掉成别的宋体 */
import { ui } from '../../../../../最终方案/工具/逐瓶复查/公用.mjs';
const [pre, ids, z = '2', w = '1500', h = '1000', vin = '-', small = '0', crop = '', f = 'b4'] = process.argv.slice(2);
const js = `(()=>{window.RDY=0;(async()=>{const ids=${JSON.stringify(ids)}.split(',').filter(Boolean),all=ids[0]==='all'?Object.keys(TAG.Z):ids,g=document.getElementById('g');
 const han=[...new Set(Object.values(TAG.Z).map(z=>z.han||'').join('')+'张裕长城解百纳敖云')].join('');await document.fonts.load('600 40px "Noto Serif SC"',han).catch(()=>0);await document.fonts.ready;
 const by=new Map(HONG.wines.map(w=>[w.id,w])),reg=new Map(HONG.regions.map(r=>[r.id,r]));g.innerHTML='';const T=[];
 for(const id of all){const w=by.get(id),o=TAG.Z[id];if(!w||!o){ERR.push('没有 '+id);continue;}const r=reg.get(w.reg)||{};let land=r;while(land.parent)land=reg.get(land.parent);
  const v=${JSON.stringify(vin)},L={look:w.look,name:w.tag||w.name,maker:w.maker,app:w.app||r.name,vin:v==='-'?String(w.vin||''):v==='0'?'':v,cls:w.lcls||'',zh:w.zh,reg:w.reg,land:land.name,area:w.area},P=[[id,o.w||7.9,o.y||[4.3,13.8],o],...(o.more||[]).map(m=>[id+'~'+m.id,m.w,m.y,m])];
  for(const [k,W,y,q] of P){TAG.add(k,{...L,w:W,hh:y[1]-y[0],...(k===id?{}:{zd:q})});const t0=performance.now(),c=TAG.draw(${small === '0' ? "k+'@'" : 'k'});T.push([k,Math.round(performance.now()-t0)]);
   const cr=${JSON.stringify(crop)}.split(',').map(Number),z=${z};if(cr.length===4&&k===id){const s=c.width/(W*40),d=document.createElement('canvas');d.width=cr[2]*s;d.height=cr[3]*s;d.getContext('2d').drawImage(c,-cr[0]*s,-cr[1]*s);d.style.width=cr[2]*z+'px';const e=document.createElement('div');e.append(d,k);g.append(e);continue;}
   c.style.width=W*40*z+'px';const d=document.createElement('div');d.append(c,z<.5?'':k+'  '+w.zh+(v==='-'?'':' 年份='+L.vin));g.append(d);}}
 window.MS=T;window.RDY=1;})().catch(e=>{ERR.push(String(e));window.RDY=1;});return 1})()`;
const first = ids === 'all' ? 'w-almaviva' : ids.split(',')[0];
const r = await ui({ w: +w, h: +h, mobile: false, dpr: 1.5, url: `/dev/out/biao/index.html?f=${f}&only=${first}&z=0.2`, timeout: 170000, steps: [{ until: 'window.OK===1', ms: 60000 }, { ev: js }, { until: 'window.RDY===1', ms: 60000 }, { wait: 300 }, { ev: 'return {err:window.ERR,ms:window.MS.sort((a,b)=>b[1]-a[1]).slice(0,5),高:document.body.scrollHeight}' }, { shot: `${pre}.jpg` }] });
console.log(JSON.stringify(r.out.filter(x => x && x.ev !== undefined && x.ev !== 1 || x && x.error)), (r.logs || []).slice(0, 5));

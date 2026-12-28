/* 一帧里每一步花多久：在页面里把 canvas 的 stroke/fill/beginPath 包一层记时间；再用空画布量纯计算 */
import { ui } from '../../../../../最终方案/工具/逐瓶复查/公用.mjs';
const [, , d, id = 'fr', sz = '386x492t'] = process.argv, t = sz.endsWith('t'), [w, h] = sz.replace('t', '').split('x').map(Number);
const code = `const z=1;const w8=t=>new Promise(r=>setTimeout(r,t));scrollTo(0,0);APP.go('${id === 'w' ? '' : id}',{now:true,force:true});await w8(1500);MAP.spin(0);
const V=MAP.V,cv=document.getElementById('mTop'),cx=cv.getContext('2d'),lon0=V.lon,P=CanvasRenderingContext2D.prototype;
const keep={};let cnt={lineTo:0,moveTo:0,stroke:0,fill:0,beginPath:0};const med=a=>{a.sort((x,y)=>x-y);return +a[a.length>>1].toFixed(2)};
const run=(n)=>{const A=[];for(let i=0;i<n;i++){V.lon=lon0+i*.05;const t0=performance.now();MAP.draw();cx.getImageData(5,5,1,1);A.push(performance.now()-t0);}V.lon=lon0;return med(A)};run(8);const all=run(24);
/* 数一数有多少下 */ for(const k in cnt){keep[k]=P[k];P[k]=function(...a){cnt[k]++;return keep[k].apply(this,a)}}MAP.draw();for(const k in cnt)P[k]=keep[k];
/* 只算不画 */ const nop=function(){};const ks=['lineTo','moveTo','stroke','fill','beginPath','closePath','arc','fillText','strokeText','drawImage','clearRect','fillRect','clip'];for(const k of ks){keep[k]=P[k];P[k]=nop}const js=run(24);for(const k of ks)P[k]=keep[k];
/* 不描线 */ keep.stroke=P.stroke;P.stroke=nop;const nost=run(24);P.stroke=keep.stroke;keep.fill=P.fill;P.fill=nop;const nofi=run(24);P.fill=keep.fill;
return {all,js,nost,nofi,cnt,k:+V.k.toFixed(1)}`;
const r = await ui({ w, h, dpr: t ? 2 : 1, mobile: t, url: `/dev/out/${d}/index.html`, timeout: 250000, steps: [{ wait: 2600 }, { ev: code }] }); console.log(d, id, JSON.stringify(r.out?.[1]?.ev || r).slice(0, 900));

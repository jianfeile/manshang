/* 一帧里谁最费时间：node fen.mjs <副本> <宽x高[t]> <地方> */
import { ui } from '../../../../../最终方案/工具/逐瓶复查/公用.mjs';
const [, , d, sz = '386x492t', id = 'w'] = process.argv, t = sz.endsWith('t'), [w, h] = sz.replace('t', '').split('x').map(Number);
const code = `const z=1;const w8=t=>new Promise(r=>setTimeout(r,t));scrollTo(0,0);APP.go('${id === 'w' ? '' : id}',{now:true,force:true});await w8(1300);MAP.spin(0);
const G=MAP.G,V=MAP.V,cv=document.getElementById('mTop'),cx=cv.getContext('2d'),lon0=V.lon;const T=(name)=>{const A=[];for(let i=0;i<26;i++){V.lon=lon0+('${id}'==='w'?i*13.8-180:i*.2);const t0=performance.now();MAP.draw();cx.getImageData(5,5,1,1);if(i>3)A.push(performance.now()-t0);}V.lon=lon0;A.sort((a,b)=>a-b);R.push(name+' '+A[A.length>>1].toFixed(1));};const R=[];
T('全');T('全');const land=[...G.land],fine=[...G.fine];G.land.clear();T('没陆地');for(const [k,v] of land)G.land.set(k,v);const riv=G.rivers.splice(0);T('没河');G.rivers.push(...riv);const lk=G.lakes.splice(0);T('没湖');G.lakes.push(...lk);const gs=[...G.nodes.values()].map(n=>[n,n.g]);for(const [n] of gs)n.g=null;T('没产区');for(const [n,g] of gs)n.g=g;MAP.opts({lite:1});T('没水纹');MAP.opts({lite:0});
/* 只数点 */ let c=0,cc=0,r=0;for(const [,t] of G.land)for(const x of t){r++;for(let i=0;i<x.n;i++){cc++;if(!x.lod[i])c++;}}R.push('圈'+r+' 点'+cc+' 头档'+c);return R`;
const r = await ui({ w, h, dpr: t ? 2 : 1, mobile: t, url: `/dev/out/${d}/index.html`, timeout: 250000, steps: [{ wait: 2600 }, { ev: code }] }); console.log(d, id, JSON.stringify(r.out?.[1]?.ev || r).slice(0, 900));

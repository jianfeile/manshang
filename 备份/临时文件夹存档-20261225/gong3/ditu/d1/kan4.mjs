import { readFileSync } from 'fs'; import { weight, radius, area } from './jihe.mjs';
const T=new URL('./tmp/',import.meta.url).pathname, rd=f=>JSON.parse(readFileSync(T+f,'utf8'));
for (const f of ['land50.json','land10.json']) { const L=rd(f), t0=Date.now(); const P=L.flatMap(p=>[p.o,...p.h]).map(r=>r.slice(0,-1)); const W=P.map(r=>weight(r,true)), Rr=P.map(radius); console.log(f,Date.now()-t0,'ms');
 const line=[]; for(const tol of [.2,.15,.12,.1,.08,.05,.03,.02,.015,.01,.005,.002,.0005]) { let n=0; W.forEach((w,i)=>{ if(Rr[i]<tol*1) return; for(const x of w) if(x>=tol) n++; }); line.push(tol+':'+n); } console.log(line.join('  '));
 const h=[.02,.04,.06,.08,.1,.15,.2,.3,.5,1,2,5,100], c=h.map(()=>0); for(const r of Rr) c[h.findIndex(x=>r<x)]++; console.log('半径（度）',h.map((x,i)=>'<'+x+':'+c[i]).join(' '));
 let e=0; for(const r of P) for(const [a,b] of r) if(Math.abs(a)>=179.999||b<=-89.99) e++; console.log('贴着 180 度线、南极点的点',e, P.flat().filter(([a,b])=>Math.abs(a)>179.9&&Math.abs(a)<180).length, '落在整十线上的', P.flat().filter(([a,b])=>Math.abs(a)<180&&(a%10===0||b%10===0&&b>-90)).length); }

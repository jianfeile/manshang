const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../..'), _CAO = _lu('../../..');
import { readFileSync } from 'fs'; const T=new URL('./tmp/',import.meta.url).pathname, rd=f=>JSON.parse(readFileSync(T+f,'utf8'));
const Z=(_CAO + '/hong-src/zl/'); const R=JSON.parse(readFileSync(Z+'regions.json')),W=JSON.parse(readFileSync(Z+'wines.json'));
const cc=id=>id.split('-')[0], n={}; for(const w of W) n[cc(w.reg)]=(n[cc(w.reg)]||0)+1; console.log('有酒的国家',Object.entries(n).sort((a,b)=>b[1]-a[1]).map(x=>x.join(' ')).join('，'));
const cell=(lo,la)=>`${Math.floor(lo/10)*10}_${Math.floor(la/10)*10}`; const by={}; for(const r of R){ if(!r.parent) continue; const k=cell(r.lon,r.lat); (by[cc(r.id)]||={})[k]=((by[cc(r.id)]||{})[k]||0)+1; }
for(const c in by) console.log(c,n[c]||0,JSON.stringify(by[c]));
const L=rd('land10.json'); const pc={}; for(const p of L) for(const r of [p.o,...p.h]) for(const [a,b] of r){ const k=cell(Math.min(a,179.999),Math.max(b,-89.999)); pc[k]=(pc[k]||0)+1; }
const all=new Set(Object.values(by).flatMap(o=>Object.keys(o))); console.log('产酒格子',all.size, [...all].map(k=>k+':'+(pc[k]||0)).join(' ')); console.log('总点数',[...all].reduce((s,k)=>s+(pc[k]||0),0));

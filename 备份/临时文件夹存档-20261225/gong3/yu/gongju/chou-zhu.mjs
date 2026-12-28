const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../..'), _CAO = _lu('../../..');
import {readFileSync,writeFileSync,readdirSync} from 'fs'; import vm from 'vm'; const J=(_BAO + '/bot/dev/out/yc/js/'), O=(_CAO + '/gong3/yu/zi/');
const A={}, T={}; const w={}; const c=vm.createContext(w); w.window=w; w.document={createElement:()=>({getContext:()=>null,style:{}}),documentElement:{}}; w.console=console; w.navigator={}; w.location={search:'',hash:''}; w.ABOUT={add:(id,o)=>A[id]=o,table:o=>Object.assign(T,o)}; w.performance=performance;
for(const f of ['glass','data','masters']) { try{ vm.runInContext(readFileSync(J+f+'.js','utf8'),c,{filename:f}); }catch(e){ console.log(f,e.message); } }
for(const f of readdirSync(J+'about').sort()) vm.runInContext(readFileSync(J+'about/'+f,'utf8'),c);
const D=w.DATA, HAN=/[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/, S={}; const put=(k,p,x)=>{ if(!HAN.test(k)) return; S[k]??={zh:k,shi:[]}; if(S[k].shi.length<3) S[k].shi.push(p+(x?'（'+x+'）':'')); };
const walk=(o,p,x)=>{ if(typeof o==='string') put(o,p,x); else if(o&&typeof o==='object') for(const k in o) walk(o[k],p+'.'+k,x); };
for(const [id,g] of Object.entries(D.ING)) { put(g.zh,'原料名',g.en); if(g.sub) put(g.sub,'没有'+g.zh+'时换什么'); put(g.cat,'原料分类'); for(const k in g) if(!['zh','sub','cat','en'].includes(k)) walk(g[k],'原料 '+id+'.'+k,g.en); }
for(const d of D.DRINKS){ put(d.zh,'酒名',d.en); for(const k in d) if(!['zh','en'].includes(k)) walk(d[k],'酒 '+d.id+'.'+k,d.en); }
for(const k of ['TASTES','BASES','GARN','HOW','FRESH','CATS']) walk(D[k],k); for(const k in D) if(!['ING','DRINKS','TASTES','BASES','GARN','HOW','ALIAS','FRESH','CATS'].includes(k)) walk(D[k],k);
console.log(Object.keys(D),Object.keys(w).filter(k=>!['window','document','console','navigator','location','ABOUT','performance','DATA'].includes(k)));
const G=w.GLASS||w.G||{}; for(const m of readFileSync(J+'glass.js','utf8').matchAll(/zh: '([^']+)'/g)) put(m[1],'杯子名字');
writeFileSync(O+'zhu-shu.json',JSON.stringify(S).replace(/\},"/g,'},\n"')); console.log('zhu-shu',Object.keys(S).length,'条',Object.keys(S).join('').match(/[\u3400-\u9fff]/g).length,'字');
const B={}; const wb=(o,p)=>{ if(typeof o==='string'){ if(HAN.test(o)) B[p]=o; } else if(o&&typeof o==='object') for(const k in o) wb(o[k],p+'.'+k); }; for(const id in A) wb(A[id],id); writeFileSync(O+'zhu-jie.json',JSON.stringify(B).replace(/","/g,'",\n"')); console.log('zhu-jie',Object.keys(B).length,'条',Object.values(B).join('').match(/[\u3400-\u9fff]/g).length,'字');
const C={}; for(const id in T) { const f=(o,p)=>{ if(typeof o==='string'){ if(HAN.test(o)) C[p]=o; } else if(o&&typeof o==='object') for(const k in o) f(o[k],p+'.'+k); }; f(T[id],id); } writeFileSync(O+'zhu-biao.json',JSON.stringify(C).replace(/","/g,'",\n"')); console.log('zhu-biao',Object.keys(C).length,JSON.stringify(C).length);

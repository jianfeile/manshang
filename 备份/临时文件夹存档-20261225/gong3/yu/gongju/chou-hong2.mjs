const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../..'), _CAO = _lu('../../..');
/* 把红酒要翻的短内容拆成几份：zi/hong-*.json */
import {readFileSync,writeFileSync} from 'fs'; globalThis.window=globalThis; new Function(readFileSync((process.env.SHUJU||(_CAO + '/hong-src/data/data/'))+'list.js','utf8'))(); const H=globalThis.HONG, O=(_CAO + '/gong3/yu/zi-xin/');
const W=(n,o)=>{ writeFileSync(O+n+'.json',JSON.stringify(o,null,0).replace(/","/g,'",\n"').replace(/"\},"/g,'"},\n"')); console.log(n,Object.keys(o).length,'条',JSON.stringify(o).match(/[\u3400-\u9fff]/g).length,'字'); };
const R_=new Map(H.regions.map(r=>[r.id,r])), full=r=>{const p=[]; for(let q=r;q;q=R_.get(q.parent)) p.unshift(q.name); return p.join(' › ');};
/* 产区：one、known，带上名字和上一级让译者知道在说哪儿 */
const rs=H.regions, cut=(a,n)=>{const l=Math.ceil(a.length/n); return Array.from({length:n},(_,i)=>a.slice(i*l,i*l+l));};
cut(rs,3).forEach((a,i)=>{ const o={}; for(const r of a){ if(r.one) o[r.id+'.one']={zh:r.one,di:full(r)}; if(r.known) o[r.id+'.known']={zh:r.known,di:full(r)}; } W('hong-qu-'+(i+1),o); });
cut(H.wines,3).forEach((a,i)=>{ const o={}; for(const w of a) o[w.id]={zh:w.one,jiu:w.name+' · '+(R_.get(w.reg)?full(R_.get(w.reg)):'')}; W('hong-jiu-'+(i+1),o); });
{ const o={}; for(const [id,v] of Object.entries(H.vint)) for(const y in v.y||{}) if(v.y[y][1]) o[id+'.'+y]={zh:v.y[y][1],di:(R_.get(id)?full(R_.get(id)):v.zh),fen:v.y[y][0]}; W('hong-nian',o); }
{ const o={}; for(const w of H.wines) for(const x of w.fd.split('|')) o[x]=x; W('hong-cai',o); }
{ const o={}; const p=(t,v,c)=>{ if(v&&/[\u3400-\u9fff]/.test(v)&&!(v in o)) o[v]={zh:v,shi:t}; }; for(const w of H.wines){ p('分级、等级（写在酒名下面）',w.cls); p('口味词',null); w.kw.forEach(k=>p('口味词',k)); p('葡萄比例的说明',w.pctv); if(w.now){p('价钱来源的店名',w.now.s);p('价钱的说明',w.now.k);} if(w.dom){p('价钱来源的店名',w.dom.s);p('价钱的说明',w.dom.k);} p('谁说的适饮年份',w.winb); p('名气一栏',w.tier); p('分级',w.lcls); }
  for(const s of Object.values(H.serve)) for(const k in s) p({c:'温度',air:'醒酒',glass:'杯子',keep:'喝不完怎么放'}[k]||'怎么喝',s[k]); for(const r of H.ranks){p('榜单名',r.zh);r.lv.forEach(x=>p('榜单里的级别',x));} const f=(o2)=>{ if(typeof o2==='string') p('怎么看真假',o2); else if(o2&&typeof o2==='object') Object.values(o2).forEach(f); }; f(H.fake); W('hong-ci',o); }
{ const o={}; for(const r of H.regions) o[r.id]={zh:r.zh,name:r.name,di:R_.get(r.parent)?R_.get(r.parent).name:'',lv:r.level}; for(const [id,g] of Object.entries(H.grapes)) o['g:'+id]={zh:g.zh,name:g.name}; W('hong-ming',o); }
{ const o={}; for(const t of Object.keys(H.types)) { const l=H.wines.filter(w=>w.type===t).sort((a,b)=>(a.fm??999)-(b.fm??999)); o[t]={n:l.length,li:l.slice(0,5).map(w=>w.name),lev:l[0]&&l[0].lev}; } writeFileSync(O+'hong-lei.json',JSON.stringify(o,null,0).replace(/\},"/g,'},\n"')); console.log('类型',Object.keys(o).length); }

import fs from 'fs';
const a=JSON.parse(fs.readFileSync(new URL('./all.json',import.meta.url),'utf8'));
const c=(f)=>{const m={};for(const x of a){for(const k of [].concat(f(x.t)).filter(Boolean)){m[k]=(m[k]||0)+1}}return Object.entries(m).sort((p,q)=>q[1]-p[1])};
const w=t=>t.replace(/~/g,' ').split(/\s+/);
console.log('总数',a.length);
console.log('头一个词',c(t=>w(t)[0]).filter(x=>x[1]>=6).map(x=>x.join(' ')).join(' | '));
console.log('头两个词',c(t=>w(t).slice(0,2).join(' ')).filter(x=>x[1]>=5).map(x=>x.join(' ')).join(' | '));
console.log('头三个词',c(t=>w(t).slice(0,3).join(' ')).filter(x=>x[1]>=4).map(x=>x.join(' ')).join(' | '));
for(const n of [3,4,5]){console.log(n+'词串',c(t=>{const v=w(t.toLowerCase());const r=new Set();for(let i=0;i+n<=v.length;i++)r.add(v.slice(i,i+n).join(' '));return [...r]}).filter(x=>x[1]>=(n===3?9:n===4?5:3)).slice(0,120).map(x=>x.join(' ')).join(' | '))}

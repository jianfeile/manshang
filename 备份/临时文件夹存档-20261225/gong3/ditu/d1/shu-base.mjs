/* 数一份底图里有多少圈、多少点、各档多少：node shu-base.mjs <base.js 或 base.json> */
import { readFileSync } from 'fs'; const AB='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
export const dec=(s,q)=>{let i=0,x=0,y=0;const o=[],nx=()=>{let v=0,m=1,c;do{c=AB.indexOf(s[i++]);v+=(c&31)*m;m*=32;}while(c&32);return v;},z=v=>v%2?-(v+1)/2:v/2;while(i<s.length){const a=nx(),f=a%8;x+=z((a-f)/8);y+=z(nx());o.push([x/q,y/q,f&1,f>>1]);}return o;};
export function load(f){ let t=readFileSync(f,'utf8'); if(t.startsWith('HONG')){ const out=[]; const HONG={geo:(k,d)=>out.push([k,d])}; new Function('HONG',t)(HONG); return out; } return [['json',JSON.parse(t)]]; }
if (process.argv[1].endsWith('shu-base.mjs')) for(const [k,d] of load(process.argv[2])){ const n={圈:0,点:0,l0:0,l1:0,l2:0,不描:0}, c=(a)=>{ for(const s of a){ const p=dec(s,d.q); n.圈++; n.点+=p.length; for(const x of p){ n['l'+x[3]]++; n.不描+=x[2]; } } }; const S=o=>JSON.stringify(o||0).length;
 for(const g in d.land||{}) c(d.land[g]); console.log(k,'陆',JSON.stringify(n),'字节 陆',S(d.land),'湖',S(d.lakes),(d.lakes||[]).length,'河',S(d.rivers),(d.rivers||[]).length,'城',S(d.cities),(d.cities||[]).length,'形',S(d.shapes),Object.keys(d.shapes||{}).length);
 const m={圈:0,点:0,l0:0,l1:0,l2:0}; for(const [r,s] of d.rivers||[]){ const p=dec(s,d.q); m.圈++; m.点+=p.length; for(const x of p) m['l'+x[3]]++; } console.log('  河',JSON.stringify(m)); }

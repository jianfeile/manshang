import fs from 'fs';
const a=JSON.parse(fs.readFileSync(new URL('./all.json',import.meta.url),'utf8'));
const m={};
for(const x of a){for(const s of x.t.split(/(?<=[.?!])\s+/)){const k=s.toLowerCase().replace(/[^a-z0-9 ]/g,'').trim();if(k.length<14)continue;(m[k]=m[k]||[]).push(x.b+':'+x.k)}}
for(const [k,v] of Object.entries(m))if(v.length>1)console.log(v.length+' | '+k+' | '+v.join(' '));

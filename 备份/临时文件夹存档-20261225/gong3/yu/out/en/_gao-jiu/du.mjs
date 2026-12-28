import fs from 'fs';
const a=JSON.parse(fs.readFileSync(new URL('./all.json',import.meta.url),'utf8'));
const [b,f,t]=process.argv.slice(2).map(Number);
const s=a.filter(x=>String(x.b)===String(b));
let i=0;
const all={};
for(const x of s){i++; if(i>=f&&i<=t) console.log(i+'|'+x.k.replace(/^w-/,'')+'|'+x.t)}

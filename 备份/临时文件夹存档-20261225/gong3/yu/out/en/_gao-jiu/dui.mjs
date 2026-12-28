import fs from 'fs';
const a=JSON.parse(fs.readFileSync(new URL('./all.json',import.meta.url),'utf8'));
const [b,f,t]=process.argv.slice(2).map(Number);
let i=0;
for(const x of a){if(String(x.b)!==String(b))continue;i++; if(i>=f&&i<=t) console.log(i+'|'+x.k.replace(/^w-/,'')+'|'+x.z+'|'+x.t)}

import fs from 'fs';
const a=JSON.parse(fs.readFileSync(new URL('./all.json',import.meta.url),'utf8'));
const re=new RegExp(process.argv[2],process.argv[3]||'');
const i={};let n=0;
for(const x of a){i[x.b]=(i[x.b]||0)+1;if(re.test(x.t)){n++;const h=(x.z.match(/\p{Script=Han}/gu)||[]).length;console.log(x.b+':'+i[x.b]+'|'+x.k+'|≤'+Math.min(165,Math.floor(h*4.6))+'|'+x.z+'|'+x.t)}}
console.log(n);

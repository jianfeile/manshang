import fs from 'fs';
const a=JSON.parse(fs.readFileSync(new URL('./all.json',import.meta.url),'utf8'));
const g='Pinot Noir|Cabernet Sauvignon|Cabernet Franc|Cabernet|Syrah|Shiraz|Merlot|Malbec|Marselan|Zinfandel|Garnacha|Grenache|Tempranillo|Sangiovese|Nebbiolo|Barolo|Barbaresco|Brunello|Chianti|Chianti Classico|Rioja|Red|Everyday red|Blaufränkisch|Carmenère|Gamay|Châteauneuf|Carignan|Carignan|Barbera|Amarone|Aglianico|Negroamaro|Primitivo|Reserva|Riserva';
const re=new RegExp('^((?:Old-vine|Pure|All|Good-value|Affordable|Everyday|Dry|Light|Dense|Pale|Young-vine|Organic|Single-vineyard|Australian|Chilean|Argentine|Californian|Napa|Mid-range|Mid-priced|Village|Premier cru|Grand cru|Black-cherry|Mountain|Starter|Supermarket|A light|A dense|An everyday|An Ontario|Low-priced|Inexpensive|Posh|Cool-climate|Barossa|McLaren Vale)?\\s*)?('+g+')\\b[^.]*?(from|grown|off|of the)\\b','');
const m={};let n=0;
for(const x of a){const r=x.t.match(re);if(r){n++;m[x.b]=(m[x.b]||0)+1;}}
console.log(n,m);
const w={};
for(const x of a){for(const t of ['An old','old ','a little','a bit','a touch','Under €','Just over','A little over','soft','ready','round','rich','thick','tannic','no need','easy','light','You ','you’ll','wait','everyday','starter','entry','big name','French supermarkets','well-known','famous','known for','fresh','plenty of','lots of','a lot of','hint','whiff','inexpensive','affordable','good-value','low-priced','lower-priced','gentle','smoke','smells of','as you’d','This is the','this is the','Here’s','here’s','“']){if(x.t.toLowerCase().includes(t.toLowerCase()))w[t]=(w[t]||0)+1}}
console.log(w);
if(process.argv[2]){let i={};for(const x of a){i[x.b]=(i[x.b]||0)+1;if(String(x.b)===process.argv[2]&&re.test(x.t)){const h=(x.z.match(/\p{Script=Han}/gu)||[]).length;console.log(i[x.b]+'|'+x.k+'|≤'+Math.min(165,Math.floor(h*4.6))+'|'+x.z+'|'+x.t)}}}

/* 名字普查：node pu.mjs <副本名> <宽x高[t]>
   每个底下还有产区的地方都进去一次，数一数“有酒、在画面里、却没写名字”的有几个；
   再把记住的位置打乱几次，看同一个画面最多能写下几个。 */
import { ui } from '../../../../../最终方案/工具/逐瓶复查/公用.mjs';
const [, , dir = 'hong', sz = '386x492t', only = ''] = process.argv, t = sz.endsWith('t'), [w, h] = sz.replace('t', '').split('x').map(Number);
const PRE = `const z=1;const w8=t=>new Promise(r=>setTimeout(r,t));const V=MAP.V,G=MAP.G;
const wipe=()=>{for(const n of G.nodes.values()){delete n.lt;delete n.ld;}};
const want=id=>{const L=id?(G.kids.get(id)||[]):[...G.nodes.values()].filter(n=>n.level===1);const o=[];for(const n of L){if(!n.count||!n.c)continue;const g=MAP.geoOf(n.at||n.c),p=MAP.place(g[0],g[1]);if(p[2]>.12&&p[0]>6&&p[0]<V.w-6&&p[1]>6&&p[1]<V.h-6)o.push(n.id);}return o;};
const got=()=>new Set(MAP.hits.filter(h=>h.w).map(h=>h.id));
const miss=id=>{const g=got();return want(id).filter(k=>!g.has(k));};
let sd=7;const rnd=()=>{sd=(sd*1103515245+12345)%2147483648;return sd/2147483648;};
const mess=()=>{for(const n of G.nodes.values()){if(rnd()<.6)n.lt=Math.floor(rnd()*4);else delete n.lt;if(rnd()<.6)n.ld=Math.floor(rnd()*96);else delete n.ld;}};`;
const list = await ui({ w, h, mobile: t, dpr: 1, url: `/dev/out/${dir}/index.html`, timeout: 60000, steps: [{ wait: 2600 }, { ev: `return ['',...[...MAP.G.kids.entries()].filter(([k,v])=>k&&v.filter(n=>n.count).length>1).map(([k])=>k)]` }] });
let ids = list.out[1].ev; if (only) ids = ids.filter(x => only.split(',').includes(x)); console.log(sz, '要看', ids.length, '个地方');
const N = 14, tot = { want: 0, first: 0, best: 0, worst: 0, places: 0 }, bad = [];
for (let i = 0; i < ids.length; i += N * 6) {
  const part = ids.slice(i, i + N * 6), steps = [{ wait: 2600 }, { ev: 'localStorage.clear(),1' }];
  for (let j = 0; j < part.length; j += N) steps.push({ ev: PRE + `const R=[];for(const id of ${JSON.stringify(part.slice(j, j + N))}){wipe();APP.go(id,{now:true,force:true});await w8(620);for(let i=0;i<30&&MAP.busy;i++)await w8(60);wipe();MAP.draw();const W=want(id),a=miss(id);let lo=a.length,hi=a.length;for(let k=0;k<14;k++){mess();MAP.draw();const m=miss(id).length;lo=Math.min(lo,m);hi=Math.max(hi,m);}wipe();MAP.draw();R.push([id,W.length,a,lo,hi]);}return R` });
  const r = await ui({ w, h, mobile: t, dpr: 1, url: `/dev/out/${dir}/index.html`, timeout: 270000, steps });
  for (const o of r.out.slice(2)) { if (!Array.isArray(o.ev)) { console.log('★没跑成', JSON.stringify(o).slice(0, 260)); continue; } for (const [id, n, a, lo, hi] of o.ev) { tot.places++; tot.want += n; tot.first += a.length; tot.best += lo; tot.worst += hi; if (a.length || hi) bad.push([id || '世界', n, a.length, lo, hi, a.join(' ')]); } }
}
console.log('一共该写', tot.want, '个名字；头一次进去少', tot.first, '；打乱以后最好少', tot.best, '，最差少', tot.worst, '；看了', tot.places, '个地方');
bad.sort((a, b) => b[2] - a[2] || b[4] - a[4]); for (const b of bad.slice(0, 30)) console.log(' ', b.join(' | ').slice(0, 260));

const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../..'), _CAO = _lu('../../../../../备份/临时文件夹存档-20261225');
// 盖着盖时，新加的玻璃从任何角度会不会露出来：只读
import { readFileSync, readdirSync } from 'node:fs'; import vm from 'node:vm';
const ROOT=(_BAO + '/'), load=b=>{const c=vm.createContext({});c.window=c;vm.runInContext(readFileSync(ROOT+'bot/js/bottle.js','utf8'),c);for(const f of readdirSync(ROOT+b).filter(f=>f.endsWith('.js')))vm.runInContext(readFileSync(ROOT+b+f,'utf8'),c);return c.BOT.DEF};
const N=load('bot/js/b/'),O=load('备份/接手前-20261223/bot/js/b/'),ids='svermouth bianco dvermouth oloroso px marsala port cocchi quinq kijoshu yuzusake prosecco champagne montenegro beet'.split(' ');
const rng=q=>{const y=q.at?q.at[1]:0;if(q.body){const ys=q.body.map(p=>p[0]+y);return[Math.min(...ys),Math.max(...ys)]}if(q.torus)return[y-q.torus[1],y+q.torus[1]];if(q.ball){const r=Array.isArray(q.ball)?q.ball[1]:q.ball;return[y-r,y+r]}if(q.box)return[y-q.box[1]/2,y+q.box[1]/2];return[y,y]};
const rAt=(B,y)=>{let m=null;for(let k=1;k<B.length;k++){const a=B[k-1],c=B[k],lo=Math.min(a[0],c[0]),hi=Math.max(a[0],c[0]);if(y<lo||y>hi)continue;const v=hi-lo<1e-9?Math.max(a[1],c[1]):a[1]+(c[1]-a[1])*(y-a[0])/(c[0]-a[0]);if(m==null||v>m)m=v}return m};
for(const id of ids){const n=N[id],o=O[id],caps=(n.cap||[]).filter(q=>q.body),parts=(n.parts||[]).filter(q=>q.body),oy=Math.max(...o.body.map(p=>p[0]));
  // 第一处不同的高度
  let y0=null;for(let y=Math.min(...n.body.map(p=>p[0]));y<=Math.max(...n.body.map(p=>p[0]))+1e-9;y+=.01){const a=rAt(n.body,y),b=rAt(o.body,y);if(a==null)continue;if(b==null||Math.abs(a-b)>1e-6){y0=y;break}}
  const capR=caps.map(c=>({r:rng(c),base:c.base!==false,mat:c.mat||'',cut:c.cut||c.hole||''})),capLo=Math.min(...capR.map(c=>c.r[0])),partR=parts.map(p=>({r:rng(p),base:p.base,mat:p.mat||''}));
  const bandTop=Math.max(...partR.map(p=>p.r[1]),-1),labs=(n.labels||[]).filter(l=>l.y1>y0-.2).map(l=>`${l.art}[${l.y0}–${l.y1}]${l.cap?'盖上':''}`);
  // 新玻璃里，低于盖底的一段，有没有颈套盖着
  let bare=[];for(let y=y0;y<capLo-1e-9;y+=.01){const g=rAt(n.body,y);const cov=parts.some(p=>{const q=p.body.map(b=>[b[0]+(p.at?p.at[1]:0),b[1]]),r=rAt(q,y);return r!=null&&r>=g-1e-9});if(!cov)bare.push(+y.toFixed(2))}
  console.log(id.padEnd(11),'旧口顶',oy,'从',y0.toFixed(2),'起和旧的不同；盖底',capLo,'盖底封着',capR.map(c=>c.base?'是':'否').join(),'材质',capR.map(c=>c.mat).join('/'),'颈套顶',bandTop,'盖底以下没遮住的新玻璃',bare.length?`${bare[0]}–${bare.at(-1)}（${(bare.length*.01).toFixed(2)} 厘米）旧半径 ${rAt(o.body,bare[0])} 新半径 ${rAt(n.body,bare[0])}`:'没有',labs.join(' '))}

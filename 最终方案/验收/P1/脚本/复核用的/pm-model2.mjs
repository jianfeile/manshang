const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../..'), _CAO = _lu('../../../../../备份/临时文件夹存档-20261225');
// 只读：把 bottle.js、瓶型数据、glass.js 读进内存，按 app.js 的摆位和 engine.js 的投影，算手机上每张酒标还剩多少在屏幕里
import { readFileSync } from 'node:fs'; import vm from 'node:vm';
const ROOT=(_BAO + '/');
function load(dir){ const c=vm.createContext({console,Math}); c.window=c; let s=readFileSync(dir+'js/bottle.js','utf8'); const k=s.lastIndexOf('return { add, alias,'); if(k<0) throw 'x'; s=s.slice(0,k)+'window.__I={rings,table,patch,SEC,setK(q){K=q}}; '+s.slice(k); vm.runInContext(s,c); for(const f of ['wn','lq2','jc']) vm.runInContext(readFileSync(dir+'js/b/'+f+'.js','utf8'),c); c.__I.setK({mesh:(p,n,t,x)=>({p,n,t,x})}); return c; }
const NEW=load(ROOT+'bot/'), OLD=load(ROOT+'备份/接手前-20261223/bot/');
const gc=vm.createContext({console,Math}); gc.window=gc; vm.runInContext(readFileSync(ROOT+'bot/js/glass.js','utf8'),gc); const GL=gc.GLASS;
const W=390,H=844,FL=1/Math.tan(12*Math.PI/180);
const clamp=(x,a,b)=>x<a?a:x>b?b:x;
const cup={svermouth:'rocks',prosecco:'flute',champagne:'flute'};
const meas={rocks:[[306,166],[218,238]],beaker:[[285,103],[214,162]],flute:[[264,54],[209,98]]};
function view(g){ const hw=g.rmax*2*1.62*H/W; const k=meas[g.id]; // 先按宽度，再看高度；bottom 用实测瓶口反推
  let best=null; for(const bottom of [...Array(400)].map((_,i)=>600+i*.25)){ const hv=Math.max((g.H+5.6)*H/(bottom-54),hw); const f=(x,y)=>[W/2+x*H/hv,bottom-y*H/hv]; const a=f(3.4,g.H+3.4+2.2),b=f(.7,g.H+3.4); const e=Math.hypot(a[0]-k[0][0],a[1]-k[0][1])+Math.hypot(b[0]-k[1][0],b[1]-k[1][1]); if(!best||e<best.e) best={e,hv,bottom}; } return best; }
const trs=(p,r,s)=>{const [a,b,c]=r,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),cc=Math.cos(c),sc=Math.sin(c);return [cc*cb*s,sc*cb*s,-sb*s,0,(cc*sb*sa-sc*ca)*s,(sc*sb*sa+cc*ca)*s,cb*sa*s,0,(cc*sb*ca+sc*sa)*s,(sc*sb*ca-cc*sa)*s,cb*ca*s,0,p[0],p[1],p[2],1];};
const mul=(a,b)=>{const o=Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o;};
const ap=(M,v)=>[0,1,2].map(r=>M[r]*v[0]+M[4+r]*v[1]+M[8+r]*v[2]+M[12+r]);
const rot=(M,v)=>[0,1,2].map(r=>M[r]*v[0]+M[4+r]*v[1]+M[8+r]*v[2]);
// “声音开”按钮：图上量到 x 307–380、y 12–56，圆角 22
const under=(x,y)=>{ if(x<307||x>380||y<12||y>56) return false; const cx=clamp(x,329,358); return Math.hypot(x-cx,y-34)<=22; };
export function run(ctx,id,pose){ const d=ctx.BOT.DEF[id],I=ctx.__I,g=GL[cup[id]||'beaker'],v=view(g); const m=Math.max(...d.body.map(p=>p[0])),sc=clamp(12.2/m,.44,.8)*1.12; const top=g.H+3.4,B=pose==='press'?[.7,top,2.2]:[3.4,top+2.2,1.6]; const a=B[2]; const M=mul(trs([B[0]+Math.sin(a)*m*sc,B[1]-Math.cos(a)*m*sc,0],[0,0,a],sc),trs([0,0,0],[0,-.35,0],1));
  const dist=v.hv*FL/2,mid=g.H*.5,camY=mid+dist*.075,sx=0,cy=1-2*v.bottom/H,sy=cy-FL*(0-camY)/dist,A=FL/(W/H); const proj=p=>{const z=dist-p[2];return [((p[0])*A/z+sx+1)/2*W,(1-((p[1]-camY)*FL/z+sy))/2*H];}; const cam=[0,camY,dist];
  const sec=I.SEC(d.sec),R=I.rings(d.body,sec,{heel:d.heel??.5,top:'lip'}),T=I.table(R); const out={mouth:proj(ap(M,[0,m,0])).map(x=>+x.toFixed(1)),scale:+sc.toFixed(4),labels:[]};
  // 瓶口外缘的屏幕范围：瓶口顶往下到颈套顶（或盖底）
  const ys=[];for(let y=m-1;y<=m;y+=.1)for(let i=0;i<48;i++){const r=T.at(Math.min(y,m-.02));const t=i/48*2*Math.PI;ys.push(proj(ap(M,[Math.sin(t)*r[0],y,Math.cos(t)*r[1]])));} out.box=[Math.min(...ys.map(q=>q[0])),Math.min(...ys.map(q=>q[1])),Math.max(...ys.map(q=>q[0])),Math.max(...ys.map(q=>q[1]))].map(x=>+x.toFixed(0));
  for(const q of d.labels){ if(q.th) continue; const P=I.patch(q,T,sec); let all=0,on=0,free=0,px=0,pxf=0; const tri=P.x; for(let i=0;i<tri.length;i+=3){ const id3=[tri[i],tri[i+1],tri[i+2]]; const p=id3.map(k=>ap(M,[P.p[k*3],P.p[k*3+1],P.p[k*3+2]])),n=id3.map(k=>rot(M,[P.n[k*3],P.n[k*3+1],P.n[k*3+2]])); const c=[0,1,2].map(j=>(p[0][j]+p[1][j]+p[2][j])/3),nn=[0,1,2].map(j=>(n[0][j]+n[1][j]+n[2][j])/3); const vis=nn[0]*(cam[0]-c[0])+nn[1]*(cam[1]-c[1])+nn[2]*(cam[2]-c[2])>0; const u=[p[1][0]-p[0][0],p[1][1]-p[0][1],p[1][2]-p[0][2]],w=[p[2][0]-p[0][0],p[2][1]-p[0][1],p[2][2]-p[0][2]]; const ar=Math.hypot(u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0])/2; const s=p.map(proj),pa=Math.abs((s[1][0]-s[0][0])*(s[2][1]-s[0][1])-(s[1][1]-s[0][1])*(s[2][0]-s[0][0]))/2; const x=(s[0][0]+s[1][0]+s[2][0])/3,y=(s[0][1]+s[1][1]+s[2][1])/3; const uv=id3.map(k=>[P.t[k*2],P.t[k*2+1]]); const uu=(uv[0][0]+uv[1][0]+uv[2][0])/3,vv=(uv[0][1]+uv[1][1]+uv[2][1])/3; if(/disc|cocchi-main/.test(q.art)&&Math.hypot(uu-.5,vv-.5)>.5) continue; if(!vis) continue; all+=pa; if(x>=0&&x<=W&&y>=0&&y<=H){on+=pa; if(!under(x,y)) free+=pa;} }
    out.labels.push({art:q.art,mat:q.mat||'paper',on:+(on/all*100).toFixed(0),free:+(free/all*100).toFixed(0)}); }
  return out; }
const ids=['svermouth','bianco','dvermouth','oloroso','px','marsala','port','cocchi','quinq','kijoshu','yuzusake','prosecco','champagne','montenegro','beet'];
for(const g of ['rocks','beaker','flute']){const v=view(GL[g]);console.log(g,'H',GL[g].H,'rmax',GL[g].rmax.toFixed(3),'hv',v.hv.toFixed(3),'bottom',v.bottom,'拟合误差',v.e.toFixed(2));}
for(const pose of ['press','idle']){ console.log('=== '+(pose==='press'?'按住倒':'没按（瓶子停在旁边）')); for(const id of ids){ const o=run(OLD,id,pose),n=run(NEW,id,pose); console.log(id.padEnd(11),'瓶口',n.mouth.join(','),'瓶口1厘米范围',n.box.join(','),'|',n.labels.map((l,i)=>`${l.art}[${l.mat}] 在屏内 ${o.labels[i].on}%→${l.on}% 不被按钮挡 ${o.labels[i].free}%→${l.free}%`).join('；')); } }

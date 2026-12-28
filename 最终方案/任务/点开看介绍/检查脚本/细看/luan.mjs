// 随机乱点，每一步核对开着哪几层、记到第几格。用法: JIE=<副本> node luan.mjs [种子] [几段，每段约 22 下]
import { ui } from '../../../../工具/逐瓶复查/公用.mjs';
const D = process.env.JIE || 'jie', seed = +(process.argv[2] || 1), parts = +(process.argv[3] || 5), wide = process.env.WIDE;
const JS = `const $=i=>document.getElementById(i), W=ms=>new Promise(r=>setTimeout(r,ms)), S=window.__S=window.__S||{st:[],r:${seed}*7919+13,log:[],n:0,cnt:{}}; const rnd=()=>{S.r=(S.r*1103515245+12345)&0x7fffffff; return S.r/0x7fffffff;}, pick=l=>l[Math.floor(rnd()*l.length)], st=S.st, bad=[];
const vis=x=>x&&!x.disabled&&x.getClientRects().length, all=s=>[...document.querySelectorAll(s)].filter(vis), top=()=>st[st.length-1], pk=()=>$('pk').open?$('kName').textContent:'', dl=()=>$('dlg').open?($('dT')||{textContent:'?'}).textContent:'';
const toHome=async()=>{ st.length=0; history.back(); await W(1500); };
const act=async()=>{ const t=top(), o=[]; const go=(n,f,w=3)=>{ for(let i=0;i<w;i++) o.push([n,f]); };
  if(!t){ S.y=null;
    go('首页配方',async()=>{ scrollTo(0,0); await W(150); S.y=[scrollY,cur()]; $('iRec').click(); await W(500); st.push({r:dl()}); });
    go('酒柜点一瓶',async()=>{ $('tabB').click(); await W(300); const c=pick([...document.querySelectorAll('#grid .card')]); c.scrollIntoView({block:'center',behavior:'instant'}); await W(150); S.y=[scrollY,'B']; const n=c.querySelector('h3').textContent; c.click(); await W(900); st.push({a:n,b:1}); },5);
    go('酒单点一杯',async()=>{ $('tabA').click(); await W(400); const c=pick([...document.querySelectorAll('#grid .card')]); c.scrollIntoView({block:'center',behavior:'instant'}); await W(150); S.y=[scrollY,'A']; const n=c.querySelector('h3').textContent; c.click(); await W(900); st.push({a:n}); });
    go('写配方',async()=>{ $('write').click(); await W(400); st.push({r:'写一份配方',w:1}); S.y=null; },1);
    go('自由调再回来',async()=>{ $('goFree').click(); await W(2200); if($('home').hidden!==true) bad.push('没进吧台'); await toHome(); },1);
  } else {
    const pop=async(n,how)=>{ how(); await W(1150); st.length-=n; };
    if(t.a){ go('叉',()=>pop(1,()=>$('kX').click())); go('下一样',async()=>{ const b=pick(all('#kPrev,#kNext')); b.click(); await W(500); t.a=pk(); if(st.length<2) S.y=null; }); go('按 Esc',()=>pop(1,()=>$('pk').close()),1);
      if(t.b){ const l=all('#kMore [data-d].sub'), g=all('#kMore [data-g]'); if(l.length) go('单子里开配方',async()=>{ const b=pick(l), n=b.parentNode.querySelector('b').textContent; b.click(); await W(500); st.push({r:n}); },6); if(g.length) go('接着看',async()=>{ const b=pick(g), n=b.querySelector('b').textContent; b.click(); await W(700); t.a=n; if(st.length<2) S.y=null; },2); go('家里有',async()=>{ $('kGo').click(); await W(250); },1); if(vis($('kRec'))) go('倒一杯试试',async()=>{ $('kRec').click(); await W(2300); if($('home').hidden!==true) bad.push('没进吧台'); await toHome(); },1); const c=all('#kMore [data-c],#kMore [data-x],#kMore [data-sw],#kMore [data-j],#kMore [data-v]'); if(c.length) go('点里头的',async()=>{ pick(c).click(); await W(350); }); }
      else { go('看配方',async()=>{ $('kRec').click(); await W(500); st.push({r:t.a}); },6); go('上手调',async()=>{ $('kGo').click(); await W(2300); if($('home').hidden!==true) bad.push('没进吧台'); await toHome(); },1); }
    } else { go('配方叉',()=>pop(1,()=>$('dX').click())); 
      if(!t.w){ const w=all('#dBody .who'), k=all('#dBody [data-kin]'); if(w.length&&st.length<7) go('点原料名',async()=>{ const b=pick(w), n=b.textContent; b.click(); await W(1100); st.push({a:n,b:1}); },7); if(k.length) go('相近的酒',async()=>{ const b=pick(k), n=b.textContent; b.click(); await W(350); t.r=n; }); go('上手调',async()=>{ $('dGo').click(); await W(2500); if($('home').hidden!==true) bad.push('没进吧台'); await toHome(); },1); go('换单位',async()=>{ pick(all('#dBody [data-u]')).click(); await W(200); },1); } }
    go('往回划',()=>pop(1,()=>history.back()),4); if(st.length>1){ const n=2+Math.floor(rnd()*(st.length-1)); go('一下退 '+n+' 格',()=>pop(n,()=>history.go(-n)),1); }
  }
  const [n,f]=pick(o); S.log.push(n); S.cnt[n.replace(/ \\d+ /,'几')]=(S.cnt[n.replace(/ \\d+ /,'几')]||0)+1; await f(); return n; };
const cur=()=>['A','M','B'].find(k=>$('tab'+k).getAttribute('aria-pressed')==='true');
const chk=n=>{ const t=top(), u=st[st.length-2], wd=t&&t.r||'', wp=t?t.a||(u&&u.a)||'':'', d=typeof history.state==='number'?history.state:0, e=[]; if(dl()!==wd) e.push('配方该是“'+wd+'”，是“'+dl()+'”'); if(pk()!==wp) e.push('介绍该是“'+wp+'”，是“'+pk()+'”'); if(d!==st.length) e.push('该记到 '+st.length+'，记到 '+d); if($('home').hidden) e.push('还在吧台'); if(!st.length&&S.y){ if(Math.abs(scrollY-S.y[0])>60) e.push('滚到 '+Math.round(scrollY)+' 该在 '+Math.round(S.y[0])); if(cur()!==S.y[1]) e.push('标签 '+cur()+' 该是 '+S.y[1]); } if(!t||t.a||st.some(x=>x.a)){ if(wp&&!WALL.peek.on) e.push('柜子没拿近'); } if(!wp&&WALL.peek.on) e.push('柜子还拿近着'); if(e.length) bad.push('第 '+S.n+' 下（'+S.log.slice(-6).join(' → ')+'）：'+e.join('；')); };
const t0=performance.now(); while(performance.now()-t0<33000&&!bad.length){ S.n++; const n=await act(); chk(n); } return {bad,n:S.n,st:st.map(x=>x.a||x.r),cnt:S.cnt,len:history.length};`;
const r = await ui({ ...(wide ? { w: 1280, h: 800, mobile: false } : { w: 390, h: 760, mobile: true }), dpr: 1, url: `/dev/out/${D}/index.html`, timeout: 275000, steps: [{ ev: `const z=1; localStorage.clear(); localStorage.setItem('ms.peek','1'); return 1` }, { goto: `/dev/out/${D}/index.html` }, { wait: 1500 }, ...Array.from({ length: parts }, () => ({ ev: JS }))] });
let ok = true, last = null; for (const x of r.out || []) { if (x && x.error) { ok = false; console.log('出错', JSON.stringify(x.error).slice(0, 400)); } if (x && x.ev && x.ev.bad) { last = x.ev; if (x.ev.bad.length) { ok = false; console.log('不对', x.ev.bad.join('\n')); break; } } }
if (r.error || (r.logs || []).length) { ok = false; console.log('报错', r.error || '', JSON.stringify(r.logs).slice(0, 600)); }
console.log(`种子 ${seed}${wide ? ' 电脑' : ' 手机'}：点了 ${last ? last.n : 0} 下，${ok ? '全对' : '有不对'}`, last ? JSON.stringify(last.cnt) : ''); process.exitCode = ok ? 0 : 1;

// 公用：看现在开着哪几层、第几格、滚到哪；一步步走、一步步核对
// 自己用的：每走一步读出 开着哪几层、标题、history.state、滚动、标签、筛选、地址栏，和要的比
import { ui } from '../../../../工具/逐瓶复查/公用.mjs';
export const D = process.env.JIE || 'jie', BASE = `/dev/out/${D}/`;
const LIB = `const z0=1; if(!window.K){ const $=i=>document.getElementById(i), W=ms=>new Promise(r=>setTimeout(r,ms)); window.__push=[]; window.__pop=[]; window.__go=[]; window.__click=0;
 addEventListener('click',()=>{window.__click=performance.now()},true); addEventListener('popstate',()=>{window.__pop.push([Math.round(performance.now()),history.state])},true);
 const p=history.pushState.bind(history); history.pushState=(...a)=>{window.__push.push([a[0],Math.round(performance.now()-window.__click)]); return p(...a)}; const g=history.go.bind(history); history.go=n=>{window.__go.push([Math.round(performance.now()),n]); return g(n)};
 window.K={ $, W,
 see(){ return { bar:$('home').hidden, pk:$('pk').open?$('kName').textContent:'', dlg:$('dlg').open?($('dT')||{textContent:'?'}).textContent:'', deep:history.state===null?0:history.state, tab:['A','M','B'].find(k=>$('tab'+k).getAttribute('aria-pressed')==='true'), y:Math.round(scrollY), kind:(document.querySelector('#fKind [aria-pressed=true]')||{textContent:'-'}).textContent, hash:decodeURIComponent(location.hash), q:location.search, len:history.length, roll:$('pk').open?Math.round($('kRoll').scrollTop):0, ds:$('dlg').open?Math.round($('dlg').scrollTop):0, cards:document.querySelectorAll('#grid .card').length, card0:(document.querySelector('#grid .card h3')||{textContent:''}).textContent, peek:WALL.peek.on, sr:history.scrollRestoration, top:(()=>{ const e=document.elementFromPoint(innerWidth/2,innerHeight*.55); const d=e&&e.closest('dialog'); return d?d.id:e?(e.closest('#bar')?'bar':'home'):'' })() } },
 hang(ms){ const t=performance.now(); while(performance.now()-t<ms); return Math.round(performance.now()-t) },
 el(s){ if(s[0]==='='){ const [q,t]=s.slice(1).split('|'); return [...document.querySelectorAll(q)].find(x=>x.textContent.trim()===t&&x.getClientRects().length); } return document.querySelector(s); },
 at(s){ const e=K.el(s); if(!e) return null; const m=()=>{ const r=e.getBoundingClientRect(); if(!r.width) return null; const x=r.x+r.width/2,y=r.y+r.height/2,h=x>0&&y>0&&x<innerWidth&&y<innerHeight?document.elementFromPoint(x,y):null; return {x:Math.round(x),y:Math.round(y),hit:!!h&&(e===h||e.contains(h)),on:h?(h.id||String(h.className)||h.tagName):'屏幕外'}; }; let q=m(); if(q&&!q.hit){ e.scrollIntoView({block:'center',behavior:'instant'}); q=m(); } return q; } }; }`;
export const w = ms => ({ wait: ms });
export const see = (name, want) => ({ see: name, want });
/* 真点：先量位置（要滚就滚），再真的按下松开。'=选择器|字' 是按字找 */
export const tap = (s, ms = 900) => ({ tapsel: s, ms });
export const click = (s, ms = 900) => ({ clicksel: s, ms });
export const esc = (ms = 900) => ({ esc: ms });
export const back = (n = 1, ms = 1100) => ({ back: n, ms });
export const fwd = (n = 1, ms = 1100) => ({ back: -n, ms });
export const js = (code, ms = 0) => ({ js: code, ms });
export const log = code => ({ log: code });
export const shot = n => ({ shot: n });
export const goto = u => ({ goto: BASE + u });
export const mark = { ev: `${LIB}; window.__mark=1; sessionStorage.setItem('ku-q',location.pathname+location.search); return 1` };
function expand(st) {
  const o = [];
  for (const s of [st].flat(9)) {
    if (s.see !== undefined) o.push([{ ev: `${LIB}; return {see:K.see(), mark:window.__mark&&sessionStorage.getItem('ku-q')===location.pathname+location.search?1:0}` }, s]);
    else if (s.tapsel) { const q = JSON.stringify(s.tapsel); o.push([{ ev: `${LIB}; document.querySelectorAll('[data-ku-tap]').forEach(x=>x.removeAttribute('data-ku-tap')); let e=K.el(${q}); if(!e) return null; K.at(${q}); await K.W(140); e=K.el(${q}); const b=K.at(${q}); e.setAttribute('data-ku-tap','1'); return b` }, { chk: s.tapsel }]); o.push([{ tap: '[data-ku-tap]' }, {}]); if (s.ms) o.push([w(s.ms), {}]); }
    else if (s.clicksel) { o.push([{ ev: `${LIB}; const b=K.el(${JSON.stringify(s.clicksel)}); if(!b) return '没有'; b.click(); return 1` }, { chk: s.clicksel }]); if (s.ms) o.push([w(s.ms), {}]); }
    else if (s.esc !== undefined) { o.push([{ key: ['Escape', 'Escape', 27] }, {}]); if (s.esc) o.push([w(s.esc), {}]); }
    else if (s.back !== undefined) { o.push([{ ev: `const z=1; history.go(${-s.back}); return 1` }, {}]); if (s.ms) o.push([w(s.ms), {}]); }
    else if (s.js !== undefined) { o.push([{ ev: `${LIB}; ${s.js}` }, { js: 1 }]); if (s.ms) o.push([w(s.ms), {}]); }
    else if (s.log !== undefined) o.push([{ ev: `${LIB}; ${s.log}` }, { log: 1 }]);
    else o.push([s, {}]);
  }
  return o;
}
export const short = a => `${a.mark ? '' : '【换了页面】'}${a.bar ? '吧台' : '首页'}${a.pk ? ` 介绍“${a.pk}”滚${a.roll}` : ''}${a.dlg ? ` 弹窗“${a.dlg}”滚${a.ds}` : ''} 第${a.deep}格/共${a.len} 标签${a.tab}/${a.kind} 滚到${a.y} 地址“${a.q}${a.hash}” ${a.cards}格头一格${a.card0} 眼前是${a.top}${a.sr === 'manual' ? ' 恢复手动' : ''}`;
export const writer = (url, patch, deep = 0, hash = '') => `const z=1; const page=${JSON.stringify(BASE + url)}; history.replaceState(null,'',page); for(let i=1;i<=${deep};i++) history.pushState(i,'',i===${deep}?page+${JSON.stringify(hash)}:page); const dir=page.split('?')[0].split('#')[0]; const [h,j]=await Promise.all([fetch(dir).then(r=>r.text()),fetch(dir.replace(/[^/]*$/,'')+'js/app.js').then(r=>r.text())]); let p=j; for(const [a,b] of ${JSON.stringify(patch)}){ if(p.split(a).length!==2) throw Error('要换的那句找到 '+(p.split(a).length-1)+' 处：'+a.slice(0,70)); p=p.replace(a,()=>b); } const o=h.replace(/<script src="js\\/app\\.js[^>]*><\\/script>/,()=>'<scr'+'ipt>'+p.replace(/<\\/script/g,'<\\\\/script')+'</scr'+'ipt>'); if(o===h) throw Error('没找到装 app.js 的那一行'); document.open(); document.write(o); document.close(); return 1`;
/* 一单：先清掉存的东西，再存要的，再打开（地址里带 ?k=1，退过头就会落到没有记号的那一页上） */
export async function run(name, { w: W = 390, h: H = 760, mobile = true, dpr = 1, url = 'index.html?k=1', store = {}, timeout = 270000, first = 1500, V = process.env.V, patch = null, deep = 0, hash = '' } = {}, steps) {
  const X = expand(steps), pre = [{ ev: `const z=1; localStorage.clear(); localStorage.setItem('ms.peek','1'); const o=${JSON.stringify(store)}; for(const k in o) localStorage.setItem(k,JSON.stringify(o[k])); return 1` }, ...(patch ? [{ goto: BASE + 'css/style.css' }, { ev: writer(url, patch, deep, hash) }, { wait: first + 1500 }] : [{ goto: BASE + url }, { wait: first }]), mark];
  const t0 = Date.now(), r = await ui({ w: W, h: H, mobile, dpr, url: BASE + 'index.html', timeout, steps: [...pre, ...X.map(x => x[0])] });
  const L = [], bad = [], out = (r.out || []).slice(pre.length), seen = []; const e0 = (r.out || []).slice(0, pre.length).find(x => x && x.error); if (e0) bad.push('开头就出错 ' + e0.error);
  for (let i = 0; i < X.length; i++) {
    const [s, m] = X[i], q = out[i]; if (q === undefined) { bad.push('后面没做：' + JSON.stringify(s).slice(0, 80)); L.push('✗ 后面没做'); break; } if (q && q.error) { bad.push('出错 ' + String(q.error).slice(0, 300)); L.push('✗ 出错 ' + String(q.error).slice(0, 400) + ' 在 ' + JSON.stringify(s).slice(0, 160)); break; }
    const v = q && q.ev;
    if (m.see !== undefined) { const a = { ...v.see, mark: v.mark }; seen.push([m.see, a]); const miss = Object.entries({ mark: 1, ...(m.want || {}) }).filter(([k, x]) => k === 'y' || k === 'roll' || k === 'ds' ? Math.abs(a[k] - x) > 3 : x instanceof RegExp ? !x.test(a[k]) : a[k] !== x); L.push(`${miss.length ? '✗' : '✓'} ${m.see}：${short(a)}${miss.length ? '   【要 ' + miss.map(([k, x]) => k + '=' + (x === '' ? '没有' : x)).join('，') + '】' : ''}`); if (miss.length) bad.push(`${m.see}：${miss.map(([k, x]) => `${k} 要 ${x} 实际 ${a[k]}`).join('；')}`); }
    else if (m.chk) { if (!v || v === '没有') { bad.push('找不到 ' + m.chk); L.push('✗ 找不到 ' + m.chk); } else if (v.hit === false) L.push(`（点 ${m.chk} 时最上面是 ${v.on}）`); }
    else if (m.log) L.push('　 ' + (typeof v === 'string' ? v : JSON.stringify(v)));
    else if (s.shot) L.push('　 图 ' + (q && q.shot));
  }
  const z = (r.logs || []).filter(x => !/fonts\.g|favicon|ERR_|net::/.test(x)); if (r.error || z.length) { bad.push('页面报错'); L.push('✗ 页面报错 ' + (r.error || '') + ' ' + z.join(' | ').slice(0, 900)); }
  console.log(`== ${name}  ${bad.length ? '不对' : '对'}（${Math.round((Date.now() - t0) / 1000)} 秒）`); if (bad.length || V) for (const l of L) console.log('   ' + l); return { ok: !bad.length, L, bad, seen, raw: r };
}
export const yang = id => `#yang [data-id="${id}"]`, who = id => `#dBody [data-who="${id}"]`, rec = id => `#kMore [data-d="${id}"].sub`, card = id => `#grid .card[data-id="${id}"]`;
export const PC = { w: 1280, h: 800, mobile: false }, MB = { w: 390, h: 760, mobile: true };
/* 命令行：node x.mjs 名字的一部分 … 只跑这几条 */
export const pick = (S, a = process.argv.slice(2)) => Object.entries(S).filter(([k]) => !a.length || a.some(x => k.includes(x)));
export async function all(S, o = {}) { let n = 0, g = 0; for (const [k, v] of pick(S)) { n++; const [opt, st] = Array.isArray(v) && v.length === 2 && !Array.isArray(v[0]) && Array.isArray(v[1]) ? v : [{}, v]; g += (await run(k, { ...o, ...opt }, st)).ok; } console.log(`\n${n} 条，${g} 条对`); }
/* 在一个地方连点几下：先在那儿放一个不挡点的小记号，后面几下都照这个坐标点（点到什么算什么） */
export const spot = s => js(`const b=K.at(${JSON.stringify(s)}); if(!b) return '没有'; await K.W(140); const c=K.at(${JSON.stringify(s)}); let d=document.getElementById('ku-dot'); if(!d){ d=document.createElement('i'); d.id='ku-dot'; } document.documentElement.append(d); d.style.cssText='position:fixed;width:2px;height:2px;pointer-events:none;left:'+(c.x-1)+'px;top:'+(c.y-1)+'px'; return 1`);
export const hit = { tap: '#ku-dot' };
export const dbl = (s, gap = 60, ms = 1500, n = 2) => [spot(s), hit, ...Array.from({ length: n - 1 }, () => [w(gap), log(`const d=K.$('ku-dot').getBoundingClientRect(), h=document.elementFromPoint(d.x,d.y), b=h&&h.closest('button,a,input,.card'); return '再点时手指底下是 '+(h?(h.closest('dialog')||{id:'页面'}).id+' 里的 '+(b?(b.id||b.dataset.who||b.dataset.kin||b.dataset.id||b.className||b.tagName)+'“'+b.textContent.trim().slice(0,14)+'”':h.id||h.tagName):'空')`), hit]), w(ms)];

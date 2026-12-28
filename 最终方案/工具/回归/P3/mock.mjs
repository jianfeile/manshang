#!/usr/bin/env node
/* P3.3 的样张：首页页签行放五个、手机顶栏加“入门”，各出几种排法。只在无头浏览器的页面里临时加样式和按钮，不写任何网站文件。
   用法（在交接包根目录跑，渲染服务要开着；要用第二个服务就在前面加 MS_PORT=18792）：
     node 最终方案/工具/回归/P3/mock.mjs            全部
     node 最终方案/工具/回归/P3/mock.mjs 页签        只出页签行（甲 五个一行，乙 横着滑）
     node 最终方案/工具/回归/P3/mock.mjs 顶栏        只出顶栏
   图存在 bot/dev/out/：p3-row5-<宽>-<a|z>.jpg（甲）、p3-slide-<宽>-<a|z>.jpg（乙），a 是选中第一个，z 是选中最后一个；p3-nav-<方案>-<宽>.jpg。
   量到的数打在屏幕上：字号、每个页签的左右、有没有横向滚动条、露出多少。 */
import { request } from 'node:http';
const PORT = +(process.env.MS_PORT || 18790), what = process.argv.slice(2);
const px = process.env.HTTP_PROXY || process.env.http_proxy;
const post = body => new Promise((ok, no) => {
  const data = Buffer.from(JSON.stringify(body)), full = `http://127.0.0.1:${PORT}/ui`, h = { 'content-type': 'application/json', 'content-length': data.length, host: `127.0.0.1:${PORT}` };
  let o = { host: '127.0.0.1', port: PORT, path: '/ui', method: 'POST', headers: h };
  if (px) { const u = new URL(px); o = { host: u.hostname, port: u.port, path: full, method: 'POST', headers: { ...h, ...(u.username ? { 'proxy-authorization': 'Basic ' + Buffer.from(decodeURIComponent(u.username) + ':' + decodeURIComponent(u.password)).toString('base64') } : {}) } }; }
  const r = request(o, s => { const a = []; s.on('data', c => a.push(c)); s.on('end', () => { const t = Buffer.concat(a).toString('utf8'); if (s.statusCode !== 200) return no(Error(`渲染服务回了 ${s.statusCode}：${t.slice(0, 200)}`)); try { ok(JSON.parse(t)); } catch { no(Error('渲染服务回的不是 JSON：' + t.slice(0, 200))); } }); });
  r.on('error', e => no(Error(`连不上渲染服务 ${PORT}：${e.message}`))); r.end(data);
});

/* 两个多出来的页签。名字只是样张用 */
const ADD = `for (const [id, zh] of [['W', '红酒'], ['J', '白酒']]) { const b = document.createElement('button'); b.id = 'tab' + id; b.type = 'button'; b.textContent = zh; b.setAttribute('aria-pressed', 'false'); document.getElementById('lTitle').append(b); }`;
const CSS = {
  row5: `@media(max-width:619px){#lTitle{flex-wrap:nowrap;font-size:min(clamp(27px,8.4vw,36px),calc((100vw - 48px)/12.9))}#lTitle button{flex:none;white-space:nowrap}}`,
  slide: `#lTitle{flex:0 0 calc(100% + var(--l) + var(--r));flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;overscroll-behavior-x:contain;margin:0 calc(var(--r)*-1) 0 calc(var(--l)*-1);padding:0 var(--r) 0 var(--l)}#lTitle::-webkit-scrollbar{display:none}#lTitle button{flex:none;white-space:nowrap}#lTitle button:focus-visible{outline-offset:-3px}
#lTitle.r{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 44px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 44px),transparent)}#lTitle.l{-webkit-mask-image:linear-gradient(270deg,#000 calc(100% - 44px),transparent);mask-image:linear-gradient(270deg,#000 calc(100% - 44px),transparent)}`,
};
const setup = (k, last, short) => `(()=>{const s=document.createElement('style');s.textContent=${JSON.stringify(CSS[k])};document.head.append(s);${ADD}
  ${short ? `document.getElementById('tabB').textContent='酒柜';` : ''}
  const T=document.getElementById('lTitle'),B=[...T.querySelectorAll('button')];B.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===${last ? 'B.length-1' : '0'})));
  ${last ? `document.getElementById('lCount').textContent='（示意：这里写这一栏有多少款）';` : ''}
  ${k === 'slide' ? `T.scrollLeft=${last ? '9999' : '0'};T.classList.add('${last ? 'l' : 'r'}');` : ''}
  document.querySelector('.lhead').scrollIntoView({behavior:'instant'});return 1})()`;
const measure = `(()=>{const T=document.getElementById('lTitle'),r=T.getBoundingClientRect();return JSON.stringify({字号:+parseFloat(getComputedStyle(T).fontSize).toFixed(1),行高:Math.round(r.height),横向滚动条:document.documentElement.scrollWidth>innerWidth,页签:[...T.querySelectorAll('button')].map(b=>{const q=b.getBoundingClientRect(),露=Math.max(0,Math.min(q.right,innerWidth)-Math.max(q.left,0));return b.textContent+' '+Math.round(q.left)+'–'+Math.round(q.right)+'（露 '+Math.round(露/q.width*100)+'%，高 '+Math.round(q.height)+'）'}),计数在同一行:Math.abs(document.getElementById('lCount').getBoundingClientRect().bottom-r.bottom)<20})})()`;
const one = async (name, w, steps) => {
  const mobile = w < 760, r = await post({ url: '/index.html', mobile, w, h: mobile ? 844 : 900, dpr: mobile ? 2 : 1, timeout: 90000, steps: [{ until: 'window.APP&&document.readyState==="complete"', ms: 20000 }, { wait: 900 }, ...steps, { shot: name + '.jpg' }] });
  const bad = r.out.find(x => x && x.error), logs = r.logs.filter(x => !/favicon/.test(x)), ev = r.out.filter(x => x && typeof x.ev === 'string').map(x => x.ev).pop();
  console.log(`${name}　${bad ? '出错：' + bad.error : ev}${logs.length ? '　页面报错：' + JSON.stringify(logs).slice(0, 300) : ''}`); if (bad || logs.length) process.exitCode = 1;
};
if (!what.length || what.includes('页签')) for (const w of [360, 375, 390, 430, 620, 1440]) for (const k of ['row5', 'slide']) for (const z of [false, true])
  await one(`p3-${k}-${w}-${z ? 'z' : 'a'}`, w, [{ ev: setup(k, z, k === 'row5' && w < 760) }, { wait: 500 }, { ev: measure }]);
/* 顶栏 */
const NAV = {
  now: '', add: `const b=document.getElementById('goFree').cloneNode(true);b.id='goLearn';b.textContent='入门';document.getElementById('goFree').after(b);`,
  swap: `document.getElementById('goMas').textContent='入门';`,
  desk: `for(const [id,zh] of [['goBuy','买酒'],['goLearn','入门']]){const b=document.getElementById('goFree').cloneNode(true);b.id=id;b.textContent=zh;document.getElementById('goFree').after(b)}`,
};
const NCSS = { add: `@media(max-width:400px){header{gap:0 14px}nav{gap:14px}}` };
const nmeasure = `(()=>{const h=document.querySelector('header').getBoundingClientRect(),q=s=>{const e=document.querySelector(s);return e&&e.getClientRects().length?e.getBoundingClientRect():null},N=[...document.querySelectorAll('nav button')].filter(b=>b.getClientRects().length).map(b=>{const r=b.getBoundingClientRect();return b.textContent+' '+Math.round(r.left)+'–'+Math.round(r.right)}),L=q('.logo'),S=q('.snd'),n=document.querySelector('nav').getBoundingClientRect();return JSON.stringify({入口:N,品牌名到入口:Math.round(n.left-L.right),入口到声音:Math.round(S.left-n.right),声音右边:Math.round(innerWidth-S.right),横向滚动条:document.documentElement.scrollWidth>innerWidth,折行:[...document.querySelectorAll('nav button')].some(b=>b.getBoundingClientRect().height>46)})})()`;
if (!what.length || what.includes('顶栏')) for (const [k, ws] of [['now', [360, 390]], ['add', [360, 375, 390, 430]], ['swap', [360, 390]], ['desk', [1440]]]) for (const w of ws)
  await one(`p3-nav-${k}-${w}`, w, [{ ev: `(()=>{${NCSS[k] ? `const s=document.createElement('style');s.textContent=${JSON.stringify(NCSS[k])};document.head.append(s);` : ''}${NAV[k]}return 1})()` }, { wait: 300 }, { ev: nmeasure }]);

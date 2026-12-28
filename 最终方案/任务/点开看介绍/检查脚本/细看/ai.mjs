// 屏幕很矮的时候（在 Claude 的网页里打开，顶上多一条，少五十来像素）各个画面什么样。用法 JIE=jie8 MS_PORT=18791 node ai.mjs 宽 高 图名头 [手机1/0]
import { ui } from '../../../../工具/逐瓶复查/公用.mjs';
const D = process.env.JIE || 'jie', [W, H, N, M = '1'] = process.argv.slice(2), B = `/dev/out/${D}/index.html`;
const go = h => ({ goto: `/dev/out/${D}/index.html?${N}${Math.round(Math.random() * 1e6)}${h}` });
const lay = { ev: `return [document.documentElement.dataset.lay, innerWidth, innerHeight, document.documentElement.scrollWidth]` };
const r = await ui({ w: +W, h: +H, mobile: M === '1', dpr: 2, url: B, timeout: 270000, steps: [
  { ev: `const z=1; localStorage.clear(); localStorage.setItem('ms.peek','1'); return 1` }, go(''), { wait: 2600 }, lay, { shot: `${N}-home.jpg` },
  go('#free'), { wait: 2600 }, lay, { shot: `${N}-free.jpg` },
  go('#mix-negroni'), { wait: 2600 }, lay, { shot: `${N}-mix1.jpg` }, { ev: `const z=1; document.getElementById('skip').click(); await new Promise(r=>setTimeout(r,2500)); return document.getElementById('sHint').textContent` }, { shot: `${N}-mix2.jpg` },
  go(''), { wait: 1800 }, { ev: `const z=1; document.getElementById('tabB').click(); await new Promise(r=>setTimeout(r,600)); const c=document.querySelector('#grid .card[data-id="campari"]'); c.scrollIntoView({block:'center',behavior:'instant'}); await new Promise(r=>setTimeout(r,900)); return 1` }, { shot: `${N}-shelf.jpg` }, { ev: `const z=1; document.querySelector('#grid .card[data-id="campari"]').click(); await new Promise(r=>setTimeout(r,2600)); return 1` }, { shot: `${N}-jie.jpg` }, { ev: `const z=1; document.getElementById('kRoll').scrollTop=520; await new Promise(r=>setTimeout(r,900)); return 1` }, { shot: `${N}-jie2.jpg` },
] });
console.log(W, H, JSON.stringify((r.out || []).filter(x => x && x.ev !== undefined).map(x => x.ev)), r.error || '', (r.logs || []).filter(x => !/fonts\.g|favicon|ERR_|net::/.test(x)).join(' | ').slice(0, 400));

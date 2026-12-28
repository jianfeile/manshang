// 矮屏幕的吧台：自由调（空杯、倒了几样、按住倒）、按配方（倒、摇、成绩单）。用法 JIE=jie9 MS_PORT=18791 node ai2.mjs 宽 高 图名头 [手机1/0]
import { ui } from '../../../../工具/逐瓶复查/公用.mjs';
const D = process.env.JIE || 'jie', [W, H, N, M = '1'] = process.argv.slice(2), B = `/dev/out/${D}/index.html`;
const go = h => ({ goto: `/dev/out/${D}/index.html?${N}${Math.round(Math.random() * 1e6)}${h}` }), w = ms => ({ wait: ms }), shot = n => ({ shot: `${N}-${n}.jpg` });
const lay = { ev: `const r=document.documentElement; return [r.dataset.lay, r.hasAttribute('data-low'), innerWidth, innerHeight, getComputedStyle(document.getElementById('bar')).getPropertyValue('--tb'), getComputedStyle(document.getElementById('bar')).getPropertyValue('--rim')]` };
const zz = 'await new Promise(r=>setTimeout(r,';
const r = await ui({ w: +W, h: +H, mobile: M === '1', dpr: 2, url: B, timeout: 275000, steps: [
  { ev: `const z=1; localStorage.clear(); localStorage.setItem('ms.peek','1'); return 1` }, go('#free'), w(2600), lay, shot('a'),
  { down: '#fHold' }, w(1500), shot('b'), { up: 1 }, w(900), { ev: `const z=1; const p=async n=>{ const b=[...document.querySelectorAll('#shelf button')].find(x=>x.textContent.includes(n)); if(b) b.click(); ${zz}600)); }; await p('伏特加'); return document.getElementById('fHoldN').textContent` }, { down: '#fHold' }, w(1300), { up: 1 }, w(1200), shot('c'),
  { ev: `const z=1; document.getElementById('fAll').click(); ${zz}900)); return 1` }, shot('d'), { key: ['Escape', 'Escape', 27] }, w(500),
  go('#mix-margarita'), w(2600), lay, shot('e'), { ev: `const z=1; for(let k=0;k<12&&APP.cur&&APP.cur.t!=='shake';k++){ document.getElementById('skip').click(); ${zz}500)); } ${zz}2200)); return APP.cur&&APP.cur.t` }, shot('f'),
  { ev: `const z=1; for(let k=0;k<12&&document.getElementById('result').hidden;k++){ document.getElementById('skip').click(); ${zz}700)); } ${zz}2600)); return document.getElementById('result').hidden` }, shot('g'),
] });
console.log(W, H, JSON.stringify((r.out || []).filter(x => x && x.ev !== undefined).map(x => x.ev)), r.error || '', (r.logs || []).filter(x => !/fonts\.g|favicon|ERR_|net::/.test(x)).join(' | ').slice(0, 400));

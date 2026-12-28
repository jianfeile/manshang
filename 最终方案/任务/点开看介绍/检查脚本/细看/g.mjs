// 公用：四种拿法的大小（a 合上竖、b 合上横、c 展开竖、d 展开横），打开一样、跳到一章、跑一单
import { ui } from '../../../../工具/逐瓶复查/公用.mjs';
export const SIZE = { a: [386, 630, 3], b: [610, 330, 3], c: [669, 835, 2], d: [871, 633, 2] };
// 真机底下有 34 点安全区；无头浏览器里没有，直接把 --b 写成 34
export const SAFE = { ev: `const r=document.documentElement; r.style.setProperty('--b','34px'); return 1` };
export const open = id => [{ wait: 900 }, SAFE, { ev: `const b=document.getElementById('goCab'); b.click(); return 1` }, { wait: 1300 }, { ev: `const b=document.querySelector('#yang [data-id="${id}"]')||document.querySelector('#grid .card[data-id="${id}"]'); b.click(); return 1` }, { wait: 3200 }];
export const jump = t => ({ ev: `const b=[...document.querySelectorAll('.jump button')].find(x=>x.textContent==='${t}'); if(!b) return '没有这一章 ${t}'; b.click(); document.activeElement.blur(); return 1` });
export async function run(k, steps, o = {}) {
  const [w, h, dpr] = Array.isArray(k) ? k : SIZE[k];
  const t = Date.now(), r = await ui({ w, h, dpr: o.dpr || dpr, mobile: o.mobile ?? true, url: o.url || '/dev/out/' + (process.env.JIE || 'jie') + '/index.html', steps, timeout: 270000 });
  (r.out || []).forEach((x, i) => { if (!x) return; if (x.error) console.log(`[${i}] 错`, x.error); else if (typeof x === 'object') { const kk = Object.keys(x)[0]; if (kk === 'ev' && x.ev === 1) return; console.log(`[${i}] ${kk}`, typeof x[kk] === 'string' ? x[kk] : JSON.stringify(x[kk])); } });
  console.log('报错', JSON.stringify(r.logs || []).slice(0, 1500), r.error || '', ((Date.now() - t) / 1000).toFixed(1) + ' 秒'); return r;
}

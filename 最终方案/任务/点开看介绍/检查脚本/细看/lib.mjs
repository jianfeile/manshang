// 公用：打开酒柜、打开一样、跳到一章、跑一单（h 开头的几个用它）
import { ui } from '../../../../工具/逐瓶复查/公用.mjs';
export const DIR = process.env.JIE || 'jie';
export const P0 = `/dev/out/${DIR}/index.html`;
// 打开酒柜
export const cab = [{ wait: 1200 }, { ev: `const b=document.getElementById('goCab'); b.click(); return 1` }, { wait: 1700 }];
export const yang = id => ({ ev: `const b=document.querySelector('#yang [data-id="${id}"]'); b.click(); return 1` });
export const card = id => ({ ev: `const b=document.querySelector('#grid .card[data-id="${id}"]'); b.scrollIntoView({block:'center'}); b.click(); return 1` });
export const nav = k => ({ ev: `const b=document.querySelector('.jump [data-j="${k}"]'); if(b){b.click(); document.activeElement.blur()} return b?1:'没有这一章 ${k}'` });
export const click = s => ({ ev: `const b=document.querySelector(${JSON.stringify(s)}); if(!b) return '没有 ${s.replace(/['"`\\]/g, '')}'; b.click(); return 1` });
export const st = { ev: `const q=s=>document.querySelector(s), t=e=>e?e.textContent.trim():'(无)'; return JSON.stringify({name:t(q('#kName')),open:q('#pk').open,cap:t(q('#kCap')),mine:q('#kMine').hidden?'(藏)':t(q('#kMine')),go:t(q('#kGo')),x:t(q('#kMore [data-x]')),sw:[...document.querySelectorAll('#kMore [data-sw]')].map(b=>t(b)+(b.nextElementSibling.textContent?'[有对比]':'')).join('/'),out:t(q('#kOutWho')),pressed:[...document.querySelectorAll('#kMore [aria-pressed=true]')].map(t).join('|'),top:Math.round(q('#kRoll').scrollTop)})` };
export async function run(steps, o = {}) {
  const r = await ui({ w: 1280, h: 800, dpr: 1, mobile: false, url: P0, steps, timeout: 270000, ...o });
  return r;
}
export const show = r => { console.log(r.out.map(x => x && (x.error ? '错 ' + x.error : x.ev !== undefined && x.ev !== 1 && x.ev !== true ? (typeof x.ev === 'string' ? x.ev : JSON.stringify(x.ev)) : x.shot ? '图 ' + x.shot.split('/').pop() : '')).filter(Boolean).join('\n')); console.log('报错', JSON.stringify(r.logs).slice(0, 1500), r.error || ''); };
export const mob = { w: 390, h: 760, dpr: 2, mobile: true };
// 先把本机存的东西收起来，换成自己要试的，重开页面；跑完放回去，不影响别人
export const pre = (o, url = P0) => [{ ev: `if(!sessionStorage.getItem('ks')) sessionStorage.setItem('ks', JSON.stringify(Object.fromEntries(Object.entries(localStorage)))); localStorage.clear(); const o=${JSON.stringify(o)}; for(const k in o) localStorage.setItem(k, typeof o[k]==='string'?o[k]:JSON.stringify(o[k])); return 1`.replace(/^if/, 'const z=1; if') }, { goto: url }];
export const post = [{ ev: `const s=JSON.parse(sessionStorage.getItem('ks')||'{}'); localStorage.clear(); for(const k in s) localStorage.setItem(k,s[k]); sessionStorage.removeItem('ks'); return 1` }];
export const js = s => ({ ev: s });

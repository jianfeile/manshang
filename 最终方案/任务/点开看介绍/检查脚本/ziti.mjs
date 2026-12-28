import { ui } from '../../../工具/逐瓶复查/公用.mjs';
// 用宋体写的字，网页字体是不是全有。用法: node ziti.mjs <副本> <id,id>
const [, , dir, ids] = process.argv; const url = `/dev/out/${dir}/index.html`; let bad = 0;
for (const id of ids.split(',')) {
  const r = await ui({ w: 390, h: 760, mobile: true, dpr: 2, url, steps: [{ wait: 1500 }, { ev: `const z=1; document.getElementById('goCab').click(); return 1` }, { wait: 1200 }, { ev: `const b=document.querySelector('#grid .card[data-id="${id}"]'); b.scrollIntoView({block:'center'}); b.click(); return 1` }, { wait: 3500 },
    { ev: `const R=[]; for (const f of document.fonts) if (/Noto Serif SC/.test(f.family)) for (const u of f.unicodeRange.split(',')) { const m=u.trim().replace(/^U\\+/i,'').split('-'); R.push([parseInt(m[0],16), parseInt(m[1]||m[0],16), f.status]); }
      const want = {}; const w = document.createTreeWalker(document.getElementById('pk'), NodeFilter.SHOW_TEXT); let n; while (n = w.nextNode()) { const e = n.parentElement; if (!e || !e.offsetParent) continue; const ff = getComputedStyle(e).fontFamily; if (!/^"?Noto Serif SC/.test(ff)) continue; for (const c of n.textContent) if (c > ' ') (want[c] = want[c] || e.className || e.tagName + '/' + (e.parentElement.className || e.parentElement.id)); }
      const miss = Object.entries(want).filter(([c]) => !R.some(([a, b, s]) => s === 'loaded' && c.codePointAt(0) >= a && c.codePointAt(0) <= b)); return { faces: R.length, all: Object.keys(want).length, miss: miss.slice(0, 60).map(x => x.join('@')), links: [...document.querySelectorAll('link[href*="googleapis"]')].map(l => l.href.length) }` }] });
  const v = r.out.at(-1).ev; if (!v || v.miss.length) bad++; console.log(id, JSON.stringify(v || r.out.at(-1)), r.logs.length ? JSON.stringify(r.logs).slice(0, 200) : '');
}
console.log(bad ? `${bad} 样有缺字` : '一个字都不缺');

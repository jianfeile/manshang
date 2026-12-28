import { ui } from '../../../工具/逐瓶复查/公用.mjs';
// 转屏：瓶子糊不糊、读到的地方还在不在。用法: node zhuan.mjs <副本> <前缀> [id] [章]
const [, , dir, pre, id = 'campari', sec = 'xuan'] = process.argv;
const see = `const P=WALL.peek, it=WALL.at(P.i), r=document.getElementById('kRoll'), y=r.getBoundingClientRect().top+60; let t=''; for (const x of document.querySelectorAll('#kMore h3,#kMore p,#kMore li,#kMore dd')) { const q=x.getBoundingClientRect(); if (q.height && q.bottom > y) { t = x.textContent.slice(0,14); break; } } return { want: P.size.join('x'), tile: it.tile && [it.tile.w, it.tile.h].join('x'), top: Math.round(r.scrollTop), read: t, tab: (document.querySelector('#kMore .jump [aria-pressed=true]')||{}).textContent, sw: document.documentElement.scrollWidth }`;
const S = [['合上竖', 386, 630], ['展开竖', 669, 835], ['展开横', 871, 547], ['合上横', 610, 330], ['合上竖', 386, 630]];
const steps = [{ wait: 1500 }, { ev: `const z=1; localStorage.removeItem('left'); document.getElementById('goCab').click(); return 1` }, { wait: 1500 }, { ev: `const b=document.querySelector('#grid .card[data-id="${id}"]'); b.scrollIntoView({block:'center'}); b.click(); document.activeElement.blur(); return 1` }, { wait: 3200 }, { ev: `const s=document.querySelector('#kMore section[data-k="${sec}"]'), r=document.getElementById('kRoll'); r.scrollTop += s.getBoundingClientRect().top - r.getBoundingClientRect().top - 30; return 1` }, { wait: 900 }, { ev: see }, { shot: `${pre}0.jpg` }];
S.slice(1).forEach(([n, w, h], i) => steps.push({ size: [w, h, 2, true] }, { wait: 1600 }, { ev: see }, { shot: `${pre}${i + 1}.jpg` }));
const r = await ui({ w: 386, h: 630, mobile: true, dpr: 2, url: `/dev/out/${dir}/index.html`, steps });
r.out.filter(x => x && x.ev && x.ev.want).forEach((x, i) => console.log(S[i][0], JSON.stringify(x.ev), x.ev.want === x.ev.tile ? '' : '← 糊'));
const e = r.out.filter(x => x && x.error); if (e.length || r.logs.length) console.log(JSON.stringify([e, r.logs]).slice(0, 600));

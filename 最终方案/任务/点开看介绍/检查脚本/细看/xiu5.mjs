// 第十八轮要看版面的几条：字放大以后的字条和小字、窄窗口里鼠标往下拖。用法: JIE=<副本> node xiu5.mjs
import { ui } from '../../../../工具/逐瓶复查/公用.mjs';
const D = process.env.JIE || 'jie', only = process.argv.slice(2), URL = `/dev/out/${D}/index.html`;
const LIB = `const $=i=>document.getElementById(i), W=ms=>new Promise(r=>setTimeout(r,ms));`;
let n = 0, good = 0; const say = (k, ok, L) => { n++; good += ok; console.log(`== ${k} ${ok ? '对' : '不对'}`); if (!ok || process.env.V) for (const l of L) console.log('   ' + String(l).slice(0, 500)); };
const outs = r => { const L = []; for (const x of r.out || []) { if (x && x.error) L.push('出错 ' + JSON.stringify(x.error).slice(0, 300)); else if (x && x.ev !== undefined && x.ev !== 1) L.push(typeof x.ev === 'string' ? x.ev : JSON.stringify(x.ev)); } if (r.error || (r.logs || []).length) L.push('报错 ' + (r.error || '') + JSON.stringify(r.logs).slice(0, 400)); return L; };
// 一、字放大：每样每个小圆点的字条都要整张露出来；左下（左上）那行小字不压瓶子
for (const [w, h] of [[386, 630], [386, 540], [610, 330], [610, 308], [669, 835], [871, 633]]) for (const z of [100, 175, 200]) {
  const k = `字条 ${w}×${h} 放到 ${z}%`; if (only.length && !only.some(x => k.includes(x))) continue;
  const r = await ui({ w, h, mobile: true, dpr: 1, url: URL, timeout: 270000, steps: [{ wait: 1300 }, { ev: `const z=1; const s=document.createElement('style'); s.textContent='html{-webkit-text-size-adjust:${z}%;text-size-adjust:${z}%}'; document.head.append(s); document.getElementById('goCab').click(); return 1` }, { wait: 1500 },
    { ev: `${LIB} const bad=[], cap=[]; let k=0; for(const id of ['campari','tequila','chartreuse','svermouth','bitters','tonic','grenadine']){ document.querySelector('#yang [data-id="'+id+'"]').click(); await W(1900); const c=$('kCap'), cr=c.getBoundingClientRect(), it=WALL.at([...document.querySelectorAll('#grid .card')].findIndex(x=>x.dataset.id===id)); const foot=WALL.spot(it.body.bx||0,0,0); if(${h}<400&&foot&&cr.top<foot[1]-2) cap.push(id+' 小字顶 '+Math.round(cr.top)+' 瓶底 '+Math.round(foot[1])+' 高 '+Math.round(cr.height)); if(${h}<400&&cr.bottom>innerHeight+1) cap.push(id+' 小字出屏 '+Math.round(cr.bottom)); const m=$('kDots').children.length; for(let i=0;i<m;i++){ $('kDots').children[i].click(); await W(750); const q=$('kNote'); if(q.hidden||+getComputedStyle(q).opacity<.5) continue; const b=q.getBoundingClientRect(); k++; if(b.top<0||b.left<0||b.right>innerWidth+1||b.bottom>innerHeight+1) bad.push(id+' '+q.querySelector('b').textContent+' '+[b.left,b.top,b.right,b.bottom].map(Math.round).join()); } $('kX').click(); await W(500);} return JSON.stringify({看了:k,字条出屏:bad,小字:cap})` }] });
  const L = outs(r), v = (() => { try { return JSON.parse(L[0]); } catch { return null; } })(); say(k, !!v && L.length === 1 && v.看了 > 8 && !v.字条出屏.length && !v.小字.length, L);
}
// 二、窄窗口，鼠标从瓶子下半截往下拖进正文：一个字都不该选中；松手以后瓶子不跟着转
if (!only.length || only.includes('拖')) {
  const r = await ui({ w: 560, h: 760, mobile: false, dpr: 1, url: URL, timeout: 120000, steps: [{ wait: 1300 }, { ev: `const z=1; document.getElementById('goCab').click(); return 1` }, { wait: 1500 }, { ev: `const z=1; document.querySelector('#yang [data-id="campari"]').click(); return 1` }, { wait: 1800 },
    { ev: `const g=document.getElementById('kGap').getBoundingClientRect(); return '空档 '+Math.round(g.top)+'~'+Math.round(g.bottom)` }, { drag: [230, 300, 330, 620, 700] }, { wait: 300 }, { ev: `return '选中 '+String(getSelection()).length+' 个字，转到 '+WALL.peek.rot.toFixed(2)` }, { move: [200, 280] }, { wait: 60 }, { move: [330, 285] }, { wait: 60 }, { move: [420, 290] }, { wait: 300 }, { ev: `return '松手后再划过，转到 '+WALL.peek.rot.toFixed(2)` }] });
  const L = outs(r), a = /选中 (\d+) 个字，转到 (-?[\d.]+)/.exec(L.join('\n')), b = /再划过，转到 (-?[\d.]+)/.exec(L.join('\n')); say('窄窗口往下拖', !!a && !!b && a[1] === '0' && Math.abs(+a[2] - +b[1]) < .02 && !/报错|出错/.test(L.join()), L);
}
console.log(`\n${n} 条，${good} 条对`); process.exitCode = good === n ? 0 : 1;

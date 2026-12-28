#!/usr/bin/env node
/* 并好的瓶型文件，搭出来的每一个零件是不是和“网站现在的文件 + 样稿”一模一样。比的是每个点的位置、朝向、贴图位置，不是比写法。
   比一比.mjs 看不出水果、弯管这类用函数搭的零件里数字写错了，这个看得出来。只读，不用渲染服务。
   用法：node 最终方案/工具/逐瓶复查/比零件.mjs <组=并好的.js>[,组=….js] --瓶 b.js,b.js…
   要看到：“全部一致”，变了的瓶只有改过的那几瓶。 */
import { readFileSync, readdirSync } from 'node:fs'; import { join } from 'node:path'; import vm from 'node:vm'; import { rd, args, BOTDIR } from './公用.mjs';
const A = args(process.argv.slice(2)); if (!A._[0]) { console.error('用法见文件开头'); process.exit(2); }
const swap = Object.fromEntries(A._[0].split(',').map(s => { const i = s.indexOf('='); return [s.slice(0, i) + '.js', s.slice(i + 1)]; }));
const hash = a => { let h = 2166136261; for (const v of a) { const s = (Math.round(v * 1e6) || 0) | 0; for (const k of [s & 255, s >> 8 & 255, s >> 16 & 255, s >>> 24]) { h ^= k; h = Math.imul(h, 16777619); } } return (h >>> 0) + '/' + a.length; };
function load(over, extra) {
  const c = vm.createContext({ console, Float32Array }); c.window = c; const run = f => vm.runInContext(readFileSync(f, 'utf8'), c); run(join(BOTDIR, 'js/bottle.js'));
  for (const f of readdirSync(join(BOTDIR, 'js/b')).filter(f => f.endsWith('.js'))) run(over[f] || join(BOTDIR, 'js/b', f)); if (extra) vm.runInContext(extra, c); const B = vm.runInContext('BOT', c), sig = a => ({ sig: JSON.stringify(a) });
  B.init({ trs: (...a) => a }, { mesh: (p, n, t, x) => ({ sig: [p, n, t, x].map(hash).join(' ') }), tube: (...a) => sig(a), sphere: (...a) => sig(a), ftex32: () => 0, gl: () => ({ isContextLost: () => true }) });
  const out = {}; for (const id of Object.keys(B.DEF)) { const L = B.live(id), d = L.d, one = p => JSON.stringify([p.m.sig, p.cap, p.M, p.mat, p.col, p.q.art || '', p.q.ribs || 0, p.q.foil || 0, p.q.top || 0]), { body, sec, parts, cap, inside, labels, _s, ...rest } = d;
    out[id] = { 瓶身: L.m.sig, 零件: L.parts.map(one), 里面: L.inside.map(one), 酒标: L.labels.map(l => JSON.stringify([l.m.sig, l.mat, l.foil, l.q.art, l.q.cap || 0])), 背影: JSON.stringify(L.bk), 其余: JSON.stringify(Object.fromEntries(Object.keys(rest).sort().filter(k => rest[k] !== undefined).map(k => [k, rest[k]]))) }; } return out; }
const now = load({}, ''), want = load({}, rd(A['瓶'])), got = load(swap, ''); let bad = 0; const ch = [];
for (const id of new Set([...Object.keys(want), ...Object.keys(got)])) { const w = want[id], g = got[id]; if (!w || !g) { console.log('多了或少了', id); bad++; continue; } let b = 0; for (const k of Object.keys(w)) if (JSON.stringify(w[k]) !== JSON.stringify(g[k])) { b = 1; if (Array.isArray(w[k])) { const n = Math.max(w[k].length, g[k].length); for (let i = 0; i < n; i++) if (w[k][i] !== g[k][i]) console.log('不一样', id, k, '第', i + 1, '个\n  该是', String(w[k][i]).slice(0, 300), '\n  现在', String(g[k][i]).slice(0, 300)); } else console.log('不一样', id, k, '\n  该是', String(w[k]).slice(0, 300), '\n  现在', String(g[k]).slice(0, 300)); } bad += b; if (JSON.stringify(now[id]) !== JSON.stringify(g)) ch.push(id); }
console.log('零件：', bad ? '有 ' + bad + ' 瓶对不上' : '全部一致', '；和网站现在的比，变了的瓶：', ch.join(' ') || '没有', '；共', Object.keys(got).length); if (bad) process.exitCode = 1;

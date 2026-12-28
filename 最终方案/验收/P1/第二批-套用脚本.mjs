#!/usr/bin/env node
// P1.3 第二批：照《第二批规格.md》的“原文 → 新文”套进瓶型文件。直接从规格里取，不另抄一份。
// 用法：node p13.mjs <交接包根目录（可以是副本）> <批：1、2a、2b、6，可写多个> [--write]     不带 --write 只检查，不写
//   1 = 苦精、橙皮酒、两瓶莫林糖浆（连同 瓶口余量.mjs 三处）；2a / 2b = 第 2 小批，agave 做 A / 做 B；6 = 两只方瓶（作废，不要跑）
// 1、2a 已于 2026-12-24 写进网站。退回以后要再写进去：先把 备份/P1-前-20261223/ 里的 p1.3-1、p1.3-2 两个老备份文件夹改个名字，不然会报“备份目录已经有了”。
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs'; import { join, dirname } from 'node:path'; import { execFileSync } from 'node:child_process';
const [root, ...rest] = process.argv.slice(2), W = rest.includes('--write'), want = rest.filter(x => !x.startsWith('-')); if (!root || !want.length || want.some(x => !['1', '2a', '2b', '6'].includes(x))) throw Error('用法见文件开头');
const SPEC = readFileSync(join('最终方案/验收/P1/第二批规格.md'), 'utf8'), secs = {};
for (const s of SPEC.split(/^### /m).slice(1)) { const h = /^(b\d\.\d)/.exec(s); if (h) secs[h[1]] = s; }
// 一节里按顺序取：最近一次提到的 bot/js/b/x.js，和成对的 ```js 块
const pairs = k => { const s = secs[k]; if (!s) throw Error('规格里没有 ' + k); const o = []; let file = null, old = null; for (const m of s.matchAll(/`(bot\/js\/b\/\w+\.js)[^`]*`|```js\n([\s\S]*?)\n```/g)) { if (m[1]) { if (!/照|写法/.test(s.slice(Math.max(0, m.index - 6), m.index))) file = m[1]; } else if (old == null) old = m[2]; else { o.push([k, file, old, m[2]]); old = null; } } if (old != null) throw Error(k + ' 的原文、新文不成对'); return o; };
const E = [];
for (const b of want) {
  if (b === '1') { E.push(...['b1.1', 'b1.2', 'b1.3'].flatMap(pairs)); const Y = '最终方案/工具/瓶口余量.mjs';
    E.push(['余量', Y, 'beet: 22.68 }', 'beet: 22.68, bitters: 16.70, triple: 19.5, syrup: 28.34, grenadine: 28.34 }'], ['余量', Y, '(d.parts || []).filter(q => q.body).map(prof);', '(d.parts || []).filter(q => q.body && q.body[0][0] < Math.max(...d.body.map(p => p[0])) - .5).map(prof);'], ['余量', Y, "'15 瓶全部通过（", "Object.keys(FROM).length + ' 瓶全部通过（"]); }
  if (b === '2a' || b === '2b') { const a = pairs('b2.1'); if (a.length !== 3) throw Error('agave 应有 3 对'); E.push(...(b === '2a' ? a.slice(0, 1) : a.slice(1)), ...['b2.2', 'b2.3', 'b2.4', 'b2.5'].flatMap(pairs)); }
  if (b === '6') for (const [id, tail] of [['buttergin', "fill: 19.6, liquid: '#f8e4a6', look: '"], ['cocosy', "fill: 13.9, liquid: '#f8cdc8', look: '"]]) E.push([id, 'bot/js/b/sy2.js', tail + "tinted'", tail + "cloudy'"]);
}
const T = {}; let bad = 0; const cnt = (t, a) => t.split(a).length - 1;
for (const [k, f, a, b] of E) { T[f] ??= readFileSync(join(root, f), 'utf8'); const n = cnt(T[f], a), m = cnt(T[f], b); console.log(`${k}　${f}　原文 ${n} 次　新文 ${m} 次`); if (n !== 1 || m !== 0) bad++; else T[f] = T[f].replace(a, () => b); }
if (bad) { console.log('有', bad, '处对不上，什么都没写'); process.exit(1); }
if (!W) { console.log('都对得上，没有写（加 --write 才写）'); process.exit(0); }
const no = want.map(b => b[0]).join('-'), B = join(root, '备份/P1-前-20261223', 'p1.3-' + no); if (existsSync(B)) throw Error('备份目录已经有了：' + B);
for (const f in T) { mkdirSync(dirname(join(B, f)), { recursive: true }); copyFileSync(join(root, f), join(B, f)); }
for (const f in T) writeFileSync(join(root, f), T[f]);
for (const f in T) execFileSync('node', ['--check', join(root, f)], { stdio: 'inherit' });
console.log('写好了', Object.keys(T).join(' '), '，语法都过；改前的在', B);

#!/usr/bin/env node
/* 把 改法.mjs 里的几条套进 <网站目录>（多数动 js/app.js，J4、I1 动 css/style.css）。只有写明 --write 才写；没写就只检查对不对得上。
   用法：node 最终方案/验收/P2/没写进网站的改法/套用.mjs <网站目录，可以是副本> C3,C5 [--write] */
import { readFileSync, writeFileSync } from 'node:fs'; import { join } from 'node:path'; import { execFileSync } from 'node:child_process'; import FIX from './改法.mjs';
const [dir, names, w] = process.argv.slice(2); if (!dir || !names) { for (const k in FIX) console.log(k, FIX[k].说); process.exit(dir ? 2 : 0); }
const T = {}, get = f => T[f] ??= readFileSync(join(dir, f), 'utf8');
for (const k of names.split(',')) { if (!FIX[k]) throw Error('没有这一条：' + k); for (const [a, b, f = 'js/app.js'] of FIX[k].改) { const n = get(f).split(a).length - 1; if (n !== 1) { console.log(`${k} 对不上：原文在 ${f} 里出现了 ${n} 次：${a.slice(0, 90)}`); process.exit(1); } T[f] = T[f].replace(a, () => b); } console.log(k, '对得上'); }
if (w === '--write') { for (const f in T) { writeFileSync(join(dir, f), T[f]); if (f.endsWith('.js')) execFileSync('node', ['--check', join(dir, f)], { stdio: 'inherit' }); } console.log('写好了，语法过'); } else console.log('只检查，没有写');

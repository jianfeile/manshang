#!/usr/bin/env node
/* P2 吧台新布局的改法。P2.1 到 P2.13 在 2026-12-24 写进了网站；P2.18 是复查以后定的小改，现在就能写；P2.15、P2.17 等项目主人点头。先写 P2.18，所以排在它们前面。每一步是一组“原文 → 新文”，原文必须恰好出现一次，否则整步不写。
   用法（在交接包根目录跑）：
     node 最终方案/任务/P2-改法/改.mjs <目录> P2.1            只做这一步（前面的步骤要已经做过）
     node 最终方案/任务/P2-改法/改.mjs <目录> 到 P2.4         从头做到这一步（给一份刚从 bot/ 拷来的副本用）
     node 最终方案/任务/P2-改法/改.mjs <目录> P2.3 --试       只看能不能对上，不写
   <目录> 里要有 index.html、js/app.js、css/style.css（bot 本身，或者拷出来的一份）。 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url)), [dir, a, b, c] = process.argv.slice(2), dry = process.argv.includes('--试');
const ORDER = ['P2.1', 'P2.2', 'P2.3', 'P2.4', 'P2.5', 'P2.6', 'P2.7', 'P2.9', 'P2.10', 'P2.12', 'P2.13', 'P2.18', 'P2.15', 'P2.17'];
if (!dir || !a) { console.error('用法见文件开头'); process.exit(1); }
const todo = a === '到' ? ORDER.slice(0, ORDER.indexOf(b) + 1) : [a]; if (!todo.length || !ORDER.includes(todo.at(-1))) { console.error('没有这一步：' + (a === '到' ? b : a)); process.exit(1); }
const F = {}, get = f => F[f] ??= readFileSync(join(dir, f), 'utf8');
for (const id of todo) {
  const { default: edits } = await import('./' + id + '.mjs'); let n = 0;
  for (const [f, o, w] of edits) { const s = get(f), k = s.split(o).length - 1; if (k !== 1) { console.error(`${id}：${f} 里这段出现了 ${k} 次（要 1 次），一个字都没写：\n${o.slice(0, 200)}`); process.exit(1); } F[f] = s.replace(o, () => w); n++; }
  console.log(`${id}：${n} 处对上了`);
}
if (dry) console.log('只是试，没有写'); else for (const f in F) writeFileSync(join(dir, f), F[f]);

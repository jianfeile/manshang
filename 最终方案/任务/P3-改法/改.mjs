#!/usr/bin/env node
/* P3 首页能加栏目的改法，照任务卡 P3 里的改动块抽出来的，还没写进网站。P3.1、P3.7 只有检查，没有改法。P3.3 等项目主人挑样张：甲“五个一行”的改法备好了，叫 P3.3-甲，只有点名才套，“到”不会带上它。
   用法（在交接包根目录跑）：
     node 最终方案/任务/P3-改法/改.mjs <目录> P3.2            只做这一步（前面的步骤要已经做过）
     node 最终方案/任务/P3-改法/改.mjs <目录> 到 P3.5         从头做到这一步
     node 最终方案/任务/P3-改法/改.mjs <目录> P3.3-甲         项目主人挑了“五个一行”以后，P3.2 做过再套
     加 --试                                                 只看能不能对上，不写
   <目录> 是 bot 本身，或者拷出来的一份。P3.6 改的是它上一层的 核对文件.mjs，给副本用的时候要把那个文件也拷过去。
   每条是 [文件, 原文, 新文]，原文必须恰好出现一次，否则整步不写。
   原文、新文写成同样长的两个数组：同一处有两种写法（“点开看介绍”写进网站以前、以后），哪种对得上就用哪种。
   新文写成 { 后面加: [几行] }：原文那一行不动，在它下面另起几行，缩进照那一行。
   第四项写了 '介绍页' 的：“点开看介绍”写进网站以后才有这段原文，没写进去就跳过。 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url)), [dir, a, b] = process.argv.slice(2).filter(x => x !== '--试'), dry = process.argv.includes('--试');
const ORDER = ['P3.2', 'P3.4', 'P3.5', 'P3.6'], ASK = ['P3.3-甲'];
if (!dir || !a) { console.error('用法见文件开头'); process.exit(1); }
const todo = a === '到' ? ORDER.slice(0, ORDER.indexOf(b) + 1) : [a]; if (!todo.length || !(ORDER.includes(todo.at(-1)) || a !== '到' && ASK.includes(a))) { console.error('没有这一步：' + (a === '到' ? b : a)); process.exit(1); }
const F = {}, get = f => F[f] ??= readFileSync(join(dir, f), 'utf8'), times = (s, o) => s.split(o).length - 1;
for (const id of todo) {
  const { default: edits } = await import('./' + id + '.mjs'); let n = 0, skip = 0;
  for (const [f, o, w, only] of edits) {
    const s = get(f); if (only === '介绍页' && !s.includes('function kPage(it)')) { skip++; continue; }
    const os = [o].flat(), ws = Array.isArray(o) ? w : [w], hit = os.map((x, i) => [times(s, x), i]).filter(([k]) => k === 1);
    if (hit.length !== 1) { console.error(`${id}：${f} 里这段出现了 ${os.map(x => times(s, x)).join('、')} 次（要正好 1 次），一个字都没写：\n${os[0].slice(0, 200)}`); process.exit(1); }
    const i = hit[0][1], x = os[i], y = ws[i];
    if (typeof y === 'string') F[f] = s.replace(x, () => y);
    else { const p = s.indexOf(x), l0 = s.lastIndexOf('\n', p) + 1, l1 = s.indexOf('\n', p), e = l1 < 0 ? s.length : l1, pad = s.slice(l0).match(/^[ \t]*/)[0]; F[f] = s.slice(0, e) + y.后面加.map(t => '\n' + pad + t).join('') + s.slice(e); }
    n++;
  }
  console.log(`${id}：${n} 处对上了${skip ? `，${skip} 处要等介绍页写进网站才用得上，跳过` : ''}`);
}
if (dry) console.log('只是试，没有写'); else for (const f in F) writeFileSync(join(dir, f), F[f]);

#!/usr/bin/env node
/* 读本目录的 *.out.json（跑一遍.sh 存下的 /ui 返回），配上同名脚本，汇总成一张表。
   用法：
     node 汇总.mjs                全部脚本，只列不过的项
     node 汇总.mjs d-home m-      只看名字以这些开头的
     node 汇总.mjs --全 d-home    连通过的检查、记录值、截图名也打印
     node 汇总.mjs --md           输出 Markdown 表格
     node 汇总.mjs --dir 基线     读别的目录里的 .out.json（比如存档的基线结果）
   v-*.json（取景数字）也在这里汇总，但它们记的数要和基线比才有意义：用 node 比取景.mjs。
   退出码：有任何一项不过就是 1。
   什么算不过：检查 ok 为 false；until 等不到；某一步报错（它后面的步骤都没做）；
               页面有报错日志（favicon 的 404 不算）；fps 步骤带“线”而帧间隔中位数超线。
   “已知问题”不算不过：每次都量，标“还在”或“这条现在没问题”，修好一条就到 生成脚本.mjs 里把它从 kn 改成 ck。 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const DIR = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2), ALL = args.includes('--全'), MD = args.includes('--md');
const di = args.indexOf('--dir'), OUT = di >= 0 ? resolve(DIR, args[di + 1]) : DIR;
const pick = args.filter((a, i) => !a.startsWith('--') && !(di >= 0 && i === di + 1));
const VPN = { d: '电脑 1440×900', m: '手机 390×844', s: '手机 360×640', z: '收尾' };
const vpOf = n => n[0] === 'v' ? '取景 ' + n.slice(2).replace('x', '×') : VPN[n[0]];
const cut = (x, n = 300) => { const s = typeof x === 'string' ? x : JSON.stringify(x); return s && s.length > n ? s.slice(0, n) + '…' : s; };
const isObj = o => o && typeof o === 'object';
const files = readdirSync(DIR).filter(f => f.endsWith('.json') && !f.endsWith('.out.json') && /^[dmsvz]-/.test(f)).map(f => f.slice(0, -5)).filter(n => !pick.length || pick.some(p => n.startsWith(p))).sort();
let bad = 0; const rows = [];
for (const n of files) {
  const job = JSON.parse(readFileSync(join(DIR, n + '.json'), 'utf8')), of = join(OUT, n + '.out.json');
  if (!existsSync(of)) { rows.push([n, vpOf(n), '没跑', '', '']); if (!MD) console.log(`\n■ ${n}　没有 ${n}.out.json（还没跑）`); bad++; continue; }
  let res; try { res = JSON.parse(readFileSync(of, 'utf8')); } catch { rows.push([n, vpOf(n), '结果读不了', '', '']); console.log(`\n■ ${n}　.out.json 不是 JSON：${readFileSync(of, 'utf8').slice(0, 200)}`); bad++; continue; }
  const out = res.out || [], logs = (res.logs || []).filter(l => !/favicon/i.test(l)), fail = [], pass = [], notes = [], shots = [], fpsL = [], known = [];
  out.forEach((o, i) => {
    const st = job.steps[i] || {};
    if (isObj(o) && 'error' in o) return fail.push(`第 ${i} 步出错，后面 ${job.steps.length - i - 1} 步没做：${cut(o.error, 400)}　｜这一步是 ${cut(st, 200)}`);
    if (isObj(o) && 'until' in o) return o.until ? pass.push(`等到了：${st.名 || ''}`) : fail.push(`等不到：${st.名 || cut(st.until, 120)}（等了 ${st.ms || 8000} 毫秒）`);
    if (isObj(o) && 'shot' in o) return shots.push(String(o.shot).split('/').pop());
    if (isObj(o) && 'fps' in o) { const f = o.fps, s = `${st.名 || '帧率'}：帧间隔 p50 ${f.p50} / p95 ${f.p95} / 最长 ${f.max} 毫秒（${f.n} 帧）`; fpsL.push(s); return st.线 && f.p50 > st.线 ? fail.push(s + `　超过 ${st.线} 毫秒线`) : pass.push(s); }
    if (isObj(o) && 'ev' in o) for (const e of [o.ev].flat()) {
      if (!isObj(e) || !('t' in e)) continue;
      if ('好了' in e) known.push(`${e.好了 ? '（这个视口下没有这个问题）' : '（还在）'}${e.t.replace('已知问题：', '')}　看到的：${cut(e.v, 400)}`);
      else if (!('ok' in e)) notes.push(`${e.t}：${cut(e.v, ALL ? 1500 : 260)}`);
      else if (e.ok) pass.push(`${e.t}${ALL ? '　' + cut(e.v, 600) : ''}`);
      else fail.push(`${e.t}　看到的：${cut(e.v, 900)}${'应为' in e ? '　应为：' + cut(e.应为, 500) : ''}${e.出错 ? '　出错：' + e.出错 : ''}${e.不对的 && e.不对的.length ? '　不对的：' + cut(e.不对的, 300) : ''}`);
    }
  });
  if (out.length < job.steps.length && !out.some(o => isObj(o) && 'error' in o)) fail.push(`只做了 ${out.length} / ${job.steps.length} 步`);
  if (logs.length) fail.push(`页面有报错日志 ${logs.length} 条：${cut(logs, 900)}`);
  const ok = !fail.length; if (!ok) bad++;
  rows.push([n, vpOf(n), ok ? '通过' : '有问题', `${pass.length} 项过${fail.length ? `，${fail.length} 项不过` : ''}`, shots.length ? `${shots[0]} 等 ${shots.length} 张` : '']);
  if (!MD) {
    console.log(`\n${ok ? '✓' : '✗'} ${n}（${vpOf(n)}）　${pass.length} 项过${fail.length ? `，${fail.length} 项不过` : ''}　日志 ${logs.length} 条　截图 ${shots.length} 张`);
    for (const f of fail) console.log('   ✗ ' + f);
    for (const k of known) console.log('   ⚠ 已知问题' + k);
    if (ALL) { for (const s of pass) console.log('   ✓ ' + s); for (const s of notes) console.log('   · ' + s); for (const s of shots) console.log('   图 ' + s); }
    else for (const s of fpsL) console.log('   · ' + s);
  }
}
if (MD) { console.log('| 脚本 | 视口 | 结果 | 检查 | 截图 |\n|---|---|---|---|---|'); for (const r of rows) console.log('| ' + r.join(' | ') + ' |'); }
console.log(`\n共 ${files.length} 个脚本，${files.length - bad} 个通过，${bad} 个有问题或没跑。`);
process.exit(bad ? 1 : 0);

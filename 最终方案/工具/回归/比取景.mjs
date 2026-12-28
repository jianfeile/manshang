#!/usr/bin/env node
/* 把“取景数字”和基线逐项比：镜头停在哪（E.view 的 hv、cx、cy、mid）有没有变。
   取景数字由 v-<宽>x<高>.json 这 16 个脚本记下（./跑一遍.sh v-），每条记录的名字以“取景：”开头。
   用法：
     node 比取景.mjs                  本目录的 v-*.out.json 对 基线/ 里的同名文件
     node 比取景.mjs --dir <目录>      对别的目录里存的结果（比如 最终方案/验收/P0/回归-接手时/）
     node 比取景.mjs --现在 <目录>     “现在”的结果不从本目录拿，从这个目录拿（内存试改.mjs --回归 存的），而且只比那里面有的屏幕
     node 比取景.mjs --差 0.002        允许的误差，默认 0.002（《附录/A1》2.4 节实测和复算的差就在这个范围里）
     node 比取景.mjs --只 尼格罗尼     只比名字里带这几个字的场景（可以写多个：--只 尼格罗尼 --只 成绩卡）
     node 比取景.mjs --全              没变的也列出来
     node 比取景.mjs --表              不比，只把本目录现在的结果打成 Markdown 表（加 --dir 就打那个目录的）
   退出码：有任何一项超差、多了或少了场景，就是 1。
   说明：自由调的排法改了以后，自由调那几行本来就该变；这时用 --只 把要求“不许变”的场景挑出来比。 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const DIR = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2), opt = { 只: [] };
for (let i = 0; i < args.length; i++) { const a = args[i]; if (a === '--dir') opt.dir = args[++i]; else if (a === '--差') opt.tol = +args[++i]; else if (a === '--只') opt.只.push(args[++i]); else if (a === '--全') opt.all = true; else if (a === '--现在') opt.now = args[++i]; else if (a === '--表') opt.table = true; }
const TOL = opt.tol > 0 ? opt.tol : 0.002, BASE = resolve(DIR, opt.dir || '基线'), KEYS = ['hv', 'cx', 'cy', 'mid'];
const names = d => existsSync(d) ? readdirSync(d).filter(f => /^v-\d+x\d+\.out\.json$/.test(f)).sort((a, b) => { const [x, y] = [a, b].map(s => s.match(/\d+/g).map(Number)); return x[0] - y[0] || x[1] - y[1]; }) : [];
const load = f => { const m = new Map(); let res; try { res = JSON.parse(readFileSync(f, 'utf8')); } catch { return null; } for (const o of res.out || []) if (o && typeof o === 'object' && 'ev' in o) for (const e of [o.ev].flat()) if (e && typeof e === 'object' && typeof e.t === 'string' && e.t.startsWith('取景：') && e.v && typeof e.v === 'object') m.set(e.t.slice(3), e.v); return m; };
const want = t => !opt.只.length || opt.只.some(k => t.includes(k));
const vp = f => f.slice(2, -9).replace('x', '×');

if (opt.table) {
  const d = opt.dir ? BASE : DIR, fs = names(d);
  if (!fs.length) { console.log(`${d} 里没有 v-*.out.json`); process.exit(1); }
  console.log('| 屏幕 | 场景 | hv | cx | cy | mid | 杯 | 杯口 y | 杯底 y | 杯左 x | 杯右 x | 面板 |\n|---|---|---|---|---|---|---|---|---|---|---|---|');
  for (const f of fs) { const m = load(join(d, f)); if (!m) continue; for (const [t, v] of m) if (want(t)) console.log(`| ${vp(f)} | ${t} | ${v.hv} | ${v.cx} | ${v.cy} | ${v.mid} | ${v.杯 ?? ''} | ${v.杯口 ?? ''} | ${v.杯底 ?? ''} | ${v.左 ?? ''} | ${v.右 ?? ''} | ${v.面板 ?? ''} |`); }
  process.exit(0);
}

const NOW = opt.now ? resolve(opt.now) : DIR, now = names(NOW), old = names(BASE).filter(f => !opt.now || now.includes(f));
if (opt.now && !now.length) { console.log(`${NOW} 里没有 v-*.out.json`); process.exit(1); }
if (!old.length) { console.log(`基线目录 ${BASE} 里没有 v-*.out.json。先把接手时的结果放进去（跑一遍.sh v- 之后拷过去）。`); process.exit(1); }
let bad = 0, same = 0, rows = 0;
for (const f of [...new Set([...now, ...old])].sort()) {
  if (!now.includes(f)) { console.log(`✗ ${vp(f)}　现在没有这份结果（${f}），基线里有`); bad++; continue; }
  if (!old.includes(f)) { console.log(`✗ ${vp(f)}　基线里没有这份（${f}）`); bad++; continue; }
  const a = load(join(NOW, f)), b = load(join(BASE, f));
  if (!a || !b) { console.log(`✗ ${vp(f)}　结果读不了`); bad++; continue; }
  const out = [];
  for (const t of new Set([...b.keys(), ...a.keys()])) {
    if (!want(t)) continue; rows++;
    const x = a.get(t), y = b.get(t);
    if (!x) { out.push(`   ✗ 少了场景：${t}`); bad++; continue; }
    if (!y) { out.push(`   ✗ 多了场景：${t}（基线里没有）`); bad++; continue; }
    const diff = KEYS.filter(k => Math.abs(x[k] - y[k]) > TOL || Number.isNaN(x[k] - y[k]));
    if (x.稳了 === false) { out.push(`   ✗ ${t}　镜头没停稳就记了，这一行不作数，重跑`); bad++; continue; }
    if (diff.length) { out.push(`   ✗ ${t}　${diff.map(k => `${k} ${y[k]} → ${x[k]}（差 ${(x[k] - y[k]).toFixed(3)}）`).join('，')}${x.面板 !== y.面板 ? `　面板 ${y.面板} → ${x.面板}` : ''}`); bad++; }
    else { same++; if (opt.all) out.push(`   ✓ ${t}　hv ${x.hv}　cx ${x.cx}　cy ${x.cy}${x.面板 !== y.面板 ? `　（面板位置变了：${y.面板} → ${x.面板}，镜头没变）` : ''}`); }
  }
  if (out.length) console.log(`${vp(f)}\n${out.join('\n')}`);
}
console.log(`\n比了 ${rows} 个场景（允许差 ${TOL}）：${same} 个没变，${bad} 处不一样。基线：${BASE}`);
process.exit(bad ? 1 : 0);

#!/usr/bin/env node
/* 点头以后用：把画好的样稿（b.js、art.js）并进瓶型文件和画法文件的副本。瓶型按原文件的写法重排，画法按小节整节替换。
   只写到 <输出目录>/js/<组>.js 和 <输出目录>/art/<组>.js，不碰 bot/；用 比一比.mjs 核对过，再备份、拷进 bot/js/b/ 和 bot/dev/art/。
   用法：node 最终方案/工具/逐瓶复查/并进去.mjs <组> <输出目录> <样稿根目录> <文件夹:id,id> …
   例：node 最终方案/工具/逐瓶复查/并进去.mjs wn "$TMPDIR/并" 最终方案/验收/P1/wn-1/样稿 port:port cocchi:cocchi
   只认“一瓶一条、全是数据”的写法；共用函数写的瓶子（马天尼的 mart()）、带网格函数的瓶子（果汁旁边的水果）会报出来，要手工并。 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'; import { join } from 'node:path'; import { BOTDIR, defs } from './公用.mjs';
const [grp, out, root, ...jobs] = process.argv.slice(2), B = BOTDIR + '/'; if (!jobs.length) { console.error('用法见文件开头'); process.exit(2); }
const num = n => String(n).replace(/^(-?)0\./, '$1.'), key = k => /^[a-z_]\w*$/i.test(k) ? k : `'${k}'`;
const ser = v => Array.isArray(v) ? '[' + Array.from(v, (x, i) => i in v && x !== undefined ? (i ? ' ' : '') + ser(x) : i ? ' ' : '').join(',').replace(/ ,/g, ' ,') + ']' : v === null ? 'null' : typeof v === 'object' ? '{ ' + Object.entries(v).filter(([, x]) => x !== undefined).map(([k, x]) => key(k) + ': ' + ser(x)).join(', ') + ' }' : typeof v === 'number' ? num(v) : typeof v === 'string' ? "'" + v.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'" : String(v);
let js = readFileSync(B + `js/b/${grp}.js`, 'utf8'), art = readFileSync(B + `dev/art/${grp}.js`, 'utf8');
const old = defs();
for (const j of jobs) { const [g, ids] = j.split(':'), D = defs({ extra: readFileSync(join(root, g, 'b.js'), 'utf8') });
  for (const id of ids.split(',').filter(Boolean)) { const i = js.indexOf(`  A('${id}', {`); if (i < 0) { console.log(id, '不是单独一条写的，瓶型要手工并'); continue; } const e = js.indexOf('\n\n', i), end = e < 0 ? js.indexOf('\n})();', i) : e, seg = js.slice(i, end), d = D[id], keys = [];
    /* 原来那条里每一行有哪些键，新的照着排；新添的键排在 glass 那一行 */
    const lines = seg.split('\n').map(l => { const ks = []; let dep = 0, q = 0; const s = l.replace(/^\s*A\('[\w-]+', \{/, ' ').trim(); for (let p = 0; p < s.length; p++) { const ch = s[p]; if (ch === "'" && s[p - 1] !== '\\') q ^= 1; if (q) continue; if ('[{('.includes(ch)) dep++; if (']})'.includes(ch)) dep--; if (dep === 0) { const m = /^([a-z_]\w*): /i.exec(s.slice(p)); if (m && (p === 0 || /[\s,{]/.test(s[p - 1]))) { ks.push(m[1]); p += m[0].length - 1; const f = s[p]; } } } return ks; });
    const seen = new Set(lines.flat()), skip = new Set(['_s', 'id', 'kind']), base = {}; const extra = Object.keys(d).filter(k => !seen.has(k) && !skip.has(k) && d[k] !== undefined && JSON.stringify(d[k]) !== JSON.stringify(old[id][k])); const gl = lines.findIndex(k => k.includes('glass')); lines[gl < 0 ? 0 : gl].push(...extra);
    const txt = lines.map((ks, n) => { const ps = ks.filter(k => d[k] !== undefined).map(k => k + ': ' + ser(d[k])); return (n ? '    ' : `  A('${id}', { `) + ps.join(', '); }).filter((l, n) => n === 0 || l.trim()).join(',\n') + ' });';
    js = js.slice(0, i) + txt + js.slice(end); console.log(id, '瓶型并好', extra.length ? '新添的键 ' + extra : ''); }
  /* 画法：找到这些图案所在的那一小节（两个 “---------- 名字 ----------” 之间），整节换掉 */
  const neu = readFileSync(join(root, g, 'art.js'), 'utf8').trim(), has = new Set([...neu.matchAll(/A(?:RT)?\.add\(\s*'([\w-]+)'/g)].map(m => m[1])), at = [...has].map(n => art.indexOf(`A.add('${n}'`)).filter(i => i >= 0); if (!at.length) { console.log(g, '找不到画法小节'); continue; }
  const a = art.lastIndexOf('  /* ----------', Math.min(...at)); let z = art.indexOf('  /* ----------', a + 10); if (z < 0) z = art.indexOf('\n})();', a) + 1; if (a < 0 || Math.max(...at) > z) { console.log(g, '这几张图案不在同一小节里，画法要手工并'); continue; } const seg = art.slice(a, z), h = /-{10} (.*?) -{10}/.exec(seg)[1];
  /* 没被重画的图案原样留着 */
  const keep = seg.split('\n').filter(l => { const m = /^\s*A\.add\('([\w-]+)'/.exec(l); return m && !has.has(m[1]) && l.trim().endsWith(');'); });
  const block = `  /* ---------- ${h} ---------- */\n` + neu.split('\n').map(l => l ? '  ' + l : l).join('\n') + '\n' + (keep.length ? keep.join('\n') + '\n' : '') + '\n'; art = art.slice(0, a) + block + art.slice(z); console.log(g, '画法并好，重画', [...has].join(' '), keep.length ? '；原样留着 ' + keep.map(l => /'([\w-]+)'/.exec(l)[1]).join(' ') : ''); }
mkdirSync(join(out, 'js'), { recursive: true }); mkdirSync(join(out, 'art'), { recursive: true }); writeFileSync(join(out, `js/${grp}.js`), js); writeFileSync(join(out, `art/${grp}.js`), art); console.log('写到', out);

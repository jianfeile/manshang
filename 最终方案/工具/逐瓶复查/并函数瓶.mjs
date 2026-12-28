#!/usr/bin/env node
/* 点头以后用：把带网格函数的样稿（b.js）并进瓶型文件的副本。并进去.mjs 只认全是数据的瓶子，旁边有水果、铁丝扣这类函数零件的用这个。
   做法：样稿里每瓶改了哪几个键，就只换原文那一条里的那几个键，别的字一个不动；样稿里的共用函数收成一小段，放在这批第一瓶的前面。
   只改给它的那份文件，不碰 bot/；改完用 比零件.mjs 核对。
   用法：node 最终方案/工具/逐瓶复查/并函数瓶.mjs <瓶型文件的副本> <样稿 b.js> <id,id…> ["共用函数这段的说明"]
   样稿的写法（写样稿的人要守）：
     (() => {
       const …共用函数…;
       put('id', { 键: 值, … });      一瓶一条，值写全，不引用原来的数据（不写 d.labels[0] 这种）
     })();
   原文不是单独一条 A('id', {…}) 写的（用共用函数搭的瓶子），会报出来，要手工并。 */
import { readFileSync, writeFileSync } from 'node:fs';
const [file, bf, idl, note = '复查时改过的零件'] = process.argv.slice(2); if (!idl) { console.error('用法见文件开头'); process.exit(2); }
const ids = idl.split(','), die = m => { console.error(m); process.exit(1); };
/* 从 i 起跳过一段字符串、注释；不是就原样返回 */
const skip = (s, i) => { const c = s[i], d = s[i + 1]; if (c === '/' && d === '/') { const e = s.indexOf('\n', i); return e < 0 ? s.length : e; } if (c === '/' && d === '*') return s.indexOf('*/', i) + 2; if (c === "'" || c === '"') { let k = i + 1; while (s[k] !== c) k += s[k] === '\\' ? 2 : 1; return k + 1; }
  if (c === '`') { let k = i + 1; while (s[k] !== '`') { if (s[k] === '\\') k += 2; else if (s[k] === '$' && s[k + 1] === '{') k = close(s, k + 1); else k++; } return k + 1; } return i; };
/* 括号从 i 开始，返回配对的那个后面一位 */
function close(s, i) { let n = 0; for (let k = i; k < s.length;) { const j = skip(s, k); if (j !== k) { k = j; continue; } if ('([{'.includes(s[k])) n++; if (')]}'.includes(s[k])) { n--; if (!n) return k + 1; } k++; } die('括号没配上'); }
/* 对象的字拆成一个个键：[{ key, a, z }]，a–z 是“键: 值”在 s 里的位置 */
const keys = (s, i) => { const e = close(s, i) - 1, o = []; let k = i + 1; while (k < e) { while (k < e && /[\s,]/.test(s[k])) k++; const j0 = skip(s, k); if (j0 !== k && !/['"]/.test(s[k])) { k = j0; continue; } if (k >= e) break; const a = k; while (k < e && s[k] !== ',') { const j = skip(s, k); if (j !== k) { k = j; continue; } k = '([{'.includes(s[k]) ? close(s, k) : k + 1; } let z = k; while (/\s/.test(s[z - 1])) z--; const t = s.slice(a, z), m = /^(?:'([\w-]+)'|([\w$]+))\s*(:|$)/.exec(t); if (!m) die('这个键认不出：' + t.slice(0, 80)); o.push({ key: m[1] || m[2], a, z, t }); } return o; };
let t = readFileSync(file, 'utf8'); const b = readFileSync(bf, 'utf8'), at = id => { const m = new RegExp(`\\bput\\('${id}',\\s*(?:\\w+\\s*=>\\s*\\(\\s*)?\\{`).exec(b); return m ? m.index + m[0].length - 1 : -1; };
/* 共用函数：(() => { … })() 里除了 put('…') 那几条以外的全部，可以夹在两条 put 中间 */
const st = b.indexOf('(() => {') + 8; let help = b.slice(st, close(b, st - 1) - 1); for (let m; (m = /^[ \t]*put\('[\w-]+',/m.exec(help));) { const o = help.indexOf('(', m.index), z = close(help, o); help = help.slice(0, m.index) + help.slice(help[z] === ';' ? z + 1 : z).replace(/^[ \t]*\n/, ''); } help = help.replace(/^\n+|\s+$/g, ''); const used = new Set(), texts = {};
for (const id of ids) { const i = at(id); if (i < 0) die(id + ' 样稿里没有'); const ks = keys(b, i); for (const k of ks) if (/(^|[^\w.$'])d\.\w/.test(k.t)) die(`${id} 的 ${k.key} 引用了原来的数据（d.…），要先写全`); texts[id] = ks; }
/* 共用函数的名字：只认最外面一层的 const，函数里面的变量不算（2026-12-24 改：原来会把里面的 at 之类也当成共用的，并出来打不开） */
const names = []; for (let k = 0; k < help.length;) { const j = skip(help, k); if (j !== k) { k = j; continue; } if ('([{'.includes(help[k])) { k = close(help, k); continue; }
  const m = /^const\s+/.exec(help.slice(k, k + 24)); if (!m || /[\w$.]/.test(help[k - 1] || ' ')) { k++; continue; } k += m[0].length; let a = k; for (;;) { if (k >= help.length || help[k] === ',' || help[k] === ';') { const n = /^(?:\s|\/\*[\s\S]*?\*\/|\/\/[^\n]*\n)*([\w$]+)\s*=/.exec(help.slice(a, k)); if (n) names.push(n[1]); if (help[k] !== ',') break; a = ++k; continue; } const q = skip(help, k); k = q !== k ? q : '([{'.includes(help[k]) ? close(help, k) : k + 1; } }
const all = Object.values(texts).flat().map(k => k.t).join('\n'); for (const n of names) if (n !== 'put' && new RegExp(`(^|\\.\\.\\.|[^\\w$.'])${n.replace('$', '\\$')}(?![\\w$'])`).test(all)) used.add(n);
help = help.replace(/,?\s*put = \(id, \w+\) => \{[^\n]*?\}(?=;|,)/, '').replace(/^\s*const put = [^\n]*\n/m, '');
/* 名字和文件里已有的撞了，就加个 2 */
const ren = {}; for (const n of used) if (new RegExp(`(const|let|,|function)\\s*${n}\\s*[=(]`).test(t) || new RegExp(`\\b${n}\\b`).test((/^\s*const A = BOT\.add[^\n]*/m.exec(t) || [''])[0])) { let q = n + '2'; while (new RegExp(`\\b${q}\\b`).test(t)) q += '2'; ren[n] = q; }
const swap = s => { for (const n in ren) s = s.replace(new RegExp(`(^|\\.\\.\\.|[^\\w$.'])${n}(?![\\w$':])`, 'gm'), (_, p) => p + ren[n]); return s; };
for (const id of ids) { const m = `A('${id}', {`, i = t.indexOf(m); if (i < 0 || t.split(m).length !== 2) die(id + ' 原文不是单独一条写的，要手工并'); const o = i + m.length - 1; let ks = keys(t, o), adds = [];
  for (const k of texts[id].slice().reverse()) { const old = ks.find(q => q.key === k.key), nt = swap(k.t); if (/^\w+\s*:\s*undefined$/.test(nt)) { if (old) { let z = old.z; while (/[\s,]/.test(t[z])) z++; t = t.slice(0, old.a) + t.slice(z); } } else if (old) t = t.slice(0, old.a) + nt + t.slice(old.z); else adds.unshift(nt); ks = keys(t, o); }
  if (adds.length) { const g = ks.find(q => q.key === 'glass') || ks.at(-1); t = t.slice(0, g.z) + ', ' + adds.join(', ') + t.slice(g.z); } console.log(id, '换了', texts[id].map(k => k.key).join(' ')); }
if (used.size) { const i = Math.min(...ids.map(id => t.indexOf(`A('${id}', {`))); let p = t.lastIndexOf('\n', i) + 1; const up = t.lastIndexOf('\n\n', i); if (up > 0 && /^\s*\/\*/.test(t.slice(up + 2))) p = up + 2;   // 连着上面那行说明一起，放在说明前面
  const pr = [...used].map(n => ren[n] ? `${n}: ${ren[n]}` : n).join(', '); t = t.slice(0, p) + `  /* ${note} */\n  const { ${pr} } = (() => {\n${help.split('\n').map(l => l.trim() ? '  ' + l : l).join('\n')}\n    return { ${[...used].join(', ')} };\n  })();\n\n` + t.slice(p); console.log('共用函数', pr); }
writeFileSync(file, t);

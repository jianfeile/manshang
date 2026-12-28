#!/usr/bin/env node
/* 点头以后用：把重画过的图案（样稿 art.js）并进画法文件的副本。原来画这几张的那几句拿掉，样稿整段放进一对大括号里，摆在第一句原来的位置。
   名字撞不上（大括号里的名字只在里面有效），图案的名字和个数不变，别的图案一个字不动。
   只改给它的那份文件，不碰 bot/；改完用 比一比.mjs 核对。
   用法：node 最终方案/工具/逐瓶复查/并图案.mjs <画法文件的副本> <样稿 art.js> ["这一段的说明"] */
import { readFileSync, writeFileSync } from 'node:fs';
const [file, af, note = '复查时重画的'] = process.argv.slice(2); if (!af) { console.error('用法见文件开头'); process.exit(2); }
const die = m => { console.error(m); process.exit(1); };
const skip = (s, i) => { const c = s[i], d = s[i + 1]; if (c === '/' && d === '/') { const e = s.indexOf('\n', i); return e < 0 ? s.length : e; } if (c === '/' && d === '*') return s.indexOf('*/', i) + 2; if (c === "'" || c === '"') { let k = i + 1; while (s[k] !== c) k += s[k] === '\\' ? 2 : 1; return k + 1; }
  if (c === '`') { let k = i + 1; while (s[k] !== '`') { if (s[k] === '\\') k += 2; else if (s[k] === '$' && s[k + 1] === '{') k = close(s, k + 1); else k++; } return k + 1; } return i; };
function close(s, i) { let n = 0; for (let k = i; k < s.length;) { const j = skip(s, k); if (j !== k) { k = j; continue; } if ('([{'.includes(s[k])) n++; if (')]}'.includes(s[k])) { n--; if (!n) return k + 1; } k++; } die('括号没配上'); }
let t = readFileSync(file, 'utf8'); const a = readFileSync(af, 'utf8'), i0 = a.indexOf('(() => {'); if (i0 < 0) die('样稿不是 (() => { … })(); 的写法'); const inner = a.slice(i0 + 8, close(a, i0 + 7) - 1).replace(/^\s*\n|\s+$/g, ''), names = [...new Set([...inner.matchAll(/\bA(?:RT)?\.add\(\s*'([\w-]+)'/g)].map(m => m[1]))]; if (!names.length) die('样稿里没有图案');
const count = s => [...s.matchAll(/[\w.$]+\(\s*'([\w-]+)',/g)].filter(m => names.includes(m[1])).length; const cut = [];
for (const n of names) { const m = [...t.matchAll(new RegExp(`(^|[\\s;}])((?:[\\w$]+\\.)?[\\w$]+)\\('${n}',`, 'g'))]; if (m.length !== 1) die(`${n} 在原文里出现 ${m.length} 次，要手工并`); let s = m[0].index + m[0][1].length, z = close(t, s + m[0][2].length), whole = false; if (t[z] === ';') z++; else die(n + ' 不是单独一句，要手工并');
  const ls = t.lastIndexOf('\n', s) + 1, le = t.indexOf('\n', z); if (!t.slice(ls, s).trim() && !t.slice(z, le).trim()) { whole = true; s = ls; z = le + 1; const up = t.lastIndexOf('\n', ls - 2) + 1, cm = t.slice(up, ls).trim(); if (/^\/\*.*\*\/$/.test(cm) && !cm.includes('-----')) s = up; /* 上面那行说明一起拿掉，样稿自己带说明 */ } else while (t[z] === ' ') z++;
  cut.push([s, z, whole]); }
/* 从后往前删，样稿放在最前面那句整行的位置；一句整行的都没有，就放在文件最后 */
cut.sort((a, b) => b[0] - a[0]); const home = cut.filter(c => c[2]).at(-1); let pos = home ? home[0] : t.lastIndexOf('\n})();') + 1; for (const [s, z] of cut) { t = t.slice(0, s) + t.slice(z); if (s < pos) pos -= z - s; }
t = t.slice(0, pos) + `  /* ---------- ${note} ---------- */\n  {\n${inner.split('\n').map(l => l.trim() ? '  ' + l : l).join('\n')}\n  }\n` + t.slice(pos); if (count(t) !== names.length) die('并完以后数目不对'); writeFileSync(file, t); console.log('图案并好', names.join(' '));

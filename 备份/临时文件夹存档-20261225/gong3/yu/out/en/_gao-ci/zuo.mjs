const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../../../..'), _CAO = _lu('../../../../..');
/* 把“序号|译文”的稿子变成一份译文：node zuo.mjs <批名> <份号> <稿子.txt> [最多几个字母]
   序号是源文里第几条（从 1 数）。只写 out/en/bu/ */
import { readFileSync, writeFileSync } from 'fs';
const Y = (_CAO + '/gong3/yu/'), [, , N, P, F, MAX = '0'] = process.argv;
const src = JSON.parse(readFileSync(`${Y}zi/${N}.json`, 'utf8')), K = Object.keys(src), o = {}, seen = new Set(); let bad = 0;
const lines = readFileSync(`${Y}out/en/_gao-ci/${F}`, 'utf8').split('\n').filter(x => x.trim());
for (const l of lines) { const m = l.match(/^(\d+)\|(.*)$/); if (!m) { console.log('认不出：', l); bad++; continue; } const i = +m[1], t = m[2].trim(); if (i < 1 || i > K.length) { console.log('序号不对：', l); bad++; continue; } if (seen.has(i)) { console.log('重了：', l); bad++; } seen.add(i); if (!t) { console.log('空的：', l); bad++; continue; } if (+MAX && t.length > +MAX) { console.log(`太长 ${t.length}：`, i, t); bad++; } if (/["']/.test(t)) { console.log('直引号：', l); bad++; } o[K[i - 1]] = t; }
const a = [...seen].sort((x, y) => x - y), miss = []; for (let i = a[0]; i <= a[a.length - 1]; i++) if (!seen.has(i)) miss.push(i); if (process.argv[6] !== 'bu' && miss.length) { console.log('中间漏了：', miss.join(' ')); bad++; }
writeFileSync(`${Y}out/en/bu/${N}.${P}.json`, JSON.stringify(o, null, 0).replace(/","/g, '",\n"') + '\n'); console.log(`${N}.${P}.json`, Object.keys(o).length, '条', a[0], '–', a[a.length - 1], bad ? `毛病 ${bad}` : '没毛病');

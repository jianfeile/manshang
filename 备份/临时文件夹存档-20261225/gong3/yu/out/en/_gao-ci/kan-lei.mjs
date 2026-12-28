const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../../../..'), _CAO = _lu('../../../../..');
/* 按用处看源文，带序号：node kan-lei.mjs <批名> <shi 里的一段字> [从第几条] [几条] */
import { readFileSync } from 'fs';
const Y = (_CAO + '/gong3/yu/'), [, , N, W, A = '1', C = '999'] = process.argv, s = JSON.parse(readFileSync(`${Y}zi/${N}.json`, 'utf8')), K = Object.keys(s);
const l = K.map((k, i) => [i + 1, k, s[k]]).filter(([, , v]) => [].concat(v.shi || '').join('；').includes(W)); console.log(W, l.length); for (const [i, k, v] of l.slice(+A - 1, +A - 1 + +C)) console.log(i + '|' + (v.zh === k ? k : k + ' = ' + v.zh) + ([].concat(v.shi).length > 1 ? ' 〔' + [].concat(v.shi).join('；') + '〕' : ''));

const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../../../..'), _CAO = _lu('../../../../..');
/* 带序号看源文：node kan-yuan.mjs <批名> <从> <到> */
import { readFileSync } from 'fs';
const Y = (_CAO + '/gong3/yu/'), [, , N, A, B] = process.argv, s = JSON.parse(readFileSync(`${Y}zi/${N}.json`, 'utf8')), K = Object.keys(s);
for (let i = +A; i <= Math.min(+B, K.length); i++) { const v = s[K[i - 1]]; console.log(i + '|' + (typeof v === 'string' ? (v === K[i - 1] ? v : K[i - 1] + ' = ' + v) : K[i - 1] + (v.zh === K[i - 1] ? '' : ' = ' + v.zh) + ' 〔' + [].concat(v.shi || '').join('；') + '〕')); }

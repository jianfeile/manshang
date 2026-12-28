const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../../../..'), _CAO = _lu('../../../../..');
/* 只看不改：node kan.mjs <批名> <前缀,前缀…>  打印中文（和已有的英文） */
import { readFileSync, readdirSync } from 'fs';
const R = (_CAO + '/gong3/yu/'); const [, , B, P, E] = process.argv;
const s = JSON.parse(readFileSync(R + 'zi/' + B + '.json', 'utf8')), o = {};
for (const f of readdirSync(R + 'out/en/bu').filter(f => f.startsWith(B + '.')).sort((a, b) => a.split('.').at(-2) - b.split('.').at(-2))) Object.assign(o, JSON.parse(readFileSync(R + 'out/en/bu/' + f, 'utf8')));
const ps = (P || '').split(',').filter(Boolean);
for (const k in s) { if (ps.length && !ps.some(p => k === p || k.startsWith(p + '.'))) continue; console.log(k + '\t' + (E === 'en' ? '' : (s[k].zh || s[k]) + (E ? '\n\t' : '')) + (E ? (o[k] ?? '——') : '')); }

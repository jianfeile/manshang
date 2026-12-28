const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../../../..'), _CAO = _lu('../../../../..');
/* 看源文：node kan.mjs <批号 1|2|3> <从> <到>   每条后面带最多几个字母 */
import { readFileSync } from 'fs';
const Y = (_CAO + '/gong3/yu/'), [, , b, a, z] = process.argv;
const s = JSON.parse(readFileSync(`${Y}zi/hong-jiu-${b}.json`, 'utf8')); let i = 0;
for (const k in s) { i++; if (i < +a || i > +z) continue; const h = (s[k].zh.match(/[\u3400-\u9fff]/g) || []).length; console.log(`${i}|${k}|≤${h > 12 ? Math.min(165, Math.floor(h * 4.6)) : 165}|${s[k].jiu}|${s[k].zh}`); }

const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../../../..'), _CAO = _lu('../../../../..');
// 看资料用：node kan.mjs <哪一栏> <值>  列出用到这个值的酒（只读）
import { readFileSync } from 'fs'; globalThis.window = globalThis;
new Function(readFileSync((_CAO + '/hong-src/data/data/list.js'), 'utf8'))();
const H = globalThis.HONG, [, , f, v, n = '40'] = process.argv;
const g = (w, f) => f.split('.').reduce((a, k) => a && a[k], w);
const l = H.wines.filter(w => { const x = g(w, f); return Array.isArray(x) ? x.includes(v) : x === v; });
console.log(v, l.length); for (const w of l.slice(0, +n)) console.log('  ', w.id, '|', w.name, '|', w.reg, '|', w.type, '|', w.gr && w.gr.map((x, i) => x + (w.pct && w.pct[i] ? ' ' + w.pct[i] : '')).join(','), '|', w.vin);

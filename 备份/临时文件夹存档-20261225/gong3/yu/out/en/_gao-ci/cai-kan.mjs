const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../../../..'), _CAO = _lu('../../../../..');
/* 看资料用：node cai-kan.mjs 菜名 菜名 …  哪几款酒配了这道菜（只读） */
import { readFileSync } from 'fs'; globalThis.window = globalThis;
new Function(readFileSync((_CAO + '/hong-src/data/data/list.js'), 'utf8'))(); const H = globalThis.HONG;
for (const v of process.argv.slice(2)) { const l = H.wines.filter(w => (w.fd || '').split('|').includes(v)); console.log(v, l.length, l.slice(0, 4).map(w => `${w.name} [${w.type}] ${w.fd}`).join(' ;; ')); }

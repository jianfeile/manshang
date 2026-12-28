const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../..'), _CAO = _lu('../../..');
import { readFileSync, readdirSync } from 'node:fs';
const base=(_BAO + '/bot/dev/out/hong/data/');
const ids='w-sassicaia w-tignanello w-gaja-barbaresco w-masseto w-ornellaia w-luce w-solaia w-opus-one w-screaming-eagle w-silver-oak-napa w-the-prisoner w-barefoot-cabernet w-caymus-napa-cabernet w-apothic-red'.split(' ');
const want={w_:1};
for (const f of ['t-38.js','t-40.js','t-44.js','t-45.js','t-16.js']) { const s=readFileSync(base+f,'utf8'); console.log(f, s.slice(0,600)); console.log('....'); }

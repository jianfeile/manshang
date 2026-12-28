const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../..'), _CAO = _lu('../../..');
import { readFileSync } from 'node:fs'; import vm from 'node:vm';
const c = vm.createContext({}); c.window = c; vm.runInContext(readFileSync((_BAO + '/bot/dev/out/hong/data/list.js'),'utf8'), c);
const H = vm.runInContext('HONG', c);
console.log(Object.keys(H), H.wines.length);
const ids = 'w-sassicaia w-tignanello w-gaja-barbaresco w-masseto w-ornellaia w-luce w-solaia w-opus-one w-screaming-eagle w-silver-oak-napa w-the-prisoner w-barefoot-cabernet w-caymus-napa-cabernet w-apothic-red'.split(' ');
for (const id of ids) console.log(JSON.stringify(H.wines.find(w=>w.id===id)||('没有 '+id)));
console.log('--- barefoot/family');
for (const w of H.wines) if (/barefoot|sassicaia|tignanello|gaja|masseto|ornellaia|luce|solaia|opus|eagle|silver-oak|prisoner|caymus|apothic/i.test(w.id)) console.log(w.id, w.name, '|', w.zh, '|', w.vin, '|', w.maker);

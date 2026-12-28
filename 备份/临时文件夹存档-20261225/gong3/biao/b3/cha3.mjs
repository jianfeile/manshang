const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../..'), _CAO = _lu('../../..');
import { readFileSync, readdirSync } from 'node:fs'; import vm from 'node:vm';
const base=(_BAO + '/bot/dev/out/hong/data/');
const ids='w-sassicaia w-tignanello w-gaja-barbaresco w-masseto w-ornellaia w-luce w-solaia w-opus-one w-screaming-eagle w-silver-oak-napa w-the-prisoner w-barefoot-cabernet w-caymus-napa-cabernet w-apothic-red'.split(' ');
const T={}; const c=vm.createContext({HONG:{say(o){Object.assign(T,o)}},window:{}}); 
for (const f of readdirSync(base).filter(f=>/^t-\d+\.js$/.test(f))) { try { vm.runInContext(readFileSync(base+f,'utf8'),c); } catch(e) { console.log('ERR',f,e.message.slice(0,80)); } }
for (const id of ids) { const t=T[id]; if(!t){console.log('无',id);continue;} console.log('=====',id, Object.keys(t).join(',')); console.log('label', JSON.stringify(t.label)); console.log('fake', JSON.stringify(t.fake)); console.log('story', JSON.stringify(t.story||t.lai||t.from||t.his)); for (const k in t) if (typeof t[k]!=='undefined' && /标|label|Label/.test(JSON.stringify(t[k])) && !['label','fake'].includes(k)) console.log('  *',k, JSON.stringify(t[k])); }

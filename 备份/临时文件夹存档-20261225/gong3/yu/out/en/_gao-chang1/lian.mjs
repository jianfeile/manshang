const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../../../..'), _CAO = _lu('../../../../..');
/* 只看不改：名酒长介绍里 src、fake.src 的名字和网址，还有标签上的原字、替代酒的 id */
import { readFileSync, readdirSync } from 'fs';
const P = (_CAO + '/hong-src/data/data/'); globalThis.window = globalThis;
new Function(readFileSync(P + 'list.js', 'utf8'))(); const H = globalThis.HONG, SAY = {}; H.say = o => Object.assign(SAY, o); H.rsay = () => {};
for (const f of readdirSync(P).filter(f => /^t-\d+\.js$/.test(f))) new Function(readFileSync(P + f, 'utf8'))();
for (const id of process.argv[2].split(',')) { const o = SAY[id] || {}; console.log('##', id);
  for (const [k, v] of [['src', o.src], ['fake', (H.fake && H.fake[id] || o.fake || {}).src]]) (v || []).forEach((x, i) => console.log(k + '.' + i, '|', x[0], '|', x[1]));
  console.log('label |', (o.label || []).map(x => x[0]).join(' ; ')); console.log('alt |', (o.alt || []).map(x => x[0]).join(' ; ')); console.log('serve |', JSON.stringify(o.serve || {})); }

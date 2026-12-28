const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../../../..'), _CAO = _lu('../../../../..');
/* 从 zhu-shu 的译文里挑出原料名、装饰名、杯子名、要压的料、小料、杯口蘸的，写成 noms.json：专名 "!"，别的 "" */
import { readFileSync, writeFileSync } from 'fs';
const Y = (_CAO + '/gong3/yu/'), S = JSON.parse(readFileSync(Y + 'zi/zhu-shu.json', 'utf8')), O = JSON.parse(readFileSync(Y + 'out/en/zhu-shu.json', 'utf8'));
/* 句子中间也要大写的：牌子、地名开头的 */
const UP = new Set(['Campari', 'Aperol', 'Green Chartreuse', 'Scotch whisky', 'Islay whisky', 'Japanese whisky', 'Old Tom gin', 'PX sherry', 'Cocchi Americano', 'Dubonnet', 'Suze', 'Crème Yvette', 'Bénédictine', 'Galliano', 'Becherovka', 'Amaro Nonino', 'Amaro Montenegro', 'Fernet-Branca', 'Underberg', 'Angostura bitters', 'Peychaud’s bitters', 'Bloody Mary mix', 'Seedlip Spice 94', 'Seedlip Garden 108']);
const want = x => /^原料名|^GARN\.|^FRESH\.|^BASES\.|杯子名字|\.muddle\.1（|\.add\.\d+\.0（|\.rim（/.test(x), N = {}, hit = new Set();
for (const k in S) if ([].concat(S[k].shi).some(want)) { const t = O[k]; if (!t) { console.log('没译：', k); continue; } N[t] = UP.has(t) ? '!' : ''; if (UP.has(t)) hit.add(t); }
for (const t of UP) if (!hit.has(t)) console.log('专名单子里有、译文里没有：', t);
writeFileSync(Y + 'out/en/noms.json', JSON.stringify(N, null, 0).replace(/,"/g, ',\n"') + '\n'); console.log(Object.keys(N).length, '条，专名', hit.size);

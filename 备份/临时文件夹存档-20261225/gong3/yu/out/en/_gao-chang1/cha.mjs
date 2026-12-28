const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../../../..'), _CAO = _lu('../../../../..');
/* 只查一份：node cha.mjs <批名> <第几份>，用的还是项目里的 yan.mjs */
import { readFileSync, writeFileSync } from 'fs'; import { execFileSync } from 'child_process'; import { tmpdir } from 'os';
const R = (_CAO + '/gong3/yu/'); const [, , B, N] = process.argv;
const s = JSON.parse(readFileSync(R + 'zi/' + B + '.json', 'utf8')), t = JSON.parse(readFileSync(R + `out/en/bu/${B}.${N}.json`, 'utf8'));
const a = {}; for (const k in t) { if (k in s) a[k] = s[k]; else console.log('没有这个钥匙', k); }
const T = tmpdir(); writeFileSync(T + '/cha-a.json', JSON.stringify(a)); writeFileSync(T + '/cha-b.json', JSON.stringify(t));
let r = execFileSync('node', [R + 'gongju/yan.mjs', 'en', T + '/cha-a.json', T + '/cha-b.json', '400'], { encoding: 'utf8' });
r = r.split('\n').map(l => { const m = l.match(/太长（(\d+) 个汉字译成 (\d+) 个字母）/); return m ? l + `  [限 ${Math.floor(m[1] * 4.6)}]` : l; }).join('\n'); console.log(r);

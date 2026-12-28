const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../..'), _CAO = _lu('../../..');
/* 瓶子的名字：id、原料名、瓶上的中文全名、短名、外文名 */
import { readFileSync, readdirSync } from 'fs'; import vm from 'vm';
const YC = (_BAO + '/bot/dev/out/yc/'); const c = vm.createContext({ console, Math, document: { documentElement: { lang: 'zh-CN' } }, addEventListener() { } }); c.window = c;
for (const f of ['js/bottle.js', ...readdirSync(YC + 'js/b').filter(f => f.endsWith('.js')).map(f => 'js/b/' + f), 'js/data.js']) try { vm.runInContext(readFileSync(YC + f, 'utf8'), c, { filename: f }); } catch (e) { console.log('!!', f, e.message); }
export const DEF = vm.runInContext('BOT.DEF', c), ING = vm.runInContext('DATA.ING', c);
if (process.argv[2] === 'list') for (const id in DEF) { const d = DEF[id]; console.log([id, (ING[id] || {}).zh, d.zh, d.short, d.en].join(' | ')); }

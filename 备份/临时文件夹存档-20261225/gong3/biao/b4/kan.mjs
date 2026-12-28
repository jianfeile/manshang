const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../..'), _CAO = _lu('../../..');
// 把 b4.js 里每一款的参数和说明打出来（离线，不画）
import fs from 'fs'; import vm from 'vm';
const s = fs.readFileSync((_BAO + '/bot/dev/out/biao/b/b4.js'), 'utf8'), Z = {};
const ctx = { TAG: { zhen: (id, o) => { Z[id] = o; } }, Path2D: class { constructor() { } }, CanvasRenderingContext2D: class { }, console }; ctx.window = ctx; vm.createContext(ctx); vm.runInContext(s, ctx);
for (const [k, o] of Object.entries(Z)) { console.log(`\n${k}  把握 ${o.bawo}  宽 ${o.w} 高 ${JSON.stringify(o.y)} 帽 ${JSON.stringify(o.cap)} 玻璃 ${o.glass || '-'} 烫 ${o.foil || '-'}${o.more ? ' 另贴 ' + o.more.map(m => m.id + '/' + (m.mat || 'paper')) : ''}`); console.log('  说：' + o.shuo); for (const [n, u] of o.src || []) console.log('  源：' + n + '  ' + u); }

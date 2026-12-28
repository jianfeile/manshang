// 只读校验：20 瓶新接的瓶口玻璃（第一批 15 瓶，第二批 5 瓶），和同高度的盖子之间还剩多少余量。不改任何文件。
// 只管“玻璃会不会从盖子里戳出来”。通过不等于瓶口补好了：没补瓶口的旧瓶子多半也会通过，瓶口像不像要看图。
// 用法：node 最终方案/工具/瓶口余量.mjs <bot 目录>        例：node 最终方案/工具/瓶口余量.mjs bot
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
const dir = process.argv[2] || 'bot', read = f => readFileSync(join(dir, f), 'utf8');
const ctx = vm.createContext({}); ctx.window = ctx;
vm.runInContext(read('js/bottle.js'), ctx);
for (const m of read('index.html').matchAll(/<script src="(js\/b\/[^"]+)"/g)) vm.runInContext(read(m[1]), ctx);
// rings() 在 bottle.js 的闭包里，外面拿不到：把那一段源码原样取出来单独跑（bottle.js:22–33）
const L = read('js/bottle.js').split('\n'), i0 = L.findIndex(l => l.includes('function rings(')), i1 = L.findIndex((l, i) => i > i0 && l.includes('put(P[P.length - 1].v); return out;'));
const rings = vm.runInContext(`(() => { const { abs, min, max, hypot, ceil } = Math, clamp = (x, a, b) => x < a ? a : x > b ? b : x, mix = (a, b, k) => a + (b - a) * k; ${L.slice(i0, i1 + 2).join('\n')}; return rings; })()`, ctx);
// 每瓶从哪个高度开始查：这次新接的第一圈再往下 0.12 厘米（更低的地方这次没动）
const FROM = { svermouth: 28.88, bianco: 28.88, dvermouth: 28.88, oloroso: 28.28, px: 28.28, marsala: 27.28, port: 24.28, cocchi: 27.28, quinq: 28.28, kijoshu: 21.28, yuzusake: 28.28, prosecco: 27.13, champagne: 25.93, montenegro: 26.08, beet: 22.68, agave: 18.24, bitters: 16.70, triple: 19.5, syrup: 28.34, grenadine: 28.34 };
// 零件的轮廓按 bottle.js:88 的默认值建：圆角 .12、封底、平顶
const prof = q => rings(q.body, null, { heel: q.heel ?? .12, base: q.base !== false, top: q.top || 'flat' }).map(r => [r[0] + (q.at ? q.at[1] : 0), r[1]]);
// 一条轮廓在某高度的半径（同一高度有几段时取最大，和 bottle.js:51 的取法一样）
const at = (R, y) => { let b = null; for (let k = 1; k < R.length; k++) { const a = R[k - 1], c = R[k], lo = Math.min(a[0], c[0]), hi = Math.max(a[0], c[0]); if (y < lo - 1e-6 || y > hi + 1e-6) continue; const v = hi - lo < 1e-6 ? Math.max(a[1], c[1]) : a[1] + (c[1] - a[1]) * (y - a[0]) / (c[0] - a[0]); if (b == null || v > b) b = v; } return b; };
let bad = 0;
for (const id in FROM) {
  const d = ctx.BOT.DEF[id], R = rings(d.body, null, { heel: d.heel ?? .5, top: 'lip' }), G = R.slice(0, R.length - 2);   // 最后两圈是瓶口内孔，不算外轮廓
  const caps = (d.cap || []).filter(q => q.body).map(prof), stay = (d.parts || []).filter(q => q.body && q.body[0][0] < Math.max(...d.body.map(p => p[0])) - .5).map(prof);
  const mouth = Math.max(...d.body.map(p => p[0])), capTop = Math.max(...caps.flat().map(r => r[0])), capBot = Math.min(...caps.flat().map(r => r[0]));
  const stayTop = stay.length ? Math.max(...stay.flat().map(r => r[0])) : null;
  const S = []; for (let i = 1; i < G.length; i++) for (let k = 0; k < 6; k++) { const y = G[i - 1][0] + (G[i][0] - G[i - 1][0]) * k / 6, r = G[i - 1][1] + (G[i][1] - G[i - 1][1]) * k / 6; if (y >= FROM[id]) S.push([y, r]); } S.push(G[G.length - 1]);
  let m = [9, 0, 0, 0]; for (const [y, r] of S) { const cs = caps.map(C => at(C, y)).filter(v => v != null); if (!cs.length) continue; const c = Math.min(...cs); if (c - r < m[0]) m = [c - r, y, r, c]; }
  const show = mouth - (stayTop ?? capBot), ok = m[0] >= .04 - 1e-9 && mouth <= capTop - .05 && show >= .9 - 1e-9; if (!ok) bad++;
  console.log(`${ok ? '通过' : '不过'} ${id.padEnd(10)} 瓶口顶 ${mouth}  盖 ${capBot}–${capTop}（盖顶比瓶口高 ${(capTop - mouth).toFixed(2)}）  ${stayTop == null ? '没有颈套，盖底以上露出 ' + (mouth - capBot).toFixed(2) : '颈套顶 ' + stayTop + '，其上露出玻璃 ' + (mouth - stayTop).toFixed(2)}  最小余量 ${m[0].toFixed(3)}（y=${m[1].toFixed(2)}：玻璃 ${m[2].toFixed(3)}／盖 ${m[3].toFixed(3)}）  倒酒缩放 ${Math.min(.8, Math.max(.44, 12.2 / mouth)).toFixed(4)}`);
}
console.log(bad ? `有 ${bad} 瓶不过` : Object.keys(FROM).length + ' 瓶全部通过（规则：余量 ≥ 0.04 厘米；瓶口顶至少比盖顶低 0.05 厘米；颈套或盖底以上露出玻璃 ≥ 0.9 厘米）');

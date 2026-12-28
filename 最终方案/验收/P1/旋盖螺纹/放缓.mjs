/* 第二步：把 算螺纹.mjs 算出来的螺纹坡度放缓。一道三圈 [y-h,r][y,R][y+h,r]，h 加宽到道距的一半少一点（最多 .175），凸出打八折，圆角 .1。
   为什么：坡太陡，普通屏幕上螺纹沟里会出一串串小黑点（2026-12-24 真实倒酒界面 27 瓶对照过）。
   node 放缓.mjs <算螺纹.mjs 的输出> <新瓶口.js> [凸出系数，默认 .8]　　恩德贝格（underberg）瓶口太小，放缓了就看不出螺纹，留第一步的数。 */
import { readFileSync, writeFileSync } from 'node:fs'; const [inp, out, kk = '.8'] = process.argv.slice(2), n3 = v => +v.toFixed(3), say = [];
const s = readFileSync(inp, 'utf8').replace(/^T\('(\w+)', (\[\[.*\]\])\);/gm, (m, id, b) => {
  const a = (0, eval)(b), T = []; for (let i = 0; i + 2 < a.length; i++) { const [p, q, r] = [a[i], a[i + 1], a[i + 2]]; if (p[4] >= .06 && p[4] === q[4] && q[4] === r[4] && Math.abs((q[0] - p[0]) - (r[0] - q[0])) < .004 && q[0] - p[0] < .2 && q[1] - p[1] > .05 && Math.abs(p[1] - r[1]) < .08) { T.push(i); i += 2; } }
  if (!T.length) { say.push(id + ' 没找到螺纹'); return m; }
  const ys = T.map(i => a[i + 1][0]), gap = Math.min(9, ...ys.slice(1).map((y, i) => y - ys[i])), lo = a[T[0] - 1], hi = a[T.at(-1) + 3]; let h = Math.min(.175, gap / 2 - .02); if (lo) h = Math.min(h, ys[0] - lo[0] - .02); if (hi) h = Math.min(h, hi[0] - ys.at(-1) - .04); h = n3(Math.max(h, a[T[0] + 1][0] - a[T[0]][0]));
  for (const i of T) { const [p, q, r] = [a[i], a[i + 1], a[i + 2]], y = q[0], R = n3((p[1] + r[1]) / 2 + (q[1] - (p[1] + r[1]) / 2) * kk), sl = (r[1] - p[1]) / (r[0] - p[0]); const g = Math.min(.1, h * .6); a[i] = [n3(y - h), n3(p[1] - sl * (h - (y - p[0]))), , , n3(g)]; a[i + 1] = [y, R, , , n3(g)]; a[i + 2] = [n3(y + h), n3(r[1] + sl * (h - (r[0] - y))), , , n3(g)]; }
  if (a.some((p, i) => i && p[0] < a[i - 1][0] - 1e-9)) say.push(id + ' 高度倒了'); say.push(`${id} ${T.length} 道 半宽 ${h}`);
  return `T('${id}', [${a.map(p => '[' + Array.from(p, (x, i) => i in p && x != null ? String(n3(x)).replace(/^0\./, '.') : '').join(', ') + ']').join(', ')}]);`; });
writeFileSync(out, s); console.log(say.join('\n'));

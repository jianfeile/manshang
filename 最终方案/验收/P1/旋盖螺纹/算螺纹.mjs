const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../..'), _CAO = _lu('../../../../备份/临时文件夹存档-20261225');
/* 给旋盖的瓶子在瓶口补螺纹：只动盖底以上、盖着时看不见的那一段，换 body，别的都不动。
   node gen.mjs <输出 b.js> id[:道数[:至少收细多少]] …    写了第三个数，就从盖底起整段收细（下面的旧瓶颈离盖子接缝太近时用）
   盖子的半径照引擎自己的 rings() 算（盖子上下边有圆角、几截盖子的接缝会往里收），和 瓶口余量.mjs 同一套口径。
   离盖子不够 0.05 时，把螺纹那一段的玻璃收细一点（最多 0.1 厘米），还不够就少做一道。 */
import { defs } from '../../../工具/逐瓶复查/公用.mjs'; import { writeFileSync, readFileSync } from 'node:fs'; import vm from 'node:vm';
const [out, ...ids] = process.argv.slice(2), D = defs(), n3 = v => +v.toFixed(3), res = [], say = [], GAP = .05;
const L = readFileSync((_BAO + '/bot/js/bottle.js'), 'utf8').split('\n'), i0 = L.findIndex(l => l.includes('function rings(')), i1 = L.findIndex((l, i) => i > i0 && l.includes('put(P[P.length - 1].v); return out;'));
const rings = vm.runInNewContext(`(() => { const { abs, min, max, hypot, ceil } = Math, clamp = (x, a, b) => x < a ? a : x > b ? b : x, mix = (a, b, k) => a + (b - a) * k; ${L.slice(i0, i1 + 2).join('\n')}; return rings; })()`);
const prof = q => rings(q.body, null, { heel: q.heel ?? .12, base: q.base !== false, top: q.top || 'flat' }).map(r => [r[0], r[1]]);
const at = (R, y) => { let b = null; for (let k = 1; k < R.length; k++) { const a = R[k - 1], c = R[k], lo = Math.min(a[0], c[0]), hi = Math.max(a[0], c[0]); if (y < lo - 1e-6 || y > hi + 1e-6) continue; const v = hi - lo < 1e-6 ? Math.max(a[1], c[1]) : a[1] + (c[1] - a[1]) * (y - a[0]) / (c[0] - a[0]); if (b == null || v > b) b = v; } return b; };
for (const it of ids) {
  const [id, mx = 3, fd] = it.split(':'), d = D[id], b = d.body, top = Math.max(...b.map(p => p[0])), K = (d.cap || []).filter(p => p.body && !p.at).map(prof), P = (d.parts || []).filter(p => p.body && !p.at);
  const capLo = Math.min(...K.flatMap(C => C.map(q => q[0]))), stay = P.length ? Math.max(...P.flatMap(p => p.body.map(q => q[0]))) : -9, lim = Math.max(capLo, stay);
  const g = y => { let r = null; for (let i = 1; i < b.length; i++) { const [a, ar] = b[i - 1], [c, cr] = b[i]; if (y >= a - 1e-9 && y <= c + 1e-9) r = Math.max(r ?? 0, Math.abs(c - a) < 1e-9 ? Math.max(ar, cr) : ar + (cr - ar) * (y - a) / (c - a)); } return r ?? b.at(-1)[1]; };
  const capR = y => { const v = K.map(C => at(C, y)).filter(x => x != null); return v.length ? Math.min(...v) : 9; }, capMin = (a, c) => { let m = 9; for (let y = a; y <= c + 1e-9; y += .01) m = Math.min(m, capR(y)); return m; };
  const R0 = g(top), k = Math.max(.5, Math.min(1.25, R0 / 1.38)), k1 = Math.max(.75, k), gg = .135 * Math.max(.8, k), want = .088 * k;
  let best = null;
  for (let n = +mx; n >= 1 && !best; n--) for (const q of [1, .88, .78]) for (const sh of [0, .06, .12, .18, -.05]) {   // 螺纹躲开盖子的接缝：整组上下挪一点试
    const ys = [.4, .78, 1.16].slice(0, n).map(v => top - v * k1 * q - sh).filter(y => y - gg > lim + .08 && y + gg < top - .06); if (ys.length < n) continue;
    const room = Math.min(...ys.map(y => capMin(y - .05, y + .05) - GAP - g(y))), base = Math.min(...[0, 1, 2, 3, 4].map(q => capMin(ys.at(-1) - gg, top) - GAP - g(ys.at(-1) - gg + q * (top - ys.at(-1) + gg) / 4)));
    const bu = Math.min(want, Math.max(0, room + .1)), dr = Math.max(0, bu - room, -base); if (dr > .1 || bu < want * .75) continue;
    if (!best || dr < best.dr - .012) best = { ys, bu, dr };
  }
  if (!best) { say.push(`${id} 放不下螺纹（盖住 ${n3(top - lim)}）`); continue; }
  if (fd) best.dr = Math.max(best.dr, +fd); const { ys, bu, dr } = best, low = ys.at(-1) - gg, add = []; let by, br, useBead = false;
  for (const sh of [0, .15, .3, .45, .6]) { by = low - .52 * Math.max(.8, k) - sh; br = Math.min(g(by) + .15 * k, capMin(by - .2, by + .2) - GAP); if ((+mx > 2 || top - lim > 3) && by - .24 > lim + .1 && br - g(by) > .06) { useBead = true; break; } }   // 凸环也躲开盖子的接缝
  const y1 = stay > capLo - .15 ? stay - .1 : lim + .03;   // 有颈套的从颈套里面开始收，看不见
  if (fd && !useBead) add.push([y1, g(y1), , , .02], [y1 + .07, g(y1 + .07) - dr, , , .03]);
  if (useBead) add.push([by - .22, g(by - .22), , , .03], [by - .12, br, , , .05], [by + .1, br, , , .06], [by + .2, g(by + .2) - dr, , , .05]);
  else if (dr > .005 && !fd) { const y0 = Math.max(stay > capLo - .15 ? stay - .1 : lim + .03, low - .22); add.push([y0, g(y0), , , .03], [Math.min(low - .02, y0 + .1), g(y0 + .1) - dr, , , .04]); }
  for (const y of ys.slice().reverse()) add.push([y - gg, g(y - gg) - dr, , , .08], [y, g(y) + bu / .75 - dr, , , .08], [y + gg, g(y + gg) - dr, , , .08]);   // 圆波浪：尖棱在普通屏幕上会碎成一串白点；圆角会削掉峰的四分之一，所以先加回来
  const keep = b.filter(p => p[0] < add[0][0] - .02), last = b.at(-1), body = [...keep, ...add, [top, last[1] - dr, ...Array.from(last).slice(2)]];
  const ser = a => '[' + Array.from(a, (x, i) => i in a && x != null ? (typeof x === 'number' ? String(n3(x)).replace(/^0\./, '.') : x) : '').join(', ') + ']';
  res.push(`T('${id}', [${body.map(ser).join(', ')}]);`); say.push(`${id.padEnd(10)} 盖住 ${n3(top - lim)}，螺纹 ${ys.length} 道，凸出 ${n3(bu)}${dr > .005 ? '，螺纹段收细 ' + n3(dr) : ''}${useBead ? '，下面一道凸环' : ''}`);
}
writeFileSync(out, `/* 旋盖瓶口补螺纹（只换 body） */\n(() => { const T = (id, body) => { const d = BOT.DEF[id]; if (d) BOT.add(id, { ...d, body }); };\n${res.join('\n')}\n})();\n`); console.log(say.join('\n'));

/* 瓶口静态筛查（只读，不改任何文件）。
   用法：node 最终方案/工具/瓶口筛查.mjs "<交接包根目录>/bot"   可选第二个参数：只看某组，如 wn
   看的是：去盖以后，瓶口有没有被“留在瓶上的零件或酒标”裹住，盖子下面那段瓶口玻璃有没有建。
   标记只是线索，最后以渲染图为准（/shot?…&open=1）。 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
const root = process.argv[2], only = process.argv[3];
if (!root) { console.error('请给出 bot 目录的路径'); process.exit(2); }
const read = f => readFileSync(join(root, f), 'utf8');
const ctx = vm.createContext({}); ctx.window = ctx;
const load = f => vm.runInContext(read(f), ctx, { filename: f });
const files = [...read('index.html').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
load('js/bottle.js'); for (const f of files.filter(f => f.startsWith('js/b/'))) load(f);
const groups = JSON.parse(read('dev/ids.json')).per, gOf = {};
for (const [f, ids] of Object.entries(groups)) for (const id of ids) gOf[id] = f.replace('.js', '');
const D = ctx.BOT.DEF, rows = [];
/* 一个零件占的高度范围和最大半径 */
const yr = q => { const y = q.at ? q.at[1] : 0;
  if (q.body) { const ys = q.body.map(p => p[0] + y); return [Math.min(...ys), Math.max(...ys), Math.max(...q.body.map(p => p[1]))]; }
  if (q.ball) { const r = Array.isArray(q.ball) ? q.ball[1] : q.ball; return [y - r, y + r, Array.isArray(q.ball) ? q.ball[0] : q.ball]; }
  if (q.box) return [y - q.box[1] / 2, y + q.box[1] / 2, q.box[0] / 2];
  if (q.torus) return [y - q.torus[1], y + q.torus[1], q.torus[0]];
  if (q.tube) { const ys = q.tube.map(p => p[1] + y); return [Math.min(...ys), Math.max(...ys), 0]; }
  return [y, y, 0]; };
for (const [id, d] of Object.entries(D)) {
  const mouth = Math.max(...d.body.map(p => p[0])), rm = d.body[d.body.length - 1][1];
  const caps = (d.cap || []).map(yr), parts = (d.parts || []).map(yr);
  const capLo = caps.length ? Math.min(...caps.map(c => c[0])) : null, capHi = caps.length ? Math.max(...caps.map(c => c[1])) : null;
  const H = Math.max(mouth, capHi ?? 0, ...parts.map(p => p[1]));
  const hug = (d.parts || []).map((q, i) => ({ q, r: parts[i] })).filter(({ q, r }) => r[1] >= mouth - .5 && r[0] < mouth + .2 && (!q.at || Math.hypot(q.at[0] || 0, q.at[2] || 0) < rm + .5) && (q.body || q.torus || q.ball || q.box));
  const labTop = (d.labels || []).filter(l => !l.cap && l.y1 >= mouth - .5);
  const flags = [];
  if (hug.length) flags.push('零件裹到瓶口:' + hug.map(h => (h.q.mat || '') + '[' + h.r[0].toFixed(1) + '–' + h.r[1].toFixed(1) + ']').join(','));
  if (labTop.length) flags.push('酒标贴到瓶口:' + labTop.map(l => l.art + '[' + l.y0 + '–' + l.y1 + ']').join(','));
  if (!caps.length && !(d.labels || []).some(l => l.cap)) flags.push('没有可拿掉的盖');
  if (caps.length && capLo >= mouth - .25) flags.push('盖完全坐在瓶口之上(瓶口玻璃未建,盖底' + capLo.toFixed(1) + '≥口' + mouth.toFixed(1) + ')');
  rows.push({ g: gOf[id] || '?', id, zh: d.zh, solid: d.solid || '', mouth: +mouth.toFixed(2), rm, capLo, capHi, H: +H.toFixed(2), flags });
}
rows.sort((a, b) => a.g.localeCompare(b.g));
const list = only ? rows.filter(r => r.g === only) : rows;
console.log('瓶数', list.length, '有标记', list.filter(r => r.flags.length).length, '其中“零件裹到瓶口”', list.filter(r => r.flags.some(f => f.startsWith('零件裹到瓶口'))).length);
console.log(['组', 'id', '名称', '实心材质', '瓶口高', '口半径', '盖的高度范围', '总高', '标记'].join('\t'));
for (const r of list) console.log([r.g, r.id, r.zh, r.solid || '-', r.mouth, r.rm, r.capLo == null ? '-' : r.capLo.toFixed(1) + '–' + r.capHi.toFixed(1), r.H, r.flags.join(' ｜ ') || '-'].join('\t'));

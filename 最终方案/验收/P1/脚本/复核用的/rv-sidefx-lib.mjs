const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../..'), _CAO = _lu('../../../../../备份/临时文件夹存档-20261225');
// 只读：在 node 里装载 bottle.js（改前 / 改后两套数据），用假的 GL 收下网格
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
export const ROOT = _BAO;
export const NEW = join(ROOT, 'bot'), OLD = join(ROOT, '备份/接手前-20261223/bot');
export const IDS = ['svermouth','bianco','dvermouth','oloroso','px','marsala','port','cocchi','quinq','kijoshu','yuzusake','prosecco','champagne','montenegro','beet'];
export function load(dir, withData = true) {
  const read = f => readFileSync(join(dir, f), 'utf8');
  const ctx = vm.createContext({ console, setTimeout, clearTimeout, Math, performance: { now: () => 0 }, fetch: () => Promise.reject(Error('no net')), createImageBitmap: () => null, document: { createElement: () => ({ getContext: () => null }) } }); ctx.window = ctx;
  // 把内部函数露出来：在 return 前插一句，只在内存里
  let src = read('js/bottle.js');
  const k = src.indexOf('  return { add, alias, has, draw, size');
  if (k < 0) throw Error('return not found');
  src = src.slice(0, k) + '  window.__I = { secR, SEC, rings, angles, loft, table, surf, patch, level, liqOf, N, mix, clamp, inv3, mul };\n' + src.slice(k);
  vm.runInContext(src, ctx, { filename: 'bottle.js' });
  for (const m of read('index.html').matchAll(/<script src="(js\/b\/[^"]+)"/g)) vm.runInContext(read(m[1]), ctx, { filename: m[1] });
  // engine 里的 trs / tube / sphere，取源码出来
  const eng = read('js/engine.js');
  const take = (a, b) => { const i = eng.indexOf(a), j = eng.indexOf(b, i); if (i < 0 || j < 0) throw Error('cut ' + a); return eng.slice(i, j); };
  const parts = take('  const trs = (p, r', '  let gl, cv') + take('  const grid = (a, b, wrap)', '  function lathe') + take('  function tube(', '  /* 圆角冰块 */');
  vm.runInContext(`(() => { const V = { sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], len: a => Math.hypot(a[0], a[1], a[2]) }; const mesh = (p, n, t, x) => ({ vao: 1, n: x.length, nv: p.length / (p.stride || 3), p, nn: n, t, x, b: [] });\n${parts}\nwindow.__K = { mesh, tube, sphere }; window.__trs = trs; })()`, ctx);
  const gl = { isContextLost: () => false, deleteTexture() {}, enable() {}, disable() {}, cullFace() {}, CULL_FACE: 1, BACK: 2 };
  const calls = []; ctx.__calls = calls;
  const KIT = { ...ctx.__K, ftex32: (w, h, d) => ({ w, h, d }), gl: () => gl, freeMesh() {}, texture: () => ({}), bind() {}, use: (k, u) => calls.push(['use', k, u]), set: (k, u) => calls.push(['set', k, u]), draw: m => calls.push(['draw', m]), axis: () => 0 };
  ctx.BOT.init({ trs: ctx.__trs, time: 0 }, KIT);
  if (withData) for (const f of ['js/data.js', 'js/masters.js']) { try { vm.runInContext(read(f), ctx, { filename: f }); } catch (e) { console.log('data load', f, e.message); } }
  return ctx;
}

#!/usr/bin/env node
// 旋盖瓶口补螺纹：把同文件夹 新瓶口.js 里的 body 换进 bot/js/b/*.js。只换 body 这一项，别的一个字不动。
// 用法：node 最终方案/验收/P1/旋盖螺纹/套用脚本.mjs <交接包根目录（可以是副本）> <批：1–7，可写多个> [--write]     不带 --write 只检查，不写
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs'; import { join, dirname } from 'node:path'; import { fileURLToPath } from 'node:url'; import { execFileSync } from 'node:child_process'; import vm from 'node:vm';
const BATCH = { 1: 'gin fernet becher kahlua suze', 2: 'yuzu cbitters underberg oliveoil curacao', 3: 'campari rum aperol scotch vvodka', 4: 'cachaca aquavit bitterb mure galliano', 5: 'cranberry water verjus orgeat maple', 6: 'cordial raspberry', 7: 'dvermouth yuzusake montenegro beet' };   // 7 = 第一批已经写进网站的 4 瓶，螺纹换圆润
const [root, ...rest] = process.argv.slice(2), W = rest.includes('--write'), want = rest.filter(x => !x.startsWith('-')); if (!root || !want.length || want.some(x => !BATCH[x])) throw Error('用法见文件开头');
const here = dirname(fileURLToPath(import.meta.url)), NEW = Object.fromEntries([...readFileSync(join(here, '新瓶口.js'), 'utf8').matchAll(/^T\('(\w+)', (\[\[.*\]\])\);/gm)].map(m => [m[1], m[2]]));
const load = () => { const c = vm.createContext({}); c.window = c; const rd = f => readFileSync(join(root, 'bot', f), 'utf8'); vm.runInContext(rd('js/bottle.js'), c); for (const m of rd('index.html').matchAll(/<script src="(js\/b\/[^"]+)"/g)) vm.runInContext(T['bot/' + m[1]] ?? rd(m[1]), c); return c.BOT.DEF; };
const T = {}, D0 = load(), files = [...readFileSync(join(root, 'bot/index.html'), 'utf8').matchAll(/<script src="(js\/b\/[^"]+)"/g)].map(m => 'bot/' + m[1]); let bad = 0;
const ids = want.flatMap(b => BATCH[b].split(' ')), src = Object.fromEntries(files.map(f => [f, readFileSync(join(root, f), 'utf8')]));
for (const id of ids) {
  const f = files.filter(f => src[f].includes(`A('${id}', {`)); if (f.length !== 1 || !NEW[id]) { console.log(id, '找不到，或不止一处'); bad++; continue; }
  const t = T[f[0]] ?? src[f[0]], i = t.indexOf(`A('${id}', {`), j = t.indexOf('body: [[', i) + 6; let k = j, n = 0; do { if (t[k] === '[') n++; if (t[k] === ']') n--; k++; } while (n);
  // 只换尾巴：原文里前面几圈照留（有的是 ...ribs(…) 这种写法），把最后变了的几圈换成新的
  const old = t.slice(j + 1, k - 1), el = []; let dep = 0, cur = ''; for (const ch of old) { if (ch === ',' && !dep) { el.push(cur.trim()); cur = ''; continue; } if ('[('.includes(ch)) dep++; if ('])'.includes(ch)) dep--; cur += ch; } el.push(cur.trim());
  const ob = D0[id].body, nb = vm.runInNewContext(NEW[id]), eq = (x, y) => JSON.stringify(Array.from(x)) === JSON.stringify(Array.from(y)); let keep = 0; while (keep < ob.length && eq(ob[keep], nb[keep])) keep++;
  const drop = ob.length - keep, gone = el.slice(el.length - drop); if (!gone.every((x, q) => x[0] === '[' && eq(vm.runInNewContext(x), ob[keep + q]))) { console.log(id, '尾巴对不上：', gone.join(' ')); bad++; continue; }
  const ser = r => '[' + Array.from(r, (x, q) => q in r && x != null ? String(x).replace(/^0\./, '.') : '').join(', ') + ']', txt = '[' + [...el.slice(0, el.length - drop), ...nb.slice(keep).map(ser)].join(', ') + ']';
  T[f[0]] = t.slice(0, j) + txt + t.slice(k); console.log(`${id}　${f[0]}　去掉尾上 ${drop} 圈，接上 ${nb.length - keep} 圈`);
}
if (!bad) { const D1 = load(), diff = Object.keys(D1).filter(i => JSON.stringify(D0[i], (k, v) => typeof v === 'function' ? String(v) : v) !== JSON.stringify(D1[i], (k, v) => typeof v === 'function' ? String(v) : v)), J = x => JSON.stringify(x), only = diff.every(i => ids.includes(i) && J(D1[i].body.map(r => Array.from(r))) === J(vm.runInNewContext(NEW[i]).map(r => Array.from(r))) && JSON.stringify({ ...D0[i], body: 0 }) === JSON.stringify({ ...D1[i], body: 0 })); console.log('载入', Object.keys(D1).length, '瓶，变了的：', diff.join(' '), only && diff.length === ids.length ? '（只有 body 变，和 新瓶口.js 一样）' : '（不对！）'); if (!only || diff.length !== ids.length) bad++; }
if (bad) { console.log('有对不上的，什么都没写'); process.exit(1); }
if (!W) { console.log('都对得上，没有写（加 --write 才写）'); process.exit(0); }
const B = join(root, '备份/P1-前-20261223', '螺纹-' + want.join('-')); if (existsSync(B)) throw Error('备份目录已经有了：' + B);
for (const f in T) { mkdirSync(dirname(join(B, f)), { recursive: true }); copyFileSync(join(root, f), join(B, f)); }
for (const f in T) { writeFileSync(join(root, f), T[f]); execFileSync('node', ['--check', join(root, f)], { stdio: 'inherit' }); }
console.log('写好了', Object.keys(T).join(' '), '，语法都过；改前的在', B);

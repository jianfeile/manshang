#!/usr/bin/env node
// 在预览页的内存里换上临时副本的瓶型再截图，不改网站文件。
// 用法：node mem.mjs <临时 bot 目录> '<查询串>' <图名.jpg> [--old]     --old 用原来的定义（出“改前”）
import { readFileSync, writeFileSync } from 'node:fs'; import { join, dirname } from 'node:path'; import { fileURLToPath } from 'node:url'; import vm from 'node:vm'; import { execFileSync } from 'node:child_process';
const DIR = dirname(fileURLToPath(import.meta.url)), [T, q, out] = process.argv.slice(2), OLD = process.argv.includes('--old'), P = new URLSearchParams(q), w = +(P.get('w') || 1200), h = +(P.get('h') || 900); for (const k of ['w', 'h', 'out']) P.delete(k); P.set('v', Date.now());
const c = vm.createContext({}); c.window = c; vm.runInContext(readFileSync(join(T, 'js/bottle.js'), 'utf8'), c); for (const m of readFileSync(join(T, 'index.html'), 'utf8').matchAll(/<script src="(js\/b\/[^"]+)"/g)) vm.runInContext(readFileSync(join(T, m[1]), 'utf8'), c);
const def = {}; for (const id of P.get('ids').split(',')) { const d = c.BOT.DEF[id], o = {}; for (const k of ['body', 'parts', 'cap', 'labels', 'inside', 'fill', 'foot', 'sec', 'glass', 'liquid', 'look', 'solid', 'col', 'top', 'wall']) if (d[k] !== undefined) { const s = JSON.stringify(d[k], (a, v) => typeof v === 'function' ? { __fn: 1 } : v); if (s.includes('__fn')) continue; o[k] = JSON.parse(s); } def[id] = o; }
// JSON 里数组的空位变成 null，页面里再还原成“没写”
const fix = `const un=x=>Array.isArray(x)?x.map(v=>v===null?undefined:un(v)):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,un(v)])):x;`;
const ev = OLD ? `(()=>{E.render();E.gl.finish();return 1})()` : `(()=>{${fix}const D=${JSON.stringify(def)};for(const id in D){const d=un(D[id]);BOT.add(id,{...BOT.DEF[id],...d,_s:undefined})}E.render();E.gl.finish();E.render();E.gl.finish();return Object.keys(D).map(i=>i+':'+BOT.size(i).mouth).join()})()`;
const name = out.replace('.jpg', ''), jf = join(DIR, 'jobs', 'mem-' + name + '.json'); writeFileSync(jf, JSON.stringify({ url: '/dev/index.html?' + P, mobile: false, w, h, dpr: +(P.get('dpr') || 1), timeout: 100000, steps: [{ until: "document.body.classList.contains('ready')", ms: 20000 }, { wait: 200 }, { ev }, { wait: 250 }, { shot: out }] }));
process.stdout.write(execFileSync('node', [join(DIR, 'ui.mjs'), jf], { encoding: 'utf8' }));

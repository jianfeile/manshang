#!/usr/bin/env node
// 首页、酒柜（顶部和葡萄酒那一段）、自由调、按配方，电脑和手机各一套。用法：node pages.mjs pre|post
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs'; import { join, dirname } from 'node:path'; import { fileURLToPath } from 'node:url'; import { execFileSync } from 'node:child_process';
const DIR = dirname(fileURLToPath(import.meta.url)), T = process.argv[2]; if (!/^(pre|post)$/.test(T)) throw Error('pre 或 post'); mkdirSync(join(DIR, 'jobs'), { recursive: true });
const CAB = id => `(()=>{document.getElementById('tabB').click();const c=document.querySelector('#grid .card[data-id=${id}]');(c||document.getElementById('list')).scrollIntoView({block:'center'});return !!c})()`;
const V = { d: { mobile: false, w: 1440, h: 900, dpr: 1 }, m: { mobile: true, w: 390, h: 844, dpr: 2 } };
const J = { home: ['/index.html', []], cab: ['/index.html', [{ ev: `(()=>{document.getElementById('tabB').click();document.getElementById('list').scrollIntoView();return 1})()` }, { wait: 3000 }]], wine: ['/index.html', [{ ev: CAB('svermouth') }, { wait: 3000 }]], free: ['/index.html#free', []], mix: ['/index.html#mix-negroni', []] };
let bad = 0; for (const v in V) for (const k in J) { const [url, st] = J[k], shot = `p1-${T}-page-${k}-${v}.jpg`, jf = join(DIR, 'jobs', `page-${T}-${k}-${v}.json`), of = jf.replace('.json', '.out.json'); writeFileSync(jf, JSON.stringify({ url, ...V[v], timeout: 90000, steps: [{ wait: 3000 }, ...st, { ev: 'Object.keys(localStorage).join()' }, { shot }] })); execFileSync('node', [join(DIR, 'ui.mjs'), jf, of]); const r = JSON.parse(readFileSync(of, 'utf8')); if (r.logs.length) bad++; console.log(shot, 'logs', r.logs.length, JSON.stringify(r.out.filter(x => x && x.ev !== undefined).map(x => x.ev))); }
console.log(bad ? '有日志 ' + bad : '全部没有报错');

#!/usr/bin/env node
// 在真实倒酒界面里（只在页面内存中）套一份改法，走到倒这瓶的那一步，按住 1.4 秒截图。不改网站文件。
// 用法：node rt.mjs <改法.js 或 -> <id> <酒谱> <d|m> <图名.jpg> [idle]      idle：不按，拍待命的样子
import { execFileSync } from 'node:child_process'; import { writeFileSync, readFileSync } from 'node:fs'; import { join, dirname } from 'node:path'; import { fileURLToPath } from 'node:url';
const DIR = dirname(fileURLToPath(import.meta.url)), [pf, id, mix, dev, out, idle] = process.argv.slice(2), M = dev === 'm', src = pf === '-' ? '({})' : readFileSync(pf, 'utf8');
const read = `(()=>{const t=E.tools.find(x=>x.bot),o={瓶:E.tools.filter(x=>x.bot).map(x=>x.bot).join(),瓶口高:BOT.size('${id}').mouth};if(t){const M=t.at;o.缩放=+Math.hypot(M[0],M[1],M[2]).toFixed(4);o.open=t.open}o.杯=+E.cups.reduce((s,c)=>s+(c.liq?c.liq.vol:0),0).toFixed(1);return JSON.stringify(o)})()`;
const job = { url: '/index.html?r=' + Date.now() + '#mix-' + mix, ...(M ? { mobile: true, w: 390, h: 844, dpr: 2 } : { mobile: false, w: 1440, h: 900, dpr: 1 }), timeout: 90000, steps: [{ wait: 1800 }, { ev: `(()=>{const D=${src};for(const id in D)BOT.add(id,{...BOT.DEF[id],...D[id],_s:undefined});return Object.keys(D).join()})()` },
  { ev: `const n = APP.stepsOf(APP.find('${mix}')).findIndex(s => s.g && s.g.id === '${id}') + 1; for (let i = 0; i < 24 && !document.getElementById('sStep').textContent.startsWith('第 ' + n + ' 步'); i++) { document.getElementById('skip').click(); await new Promise(r => setTimeout(r, 500)); } return n + '：' + document.getElementById('sStep').textContent + '｜' + document.getElementById('sTitle').textContent` },
  { wait: 1200 }, { ev: read }, ...(idle ? [{ shot: out }] : [{ down: '#stage' }, { wait: 1400 }, { ev: read }, { shot: out }, { up: 1 }])] };
const jf = join(DIR, 'jobs', 'rt-' + out.replace('.jpg', '') + '.json'), of = jf.replace('.json', '.out.json'); writeFileSync(jf, JSON.stringify(job)); execFileSync('node', [join(DIR, 'ui.mjs'), jf, of]); const r = JSON.parse(readFileSync(of, 'utf8'));
console.log(out, '日志', r.logs.length, r.logs.length ? JSON.stringify(r.logs).slice(0, 300) : '', r.out.filter(x => x && x.ev !== undefined).map(x => x.ev).slice(1).join('  '));

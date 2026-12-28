#!/usr/bin/env node
// 真实倒酒界面，别的屏幕尺寸：3 瓶 × 4 种屏幕，按住 1.4 秒拍一张。不改网站文件，用现在 bot/ 里的瓶型。
import { execFileSync } from 'node:child_process'; import { writeFileSync, readFileSync } from 'node:fs'; import { join, dirname } from 'node:path'; import { fileURLToPath } from 'node:url';
const DIR = dirname(fileURLToPath(import.meta.url));
const V = [['768x1024', 768, 1024, true], ['844x390', 844, 390, true], ['360x640', 360, 640, true], ['1920x1080', 1920, 1080, false]], B = [['svermouth', 'negroni'], ['kijoshu', 'kemuri'], ['champagne', 'french-75']];
for (const [vn, w, h, mobile] of V) for (const [id, mix] of B) {
  const out = `p1-real-${id}-${vn}.jpg`, read = `(()=>{const t=E.tools.find(x=>x.bot),o={瓶:E.tools.filter(x=>x.bot).map(x=>x.bot).join(),瓶口高:BOT.size('${id}').mouth,屏:innerWidth+'x'+innerHeight};if(t){const M=t.at;o.缩放=+Math.hypot(M[0],M[1],M[2]).toFixed(4);o.open=t.open}o.杯=+E.cups.reduce((s,c)=>s+(c.liq?c.liq.vol:0),0).toFixed(1);return JSON.stringify(o)})()`;
  const job = { url: '/index.html?r=v' + vn + id + '#mix-' + mix, mobile, w, h, dpr: mobile ? 2 : 1, timeout: 90000, steps: [{ wait: 1800 },
    { ev: `const n = APP.stepsOf(APP.find('${mix}')).findIndex(s => s.g && s.g.id === '${id}') + 1; for (let i = 0; i < 24 && !document.getElementById('sStep').textContent.startsWith('第 ' + n + ' 步'); i++) { document.getElementById('skip').click(); await new Promise(r => setTimeout(r, 500)); } return n + '：' + document.getElementById('sStep').textContent + '｜' + document.getElementById('sTitle').textContent` },
    { wait: 1200 }, { down: '#hold' }, { wait: 1400 }, { ev: read }, { shot: out }, { up: 1 }] };
  const jf = join(DIR, 'jobs', `rtv-${id}-${vn}.json`), of = jf.replace('.json', '.out.json'); writeFileSync(jf, JSON.stringify(job));
  try { execFileSync('node', [join(DIR, 'ui.mjs'), jf, of]); const r = JSON.parse(readFileSync(of, 'utf8')); console.log(out, '日志', r.logs.length, r.logs.length ? JSON.stringify(r.logs).slice(0, 200) : '', r.out.filter(x => x && x.ev !== undefined).map(x => x.ev).join('  '), r.out.filter(x => x && x.err).map(x => x.err).join()); } catch (e) { console.log(out, '没跑成', String(e.stderr || e).slice(0, 300)); }
}

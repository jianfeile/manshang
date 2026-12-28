#!/usr/bin/env node
// 酒柜里把 15 瓶逐个拿近（真实网页），每瓶四张：正对、镜头抬到头、镜头压到头、转过去 1.6 弧度。old＝先在页面内存里换回改前的瓶形。
// 用法：node near.mjs <new|old> <d|m>
import { execFileSync } from 'node:child_process'; import { writeFileSync, readFileSync } from 'node:fs'; import { join, dirname } from 'node:path'; import { fileURLToPath } from 'node:url';
const DIR = dirname(fileURLToPath(import.meta.url)), [ver, dev] = process.argv.slice(2), M = dev === 'm', old = ver === 'old', IDS = 'svermouth bianco dvermouth oloroso px marsala port cocchi quinq kijoshu yuzusake prosecco champagne montenegro beet'.split(' ');
const calmDown = [{ until: '!WALL.busy', ms: 5000 }, { wait: 250 }], steps = [{ wait: 1500 }];
if (old) steps.push({ ev: `(()=>{const D=${readFileSync(join(DIR, 'old15.js'), 'utf8')};for(const id in D)BOT.add(id,{...BOT.DEF[id],...D[id],_s:undefined});return Object.keys(D).length})()` });
steps.push({ ev: `const t = document.getElementById('tabB'); t.click(); await new Promise(r => setTimeout(r, 900)); return document.querySelectorAll('#grid .card').length` });
for (const id of IDS) {
  steps.push({ ev: `const pk = document.getElementById('pk'); if (pk.open) { pk.close(); await new Promise(r => setTimeout(r, 500)); } const n = WALL.items.findIndex(x => x.g && x.g.id === '${id}'), b = document.querySelector('#grid [data-n="' + n + '"]'); b.scrollIntoView({ block: 'center', behavior: 'instant' }); await new Promise(r => setTimeout(r, 250)); b.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', shiftKey: true, bubbles: true, cancelable: true })); await new Promise(r => setTimeout(r, 900)); return JSON.stringify({ id: '${id}', n, 开: pk.open, 第几: WALL.peek.i, 名: document.getElementById('kName').textContent, 瓶口高: BOT.size('${id}').mouth })` });
  for (const [v, js] of [['0', 'WALL.orbit(0,0)'], ['u', 'WALL.orbit(0,-150)'], ['d', 'WALL.orbit(0,120)'], ['r', 'WALL.orbit(0,0);WALL.spin(1.6)']]) steps.push({ ev: `const z = 1; ${js}; return z` }, { wait: 350 }, ...calmDown, { shot: `p1-near${old ? 'old' : ''}-${id}-${v}${M ? '-m' : ''}.jpg` });
}
const job = { url: '/index.html?r=near' + ver + dev, ...(M ? { mobile: true, w: 390, h: 844, dpr: 2 } : { mobile: false, w: 1440, h: 900, dpr: 1 }), timeout: 270000, steps };
const jf = join(DIR, 'jobs', `near-${ver}-${dev}.json`), of = jf.replace('.json', '.out.json'); writeFileSync(jf, JSON.stringify(job)); execFileSync('node', [join(DIR, 'ui.mjs'), jf, of]); const r = JSON.parse(readFileSync(of, 'utf8')); const er = r.out.filter(x => x && x.error); if (er.length) console.log('出错', JSON.stringify(er).slice(0, 400));
console.log(ver, dev, '日志', r.logs.length, JSON.stringify(r.logs).slice(0, 200)); for (const x of r.out) if (x && typeof x.ev === 'string' && x.ev.startsWith('{')) console.log('  ', x.ev);

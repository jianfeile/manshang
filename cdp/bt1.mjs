import {fileURLToPath} from 'node:url';
import {mkdirSync} from 'node:fs';
const HANDOFF_DIR = fileURLToPath(new URL('../',import.meta.url));
mkdirSync(HANDOFF_DIR + '/shots',{recursive:true});
/* 酒柜和倒酒截图：node bt1.mjs d|m 前缀 [滚动] */
import { launch, page, sleep } from './cdp.mjs'; const M = process.argv[2] === 'm', N = process.argv[3] || 'x', b = await launch({ port: M ? 19621 : 19622 }); setTimeout(() => { console.log('超时'); b.close(); process.exit(1); }, 56000).unref();
try {
  const p = await page(b, M ? { w: 390, h: 844, dpr: 3, mobile: true } : { w: 1440, h: 900, dpr: 1.5, mobile: false }); await p.goto('http://127.0.0.1:18790/index.html'); await sleep(300);
  await p.ev(`const z_=0;document.getElementById('tabB').click()`); await sleep(300); await p.ev(`const e=document.getElementById('wall');scrollTo({top:e.getBoundingClientRect().top+scrollY-(${M ? 60 : 30})+${+(process.argv[4] || 0)},behavior:'instant'})`); await sleep(2600); await p.shot(`${S()}/shots/${N}-wall.jpg`);
  if (!M) { const [x, y] = await p.rect('#grid li:nth-child(1) .card'); await p.mouse('mouseMoved', x + 25, y); await sleep(900); console.log('转角', await p.ev('WALL.items[0].an')); }
  await p.ev(`const z_=0;location.hash='#/d/negroni'`).catch(() => 0); await sleep(1200); console.log(await p.ev('location.hash+" "+document.getElementById("bar").hidden')); console.log(p.logs.slice(0, 6).join('\n'));
} catch (e) { console.log('✗', e.message); } finally { b.close(); await sleep(200); process.exit(0); } function S() { return HANDOFF_DIR; }

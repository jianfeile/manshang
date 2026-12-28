import {fileURLToPath} from 'node:url';
import {mkdirSync} from 'node:fs';
const HANDOFF_DIR = fileURLToPath(new URL('../',import.meta.url));
mkdirSync(HANDOFF_DIR + '/shots',{recursive:true});
/* 吧台现状截图：node bt5.mjs d|m  →  shots/now-{d|m}-guide.jpg / -free.jpg */
import { launch, page, sleep } from './cdp.mjs'; const M = process.argv[2] === 'm', k = M ? 'm' : 'd', b = await launch({ port: M ? 19627 : 19628 }); setTimeout(() => { console.log('超时'); b.close(); process.exit(1); }, 56000).unref();
try {
  const p = await page(b, M ? { w: 390, h: 844, dpr: 2, mobile: true } : { w: 1440, h: 900, dpr: 1, mobile: false }); await p.goto('http://127.0.0.1:18790/index.html#mix-negroni'); await sleep(2200); await p.shot(`${HANDOFF_DIR}/shots/now-${k}-guide.jpg`);
  await p.goto('http://127.0.0.1:18790/index.html#free'); await sleep(2400); await p.shot(`${HANDOFF_DIR}/shots/now-${k}-free.jpg`);
  console.log(await p.ev(`JSON.stringify(['panel','free','stage'].map(i=>{const r=document.getElementById(i).getBoundingClientRect();return [i,Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)]}))`), innerWidth => 0, p.logs.slice(0, 4).join('\n'));
} catch (e) { console.log('✗', e.message); } finally { b.close(); await sleep(200); process.exit(0); }

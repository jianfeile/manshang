import {fileURLToPath} from 'node:url';
import {mkdirSync} from 'node:fs';
const HANDOFF_DIR = fileURLToPath(new URL('../',import.meta.url));
mkdirSync(HANDOFF_DIR + '/shots',{recursive:true});
/* 倒酒截图：node bt2.mjs d|m 酒id 前缀 步数 */
import { launch, page, sleep } from './cdp.mjs'; const M = process.argv[2] === 'm', id = process.argv[3], N = process.argv[4], st = (process.argv[5] || '0').split(',').map(Number), b = await launch({ port: M ? 19623 : 19624 }); setTimeout(() => { console.log('超时'); b.close(); process.exit(1); }, 56000).unref();
try {
  const p = await page(b, M ? { w: 390, h: 844, dpr: 3, mobile: true } : { w: 1440, h: 900, dpr: 1.5, mobile: false }); await p.goto(`http://127.0.0.1:18790/index.html#mix-${id}`); await sleep(900);
  let at = 0; for (const s of st) { while (at < s) { await p.tap('#skip'); at++; await sleep(500); } const [x, y] = await p.rect('#stage'); if (M) await p.touch('touchStart', [[x, y]]); else { await p.mouse('mouseMoved', x, y); await p.mouse('mousePressed', x, y); } await sleep(1300); await p.shot(`${HANDOFF_DIR}/shots/${N}-${s}.jpg`); if (M) await p.touch('touchEnd', []); else await p.mouse('mouseReleased', x, y); await sleep(300); }
  console.log(await p.ev(`document.getElementById('sTitle').textContent`), p.logs.slice(0, 6).join('\n'));
} catch (e) { console.log('✗', e.message); } finally { b.close(); await sleep(200); process.exit(0); }

import {fileURLToPath} from 'node:url';
import {mkdirSync} from 'node:fs';
const HANDOFF_DIR = fileURLToPath(new URL('../',import.meta.url));
mkdirSync(HANDOFF_DIR + '/shots',{recursive:true});
/* 按住拿近看：node bt3.mjs d|m 第几格(从1) 前缀 */
import { launch, page, sleep } from './cdp.mjs'; const M = process.argv[2] === 'm', n = +(process.argv[3] || 1), N = process.argv[4] || 'near', b = await launch({ port: M ? 19625 : 19626 }); setTimeout(() => { console.log('超时'); b.close(); process.exit(1); }, 56000).unref(); let bad = 0; const ok = (t, v, x) => { if (!v) bad++; console.log(v ? '  通过' : '✗ 没过', t, x === undefined ? '' : JSON.stringify(x)); };
const shot = k => p.shot(`${HANDOFF_DIR}/shots/${N}-${k}.jpg`); let p;
try {
  p = await page(b, M ? { w: 390, h: 844, dpr: 3, mobile: true } : { w: 1440, h: 900, dpr: 1.5, mobile: false }); await p.goto('http://127.0.0.1:18790/index.html'); await sleep(300);
  await p.ev(`const z_=0;document.getElementById('tabB').click()`); await sleep(300); const c = `#grid li:nth-child(${n}) .card`; await p.ev(`const z_=0;document.querySelector('${c}').scrollIntoView({block:'center',behavior:'instant'})`); await sleep(1600);
  const down = async (x, y) => M ? p.touch('touchStart', [[x, y]]) : (await p.mouse('mouseMoved', x, y, { buttons: 0, button: 'none' }), await p.mouse('mousePressed', x, y)), up = async (x, y) => M ? p.touch('touchEnd', []) : p.mouse('mouseReleased', x, y);
  const own = () => p.ev(`document.querySelector('${c}').getAttribute('aria-pressed')`), [x, y] = await p.rect(c);
  await down(x, y); await sleep(700); await up(x, y); await sleep(1500); ok('按住 = 拿近看', await p.ev(`document.getElementById('pk').open`)); ok('按住不会误点成“家里有”', await own() === 'false'); await shot(1);
  const Y = M ? 300 : 450, X = M ? 120 : 380; if (M) { await p.touch('touchStart', [[X, Y]]); for (let i = 1; i <= 14; i++) { await p.touch('touchMove', [[X + i * 11, Y]]); await sleep(16); } await p.touch('touchEnd', []); } else { await p.mouse('mouseMoved', X, Y, { buttons: 0, button: 'none' }); await p.mouse('mousePressed', X, Y); for (let i = 1; i <= 14; i++) { await p.mouse('mouseMoved', X + i * 11, Y); await sleep(16); } await p.mouse('mouseReleased', X + 154, Y); }
  await sleep(900); ok('拖动能转瓶子', Math.abs(await p.ev(`WALL.items[${n - 1}].an`)) > 1, await p.ev(`WALL.items[${n - 1}].an`)); ok('没有跳到隔壁', await p.ev('WALL.peek.i') === n - 1); await shot(2);
  await p.tap('#kGo'); await sleep(400); ok('点按钮 = 家里有', await own() === 'true', await p.ev(`document.getElementById('kGo').textContent`)); await p.tap('#kGo'); await sleep(300); ok('再点取消', await own() === 'false');
  await p.tap('#kNext'); await sleep(1200); ok('下一瓶', await p.ev('WALL.peek.i') === n, await p.ev(`document.getElementById('kName').textContent+'｜'+document.getElementById('kBy').textContent+'｜'+document.getElementById('kLine').textContent+'｜'+document.getElementById('kFacts').textContent`)); await shot(3);
  await p.tap('#kX'); await sleep(900); ok('放回去', !await p.ev(`document.getElementById('pk').open`)); await down(x, y); await sleep(80); await up(x, y); await sleep(1500); ok('点一下还是“家里有”', await own() === 'true' && !await p.ev(`document.getElementById('pk').open`), await own());
  ok('没有报错', !p.logs.length, p.logs.slice(0, 4));
} catch (e) { bad++; console.log('✗', e.message.slice(0, 600)); } finally { console.log(bad ? `${bad} 项没过` : '全部通过'); b.close(); await sleep(200); process.exit(0); }

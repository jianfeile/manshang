/* 红酒那一页翻起来占多少内存、卡不卡，跟首页的“我的酒柜”比。要渲染服务；只看不改，不出图。
   跑：MS_PORT=端口 node 最终方案/任务/P4-改法/量翻柜子.mjs [地址，默认 /hong/index.html；副本写 /dev/out/<文件夹>/index.html]
   查两样：一、从顶翻到底、再翻回顶，再去地图上走几处，同时留着的瓶子不超过上限（手机 48，电脑 110）；二、停着、翻着各量 3 秒，每一帧多少毫秒。
   第二样只能两边比，不能当真手机的数：这是没有屏幕的浏览器，机器忙的时候会跳，跟首页差很多就再跑一遍。 */
import { post } from '../../工具/回归/P3/公用.mjs';
const URL = process.argv[2] || '/hong/index.html', SIZE = { 手机: { mobile: true, w: 386, h: 844, dpr: 2, max: 48 }, 电脑: { mobile: false, w: 1440, h: 900, dpr: 1, max: 110 } };
if (process.argv.length > 3 || !/^\/.*\.html$/.test(URL)) { console.error('不认得这种写法，用法见文件开头'); process.exit(2); }
let bad = 0; const go = async (z, url, steps) => { const { max, ...s } = SIZE[z], r = await post({ url, timeout: 120000, ...s, steps: steps.map(x => typeof x === 'number' ? { wait: x } : x.fps ? x : { ev: `const z=1;${x}` }) }); if (r.logs && r.logs.length) { bad++; console.log(`${z}：页面报错`, r.logs.slice(0, 4)); } return r.out.filter(x => x && typeof x === 'object').map(x => { const v = 'ev' in x ? x.ev : x.fps || x; try { return typeof v === 'string' ? JSON.parse(v) : v; } catch { return v; } }); };
/* 一屏一屏翻：每次半屏，等画面跟上；记着翻的路上同时留着几只 */
const roll = `return await (async()=>{const w=t=>new Promise(r=>setTimeout(r,t));let m=0;const see=()=>{m=Math.max(m,BOT.LIVE.size)};const el=document.scrollingElement,top=scrollY;const step=innerHeight*.5;for(let n=0;n<60;n++){const y=scrollY;scrollBy(0,step);await w(90);see();if(scrollY===y)break}const far=Math.round(scrollY-top);for(let n=0;n<60&&scrollY>top;n++){scrollBy(0,-step);await w(90);see()}return JSON.stringify([m,far])})()`;
const moving = `window.__r&&clearInterval(__r);let d=1;window.__r=setInterval(()=>{const y=scrollY;scrollBy(0,9*d);if(scrollY===y)d=-d},16);return 1`, still = `clearInterval(window.__r);return 1`;
for (const z in SIZE) {
  const h = await go(z, URL + '#r-fr', [4500, `document.getElementById('grid').scrollIntoView();return 1`, 1500, roll, 600, { fps: 3000 }, moving, 300, { fps: 3000 }, still, `return await (async()=>{let m=0;for(const r of ['it','fr-bordeaux','us','cn','au','fr-bourgogne','es','cl']){APP.go(r);await new Promise(r=>setTimeout(r,1500));m=Math.max(m,BOT.LIVE.size)}return m})()`]);
  const c = await go(z, '/index.html', [3000, `document.getElementById('goCab').click();return 1`, 3500, { fps: 3000 }, moving, 300, { fps: 3000 }, still]);
  const [, [live, far], a, , b, , map] = h, [, ca, , cb] = c, ok = live <= SIZE[z].max && map <= SIZE[z].max; if (!ok || far < 200) bad++;
  console.log(`${ok ? '对  ' : '不对'} ${z}：柜子翻了 ${far} 像素，同时最多留 ${live} 只；地图上走了 8 处，最多 ${map} 只；上限 ${SIZE[z].max}`); const f = x => `一般 ${x.p50}、慢的 ${x.p95}`;
  console.log(`     每一帧几毫秒　停着：红酒 ${f(a)}，酒柜 ${f(ca)}；翻着：红酒 ${f(b)}，酒柜 ${f(cb)}${b.p50 > cb.p50 * 1.3 + 2 ? '　← 翻着比酒柜慢，再跑一遍看看' : ''}`);
}
console.log(bad ? `有 ${bad} 处不对` : '瓶子没有越留越多'); process.exit(bad ? 1 : 0);

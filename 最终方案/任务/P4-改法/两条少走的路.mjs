/* 红酒那一页有两条平时走不到的路，各走一遍：系统设了“减少动态”；浏览器画不出 3D。要渲染服务。
   跑：MS_PORT=端口 node 最终方案/任务/P4-改法/两条少走的路.mjs [bot/dev/out/ 下的文件夹名，默认 hong]
   开页以前没有口子能塞代码，所以照这一份的 index.html 临时写两张只改了 <head> 的页（_ 开头），跑完就删。
   bot/dev/out/hong 里原来那两张 _calm.html、_no3d.html 是 2026-12-25 03:21 照第一版写的，页面后来改过，别拿它们试。 */
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { post, ROOT } from '../../工具/回归/P3/公用.mjs';
const N = process.argv[2] || 'hong', D = `${ROOT}/bot/dev/out/${N}/`, src = readFileSync(D + 'index.html', 'utf8');
if (src.split('<head>').length !== 2) { console.log('index.html 里找不到 <head>'); process.exit(2); }
const PG = {
  '_lu-calm.html': `<script>{const m=window.matchMedia;window.matchMedia=q=>/reduced-motion/.test(q)?{matches:/reduce\\)/.test(q),media:q,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){}}:m.call(window,q)}</script>`,
  '_lu-no3d.html': `<script>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:g.call(this,t,...a)}}</script>` };
let bad = 0; const ck = (zh, ok, v) => { console.log(`${ok ? '对  ' : '不对'} ${zh}${ok ? '' : '：' + JSON.stringify(v)}`); if (!ok) bad++; };
const SIZE = { 手机: { mobile: true, w: 386, h: 492, dpr: 2 }, 电脑: { mobile: false, w: 1280, h: 720, dpr: 1 } };
const go = async (size, f, hash, steps) => { const r = await post({ url: `/dev/out/${N}/${f}${hash}`, timeout: 120000, ...SIZE[size], steps: steps.map(s => typeof s === 'number' ? { wait: s } : s.shot ? s : { ev: `const z=1;const $=i=>document.getElementById(i);${s}` }) }); if (r.logs && r.logs.length) ck(`${size}：页面不报错`, false, r.logs.slice(0, 4)); return r.out.filter(x => x && typeof x === 'object' && 'ev' in x).map(x => { try { return JSON.parse(x.ev); } catch { return x.ev; } }); };
const wide = `document.documentElement.scrollWidth>innerWidth+1`;
try {
  for (const f in PG) writeFileSync(D + f, src.replace('<head>', '<head>' + PG[f]));
  for (const size in SIZE) {
    let o = await go(size, '_lu-calm.html', '#w-margaux', [4500, `return JSON.stringify({开着:$('pk').open,ph:APP.cup&&APP.cup.ph,ml:APP.cup&&Math.round(APP.cup.ml),水流:!!(APP.cup&&APP.cup.it&&APP.cup.it.body.stream),宽:${wide}})`, `$('kX').click();return 1`, 500, `return JSON.stringify([$('pk').open,document.querySelectorAll('#grid .card').length])`]);
    ck(`减少动态，${size}：点开一瓶，杯里直接是满的，不播倒酒`, o[0] && o[0].开着 && o[0].ph === 'set' && o[0].ml === 150 && !o[0].水流 && !o[0].宽, o[0]); ck(`减少动态，${size}：关得掉，柜子还在`, o[2] && !o[2][0] && o[2][1] > 0, o[2]);
    o = await go(size, '_lu-calm.html', '', [2500, `APP.go('fr-bordeaux');return 1`, 250, `return JSON.stringify([$('rName').textContent,document.querySelectorAll('#grid .card').length])`]);
    ck(`减少动态，${size}：换地方一步到`, o[1] && /波尔多/.test(o[1][0]) && o[1][1] > 0, o[1]);
    o = await go(size, '_lu-no3d.html', '#r-fr-bordeaux', [3000,
      `return JSON.stringify({no3d:document.body.classList.contains('no3d'),格:document.querySelectorAll('#grid .card').length,名:document.querySelector('#grid .card').innerText.trim().length,宽:${wide}})`,
      `document.querySelector('#grid .card[data-w]').click();return 1`, 900, `return JSON.stringify([$('pk').open,$('kName').textContent.length,$('kSheet').innerText.length])`, { shot: `lu-no3d-pk-${size === '手机' ? 'm' : 'd'}.jpg` },
      `$('kX').click();return 1`, 400, `document.querySelector('#tabs [data-k="p"]').click();return JSON.stringify([$('pk').open,document.querySelectorAll('#opts button').length])`, `$('grid').scrollIntoView();return 1`, 400, { shot: `lu-no3d-${size === '手机' ? 'm' : 'd'}.jpg` }]);
    ck(`画不出 3D，${size}：换成文字，名字还在，不挤出去`, o[0] && o[0].no3d && o[0].格 > 0 && o[0].名 > 1 && !o[0].宽, o[0]); ck(`画不出 3D，${size}：点得开，介绍是全的`, o[2] && o[2][0] && o[2][1] > 0 && o[2][2] > 400, o[2]); ck(`画不出 3D，${size}：关得掉，还能筛`, o[4] && !o[4][0] && o[4][1] > 2, o[4]);
  }
} finally { for (const f in PG) rmSync(D + f, { force: true }); }
console.log(bad ? `有 ${bad} 条不对` : '两条路都走得通'); console.log('画不出 3D 的样子：bot/dev/out/lu-no3d-*.jpg，看完删'); process.exit(bad ? 1 : 0);

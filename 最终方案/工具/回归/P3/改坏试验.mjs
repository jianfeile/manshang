#!/usr/bin/env node
/* 任务卡 P3.6 验收 2 的“改坏试验”：在临时副本里把网站故意改坏，看自检脚本 核对文件.mjs 报不报得出来。不碰项目里任何文件，用不着渲染服务。
   用法（在交接包根目录跑）：
     node 最终方案/工具/回归/P3/改坏试验.mjs                       拿现在的 bot/ 和 核对文件.mjs 做副本（P3.6 写进去以后用）
     node 最终方案/工具/回归/P3/改坏试验.mjs --先套改法            副本里先把 P3.2 到 P3.6 套上再试（还没写进网站时用）
     --底 <目录>                                                  换一份网站当底，如 bot/dev/out/p3b0（只拿它的 index.html、js/、css/） */
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../../../..'), argv = process.argv.slice(2), first = argv.includes('--先套改法'), bi = argv.indexOf('--底'), BASE = bi < 0 ? '' : resolve(ROOT, argv[bi + 1]);
const T = mkdtempSync(join(tmpdir(), 'p3huai-')), B = join(T, 'bot'), f = p => join(B, p), rd = p => readFileSync(f(p), 'utf8'), wr = (p, s) => writeFileSync(f(p), s);
const swap = (p, a, b) => { const s = rd(p); if (!s.includes(a)) throw Error(`${p} 里找不到：${a}`); wr(p, s.replace(a, () => b)); };
try {
  cpSync(join(ROOT, 'bot'), B, { recursive: true, filter: s => !s.startsWith(join(ROOT, 'bot/dev/out')) }); cpSync(join(ROOT, '核对文件.mjs'), join(T, '核对文件.mjs'));
  if (BASE) for (const p of ['index.html', 'js', 'css']) cpSync(join(BASE, p), f(p), { recursive: true, dereference: true });
  if (first) { console.log(execFileSync('node', [join(ROOT, '最终方案/任务/P3-改法/改.mjs'), B, '到', 'P3.6'], { encoding: 'utf8' }).trim()); cpSync(join(ROOT, '最终方案/任务/P3-改法/新文件/dev'), f('dev'), { recursive: true }); }
  const run = () => { try { return [0, execFileSync('node', ['核对文件.mjs'], { cwd: T, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })]; } catch (e) { return [1, String(e.stderr)]; } };
  let bad = 0, n = 0; const line = s => (s.match(/AssertionError[^\n]*/) || s.match(/Error[^\n]*/) || [s])[0].slice(0, 160);
  const ok = (name, want) => { n++; const [c, s] = run(), hit = want === null ? c === 0 : c !== 0 && s.includes(want); if (!hit) bad++; console.log(`${hit ? '过　' : '不过'}　${name}${want === null ? '　→　' + s.trim().split('\n').pop() : '　→　' + line(s)}`); };
  ok('原样', null);
  /* 把测试组 zt 当成一个正式栏目登记上，放好四个替身产物 */
  const c = JSON.parse(rd('dev/cols.json')); delete c.groups.zt.dev; wr('dev/cols.json', JSON.stringify(c)); swap('js/app.js', 'const PACKS = {};', `const PACKS = { zt: ['dev/test/zt-data.js', 'dev/test/zt-b.js', 'js/labels-zt.js'] };`);
  for (const [a, b] of [['sheet-0', 'sheet-900'], ['gin', 'zt_a'], ['gin', 'zt_b']]) cpSync(f(`labels/${a}.webp`), f(`labels/${b}.webp`));
  wr('js/labels-zt.js', `Object.assign(BOT.maps.lo, {"zt_a-main":[900,0,0,.1,.1],"zt_b-main":[900,.1,0,.1,.1]});\nObject.assign(BOT.maps.hi, {"zt_a":{"zt_a-main":[0,0,1,1]},"zt_b":{"zt_b-main":[0,0,1,1]}});\n`);
  ok('登记一个新栏目，四个产物都在', null);
  /* 逐个改坏：改完跑一遍，再还原 */
  const keep = (ps, go) => { const old = ps.map(p => [p, existsSync(f(p)) ? readFileSync(f(p)) : null]); go(); return () => old.forEach(([p, s]) => s === null ? rmSync(f(p)) : wr(p, s)); };
  const T1 = [
    ['贴图目录里多放一张', 'labels/ 里的文件和清单对不上', ['labels/duo.webp'], () => cpSync(f('labels/gin.webp'), f('labels/duo.webp'))],
    ['栏目资料往原料表里写东西', '点开才加载的脚本往原料表或装饰表里写了东西', ['dev/test/zt-data.js'], () => wr('dev/test/zt-data.js', rd('dev/test/zt-data.js') + `\nDATA.ING.zt_x = { id: 'zt_x' };\n`)],
    ['栏目的页号撞进基础段', '页号不在这一组的段里', ['js/labels-zt.js'], () => wr('js/labels-zt.js', rd('js/labels-zt.js').replaceAll('[900,', '[3,'))],
    ['栏目位置表把整张表换掉', '栏目位置表不能换掉 BOT.maps', ['js/labels-zt.js'], () => wr('js/labels-zt.js', rd('js/labels-zt.js') + `BOT.maps = { n: 5, lo: {}, hi: {} };\n`)],
    ['栏目瓶型和现有的撞名', '栏目脚本盖掉了已有的瓶型', ['dev/test/zt-b.js'], () => swap('dev/test/zt-b.js', `['zt_a'`, `['gin'`)],
    ['瓶子 id 以数字开头', '瓶子 id 要以小写字母开头', ['dev/test/zt-b.js'], () => swap('dev/test/zt-b.js', `['zt_a'`, `['9a'`)],
    ['栏目文件写进了 index.html', '栏目文件不能写进 index.html', ['index.html'], () => swap('index.html', '<script src="js/app.js"', '<script src="js/labels-zt.js"></script>\n<script src="js/app.js"')],
    ['同步脚本删了一样装饰', '装饰表前 23 个变了', ['index.html', 'js/huai.js'], () => { wr('js/huai.js', 'delete DATA.GARN.mint;\n'); swap('index.html', '<script src="js/app.js"', '<script src="js/huai.js"></script>\n<script src="js/app.js"'); }],
    ['同步脚本加了一样纯数字的原料', '原料表前 145 个变了', ['index.html', 'js/huai.js'], () => { wr('js/huai.js', `DATA.ING['1573'] = { id: '1573' };\n`); swap('index.html', '<script src="js/app.js"', '<script src="js/huai.js"></script>\n<script src="js/app.js"'); }],
    ['标回测试组，加载清单忘了清', 'PACKS 里有没登记的组或测试组', ['dev/cols.json'], () => { const d = JSON.parse(rd('dev/cols.json')); d.groups.zt.dev = true; wr('dev/cols.json', JSON.stringify(d)); }],
    ['加载清单清了，测试产物忘了删', 'labels/ 里的文件和清单对不上', ['dev/cols.json', 'js/app.js'], () => { const d = JSON.parse(rd('dev/cols.json')); d.groups.zt.dev = true; wr('dev/cols.json', JSON.stringify(d)); wr('js/app.js', rd('js/app.js').replace(/const PACKS = \{[^\n]*?\};/, 'const PACKS = {};')); }],
  ];
  for (const [name, want, ps, go] of T1) { const back = keep(ps, go); ok(name, want); back(); }
  ok('全部还原', null); console.log(`试了 ${n} 样，${bad ? bad + ' 样不过' : '全过'}`); if (bad) process.exitCode = 1;
} finally { rmSync(T, { recursive: true, force: true }); }

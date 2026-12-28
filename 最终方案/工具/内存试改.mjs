#!/usr/bin/env node
/* 内存试改：把改过的网页文件只塞进无头浏览器的内存里跑整页，不写进 bot/。
   用在“先出样张，点头了再改网站”的步骤，和想先试一下写法的时候。
   先起本机渲染服务（node bot/dev/shotd.mjs，端口 18790）。用法见《附录/T-出图与实测工具》第 4.1 节。

   1. 建一个临时目录，把要改的文件按原来的相对路径拷进去，在拷贝上改：
        D="${TMPDIR:-/tmp}/ms-try-$(date +%H%M%S)" && mkdir -p "$D/js" "$D/css" && cp bot/index.html "$D/" && cp bot/js/app.js "$D/js/" && cp bot/css/style.css "$D/css/"
   2. 在交接包根目录跑：
        node 最终方案/工具/内存试改.mjs --改 "$D" --地址 '#free' --视口 390x844,1440x900 --图 p3-3-a
        node 最终方案/工具/内存试改.mjs --改 "$D" --地址 '?old#mix-negroni' --步骤 "$D/步骤.json" --视口 390x844
   3. 改了取景、流程这类牵一发动全身的地方，写进网站以前先把回归在内存里跑一遍：
        node 最终方案/工具/内存试改.mjs --改 "$D" --回归 v-390x844,v-1440x900,d-free --存 "$D/结果"
        node 最终方案/工具/回归/比取景.mjs --现在 "$D/结果"          # 取景数字和基线比
        node 最终方案/工具/回归/汇总.mjs --dir "$D/结果" d-free       # 功能回归看有没有不过的
   参数：
     --改 <目录>     只认里面的 index.html、css/*.css、js/ 下的 .js（含 js/b/）。和 bot/ 里一样的文件会跳过。
                     目录里多出来的新 .js，要在拷贝的 index.html 里写上 <script src="…">，否则不会被载入
     --地址 <尾巴>   接在 /index.html 后面的部分，默认空（首页）
     --视口 <列表>   默认 390x844,1440x900。宽不超过 820 或高不超过 480 的按手机模拟（和 吧台验收.mjs 一样）
     --步骤 <文件>   一个 JSON 数组，内容是 /ui 的步骤（《附录/T》第 4 节），页面起来以后接着做
     --图 <前缀>     只能用字母、数字、连字符、下划线。做完步骤以后存一张 <前缀>-<宽>x<高>.jpg 到 bot/dev/out/
     --等 <毫秒>     页面起来以后先等多久，默认 2500
     --回归 <列表>   不走 --地址、--视口，改成跑 工具/回归/ 里的脚本（按名字开头匹配，逗号隔开）。截图改名成 nc-t-…，不会盖掉正式回归的图
     --存 <目录>     回归结果（<名字>.out.json）存到哪，格式和 跑一遍.sh 存的一样
     --脚本 <目录>   回归脚本从哪读，默认 工具/回归/。改法会让杯子挪地方时，把那个目录整个拷一份，在拷贝里
                     MS_LAY=新 node 生成脚本.mjs 重新生成，再指过来（画圈的位置要跟着换）
   打印每一步的返回和页面报错；有报错或者某一步出错，退出码是 1。

   原理见 内存页.mjs。网址、存储、前进后退都和真的一样。
   做不到的：页面自己刷新（location.reload）以后会回到没改过的网站；改过的贴图、字体不管用，只认上面说的三种文件。
   沙箱里跑：命令要声明能访问 127.0.0.1:18790，脚本会自动走 $HTTP_PROXY。 */
import http from 'node:http';
import { readFileSync, readdirSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { composePage, writeTo, BLANK } from './内存页.mjs';

const argv = process.argv.slice(2), o = { '地址': '', '视口': '390x844,1440x900', '等': '2500' };
for (let i = 0; i < argv.length; i += 2) { const k = argv[i].replace(/^--/, ''); if (!['改', '地址', '视口', '步骤', '图', '等', '回归', '存', '脚本'].includes(k) || argv[i + 1] === undefined) die(`看不懂这个参数：${argv[i]}`); o[k] = argv[i + 1]; }
function die(m) { console.error(m); process.exit(1); }
const D = o['改'];
if (!D || !existsSync(D)) die('用 --改 指一个目录，里面放改过的文件');
if (o['图'] && !/^[a-zA-Z0-9_-]+$/.test(o['图'])) die('--图 只能用字母、数字、连字符、下划线');

/* ---------- 拼整页（内存页.mjs） ---------- */
const read = f => readFileSync(f, 'utf8'); let page; try { page = composePage(D); } catch (e) { die(e.message); }
console.log(`换掉的文件：${page.swapped.join('、') || '没有（和 bot/ 里完全一样）'}`); for (const w of page.warn) console.log('提醒：' + w);

/* ---------- 发给渲染服务 ---------- */
const PORT = +process.env.MS_PORT || 18790;   // 用第二个渲染服务时：MS_PORT=18791
const post = body => new Promise((ok, no) => {
  const data = Buffer.from(JSON.stringify(body)), px = process.env.HTTP_PROXY || process.env.http_proxy, h = { 'content-type': 'application/json', 'content-length': data.length, host: '127.0.0.1:' + PORT };
  let a = { host: '127.0.0.1', port: PORT, path: '/ui' };
  if (px) { const u = new URL(px); a = { host: u.hostname, port: u.port, path: `http://127.0.0.1:${PORT}/ui` }; if (u.username) h['proxy-authorization'] = 'Basic ' + Buffer.from(decodeURIComponent(u.username) + ':' + decodeURIComponent(u.password)).toString('base64'); }
  const r = http.request({ ...a, method: 'POST', headers: h, timeout: 295000 }, s => { let t = ''; s.on('data', d => t += d); s.on('end', () => { try { ok(JSON.parse(t)); } catch { no(Error(`渲染服务返回的不是 JSON（${s.statusCode}）：${t.slice(0, 200)}`)); } }); });
  r.on('error', e => no(Error(`连不上渲染服务 127.0.0.1:${PORT}：` + e.message))); r.on('timeout', () => r.destroy(Error('超时'))); r.end(data);
});
const write = writeTo(page.html, '/index.html' + o['地址']);

/* ---------- 跑回归脚本 ---------- */
if (o['回归']) {
  const R = o['脚本'] || '最终方案/工具/回归', want = o['回归'].split(',').filter(Boolean), out = o['存']; if (!out) die('--回归 要配 --存 <目录>');
  const names = readdirSync(R).filter(f => /^[dmsv]-.+\.json$/.test(f) && !f.endsWith('.out.json')).map(f => f.slice(0, -5)).filter(n => want.some(w => n.startsWith(w))).sort();
  if (!names.length) die('没有名字对得上的回归脚本：' + want.join('、'));
  mkdirSync(out, { recursive: true }); let no = 0;
  for (const n of names) {
    const j = JSON.parse(read(join(R, n + '.json'))), steps = [], keep = [], t0 = Date.now();
    // 每一步 goto 换成三步：去一个没有脚本的地址，把改过的整页写进去，等它起来。结果里只留第一步的，好和原脚本对上
    for (const st of j.steps) {
      if ('goto' in st && /^\/(index\.html)?([?#]|$)/.test(st.goto)) { steps.push({ goto: BLANK }, { ev: writeTo(page.html, st.goto) }, { until: 'window.APP&&document.readyState==="complete"', ms: 30000 }); keep.push(1, 0, 0); }
      else { steps.push('shot' in st ? { ...st, shot: st.shot.replace(/^fa-t-/, 'nc-t-') } : st); keep.push(1); }
    }
    const r = await post({ ...j, steps }).catch(e => ({ out: [{ error: e.message }], logs: [] }));
    r.out = r.out.filter((x, i) => { if (keep[i] !== 0) return true; if (x && x.until === false) no++; return !!(x && x.error); });
    writeFileSync(join(out, n + '.out.json'), JSON.stringify(r)); const err = r.out.find(x => x && x.error), lg = r.logs.filter(x => !/favicon\.ico/.test(x)); if (err || lg.length) no++;
    console.log(`${n}　${Math.round((Date.now() - t0) / 1000)} 秒${err ? '　出错：' + String(err.error).slice(0, 300) : ''}${lg.length ? '　页面报错：' + JSON.stringify(lg).slice(0, 600) : ''}`);
  }
  await post(JSON.parse(read(join(R, 'z-restore.json')))).catch(() => 0);
  console.log(`跑了 ${names.length} 个，结果在 ${out}`); process.exit(no ? 1 : 0);
}

const real = r => r.logs.filter(x => !/favicon\.ico/.test(x));     // 浏览器自己去要网站图标，网站没有这个文件，不算报错
const steps = o['步骤'] ? JSON.parse(read(o['步骤'])) : [];
if (!Array.isArray(steps)) die('--步骤 的文件要是一个 JSON 数组');
let bad = 0;
for (const v of o['视口'].split(',')) {
  const [w, h] = v.split('x').map(Number); if (!w || !h) die(`视口写法不对：${v}`);
  const mobile = w <= 820 || h <= 480;
  const r = await post({ url: BLANK, mobile, w, h, dpr: mobile ? 2 : 1, timeout: 280000, steps: [{ ev: write }, { until: 'window.APP&&document.readyState==="complete"', ms: 30000 }, { wait: +o['等'] }, ...steps, ...(o['图'] ? [{ shot: `${o['图']}-${w}x${h}.jpg` }] : [])] }).catch(e => ({ out: [{ error: e.message }], logs: [] }));
  console.log(`\n${w}×${h}${mobile ? '（模拟手机）' : ''}`);
  r.out.slice(1).forEach(x => { if (typeof x === 'string') return; const [k, y] = Object.entries(x || {})[0] || ['ev', '（没有返回值）']; if (k === 'until' && y === true) return; console.log(`  ${k === 'error' ? '出错' : k === 'until' ? '没等到' : k}：${typeof y === 'string' ? y : JSON.stringify(y)}`); if (k === 'error' || k === 'until') bad++; });
  if (real(r).length) { bad++; console.log('  页面报错：' + JSON.stringify(real(r)).slice(0, 1500)); } else console.log('  页面报错：没有');
}
process.exitCode = bad ? 1 : 0;

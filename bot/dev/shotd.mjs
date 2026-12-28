/* 本地渲染服务：静态网页 + 一个共用的无头浏览器，截图排队，一次只画一张。
   curl 'http://127.0.0.1:18790/shot?ids=gin,vodka&out=a.jpg' → 返回图片路径；页面有错会直接返回错误内容 */
import http from 'node:http'; import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'; import { join, normalize, extname, dirname } from 'node:path';
import {fileURLToPath} from 'node:url';
import {launch, page, sleep} from '../../cdp/cdp.mjs';
const ROOT = fileURLToPath(new URL('../',import.meta.url)).replace(/[\\/]$/,''), PORT = 18790, TY = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg' };
mkdirSync(ROOT + '/dev/out', { recursive: true });
let b = null, p = null, q = Promise.resolve(), n = 0; mkdirSync(ROOT + '/labels', { recursive: true }); const ls = d => { try { return readdirSync(ROOT + d).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3)).sort(); } catch { return []; } };
async function shot(u) {
  if (!b || n++ > 60) { if (b) b.close(); b = await launch({ port: 19441 }); p = await page(b, { w: 1200, h: 900, dpr: 1, mobile: false }); n = 1; }
  const w = +(u.get('w') || 1200), h = +(u.get('h') || 900); await p.size(w, h, +(u.get('dpr') || 1), false); u.set('v', Date.now()); p.logs.length = 0; await p.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/dev/index.html?` + u }); await sleep(120);
  for (let i = 0; i < 300; i++) { const r = await p.ev(`location.pathname.endsWith('index.html')&&document.body&&(document.getElementById('fail')?document.getElementById('fail').textContent:document.body.classList.contains('ready')?'ok':'')`).catch(() => ''); if (r === 'ok') break; if (r) return [500, '页面报错：' + r + '\n' + p.logs.slice(0, 6).join('\n')]; await sleep(60); if (i === 299) return [500, '等太久没画出来\n' + p.logs.join('\n')]; }
  const f = ROOT + '/dev/out/' + normalize(u.get('out') || 'shot.jpg').replace(/^(\.\.\/)+/, ''); await p.shot(f); return [200, f];
}
/* 真实页面走一遍：POST /ui，正文是 JSON：{ url:'/index.html#free', mobile:false, w, h, dpr, steps:[…] }
   步骤一条一个动作：{wait:毫秒} {goto:'/index.html#mix-negroni'} {tap:'#skip' 或 [x,y]} {down:'#stage' 或 [x,y]} {move:[x,y]} {up:1}
   {drag:[x0,y0,x1,y1,毫秒]} {key:['a','KeyA',65,毫秒]} {ev:'一段返回值的 JS'} {until:'JS 条件', ms:8000} {rect:'选择器'} {fps:毫秒}
   {size:[宽,高,dpr,是否手机]} {shot:'名字.jpg'}（存到 dev/out/）。返回每一步的结果和页面报错。和 /shot 共用一个浏览器，排队执行。 */
/* 任何一步卡住都不能把后面排队的全堵死：每一步、每一张图都有时限，超时就放弃这一单并重开浏览器 */
const cap = (pr, ms, what) => { let t; return Promise.race([pr, new Promise((_, c) => { t = setTimeout(() => c(Error(`卡住超过 ${Math.round(ms / 1000)} 秒，已放弃：${what}`)), ms); })]).finally(() => clearTimeout(t)); };
const reset = async e => { console.log(new Date().toTimeString().slice(0, 8), '重开浏览器：', String(e && e.message || e).slice(0, 400)); try { b && b.close(); } catch { } b = null; await sleep(900); };
async function ui(job) {
  if (!b) { b = await launch({ port: 19441 }); p = await page(b, { w: 1200, h: 900, dpr: 1, mobile: false }); n = 1; }
  const M = !!job.mobile, P = await cap(page(b, { w: +job.w || (M ? 390 : 1440), h: +job.h || (M ? 844 : 900), dpr: +job.dpr || (M ? 2 : 1), mobile: M }), 20000, '开新页'), out = [], T0 = Date.now(), lim = Math.min(+job.timeout || 150000, 280000);
  const xy = async v => Array.isArray(v) ? v : (await P.rect(v)).slice(0, 2); let held = null, stuck = null;
  try {
    if (job.url) await cap(P.goto(`http://127.0.0.1:${PORT}` + job.url), 30000, '打开 ' + job.url);
    for (const st of job.steps || []) {
      if (Date.now() - T0 > lim) { out.push({ error: '整段超时，后面的步骤没做' }); break; } const k = Object.keys(st)[0], v = st[k]; let r = null;
      await cap((async () => {
      if (k === 'wait') await sleep(Math.min(+v, 20000));
      else if (k === 'goto') await P.goto(`http://127.0.0.1:${PORT}` + v);
      else if (k === 'tap') await P.tap(Array.isArray(v) ? v : v);
      else if (k === 'down') { const [x, y] = await xy(v); held = [x, y]; if (M) await P.touch('touchStart', [[x, y]]); else { await P.mouse('mouseMoved', x, y, { buttons: 0, button: 'none' }); await P.mouse('mousePressed', x, y); } }
      else if (k === 'move') { const [x, y] = v; if (M) await P.touch('touchMove', [[x, y]]); else await P.mouse('mouseMoved', x, y, held ? {} : { buttons: 0, button: 'none' }); if (held) held = [x, y]; }
      else if (k === 'up') { if (M) await P.touch('touchEnd', []); else if (held) await P.mouse('mouseReleased', held[0], held[1]); held = null; }
      else if (k === 'drag') { const [x0, y0, x1, y1, ms = 300] = v, nn = Math.max(2, Math.round(ms / 16)); if (M) await P.swipe(x0, y0, x1, y1, ms); else { await P.mouse('mouseMoved', x0, y0, { buttons: 0, button: 'none' }); await P.mouse('mousePressed', x0, y0); for (let i = 1; i <= nn; i++) { await P.mouse('mouseMoved', x0 + (x1 - x0) * i / nn, y0 + (y1 - y0) * i / nn); await sleep(16); } await P.mouse('mouseReleased', x1, y1); } }
      else if (k === 'key') await P.key(...(Array.isArray(v) ? v : [v]));
      else if (k === 'ev') r = await P.ev(v);
      else if (k === 'until') { const ms = +st.ms || 8000, t1 = Date.now(); r = false; while (Date.now() - t1 < ms) { if (await P.ev(v).catch(() => 0)) { r = true; break; } await sleep(80); } }
      else if (k === 'rect') r = await P.rect(v);
      else if (k === 'fps') r = await P.fps(Math.min(+v || 2000, 10000));
      else if (k === 'size') await P.size(v[0], v[1], v[2] || 1, !!v[3]);
      else if (k === 'shot') { if (!/^[a-zA-Z0-9_-]+\.jpg$/.test(v)) throw Error('图片名只能是字母数字加 .jpg'); r = await P.shot(ROOT + '/dev/out/' + v); }
      else throw Error('不认识的步骤：' + k);
      })(), Math.max(40000, Math.min(+st.ms || 0, 120000) + 15000), '步骤 ' + JSON.stringify(st).slice(0, 200));
      out.push(r === null ? k : { [k]: r });
    }
  } catch (e) { const m = String(e && e.message || e); if (m.startsWith('卡住超过')) stuck = e; out.push({ error: m.slice(0, 900) }); }
  finally { if (held && !stuck) try { await cap(M ? P.touch('touchEnd', []) : P.mouse('mouseReleased', held[0], held[1]), 5000, '松手'); } catch { } await cap(P.close(), 8000, '关页').catch(() => 0); }
  if (stuck) await reset(stuck);
  return { out, logs: P.logs.slice(0, 40) };
}
http.createServer(async (r, s) => {
  const local = '127.0.0.1:' + PORT;
  if (r.headers.host !== local || (r.headers.origin && r.headers.origin !== 'http://' + local) || r.headers['sec-fetch-site']==='cross-site') {s.writeHead(403);return s.end();}
  const u = new URL(r.url, 'http://x');
  if (u.pathname === '/shot' && !/^[a-zA-Z0-9_-]+\.jpg$/.test(u.searchParams.get('out')||'shot.jpg')) {s.writeHead(400);return s.end();}
  if (u.pathname === '/save' && (!/^(js\/labels(-[a-z0-9]+)?\.js|labels\/[a-zA-Z0-9_-]+\.webp)$/.test(u.searchParams.get('f')||'') || r.headers.origin !== 'http://' + local)) {s.writeHead(403);return s.end();}
 if (u.pathname === '/shot') { const j = q.then(() => cap(shot(u.searchParams), 100000, '/shot' + u.search.slice(0, 200))).catch(async e => { await reset(e); return [500, String(e.stack || e)]; }); q = j; const [c, t] = await j; s.writeHead(c, { 'content-type': 'text/plain; charset=utf-8' }); return s.end(t + '\n'); }
  if (u.pathname === '/bake') { const g = u.searchParams.get('g'); if (g !== null && !/^[a-z0-9]+$/.test(g)) { s.writeHead(400); return s.end('组名只能是小写字母和数字\n'); } const j = q.then(async () => { if (!b) { b = await launch({ port: 19441 }); p = await page(b, { w: 1200, h: 900, dpr: 1, mobile: false }); } await p.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/dev/bake.html?` + (g ? 'g=' + g + '&t=' : '') + Date.now() }); for (let i = 0; i < 900; i++) { await sleep(100); if (await p.ev(`location.pathname.endsWith('bake.html')&&document.body&&document.body.id==='ok'`).catch(() => 0)) return p.ev('document.title'); } return '打包超时'; }).catch(e => String(e.stack || e)); q = j; const t = await j; s.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' }); return s.end(t + '\n'); }
  if (r.method === 'POST' && u.pathname === '/ui') { const a = []; for await (const c of r) a.push(c); let job; try { job = JSON.parse(Buffer.concat(a).toString('utf8')); } catch { s.writeHead(400); return s.end('正文要是 JSON'); } const j = q.then(() => cap(ui(job), Math.min(+job.timeout || 150000, 280000) + 60000, '/ui ' + String(job.url || '') + ' 共 ' + (job.steps || []).length + ' 步')).catch(async e => { await reset(e); return { out: [{ error: String(e.stack || e) }], logs: [] }; }); q = j; const t = await j; s.writeHead(200, { 'content-type': 'application/json; charset=utf-8' }); return s.end(JSON.stringify(t) + '\n'); }
  if (u.pathname === '/list') { s.writeHead(200, { 'content-type': 'application/json' }); return s.end(JSON.stringify({ b: ls('/js/b'), art: ls('/dev/art') })); }
  if (r.method === 'POST' && u.pathname === '/save') { const a = []; for await (const c of r) a.push(c); try { const f = ROOT + '/' + normalize(u.searchParams.get('f')).replace(/^(\.\.\/)+/, ''); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, Buffer.concat(a)); return s.end('ok'); } catch (e) { s.writeHead(500); return s.end(String(e)); } }
  try { let f = join(ROOT, normalize(decodeURIComponent(u.pathname))); if (statSync(f).isDirectory()) f += '/index.html'; s.writeHead(200, { 'content-type': (TY[extname(f)] || 'application/octet-stream') + '; charset=utf-8', 'cache-control': 'no-store' }); s.end(readFileSync(f)); } catch { s.writeHead(404); s.end('没有这个文件'); }
}).listen(PORT, '127.0.0.1', () => console.log('好了 http://127.0.0.1:' + PORT));
for(const sig of ['SIGINT','SIGTERM']) process.on(sig, () => { b && b.close(); setTimeout(() => process.exit(), 400); });

process.on('uncaughtException', e => console.log('出错但没退出', e && e.stack || e));

/* 手机试用：在家里的 Wi-Fi 上临时开一个地址，手机连同一个 Wi-Fi 就能打开网站。
   用法：node bot/dev/phone.mjs [端口，默认 18731] [样张文件夹]      关掉：Ctrl+C（六个小时没人用也会自己关）
   给了样张文件夹（里面是改过的 index.html、css、js、labels），就能在“地址/y/”上试还没写进网站的改法，原来的地址不变。
   只给看网站自己的那几样（index.html、css、js、labels），开发工具、备份、方案一样都看不到；只能看，不能改。
   页面里多插了一小段记录（只在这样开的时候有，网站文件里没有）：什么屏幕、出没出错、按住倒的时候顺不顺，
   只记在这台电脑的 bot/dev/out/phone-log.jsonl 里，不往外传。 */
import http from 'node:http';
import { networkInterfaces } from 'node:os';
import { createReadStream, promises as fs, appendFileSync, mkdirSync } from 'node:fs';
import { join, normalize, extname, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = join(HERE, '..'), OUT = join(HERE, 'out'), LOG = join(OUT, 'phone-log.jsonl');
const PORT = +process.argv[2] || 18731, IDLE = 6 * 3600e3, ALT = process.argv[3] ? resolve(process.argv[3]) : '';
const net = Object.entries(networkInterfaces()).flatMap(([n, a]) => a.filter(x => x.family === 'IPv4' && !x.internal && /^en\d/.test(n)).map(x => x.address))[0];
if (!net) { console.log('没连上 Wi-Fi，开不了'); process.exit(1); }
const TYPE = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json' };

const REC = `<script>(()=>{try{
const send=(k,d)=>{try{const b=JSON.stringify(Object.assign({k,t:Math.round(performance.now()),lay:document.documentElement.dataset.lay||'',at:location.hash,mode:window.APP&&APP.mode||'',y:/^\\/y\\//.test(location.pathname)?1:undefined},d));navigator.sendBeacon?navigator.sendBeacon('/__log',b):fetch('/__log',{method:'POST',body:b,keepalive:true})}catch(e){}};
addEventListener('error',e=>send('err',{m:String(e.message||(e.target&&(e.target.src||e.target.href))||'').slice(0,400),s:String(e.filename||'').split('/').pop()+':'+e.lineno}),true);
addEventListener('unhandledrejection',e=>send('rej',{m:String(e.reason&&(e.reason.stack||e.reason.message)||e.reason).slice(0,400)}));
for(const n of ['error','warn']){const f=console[n];console[n]=function(...a){send('con-'+n,{m:a.map(String).join(' ').slice(0,300)});return f.apply(this,a)}}
const env=()=>{const d=document.createElement('div');d.style.cssText='position:fixed;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';document.body.append(d);const c=getComputedStyle(d),s=[c.paddingTop,c.paddingRight,c.paddingBottom,c.paddingLeft].map(parseFloat);d.remove();return{w:innerWidth,hh:innerHeight,dpr:devicePixelRatio,scr:[screen.width,screen.height],safe:s}};
addEventListener('load',()=>setTimeout(()=>send('open',Object.assign({ua:navigator.userAgent},env())),1500));
addEventListener('orientationchange',()=>setTimeout(()=>send('turn',env()),600));
let on=0,last=0,n=0,w=0,st=0;const tick=t=>{if(!on)return;if(last){const d=t-last;n++;if(d>w)w=d}last=t;requestAnimationFrame(tick)};
addEventListener('pointerdown',()=>{on=1;last=0;n=0;w=0;st=performance.now();requestAnimationFrame(tick)},true);
const up=()=>{if(!on)return;on=0;const ms=performance.now()-st;if(ms>700)send('hold',{ms:Math.round(ms),fps:Math.round(n/ms*1e3),worst:Math.round(w)})};
addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true);
addEventListener('hashchange',()=>send('go',{}));
}catch(e){}})()</script>`;

mkdirSync(OUT, { recursive: true });
let seen = Date.now(), wrote = 0; const met = new Set(), now = () => new Date().toLocaleTimeString('zh-CN', { hour12: false });
const no = (res, c, m) => { res.writeHead(c, { 'content-type': 'text/plain; charset=utf-8' }); res.end(m); };

const srv = http.createServer(async (req, res) => {
  try {
    seen = Date.now(); const ip = req.socket.remoteAddress, url = new URL(req.url, 'http://x');
    let p; try { p = decodeURIComponent(url.pathname); } catch { return no(res, 400, '地址不对'); }
    if (req.method === 'POST' && p === '/__log') {
      let b = ''; for await (const c of req) { b += c; if (b.length > 6000) return no(res, 413, '太长'); }
      let d; try { d = JSON.parse(b); } catch { return no(res, 400, '看不懂'); }
      if ((wrote += b.length) < 5e6) appendFileSync(LOG, JSON.stringify({ clock: now(), ip, ...d }) + '\n');
      if (/^(err|rej|open|hold|con-)/.test(String(d.k))) console.log(now(), ip, d.k, String(d.m || d.ua || `${d.ms} ms, ${d.fps} fps`).slice(0, 160));
      res.writeHead(204); return res.end();
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') return no(res, 405, '只能看');
    let base = ROOT; if (ALT && p === '/y') { res.writeHead(302, { location: '/y/' }); return res.end(); }
    if (ALT && p.startsWith('/y/')) { base = ALT; p = p.slice(2); }
    if (p === '/') p = '/index.html';
    const f = normalize(p);
    if (!(f === '/index.html' || /^\/(css|js|labels)\/[^\0]+$/.test(f)) || f.includes('..')) return no(res, 404, '没有这一页');
    const full = join(base, f), st = await fs.stat(full).catch(() => null);
    if (!st || !st.isFile()) return no(res, 404, '没有这一页');
    if (f === '/index.html') { if (!met.has(ip)) { met.add(ip); console.log(now(), '有设备打开了：', ip, req.headers['user-agent']); }
      const h = (await fs.readFile(full, 'utf8')).replace('<head>', '<head>' + REC); res.writeHead(200, { 'content-type': TYPE['.html'], 'cache-control': 'no-store', 'content-length': Buffer.byteLength(h) }); return res.end(req.method === 'HEAD' ? '' : h); }
    const tag = `"${st.size}-${Math.round(st.mtimeMs)}"`, head = { 'content-type': TYPE[extname(f)] || 'application/octet-stream', 'cache-control': 'no-cache', etag: tag };
    if (req.headers['if-none-match'] === tag) { res.writeHead(304, head); return res.end(); }
    res.writeHead(200, { ...head, 'content-length': st.size }); if (req.method === 'HEAD') return res.end();
    createReadStream(full).on('error', () => res.destroy()).pipe(res);
  } catch (e) { console.log(now(), '出错', e.message); if (!res.headersSent) no(res, 500, '出错了'); else res.destroy(); }
});
srv.on('error', e => { console.log('开不了：', e.message); process.exit(1); });
srv.listen(PORT, net, () => console.log(`手机连同一个 Wi-Fi，打开：http://${net}:${PORT}${ALT ? `　　样张：http://${net}:${PORT}/y/` : ''}`));
setInterval(() => { if (Date.now() - seen > IDLE) { console.log(now(), '六个小时没人用，自己关了'); process.exit(0); } }, 60e3).unref();

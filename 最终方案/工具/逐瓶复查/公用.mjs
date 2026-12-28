/* 逐瓶复查那几个小工具共用的东西：找文件夹、读改动、给本机渲染服务派活、算每瓶的镜头。不单独运行。只读 bot/，不写。 */
import http from 'node:http'; import { readFileSync, readdirSync } from 'node:fs'; import vm from 'node:vm'; import { dirname, join, resolve } from 'node:path'; import { fileURLToPath } from 'node:url';
export const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(HERE, '../../..'), BOTDIR = join(ROOT, 'bot'), PORT = +process.env.MS_PORT || 18790, HOST = '127.0.0.1:' + PORT;
/* 改动文件：没有就写 -，可以用逗号连几份 */
export const rd = f => !f || f === '-' ? '' : f.split(',').map(x => readFileSync(x, 'utf8')).join('\n;\n');
/* 命令行：把 --名字 值 挑出来，其余按顺序放 */
export function args(argv) { const o = { _: [] }; for (let i = 0; i < argv.length; i++) { if (argv[i].startsWith('--')) { const k = argv[i].slice(2), v = argv[i + 1]; if (v === undefined || v.startsWith('--')) o[k] = true; else { o[k] = v; i++; } } else o._.push(argv[i]); } return o; }
const once = job => new Promise((ok, no) => {
  const data = Buffer.from(JSON.stringify(job)), px = process.env.HTTP_PROXY || process.env.http_proxy, h = { 'content-type': 'application/json', 'content-length': data.length, host: HOST };
  let o = { host: '127.0.0.1', port: PORT, path: '/ui' }; if (px) { const u = new URL(px); o = { host: u.hostname, port: u.port, path: `http://${HOST}/ui` }; if (u.username) h['proxy-authorization'] = 'Basic ' + Buffer.from(decodeURIComponent(u.username) + ':' + decodeURIComponent(u.password)).toString('base64'); }
  const r = http.request({ ...o, method: 'POST', headers: h, timeout: 1500000 }, s => { let t = ''; s.setEncoding('utf8'); s.on('data', d => t += d); s.on('end', () => { try { ok(JSON.parse(t)); } catch { no(Error(`渲染服务没有正常回话（HTTP ${s.statusCode}）：` + t.slice(0, 300))); } }); });
  r.on('error', e => no(Error('连不上渲染服务：' + e.message))); r.on('timeout', () => r.destroy(Error('等太久'))); r.end(data); });
/* 派一单 /ui。偶尔报 EADDRINUSE（连得太快），等两秒重来，最多三次 */
export async function ui(job) { for (let i = 0; ; i++) { const j = await once(job); if (i < 3 && JSON.stringify(j.out || '').includes('EADDRINUSE')) { await new Promise(r => setTimeout(r, 2000)); continue; } return j; } }
/* 读瓶型。file、grp：把某一组换成别的文件；extra：再叠上几份改动 */
export function defs({ grp, file, extra = '' } = {}) { const c = vm.createContext({}); c.window = c; vm.runInContext(readFileSync(join(BOTDIR, 'js/bottle.js'), 'utf8'), c); for (const f of readdirSync(join(BOTDIR, 'js/b')).filter(f => f.endsWith('.js'))) vm.runInContext(readFileSync(file && f === grp + '.js' ? file : join(BOTDIR, 'js/b', f), 'utf8'), c); if (extra) vm.runInContext(extra, c); return vm.runInContext('BOT.DEF', c); }
/* 一瓶的镜头：瓶口近景对准盖子往下 3 厘米，酒标近景对准正面最大的那张纸标 */
export function cams(d) { const ys = [d.body, ...(d.cap || []).map(p => p.body || []), ...(d.parts || []).map(p => p.body || [])].flat().map(p => p && p[0]).filter(Number.isFinite), top = Math.max(...ys);
  const L = (d.labels || []).filter(l => l.mat !== 'emboss' && l.w !== 'wrap' && Math.abs(((l.th || 0) + 540) % 360 - 180) < 40).sort((a, b) => (b.y1 - b.y0) * b.w - (a.y1 - a.y0) * a.w)[0], lh = L ? L.y1 - L.y0 : top * .5, lw = L ? L.w : 6, r = n => Math.round(n * 10) / 10;
  return { top, neck: r(Math.max(top - 3.1, 2)), lab: { hv: r(Math.max(lh * 1.42, lw * 1.42, 7)), y: r(L ? (L.y0 + L.y1) / 2 : top * .4) } }; }

/* P3 这几个脚本共用的一段：往渲染服务的 /ui 提交（沙箱里走代理），和开工前清空、收工后还原本机存储的两段脚本（从上一层的 生成脚本.mjs 里取，不另抄一份）。
   MS_PORT 换渲染服务的端口，不写是 18790。 */
import { request } from 'node:http';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url)), PORT = +(process.env.MS_PORT || 18790), px = process.env.HTTP_PROXY || process.env.http_proxy;
export const ROOT = join(HERE, '../../../..');
export const post = body => new Promise((ok, no) => {
  const data = Buffer.from(JSON.stringify(body)), full = `http://127.0.0.1:${PORT}/ui`, h = { 'content-type': 'application/json', 'content-length': data.length, host: `127.0.0.1:${PORT}` };
  let o = { host: '127.0.0.1', port: PORT, path: '/ui', method: 'POST', headers: h };
  if (px) { const u = new URL(px); o = { host: u.hostname, port: u.port, path: full, method: 'POST', headers: { ...h, ...(u.username ? { 'proxy-authorization': 'Basic ' + Buffer.from(decodeURIComponent(u.username) + ':' + decodeURIComponent(u.password)).toString('base64') } : {}) } }; }
  const r = request(o, s => { const a = []; s.on('data', c => a.push(c)); s.on('end', () => { const t = Buffer.concat(a).toString('utf8'); if (s.statusCode !== 200) return no(Error(`渲染服务回了 ${s.statusCode}：${t.slice(0, 200)}`)); try { ok(JSON.parse(t)); } catch { no(Error('渲染服务回的不是 JSON：' + t.slice(0, 200))); } }); });
  r.on('error', e => no(Error(`连不上渲染服务 ${PORT}：${e.message}`))); r.end(data);
});
const src = readFileSync(join(HERE, '../生成脚本.mjs'), 'utf8'), grab = n => new RegExp('const ' + n + ' = `([\\s\\S]*?)`;').exec(src)[1];
export const PRE = grab('PRE'), POST = grab('POST');
export const restore = async () => { try { await post(JSON.parse(readFileSync(join(HERE, '../z-restore.json'), 'utf8'))); } catch (e) { console.log('最后一次还原存储没跑成：' + e.message); } };

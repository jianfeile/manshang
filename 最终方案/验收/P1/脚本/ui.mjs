#!/usr/bin/env node
// 把一份 /ui 任务（JSON 文件或标准输入）发给本机渲染服务，打印返回。用法：node ui.mjs 任务.json [输出.json]
import http from 'node:http'; import { readFileSync, writeFileSync } from 'node:fs';
const f = process.argv[2], out = process.argv[3], body = JSON.parse(readFileSync(f === '-' ? 0 : f, 'utf8'));
const data = Buffer.from(JSON.stringify(body)), px = process.env.HTTP_PROXY || process.env.http_proxy, h = { 'content-type': 'application/json', 'content-length': data.length, host: '127.0.0.1:18790' };
let o = { host: '127.0.0.1', port: 18790, path: '/ui' };
if (px) { const u = new URL(px); o = { host: u.hostname, port: u.port, path: 'http://127.0.0.1:18790/ui' }; if (u.username) h['proxy-authorization'] = 'Basic ' + Buffer.from(decodeURIComponent(u.username) + ':' + decodeURIComponent(u.password)).toString('base64'); }
const t0 = Date.now();
const r = http.request({ ...o, method: 'POST', headers: h, timeout: 1500000 }, s => { let t = ''; s.on('data', d => t += d); s.on('end', () => { if (out) writeFileSync(out, t); let j; try { j = JSON.parse(t); } catch { console.log('不是 JSON', s.statusCode, t.slice(0, 400)); process.exit(1); } console.log(`HTTP ${s.statusCode}，${((Date.now() - t0) / 1000).toFixed(1)} 秒，日志 ${j.logs.length} 条`); if (j.logs.length) console.log('logs:', JSON.stringify(j.logs)); console.log(JSON.stringify(j.out)); }); });
r.on('error', e => { console.error('连不上：' + e.message); process.exit(1); }); r.on('timeout', () => r.destroy(Error('等太久'))); r.end(data);

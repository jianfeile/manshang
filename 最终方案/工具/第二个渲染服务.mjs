#!/usr/bin/env node
/* 再起一份渲染服务，好让两边各出各的图、不用互相排队。和 bot/dev/shotd.mjs 是同一份代码（现读现改端口），只有两处不同：
   端口是 18791（可以在后面写别的：node 第二个渲染服务.mjs 18792），浏览器的调试端口跟着往后挪。
   出的图照样存在 bot/dev/out/，名字别和另一边撞。只在本机用，用完关掉自己起的这一个。
   配套的脚本用环境变量换端口：MS_PORT=18791 node 最终方案/工具/吧台验收.mjs …（内存试改.mjs、回归/跑一遍.sh 也认）。
   量帧率（*-fps）和进场那两项的时候，另一份最好闲着：两份同时画会抢显卡。 */
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const R = resolve(fileURLToPath(new URL('../../', import.meta.url))), PORT = +process.argv[2] || 18791;
if (PORT === 18790) throw Error('18790 是 bot/dev/shotd.mjs 自己的端口，换一个');
let s = readFileSync(join(R, 'bot/dev/shotd.mjs'), 'utf8');
const sub = (a, b) => { if (!s.includes(a)) throw Error('shotd.mjs 里找不到这一段，可能改过了：' + a); s = s.split(a).join(b); };
sub('PORT = 18790', 'PORT = ' + PORT); sub('port: 19441', 'port: ' + (PORT + 651));
sub("'../../cdp/cdp.mjs'", JSON.stringify(pathToFileURL(join(R, 'cdp/cdp.mjs')).href)); sub("new URL('../',import.meta.url)", `new URL(${JSON.stringify(pathToFileURL(join(R, 'bot')).href + '/')})`);
const f = join(mkdtempSync(join(tmpdir(), 'ms-shotd-')), 'shotd.mjs'); writeFileSync(f, s); await import(pathToFileURL(f).href);

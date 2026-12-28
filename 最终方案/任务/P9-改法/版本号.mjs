#!/usr/bin/env node
/* 给装好的三种语言整站把版本号补齐。装完最后跑一次；以后只要动过译文、动过红酒资料，也再跑一次。
   用法（在交接包根目录跑）：
     node 最终方案/任务/P9-改法/版本号.mjs <整站> [--试]
   浏览器认网址后面的 ?v=… 决定要不要重新下载。号不换，改过的译文、改过的价，老客人看到的还是旧的。管两样：
     · 字典 yu/*.js：号照那一本自己的内容算，改一个字就换一个号；
     · 红酒清单：hong/ 里三张网页各写自己那一份 list.js 里的 ver（中文页写中文的，法文页写法文的）。
   只改网页里 <script src="…"> 后面那一截，别的一个字不动；跑第二遍不会再改。对三份.mjs 会查这两样。 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs'; import { join, dirname } from 'node:path'; import vm from 'node:vm'; import { hao } from './对三份.mjs';
const av = process.argv.slice(2), dry = av.includes('--试'), [D, ...odd] = av.filter(x => x !== '--试'); if (!D || odd.length || /^[-—–]/.test(D) || !existsSync(join(D, 'index.html'))) { console.error('用法见文件开头：要给一份整站（里头有 index.html）'); process.exit(2); }
const verOf = f => { const c = vm.createContext({}); c.window = c; vm.runInContext(readFileSync(f, 'utf8'), c, { timeout: 8000 }); return c.HONG && c.HONG.ver; }; let n = 0, bad = 0;
for (const p of ['index.html', 'fr.html', 'en.html', 'hong/index.html', 'hong/fr.html', 'hong/en.html']) {
  const f = join(D, p); if (!existsSync(f)) continue; const s = readFileSync(f, 'utf8'), did = [];
  const t = s.replace(/(<script\b[^>]*\bsrc=")([^"?]+)(?:\?v=([\w.-]*))?(")/g, (m, a, u, v, z) => {
    const dic = /(^|\/)yu\/[\w-]+\.js$/.test(u), li = /(^|\/)data\/(?:(?:fr|en)\/)?list\.js$/.test(u); if (!dic && !li) return m; const g = join(D, dirname(p), u);
    if (!existsSync(g)) { console.error(`${p} 要的 ${u} 不在`); bad++; return m; } const w = dic ? hao(g) : verOf(g); if (!w) { console.error(`${u} 里没写 ver`); bad++; return m; } if (w === v) return m; did.push(`${u} ${v || '（没写）'} → ${w}`); return `${a}${u}?v=${w}${z}`; });
  if (did.length) { n += did.length; if (!dry) writeFileSync(f, t); console.log(`${p}：${did.join('；')}`); }
}
console.log(bad ? `有 ${bad} 处没法补` : n ? `${dry ? '只是试，没有写。要改' : '改好了'} ${n} 处。` : '都是对的，没有要改的。'); process.exit(bad ? 1 : 0);

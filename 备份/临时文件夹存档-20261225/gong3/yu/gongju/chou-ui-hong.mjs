/* 红酒页界面上写死的句子，交给译者的单子：node chou-ui-hong.mjs  →  zi/hong-ui.json   [{k 钥匙, at 在哪, ctx 前后的代码, max 最多几个字母（窄的地方才有）}]
   用 chou.cjs 抽 src/hong/ 里的 index.html 和几个 js，再去掉不用翻的、补上 max
   源头合并过以后：node chou-ui-hong.mjs --cong <装着那几个文件的文件夹> <出.json>   只写比 zi/hong-ui.json 多出来的，用不着的打印出来 */
import { readFileSync, writeFileSync, existsSync } from 'fs'; import { execFileSync } from 'child_process'; import { dirname } from 'path'; import { fileURLToPath } from 'url'; import { tmpdir } from 'os';
const Y = dirname(dirname(fileURLToPath(import.meta.url))) + '/', [CO, FROM, TO] = process.argv.slice(2), S = CO === '--cong' ? FROM.replace(/\/?$/, '/') : Y + 'src/hong/', T = `${process.env.TMPDIR || tmpdir()}/hong-ui-0.json`; console.log(execFileSync('node', ['--expose-internals', Y + 'gongju/chou.cjs', T, ...['index.html', 'hong.js', 'map.js', 'tag.js', 'wall.js'].map(f => S + f)], { encoding: 'utf8' }).trim());
const MAX = existsSync(Y + 'gongju/hong-max.json') ? JSON.parse(readFileSync(Y + 'gongju/hong-max.json', 'utf8')) : {};
/* 语言自己的名字、网站的名字，哪种页上都一样 */ const KEEP = new Set(['中', '中文', '满上']);
const L = JSON.parse(readFileSync(T, 'utf8')).filter(x => !KEEP.has(x.k)); { const m = readFileSync(S + 'index.html', 'utf8').match(/<noscript>[\s\S]*?>([^<>]+)</); if (m) L.push({ k: m[1].trim(), at: ['hong/index.html'], ctx: '浏览器关掉了 JavaScript 才看得见' }); }
const used = new Set(); for (const x of L) if (x.k in MAX) { x.max = MAX[x.k]; used.add(x.k); } for (const k in MAX) if (!used.has(k)) console.log('max 里有、单子里没有：', k); 
if (CO === '--cong') { const old = JSON.parse(readFileSync(Y + 'zi/hong-ui.json', 'utf8')), h = new Set(old.map(x => x.k)), n = new Set(L.map(x => x.k)), more = L.filter(x => !h.has(x.k)); writeFileSync(TO, JSON.stringify(more, null, 1)); console.log(TO, '多出来', more.length, '条；一共', L.length, '条；用不着了：', old.filter(x => !n.has(x.k)).map(x => x.k)); }
else { writeFileSync(Y + 'zi/hong-ui.json', JSON.stringify(L, null, 1)); console.log('zi/hong-ui.json', L.length, '条，写了 max 的', used.size); }

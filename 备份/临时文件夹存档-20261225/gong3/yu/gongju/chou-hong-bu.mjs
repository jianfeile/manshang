/* 红酒页第一批小词表（zi/hong-ci.json）没收全的几类，另出一份 zi/hong-ci-bu.json，格式一样 {中文: {zh, shi}}：
   ① 点开一款以后价钱表里别家店的店名、价钱说明，还有上市价的出处（在 data/t-*.js 的 ps、rel 里，没译长介绍的酒也会显示） ② 单独一款写的醒酒、杯子、存放说明 ③ 收成表里跟产区名不一样的地名（“波尔多左岸”“加州别处”）
   用法：node chou-hong-bu.mjs [数据文件夹]   默认 S/hong-src/data/data/ */
import { readFileSync, writeFileSync, readdirSync } from 'fs'; import { dirname, resolve } from 'path'; import { fileURLToPath } from 'url';
const Y = dirname(dirname(fileURLToPath(import.meta.url))) + '/', P = (process.argv[2] ? resolve(process.argv[2]) : resolve(Y, '../../hong-src/data/data')) + '/', HAN = /[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/;
globalThis.window = globalThis; new Function(readFileSync(P + 'list.js', 'utf8'))(); const H = globalThis.HONG, SAY = {}; H.say = o => Object.assign(SAY, o); for (const f of readdirSync(P).filter(f => /^t-\d+\.js$/.test(f))) new Function(readFileSync(P + f, 'utf8'))();
const have = JSON.parse(readFileSync(Y + 'zi/hong-ci.json', 'utf8')), R = new Map(H.regions.map(r => [r.id, r])), o = {}, n = {}; const put = (s, shi) => { if (typeof s !== 'string' || !HAN.test(s) || s in have || s in o) return; o[s] = { zh: s, shi }; n[shi] = (n[shi] || 0) + 1; };
for (const id in H.vint) { const z = H.vint[id].zh; if (z && z !== R.get(id).zh) put(z, '收成表里的地名（后头接年份，比如“波尔多左岸 2016 年收成”）'); }
for (const x of Object.values(SAY)) { for (const p of x.ps || []) { put(p.s, '价钱来源的店名，括号里是哪国的什么店'); put(p.k, '价钱的说明（价钱表里的小字）'); } if (x.rel) put(x.rel.s, '上市价的出处'); for (const k in x.serve || {}) put(x.serve[k], { c: '几度喝', air: '醒多久', glass: '什么杯子', keep: '开了放几天', dep: '有没有沉淀' }[k] || '怎么喝'); }
/* 名录里后来多出来的（list.js 比抽词的时候新） */
for (const w of H.wines) { put(w.cls, '分级、等级（写在酒名下面）'); (w.kw || []).forEach(k => put(k, '口味词')); put(w.pctv, '葡萄比例的说明'); put(w.winb, '谁说的适饮年份'); for (const p of [w.now, w.dom]) if (p) { put(p.s, '价钱来源的店名，括号里是哪国的什么店'); put(p.k, '价钱的说明（价钱表里的小字）'); } put(w.tier, '名气一栏'); }
for (const s of Object.values(H.serve)) for (const k in s) put(s[k], '怎么喝'); for (const r of H.ranks) { put(r.zh, '榜单名'); r.lv.forEach(x => put(x, '榜单里的级别')); } const f = v => { if (typeof v === 'string') put(v, '怎么看真假'); else if (v && typeof v === 'object') Object.values(v).forEach(f); }; f(H.fake);
writeFileSync(Y + 'zi/hong-ci-bu.json', '{\n' + Object.entries(o).map(([k, v]) => JSON.stringify(k) + ':' + JSON.stringify(v)).join(',\n') + '\n}\n'); console.log(Object.keys(o).length, '条', n);

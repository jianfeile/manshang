/* 把红酒页的外文版装进一份装好的网站（副本）里试：
     node zhuang-hong.mjs <网站文件夹> <fr|en> [--jia] [--shi <试译.txt>]        --jia：没译文的填假字，只试排版；--shi：界面上的句子先用这份试译（一行一条“中文 = 译文”），也只试排版
   ① 拷代码：src/js/yu.js → js/；src/hong/ 的 hong.js map.js tag.js wall.js → hong/js/，hong.css → hong/css/，index.html → hong/
   ② 跑 shu.mjs 装数据
   ③ 补 shu.mjs 现在还没给的几样：中国酒原来的中文名 han（画酒标用）、长文只有中文的产区名单 yi.rz、收成表里的地名、小词补（hong-ci-bu）和城市名；短名字换成 duan.mjs 缩的（不撞名）
   ④ 跑 ye.mjs 出 hong/<语言>.html
   正式装配照 ①③④ 接到自己的脚本里就行 */
import { readFileSync, writeFileSync, existsSync, readdirSync, copyFileSync } from 'fs'; import { execFileSync } from 'child_process'; import { dirname } from 'path'; import { fileURLToPath } from 'url'; import { make, jia } from './ye.mjs'; import { duan } from './duan.mjs';
const Y = dirname(dirname(fileURLToPath(import.meta.url))) + '/', a = process.argv.slice(2), SHI = (i => i < 0 ? '' : a.splice(i, 2)[1])(a.indexOf('--shi')), FAKE = a.includes('--jia'), [DIR, L] = a.filter(x => !x.startsWith('--')); if (!DIR || !['fr', 'en'].includes(L)) throw Error('用法：node zhuang-hong.mjs <网站文件夹> <fr|en> [--jia]');
const G = DIR.replace(/\/$/, '') + '/', P = G + 'hong/data/', HAN = /[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/, J = f => existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {}, norm = s => s.replace(/\u00a0/g, ' ');
/* ① */
copyFileSync(Y + 'src/js/yu.js', G + 'js/yu.js'); for (const f of ['hong', 'map', 'tag', 'wall']) copyFileSync(`${Y}src/hong/${f}.js`, `${G}hong/js/${f}.js`); copyFileSync(Y + 'src/hong/hong.css', G + 'hong/css/hong.css'); copyFileSync(Y + 'src/hong/index.html', G + 'hong/index.html');
/* ② */
console.log(execFileSync('node', [Y + 'gongju/shu.mjs', L, G, ...(FAKE ? ['--jia'] : [])], { encoding: 'utf8' }).trim());
/* ③ */
globalThis.window = globalThis; const load = f => { new Function(readFileSync(f, 'utf8'))(); return globalThis.HONG; }, Z = load(P + 'list.js'), RS = {}; Z.rsay = o => Object.assign(RS, o); new Function(readFileSync(P + 'r.js', 'utf8'))();
const W0 = new Map(Z.wines.map(w => [w.id, w])), R0 = new Map(Z.regions.map(r => [r.id, r])), land = id => { let r = R0.get(id); while (r && r.parent) r = R0.get(r.parent); return r && r.id; }, BU = J(`${Y}out/${L}/hong-ci-bu.json`), CH = J(Y + 'src/yu/hong-cheng.json'), D = {};
for (const k of Object.keys(J(Y + 'zi/hong-ci-bu.json'))) if (BU[k]) D[norm(k)] = BU[k]; else if (FAKE) D[norm(k)] = jia(k, L); for (const k in CH) D[k] = CH[k][L === 'fr' ? 1 : 0]; const ui = J(`${Y}out/${L}/hong-ui.json`); if (SHI) for (const x of readFileSync(SHI, 'utf8').split('\n')) { const i = x.indexOf(' = '); if (i > 0 && !ui[x.slice(0, i)]) D[norm(x.slice(0, i))] = x.slice(i + 3); }
const M = load(`${P}${L}/list.js`); const S = duan(Z); for (const w of M.wines) { w.short = S.get(w.id); if (!w.han && land(w.reg) === 'cn') w.han = W0.get(w.id).zh; } M.yi ||= { w: [], r: [] }; M.yi.rz ||= Object.keys(RS).filter(id => !M.yi.r.includes(id)); for (const id in M.vint) { const z = (Z.vint[id] || {}).zh, t = z && D[norm(z)]; if (t && z !== R0.get(id).zh) M.vint[id].zh = t.replace(/~/g, '\u00a0'); }
writeFileSync(`${P}${L}/list.js`, `window.HONG = ${JSON.stringify(M)};\n`); const f = `${G}yu/${L}-hong.js`; writeFileSync(f, readFileSync(f, 'utf8') + `YU.add('${L}', ${JSON.stringify(D)});\n`);
/* ④ */
const dic = {}; globalThis.YU = { add: (l, d) => Object.assign(dic, d), noms() { } }; new Function(readFileSync(f, 'utf8'))(); const pg = make(readFileSync(Y + 'src/hong/index.html', 'utf8'), L, k => dic[k]); writeFileSync(`${G}hong/${L}.html`, pg.html);
const miss = pg.miss.filter(x => !/^(?:中|中文|满上)$/.test(x)); console.log(`${L}：字典 ${Object.keys(dic).length} 条；网页上没译的 ${miss.length} 条`, miss.slice(0, 8));

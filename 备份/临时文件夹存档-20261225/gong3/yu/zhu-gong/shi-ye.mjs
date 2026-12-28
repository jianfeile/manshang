const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../..'), _CAO = _lu('../../..');
/* 只为试样子：把改好的文件盖进副本 yu-zhu，再造一份假字典，生成 fr.html、en.html。
     node shi-ye.mjs [--quan-jia]      --quan-jia：连词表里的真词也不用，全用假字（最长的情形）
   正式的字典、网页由 ye.mjs、shu.mjs 生成，这个不交。 */
import { readFileSync, writeFileSync, copyFileSync, mkdirSync, existsSync, readdirSync } from 'fs'; import { execFileSync } from 'child_process'; import { make, jia } from '../gongju/ye.mjs'; import { DEF, ING } from './ping.mjs'; import vm from 'vm';
const Y = (_CAO + '/gong3/yu/'), OUT = (_BAO + '/bot/dev/out/'), YC = OUT + 'yc/', Z = OUT + 'yu-zhu/', ALL = process.argv.includes('--quan-jia');
const J = f => existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null, HAN = /[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/, norm = s => s.replace(/\u00a0/g, ' ');
for (const f of ['index.html', 'js/app.js', 'js/about.js', 'js/yu.js', 'css/style.css']) copyFileSync(Y + 'src/' + f, Z + f);
copyFileSync(YC + 'js/wall.js', Z + 'js/wall.js'); execFileSync('python3', [Y + 'gongju/wall-yu.py', Z + 'js/wall.js']);
mkdirSync(Z + 'yu', { recursive: true });
/* 单子：界面上的 + 数据里的 + 瓶子短名 */
execFileSync('node', ['--expose-internals', Y + 'gongju/chou.cjs', Y + 'zhu-gong/k-all.json', Y + 'src/index.html', Y + 'src/js/app.js', Y + 'src/js/about.js']);
const UI = J(Y + 'zhu-gong/k-all.json').map(x => x.k), SHU = J(Y + 'zi/zhu-shu.json'), BIAO = J(Y + 'zi/zhu-biao.json'), JIE = J(Y + 'zi/zhu-jie.json');
/* 词表里定了的真词：窄的地方拿真词试才作数 */
const W = { fr: J(Y + 'zhu-gong/ci-fr.json') || {}, en: J(Y + 'zhu-gong/ci-en.json') || {} };
const c = vm.createContext({ document: { documentElement: { lang: 'zh-CN' } } }); c.window = c; for (const f of ['data', 'masters', 'glass']) try { vm.runInContext(readFileSync(YC + `js/${f}.js`, 'utf8'), c); } catch { }
const EN = {}; { const D = vm.runInContext('DATA', c); for (const g of Object.values(D.ING)) if (g.en) EN[g.zh] = g.en; for (const d of D.DRINKS) if (d.en) EN[d.zh] ??= d.en; const M = vm.runInContext('typeof MASTERS!=="undefined"?MASTERS:window.MASTERS||{}', c); for (const m of Object.values(M)) if (m && m.en) { EN[m.zh] = m.en; EN[m.nick] ??= m.en.split(' ').pop(); } }
for (const L of ['fr', 'en']) {
  /* 译者交了的先用真的：界面 zhu-ui-*.json，数据 zhu-shu，介绍 zhu-jie，小表 zhu-biao，补翻的 bu-*.json 盖在前头 */
  const nk = o => Object.fromEntries(Object.entries(o || {}).map(([k, v]) => [norm(k), v])), real = { 'zhu-ui': {} }; for (const n of ['zhu-shu', 'zhu-jie', 'zhu-biao']) { const o = J(`${Y}out/${L}/${n}.json`); if (o) real[n] = nk(o); }
  for (const n of ['zhu-ui-1', 'zhu-ui-2', 'zhu-ui-3', 'zhu-ui']) Object.assign(real['zhu-ui'], nk(J(`${Y}out/${L}/${n}.json`))); const BU = {}; for (const f of readdirSync(`${Y}out/${L}`).filter(f => /^bu-.*\.json$/.test(f)).sort()) Object.assign(BU, nk(J(`${Y}out/${L}/${f}`))); const noms = J(`${Y}out/${L}/noms.json`) || J(`${Y}zhu-gong/noms-${L}.json`) || {};
  if (!ALL) console.log(L, '界面真译文', UI.filter(k => real['zhu-ui'][norm(k)] !== undefined).length, '/', UI.length, '数据真译文', Object.keys(SHU).filter(k => (BU[norm(k)] ?? real['zhu-shu']?.[norm(k)]) !== undefined).length, '/', Object.keys(SHU).length, '名词表', Object.keys(noms).length);
  const F = (k, short) => { k = norm(k); const t = k.replace(/¦.*$/s, ''); if (!ALL) { const v = real['zhu-ui'][k] ?? BU[k] ?? W[L][k]; if (v !== undefined) return v; } if (/\|/.test(t)) return t.split('|').map(x => jia(x, L)).join('|');
    if (/<[^>]+>/.test(t)) return t.replace(/[^<>]+(?=<|$)/g, x => HAN.test(x) ? jia(x, L) : x); return jia(t, L); };
  const ui = {}; for (const k of UI) if (k !== '满上') ui[k] = F(k); for (const id in DEF) if (DEF[id].short && HAN.test(DEF[id].short)) ui[DEF[id].short] ??= SHU[DEF[id].short] ? undefined : DEF[id].en.split(' ').slice(0, 2).join(' ');
  const shu = {}; for (const k in SHU) shu[norm(k)] = !ALL && (real['zhu-shu']?.[norm(k)] ?? BU[norm(k)]) || (!ALL && (W[L][norm(k)] || EN[k])) || F(k); for (const k in BIAO) shu[norm(BIAO[k])] ??= !ALL && real['zhu-biao']?.[k] || F(BIAO[k]);
  for (const k in ui) if (ui[k] === undefined) delete ui[k];
  writeFileSync(`${Z}yu/${L}-ui.js`, `YU.add('${L}', ${JSON.stringify(ui)});\n`); writeFileSync(`${Z}yu/${L}-shu.js`, `YU.add('${L}', ${JSON.stringify(shu)});\nYU.noms('${L}', ${JSON.stringify(noms)});\n`);
  if (L === 'fr') { mkdirSync(Y + 'src/yu', { recursive: true }); writeFileSync(Y + 'src/yu/jia.js', `/* 假字典，只为试排版，不交 */\nYU.add('fr', ${JSON.stringify({ ...ui, ...shu })});\n`); }
  /* 八篇详细介绍 */
  const deep = (o, p) => typeof o === 'string' ? HAN.test(o) ? !ALL && real['zhu-jie']?.[p] || jia(o, L) : o : Array.isArray(o) ? o.map((x, i) => deep(x, p + '.' + i)) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, deep(v, p + '.' + k)])) : o;
  mkdirSync(`${Z}js/about/${L}`, { recursive: true }); for (const f of readdirSync(YC + 'js/about').filter(f => /^\d\d-.*\.js$/.test(f) && !/^00-/.test(f))) { const A = [], x = vm.createContext({ ABOUT: { add: (id, o) => A.push([id, o]), table() { } } }); x.window = x; vm.runInContext(readFileSync(YC + 'js/about/' + f, 'utf8'), x); writeFileSync(`${Z}js/about/${L}/${f}`, A.map(([id, o]) => `ABOUT.add(${JSON.stringify(id)}, ${JSON.stringify(deep(JSON.parse(JSON.stringify(o)), id))});\n`).join('')); }
  const n = { ...ui, ...shu }, { html, miss } = make(readFileSync(Y + 'src/index.html', 'utf8'), L, k => n[norm(k)]); writeFileSync(`${Z}${L}.html`, html); console.log(L, '界面', Object.keys(ui).length, '数据', Object.keys(shu).length, '网页上没译的', miss);
}

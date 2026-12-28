/* 把译文装成网页要的数据：node shu.mjs <fr|en> <副本目录> [--jia]
   读 out/<语言>/*.json，照中文那份数据的样子写出：
     yu/<l>-ui.js yu/<l>-shu.js（主站界面、酒谱） yu/<l>-hong.js（红酒页界面和小词）
     js/about/<l>/NN-x.js（八篇详细介绍）
     hong/data/<l>/list.js（名录整份） r.js（产区长文，只有译过的） t-<n>.js（酒的长介绍，只有译过的）
   没译到的列出来；--jia 就拿假字顶上（只试排版用）。 */
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'fs'; import { dirname } from 'path'; import { createHash } from 'crypto'; import { fileURLToPath } from 'url'; import { jia } from './ye.mjs'; import { duan } from './duan.mjs';
const Y = dirname(dirname(fileURLToPath(import.meta.url))) + '/', a_ = process.argv.slice(2), FAKE = a_.includes('--jia'), [L, OUT_] = a_.filter(x => !x.startsWith('--')), OUT = OUT_.replace(/\/?$/, '/'); if (!['fr', 'en'].includes(L)) throw Error('语言只有 fr en');
const HAN = /[\u3400-\u9fff]/, HAN2 = /[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/, J = f => existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null, NB = s => typeof s === 'string' ? s.replace(/~/g, '\u00a0') : s, norm = s => s.replace(/\u00a0/g, ' ');
const O = n => J(`${Y}out/${L}/${n}.json`) || {}, src = n => J(`${Y}zi/${n}.json`) || {}, lack = {}, no = (t, k) => { (lack[t] ??= []).push(k); };
/* 按钥匙取译文；补翻的那批（bu-*.json）盖在前头 */
const BU = {}; for (const f of existsSync(`${Y}out/${L}`) ? readdirSync(`${Y}out/${L}`) : []) if (/^bu-.*\.json$/.test(f)) Object.assign(BU, J(`${Y}out/${L}/${f}`));
const get = (t, d, k, zh) => { const v = BU[k] ?? d[k]; if (typeof v === 'string' && v) return NB(v); no(t, k); return FAKE && zh ? jia(zh, L) : undefined; };
const js = o => JSON.stringify(o).replace(/<\//g, '<\\/'), wr = (p, s) => { mkdirSync(dirname(OUT + p), { recursive: true }); writeFileSync(OUT + p, s); return s.length; };
/* ---------- 字典 ---------- */
const dic = (names, extra = {}) => { const o = {}; for (const n of names) { const d = O(n), s = src(n), keys = Array.isArray(s) ? s.map(x => x.k) : Object.keys(s); for (const k of keys) { const v = BU[k] ?? d[k]; if (v === k && HAN.test(k)) continue; /* 换语言那几个字本来就该各写各的 */ if (typeof v === 'string') o[norm(k)] = v; else { no(n, k); if (FAKE && HAN2.test(k)) o[norm(k)] = jia(k.replace(/¦.*$/s, ''), L); } } for (const k in d) if (!(norm(k) in o) && typeof d[k] === 'string' && !(d[k] === k && HAN.test(k))) o[norm(k)] = d[k]; } return Object.assign(o, extra); };
const biao = {}; { const s = src('zhu-biao'), d = O('zhu-biao'); for (const k in s) if (typeof d[k] === 'string') biao[norm(s[k])] = d[k]; }
wr(`yu/${L}-ui.js`, `YU.add(${js(L)}, ${js(dic(['zhu-ui-1', 'zhu-ui-2', 'zhu-ui-3', 'zhu-ui']))});\n`);
wr(`yu/${L}-shu.js`, `YU.add(${js(L)}, ${js({ ...biao, ...dic(['zhu-shu']) })});\nYU.noms(${js(L)}, ${js(O('noms'))});\n`);
const CH = J(Y + 'src/yu/hong-cheng.json') || {}; /* 城市外文名：底图里没带的才用得着 */
wr(`yu/${L}-hong.js`, `YU.add(${js(L)}, ${js({ ...Object.fromEntries(Object.entries(CH).map(([k, v]) => [k, v[L === 'fr' ? 1 : 0]])), ...dic(['hong-ci', 'hong-ci-bu']), ...dic(['hong-ui', 'hong-ui-he']), ...Object.fromEntries(Object.entries(BU).filter(([k]) => HAN.test(k)).map(([k, v]) => [norm(k), v])) })});\n`);
/* ---------- 八篇详细介绍 ---------- */
globalThis.window = globalThis; const run = f => new Function(readFileSync(f, 'utf8'))(); const deep = (t, d, o, p) => typeof o === 'string' ? HAN2.test(o) ? get(t, d, p, o) ?? o : o : Array.isArray(o) ? o.map((x, i) => deep(t, d, x, p + '.' + i)) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, deep(t, d, v, p + '.' + k)])) : o;
{ const d = O('zhu-jie'), D = OUT + 'js/about/'; for (const f of readdirSync(D).filter(f => /^\d\d-.*\.js$/.test(f) && !/^00-/.test(f)).sort()) { const A = []; globalThis.ABOUT = { add: (id, o) => A.push([id, o]), table: () => { } }; run(D + f); wr(`js/about/${L}/${f}`, A.map(([id, o]) => `ABOUT.add(${js(id)}, ${js(deep('zhu-jie', d, o, id))});\n`).join('')); } }
/* ---------- 红酒 ---------- */
const P = OUT + 'hong/data/'; run(P + 'list.js'); const H = globalThis.HONG, ming = O('hong-ming'), qu = Object.assign({}, ...[1, 2, 3].map(i => O('hong-qu-' + i))), jiu = Object.assign({}, ...[1, 2, 3].map(i => O('hong-jiu-' + i))), nian = O('hong-nian'), cai = O('hong-cai'), ci = { ...O('hong-ci'), ...O('hong-ci-bu') }, lei = O('hong-lei');
/* 原文名里夹着别的字母的（希腊、格鲁吉亚、俄文），挑拉丁字母那一种 */
const latin = s => { const p = s.split(/\s*\/\s*/), l = p.filter(x => !/[\u0370-\u03ff\u0400-\u04ff\u10a0-\u10ff\u1c90-\u1cbf\u0530-\u058f\u0590-\u05ff\u0600-\u06ff\u3040-\u30ff\u3400-\u9fff]/.test(x)); return (l.length ? l : p).join(' / '); };
/* 四款原文名里带着中文说明的 */
const XI = { '窖藏五年': { fr: '5 ans de cave', en: '5 years in cellar' }, '澳意系列': { fr: 'série Aoyi', en: 'Aoyi range' }, '澳金系列': { fr: 'série Aojin', en: 'Aojin range' } }, nameOf = n => n.replace(/（([^）]+)）/g, (_, x) => { if (!XI[x] && HAN.test(x)) no('酒名', x); return ` (${XI[x] ? XI[x][L] : x})`; });
/* 柜子上的短名：Château → Ch.，长的先去掉颜色和级别，再按整个词截 */
const short = (n, m) => { let s = n.replace(/\s*\([^)]*\)/g, '').replace(/\bChâteau\b/g, 'Ch.').replace(/\bDomaine\b/g, 'Dom.'); const cutTo = 30, step = [[/\s+(Rouge|Rosso|Red|Tinto|Negre|Rot)$/, ''], [/\s+Monopole$/, ''], [/\s+(Grand Cru|Premier Cru|1er Cru)( Classé)?$/, ''], [/\bCabernet Sauvignon\b/, 'Cabernet'], [/\s+(Vieilles Vignes)$/, ' V.V.'], [/^(Bodegas?|Viña|Weingut|Tenuta|Azienda Agricola|Casa|Fattoria|Celler( de)?|Quinta d[aoe]s?)\s+/, ''], [/\s+(Vineyards?|Winery|Estate|Family)\b/, '']]; for (const [a, b] of step) { if (s.length <= cutTo) break; s = s.replace(a, b); } if (s.length > cutTo) { const w = s.split(' '); s = ''; for (const x of w) { if ((s + ' ' + x).trim().length > cutTo - 1) break; s = (s + ' ' + x).trim(); } s = s.replace(/[\s,–-]+(de|du|des|la|le|les|di|del|della|dei|delle|d’|do|da|dos|the|of|et|and|&|y|e)?$/i, '') + '…'; } return s; };
const han2 = s => typeof s === 'string' ? s.replace(/\s*（([^）]*)）/g, ' ($1)') : s; /* 全角括号换成半角 */
const vOf = (t, s) => s === undefined || !HAN2.test(s) ? s : get(t, ci, s, s) ?? s;
const M = JSON.parse(JSON.stringify({ ...H, say: undefined, rsay: undefined }));
M.regions = H.regions.map(r => { const o = { ...r, zh: NB(ming[r.id]) || latin(r.name) }; for (const k of ['one', 'known']) if (r[k]) { const v = get('hong-qu', qu, r.id + '.' + k, r[k]); if (v) o[k] = v; } const al = (r.aka || []).filter(x => !HAN.test(x)); if (r.name !== o.zh && !HAN.test(r.name)) al.push(r.name); if (al.length) o.aka = al; else delete o.aka; return o; });
const SN = duan(H), R0 = new Map(H.regions.map(r => [r.id, r])), landOf = id => { let r = R0.get(id); while (r && r.parent) r = R0.get(r.parent); return r && r.id; }; /* 短名字不撞名；中国酒把中文名留着画酒标 */
M.wines = H.wines.map(w => { const n = nameOf(w.name), o = { ...w, zh: n, name: n, short: han2(SN.get(w.id)) || short(n, w.maker), ...(landOf(w.reg) === 'cn' ? { han: w.zh } : {}), maker: han2(w.maker), mz: han2(w.maker) }; const al = (w.aka || []).filter(x => !HAN.test(x)); if (al.length) o.aka = al; else delete o.aka; const v = get('hong-jiu', jiu, w.id, w.one); if (v) o.one = v; if (w.pctv) o.pctv = vOf('hong-ci', w.pctv); if (w.winb) o.winb = vOf('hong-ci', w.winb); if (w.fd) { o.fz = w.fd; o.fd = w.fd.split('|').map(x => get('hong-cai', cai, x, x) ?? x).join('|'); } return o; });
for (const g in H.grapes) { const o = { ...H.grapes[g] }; o.zh = NB(ming['g:' + g]) || latin(o.name); const al = (o.aka || []).filter(x => !HAN.test(x)); if (al.length) o.aka = al; else delete o.aka; M.grapes[g] = o; }
M.serve = Object.fromEntries(Object.entries(H.serve).map(([t, s]) => [t, Object.fromEntries(Object.entries(s).map(([k, v]) => [k, vOf('hong-ci', v)]))]));
{ const zhR = new Map(M.regions.map(r => [r.id, r.zh])); M.vint = Object.fromEntries(Object.entries(H.vint).map(([id, v]) => [id, v.y ? { ...v, zh: v.zh && v.zh !== (R0.get(id) || {}).zh && NB(ci[v.zh]) || zhR.get(id) || v.zh, y: Object.fromEntries(Object.entries(v.y).map(([y, a]) => [y, a[1] ? [a[0], get('hong-nian', nian, id + '.' + y, a[1]) ?? a[1], ...a.slice(2)] : a])) } : v])); }
if (H.fake) M.fake = (function f(o) { return typeof o === 'string' ? vOf('hong-ci', o) : Array.isArray(o) ? o.map(f) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, f(v)])) : o; })(H.fake);
M.lei = {}; for (const t in H.types) { const v = lei[t]; if (Array.isArray(v) && v.length) M.lei[t] = v.map(NB); else { no('hong-lei', t); if (FAKE) M.lei[t] = ['Côte de bœuf', 'Gigot d’agneau', 'Comté affiné', 'Magret de canard']; } }
/* 哪些款、哪些产区有外文长文 */
const SAY = {}, RS = {}, SF = {}; H.rsay = o => Object.assign(RS, o); run(P + 'r.js'); for (const f of readdirSync(P).filter(f => /^t-\d+\.js$/.test(f))) { H.say = o => { for (const id in o) { SAY[id] = o[id]; SF[id] = f; } }; run(P + f); }
const long = Object.assign({}, O('hong-chang-1'), O('hong-chang-2')), pick = Array.isArray(src('pick')) ? src('pick') : [], pickR = Array.isArray(src('pick-qu')) ? src('pick-qu') : [], rl = O('hong-quchang'), done = o => Object.keys(o).length > 0;
const haveW = pick.filter(id => SAY[id] && (FAKE || Object.keys(long).some(k => k.startsWith(id + '.')))), haveR = pickR.filter(id => RS[id] && (FAKE || Object.keys(rl).some(k => k.startsWith(id + '.')))); M.yi = { w: haveW, r: haveR, rz: Object.keys(RS).filter(id => !haveR.includes(id)) };
M.has = { ...M.has, rz: M.yi.rz, tn: [...new Set(haveW.map(id => +SF[id].match(/\d+/)[0]))].sort((a, b) => a - b) }; /* 哪几份长介绍有译本，对账用 */
M.ver = createHash('md5').update(JSON.stringify([M, long, rl])).digest('hex').slice(0, 7); /* 外文这份自己的版本号：只改译文也会变 */
wr(`hong/data/${L}/list.js`, `window.HONG = ${js(M)};\n`); wr(`hong/data/${L}/r.js`, `HONG.rsay(${js(Object.fromEntries(haveR.map(id => [id, deep('hong-quchang', rl, RS[id], id)])))});\n`);
for (const f of readdirSync(P).filter(f => /^t-\d+\.js$/.test(f))) { const ids = haveW.filter(id => SF[id] === f); if (!ids.length) continue; wr(`hong/data/${L}/${f}`, `HONG.say(${js(Object.fromEntries(ids.map(id => { const s = SAY[id], o = { ...deep('hong-chang', long, Object.fromEntries(Object.entries(s).filter(([k]) => !['one', 'ps', 'rel'].includes(k))), id), ...(s.ps ? { ps: s.ps } : {}), ...(s.rel ? { rel: s.rel } : {}) }; const w = M.wines.find(w => w.id === id); if (s.one) o.one = w.one; return [id, o]; })))});\n`); }
/* ---------- 看看还剩多少中文 ---------- */
const left = {}, scan = (o, p) => { if (typeof o === 'string') { if (HAN.test(o)) (left[p.replace(/\.\d+/g, '.#')] ??= new Set()).add(o); } else if (o && typeof o === 'object') for (const k in o) scan(o[k], p + (Array.isArray(o) ? '.0' : '.' + k)); };
M.regions.forEach(r => scan(r, 'regions')); M.wines.forEach(w => scan(w, 'wines')); for (const k of ['serve', 'vint', 'grapes', 'fake', 'lei']) scan(Object.values(M[k] || {}), k);
console.log(L, '没译到：', Object.entries(lack).map(([k, v]) => `${k} ${v.length}`).join('，') || '没有'); console.log('还有中文的格子（tier cls lcls kw ranks now dom fz 本来就该是中文）：', Object.entries(left).map(([k, v]) => `${k} ${v.size}`).join('，'));
console.log('有外文长介绍的酒', haveW.length, '款，产区', haveR.length, '处'); writeFileSync(`${Y}out/${L}/缺.json`, JSON.stringify(lack, null, 1));

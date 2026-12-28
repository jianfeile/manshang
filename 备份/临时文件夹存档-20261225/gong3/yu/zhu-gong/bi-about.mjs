const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../..'), _CAO = _lu('../../..');
/* 对照：原来的 about.js 和改过的 about.js，中文页下每样原料拼出来的整页字一不一样。node bi-about.mjs [外文语言]
   给了语言就不比，只看外文页跑不跑得动、还剩哪些没译的钥匙 */
import { readFileSync, readdirSync } from 'fs'; import vm from 'vm';
const YC = (_BAO + '/bot/dev/out/yc/js/'), SRC = (_CAO + '/gong3/yu/src/js/'), L = process.argv[2];
function boot(about, yu, lang = 'zh-CN') {
  const w = { console, document: { documentElement: { lang }, createElement: () => ({ getContext: () => null, style: {} }) }, addEventListener() { }, navigator: {}, location: { search: '', hash: '' }, performance, localStorage: { getItem: () => null, setItem() { } } }; w.window = w; w.self = w; w.SpeechSynthesisUtterance = function () { }; w.speechSynthesis = { getVoices: () => [] };
  const c = vm.createContext(w), run = f => vm.runInContext(readFileSync(f, 'utf8'), c, { filename: f });
  if (yu) run(SRC + 'yu.js'); for (const f of ['glass', 'bottle', 'b/s1', 'b/bs1', 'b/bs2', 'b/lq1', 'b/lq2', 'b/wn', 'b/sf', 'b/jc', 'b/sy1', 'b/sy2', 'data', 'masters']) run(YC + f + '.js');
  if (yu && lang !== 'zh-CN') { try { run((_CAO + '/gong3/yu/src/yu/jia.js')); } catch (e) { console.log('没有假字典', e.message); } }
  run(about); for (const f of readdirSync(YC + 'about').sort()) if (f.endsWith('.js')) run(YC + 'about/' + f); return w;
}
function pages(w) {
  const A = w.ABOUT, D = w.DATA, o = {}, U = [{ id: 'negroni', zh: w.DATA.DRINKS[0].zh, say: '一句', lack: 2, amt: '30 ml', ml: 30 }, { id: 'x2', zh: '第二杯', say: '', lack: 0, amt: '10 ml', ml: 10 }, { id: 'x3', zh: '丙', lack: -1, amt: '1', ml: 0 }, { id: 'x4', zh: '丁', lack: 1, amt: '1', ml: 5 }, { id: 'x5', zh: '戊', lack: 1, amt: '1', ml: 5 }, { id: 'x6', zh: '己', lack: 1, amt: '1', ml: 5 }];
  const list = [...Object.values(D.ING), { ...D.ING.gin, id: 'c1', zh: '我加的', cat: '自己加的', sub: '' }, { id: 'mint', zh: '薄荷', fresh: 1, sub: '罗勒', abv: 0, sugar: 0, acid: 0, bitter: 0, density: 1, color: '#33aa44', cat: '' }], now = Date.now();
  for (const g of list) {
    const opts = [{ used: [] }, { used: U, brand: 1, opened: now - 864e5 * 3, left: .5, top: { id: 'negroni', zh: w.DATA.DRINKS[0].zh, ml: 30 }, pal: ['lime', 3, 7] }, { used: U.slice(0, 1), flat: 1, brand: 1, opened: now }, { used: U.slice(1, 3), opened: now - 864e5 * 500, left: .005 }, { used: U, opened: now - 864e5 * 200, left: .3 }];
    opts.forEach((x, i) => { const p = A.page(g, x); o[g.id + '/' + i] = JSON.stringify(p); });
    if (w.ABOUT.TX ? 0 : 0) ; const T = A.T || A.TX, d = T[g.id]; if (d) { for (const [n, t] of [[0, now], [1, now - 864e5], [2, now - 864e5 * 20], [3, now - 864e5 * 700], [4, now + 0]]) o[g.id + '/开' + n] = A.opened(d, t); if (d.ml) for (const k of [1, .9, .7, .5, .3, .05, .001]) { o[g.id + '/剩' + k] = A.left(g.id, k, U); o[g.id + '/家' + k] = A.mine(g.id, now - 864e5 * 2, k) + '|' + A.mine(g.id, 0, k) + '|' + A.mine(g.id, now, k); } }
  }
  const mk = (abv, sugar, acid, bitter, gg) => ({ abv, sugar, acid, bitter, g: gg }), dr = D.DRINKS[0], P = [mk(20, 10, 1, 2, 20), mk(20, 10, .02, 2, 20), mk(35, 2, .5, 1, 9), mk(8, 20, 1, 0, 5), mk(21, 10.5, 1.02, 2.1, 21), mk(0, 30, 2, 0, 0), mk(26, .5, .9, 1.4, 14)];
  P.forEach((a, i) => P.forEach((b, j) => { o['拿' + i + j] = A.without(D.ING.gin, dr, a, b); o['换' + i + j] = A.swapped(D.ING.gin, D.ING.rum, dr, a, b); }));
  for (const n of [-1, 0, 1, 3]) o['缺' + n] = A.lack(n); o.serif = A.serif(); o.avoid = JSON.stringify(A.AVOID); return o;
}
if (!L) {
  const a = pages(boot(YC + 'about.js', false)), b = pages(boot(SRC + 'about.js', true)); let bad = 0; const ks = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const k of ks) if (a[k] !== b[k]) { if (bad++ < 8) { let i = 0; while (a[k][i] === b[k][i]) i++; console.log('不一样', k, '\n  原', a[k].slice(Math.max(0, i - 40), i + 80), '\n  新', b[k].slice(Math.max(0, i - 40), i + 80)); } }
  console.log('比了', ks.size, '份，字数', Object.values(a).join('').length, '，不一样的', bad);
} else {
  const w = boot(SRC + 'about.js', true, L), p = pages(w), t = Object.values(p).join('\n').replace(/<[^>]*aria-hidden[^>]*>/g, ''); console.log('外文', L, Object.keys(p).length, '份'); const miss = [...w.YU.miss]; console.log('没译的', miss.length); console.log(miss.filter(k => !/名词表/.test(k)).slice(0, 400).join('\n').slice(0, 9000)); if (process.argv[3]) console.log(p[process.argv[3]]);
}

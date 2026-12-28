// 98 杯里用到 15 瓶的步骤；按 app.js:131–138 的 stepsOf 源码原样取出来跑
import { load, NEW, IDS, ROOT } from './lib.mjs';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const c = load(NEW), app = readFileSync(ROOT + '/bot/js/app.js', 'utf8').split('\n');
const i0 = app.findIndex(l => l.startsWith('  function stepsOf(d) {')), i1 = app.findIndex((l, i) => i > i0 && l === '  }');
const BITl = app.find(l => l.includes('const BIT = new Set(['));
const ingOf = `const ingOf = (d, id) => DATA.ING[id] || (d.own && d.own[id]) || DATA.ING.soda, iceSize = d => d.big ? 2.35 : d.crushed ? .78 : 1.45;`;
c.__steps = vm.runInContext(`(() => { const { ING, DRINKS } = DATA; ${ingOf} ${BITl.replace(/\/\*.*\*\//, '')} ${app.slice(i0, i1 + 1).join('\n')} return stepsOf; })()`, c);
const D = c.DATA.DRINKS, S = new Set(IDS), use = {}, rows = [];
for (const d of D) { const st = c.__steps(d); st.forEach((s, i) => { if (s.i && S.has(s.i.id)) { rows.push({ d: d.id, zh: d.zh, by: d.by || '', how: d.how, glass: d.glass, n: i + 1, of: st.length, t: s.t, on: s.on, tag: s.i.tag || '', ml: s.ml, say: s.i.say || '', soft: s.soft, id: s.i.id, dn: s.i.n }); } }); }
export { rows, c };
if (process.argv[1].endsWith('t5-steps.mjs')) {
  console.log('总步数', rows.length, ' 类型', JSON.stringify(rows.reduce((a, r) => (a[r.t] = (a[r.t] || 0) + 1, a), {})), ' 在哪个杯', JSON.stringify(rows.reduce((a, r) => (a[r.on] = (a[r.on] || 0) + 1, a), {})), ' 标签', JSON.stringify(rows.reduce((a, r) => (a[r.tag || '无'] = (a[r.tag || '无'] || 0) + 1, a), {})), ' 手法', JSON.stringify(rows.reduce((a, r) => (a[r.how] = (a[r.how] || 0) + 1, a), {})));
  for (const id of IDS) console.log(id.padEnd(11), rows.filter(r => r.id === id).map(r => `${r.d} ${r.n}/${r.of} ${r.t}${r.soft ? '(慢铺)' : ''} ${r.ml}ml ${r.on}/${r.on === 'work' ? 'beaker' : r.glass}${r.tag ? ' #' + r.tag : ''}${r.say ? ' 说:' + r.say : ''}`).join(' ; '));
  // 配方里出现但没有变成步骤的（比如润杯、装饰）
  for (const d of D) for (const i of d.items) if (S.has(i.id) && !rows.some(r => r.d === d.id && r.id === i.id)) console.log('配方里有但没有步骤：', d.id, i.id);
  // 98 杯里每样被用到的杯数
  console.log('全部步骤类型', JSON.stringify(D.flatMap(d => c.__steps(d)).reduce((a, s) => (a[s.t] = (a[s.t] || 0) + 1, a), {})));
  console.log('苦精一类 BIT：', BITl.match(/\[(.*?)\]/)[1]);
}

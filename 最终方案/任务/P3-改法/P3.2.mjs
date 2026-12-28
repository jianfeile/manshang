/* P3.2 页签改成栏目表驱动（样子和点法都不变） */
const A = "js/app.js";
export default [
  [A, `v = v === 'M' ? 'M' : 'A';`,
    `v = typeof v === 'string' && col(v) ? v : 'A';`],
  [A, `if (tab === 'M') return masterWall(); if (tab === 'B' && !dead) return shelfWall(); const can =`,
    `const c = col(tab), u = c.gl && dead ? col('A') : c; u.draw(L, q);
  }
  function drawA(L, q) {
    const can =`],
  [A, `let tab = 'A', kind = '', who = '';`, { 后面加: [`const COLS = [{ id: 'A', btn: 'tabA', box: 'forA', draw: drawA, tap: 'peek' }, { id: 'M', btn: 'tabM', box: 'forM', draw: masterWall, tap: 'peek' }, { id: 'B', btn: 'tabB', box: 'forB', draw: shelfWall, tap: 'flip', hold: true, gl: true }], col = id => COLS.find(c => c.id === id);`] }],
  [A, `if (tab === v) return; tab = v; for (const k of ['A', 'M', 'B']) { $('tab' + k).setAttribute('aria-pressed', v === k); $('for' + k).hidden = v !== k; }`,
    `if (tab === v || !col(v)) return; tab = v; for (const c of COLS) { $(c.btn).setAttribute('aria-pressed', v === c.id); $(c.box).hidden = v !== c.id; }`],
  [A, `const d = it.d || bottleCard(it.g); kBtns(it);`,
    `const d = it.card ? it.card() : it.d || bottleCard(it.g), plain = !!(it.card || it.g); kBtns(it);`],
  [A, `$('kBy').textContent = it.g ? d.by :`,
    `$('kBy').textContent = plain ? d.by :`],
  [A, `$('kFacts').textContent = it.g ? d.facts :`,
    `$('kFacts').textContent = plain ? d.facts :`],
  [A, `const kBtns = it => { const g = it.g;`,
    `const kBtns = it => { if (it.acts) { const a = it.acts(); $('kGo').textContent = a.go.text; $('kGo').classList.toggle('has', !!a.go.has); $('kRec').hidden = !a.rec; if (a.rec) $('kRec').textContent = a.rec.text; return; } const g = it.g;`],
  [A, `const it = WALL.at(pi); if (it.d) return open('mix-' + it.d.id);`,
    `const it = WALL.at(pi); if (it.acts) { it.acts().go.run(it); return kBtns(it); } if (it.d) return open('mix-' + it.d.id);`],
  [A, `const it = WALL.at(pi); if (it.d) return recipe(it.d);`,
    `const it = WALL.at(pi); if (it.acts) { const a = it.acts(); return a.rec && a.rec.run(it); } if (it.d) return recipe(it.d);`],
  /* 两种：介绍页写进网站以前，酒柜里点一下是点亮；写进去以后，点一下是看介绍，除非把小开关拨回去（tapOwn） */
  [A, [`if (dead) return recipe(find(b.dataset.id)); tab === 'B' ? flip(b.dataset.id, b) : peekAt(+b.dataset.n);`,
    `if (dead) return recipe(find(b.dataset.id)); tab === 'B' && tapOwn ? flip(b.dataset.id, b) : peekAt(+b.dataset.n);`],
    [`const c = col(tab); if (dead) return c.open ? c.open(b.dataset.id) : recipe(find(b.dataset.id)); c.tap === 'flip' ? flip(b.dataset.id, b) : peekAt(+b.dataset.n);`,
    `const c = col(tab); if (dead) return c.open ? c.open(b.dataset.id) : recipe(find(b.dataset.id)); c.tap === 'flip' && tapOwn ? flip(b.dataset.id, b) : peekAt(+b.dataset.n);`]],
  [A, `if (!b || dead || tab !== 'B' || e.button) return;`,
    `if (!b || dead || !col(tab).hold || e.button) return;`],
  [A, `if (!b || dead || tab !== 'B') return;`,
    `if (!b || dead || !col(tab).hold) return;`],
  [A, `e.shiftKey && tab === 'B' && !dead`,
    `e.shiftKey && col(tab).hold && !dead`],
  /* 新栏目的格子自带卡片（card），不当原料看：底下不拼原料的长介绍。卡片里给了 more（一段 HTML）就放在下面往下翻着看 */
  [A, `pk.classList.toggle('long', !!it.g);`,
    `pk.classList.toggle('long', !!(it.card ? d.more : it.g));`, '介绍页'],
  [A, `sipOff(); dotOff(); const g = it.g, stay =`,
    `sipOff(); dotOff(); const g = it.card ? null : it.g, stay =`, '介绍页'],
  [A, `if (!g) { $('kMore').innerHTML = ''; return; }`,
    `if (!g) { $('kMore').innerHTML = it.card && it.card().more || ''; kRoll.scrollTop = 0; return; }`, '介绍页'],
  [A, `nearest, vec });`,
    `nearest, vec, cols: COLS, setTab });`],
  [A, `mode: () => mode }))`,
    `mode: () => mode, tab: () => tab }))`],
];

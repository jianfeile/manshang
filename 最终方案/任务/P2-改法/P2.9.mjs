/* P2.9 键盘和读屏 */
const A = 'js/app.js';
export default [
  [A, `    s.scrollLeft = s.scrollTop = 0; $('fAll').textContent = \`全部 \${L.length}\`;
  }
`, `    s.scrollLeft = s.scrollTop = 0; $('fAll').textContent = \`全部 \${L.length}\`; $('fAll').setAttribute('aria-label', \`全部 \${L.length} 样，打开原料表\`); stops($('fCat')); stops(s);
  }
  /* 一组按钮只占一个 Tab 位：选中的那个，没有选中的就是第一个 */
  const stops = box => { const L = [...box.children], on = L.find(x => x.getAttribute('aria-selected') === 'true') || L[0]; for (const x of L) x.tabIndex = x === on ? 0 : -1; };
  /* 方向键在一组按钮里挪：左右一个，上下一行，Home、End 到头尾。go 决定挪过去以后只移焦点，还是当场选中 */
  const rove = (box, go) => box.addEventListener('keydown', e => {
    const L = [...box.children], i = L.indexOf(e.target); if (i < 0 || e.ctrlKey || e.metaKey || e.altKey) return;
    const n = L.filter(x => x.offsetTop === L[0].offsetTop).length, j = { ArrowLeft: i - 1, ArrowRight: i + 1, ArrowUp: i - n, ArrowDown: i + n, Home: 0, End: L.length - 1 }[e.key]; if (j === undefined) return;
    e.preventDefault(); if (L[j]) go(L[j], box);
  });
  const inView = (s, b) => { const r = s.getBoundingClientRect(), q = b.getBoundingClientRect(), [t, p] = (s.id === 'shelf' && { p: [14, 62], d: [14, 26] }[root.dataset.lay]) || [0, 0]; s.scrollTop += Math.min(0, q.top - r.top - t) + Math.max(0, q.bottom - r.bottom + p); s.scrollLeft += Math.min(0, q.left - r.left) + Math.max(0, q.right - r.right); };
  const hop = (b, box) => { for (const x of box.children) x.tabIndex = x === b ? 0 : -1; b.focus({ preventScroll: true }); inView(box, b); };
  rove($('fCat'), b => b.click()); rove($('shelf'), hop);
  $('shelf').addEventListener('scroll', e => e.target.classList.toggle('up', e.target.scrollTop > 2), { passive: true });
  /* 回车、读屏的“激活”、语音控制只发一个 click，没有按下和松开：当成按住 0.9 秒，掉冰、滴苦精这类当成点一下 */
  for (const i of ['hold', 'fHold']) $(i).addEventListener('click', e => { if (e.detail || holding || !cur) return; hold(true); ckT = setTimeout(() => hold(false), ['ice', 'dash', 'muddle', 'garnish'].includes(cur.t) ? 90 : 900); });
`],
  [A, `fCat = b.dataset.c; shelf(); $('fCat').querySelector('[aria-selected=true]').focus({ preventScroll: true }); };`, `fCat = b.dataset.c; shelf(); hop($('fCat').querySelector('[aria-selected=true]'), $('fCat')); };`],
  [A, `else for (const x of $('shelf').children) x.setAttribute('aria-selected', x.dataset.i === g.id); SND.unlock();`, `else { for (const x of $('shelf').children) x.setAttribute('aria-selected', x.dataset.i === g.id); stops($('shelf')); } $('say').textContent = '拿起' + g.zh; SND.unlock();`],
  [A, `L.scrollTop = 0; const b = L.querySelector('[aria-selected=true]'); if (b) L.scrollTop = b.offsetTop - L.offsetTop - 60; };`, `L.scrollTop = 0; const b = L.querySelector('[aria-selected=true]'); if (b) L.scrollTop = b.offsetTop - L.offsetTop - 60; stops(T); stops(L); };`],
  [A, `dlg.close(); take(ing(b.dataset.i), true); }; draw();`, `dlg.close(); take(ing(b.dataset.i), true); }; rove(T, b => b.click()); rove(L, hop); draw();`],
  [A, `let kb = false; addEventListener('keydown', () => kb = true, true); addEventListener('pointerdown', () => kb = false, true);`, `let kb = false; addEventListener('keydown', () => kb = true, true); addEventListener('pointerdown', () => kb = false, true);
  /* fk：焦点是不是用键盘、读屏挪过去的。鼠标和手指点过的按钮也会留着焦点，那种不算，空格照样倒酒、回车照样跳过。
     只认在吧台里按的那几个挪焦点的键：点开“调好了”、在弹层里打字或按 Tab、按 Esc 关掉，焦点会自己回到“调好了”上，那也不算 */
  let ptr = false, fk = true; addEventListener('pointerdown', () => ptr = true, true); addEventListener('keydown', e => { if (!$('dlg').open && /^(Tab|Arrow|Home|End)/.test(e.key)) ptr = false; }, true); addEventListener('focusin', () => fk = !ptr, true);`],
  [A, `if (kb && document.activeElement === document.body) $('hold').focus({ preventScroll: true });`, `if (kb && document.activeElement === document.body) $('stage').focus({ preventScroll: true });`],
  [A, `if (e.code === 'Space') { const btn = e.target.closest`, `if (e.code === 'Space') { if (mode === 'home' || $('dlg').open) return hold(false); const btn = (fk || !cur) && e.target.closest`],
  /* 按着回车离开吧台，系统连发的回车不要接着把首页居中的那杯打开 */
  [A, `if (e.key === 'Enter' && e.target === strip) open(`, `if (e.key === 'Enter' && !e.repeat && e.target === strip) open(`],
  [A, `did.shake = did.stir = did.fizz = 0; } stat(true);`, `did.shake = did.stir = did.fizz = 0; } stat(true);
    if (t !== 'glass') $('say').textContent = { ice: \`杯里 \${serve.ice.length} 块冰\`, stir: \`搅了 \${did.stir} 次\`, shake: \`摇了 \${did.shake} 次\`, undo: \`撤回了，杯里 \${Math.round(serve.liq.vol)} 毫升，\${serve.ice.length} 块冰\`, clear: '倒掉了，杯子空了' }[t];`],
  [A, `if (e.key === 'Escape') return $('bBack').click(); const btn = e.target.closest`, `if (e.key === 'Escape') return $('bBack').click(); if (e.repeat && (e.code === 'Space' || e.key === 'Enter')) return e.preventDefault(); if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && /^z$/i.test(e.key) && cur && cur.t === 'free') { e.preventDefault(); if (!holding && !e.repeat) $('fUndo').click(); return; } const btn = (fk || !cur) && e.target.closest`],
];

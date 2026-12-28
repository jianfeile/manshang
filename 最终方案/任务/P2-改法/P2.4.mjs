/* P2.4 按住时的样子 */
const A = 'js/app.js', C = 'css/style.css';
export default [
  [C, `@media(max-width:359px){html[data-lay=p] #shelf button{font-size:12px}}
`, `/* 按住倒酒：主按钮以外都不接手指；手机上再淡下去，左带换成读数 */
#bar.held :is(#free,#panel) :is(button,#shelf,#fCat):not(.main){pointer-events:none}
html[data-lay=p] #bar :is(#fShelf,#fCat,.tools,#fRead,#fDone,#fUndo,#auto,#skip,#motion){transition:opacity .15s}
html[data-lay=p] #bar.dim :is(#fShelf,#fCat,#fDone,#fUndo,#auto,#skip,#motion){opacity:.35}
html[data-lay=p] #fRead{display:block;position:absolute;left:0;width:calc(var(--xl) + 8px);top:calc((var(--rim) + 100% - 132px - var(--b))/2 - 40px);font-size:40px;text-align:center;color:var(--acc);pointer-events:none;opacity:0}
html[data-lay=p] #fRead.w{font-size:30px;line-height:40px}
html[data-lay=p] #fRead small{display:block;margin:6px 0 0;font:400 12px/16px var(--body);color:var(--soft);white-space:normal;overflow-wrap:anywhere}
html[data-lay=p] #bar.live .tools{opacity:0}
html[data-lay=p] #bar.live #fRead{opacity:1}
@media(max-width:359px){html[data-lay=p] #shelf button{font-size:12px}}
`],
  [A, `  function hold(on) {
    if (on === holding) return; holding = on; $('hold').classList.toggle('down', on); if (!cur) return; if (cur.t === 'free') { on ? snapFree() : undo.length`, `  let dimT = 0, coolT = 0, ckT = 0; // 按稳了 0.2 秒才变淡，点一下不闪；手指抬起后 0.3 秒内碰到别的按钮不算数（鼠标、空格不管）
  function hold(on) {
    clearTimeout(ckT); if (on === holding) return; holding = on; for (const i of ['hold', 'fHold']) $(i).classList.toggle('down', on);
    { const c = $('bar').classList; clearTimeout(dimT); if (on) { const k = kb; c.add('held'); dimT = setTimeout(() => { c.add('live'); k || c.add('dim'); }, 200); } else c.remove('held', 'live', 'dim'); }
    if (!cur) return; if (on) cur.v1 = vessel().liq.vol; else sayPour(); if (cur.t === 'free') { on ? snapFree() : undo.length`],
  [A, `  function tap() {
    if (!cur) return; const v = vessel();`, `  $('bar').addEventListener('click', e => { if (e.isTrusted && !kb && performance.now() < coolT && !e.target.closest('.main')) { e.stopPropagation(); e.preventDefault(); } }, true);
  /* 松手时给读屏念一句倒了多少。倒准了、倒多了另有提示，不重复 */
  function sayPour() {
    const g = cur.g; if (cur.t === 'free') { if (serve.liq.vol - cur.v1 > .5) $('say').textContent = \`\${g.zh} \${Math.round(serve.liq.parts[g.id] || 0)} 毫升，杯里共 \${Math.round(serve.liq.vol)} 毫升\`; }
    else if (cur.t === 'pour' && cur.done > 0 && cur.ml - cur.done > Math.max(2.5, cur.ml * .1)) $('say').textContent = \`倒了 \${Math.round(cur.done)} 毫升，还差 \${Math.round(cur.ml - cur.done)} 毫升\`;
  }
  function tap() {
    if (!cur) return; const v = vessel();`],
  [A, `if (cur) cur.drag = 0; SH.drag = false; hold(false); };`, `if (cur) cur.drag = 0; SH.drag = false; hold(false); if (e.pointerType !== 'mouse') coolT = performance.now() + 300; };`],
  [A, `  let stT = 0; function stat(now) {
    if (!now && E.time < stT) return;`, `  /* 自由调的读数：手里这瓶在杯里一共有多少。每一帧都看，数字变了才写 */
  function reads() { const lay = root.dataset.lay, g = cur.g, n = Math.round(serve.liq.parts[g.id] || 0); if (!lay) return; put('fRead', lay === 'p' ? \`\${n}<small>ml<br>\${brkName(g)}</small>\` : \`\${n}<small>ml　\${esc(g.zh)}</small>\`); $('fRead').classList.toggle('w', n > 99); }
  let stT = 0; function stat(now) {
    reads(); if (!now && E.time < stT) return;`],
];

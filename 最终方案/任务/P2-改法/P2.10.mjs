/* P2.10 离开再回来，这杯还在 */
const A = 'js/app.js';
export default [
  [A, `  function startFree() {
    enter(); autoOn = false;`, `  /* 离开自由调时，把这一杯连同能撤回的几步一起留着；存进酒单的那杯、空杯不留 */
  let kept = null, saved = false; const stash = () => { if (!cur || cur.t !== 'free') return; kept = !saved && serve && (serve.liq.vol > 1 || serve.ice.length) ? { serve, undo, did: { ...did }, g: cur.g } : null; saved = false; if (kept) serve = null; };
  function startFree() {
    enter(); stash(); const k = kept; kept = null; autoOn = false;`],
  [A, `undo = []; did.shake = did.stir = did.fizz = 0; dump(serve); dump(work); serve = new E.Cup(GL[glassI]); serve.mudT = 0; work = null; tilt = 0;`, `if (!k) for (const u of undo) dump(u.cup); undo = k ? k.undo : []; Object.assign(did, k ? k.did : { shake: 0, stir: 0, fizz: 0 }); dump(serve); dump(work); serve = k ? k.serve : new E.Cup(GL[glassI]); serve.mudT = 0; work = null; tilt = 0;`],
  /* 搅、摇点了 1.5 秒以后才真的混匀，这中间离开的话杯子已经挪到 kept 里了 */
  [A, `setTimeout(() => { if (serve.liq === l) l.homogenize(); }, 1500)`, `setTimeout(() => { if ((serve && serve.liq === l) || (kept && kept.serve.liq === l)) l.homogenize(); }, 1500)`],
  [A, `cur = { t: 'free', on: 'serve', g: ING.gin,`, `cur = { t: 'free', on: 'serve', g: k ? k.g : ING.gin,`],
  [A, `B.x = off(); B.y = serve.g.H + 5.6; B.a = 1.6; stat(true); kb && $('stage').focus({ preventScroll: true });`, `B.x = off(); B.y = serve.g.H + 5.6; B.a = 1.6; stat(true); if (k) { toast('刚才那杯还在'); requestAnimationFrame(seek); } kb && $('stage').focus({ preventScroll: true });`],
  [A, `enter(); dump(work); dump(serve); D = d;`, `enter(); stash(); dump(work); dump(serve); D = d;`],
  [A, `$('dlg').open && $('dlg').close(); hold(false); SND.pour(0, 0); $('bar').hidden = true;`, `$('dlg').open && $('dlg').close(); hold(false); stash(); SND.pour(0, 0); $('bar').hidden = true;`],
  [A, `saveMine(x); dlg.close(); mode !== 'home' ? goHome(x.id) : toHome(x.id);`, `saveMine(x); saved = !!(cur && cur.t === 'free'); dlg.close(); mode !== 'home' ? goHome(x.id) : toHome(x.id);`],
  [A, `for (const c of [work, serve, ...undo.map(u => u.cup)]) if (c) c.ltex = null;`, `for (const c of [work, serve, ...undo.map(u => u.cup), ...(kept ? [kept.serve, ...kept.undo.map(u => u.cup)] : [])]) if (c) c.ltex = null;`],
];

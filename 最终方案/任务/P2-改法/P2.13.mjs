/* P2.13 整套量和挑错以后补的。写在最后，前面几步都要先做过 */
const A = 'js/app.js', C = 'css/style.css';
export default [
  /* 手写小字：在说得通的地方断行（原来会断成“看着刻｜度线倒”），断完以后框收到字那么宽，箭头离字不再忽远忽近 */
  [A, `'让它自己沉下去' : '贴着勺背铺上去'`, `'让它自己|沉下去' : '贴着勺背|铺上去'`],
  [A, `'摇出一层细泡沫' : g.fizz ? '倒慢一点，留住气泡' : g.cat === '糖浆' ? '糖浆重，会先沉底'`, `'摇出一层|细泡沫' : g.fizz ? '倒慢一点，|留住气泡' : g.cat === '糖浆' ? '糖浆重，|会先沉底'`],
  [A, `'冰过的更好喝' : g.abv >= 30 ? '手稳一点' : '看着刻度线倒'`, `'冰过的|更好喝' : g.abv >= 30 ? '手稳一点' : '看着|刻度线倒'`],
  [A, `'一大块，化得慢' : '冰放足，酒才不淡', stir: '勺背贴着杯壁转'`, `'一大块，|化得慢' : '冰放足，|酒才不淡', stir: '勺背贴着|杯壁转'`],
  [A, `'闻到香味就停' : '把汁水压出来', rim: (s.name || '').includes('盐') ? '咸一口，酸一口' : '杯口也是配方'`, `'闻到香味|就停' : '把汁水|压出来', rim: (s.name || '').includes('盐') ? '咸一口，|酸一口' : '杯口也是|配方'`],
  [A, `if (s) $('note').firstElementChild.textContent = s; geo.note = 0; }`, `if (s) $('note').firstElementChild.innerHTML = s.split('|').map(x => \`<span>\${x}</span>\`).join(''); geo.note = 0; }`],
  [C, `  #note{font-size:24px;white-space:normal}#note span{max-width:5.2em;text-wrap:balance}#note svg{width:44px;margin-left:-12px}\n}`, `  #note{font-size:24px;white-space:normal}#note>span{width:min-content}#note span span{display:inline-block;white-space:nowrap}#note svg{width:44px}\n}`],
  [C, `html[data-lay=d] #note{font-size:24px;white-space:normal}html[data-lay=d] #note span{max-width:5.2em;text-wrap:balance}html[data-lay=d] #note svg{width:44px;margin-left:-12px}`, `html[data-lay=d] #note{font-size:24px;white-space:normal}html[data-lay=d] #note>span{width:min-content}html[data-lay=d] #note span span{display:inline-block;white-space:nowrap}html[data-lay=d] #note svg{width:44px}`],
  /* 每一步的提示在逗号后面断行（原来 390 宽的手机上“轻轻几下就够”的“够”会单独掉到第二行）。行数按真的怎么排来数，不再一句算一行 */
  [A, `$('sHint').textContent = h;`, `hintTo(h);`],
  [A, `$('sHint').textContent = '倒多了。可以倒回去重来，也可以就这样';`, `hintTo('倒多了可以倒回去，也可以就这样');`],
  [A, `  /* 内容没变就不写：写一次页面就要重排一次 */`, `  /* 每一步的提示也这样断。老排法是整行宽，照旧 */
  const hintTo = t => { const l = root.dataset.lay; $('sHint').innerHTML = l ? clauses(t, Math.floor(l === 'p' ? Math.min(300, W / 2 - 32) / 13 : clamp(W * .236, 248, 340) / 16), 2) : esc(t); };
  /* 内容没变就不写：写一次页面就要重排一次 */`],
  [A, `const a = t.match(/[^，]+，?/g) || [t]; return a.reduce((n, x) => n + Math.ceil([...x].length / per), 0) <= max ?`, `const a = t.match(/[^，]+，?/g) || [t]; let n = 1, x = 0; for (const c of a) { const k = [...c].length; if (x + k <= per) x += k; else { n += (x ? 1 : 0) + Math.ceil(k / per) - 1; x = k; } } return n <= max ?`],
  [C, `#fStat b span{display:inline-block}`, `:is(#fStat b,#sHint) span{display:inline-block}`],
  /* 苹果 Safari：手指点开弹层，右上角的叉会冒一个红框（浏览器把“弹层自动给的焦点”算成键盘焦点）。只有用键盘时才画框 */
  [A, `if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; }; $('dX').onclick = () => dlg.close();`, `if (!dlg.open) { dlg.classList.toggle('tap', !kb); dlg.showModal(); swapT = performance.now(); } dlg.scrollTop = 0; }; $('dX').onclick = () => dlg.close(); dlg.addEventListener('keydown', () => dlg.classList.remove('tap'));`],
  [C, `#dX:focus-visible{outline-offset:-3px}`, `#dX:focus-visible{outline-offset:-3px}#dlg.tap #dX:focus-visible{outline:none}`],
  /* 电脑和横放的平板：按住摇的时候，摇壶原来会窜出屏幕顶，压住居中的酒名和进度线。给它留出甩起来的高度，幅度和手机一样（摇满还是 3 秒上下） */
  [A, `(sh ? 17.64 : q.H) * H / Math.max(120, bottom - L.cap)`, `(sh ? wide ? 22.5 : 17.64 : q.H) * H / Math.max(120, bottom - L.cap)`],
  [A, `const q = narrow() ? 2.3 : 3.4; SH.ty`, `const q = narrow() || geo.L ? 2.3 : 3.4; SH.ty`],
  [A, `(narrow() && auto ? 84 : 118)`, `((narrow() || geo.L) && auto ? 84 : 118)`],
  /* 电脑：杯子挪到正中以后，右边变宽了，待命的酒瓶整只悬在半空、瓶底露着。往右让，瓶底回到屏幕外（和示意图、老排法一样）；倒的时候也往右让 1 厘米，罐子和摇壶少压酒名 */
  [A, `const tx = up ? (go_ ? .7 : 3.4) : off() + 3`, `const d_ = geo.L && !narrow(), tx = up ? (go_ ? (d_ ? 1.7 : .7) : d_ ? Math.max(3.4, hw / 2 - 11.2) : 3.4) : off() + 3`],
  /* 手机按配方：没有“替我来”的步骤，主按钮不要往左摊开，那一格空着 */
  [C, `html[data-lay=p] #auto{order:-1}`, `html[data-lay=p] #auto{order:-1}html[data-lay=p] #auto[hidden]{display:block!important;visibility:hidden}`],
  /* 电脑自由调：只有冰的时候不说“空的”；按住倒的时候，大数字和下面的清单一起走 */
  [A, "deg}` : '杯子还是空的') + (n && s", "deg}` : serve.ice.length ? '还没倒酒，只有冰' : '杯子还是空的') + (n && s"],
  [A, `stT = E.time + .2; const lay`, `stT = E.time + (holding && root.dataset.lay === 'd' ? .05 : .2); const lay`],
  /* 手机：读数到三位数时，下面的小字不往下掉 */
  [C, `html[data-lay=p] #sRead small{display:block;margin:6px 0 0;font-size:14px}`, `html[data-lay=p] #sRead small{display:block;margin:6px 0 0;font-size:14px;line-height:1}`],
  /* 窗口正好 600 高：提示条不压进度线（电脑新排法从 600 起，矮屏的老规则只管到 599） */
  [C, `@media(max-height:600px){#toast{`, `@media(max-height:599px){#toast{`],
  /* —— 以下是查手指的人（A）挑出来的 —— */
  /* A1 手机：主行四周和屏幕最底下那条接住手指。不然点偏几个像素、手掌碰到底边，都会漏到画面上变成倒酒、掉冰 */
  [C, `html[data-lay=p] #pB{display:block;position:absolute;left:0;right:0;bottom:0;height:calc(88px + var(--b))}`, `html[data-lay=p] #pB{display:block;position:absolute;left:0;right:0;bottom:0;height:calc(88px + var(--b))}
html[data-lay=p] :is(#fB,#pB)::before{content:"";position:absolute;left:0;right:0;bottom:0;height:calc(78px + var(--b));pointer-events:auto;touch-action:none} /* 主行四周和屏幕最底下那条接住手指：不接的话点偏几个像素、手掌碰到底边，都会漏到画面上变成倒酒。别直接给 #fB 写 auto，它会盖住分类那一行 */`],
  /* A2 电脑、平板横着：点右栏“杯里有什么”的字，不往杯里倒 */
  [C, `top:calc(var(--rim) + 66px);font-size:13px;line-height:22px;color:var(--soft)}`, `top:calc(var(--rim) + 66px);font-size:13px;line-height:22px;color:var(--soft);pointer-events:auto;touch-action:none}`],
  [C, `width:100%;font-size:15px;line-height:30px;text-align:left}`, `width:100%;font-size:15px;line-height:30px;text-align:left;pointer-events:none}`],
  /* A3 从按钮上往下拖，不拖动整页（酒架、分类自己能滚，不受影响） */
  [C, `html[data-lay=p] #free{inset:0;margin:0;padding:0;width:auto;max-height:none;display:block;overflow:visible;transform:none;pointer-events:none;touch-action:auto}`, `html[data-lay=p] #free{inset:0;margin:0;padding:0;width:auto;max-height:none;display:block;overflow:visible;transform:none;pointer-events:none;touch-action:none}`],
  [C, `margin:0;padding:0;width:auto;max-height:none;overflow:visible;transform:none;pointer-events:none;touch-action:auto}`, `margin:0;padding:0;width:auto;max-height:none;overflow:visible;transform:none;pointer-events:none;touch-action:none}`],
  /* A4、B5 捏合、Ctrl 加滚轮是缩放网页，放大以后两根手指是挪画面，都不倒酒；滚轮刚停就按住鼠标，不会倒一下就停（老毛病） */
  [A, `st.addEventListener('wheel', e => { e.preventDefault();`, `st.addEventListener('wheel', e => { if (e.ctrlKey || (window.visualViewport && visualViewport.scale > 1)) return; e.preventDefault();`],
  [A, `wT = setTimeout(() => hold(false), 130);`, `wT = setTimeout(() => { if (id === null) hold(false); }, 130);`],
  /* A5 画圈时切走窗口，回来以后该停画就停画（老毛病） */
  [A, `addEventListener('blur', () => { id = null; SH.drag = false; hold(false); });`, `addEventListener('blur', () => { id = null; if (cur) cur.drag = 0; SH.drag = false; hold(false); });`],
  /* —— 以下是查留住和撤回的人（C）挑出来的，都是改之前就有的老毛病 —— */
  /* C1、C2、C6 刚换了画面的 0.4 秒里，手指和鼠标接着点的那几下不算数：连点“跳过”到底，成绩不会一闪就重来；连点“离开”，首页不会跳回第 1 杯 */
  [A, `let keepY = 0; const enter = () => {`, `let keepY = 0, swapT = -1e9; const enter = () => { swapT = performance.now();`],
  [A, `addEventListener('pointerdown', () => kb = false, true);`, `addEventListener('pointerdown', () => kb = false, true);
  document.addEventListener('click', e => { if (e.isTrusted && !kb && e.timeStamp - swapT < 400) { swapT = Math.max(swapT, e.timeStamp); e.stopPropagation(); e.preventDefault(); } }, true); // 刚换了画面，手还在接着点的那几下不算数，停 0.4 秒再点就算。按手指点下去的时刻算：慢手机换画面会卡一下，后面几下是排着队等的`],
  [A, `cur = null; hold(false); SND.pour(0, 0); E.stream = null; $('mark').classList.remove('on'); note(''); serve.pos = [0, 0]; tilt = 0; played.add(D.id);`, `swapT = performance.now(); cur = null; hold(false); SND.pour(0, 0); E.stream = null; $('mark').classList.remove('on'); note(''); serve.pos = [0, 0]; tilt = 0; played.add(D.id);`],
  /* C4 离开以后马上又进吧台，不会自己跳回首页：已经回到首页，就把“没回去就硬回去”的那个定时取消（swapT 是上面 C1 的） */
  [A, `let fromHome = false, backTo = '', dead = false;`, `let fromHome = false, backTo = '', dead = false, backT = 0;`],
  [A, `history.back(); setTimeout(() => { if (mode !== 'home')`, `history.back(); clearTimeout(backT); backT = setTimeout(() => { if (mode !== 'home')`],
  [A, `if (mode === 'home') return; mode = 'home'; autoOn = fromHome = false;`, `if (mode === 'home') return; mode = 'home'; clearTimeout(backT); swapT = performance.now(); autoOn = fromHome = false;`],
  /* C7 一进来，第一步用的那只杯子就站在正中：上一杯剩下的调酒杯不再滑出去，73 杯先在调酒杯里做的也不会先闪一下空的成品杯 */
  [A, `steps = stepsOf(d); {`, `steps = stepsOf(d); tilt = steps[0].on === 'work' ? 1 : 0; {`],
  /* C1 的键盘那一半：一路按回车跳到底，成绩出来的 0.4 秒里多按的那几下不会点中“接着试” */
  [A, `if (e.repeat && (e.code === 'Space' || e.key === 'Enter')) return e.preventDefault();`, `if (e.repeat && (e.code === 'Space' || e.key === 'Enter')) return e.preventDefault(); if (e.key === 'Enter' && e.timeStamp - swapT < 400) { swapT = Math.max(swapT, e.timeStamp); return e.preventDefault(); }`],
  /* C9 起名时自己加的原料，关掉弹层回到吧台就看得到；酒架还停在原来滚到的地方 */
  [A, `$('wBox').hidden = true; $('wN').value = ''; bad(''); rows(); keep(); };`, `$('wBox').hidden = true; $('wN').value = ''; bad(''); rows(); keep(); if (cur && cur.t === 'free') { const P = ['shelf', 'fCat'].map(k => [$(k), $(k).scrollTop, $(k).scrollLeft]); shelf(); for (const [f, y, x] of P) { f.scrollTop = y; f.scrollLeft = x; } } };`],
  /* —— 以下是查键盘、读屏、文字的人（D）挑出来的 —— */
  /* D1 用鼠标进来的人按一下空格或回车，整个窗口不再冒一圈红框：焦点最后是用键盘挪的（ptr 是假的）才把焦点交给画面 */
  [A, `B.x = off(); B.y = vessel().g.H + 5.6; B.a = 1.6; kb && $('stage').focus({ preventScroll: true });`, `B.x = off(); B.y = vessel().g.H + 5.6; B.a = 1.6; kb && !ptr && $('stage').focus({ preventScroll: true });`],
  [A, `requestAnimationFrame(seek); } kb && $('stage').focus({ preventScroll: true });`, `requestAnimationFrame(seek); } kb && !ptr && $('stage').focus({ preventScroll: true });`],
  /* D2 在“替我来”上一路按回车，遇到没有这颗按钮的一步（放大冰、放装饰），焦点交给主按钮，同一个回车就不会变成“跳过” */
  [A, `    stir_(); si = i; cur = steps[i]; for (const c of [work, serve])`, `    const lost = document.activeElement === $('auto'); stir_(); si = i; cur = steps[i]; for (const c of [work, serve])`],
  [A, `hud(true); if (kb && document.activeElement === document.body) $('stage').focus({ preventScroll: true });`, `hud(true); if (lost && $('auto').hidden) $('hold').focus({ preventScroll: true }); else if (kb && !ptr && document.activeElement === document.body) $('stage').focus({ preventScroll: true });`],
  /* D3 “全部原料”层里七个字的名字折行时不拆词，也不剩一个字：“高度牙买加｜朗姆”。断点照 BRK 表，只在最后一段前面断 */
  [A, `  function shelf() {`, `  const two = g => { const k = BRK[g.id], z = [...g.zh], n = k && z.length > 5 ? z.length - k[k.length - 1] : 0; return n ? \`<span>\${esc(z.slice(0, n).join(''))}</span><span>\${esc(z.slice(n).join(''))}</span>\` : esc(g.zh); };
  function shelf() {`],
  [A, `<i></i>\${esc(i.zh)}<small>`, `<i></i><span>\${two(i)}</span><small>`],
  [C, `.all [role=option] small{display:block;`, `.all [role=option] span span{display:inline-block}
.all [role=option] small{display:block;`],
  /* D4 配方单里选过 oz 的人，电脑左栏的清单也写毫升：同一屏的大数字、刻度、提示都是毫升 */
  [A, `const amt = i => i.say || amount(i.ml, i.about, i.id), amount = (ml, about, id) => {`, `const amt = (i, u = unit) => i.say || amount(i.ml, i.about, i.id, u), amount = (ml, about, id, u = unit) => {`],
  [A, `return unit === 'oz' ? ml < 6`, `return u === 'oz' ? ml < 6`],
  [A, `esc(s.i ? amt(s.i).replace(`, `esc(s.i ? amt(s.i, 'ml').replace(`],
  /* D5 电脑、平板横着：七八个字的步骤名一行放完，不剩一个字；自由调的判语也一样。手机的字号不变 */
  [A, `Math.max(8, [...t].length)`, `[...t].length`],
  [C, `html[data-lay=p] #panel h2{font-size:min(20px,(50vw - 32px)/(var(--n,8) + .1))`, `html[data-lay=p] #panel h2{font-size:min(20px,(50vw - 32px)/(max(8,var(--n,8)) + .1))`],
  [C, `html[data-lay=d] #panel h2{font-size:clamp(36px,var(--cl)*.13,44px);`, `html[data-lay=d] #panel h2{font-size:min(clamp(36px,var(--cl)*.13,44px),var(--cl)/(max(7,var(--n,7)) + .1));`],
  [C, `html[data-lay=d] #fStat b{font-size:min(30px,var(--cl)/11.3);line-height:1.3}`, `html[data-lay=d] #fStat b{font-size:min(30px,var(--cl)/11.3);line-height:1.3;text-wrap:balance}`],
  /* D6 “家里没有的话：”后面接“自己做：……”“家里的普通酱油”“自己加的原料”都读不通 */
  [A, `  let stT = 0; function stat(now) {`, `  const noSub = ({ sub: s }) => !s ? '自己加的原料' : s.startsWith('自己做') ? s : s.startsWith('家里') ? \`用\${s}就行\` : \`家里没有的话：\${s}\`;
  let stT = 0; function stat(now) {`],
  [A, `。家里没有的话：\${esc(g.sub || '自己加的原料')}</span></p>\``, `。\${esc(noSub(g))}</span></p>\``],
  [A, `。家里没有的话：\${esc(g.sub || '自己加的原料')}</p>\``, `。\${esc(noSub(g))}</p>\``],
  /* D7 读屏：加冰、摇、搅、滤、蘸边每激活一次念一句做到哪了（倒酒本来就念） */
  [A, `还差 \${Math.round(cur.ml - cur.done)} 毫升\`;\n  }`, `还差 \${Math.round(cur.ml - cur.done)} 毫升\`;\n    else if (cur.t !== 'pour' && cur.t !== 'garnish' && cur.k && !cur.end) { hud(); $('say').textContent = \`做到 \${$('sRead').textContent.replace('/ ', '，共 ')}\`; }\n  }`],
  /* D8 手机上的提示条：左边定在一半，自动宽度就只有半屏，本来一行的话折成两行 */
  [C, `bottom:calc(131px + var(--b));max-width:calc(var(--xr) - var(--xl) - 16px);`, `bottom:calc(131px + var(--b));width:max-content;text-wrap:balance;max-width:calc(var(--xr) - var(--xl) - 16px);`],
  /* D9 按 Tab 走进酒架，选中那瓶整格露出来，不停在渐隐的边和“全部”底下 */
  [C, `html[data-lay=p] #shelf{position:relative;display:block;height:100%;min-height:0;max-height:none;margin:0;padding:0 0 62px;`, `html[data-lay=p] #shelf{position:relative;display:block;height:100%;min-height:0;max-height:none;margin:0;padding:0 0 62px;scroll-padding:14px 0 62px;`],
  [C, `align-content:start;height:100%;min-height:0;max-height:none;margin:0;padding:0 0 20px;`, `align-content:start;height:100%;min-height:0;max-height:none;margin:0;padding:0 0 20px;scroll-padding:14px 0 26px;`],
  /* D10 按住 Esc 不放：关了弹层就停，不接着退出吧台 */
  [A, `if (e.key === 'Escape') return $('bBack').click();`, `if (e.key === 'Escape') return e.repeat || $('bBack').click();`],
  /* D11 老排法里空杯点搅、摇，读屏不再念“搅了 0 次” */
  [A, `stir: \`搅了 \${did.stir} 次\`, shake: \`摇了 \${did.shake} 次\``, `stir: did.stir ? \`搅了 \${did.stir} 次\` : '先倒点酒', shake: did.shake ? \`摇了 \${did.shake} 次\` : '先倒点酒'`],
  /* D12 iPhone 的读屏（VoiceOver）双击带触摸监听的按钮时，先发一对模拟的“碰到、抬起”；碰到被拦下了，后面就没有 click。只有碰、没有按下（pointerdown）的，就当它点了一下。真手指总是先有按下，不受影响（这条是照浏览器的做法推的，要真机验） */
  [A, `{ el.addEventListener('pointerdown', e => down(e, b));`, `{ let n = 0; el.addEventListener('touchcancel', () => n = 0); el.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') n++; down(e, b); });`],
  [A, `el.addEventListener('touchend', () => SND.unlock()); }`, `el.addEventListener('touchend', e => { SND.unlock(); if (n) n = Math.max(0, n - e.changedTouches.length); else if (b) el.click(); }); }`],
  /* —— 以下是查排法和尺寸的人（B）挑出来的 —— */
  /* B1 折叠屏展开横着拿：脚本按地址栏收起时的高算宽高比，样式按露着时的高算，两边判得不一样，按配方的面板飞出屏幕。改成脚本也问样式的那一条 */
  [A, `const narrow = () => W < 560 || W / H < 1.2, ease =`, `const WIDE = matchMedia('(min-width:560px) and (min-aspect-ratio:6/5)'), narrow = () => !WIDE.matches, ease = /* 和样式表里分宽窄的那一条是同一句，别各算各的 */`],
  /* B2 横着、看得见的高 481 到 699（1080p 笔记本系统放大 150%、浏览器放大到 110% 以上、折叠屏展开横着都落在这）：老排法的“按住倒”和工具被挤出屏幕（老毛病）。左栏定高，酒架只拿剩下的，字块变高、换分类都不会再把下面顶出去 */
  [C, `/* ---- 吧台的新排法 ----`, `/* 横着、不够高的窗口（1080p 笔记本系统放大 150%、折叠屏展开横着）走的是老排法：左栏定高，酒架只拿剩下的，“按住倒”和工具才露得出来 */
@media(min-width:560px) and (min-aspect-ratio:6/5) and (min-height:481px) and (max-height:699px){html[data-lay=""] #free{height:calc(100vh - 124px);height:calc(100dvh - 124px);grid-template-rows:auto max-content minmax(60px,1fr)}html[data-lay=""] #shelf{min-height:0;max-height:none}}

/* ---- 吧台的新排法 ----`],
  /* B3 宽 900 以上又走手机骨架时（方窗口、大平板竖着），左上角的字和“离开”对齐 */
  [C, `@media(min-width:760px){html[data-lay=p] :is(#fStat,#sTop){top:calc(var(--t) + 76px)}}`, `@media(min-width:760px){html[data-lay=p] :is(#fStat,#sTop){top:calc(var(--t) + 76px)}}
@media(min-width:900px){html[data-lay=p] :is(#fStat,#sTop){left:64px}}`],
  /* 小手机横着拿（宽 560 到 620）：六个工具挤得一个个竖过来写（苹果模拟器上看到的老毛病）。不许断行，两边各收 3 像素就放得下 */
  [C, `#free .chips{flex-wrap:nowrap}.tools{flex-wrap:nowrap;gap:0}#fStat b{font-size:20px}`, `#free .chips{flex-wrap:nowrap}.tools{flex-wrap:nowrap;gap:0}.tools button{white-space:nowrap;padding:0 min(7px,calc(3.55vw - 16px))}#fStat b{font-size:20px}`],
  /* B4 瓶子还没编好就转屏：几条线也跟着换，酒架不会铺满右边 */
  [A, `cancelAnimationFrame(raf); noGL(); } return; }`, `cancelAnimationFrame(raf); noGL(); } if (geo.dirty && mode !== 'home' && cur) compose(vessel().g, true); return; }`],
  /* —— 以下是第二轮复查（上面这些写进网站以后，换人再看一遍）挑出来的 —— */
  /* G1 用键盘放上最后的装饰以后，接着多按的空格也不算数（C1 只管了回车）：成绩不会一闪就进了下一杯。有步骤的时候空格是倒酒，不拦
     G2 有的浏览器给键盘的时间恒是 0（老版 iPhone、iPad 接键盘估计会），照 0 算就成了“永远刚换过画面”，回车一直不算数。时间不可信就用现在的 */
  [A, `let kb = false; addEventListener('keydown', () => kb = true, true);`, `let kb = false; const when = e => e.timeStamp > 0 ? e.timeStamp : performance.now(); addEventListener('keydown', () => kb = true, true);`],
  [A, `if (e.isTrusted && !kb && e.timeStamp - swapT < 400) { swapT = Math.max(swapT, e.timeStamp);`, `if (e.isTrusted && !kb && when(e) - swapT < 400) { swapT = Math.max(swapT, when(e));`],
  [A, `if (e.key === 'Enter' && e.timeStamp - swapT < 400) { swapT = Math.max(swapT, e.timeStamp);`, `if ((e.key === 'Enter' || (e.code === 'Space' && !cur)) && when(e) - swapT < 400) { swapT = Math.max(swapT, when(e));`],
  /* G3 手机“全部原料”层里快速点两下一瓶：第二下不漏到底下（原来会换成别的酒，或者撤回掉刚倒的）。写在“关弹层”这一处，点叉、点外面暗处、选一瓶都管到 */
  [A, `const dlg = $('dlg'), sheet = html => {`, `const dlg = $('dlg'); dlg.close = () => { HTMLDialogElement.prototype.close.call(dlg); swapT = performance.now(); }; const sheet = html => {`],
  /* G4 键盘在“调好了”上连按两下、或者按住回车不放：弹层刚开，焦点在右上角的叉上，第二下不会把它关掉 */
  [A, `dlg.addEventListener('keydown', () => dlg.classList.remove('tap'));`, `dlg.addEventListener('keydown', e => { dlg.classList.remove('tap'); if (/^( |Enter)$/.test(e.key) && (e.repeat || when(e) - swapT < 400) && e.target.closest('button')) e.preventDefault(); });`],
  /* G5 用鼠标、手指的人按 Esc 离开，首页整个窗口不冒红框（D1 漏了这一处）。焦点照旧交给首屏，回车、Tab 的先后都不变，只是不画框 */
  [A, `addEventListener('focusin', () => fk = !ptr, true);`, `addEventListener('focusin', () => { fk = !ptr; strip.classList.toggle('tap', ptr); }, true);`],
  [C, `#strip:focus-visible,#stage:focus-visible{outline-offset:-6px}`, `#strip:focus-visible,#stage:focus-visible{outline-offset:-6px}#strip.tap:focus-visible{outline:none}`],
  /* J1 横着、不够高的窗口：酒架最下面一行原来被齐齐切断，改成渐渐淡掉，看得出下面还有 */
  [C, `html[data-lay=""] #shelf{min-height:0;max-height:none}}`, `html[data-lay=""] #shelf{min-height:0;max-height:none;padding-bottom:12px;-webkit-mask-image:linear-gradient(#000 calc(100% - 14px),transparent);mask-image:linear-gradient(#000 calc(100% - 14px),transparent)}}`],
  /* J2、H1 判语、提示折行时不把名字、词从中间拆开（原来是“现在还是纯波｜本威士忌，”“先倒进摇｜壶”） */
  [A, `  /* 判语在逗号后面断行。每行 per 个字，这样断会超过 max 行就不管它，让浏览器自己折 */
`, `  /* 判语、提示怎么折行：一段（到逗号为止）放得进一行就不拆；放不进的，在名字、词的前面断；名字还放不下，才照断点表拆（苏格兰｜威士忌）。
     每行按 per 个字算（数字、字母算半个），怎么都超过 max 行就不管它，让浏览器自己折 */
  const KEEP = ['摇壶', '调酒杯', '搅拌机', '沉下去', '柠檬会结块', '别这么放', '盖子已经飞了']; let zhRe;
`],
  [A, `const clauses = (t, per, max) => { const a = t.match(/[^，]+，?/g) || [t]; let n = 1, x = 0; for (const c of a) { const k = [...c].length; if (x + k <= per) x += k; else { n += (x ? 1 : 0) + Math.ceil(k / per) - 1; x = k; } } return n <= max ? a.map(x => \`<span>\${esc(x)}</span>\`).join('') : esc(t); };`, `const clauses = (t, per, max) => {
    const len = s => [...s].reduce((n, c) => n + (c.charCodeAt(0) < 128 ? .5 : 1), 0), rows = l => { let n = 1, x = 0; for (const c of l) { const k = len(c); if (x + k <= per) x += k; else { n += (x ? 1 : 0) + Math.ceil(k / per) - 1; x = k; } } return n; };
    zhRe ||= RegExp([...KEEP, ...[...DRINKS, ...Object.values(ING)].map(g => g.zh)].sort((a, b) => b.length - a.length).join('|'));
    const a = t.match(/[^，]+，?/g) || [t], cut = (deep, all) => a.flatMap(c => {
      const m = (all || len(c) > per) && zhRe.exec(c); if (!m) return [c]; const g = deep && Object.values(ING).find(g => g.zh === m[0]), z = [...c.slice(m.index)];
      return [c.slice(0, m.index), ...(g && BRK[g.id] && !/\\s/.test(g.zh) ? BRK[g.id].slice(0, -1).map(n => z.splice(0, n).join('')) : []), z.join('')].filter(Boolean);
    });
    const b = [a, cut(), cut(1), cut(0, 1), cut(1, 1)].find(l => l.every(c => len(c) <= per) && rows(l) <= max) || (rows(a) <= max ? a : null);
    return b ? b.map(x => \`<span>\${esc(x)}</span>\`).join('') : esc(t);
  };`],
  /* J3 老排法的判语也这样折（原来“现在还是纯金酒，再加点别｜的”），小字里的一样料、度数不拆成两行 */
  [A, `put('fStat', s ? \`<b>\${esc(verdict(d))}</b><p>\${d.items.slice(-4).map(i => \`\${esc(ing(i.id).zh)} \${Math.round(i.ml)}\`).join('　')} ml　<span>\${deg}</span></p>\``, `put('fStat', s ? \`<b>\${clauses(verdict(d), Math.floor($('fStat').clientWidth / parseFloat(getComputedStyle($('fStat').firstElementChild || $('fStat')).fontSize)), 2)}</b><p>\${d.items.slice(-4).map((i, k, L) => \`<span>\${esc(ing(i.id).zh)} \${Math.round(i.ml)}\${k === L.length - 1 ? ' ml' : ''}</span>\`).join('　')}　<span>\${deg}</span></p>\``],
  [C, `#fStat b{font-size:clamp(26px,2.6vw,36px)}#fStat p{font-size:15px}`, `#fStat b{font-size:clamp(26px,2.6vw,36px)}html[data-lay=""] #fStat p span{white-space:nowrap}#fStat p{font-size:15px}`],
  /* J5 “全部原料”层里，左右两个长名字之间留出空当；H4 自己加的原料名字写满八个字，断成四加四，不再单独剩一个字 */
  [C, `.all [role=option] span span{display:inline-block}`, `.all [role=option]>span{padding:0 4px}.all [role=option] span{text-wrap:balance}.all [role=option] span span{display:inline-block}`],
  /* H2 按配方调到一半把手机从横着转成竖着，这一步的提示也照新的宽度重断一次（原来要到下一步才好） */
  [A, `if (cur && cur.t === 'free' && serve) { shelf(); stat(true); requestAnimationFrame(seek); } };`, `if (cur && cur.t === 'free' && serve) { shelf(); stat(true); requestAnimationFrame(seek); } else if (cur) hintTo($('sHint').textContent); };`],
];

/* P2.3 手机 · 自由调（推荐稿 A） */
const A = 'js/app.js', H = 'index.html', C = 'css/style.css';
export default [
  /* ---------- 结构 ---------- */
  [H, `    <div id="shelf" role="listbox" aria-label="原料"></div>
    <div class="btns"><button id="fHold" class="main" type="button">按住倒</button><button id="fDone" class="sub" type="button">调好了</button></div>
    <div class="tools"><button data-t="ice" type="button">加冰</button><button data-t="stir" type="button" aria-label="搅一搅">搅</button><button data-t="shake" type="button" aria-label="摇一摇">摇</button><button data-t="glass" type="button">换杯</button><button data-t="undo" type="button">撤回</button><button data-t="clear" type="button">倒掉</button></div>
`, `    <div id="fShelf">
      <div id="shelf" role="listbox" aria-label="原料" aria-orientation="vertical"></div>
      <button id="fAll" class="sub" type="button">全部</button>
    </div>
    <div id="fB">
      <div class="btns"><button id="fHold" class="main" type="button"><span>按住倒</span><small id="fHoldN"></small></button><button id="fDone" class="sub" type="button">调好了</button><button id="fUndo" class="sub" data-t="undo" type="button">撤回</button></div>
    </div>
    <output id="fRead" aria-hidden="true"></output>
    <div id="fIn"></div>
    <div class="tools"><button data-t="ice" type="button">加冰</button><button data-t="stir" type="button" aria-label="搅一搅">搅</button><button data-t="shake" type="button" aria-label="摇一摇">摇</button><button data-t="glass" type="button">换杯</button><button data-t="undo" type="button">撤回</button><button data-t="clear" type="button">倒掉</button></div>
    <p id="fTip" aria-hidden="true">按住画面或空格键也行</p>
`],
  /* 提示条挪到成绩单后面：样式用“前面的兄弟藏没藏”来认，不靠 :has()（安卓 Chromium 104 以前不认） */
  [H, `  <div id="toast" role="status" aria-live="polite"></div>
`, ``],
  [H, `  <section id="result" hidden></section>
`, `  <section id="result" hidden></section>
  <div id="toast" role="status" aria-live="polite"></div>
`],
  /* ---------- 样式 ---------- */
  [C, `
/* 成绩：竖屏是一张白卡片，横屏直接排在左边 */
`, `
/* ---- 吧台的新排法 ----
   用哪套由脚本定，写在 <html data-lay>：p 手机骨架（杯子居中，两边两条窄带），d 电脑（左右两栏），空的是上面的老排法。
   --xl --xr 左右两条的边，--rim 古典杯的杯口线，--base 杯底线，--tb 工具按钮高，都由脚本算好写在 #bar 上。
   多出来的几层在老排法里等于不存在 */
#sTop,#pB,#fShelf,#fB{display:contents}
#fAll,#fUndo,#fRead,#fIn,#fTip,#sList,#sTip,#fHoldN{display:none}
html:is([data-lay=p],[data-lay=d]) #bar{--mute:#696965} /* 吧台的底色比纸面暗，灰字压深一点才够 4.5:1 */
html[data-lay=p] #free{inset:0;margin:0;padding:0;width:auto;max-height:none;display:block;overflow:visible;transform:none;pointer-events:none;touch-action:auto}
html[data-lay=p] #fStat{position:absolute;left:20px;top:calc(var(--t) + 58px);width:min(300px,50% - 32px);height:92px;min-height:0;display:block;align-content:normal;overflow:hidden}
html[data-lay=p] #fStat b{font-size:17px;line-height:23px;text-wrap:balance}
#fStat b span{display:inline-block}
html[data-lay=p] #fStat p{font-size:13px;line-height:18px;margin-top:5px}
html[data-lay=p] #fShelf{display:block;position:absolute;right:0;width:calc(100% - var(--xr));top:var(--rim);bottom:calc(132px + var(--b));pointer-events:auto}
html[data-lay=p] #shelf{position:relative;display:block;height:100%;min-height:0;max-height:none;margin:0;padding:0 0 62px;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;-webkit-mask-image:linear-gradient(transparent,#000 var(--u,0px),#000 calc(100% - 62px),transparent calc(100% - 40px));mask-image:linear-gradient(transparent,#000 var(--u,0px),#000 calc(100% - 62px),transparent calc(100% - 40px))}
#shelf.up{--u:14px} /* 往下滚过以后，顶上也渐隐 */
html[data-lay=p] #shelf button{position:relative;width:100%;height:48px;min-height:0;justify-content:center;gap:0;padding:0 0 0 3px;text-align:center;font-size:13px;line-height:16px;color:var(--mute);overflow-wrap:anywhere}
html[data-lay=p] #shelf button i{position:absolute;left:0;top:9px;bottom:9px;width:3px;height:auto;border-radius:1px;background:var(--c);box-shadow:0 0 0 .5px rgb(0 0 0/.16)}
html[data-lay=p] #shelf button[aria-selected=true]{color:var(--ink);font-weight:600;text-decoration:none}
html[data-lay=p] #shelf button[aria-selected=true] i{top:6px;bottom:6px;background:var(--acc);box-shadow:none}
html[data-lay=p] :is(#shelf,#fCat,.tools) button:focus-visible,html[data-lay=p] #fAll:focus-visible{outline-offset:-3px}
html[data-lay=p] #fAll{display:flex;align-items:center;justify-content:center;gap:3px;position:absolute;left:0;right:0;bottom:0;height:44px;font-size:13px}
html[data-lay=p] .tools{position:absolute;left:0;width:var(--xl);bottom:calc(132px + var(--b));margin:0;display:flex;flex-flow:column-reverse nowrap;gap:0;pointer-events:none}
html[data-lay=p] .tools button{width:100%;height:var(--tb);min-width:0;min-height:0;padding:0;pointer-events:auto}
html[data-lay=p] .tools [data-t=clear]{margin-bottom:12px}
html[data-lay=p] .tools [data-t=undo]{display:none}
html[data-lay=p] #free [aria-disabled=true]{opacity:.45}html[data-lay=p] #free [aria-disabled=true]:focus-visible{opacity:1;color:var(--mute)}
html[data-lay=p] #fB{display:block;position:absolute;left:0;right:0;bottom:0;height:calc(124px + var(--b))}
html[data-lay=p] #fCat{position:absolute;left:0;right:0;bottom:calc(78px + var(--b));height:44px;margin:0;padding:0;gap:0;pointer-events:auto;touch-action:pan-x}
html[data-lay=p] #fCat button{flex:1 0 auto;min-width:44px;height:44px;padding:0 2px;border:0;font-size:13px;white-space:nowrap}
html[data-lay=p] #free .btns{position:absolute;left:8px;right:8px;bottom:calc(16px + var(--b));height:58px;max-width:560px;margin:0 auto;gap:12px;pointer-events:auto}
html[data-lay=p] #fDone,html[data-lay=p] #fUndo{display:block;flex:none;width:72px;font-size:15px;text-align:center}
html[data-lay=p] #fDone{order:-1}
html[data-lay=p] #fHold{display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.25}
html[data-lay=p] #fHoldN{display:block;font-size:12px;font-weight:400;letter-spacing:0;opacity:.85}
html:is([data-lay=p],[data-lay=d]) #result:not([hidden])~#toast:not(.on){transition:none} /* 成绩卡一出来，还亮着的提示直接收掉，不然会从下面跳到上面再消失 */
html[data-lay=p] #result[hidden]~#toast{top:auto;bottom:calc(131px + var(--b));max-width:calc(var(--xr) - var(--xl) - 16px);padding:3px 16px;font-size:14px;z-index:2}
@media(max-width:359px){html[data-lay=p] #shelf button{font-size:12px}}
@media(min-width:600px){html[data-lay=p] #shelf button{font-size:14px;padding-left:4px;text-wrap:balance}}
@media(min-width:760px){html[data-lay=p] :is(#fStat,#sTop){top:calc(var(--t) + 76px)}} /* 这么宽的屏幕顶栏高一截 */

/* 成绩：竖屏是一张白卡片，横屏直接排在左边 */
`],
  /* ---------- 排法 ---------- */
  [A, `  const layNow = () => '';
`, `  const seen = () => Math.min(H, $('bar').clientHeight || innerHeight); // 看得见的高度。画布按 100lvh 铺，真手机上地址栏占着的那一截也算在 H 里；#bar 铺满看得见的那一块
  /* 微信和安卓系统能把网页的字整体放大。新排法的高度是写死的，字大 5% 就开始放不下，这时退回会跟着长高的老排法。正文本来是 16px */
  const bigText = () => parseFloat(getComputedStyle(document.body).fontSize) > 16.5;
  const layNow = () => !TRI || bigText() ? '' : narrow() && W >= 320 && seen() >= 540 && !$('free').hidden ? 'p' : '';
  /* 排法变了就重拼酒架。同样是手机骨架，跨过 600 宽（折叠屏合上、展开）名字的断法不一样，也要重拼 */
  const relay = () => { const l = layNow(), w = l === 'p' && W >= 600; if (root.dataset.lay === l && relay.w === w) return; root.dataset.lay = l; relay.w = w; geo.dirty = dirty = true; if (cur && cur.t === 'free' && serve) { shelf(); stat(true); requestAnimationFrame(seek); } };
`],
  [A, `dirty = geo.dirty = true; root.dataset.lay = layNow(); }`, `dirty = geo.dirty = true; relay(); }`],
  [A, `geo.box = box; geo.dirty = false; geo.title = 0;`, `geo.box = box; geo.dirty = false; relay(); geo.title = 0;`], // 地址栏伸缩时画布不变、只有 #bar 变高变矮，走的是这里
  [A, `$('panel').hidden = $('result').hidden = true; $('free').hidden = false; $('bProg').innerHTML = '';`, `$('panel').hidden = $('result').hidden = true; $('free').hidden = false; relay(); $('bProg').innerHTML = ''; $('bProg').setAttribute('aria-hidden', 'true');`],
  [A, `$('free').hidden = $('result').hidden = true; $('panel').hidden = false; E.pts = []; E.tools = []; E.stream = null; log = [];`, `$('free').hidden = $('result').hidden = true; $('panel').hidden = false; $('bProg').removeAttribute('aria-hidden'); relay(); E.pts = []; E.tools = []; E.stream = null; log = [];`],
  /* ---------- 货架 ---------- */
  [A, `  function shelf() {
    const cats = [...CATS, ...(Object.keys(APP.custom).length ? ['自己加的'] : [])]; $('fCat').innerHTML = cats.map(c => \`<button type="button" role="tab" aria-selected="\${c === fCat}" data-c="\${esc(c)}">\${esc(c)}</button>\`).join(''); $('shelf').innerHTML = allIng().filter(i => i.cat === fCat).map(i => \`<button type="button" role="option" aria-selected="\${cur && cur.g.id === i.id}" data-i="\${esc(i.id)}" style="--c:\${esc(i.color)}"><i></i>\${esc(i.zh)}</button>\`).join(''); $('shelf').scrollLeft = 0;
  }
`, `  /* 窄的地方名字怎么断行：每一行几个字。五个字以上的都在这里，没写的让浏览器自己折 */
  const BRK = { zspice: [2, 3, 2], zgarden: [2, 3, 2], jamrum: [2, 3, 2], bloodymix: [4, 3], malt: [4, 3],
    italicus: [3, 3], yvette: [2, 4], scotch: [3, 3], islay: [3, 3], framboise: [3, 3], cocosy: [4, 2], spicran: [2, 4], elderc: [4, 2],
    kahlua: [2, 3], heering: [2, 3], suze: [2, 3], jasminel: [2, 3], elder: [3, 2], cacao: [2, 3], becher: [2, 3], nonino: [3, 2], montenegro: [2, 3], pandanliq: [2, 3], walnut: [2, 3],
    citron: [2, 3], bourbon: [2, 3], rye: [2, 3], cognac: [2, 3], repo: [2, 3], oldtom: [3, 2], vvodka: [2, 3], oldgrappa: [2, 3], calvados: [2, 3], pearbrandy: [2, 3], jwhisky: [2, 3], newmake: [3, 2],
    yuzu: [2, 3], sarsa: [2, 3], grenadine: [3, 2], raspberry: [3, 2], agave: [3, 2], dillsh: [2, 3], eucal: [3, 2], lavhoney: [3, 2],
    oloroso: [3, 2], px: [2, 2], port: [3, 2], cocchi: [2, 3], yuzusake: [2, 3] };
  const brkName = g => { if (!BRK[g.id]) return esc(g.zh); const z = [...g.zh.replace(/\\s/g, '')]; return BRK[g.id].map(n => esc(z.splice(0, n).join(''))).join('<br>'); };
  function shelf() {
    const lay = root.dataset.lay, cats = [...CATS, ...(Object.keys(APP.custom).length ? ['自己加的'] : [])], L = allIng().filter(i => i.cat === fCat), s = $('shelf');
    $('fCat').innerHTML = cats.map(c => \`<button type="button" role="tab" aria-selected="\${c === fCat}" data-c="\${esc(c)}"\${lay === 'p' && c === '葡萄酒和清酒' ? \` aria-label="\${c}">葡萄酒\` : \`>\${esc(c)}\`}</button>\`).join('');
    s.innerHTML = L.map(i => \`<button type="button" role="option" aria-selected="\${cur && cur.g.id === i.id}" data-i="\${esc(i.id)}" style="--c:\${esc(i.color)}"\${lay ? \` aria-label="\${esc(i.zh)}"\` : ''}><i></i>\${lay && !(lay === 'p' && W >= 600) ? \`<span>\${brkName(i)}</span>\` : esc(i.zh)}</button>\`).join('');
    s.scrollLeft = s.scrollTop = 0; $('fAll').textContent = \`全部 \${L.length}\`;
  }
  /* 把手里这瓶、选中的分类滚到带子中间。不用 scrollIntoView：它会把外层的吧台一起滚走 */
  const seek = () => { for (const s of [$('shelf'), $('fCat')]) { const b = s.querySelector('[aria-selected=true]'); if (!b) continue; const r = s.getBoundingClientRect(), q = b.getBoundingClientRect(); s.scrollTop += q.top - r.top + (q.height - r.height) / 2; s.scrollLeft += q.left - r.left + (q.width - r.width) / 2; } };
  /* iOS 15 不认 overscroll-behavior：酒架、“全部原料”层滚到头还接着拉，拉动的是整页，会触发下拉刷新，这一杯就没了。到头了就把这一下拦住 */
  if (!CSS.supports('overscroll-behavior', 'contain')) {
    let y = 0; addEventListener('touchstart', e => { y = e.touches[0].clientY; }, { passive: true });
    addEventListener('touchmove', e => { const s = root.dataset.lay && e.target.closest && e.target.closest('#shelf,.all>div,html[data-lay=d] #fCat'), d = e.touches[0].clientY - y; if (s && e.cancelable && (d > 0 ? s.scrollTop <= 0 : s.scrollTop >= s.scrollHeight - s.clientHeight - 1)) e.preventDefault(); }, { passive: false });
  }
`],
  /* ---------- 左上字块 ---------- */
  [A, `  let stT = 0; function stat(now) { if (!now && E.time < stT) return; stT = E.time + .2; const d = freeSpec(), v = serve.liq.vol; if (v < 1) { $('fStat').innerHTML = \`<b>选一瓶，按住倒</b><p>\${esc(cur.g.zh)}\${cur.g.abv ? \`，\${fmt(cur.g.abv)} 度\` : ''}。家里没有的话：\${esc(cur.g.sub || '自己加的原料')}</p>\`; return; } const s = spec(d); $('fStat').innerHTML = \`<b>\${esc(verdict(d))}</b><p>\${d.items.slice(-4).map(i => \`\${esc(ing(i.id).zh)} \${Math.round(i.ml)}\`).join('　')} ml　<span>\${s.abv < .5 ? '无酒精' : \`约 \${Math.round(s.abv)} 度\`}</span></p>\`; }
`, `  /* 判语在逗号后面断行。每行 per 个字，这样断会超过 max 行就不管它，让浏览器自己折 */
  const clauses = (t, per, max) => { const a = t.match(/[^，]+，?/g) || [t]; return a.reduce((n, x) => n + Math.ceil([...x].length / per), 0) <= max ? a.map(x => \`<span>\${esc(x)}</span>\`).join('') : esc(t); };
  /* 内容没变就不写：写一次页面就要重排一次 */
  const put = (id, h) => { const e = $(id); if (e._h !== h) { e._h = h; e.innerHTML = h; } };
  let stT = 0; function stat(now) {
    if (!now && E.time < stT) return; stT = E.time + .2; const lay = root.dataset.lay, d = freeSpec(), v = serve.liq.vol, g = cur.g, s = v < 1 ? null : spec(d), deg = s && (s.abv < .5 ? '无酒精' : \`约 \${Math.round(s.abv)} 度\`), hand = \`\${esc(g.zh)}\${g.abv ? \`，\${fmt(g.abv)} 度\` : ''}\`;
    if (lay === 'p') put('fStat', s ? \`<b>\${clauses(verdict(d), Math.floor(Math.min(300, W / 2 - 32) / 17), 3)}</b><p>\${W < 375 ? '' : \`\${d.items.length} 样 · \`}\${Math.round(v)} ml · \${deg}</p>\` : \`<b>选一瓶，按住倒</b><p>\${hand}</p>\`);
    else put('fStat', s ? \`<b>\${esc(verdict(d))}</b><p>\${d.items.slice(-4).map(i => \`\${esc(ing(i.id).zh)} \${Math.round(i.ml)}\`).join('　')} ml　<span>\${deg}</span></p>\` : \`<b>选一瓶，按住倒</b><p>\${hand}。家里没有的话：\${esc(g.sub || '自己加的原料')}</p>\`);
    put('fHoldN', esc(g.zh));
    /* 眼下用不上的工具调淡，留在原位；点了会说为什么 */
    for (const b of $('free').querySelectorAll('[data-t]')) { const t = b.dataset.t, x = !!lay && (t === 'undo' ? !undo.length : t === 'clear' ? v < 1 && !serve.ice.length : (t === 'stir' || t === 'shake') && v < 2); if (x !== b.hasAttribute('aria-disabled')) x ? b.setAttribute('aria-disabled', 'true') : b.removeAttribute('aria-disabled'); }
  }
`],
  [A, `$('panel').hidden = true; const R = $('result'); R.hidden = false;`, `root.dataset.lay && $('toast').classList.remove('on'); $('panel').hidden = true; const R = $('result'); R.hidden = false;`],
  /* ---------- 工具 ---------- */
  [A, `  document.querySelector('.tools').onclick = e => {
    const b = e.target.closest('button'); if (!b || !cur) return; const t = b.dataset.t; SND.unlock();`, `  $('free').onclick = e => {
    const b = e.target.closest('button[data-t]'); if (!b || !cur) return; const t = b.dataset.t; SND.unlock();
    if (root.dataset.lay && (t === 'clear' ? serve.liq.vol < 1 && !serve.ice.length : (t === 'stir' || t === 'shake') && serve.liq.vol <= 2)) return toast(t === 'clear' ? '杯子还是空的' : '先倒点酒'); // 调淡了的，点了说一句为什么
   `],
];

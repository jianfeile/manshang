/* P2.5 “全部原料”层 */
const A = 'js/app.js', C = 'css/style.css';
export default [
  [C, `/* 成绩：竖屏是一张白卡片，横屏直接排在左边 */
`, `/* “全部原料”层：左边分类，右边格子，各滚各的 */
#dlg.full #dBody{padding:0;gap:0;height:86vh;height:86dvh;grid-template-rows:56px minmax(0,1fr)}
#dlg.full #dX::before{display:none}
#dlg.full h2{padding:0 60px 0 20px;font-size:20px;line-height:55px;border-bottom:1px solid var(--line)}
#dlg.full h2 small{margin-left:10px;font:13px var(--body);color:var(--mute)}
.all{display:grid;grid-template-columns:92px minmax(0,1fr);min-height:0}
.all>div{overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;padding-bottom:calc(var(--b) + 16px)}
.all [role=tablist]{padding-top:6px;border-right:1px solid var(--line)}
.all [role=tab]{display:flex;align-items:center;width:100%;min-height:48px;padding-left:20px;text-align:left;font-size:15px;line-height:19px;color:var(--mute)}
.all [role=listbox]{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-content:start;gap:4px;padding:10px 8px calc(var(--b) + 16px)}
.all [role=option]{position:relative;display:flex;flex-direction:column;align-items:center;height:124px;padding-top:80px;font-size:13px;line-height:17px;text-align:center;color:var(--soft)}
.all [role=option] i{position:absolute;left:calc(50% - 6px);top:14px;width:12px;height:52px;border-radius:2px 2px 3px 3px;background:linear-gradient(90deg,rgb(255 255 255/.0),rgb(255 255 255/.55) 34%,rgb(255 255 255/0) 60%),var(--c);box-shadow:inset 0 0 0 1px rgb(0 0 0/.2)}
.all [role=option]::before{content:"";position:absolute;left:8px;right:8px;top:74px;height:1px;background:var(--line)}
.all [role=option] small{display:block;font-size:12px;color:var(--mute)}
.all [role=option][aria-selected=true]{color:var(--ink);font-weight:600}
.all [role=option][aria-selected=true]::before{height:2px;background:var(--acc)}
.all [role=tab] span{padding:5px 0 4px;border-bottom:2px solid transparent}
.all [role=tab][aria-selected=true]{color:var(--ink);font-weight:600}
.all [role=tab][aria-selected=true] span{border-color:var(--acc)}
.all :focus-visible{outline-offset:-3px}
/* Windows 高对比度模式：用底色画的色条和短线会被系统抹掉，透明的边会现出来 */
@media(forced-colors:active){#shelf i,.all i{forced-color-adjust:none}html[data-lay] #shelf button[aria-selected=true],.all [role=option][aria-selected=true]{text-decoration:underline;text-underline-offset:4px}.all [role=tab] span{border-color:ButtonFace}.all [role=tab][aria-selected=true] span{border-color:Highlight}}
@media(max-width:349px){.all [role=listbox]{grid-template-columns:repeat(2,minmax(0,1fr))}}

/* 成绩：竖屏是一张白卡片，横屏直接排在左边 */
`],
  [A, `$('shelf').onclick = e => { const b = e.target.closest('button'); if (!b || !cur) return; cur.g = ing(b.dataset.i); cur.flow = 0; B.x = off(); for (const x of $('shelf').children) x.setAttribute('aria-selected', x === b); SND.unlock(); SND.tick(); stat(true); };
`, `$('shelf').onclick = e => { const b = e.target.closest('button'); if (b && cur) take(ing(b.dataset.i)); };
  /* 把一瓶拿到手里。从“全部原料”层里拿的，酒架要跟着切到那一类、滚到那一瓶 */
  function take(g, far) { cur.g = g; cur.flow = 0; B.x = off(); if (far) { fCat = g.cat; shelf(); seek(); } else for (const x of $('shelf').children) x.setAttribute('aria-selected', x.dataset.i === g.id); SND.unlock(); SND.tick(); stat(true); }
  $('fAll').onclick = () => {
    let c0 = fCat; const cats = [...CATS, ...(Object.keys(APP.custom).length ? ['自己加的'] : [])];
    sheet(\`<h2>全部原料<small>\${allIng().length} 样</small></h2><div class="all"><div role="tablist" aria-label="原料分类" aria-orientation="vertical"></div><div role="listbox" aria-label="原料"></div></div>\`); const [T, L] = $('dBody').querySelector('.all').children;
    const draw = () => { T.innerHTML = cats.map(c => \`<button type="button" role="tab" aria-selected="\${c === c0}" data-c="\${esc(c)}"><span>\${c === '葡萄酒和清酒' ? '葡萄酒<br>和清酒' : esc(c)}</span></button>\`).join(''); L.innerHTML = allIng().filter(i => i.cat === c0).map(i => \`<button type="button" role="option" aria-selected="\${cur.g.id === i.id}" data-i="\${esc(i.id)}" style="--c:\${esc(i.color)}"><i></i>\${esc(i.zh)}<small>\${i.abv ? \`\${fmt(i.abv)} 度\` : ''}</small></button>\`).join(''); L.scrollTop = 0; const b = L.querySelector('[aria-selected=true]'); if (b) L.scrollTop = b.offsetTop - L.offsetTop - 60; };
    T.onclick = e => { const b = e.target.closest('button'); if (!b) return; c0 = b.dataset.c; draw(); T.querySelector('[aria-selected=true]').focus({ preventScroll: true }); };
    L.onclick = e => { const b = e.target.closest('button'); if (!b || !cur) return; dlg.close(); take(ing(b.dataset.i), true); }; draw();
  };
`],
  /* 这一层的高度和标题另排，用类名认，不用 :has()（安卓 Chromium 104 以前不认） */
  [A, `sheet = html => { $('dBody').innerHTML = html;`, `sheet = html => { $('dBody').innerHTML = html; dlg.classList.toggle('full', !!$('dBody').querySelector('.all'));`],
  /* 标题用的宋体只取用得到的字，新标题里的字要补上 */
  [A, `满上今晚天，调一杯。`, `满上今晚天，调一杯。全部`],
];

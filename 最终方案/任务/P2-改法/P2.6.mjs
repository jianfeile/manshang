/* P2.6 手机 · 按配方 */
const A = 'js/app.js', H = 'index.html', C = 'css/style.css';
export default [
  [H, `    <p id="sStep"></p>
    <h2 id="sTitle"></h2>
    <p id="sHint"></p>
    <output id="sRead" aria-live="off"></output>
    <div id="meter" aria-hidden="true"><i></i><u></u></div>
    <div class="btns"><button id="hold" class="main" type="button">按住倒</button><button id="auto" class="sub" type="button">替我倒</button><button id="skip" class="sub" type="button">跳过</button></div>
    <button id="motion" class="sub" type="button" hidden>改成拿手机摇</button>
`, `    <div id="sTop"><p id="sStep"></p><h2 id="sTitle"></h2><p id="sHint"></p></div>
    <output id="sRead" aria-live="off"></output>
    <div id="pB">
      <div id="meter" aria-hidden="true"><i></i><u></u></div>
      <div class="btns"><button id="hold" class="main" type="button">按住倒</button><button id="auto" class="sub" type="button">替我倒</button><button id="skip" class="sub" type="button">跳过</button></div>
    </div>
    <button id="motion" class="sub" type="button" hidden>改成拿手机摇</button>
    <div id="sList" aria-hidden="true"></div>
    <p id="sTip" aria-hidden="true">按住画面或空格键也行，回车跳过</p>
`],
  [C, `/* 按住倒酒：主按钮以外都不接手指`, `html[data-lay=p] #panel{inset:0;padding:0;display:block;pointer-events:none}
html[data-lay=p] #sTop{display:block;position:absolute;left:20px;top:calc(var(--t) + 58px);width:min(300px,50% - 32px);height:92px;overflow:hidden}
html[data-lay=p] #sStep{font-size:13px;line-height:18px}
html[data-lay=p] #panel h2{font-size:min(20px,(50vw - 32px)/(var(--n,8) + .1));line-height:28px;white-space:nowrap}
html[data-lay=p] #sHint{margin-top:4px;min-height:0;font-size:13px;line-height:18px}
html[data-lay=p] #sRead{position:absolute;left:0;width:calc(var(--xl) + 8px);top:calc((var(--rim) + 100% - 96px - var(--b))/2 - 34px);font-size:40px;text-align:center;color:var(--acc)}
html[data-lay=p] #sRead.w{font-size:30px;line-height:40px}
html[data-lay=p] #sRead small{display:block;margin:6px 0 0;font-size:14px}
html[data-lay=p] #pB{display:block;position:absolute;left:0;right:0;bottom:0;height:calc(88px + var(--b))}
html[data-lay=p] #meter{position:absolute;left:20px;right:20px;top:4px;margin:0}
html[data-lay=p] #panel .btns{position:absolute;left:8px;right:8px;bottom:calc(16px + var(--b));height:58px;max-width:560px;margin:0 auto;padding:0!important;gap:12px} /* 摇那一步的老规则带 :has()，比这条重，不加 !important 按钮会往上跳 4 像素 */
html[data-lay=p] #auto,html[data-lay=p] #skip{flex:none;width:72px;font-size:15px;text-align:center}
html[data-lay=p] #auto{order:-1}
html[data-lay=p] #motion{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(90px + var(--b));height:44px;margin:0}
html[data-lay=p] #mark b{font-size:16px}html[data-lay=p] #mark b.l{font-size:13px}
html[data-lay=p] #result[hidden]~#toast{bottom:calc(95px + var(--b))}
html[data-lay=p] #panel:not([hidden]):has(#motion:not([hidden]))~#result[hidden]~#toast{bottom:calc(141px + var(--b))}
html[data-lay=p] #free:not([hidden])~#result[hidden]~#toast{bottom:calc(131px + var(--b))}
/* 按住倒酒：主按钮以外都不接手指`],
  [A, `narrow() && W >= 320 && seen() >= 540 && !$('free').hidden ? 'p' : '';`, `narrow() ? (W >= 320 && seen() >= 540 ? 'p' : '') : '';`],
  [A, `$('sTitle').textContent = t; $('sHint').textContent = h;`, `$('sTitle').textContent = t; $('sTitle').style.setProperty('--n', Math.max(8, [...t].length)); $('sHint').textContent = h;`],
  [A, `label = txt; $('sRead').innerHTML = txt;`, `label = txt; $('sRead').innerHTML = txt; $('sRead').classList.toggle('w', /^\\d{3}/.test(txt));`],
  [A, `el = $('note'), n = narrow(); if (!geo.note)`, `el = $('note'), n = narrow(), lay = root.dataset.lay; if (!geo.note)`],
  [A, `el.classList.toggle('on', (!n || q[1] > 150) &&`, `el.classList.toggle('on', (lay === 'p' && geo.L ? q[1] - geo.noteH - 22 > geo.L.cap : !n || q[1] > 150) &&`],
  [A, `m.lastElementChild.textContent = \`\${fmt(s.ml)} ml\`; }`, `m.lastElementChild.textContent = \`\${fmt(s.ml)} ml\`; m.lastElementChild.className = fmt(s.ml).length > 2 ? 'l' : ''; }`],
  /* 摇完先收起“改成拿手机摇”，提示从头就在低的那个位置，换步时不会往下跳 */
  [A, `autoOn = false; toast('壶身结霜了');`, `autoOn = false; if (root.dataset.lay) $('motion').hidden = true; toast('壶身结霜了');`],
];

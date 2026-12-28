/* P2.7 + P2.8 电脑两栏：自由调和按配方 */
const A = 'js/app.js', C = 'css/style.css';
export default [
  [A, `narrow() ? (W >= 320 && seen() >= 540 ? 'p' : '') : '';`, `narrow() ? (W >= 320 && seen() >= 540 ? 'p' : '') : (W >= 1000 && seen() >= 600 ? 'd' : '');`],
  [C, `/* “全部原料”层：左边分类，右边格子，各滚各的 */
`, `/* 电脑：#free、#panel 的框从屏幕顶到杯底线、左右各缩进 64，里面的 bottom:0 就是杯底线。
   左栏宽 --xl − 64；右栏从 --xr 起。--sh 是左栏下半（分类和瓶子格）的高 */
html[data-lay=d] #bar{--sh:clamp(352px,var(--base) - 252px,396px);--cl:calc(var(--xl) - 64px);--cr:calc(var(--xr) - 64px)}
html[data-lay=d] :is(#free,#panel){inset:0 64px calc(100% - var(--base));margin:0;padding:0;width:auto;max-height:none;overflow:visible;transform:none;pointer-events:none;touch-action:auto}
html[data-lay=d] #free{display:block}
html[data-lay=d] #fStat{position:absolute;left:0;top:108px;width:var(--cl);max-height:calc(var(--base) - var(--sh) - 120px);overflow:hidden}
html[data-lay=d] #fStat b{font-size:min(30px,var(--cl)/11.3);line-height:1.3}
html[data-lay=d] #fStat p{margin-top:8px;font-size:15px;line-height:23px;text-wrap:pretty;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow:hidden}
html[data-lay=d] #fCat{position:absolute;left:-8px;bottom:0;width:104px;height:var(--sh);display:block;margin:0;padding:0;background:none;overflow-x:hidden;overflow-y:auto;pointer-events:auto}
html[data-lay=d] #fCat button{display:flex;align-items:center;width:100%;height:44px;padding:0 0 0 8px;border:0;font-size:15px;white-space:nowrap}
html[data-lay=d] #fShelf{display:block;position:absolute;left:112px;bottom:0;width:calc(var(--cl) - 112px);height:var(--sh);pointer-events:auto}
html[data-lay=d] #shelf{position:relative;display:grid;grid-template-columns:repeat(auto-fill,minmax(59px,1fr));gap:4px 6px;align-content:start;height:100%;min-height:0;max-height:none;margin:0;padding:0 0 20px;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;-webkit-mask-image:linear-gradient(transparent,#000 var(--u,0px),#000 calc(100% - 26px),transparent);mask-image:linear-gradient(transparent,#000 var(--u,0px),#000 calc(100% - 26px),transparent)}
html[data-lay=d] #shelf button{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:0;width:100%;height:118px;min-height:0;padding:78px 0 0;font-size:13px;line-height:16px;text-align:center;color:var(--mute);overflow-wrap:anywhere}
html[data-lay=d] #shelf button i{position:absolute;left:calc(50% - 6px);top:18px;width:12px;height:50px}
html[data-lay=d] #shelf button::before{content:"";position:absolute;left:calc(50% - 26px);width:52px;top:73px;height:1px;background:var(--line)}
html[data-lay=d] #shelf button[aria-selected=true]{color:var(--ink);font-weight:600;text-decoration:none}
html[data-lay=d] #shelf button[aria-selected=true]::before{height:2px;background:var(--acc)}
html[data-lay=d] :is(#shelf,#fCat) button:focus-visible{outline-offset:-3px}
html[data-lay=d] #fRead{display:block;position:absolute;left:var(--cr);top:var(--rim);font-size:56px;color:var(--acc)}
html[data-lay=d] #fRead small{margin-left:10px;font:400 16px/1 var(--body);color:var(--soft)}
html[data-lay=d] #fIn{display:block;position:absolute;left:var(--cr);right:0;top:calc(var(--rim) + 66px);font-size:13px;line-height:22px;color:var(--soft)}
html[data-lay=d] #fIn button{display:flex;align-items:baseline;justify-content:space-between;width:100%;font-size:15px;line-height:30px;text-align:left}
/* 点一行把那瓶拿回手里。行高只有 30，给鼠标用；手指点的平板上只看不点 */
@media(pointer:fine){html[data-lay=d] #fIn button{pointer-events:auto}html[data-lay=d] #fIn button:hover{color:var(--ink)}}
html[data-lay=d] #fIn .on{color:var(--ink)}
html[data-lay=d] #fIn em{font:italic 400 17px/1 var(--en);font-variant-numeric:lining-nums tabular-nums}
html[data-lay=d] .tools{position:absolute;left:var(--cr);right:0;bottom:94px;margin:0;display:grid;grid-template-columns:repeat(3,1fr);gap:0;pointer-events:none}
html[data-lay=d] .tools button{height:44px;padding:0;text-align:left;font-size:15px;pointer-events:auto}
html[data-lay=d] .tools :is([data-t=clear],[data-t=shake]){margin-left:12px}
html[data-lay=d] #free [aria-disabled=true]{opacity:.45}html[data-lay=d] #free [aria-disabled=true]:focus-visible{opacity:1;color:var(--mute)}
html[data-lay=d] #fB{display:block;position:absolute;left:var(--cr);right:0;bottom:30px;height:54px}
html[data-lay=d] #free .btns{margin:0;gap:28px;pointer-events:auto}
html[data-lay=d] :is(#fTip,#sTip){display:block;position:absolute;left:var(--cr);bottom:0;font-size:13px;line-height:20px;color:var(--mute)}
@media(hover:none){html[data-lay=d] :is(#fTip,#sTip){display:none}} /* 平板没有键盘，这行字用不上 */
html[data-lay=d] #result[hidden]~#toast{left:50%;z-index:2}
html[data-lay=d] #panel{display:grid;grid-template:auto minmax(0,1fr)/var(--cl);gap:16px;padding-top:108px}
html[data-lay=d] #sTop{display:block}
html[data-lay=d] #sStep{margin-bottom:8px}
html[data-lay=d] #panel h2{font-size:clamp(36px,var(--cl)*.13,44px);line-height:1.25}
html[data-lay=d] #sHint{margin-top:10px;min-height:0;font-size:16px;line-height:1.7}
html[data-lay=d] #sList{display:block;position:relative;align-self:end;max-height:100%;overflow:hidden;pointer-events:auto;touch-action:none} /* 接住鼠标，但不做事：不接的话点它、在它上面滚，都会漏到画面上变成倒酒 */
html[data-lay=d] #sList:is(.up,.dn){--u:0px;--d:0px;-webkit-mask-image:linear-gradient(transparent,#000 var(--u),#000 calc(100% - var(--d)),transparent);mask-image:linear-gradient(transparent,#000 var(--u),#000 calc(100% - var(--d)),transparent)}
html[data-lay=d] #sList.up{--u:34px}html[data-lay=d] #sList.dn{--d:34px}
html[data-lay=d] #sList div{display:flex;align-items:center;justify-content:space-between;gap:12px;height:44px;color:var(--soft);white-space:nowrap}
html[data-lay=d] #sList em{font:italic 400 19px/1 var(--en);font-variant-numeric:lining-nums tabular-nums}
html[data-lay=d] #sList .done{color:var(--mute)}
html[data-lay=d] #sList .on{color:var(--ink);font-weight:600}
html[data-lay=d] #sList .on span{padding-bottom:4px;border-bottom:2px solid var(--acc);margin-bottom:-6px}
html[data-lay=d] #sRead{position:absolute;left:var(--cr);top:var(--rim);margin:0;min-height:0;font-size:72px;color:var(--acc)}
html[data-lay=d] #sRead small{margin-left:10px;font-size:26px}
html[data-lay=d] #pB{position:absolute;left:var(--cr);right:0;top:calc(var(--rim) + 92px);bottom:30px;display:flex;flex-direction:column}
html[data-lay=d] #meter{flex:none;margin:0}
html[data-lay=d] #panel .btns{margin:auto 0 0;gap:28px;pointer-events:auto}
html[data-lay=d] #motion{position:absolute;left:var(--cr);bottom:94px;height:44px;margin:0;pointer-events:auto} /* 平板横着拿也走这套，摇那一步它会出来 */
/* 右栏离杯壁近的屏幕，刻度收小一号，不然字会伸进右栏压到主按钮 */
html[data-lay=d] #mark.s i{width:12px}html[data-lay=d] #mark.s b{left:16px;font-size:17px}html[data-lay=d] #mark.s b.l{font-size:14px}
html[data-lay=d] #note{font-size:24px;white-space:normal}html[data-lay=d] #note span{max-width:5.2em;text-wrap:balance}html[data-lay=d] #note svg{width:44px;margin-left:-12px}
@media(max-width:1319px){html[data-lay=d] #panel .btns{gap:16px}html[data-lay=d] #hold{padding:0 24px}}
@media(max-width:1249px){html[data-lay=d] #sRead{font-size:56px}html[data-lay=d] #sRead small{font-size:20px}html[data-lay=d] #fRead small{font-size:14px}}
@media(max-height:759px){html[data-lay=d] #fStat p{-webkit-line-clamp:2}}
@media(max-height:660px){html[data-lay=d] #fStat b{font-size:min(22px,var(--cl)/11.3)}html[data-lay=d] #fStat p{margin-top:4px;font-size:13px;line-height:18px;-webkit-line-clamp:1}html[data-lay=d] #fStat p span{display:none}
  html[data-lay=d] #fRead{font-size:40px}html[data-lay=d] #fIn{top:calc(var(--rim) + 42px);line-height:18px}}

/* “全部原料”层：左边分类，右边格子，各滚各的 */
`],
  /* 电脑上工具两行的先后和手机不同。挪真的按钮，不用 CSS 的 order：Tab 走的顺序要和看到的一样 */
  [A, `relay.w = w; geo.dirty = dirty = true;`, `relay.w = w; geo.dirty = dirty = true; { const T = document.querySelector('.tools'), a = document.activeElement; for (const t of (l === 'd' ? 'glass undo clear ice stir shake' : 'ice stir shake glass undo clear').split(' ')) T.append(T.querySelector(\`[data-t=\${t}]\`)); T.contains(a) && a.focus({ preventScroll: true }); }`],
  /* 刻度右边要留 100 像素才放得下“22.5 ml” */
  [A, `    for (const k in o) s.setProperty('--' + k, o[k] + 'px');
`, `    for (const k in o) s.setProperty('--' + k, o[k] + 'px'); $('mark').classList.toggle('s', L.xr - W / 2 - (E.G.rocks.rmax + .25) * H / hr < 100);
`],
  /* 自由调：左上判语加手里这瓶；右栏合计和清单 */
  [A, `    else put('fStat', s ?`, `    else if (lay === 'd') {
      put('fStat', \`<b>\${s ? clauses(verdict(d), 11, 2) : '选一瓶，按住倒'}</b><p>\${hand}<span>。家里没有的话：\${esc(g.sub || '自己加的原料')}</span></p>\`);
      const n = clamp(Math.floor((geo.L ? geo.L.bottom - geo.L.rim - 268 : 0) / 30), 0, 5), P = d.items.length > n ? d.items.filter(i => i.id !== g.id).slice(-n) : d.items; // 放不下时，手里这瓶上面的大数字已经写了，让给别的
      put('fIn', (s ? \`杯里共 \${Math.round(v)} ml，\${deg}\` : '杯子还是空的') + (n && s ? P.map(i => \`<button type="button" tabindex="-1" data-g="\${esc(i.id)}"\${i.id === g.id ? ' class="on"' : ''}><span>\${esc(ing(i.id).zh)}</span><em>\${Math.round(i.ml)}</em></button>\`).join('') : ''));
    } else put('fStat', s ?`],
  [A, `    const b = e.target.closest('button[data-t]'); if (!b || !cur) return; const t = b.dataset.t;`, `    const r = e.target.closest('#fIn button'); if (r && cur && cur.g.id !== r.dataset.g) return take(ing(r.dataset.g), true);
    const b = e.target.closest('button[data-t]'); if (!b || !cur) return; const t = b.dataset.t;`],
  /* 按配方：左栏下面整张清单 */
  [A, `  let kb = false; addEventListener('keydown', () => kb = true, true);`, `  /* 左栏的整张清单走到第几步。放不下时把当前一步摆在中间，上下还有的那一头渐隐 */
  const listTo = i => { const L = $('sList'); [...L.children].forEach((x, k) => x.className = k < i ? 'done' : k === i ? 'on' : ''); const x = L.children[i]; if (!x || !L.clientHeight) return; L.scrollTop = x.offsetTop - (L.clientHeight - x.offsetHeight) / 2; L.classList.toggle('up', L.scrollTop > 2); L.classList.toggle('dn', L.scrollTop + L.clientHeight < L.scrollHeight - 2); };
  let kb = false; addEventListener('keydown', () => kb = true, true);`],
  [A, `$('bProg').innerHTML = steps.map(() => '<i></i>').join(''); show(0);`, `$('bProg').innerHTML = steps.map(() => '<i></i>').join(''); $('sList').innerHTML = steps.map(s => \`<div><span>\${esc(s.i ? s.g.zh : TXT[s.t](s)[0])}</span><em>\${esc(s.i ? amt(s.i).replace(/（.*）/, '') : s.t === 'ice' && s.size >= 1 && s.n > 1 ? \`\${s.n} 块\` : '')}</em></div>\`).join(''); show(0);`],
  /* 滚轮往下是倒酒，只在中间杯子那一块算：左右栏里滚是在翻酒架 */
  [A, `if (!cur || e.deltaY <= 0) return; SND.unlock(); hold(true);`, `if (!cur || e.deltaY <= 0 || (root.dataset.lay === 'd' && geo.L && (e.clientX < geo.L.xl || e.clientX > geo.L.xr))) return; SND.unlock(); hold(true);`],
  [A, `label = null; hud(true); if (kb &&`, `label = null; listTo(i); $('sTip').textContent = \`\${['stir', 'shake', 'rim'].includes(cur.t) ? '按住空格键也行' : '按住画面或空格键也行'}，回车跳过\`; hud(true); if (kb &&`],
  [A, `lim: 2 * Math.min(W / 2 - xl, xr - W / 2) / 1.25 };
    }
  }`, `lim: 2 * Math.min(W / 2 - xl, xr - W / 2) / 1.25 }; if (cur && cur.t !== 'free') requestAnimationFrame(() => listTo(si));
    }
  }`],
  /* 手写批注：电脑新排法用窄的那种写法，放在杯口左上，不进左栏 */
  [A, `el = $('note'), n = narrow(), lay = root.dataset.lay; if (!geo.note)`, `el = $('note'), lay = root.dataset.lay, n = narrow() || lay === 'd'; if (!geo.note)`],
  [A, `const x = Math.max(geo.note + (n ? 18 : geo.right + 14), q[0] - (n ? -14 : 12)); el.style.transform = \`translate(\${(x - geo.note).toFixed(1)}px,\${(q[1] - (n ? geo.noteH + 22 : x > q[0] - 11 ? 52 : 34)).toFixed(1)}px) rotate(-5deg)\`;`, `const x = Math.max(geo.note + (lay === 'd' ? geo.L ? geo.L.xl + 14 : 0 : n ? 18 : geo.right + 14), q[0] - (lay === 'd' ? 6 : n ? -14 : 12)); el.style.transform = \`translate(\${(x - geo.note).toFixed(1)}px,\${(q[1] - (n ? geo.noteH + (lay === 'd' ? 14 : 22) : x > q[0] - 11 ? 52 : 34)).toFixed(1)}px) rotate(-5deg)\`;`],
  [A, `(lay === 'p' && geo.L ? q[1] - geo.noteH - 22 > geo.L.cap : !n || q[1] > 150) && !(n && (s.flow > 0 || s.t === 'shake'))`, `(lay && geo.L ? q[1] - geo.noteH - 14 > (geo.L.cap || 84) + 8 : !n || q[1] > 150) && !(narrow() && (s.flow > 0 || s.t === 'shake'))`],
];

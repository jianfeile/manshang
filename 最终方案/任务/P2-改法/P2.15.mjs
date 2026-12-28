/* P2.15 折叠屏展开、横着拿（触摸屏、宽 600 以上、看得见的高度 540 以上，又够不上电脑排法的）：也用手机这套排法，杯子在正中、工具在左、酒在右。
   原来这种屏幕走老排法，按钮全在左边。2026-12-24 项目主人拿真手机试的时候发现的；样子先发给他看，点了头才写进网站。
   用鼠标的窄窗口不变，还是老排法。
   要和 P2.17 一起写，别单独上：手机底下那条横线占的地方，是 P2.17 里才减掉的，单写这一步，“倒掉”会挤进左上角的字。 */
const A = 'js/app.js', C = 'css/style.css';
export default [
  [A, `(W >= 1000 && seen() >= 600 ? 'd' : '');\n`, `(W >= 1000 && seen() >= 600 ? 'd' : touch && W >= 600 && seen() >= 540 ? 'p' : ''); // 最后这一种：折叠屏展开、横着拿\n`],
  /* 杯子多大：手机骨架一律用手机的数，横着拿也一样。成绩卡还是左右两栏，照旧 */
  [A, `const up = res ? 2.6 : wide ? 6.4 : 5.6, top = low ? 34 : wide ? 26 : (res ? 76 : 54) + geo.sat;`, `const L = geo.L, wd = wide && !(L && root.dataset.lay === 'p'), up = res ? 2.6 : wd ? 6.4 : 5.6, top = low ? 34 : wd ? 26 : (res ? 76 : 54) + geo.sat;`],
  [A, `const L = geo.L, fit = (q, sh) => { let h = Math.max((sh ? wide ? 18.5 : 21.5 : q.H + up) * H / Math.max(120, bottom - top), wide ? 19.5 : 0); if (L) h = Math.max(h, L.cap ? (sh ? wide ? 22.5 : 17.64 : q.H)`, `const fit = (q, sh) => { let h = Math.max((sh ? wd ? 18.5 : 21.5 : q.H + up) * H / Math.max(120, bottom - top), wd ? 19.5 : 0); if (L) h = Math.max(h, L.cap ? (sh ? wd ? 22.5 : 17.64 : q.H)`],
  /* 手写批注：摆的位置、什么时候收起来，都跟手机竖着拿一样 */
  [A, `lay = root.dataset.lay, n = narrow() || lay === 'd'; if (!geo.note)`, `lay = root.dataset.lay, n = narrow() || !!lay; if (!geo.note)`],
  [A, `&& !(narrow() && (s.flow > 0 || s.t === 'shake'))`, `&& !((narrow() || lay === 'p') && (s.flow > 0 || s.t === 'shake'))`],
  /* 用手指拖摇壶，最高拖到哪 */
  [A, `SH.ty = clamp((SH.oy - p.clientY) / perCm(), -2, narrow() ? 8 : 11)`, `SH.ty = clamp((SH.oy - p.clientY) / perCm(), -2, narrow() || root.dataset.lay === 'p' ? 8 : 11)`],
  /* 样式：横屏底子里有几条是给左栏用的，在手机骨架里收回来。#panel .btns 那一条不能少，少了“按住倒”按不动 */
  [C, `/* 电脑：#free、#panel 的框从屏幕顶到杯底线`, `/* 横着、够不上电脑排法的触摸屏（折叠屏展开横着拿）也用手机这套：把横屏底子里的几条收回来 */
@media(min-width:560px) and (min-aspect-ratio:6/5){
html[data-lay=p] #panel{transform:none;width:auto;max-height:none}
html[data-lay=p] #panel .btns,html[data-lay=p] #motion{pointer-events:auto;touch-action:none}
html[data-lay=p] #panel h2{margin-left:0}
html[data-lay=p] #sStep{margin-bottom:0}
html[data-lay=p] #sHint{max-width:none}
html[data-lay=p] #sRead{margin-top:0;min-height:0}
html[data-lay=p] .btns .main{flex:1;padding:0 10px;min-height:58px}
html[data-lay=p] #free .chips{background:none}
html[data-lay=p] #result[hidden]~#toast{left:50%}
html[data-lay=p] #note{font-size:24px;white-space:normal}html[data-lay=p] #note>span{width:min-content}html[data-lay=p] #note span span{display:inline-block;white-space:nowrap}html[data-lay=p] #note svg{width:44px}}

/* 电脑：#free、#panel 的框从屏幕顶到杯底线`],
  [C, `（1080p 笔记本系统放大 150%、折叠屏展开横着）走的是老排法`, `（1080p 笔记本系统放大 150%、拉得很窄的电脑窗口）走的是老排法`],
];

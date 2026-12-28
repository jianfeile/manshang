/* P3.3 甲“五个一行”，和手机顶栏给“入门”留的排法。**等项目主人在《05》第 5 项挑了甲才写**；挑了乙（横着滑），样式在 最终方案/工具/回归/P3/mock.mjs 的 CSS.slide 里，另写。
   三个页签时一个点都不变：样式只在页签超过三个（#lTitle.many）时才生效；顶栏的样式要等 header 有了 more 这个类才生效，类到 P6 加“入门”的时候再加。
   先要有 P3.2（用到 COLS）。 */
export default [
  ['js/app.js', `function list() {`, `function list() { $('lTitle').classList.toggle('many', COLS.length > 3);`],
  /* 760 以下、页签多于三个时写成“酒柜”（顶栏本来就这么叫） */
  ['index.html', `aria-pressed="false">我的酒柜</button>`, `aria-pressed="false"><span class="my">我的</span>酒柜</button>`],
  /* 12.9 = 5 个两字页签 × 2.02 + 4 个间距 × .7；48 是左右留白。按钮不许被压窄，不然“酒单”两个字会在按钮里折成两行 */
  ['css/style.css', `#lTitle button{font:inherit;`, `@media(max-width:619px){#lTitle.many{flex-wrap:nowrap;font-size:min(clamp(27px,8.4vw,36px),calc((100vw - 48px)/12.9))}}@media(max-width:759px){#lTitle.many .my{display:none}}#lTitle.many button{flex:none;white-space:nowrap}\n#lTitle button{font:inherit;`],
  ['css/style.css', `@media(max-width:350px){header{gap:0 14px}nav{gap:14px}}`, `@media(max-width:350px){header{gap:0 14px}nav{gap:14px}}\n@media(max-width:400px){header.more{gap:0 14px}header.more nav{gap:14px}}`],
];

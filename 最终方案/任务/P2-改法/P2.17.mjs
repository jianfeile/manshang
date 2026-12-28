/* P2.17 矮屏幕也用手机这套排法：能用的高度 458 到 539 的，原来一律退回老排法，现在底栏收 16 像素、左上角的字少一行，别的照旧。
   能用的高度 = 看得见的高度，减去手机底下那条横线占的（底部安全区）。
   哪些屏幕会这么矮：小手机地址栏全露着的时候；把网站放在 Claude 的网页里打开的时候（顶上多一条，少四十多像素，项目主人那台折叠屏合上正好从 540 掉到四百九）。
   2026-12-24 晚上做远程链接的时候发现的。还没写进网站。接在 P2.15 后面套。
   458 是算出来的：左边五个工具按钮的高 =（高 − 底栏 108 − 字块 140 − 缝 10）÷ 5。478 以上够 44；458 正好 40，宽有 60 多，手指还点得准；再矮就回老排法。
   2026-12-25 复查以后补了四处：① 减掉底下那条横线占的地方。项目主人那台手机展开横着拿，横线占 34，原来没减，“倒掉”伸进左上角的字里 19 像素；② 高不到 340 的，按配方调也收紧，原来在那个链接里横着拿，98 杯里有 33 杯的主按钮会掉出屏幕底边；340 到 369 的（一般手机在浏览器里横着拿，多半是这么高）也一起收，原来倒过三样，工具那一行就有小一半在屏幕外面；③ 同一档里高 304 以上的，按钮的高恢复到 44（“搅”“摇”还是窄，只有 25 宽，老排法原来就这样）；④ 宽 700 以上，弹层浮在屏幕中间，碰不到底边，底下那排按钮不再给横线留地方。871×499 又带横线的时候，那一截会盖住“加一样”，点不到。 */
const A = 'js/app.js', C = 'css/style.css';
export default [
  [A, `const layNow = () =>`, `const tall = () => seen() - (parseFloat(getComputedStyle(root).getPropertyValue('--b')) || 0); // 手机这套排法真正能用的高：再减去手机底下那条横线占的
  const layNow = () =>`],
  [A, `narrow() ? (W >= 320 && seen() >= 540 ? 'p' : '') : (W >= 1000 && seen() >= 600 ? 'd' : touch && W >= 600 && seen() >= 540 ? 'p' : '');`, `narrow() ? (W >= 320 && tall() >= 458 ? 'p' : '') : (W >= 1000 && seen() >= 600 ? 'd' : touch && W >= 600 && tall() >= 458 ? 'p' : '');`],
  /* 矮不矮记在 <html data-low> 上，样式照着收 */
  [A, `const l = layNow(), w = l === 'p' && W >= 600; if (root.dataset.lay === l && relay.w === w) return; root.dataset.lay = l; relay.w = w;`, `const l = layNow(), w = l === 'p' && W >= 600, s = l === 'p' && tall() < 540; if (root.dataset.lay === l && relay.w === w && relay.s === s) return; root.dataset.lay = l; relay.w = w; relay.s = s; root.toggleAttribute('data-low', s);`],
  [A, `geo.L = { xl: rail, xr: W - rail, yb, bottom: yb - (geo.bar >= 700 ? 56 : 44), lim:`, `geo.L = { xl: rail, xr: W - rail, yb, low: relay.s, bottom: yb - (relay.s && free ? 36 : geo.bar >= 700 ? 56 : 44), lim:`],
  [A, `cap: (W < 760 ? 158 : 176) + geo.sat };`, `cap: (relay.s ? free ? 140 : 158 : W < 760 ? 158 : 176) + geo.sat };`],
  /* 杯口上面留多少：480 以下原来换成老排法的数，手机骨架里不换 */
  [A, `top = low ? 34 : wd ? 26 :`, `top = low && !L ? 34 : wd ? 26 :`],
  /* 五个工具按钮分左边那条带的高：顶上贴着字块，底下贴着分类 */
  [A, `tb: L.yb && L.yb - 8 - L.rim < 252 ? 44 : 48 };`, `tb: L.low ? clamp(Math.floor((L.yb - L.cap - 10) / 5), 40, 48) : L.yb && L.yb - 8 - L.rim < 252 ? 44 : 48 };`],
  /* 左上角的判语，矮屏幕最多两行；名字太长、两行放不下的（高度牙买加朗姆），让判语占三行，底下那行数字先不写 */
  [A, `if (lay === 'p') put('fStat', s ? \`<b>\${clauses(verdict(d), Math.floor(Math.min(300, W / 2 - 32) / 17), 3)}</b><p>\${W < 375 ? '' : \`\${d.items.length} 样 · \`}\${Math.round(v)} ml · \${deg}</p>\` : \`<b>选一瓶，按住倒</b><p>\${hand}</p>\`);`, `if (lay === 'p') { const t = s && verdict(d), per = Math.floor(Math.min(300, W / 2 - 32) / 17), z = s && clauses(t, per, relay.s ? 2 : 3); put('fStat', s ? \`<b>\${z}</b>\${relay.s && z[0] !== '<' && t.length > per * 2 ? '' : \`<p>\${W < 375 ? '' : \`\${d.items.length} 样 · \`}\${Math.round(v)} ml · \${deg}</p>\`}\` : \`<b>选一瓶，按住倒</b><p>\${hand}</p>\`); }`],
  [C, `/* 横着、够不上电脑排法的触摸屏（折叠屏展开横着拿）也用手机这套`, `/* 矮屏幕：能用的高度 458 到 539。顶栏一律用窄的，底栏收 16，字块少一行 */
html[data-lay=p][data-low] #bar header{height:calc(var(--t) + 62px)}
html[data-lay=p][data-low] :is(#fStat,#sTop){top:calc(var(--t) + 58px)}
html[data-lay=p][data-low] :is(#fShelf,.tools){bottom:calc(116px + var(--b))}
html[data-lay=p][data-low] .tools [data-t=clear]{margin-bottom:8px}
html[data-lay=p][data-low] #fStat{height:74px}
html[data-lay=p][data-low] #fB{height:calc(108px + var(--b))}
html[data-lay=p][data-low] #pB{height:calc(76px + var(--b))}
html[data-lay=p][data-low] #fCat{bottom:calc(62px + var(--b))}
html[data-lay=p][data-low] :is(#free,#panel) .btns{bottom:calc(10px + var(--b));height:50px}
html[data-lay=p][data-low] :is(#free,#panel) .btns .main{min-height:50px}
html[data-lay=p][data-low] :is(#fB,#pB)::before{height:calc(62px + var(--b))}
html[data-lay=p][data-low] #sRead{top:calc((var(--rim) + 100% - 84px - var(--b))/2 - 34px)}
html[data-lay=p][data-low] #fRead{top:calc((var(--rim) + 100% - 116px - var(--b))/2 - 40px)}
html[data-lay=p][data-low] #motion{bottom:calc(78px + var(--b))}
html[data-lay=p][data-low] #result[hidden]~#toast{bottom:calc(83px + var(--b))}
html[data-lay=p][data-low] #panel:not([hidden]):has(#motion:not([hidden]))~#result[hidden]~#toast{bottom:calc(129px + var(--b))}
html[data-lay=p][data-low] #free:not([hidden])~#result[hidden]~#toast{bottom:calc(115px + var(--b))}

/* 横着、够不上电脑排法的触摸屏（折叠屏展开横着拿）也用手机这套`],
  /* 弹层浮在屏幕中间的（宽 700 以上），底下那排按钮不给横线留地方 */
  [C, `#dBody .btns .main{flex:1 0 150px;min-height:52px}`, `@media(min-width:700px){#dBody .btns{padding-bottom:6px;margin-bottom:0}}
#dBody .btns .main{flex:1 0 150px;min-height:52px}`],
  /* 手机横着拿、高不到 370 的（折叠屏合上横着拿：直接打开是 308，在 Claude 的网页里是 264；一般手机带着浏览器的上下两条，三百四到三百六）。走的是老排法，左栏最多要 316，上头还有顶栏，“按住倒”和工具掉到屏幕外面。
     把左栏收到 208 起：五行挨着放，全露得出来。不到 340 的，判语和说明各只占一行；340 以上放得下两行，不截。只管这么矮的，844×390 那些不动 */
  [C, `/* 画不出 3D 的浏览器：只留酒谱 */`, `/* 横着又特别矮：左栏挤进两百来像素。--k 是省下来的空，大头给按钮 */
@media(max-height:369px) and (min-width:560px) and (min-aspect-ratio:6/5){
html[data-lay=""] #free{--k:0px;gap:var(--k);padding:0 11px;max-height:calc(100vh - 52px);max-height:calc(100dvh - 52px)}
@supports(height:1dvh){html[data-lay=""] #free{--k:clamp(0px,calc((100dvh - 264px)/10),4px)}}
html[data-lay=""] #fStat b{margin:0;font-size:15px;line-height:22px}html[data-lay=""] #fStat p{margin:0;font-size:13px;line-height:20px;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
html[data-lay=""] #fCat button{min-height:calc(40px + var(--k))}html[data-lay=""] #shelf{padding-top:0;padding-bottom:0}html[data-lay=""] #shelf button{min-height:calc(42px + var(--k))}
html[data-lay=""] #free .btns{margin-top:0}html[data-lay=""] #free .btns .main{min-height:44px}html[data-lay=""] .tools button{min-height:calc(40px + var(--k))}
html[data-lay=""] #sStep{line-height:20px}html[data-lay=""] #panel h2{font-size:min(26px,36vw/(max(8,var(--n,8)) + .1));line-height:30px;white-space:nowrap}
html[data-lay=""] #sHint{margin-top:2px;min-height:0;font-size:13px;line-height:18px}
html[data-lay=""] #sRead{margin-top:4px;font-size:36px}html[data-lay=""] #meter{margin-top:6px}html[data-lay=""] #panel .btns{margin-top:8px}html[data-lay=""] #panel .btns .main{min-height:44px}
}
@media(max-height:339px) and (min-width:560px) and (min-aspect-ratio:6/5){html[data-lay=""] #fStat :is(b,p){display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}

/* 画不出 3D 的浏览器：只留酒谱 */`],
];

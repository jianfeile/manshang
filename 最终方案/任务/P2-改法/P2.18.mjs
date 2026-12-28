/* P2.18 复查以后定下来的小改，还没写进网站。2026-12-25 方案会话定的：每一条都有人在真实页面里重现过毛病、试过改法，又请没参与的人反驳过。
   只要有 P2.13 就能写，不等 P2.15、P2.17、“点开看介绍”；那几样以后照样套得上（都试过）。
   不在这里面的：B6（触控板捏合）、I1（苹果手机按住会选中字）并进“点开看介绍”一起写；放 5、6 块冰写成“四块”先不改。 */
const A = 'js/app.js', C = 'css/style.css', D = 'js/data.js', M = 'js/masters.js', I = 'index.html';
export default [

  /* ======== 一、复查新吧台时补的三处 ======== */
  /* 只用键盘、一路按回车让它代做的人：到“放一块大冰”焦点交给了主按钮，下一步“替我来”又出来了，焦点没还回去，“滤进杯子”要按四下。记住焦点是从“替我来”挪走的，它一回来就还给它 */
  [A, `  function show(i) {
    const lost = document.activeElement === $('auto'); stir_();`,
    `  let autoBack = false; function show(i) {
    const lost = document.activeElement === $('auto') || (autoBack && document.activeElement === $('hold')); stir_();`],
  [A, `if (lost && $('auto').hidden) $('hold').focus({ preventScroll: true }); else if (kb && !ptr &&`,
    `autoBack = lost && $('auto').hidden; if (lost) $(autoBack ? 'hold' : 'auto').focus({ preventScroll: true }); else if (kb && !ptr &&`],
  /* 老排法、高 481 到 579 的横窗口（1366×768 的笔记本系统放大 125% 就是这么高）：工具那一行还掉在左栏外面 */
  [C, 'html[data-lay=""] #shelf{min-height:0;max-height:none;padding-bottom:12px;-webkit-mask-image:linear-gradient(#000 calc(100% - 14px),transparent);mask-image:linear-gradient(#000 calc(100% - 14px),transparent)}}',
    `html[data-lay=""] #shelf{min-height:0;max-height:none;padding-bottom:20px;scroll-padding-bottom:20px;-webkit-mask-image:linear-gradient(#000 calc(100% - 14px),transparent);mask-image:linear-gradient(#000 calc(100% - 14px),transparent)}}
@media(min-width:560px) and (min-aspect-ratio:6/5) and (min-height:481px) and (max-height:579px){html[data-lay=""] #free{gap:5px}html[data-lay=""] .tools{flex-wrap:nowrap;gap:0}html[data-lay=""] .tools button{white-space:nowrap;padding:0 min(7px,calc(3.55vw - 16px))}html[data-lay=""] #fStat b{font-size:20px}}`],
  /* 同一种窗口：用键盘在酒架里往下走，走到的那一格贴着底边，红框的底边被渐隐淡掉了。停在底边上面 20 像素（框比格子还多出 6；上面那条样式里 #shelf 底下留的 20 和 scroll-padding-bottom 也是为这个） */
  [A, `[t, p] = (s.id === 'shelf' && { p: [14, 62], d: [14, 26] }[root.dataset.lay]) || [0, 0];`,
    `[t, p] = s.id === 'shelf' ? { p: [14, 62], d: [14, 26] }[root.dataset.lay] || [0, 20] : [0, 0];`],

  /* ======== 二、原来就有的毛病，改法备在 验收/P2/没写进网站的改法/，2026-12-25 复查过才定的 ======== */
  /* C3 冰照实写：一块写“一块”、两块写“两块”，配方单里也是；倒满的一杯存得进酒单 */
  [A, 'const edit = d && d.mine, opt =',
    'const edit = d && d.mine, few = src && !src.big && !src.crushed && src.ice < 3 ? src.ice || 0 : 0, opt ='],
  [A, `\${[[0, '不加'], [1, '一块大冰'], [3, '三块'], [4, '四块'], [18, '碎冰']]`,
    `\${[[0, '不加'], ...(few ? [[['1.0', 2][few - 1], ['一块', '两块'][few - 1]]] : []), [1, '一块大冰'], [3, '三块'], [4, '四块'], [18, '碎冰']]`],
  [A, '(src ? (src.crushed ? 18 : [0, 1, 3, 3, 4][Math.min(4, src.ice || 0)]) : 0) === v',
    `(src ? (src.crushed ? 18 : few ? ['1.0', 2][few - 1] : [0, 1, 3, 3, 4][Math.min(4, src.ice || 0)]) : 0) === v`],
  [A, `big: n === 1 ? 1 : 0, garn: $('wD').value`,
    `big: $('wI').value === '1' ? 1 : 0, garn: $('wD').value`],
  [A, `iceT = d.crushed ? '碎冰' : '冰块', mud =`,
    `iceT = d.crushed ? '碎冰' : '冰块', few = d.big ? '一块大冰' : d.crushed ? '' : ['', '一块冰', '两块冰'][d.ice] || '', mud =`],
  [A, 'd.big ? `滤进放了一块大冰的${G}`',
    'few ? `滤进放了${few}的${G}`'],
  [A, '(d.big ? `${G}里放一块大冰` : `${G}装满${iceT}`)',
    '(few ? `${G}里放${few}` : `${G}装满${iceT}`)'],
  /* C5 开着两个标签页：存酒、删酒、点家里有什么、自己加原料、打开分享码之前，先按本机里存的来，两边不再互相盖掉 */
  [A, 'function keepMine() {',
    `/* 别的标签页可能刚改过酒单、加过原料，动之前先按本机里存的来 */
  const syncIng = () => { for (const c of arr('ing')) if (!customList.some(x => x.id === c.id)) { customList.push(c); addCustom(c); } }, sync = () => { syncIng(); const L = store.get('mine', null); if (Array.isArray(L)) mine.splice(0, mine.length, ...L.filter(x => x && Array.isArray(x.items)).map(fit)); };
  function keepMine() {`],
  [A, 'function saveMine(r) { if (!r.mine) return;',
    'function saveMine(r) { if (!r.mine) return; sync();'],
  [A, 'if (b.dataset.sure) { const i = mine.findIndex(x => x.id === d.id);',
    'if (b.dataset.sure) { sync(); const i = mine.findIndex(x => x.id === d.id);'],
  [A, `customList.push(c); store.set('ing', customList);`,
    `syncIng(); customList.push(c); store.set('ing', customList);`],
  [A, 'for (let i = 0; i < k; i++) { const id = b[p++], hi = b[p++]',
    'syncIng(); for (let i = 0; i < k; i++) { const id = b[p++], hi = b[p++]'],
  [A, `own.has(id) ? own.delete(id) : own.add(id); store.set('own', [...own]);`,
    `own.has(id) ? own.delete(id) : own.add(id); { const o = new Set(arr('own')); own.has(id) ? o.add(id) : o.delete(id); store.set('own', [...o]); }`],
  /* C8 换到窄杯子时，把“冰少了”说出来 */
  [A, '`${serve.g.zh}小，洒了 ${Math.round(lost)} ml` : serve.g.zh);',
    '`${serve.g.zh}小，洒了 ${Math.round(lost)} ml` : o.ice.length > serve.ice.length ? `${serve.g.zh}窄，冰只留了 ${serve.ice.length} 块` : serve.g.zh);'],
  /* C10 自由调起名起到一半关掉，再打开还在；倒掉重来就清空 */
  [A, 'let kept = null, saved = false;',
    'let kept = null, saved = false, jot = {};'],
  [A, 'if (!k) for (const u of undo) dump(u.cup);',
    'if (!k) { jot = {}; for (const u of undo) dump(u.cup); }'],
  [A, `if (t === 'clear') { snapFree();`,
    `if (t === 'clear') { jot = {}; snapFree();`],
  [A, `compose_({ ...d, zh: '', line: '', taste: guess(d), garn: [],`,
    `compose_({ ...d, zh: jot.zh || '', line: jot.line || '', taste: guess(d), garn: jot.garn || [],`],
  [A, `const keep = () => { if (!d && $('wSave')) store.set('draft', shape()); };`,
    `const keep = () => { if (!$('wSave')) return; if (!d) store.set('draft', shape()); else if (!edit) jot = shape(); };`],
  /* H3 自制的、家里就有的、可以不放的那 17 样，替代说明写得读得通 */
  [A, `line: g.sub ? \`家里没有的话，可以换成：\${g.sub}\` : ''`,
    `line: !g.sub ? '' : /^(自己做|家里|可以不放)/.test(g.sub) ? noSub(g) : \`家里没有的话，可以换成：\${g.sub}\``],
  [A, `say = s => s.startsWith('自己做') ? s : \`没有的话：\${s}\``,
    'say = s => /^(自己做|家里)/.test(s) ? noSub({ sub: s }) : `没有的话：${s}`'],
  /* G1、G2 酒从口沿流出来：尖嘴的甜姜汁从嘴尖正中出来；口特别宽的 14 样（菠萝汁、蛋清、浓缩咖啡……）从最低的那道口沿出来 */
  [A, 'if (pouring && s.head > .02 && s.tail < .99) E.stream = { cup: v, from: [v.pos[0] + B.x + Math.sin(B.a) * .35 - Math.cos(B.a) * .32, B.y - Math.cos(B.a) * .35 - Math.sin(B.a) * .32, 0],',
    `const lip = pouring && t !== 'strain' && s.g && BOT.has(s.g.id) ? lipOf(s.g.id) : 1, q = lip < .4 ? lip * .1 : lip > 2 ? lip - .45 : .32; if (lip < .4) r = Math.min(r, lip * .9); // 尖嘴的口很细，酒从正中出来，也不比口粗
    if (pouring && s.head > .02 && s.tail < .99) E.stream = { cup: v, from: [v.pos[0] + B.x + Math.sin(B.a) * .35 - Math.cos(B.a) * q, B.y - Math.cos(B.a) * .35 - Math.sin(B.a) * q, 0],`],
  [A, 'function bottleAt(g) {',
    `const botSc = z => clamp(12.2 / z.mouth, .44, .80) * (narrow() ? 1.12 : 1), lipOf = id => { const z = BOT.size(id); return Math.min(...BOT.DEF[id].body.filter(p => p[0] === z.mouth).map(p => p[1])) * botSc(z); }; // 瓶子画多大；瓶口在画面里有多粗（半径）
  function bottleAt(g) {`],
  [A, 'const z = BOT.size(g.id), sc = clamp(12.2 / z.mouth, .44, .80) * (narrow() ? 1.12 : 1), a = B.a;',
    'const z = BOT.size(g.id), sc = botSc(z), a = B.a;'],
  /* J4 横着、不够高的窗口，成绩卡最后一行切掉半截，改成渐渐淡掉 */
  [C, '#result.long .btns{position:sticky;bottom:-6px;',
    '#result.long::after{content:"";position:sticky;bottom:-6px;height:10px;margin-top:calc(-10px - clamp(12px,2.4vh,24px));background:linear-gradient(transparent,#f3f3f2);pointer-events:none}#result.long .btns{position:sticky;z-index:1;bottom:-6px;'],
  /* 首页第一屏：苹果手机上底下那一行（看配方、全部 98 杯）被切掉。按第一屏自己的高来裁 */
  [A, `const h = $('hero'); h.style.clipPath = lt < H ? \`inset(0 0 \${H - lt}px 0)\` : ''`,
    `const h = $('hero'), t = h.clientHeight; h.style.clipPath = lt < t ? \`inset(0 0 \${t - lt}px 0)\` : ''`],
  /* 溅起来的小珠子：浑的酒（橙汁、菠萝汁、蛋清、奶油）也用自己的颜色，原来是灰的。清的酒一点不变 */
  [A, 'const dropCol = c => c.tint().map(x => x * .8 + .16);',
    'const dropCol = c => { const a = c.liq.average(), k = Math.min(1, a[4] * 3); return c.tint().map((x, i) => (x * .8 + .16) * (1 - k) + Math.min(1, a[5 + i]) * k); };'],

  /* ======== 三、跑回归时新发现的 ======== */
  /* 搜不到酒的时候柜子收起来了，“没找到……”底下露出一截旧画面（切掉半截的酒杯）。柜子收起来时底下垫成纸色；以后点开新栏目、写着“正在取…”的时候也是同一回事 */
  [C, '#list{position:relative;z-index:4;min-height:100vh}',
    '#list{position:relative;z-index:4;min-height:100vh}#list:has(>#wall[hidden]){background:var(--paper)}'],

  /* ======== 四、几句说法。替代说明、判语、过敏提醒，和点开看的介绍对上 ======== */
  /* 替代说明 */
  [D, '加利安奴加一点草本苦精',
    '法国蒿草酒 Génépy，酒劲小一些'],
  [D, '少许肉桂和丁香',
    '别的芳香苦精，或橙味苦精'],
  [D, '气泡水加糖浆和柠檬汁，会少一点苦味',
    '气泡水加糖浆和柠檬汁，没有苦味'],
  [D, '阿佩罗，会更甜、没那么苦',
    '阿佩罗，没那么苦，酒劲不到一半'],
  [D, '石榴汁和白糖 1:1 煮化',
    '石榴汁和白糖 1:1 小火化开'],
  [D, '波特酒加一滴苦精',
    '波特酒加两甩苦精'],
  [D, '草莓果酱兑热水过滤',
    '覆盆子果酱兑热水过滤'],
  [M, `1.18, '#f5f0c8', 'tinted', 0, '接骨木花酒'`,
    `1.18, '#f5f0c8', 'tinted', 0, '接骨木花酒，会多出酒精'`],
  [M, '蜂蜜糖浆加一甩苦精',
    '杜林标 Drambuie，也是蜂蜜草本味的甜酒'],
  /* 芹菜苦精的度数：瓶子照着做的那款（The Bitter Truth）是 44 度，原来写成 5。只影响“绿园”一杯，约 14 度变约 15 度 */
  [M, `'Celery bitters', '苦精', 5,`,
    `'Celery bitters', '苦精', 44,`],
  /* 自由调的判语：甩过苦精的、放了汤力水的，也会被说成“没有酒精，谁都能喝” */
  [A, `return '没有酒精，谁都能喝'`,
    `return has(g => g.abv) ? '酒精很少，不到半度' : '这杯没放酒'`],
  /* 血腥玛丽调味汁里的伍斯特酱有鳀鱼，光看名字看不出来 */
  [A, `/* 含坚果、荞麦的原料，步骤最前面提醒一句 */
  const NUT = { orgeat: '杏仁', falernum: '杏仁', walnut: '核桃', buckw: '荞麦' };`,
    `/* 含坚果、荞麦这些、看名字又看不出来的原料，步骤最前面提醒一句 */
  const NUT = { orgeat: '杏仁', falernum: '杏仁', walnut: '核桃', buckw: '荞麦', bloodymix: '鱼（伍斯特酱里有鳀鱼）、大豆、麸质（小麦、大麦）、芥末' };`],
  /* 给搜索看的简介（页面上看不见）：经典 35 杯、大师 63 杯，盘尼西林算在大师那边，和页面、大师酒单.md 一样 */
  [I, '36 款经典酒',
    '35 款经典酒'],
  [I, '62 款作品，一格',
    '63 款作品，一格'],
  [I, '36 款经典鸡尾酒',
    '35 款经典鸡尾酒'],
  [I, '62 款作品，每一杯',
    '63 款作品，每一杯'],
];

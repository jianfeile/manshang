/* 这几条都没写进网站，等方案会话定（要不要、什么时候写）。都要先有 P2.13。每条 [原文, 新文]，原文必须恰好出现一次；动的不是 js/app.js 时第三个写文件名。
   套用：node 最终方案/验收/P2/没写进网站的改法/套用.mjs <网站目录，可以是副本> C3,C5…   不写要哪几条就列出来 */
export default {
  C3: { 说: '自由调的冰照实写：一块写“一块”、两块写“两块”，不再写成“一块大冰”“三块”；倒满的一杯存得进酒单（顺带把“两块显示成三块”那条已知问题也治了）', 改: [
    [`const edit = d && d.mine, opt =`, `const edit = d && d.mine, few = src && !src.big && !src.crushed && src.ice < 3 ? src.ice || 0 : 0, opt =`],
    [`\${[[0, '不加'], [1, '一块大冰'], [3, '三块'], [4, '四块'], [18, '碎冰']]`, `\${[[0, '不加'], ...(few ? [[['1.0', 2][few - 1], ['一块', '两块'][few - 1]]] : []), [1, '一块大冰'], [3, '三块'], [4, '四块'], [18, '碎冰']]`],
    [`(src ? (src.crushed ? 18 : [0, 1, 3, 3, 4][Math.min(4, src.ice || 0)]) : 0) === v`, `(src ? (src.crushed ? 18 : few ? ['1.0', 2][few - 1] : [0, 1, 3, 3, 4][Math.min(4, src.ice || 0)]) : 0) === v`],
    [`big: n === 1 ? 1 : 0, garn: $('wD').value`, `big: $('wI').value === '1' ? 1 : 0, garn: $('wD').value`],
  ] },
  C5: { 说: '开着两个标签页时，存酒、删酒之前先按本机里存的来：别处刚存的不会被盖掉，别处刚删的不会回来', 改: [
    [`function keepMine() {`, `const sync = () => { const L = store.get('mine', null); if (Array.isArray(L)) mine.splice(0, mine.length, ...L.filter(x => x && Array.isArray(x.items)).map(fit)); }; // 别的标签页可能刚改过酒单，动之前先按本机里存的来\n  function keepMine() {`],
    [`function saveMine(r) { if (!r.mine) return;`, `function saveMine(r) { if (!r.mine) return; sync();`],
    [`if (b.dataset.sure) { const i = mine.findIndex(x => x.id === d.id);`, `if (b.dataset.sure) { sync(); const i = mine.findIndex(x => x.id === d.id);`],
  ] },
  C8: { 说: '换到窄杯子时，把“冰少了”说出来（只加一句提示，换杯的规矩不变）', 改: [
    ["`${serve.g.zh}小，洒了 ${Math.round(lost)} ml` : serve.g.zh);", "`${serve.g.zh}小，洒了 ${Math.round(lost)} ml` : o.ice.length > serve.ice.length ? `${serve.g.zh}窄，冰只留了 ${serve.ice.length} 块` : serve.g.zh);"],
  ] },
  C10: { 说: '自由调起名起到一半关掉，再打开还在；倒掉重来就清空', 改: [
    [`let kept = null, saved = false;`, `let kept = null, saved = false, jot = {};`],
    [`if (!k) for (const u of undo) dump(u.cup);`, `if (!k) { jot = {}; for (const u of undo) dump(u.cup); }`],
    [`if (t === 'clear') { snapFree();`, `if (t === 'clear') { jot = {}; snapFree();`],
    [`compose_({ ...d, zh: '', line: '', taste: guess(d), garn: [],`, `compose_({ ...d, zh: jot.zh || '', line: jot.line || '', taste: guess(d), garn: jot.garn || [],`],
    [`const keep = () => { if (!d && $('wSave')) store.set('draft', shape()); };`, `const keep = () => { if (!$('wSave')) return; if (!d) store.set('draft', shape()); else if (!edit) jot = shape(); };`],
  ] },
  B6: { 说: '酒柜里“拿近了看”那层：Ctrl 加滚轮、触控板捏合照常缩放网页（现在被拦掉，没有反应）', 改: [
    [`if (!e.target.closest('#kInfo')) e.preventDefault();`, `if (!e.ctrlKey && !e.target.closest('#kInfo')) e.preventDefault();`],
  ] },
  J4: { 说: '横着、不够高的窗口（高 720 上下）成绩卡最后一行被切掉半截，改成从按钮上沿往上渐渐淡掉，看得出还能往下滑。只动样式', 改: [
    [`#result.long .btns{position:sticky;bottom:-6px;`, `#result.long::after{content:"";position:sticky;bottom:-6px;height:10px;margin-top:calc(-10px - clamp(12px,2.4vh,24px));background:linear-gradient(transparent,#f3f3f2);pointer-events:none}#result.long .btns{position:sticky;z-index:1;bottom:-6px;`, 'css/style.css'],
  ] },
  H3: { 说: '酒柜里拿近看一瓶：自制的、家里就有的、可以不放的那 17 样，替代说明写得读得通；配方单里酱油那一行也是', 改: [
    ["line: g.sub ? `家里没有的话，可以换成：${g.sub}` : ''", "line: !g.sub ? '' : /^(自己做|家里|可以不放)/.test(g.sub) ? noSub(g) : `家里没有的话，可以换成：${g.sub}`"],
    ["say = s => s.startsWith('自己做') ? s : `没有的话：${s}`", "say = s => /^(自己做|家里)/.test(s) ? noSub({ sub: s }) : `没有的话：${s}`"],
  ] },
  G1: { 说: '甜姜汁从尖嘴正中流出来：现在酒流的起点写死在瓶口中心下面 .32，尖嘴的口比这还细，姜汁看着是从嘴的下沿外面冒出来的。口细的按口的粗细来，别的 144 样不变', 改: [
    [`if (pouring && s.head > .02 && s.tail < .99) E.stream = { cup: v, from: [v.pos[0] + B.x + Math.sin(B.a) * .35 - Math.cos(B.a) * .32, B.y - Math.cos(B.a) * .35 - Math.sin(B.a) * .32, 0],`, `const lip = pouring && t !== 'strain' && s.g && BOT.has(s.g.id) ? lipOf(s.g.id) : 1, q = lip < .4 ? lip * .1 : .32; if (lip < .4) r = Math.min(r, lip * .9); // 尖嘴的口很细，酒从正中出来，也不比口粗\n    if (pouring && s.head > .02 && s.tail < .99) E.stream = { cup: v, from: [v.pos[0] + B.x + Math.sin(B.a) * .35 - Math.cos(B.a) * q, B.y - Math.cos(B.a) * .35 - Math.sin(B.a) * q, 0],`],
    [`function bottleAt(g) {`, `const botSc = z => clamp(12.2 / z.mouth, .44, .80) * (narrow() ? 1.12 : 1), lipOf = id => { const z = BOT.size(id); return Math.min(...BOT.DEF[id].body.filter(p => p[0] === z.mouth).map(p => p[1])) * botSc(z); }; // 瓶子画多大；瓶口在画面里有多粗（半径）\n  function bottleAt(g) {`],
    [`const z = BOT.size(g.id), sc = clamp(12.2 / z.mouth, .44, .80) * (narrow() ? 1.12 : 1), a = B.a;`, `const z = BOT.size(g.id), sc = botSc(z), a = B.a;`],
  ] },
  G2: { 说: '口特别宽的 14 样（菠萝汁、荔枝汁、椰浆、椰奶、蛋清、浓缩咖啡、抹茶、红薯泥、几样蜂蜜果酱糖浆）从最低的那道口沿流出来：现在从口的正中冒出来，罐沿是干的，看着像没打开。要先套 G1，写成 G1,G2', 改: [
    [`q = lip < .4 ? lip * .1 : .32;`, `q = lip < .4 ? lip * .1 : lip > 2 ? lip - .45 : .32;`],
  ] },
  I1: { 说: '苹果手机：酒柜里按住一瓶拿近了看，手指底下那几个字会被系统选中，弹出“拷贝 查询 翻译”挡住说明。拿近这一层不让选字。只动样式', 改: [
    [`#pk::backdrop{background:none}`, `#pk{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}\n#pk::backdrop{background:none}`, 'css/style.css'],
  ] },
};

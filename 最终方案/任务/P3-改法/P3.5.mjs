/* P3.5 点开栏目才加载（脚本、拼图、字体），打包工具按组 */
const A = "js/app.js";
const B = "dev/bake.html";
const C = "dev/shotd.mjs";
export default [
  [A, `BOT.cap = L.cols * (Math.floor(H / L.ch) + 4); };`, { 后面加: [`const PACKS = {}; /* 栏目文件清单：组名 → 按顺序加载的文件（相对 bot/），和 dev/cols.json 同名组的 run 一样。这一句保持单行，核对文件.mjs 要读 */`,
    `const pulled = {}, going = {}, ready = new Set(), pull = u => pulled[u] || (pulled[u] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = u; s.onload = () => ok(1); s.onerror = () => { s.remove(); delete pulled[u]; no(Error('没载到 ' + u)); }; document.head.append(s); }));`,
    `const need = n => going[n] || (PACKS[n] ? going[n] = PACKS[n].reduce((p, u) => p.then(() => pull(u)), Promise.resolve()).then(() => { ready.add(n); return 1; }, e => { delete going[n]; throw e; }) : Promise.reject(Error('没有这一组 ' + n)));`,
    `function wait(c) { $('lCount').textContent = '正在取…'; $('none').hidden = true; $('grid').innerHTML = ''; if (!dead) WALL.set([]); need(c.need).then(() => { if (c.font) colFont(c.font()); if (tab === c.id) list(); }, () => { if (tab !== c.id) return; $('lCount').textContent = ''; $('none').hidden = false; $('none').innerHTML = '<span role="alert"><button class="sub" id="again" type="button">没载到，点一下再试</button></span>'; $('again').onclick = () => { $(c.btn).focus({ preventScroll: true }); list(); }; }); }`,
    `const colFont = t => { const add = [...new Set(t)].filter(c => c >= '\\u3400' && !sayT.includes(c)).sort().join(''); if (!sayT || !add) return; sayT += add; (fullF ? Promise.resolve() : css('family=Noto+Serif+SC&text=' + encodeURIComponent(add))).then(() => document.fonts.load('40px "Noto Serif SC"', add)).then(relabel).catch(() => { }); };`] }],
  [A, `u.draw(L, q); fitLive();`,
    `if (u.need && !ready.has(u.need)) return wait(u); u.draw(L, q); fitLive();`],
  [A, `cols: COLS, setTab });`,
    `cols: COLS, setTab, need, packs: PACKS });`],
  [B, `const L = await (await fetch('/list')).json(); for (const f of L.b) await put('../js/b/' + f + '.js'); for (const f of L.art) await put('art/' + f + '.js'); const D = BOT.DEF,`,
    `const C = await fetch('cols.json?' + Date.now()).then(r => r.ok ? r.json() : { groups: {} }), g = new URLSearchParams(location.search).get('g'), G = g ? C.groups[g] : null, P0 = G ? G.page0 : 0; if (g && !G) throw Error('dev/cols.json 里没有这一组：' + g);
if (G) { await put('../js/labels.js'); for (const f of [...G.b, ...G.art]) await put('../' + f); } /* 只打这一组；先载基础位置表，后面查撞名 */
else { const off = new Set(Object.values(C.groups).flatMap(x => [...x.b, ...x.art])), L = await (await fetch('/list')).json(); for (const f of L.b) if (!off.has('js/b/' + f + '.js')) await put('../js/b/' + f + '.js'); for (const f of L.art) if (!off.has('dev/art/' + f + '.js')) await put('art/' + f + '.js'); } const D = BOT.DEF,`],
  [B, `out = { n: lo.length, lo: {}, hi: {} }; let bytes = 0;`, { 后面加: [`if (!ids.length) throw Error('一瓶都没载到，没有打'); if (G) { const bad = [...ids.filter(id => !/^[a-z][a-z0-9_-]*$/.test(id) || BOT.maps.hi[id]), ...Object.keys(big).filter(k => BOT.maps.lo[k])]; if (bad.length) throw Error('和基础组撞名，或 id 不合规矩：' + bad.join('、')); if (lo.length > 100) throw Error('这一组的拼图超过 100 页'); }`] }],
  [B, `out.lo[q.k] = [i,`,
    `out.lo[q.k] = [P0 + i,`],
  [B, `\`labels/sheet-\${i}.webp\``,
    `\`labels/sheet-\${P0 + i}.webp\``],
  [B, `await fetch('/save?f=js/labels.js', { method: 'POST', body: '/* 打包程序生成：每张酒标在图片里的位置 */\\nBOT.maps = ' + JSON.stringify(out) + ';\\n' });`,
    `await fetch('/save?f=js/labels' + (G ? '-' + g : '') + '.js', { method: 'POST', body: G ? '/* 打包程序生成（栏目 ' + g + '）：并进已有的位置表，不改 n */\\nObject.assign(BOT.maps.lo, ' + JSON.stringify(out.lo) + ');\\nObject.assign(BOT.maps.hi, ' + JSON.stringify(out.hi) + ');\\n' : '/* 打包程序生成：每张酒标在图片里的位置 */\\nBOT.maps = ' + JSON.stringify(out) + ';\\n' }).then(r => { if (!r.ok) throw Error('位置表存不进去（' + r.status + '）。改了 shotd.mjs 以后重启过渲染服务吗'); });`],
  [B, `document.title = JSON.stringify({ 瓶: ids.length,`,
    `document.title = JSON.stringify({ 组: g || '基础', 起始页: P0, 瓶: ids.length,`],
  [C, `!/^(js\\/labels\\.js|labels\\/`,
    `!/^(js\\/labels(-[a-z0-9]+)?\\.js|labels\\/`],
  [C, `if (u.pathname === '/bake') { const j = q.then(async () => {`,
    `if (u.pathname === '/bake') { const g = u.searchParams.get('g'); if (g !== null && !/^[a-z0-9]+$/.test(g)) { s.writeHead(400); return s.end('组名只能是小写字母和数字\\n'); } const j = q.then(async () => {`],
  [C, `/dev/bake.html?\` + Date.now() }`,
    `/dev/bake.html?\` + (g ? 'g=' + g + '&t=' : '') + Date.now() }`],
];

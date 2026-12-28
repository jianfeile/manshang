/* 走一遍要紧的步骤，哪步跟说好的不一样就报：node gn.mjs <副本名> <宽x高[t]> [只跑第几组] */
import { ui } from '../../../../../最终方案/工具/逐瓶复查/公用.mjs';
const [, , dir = 'hong-n', sz = '386x492t', only] = process.argv;
const t = sz.endsWith('t'), [w, h] = sz.replace('t', '').split('x').map(Number), PAGE = `/dev/out/${dir}/index.html`;

/* 页面里用的几样小东西 */
const PRE = `const z = 1; const w8 = t => new Promise(r => setTimeout(r, t)); const S = q => document.querySelector(q); const R = [];
const ok = (n, c, m) => R.push((c ? '对 ' : '★错 ') + n + (c ? '' : ' → ' + JSON.stringify(m)));
const vis = e => !!e && !e.hidden && getComputedStyle(e).display !== 'none' && e.getClientRects().length > 0;
const until = async (f, ms = 5000) => { const t0 = performance.now(); while (performance.now() - t0 < ms) { if (f()) return true; await w8(60); } return false; };
const top = () => Math.round(S('#shelf').getBoundingClientRect().top); const wines = () => APP.shown.filter(x => x.w).map(x => x.w);
const type = async s => { const q = S('#q'); q.focus(); q.value = s; q.dispatchEvent(new Event('input', { bubbles: true })); await w8(420); };
const enter = async () => { S('#q').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); await w8(1300); };\n`;

const G = {
  筛: `S('#quick [data-q=p]').click(); await w8(1300); ok('点按价钱，停在筛选条', Math.abs(top()) < 3, top());
    ok('价钱那排打开了', vis(S('#opts')) && S('#opts').innerText.includes('100–300'), S('#opts').innerText);
    const b = [...document.querySelectorAll('#opts button')].find(x => x.innerText.startsWith('100–300')); const n = +b.querySelector('i').textContent; b.click(); await w8(500);
    ok('柜子上写的款数跟按钮上一样', S('#cnt').innerText.includes(n + ' 款'), [S('#cnt').innerText, n]); ok('屏幕没跑', Math.abs(top()) < 3, top());
    ok('标签改成选的那档', S('#tabs [data-k=p]').innerText.trim() === '100–300 元', S('#tabs [data-k=p]').innerText);
    const bad = wines().filter(w => !(APP.cost(w) >= 100 && APP.cost(w) < 300)).map(w => w.zh); ok('摆出来的都在这档', !bad.length, bad);
    S('#off').click(); await w8(400); ok('不筛了，全回来', S('#cnt').innerText.includes(HONG.wines.length + ' 款'), S('#cnt').innerText); return R`,
  挑两样: `S('#tabs [data-k=k]').click(); await w8(200); S('#opts [data-v=ruan]').click(); await w8(200); S('#opts [data-v=ri]').click(); await w8(300);
    const l = wines(); ok('两样都合', l.length && l.every(w => w.lev[1] <= 2.7 && w.lev[2] <= 3.4 && APP.cost(w) <= 150), l.length);
    S('#tabs [data-k=d]').click(); await w8(200); const d = S('#opts [data-v=dun]'), n = +d.querySelector('i').textContent; d.click(); await w8(300); ok('再加配菜', S('#cnt').innerText.includes(n + ' 款'), [n, S('#cnt').innerText]);
    ok('两个标签都亮', S('#tabs [data-k=k]').className === 'on' && S('#tabs [data-k=d]').className === 'on', 1); S('#off').click(); await w8(300); return R`,
  点开: `scrollTo(0, 0); APP.go('fr-bordeaux', { now: true }); await w8(600); S('#grid .card[data-w]').scrollIntoView({ block: 'center' }); await w8(300); const y0 = scrollY; S('#grid .card[data-w]').click(); await w8(1500);
    ok('打开了', S('#pk').open, 0); ok('网址跟着变', location.hash.startsWith('#w-'), location.hash); const a = location.hash; S('#kNext').click(); await w8(900); ok('下一瓶换了', location.hash !== a, location.hash);
    history.back(); ok('按一下返回就关', await until(() => !S('#pk').open), location.hash); await w8(600); ok('还停在原来的地方', Math.abs(scrollY - y0) < 4, [scrollY, y0]); ok('还在波尔多', APP.at === 'fr-bordeaux', APP.at); return R`,
  差不多的: `APP.go('fr-bordeaux', { now: true }); await w8(400); S('#grid .card[data-w]').scrollIntoView({ block: 'center' }); await w8(300); const y0 = scrollY, n0 = APP.shown.length; APP.find('w-lafite'); await w8(1800); const first = location.hash;
    const alt = S('#kMore section[data-k=alt] [data-w], #kMore [data-w]'); ok('有差不多的', !!alt, 0); const id = alt.dataset.w; alt.click(); await w8(1500); ok('换过去了', location.hash === '#' + id, [location.hash, id]);
    ok('顶上有回到', vis(S('#kBack')) && S('#kBack').innerText.includes('拉菲'), S('#kBack').innerText); ok('地方没变', APP.at === 'fr-bordeaux', APP.at); S('#kBack').click();
    ok('回到拉菲', await until(() => location.hash === first && S('#kName').innerText.includes('拉菲')), [location.hash, S('#kName').innerText]); ok('回来以后没有“回到”了', !vis(S('#kBack')), S('#kBack').innerText);
    S('#kMore [data-w]').click(); await w8(900); S('#kX').click(); ok('叉一次就关到底', await until(() => !S('#pk').open && !location.hash.startsWith('#w-')), location.hash); await w8(700);
    ok('位置没动', Math.abs(scrollY - y0) < 4, [scrollY, y0]); ok('临时加的格子拿走了', APP.shown.length === n0, [APP.shown.length, n0]); return R`,
  清空: `localStorage.setItem('ms.cellar', '{}'); localStorage.setItem('ms.want', '[]'); return 1`,
  我有的: `APP.find('w-montrose'); await w8(1600); ok('没选年份时按钮', S('#kMine').innerText === '我有这瓶', S('#kMine').innerText); APP.setY(2010); await w8(400);
    ok('选了 2010', S('#yNow').textContent === '2010' && S('#tSay').innerText.includes('2010'), S('#tSay').innerText); S('#kMine').click(); await w8(300); ok('按钮写着哪年', S('#kMine').innerText === '有，2010 年的', S('#kMine').innerText);
    ok('弹了一句', vis(S('#kToast')) && S('#kToast').innerText.includes('2010'), S('#kToast').innerText); APP.setY(2012); await w8(200); ok('换一年会问改不改', S('#kMine').innerText === '改记成 2012 年', S('#kMine').innerText);
    APP.setY(2010); await w8(200); S('#kToast button').click(); await w8(1800); ok('点去看看，关了弹窗、只剩我有的', !S('#pk').open && APP.F.mine && wines().length === 1, [APP.F.mine, APP.shown.length]); ok('停在柜子', Math.abs(top()) < 3 || scrollY + innerHeight >= document.documentElement.scrollHeight - 2, top());
    ok('那格写着 2010 年', S('#grid').innerText.includes('2010 年的'), S('#grid').innerText); S('#grid .card').click(); await w8(1500); ok('点开还是 2010', S('#yNow').textContent === '2010', S('#yNow').textContent);
    S('#kMine').click(); await w8(200); ok('拿掉了', S('#kMine').innerText === '我有这瓶', S('#kMine').innerText); S('#kX').click(); await w8(1200); ok('空了就退回全部', !APP.F.mine && APP.shown.length > 20, [APP.F.mine, APP.shown.length]);
    ok('顶上没有我有的了', !S('#tabs [data-k=mine]'), 0); return R`,
  想买的: `APP.find('w-lafite'); await w8(1500); S('#kWant').click(); await w8(200); ok('已记着', S('#kWant').innerText === '已记着', S('#kWant').innerText); S('#kX').click(); await w8(1000);
    ok('筛选条上有想买的 1', !!S('#tabs [data-k=want]') && S('#tabs [data-k=want]').innerText.includes('1'), 0); scrollTo(0, 0); APP.go('', { now: true, force: true }); await w8(400); ok('第一屏也有', S('#quick').innerText.includes('想买的 1'), S('#quick').innerText);
    S('#quick [data-q=want]').click(); await w8(1300); ok('只剩想买的', wines().length === 1, APP.shown.length); S('#off').click(); await w8(300); return R`,
  搜: `await type('拉菲 2010'); const D = S('#sug'); ok('下拉里有“看 2010 年的”', D.innerText.includes('看 2010 年的'), D.innerText.slice(0, 200)); D.querySelector('[data-w]').click(); await w8(1600); ok('打开就是 2010', S('#yNow').textContent === '2010', S('#yNow').textContent);
    ok('价钱说清楚是不是那年的', /2010/.test(S('#kTri').innerText), S('#kTri').innerText); S('#kX').click(); await w8(900); ok('没进搜索筛选', !APP.F.q, APP.F.q);
    await type('牛腩'); D.querySelector('[data-f]').click(); await w8(1000); ok('配牛腩的摆出来', APP.F.f === '牛腩' && wines().every(w => w.fd.includes('牛腩')), APP.F.f); ok('停在柜子', Math.abs(top()) < 3 || scrollY + innerHeight >= document.documentElement.scrollHeight - 2, top()); ok('配菜标签写着', S('#tabs [data-k=d]').innerText.includes('牛腩'), S('#tabs [data-k=d]').innerText); S('#off').click(); await w8(300);
    await type('波亚克'); await enter(); ok('回车走到波亚克', APP.at.includes('pauillac'), APP.at); ok('在顶上', scrollY < 40, scrollY);
    await type('奔富'); await enter(); ok('回车把奔富摆上柜子', APP.F.q === '奔富' && APP.at === '' && wines().length > 5, [APP.F.q, APP.at, APP.shown.length]);
    await type('呵呵呵'); ok('没有的说没有', D.innerText.includes('还没有“呵呵呵”'), D.innerText); S('#qx').click(); await w8(400); ok('叉掉就清空', !S('#q').value && !APP.F.q, [S('#q').value, APP.F.q]); return R`,
  年份: `APP.find('w-lafite'); await w8(1500); S('#kTri [data-j=ztai]').click(); await w8(500); const el = S('#kYear'), r = el.getBoundingClientRect(), v0 = S('#yNow').textContent;
    const ev = (t, x, y) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 7, button: 0, isPrimary: true })); const m = r.left + r.width / 2;
    ev('pointerdown', m, r.top + 20); ev('pointermove', m + 2, r.top + 60); ev('pointermove', m + 3, r.top + 120); ev('pointerup', m + 3, r.top + 120); ok('竖着划不改年份', S('#yNow').textContent === v0, [v0, S('#yNow').textContent]);
    ev('pointerdown', r.right - 20, r.top + 20); ev('pointermove', m, r.top + 22); ev('pointerup', m, r.top + 22); ok('横着拖才改', S('#yNow').textContent !== v0, S('#yNow').textContent); const a = +S('#yNow').textContent;
    S('.yr [data-y="1"]').click(); await w8(100); ok('晚一年', +S('#yNow').textContent === a + 1, S('#yNow').textContent); S('#kX').click(); await w8(900); return R`,
  地图: `scrollTo(0, 0); APP.find('w-montrose'); await w8(1500); S('#kMore section[data-k=di] [data-r]').click(); await w8(1800); ok('去了地图上那个村', APP.at.includes('estephe'), APP.at); ok('弹窗关了、回到顶上', !S('#pk').open && scrollY < 60, [scrollY]);
    history.back(); await w8(1200); ok('返回不会又弹出来', !S('#pk').open, location.hash); return R`,
};
const steps = [{ wait: 2600 }];
for (const [k, s] of Object.entries(G)) if (!only || k.startsWith(only) || k === '清空') { steps.push({ ev: PRE + s }); if (k === '清空') steps.push({ goto: PAGE }, { wait: 2200 }); }
/* 点开一款以后转个方向、一开一合：还是那瓶、还放大着，关掉停在它跟前 */
if (!only || '转屏'.startsWith(only)) { const Z = t ? [[669, 787], [871, 499], [w, h]] : [[1000, 700], [1600, 900], [w, h]]; steps.push({ goto: PAGE + '?z#r-it-piemonte' }, { wait: 2600 }, { ev: PRE + `const c = document.querySelectorAll('#grid [data-w]')[7]; window.__w = c.dataset.w; c.scrollIntoView({ block: 'center' }); await w8(700); c.click(); await w8(1500); APP.setY(2015); await w8(200); return R` });
  for (const [a, b] of Z) steps.push({ size: [a, b, t ? 2 : 1, t] }, { wait: 1500 }, { ev: PRE + `const P = WALL.peek, x = APP.shown[P.i]; ok('转到 ${a}x${b} 还是那瓶', x && x.w && x.w.id === window.__w, [P.i, window.__w]); ok('还放大着', P.on && P.k > .98, [P.on, P.k]); ok('年份没变', S('#yNow').textContent === '2015' || APP.W && 0, S('#yNow') && S('#yNow').textContent); return R` });
  steps.push({ ev: PRE + `S('#kX').click(); await w8(1300); const r = S('#grid [data-w="' + window.__w + '"]').getBoundingClientRect(); ok('关掉停在它跟前', r.top > -20 && r.bottom < innerHeight + 60, [r.top, r.bottom, innerHeight]); ok('还在皮埃蒙特', APP.at === 'it-piemonte', APP.at); return R` }); }
const r = await ui({ w, h, dpr: t ? 2 : 1, mobile: t, url: PAGE, timeout: 200000, steps }); let bad = 0, n = 0;
for (const x of r.out) { if (x.error) { bad++; console.log('★出错', x.error); } if (Array.isArray(x.ev)) for (const l of x.ev) { n++; if (l.startsWith('★')) { bad++; console.log(l); } } }
console.log(sz, `查了 ${n} 条，不对 ${bad} 条`, (r.logs || []).join('|').slice(0, 400));

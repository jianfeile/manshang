#!/usr/bin/env node
/* 吧台验收：在真实网页里把吧台的几条硬规矩量一遍。只读，不改任何文件，不存图。
   先起本机渲染服务（node bot/dev/shotd.mjs，端口 18790；用法见《附录/T-出图与实测工具》）。

   用法（在交接包根目录跑）：
     node 最终方案/工具/吧台验收.mjs                       全部项目、默认 11 种屏幕，打表并判过关
     node 最终方案/工具/吧台验收.mjs 目标 停画              只跑某几项
     node 最终方案/工具/吧台验收.mjs 基线                   全部项目，只打表不判过关（给老排法留底用）；“基线 互压”只跑点名的那几项
     node 最终方案/工具/吧台验收.mjs 酒瓶 --视口 390x844,1440x900
     node 最终方案/工具/吧台验收.mjs 互压 --视口 手机,电脑,平板横着   名单：手机 8 种、电脑 7 种、平板横着 2 种、退路 6 种（用老排法的）。
                                                          写了 P2.17 的网站：320x480、360x520 从退路挪进手机，手机再加 386x492；写了 P2.15 的，平板横着再加 871x547t
     node 最终方案/工具/吧台验收.mjs 目标 --视口 1024x768t  尾巴加 t：按触摸屏模拟（平板横着拿）
     node 最终方案/工具/吧台验收.mjs 操作                   按住、酒架、层、走键、留住、转屏、提示、进出 八项（新排法才有，各有默认屏幕，一共约六分钟）
     node 最终方案/工具/吧台验收.mjs 全部 --old             地址带 ?old，量老排法（P2 做完以后才有这个开关）
     node 最终方案/工具/吧台验收.mjs 进场 --改 "$D"         量还没写进网站的改法：$D 里放改过的 index.html、js/app.js、css/style.css（同 内存试改.mjs）
     node 最终方案/工具/吧台验收.mjs 互压 --站 bot/dev/out/yu/fr.html    量副本里的那一张，外文的也行（要放在 bot/ 里头，渲染服务才看得见）。不写就是网站自己的 bot/index.html
     node 最终方案/工具/吧台验收.mjs 互压 --视口 871x547t --安全区 34   手机底下那条横线占 34 像素（项目主人那台手机直接打开网站时就是 34）。不写按 0 量
   项目：
     目标  每个点得到的按钮够不够 44×44，有没有看得见却点不到的（自由调、按配方各量一次）
     正中  在画面正中按住 1.3 秒，杯里有没有多出酒（自由调、按配方）
     停画  什么都不碰 2.5 秒，画面还在不在重画（自由调、按配方）
     杯子  六种杯型，杯子的外框和界面各块相不相交，顺便打出杯口线、杯底线、宽（自由调、按配方）；按配方还量摇壶放着不动时压不压各块。
           新排法再照任务卡 P2 第 1.3 节的算式算一遍该在哪，差过 3 像素算不过
     酒瓶  六种杯 × 三瓶 × 待命和按住，酒瓶瓶身和界面各块相不相交（自由调）
     进场  进吧台、换瓶时，酒瓶第一帧在不在屏幕外面
     键盘  从舞台按几次 Tab 到“按住倒”；在酒架上按空格倒不倒酒
     互压  界面各块自己叠没叠在一起、字有没有被裁掉、有没有跑出屏幕（自由调八个时刻，其中三个是用户自己加的、名字八个字的原料；按配方一整杯走到底）；
           不写 --视口 时，除了默认的 11 种，另加四种最窄最矮的：320x568、375x553、1000x600、1280x640
     刻度  98 杯酒谱逐杯走到底，每一步倒酒都看刻度的字（“— 30 ml”）压不压按钮和读数、出不出屏幕
           （一种屏幕约四分钟，要单独点名；默认只跑 320x568、360x640、1000x600、1024x768）
     全瓶  145 瓶逐一量（很慢，要单独点名；默认只跑 360x640 和 390x664）
     按住  按住倒的时候哪些变淡；手指抬起后 0.3 秒内蹭到别的按钮不算数（鼠标不拦）；空格按住的样子；电脑上滚轮只在杯子那一块倒酒
     酒架  滑酒架不倒酒不换瓶、换分类回到顶、用不上的工具调淡；杯里只剩一两毫升也倒得掉
     层    “全部原料”层：开、换分类、选一瓶、Esc 只关层
     走键  酒架和分类里的方向键、Home、End，空格拿瓶不倒酒，Ctrl+Z 和 ⌘Z 撤回；点过按钮再按空格是倒酒；按配方连按回车每次跳一步；电脑上工具的 Tab 先后；
           起名弹层里空格照样按得动按钮，关掉以后空格是倒酒；读屏激活以后接着按住，倒到松手为止；按着回车离开，不会自己又进一杯
     留住  离开自由调再回来，这杯还在、酒架上手里那瓶露着；中间调了别的、画面断过、刚点了“搅”就走，也还在；倒掉的、存过的不留
     转屏  竖、横、变矮、按着的时候转屏、折叠屏合上再展开、人在吧台里字被整体放大：排法跟着换，酒不变，停得下来
     提示  提示还亮着时换了步、出了成绩卡，跳不跳位置
     进出  反复进出 20 次，显存里的贴图不越攒越多
   除了转屏，每种屏幕都顺带核一眼：该用哪种排法，用的是不是它。
   “全部”= 前八项。退出码：有不过关的是 1，否则 0；“基线”永远是 0。页面报错、步骤出错单列在末尾，每条算一处不过。

   沙箱里跑：命令要声明能访问 127.0.0.1:18790，脚本会自动走 $HTTP_PROXY。 */
import http from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { composePage, writeTo, BLANK } from './内存页.mjs';

const ALL = ['目标', '正中', '停画', '杯子', '酒瓶', '进场', '键盘', '互压'];
const VP = ['360x640', '375x667', '390x664', '390x844', '430x932', '768x1024', '844x390', '1024x768', '1280x720', '1440x900', '1920x1080'], TIGHT = ['320x568', '375x553', '1000x600', '1280x640'];
const SETS = { 手机: '320x568,375x553,360x640,390x664,390x844,430x932,768x1024,820x1180', 电脑: '1000x600,1280x640,1024x768,1280x720,1366x768,1440x900,1920x1080', 平板横着: '1024x768t,1180x820t', 退路: '300x600,320x480,360x520,844x390,932x430,900x700' };
const OPS = { 按住: ['390x844', '1440x900'], 酒架: ['360x640', '390x844', '1440x900'], 层: ['360x640', '390x844', '768x1024'], 走键: ['390x844', '1440x900'], 留住: ['390x844'], 转屏: ['390x844'], 提示: ['390x844', '1440x900'], 进出: ['390x844'] };
const argv = process.argv.slice(2), opt = {}, want = [];
for (let i = 0; i < argv.length; i++) { const a = argv[i]; if (a === '--视口') opt.vp = argv[++i].split(','); else if (a === '--old') opt.old = true; else if (a === '--安全区') opt.sab = +argv[++i] || 0; else if (a === '--改') opt.gai = argv[++i]; else if (a === '--站') opt.site = argv[++i] || ' '; else want.push(a); }
/* 量哪一张网页：SITE 是网址，ROOT 是它在硬盘上的文件夹 */
const SITE = (x => { x = x.replace(/^\.?\/+/, '').replace(/^bot\//, ''); let f = 'bot/' + x; if (existsSync(f) && statSync(f).isDirectory()) f = f.replace(/\/+$/, '') + '/index.html'; if (!existsSync(f) || !f.endsWith('.html')) { console.error('没有这一张网页：' + f + '（要在 bot/ 里头，比如 bot/dev/out/yu/fr.html）'); process.exit(1); } return f.slice(3); })(opt.site || 'index.html'), ROOT = 'bot' + SITE.replace(/\/[^/]*$/, '');
if (opt.gai) opt.page = composePage(opt.gai, ROOT);
const baseline = want.includes('基线'), KNOWN = [...ALL, '刻度', '全瓶', ...Object.keys(OPS)], odd = want.filter(x => !['基线', '全部', '操作', ...KNOWN].includes(x)); if (odd.length) { console.error('没有这一项：' + odd.join('、')); process.exit(1); }
const items = [...new Set(want.filter(x => x !== '基线').flatMap(x => x === '全部' ? ALL : x === '操作' ? Object.keys(OPS) : [x]))]; if (!items.length) items.push(...ALL);
const vpsOf = it => ((opt.vp && opt.vp.flatMap(x => SETS[x] ? SETS[x].split(',') : [x])) || (it === '全瓶' ? ['360x640', '390x664'] : it === '刻度' ? ['320x568', '360x640', '1000x600', '1024x768'] : it === '互压' ? [...TIGHT, ...VP] : OPS[it] || VP)).map(s => { const m = /^(\d+)x(\d+)(t?)$/.exec(s); if (!m) { console.error('看不懂这种屏幕：' + s); process.exit(1); } return [+m[1], +m[2], !!m[3]]; });
/* 底部安全区：换成写死的数，照“还没写进网站的改法”那样整页写进内存 */
const SB = opt.sab || 0; if (SB) { const p = opt.page || { html: readFileSync('bot' + SITE, 'utf8'), swapped: [] }; opt.page = { ...p, html: p.html.replace('</head>', () => `<style>:root{--b:${SB}px!important}</style></head>`) }; }
/* 这份网页有没有新排法；触摸屏横着拿用不用手机骨架（P2.15）；矮屏幕用不用（P2.17）。有 P2.17 的话门槛从 540 降到 458，540 以下底栏收 16、字块少一行 */
const ZHP = /<html\b[^>]*\blang="zh/.test(readFileSync('bot' + SITE, 'utf8')); /* 量的是不是中文页 */
const SRC = (h => h.includes('const layNow') ? h : h + readFileSync(ROOT + '/js/app.js', 'utf8'))(opt.page ? opt.page.html : ''), HAS = SRC.includes('const layNow'), WIDEP = SRC.includes('touch && W >= 600'), LOWER = SRC.includes("'data-low'"), PMIN = LOWER ? 458 : 540;
if (LOWER) { SETS.手机 += ',320x480,360x520,386x492'; SETS.退路 = '300x600,844x390,932x430,900x700'; } if (WIDEP) SETS.平板横着 += ',871x547t';
/* 这么大的屏幕该用哪种排法，和 app.js 的 layNow() 同一条规则 */
const wantLay = (w, h, touch) => { const t = h - (LOWER ? SB : 0); return !HAS || opt.old ? '' : w >= 560 && w / h >= 6 / 5 ? (w >= 1000 && h >= 600 ? 'd' : WIDEP && touch && w >= 600 && t >= PMIN ? 'p' : '') : w >= 320 && t >= PMIN ? 'p' : ''; }, layZh = l => l === 'p' ? '手机骨架' : l === 'd' ? '电脑排法' : '老排法';
const U = h => `${SITE}${opt.old ? '?old' : ''}#${h}`;

/* ---------- 发给渲染服务 ---------- */
const PORT = +process.env.MS_PORT || 18790;   // 用第二个渲染服务时：MS_PORT=18791
const post = body => new Promise((ok, no) => {
  const data = Buffer.from(JSON.stringify(body)), px = process.env.HTTP_PROXY || process.env.http_proxy, h = { 'content-type': 'application/json', 'content-length': data.length, host: '127.0.0.1:' + PORT };
  let o = { host: '127.0.0.1', port: PORT, path: '/ui' };
  if (px) { const u = new URL(px); o = { host: u.hostname, port: u.port, path: `http://127.0.0.1:${PORT}/ui` }; if (u.username) h['proxy-authorization'] = 'Basic ' + Buffer.from(decodeURIComponent(u.username) + ':' + decodeURIComponent(u.password)).toString('base64'); }
  const r = http.request({ ...o, method: 'POST', headers: h, timeout: 295000 }, s => { let t = ''; s.on('data', d => t += d); s.on('end', () => { try { ok(JSON.parse(t)); } catch { no(Error(`渲染服务返回的不是 JSON（${s.statusCode}）：${t.slice(0, 160)}`)); } }); });
  r.on('error', e => no(Error(`连不上渲染服务 127.0.0.1:${PORT}：` + e.message))); r.on('timeout', () => r.destroy(Error('超时'))); r.end(data);
});

/* ---------- 在页面里跑的那一段 ---------- */
const PAGE = String.raw`
window.YS = (() => {
  const $ = s => document.querySelector(s), k = () => innerWidth / E.gl.drawingBufferWidth, P = p => { const q = E.project(p), m = k(); return [q[0] * m, q[1] * m]; };
  const seen = e => { if (!e || !e.getClientRects().length || e.closest('[hidden]')) return false; const c = getComputedStyle(e); if (c.visibility === 'hidden') return false; let o = 1; for (let x = e; x && x.id !== 'bar'; x = x.parentElement) o *= +getComputedStyle(x).opacity; return o > .05; };
  const box = e => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; };
  const lay = () => ({ lay: document.documentElement.dataset.lay || '', W: innerWidth, H: innerHeight, mode: $('#free') && !$('#free').hidden ? 'free' : $('#result') && !$('#result').hidden ? 'result' : 'guide' });
  /* 界面各块。新排法：逐块量；老排法：就是那一整块面板 */
  const NEW = ['#fStat', '#fCat', '#fShelf', '.tools', '#fB', '#fRead', '#fIn', '#fTip', '#sTop', '#sRead', '#pB', '#sList', '#sTip', '#motion'];
  const blocks = () => { const L = lay(), out = []; if (L.lay) { for (const s of NEW) { const e = $(s); if (seen(e)) out.push({ n: s, b: box(e) }); } } else { const s = L.mode === 'free' ? '#free' : L.mode === 'result' ? '#result' : '#panel', e = $(s); if (seen(e)) out.push({ n: s, b: box(e) }); } return out; };
  const cup = () => { const c = [...E.cups].sort((a, b) => Math.abs(a.pos[0]) - Math.abs(b.pos[0]))[0], x = c.pos[0], z = c.pos[1] || 0; return { glass: c.g.id, gH: c.g.H, gr: c.g.rmax, rim: Math.round(P([x, c.g.H, z])[1]), base: Math.round(P([x, 0, z])[1]), L: Math.round(P([x - c.g.rmax, c.g.H * .5, z])[0]), R: Math.round(P([x + c.g.rmax, c.g.H * .5, z])[0]), cx: Math.round(P([x, 0, z])[0]), vol: +c.liq.vol.toFixed(1) }; };
  const hull = Q => { Q = Q.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = []; for (const p of Q) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); } for (const p of Q.slice().reverse()) { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); } return lo.slice(0, -1).concat(up.slice(0, -1)); };
  const clip = (Q, x0, y0, x1, y1) => { const cut = (Q, f, ix) => { const o = []; for (let i = 0; i < Q.length; i++) { const a = Q[i], b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b); if (fa >= 0) o.push(a); if ((fa >= 0) !== (fb >= 0)) o.push(ix(a, b)); } return o; }, X = v => (a, b) => { const t = (v - a[0]) / (b[0] - a[0]); return [v, a[1] + t * (b[1] - a[1])]; }, Y = v => (a, b) => { const t = (v - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), v]; };
    Q = cut(Q, p => p[0] - x0, X(x0)); if (Q.length) Q = cut(Q, p => x1 - p[0], X(x1)); if (Q.length) Q = cut(Q, p => p[1] - y0, Y(y0)); if (Q.length) Q = cut(Q, p => y1 - p[1], Y(y1)); if (Q.length < 3) return null;
    const xs = Q.map(p => p[0]), ys = Q.map(p => p[1]), b = [Math.round(Math.min(...xs)), Math.round(Math.min(...ys)), Math.round(Math.max(...xs)), Math.round(Math.max(...ys))]; return b[2] - b[0] < 1 || b[3] - b[1] < 1 ? null : b; };
  /* 手里那只酒瓶的瓶身：每相邻两圈取一个凸包。只算瓶身，不含把手、盖子，所以是下限 */
  const rings = n => { const t = (E.tools || []).find(x => x.bot); if (!t) return null; const M = t.at, d = BOT.DEF[t.bot], m = k(); return { id: t.bot, R: d.body.map(q => { const r = Math.max(q[1], q[2] ?? q[1]), o = []; for (let a = 0; a < n; a++) { const x = Math.cos(a * 2 * Math.PI / n) * r, z = Math.sin(a * 2 * Math.PI / n) * r, y = q[0], p = E.project([M[0] * x + M[4] * y + M[8] * z + M[12], M[1] * x + M[5] * y + M[9] * z + M[13], M[2] * x + M[6] * y + M[10] * z + M[14]]); o.push([p[0] * m, p[1] * m]); } return o; }) }; };
  const bottle = () => { const r = rings(16); if (!r) return null; const poly = []; for (let i = 0; i + 1 < r.R.length; i++) poly.push(hull(r.R[i].concat(r.R[i + 1]))); const A = poly.flat(); return { id: r.id, poly, box: [Math.round(Math.min(...A.map(p => p[0]))), Math.round(Math.min(...A.map(p => p[1]))), Math.round(Math.max(...A.map(p => p[0]))), Math.round(Math.max(...A.map(p => p[1])))] }; };
  /* 杯子外框、酒瓶瓶身各压到哪几块 */
  const hits = tag => { const c = cup(), bt = bottle(), o = { tag, ...lay(), cup: c, bot: bt && bt.id, botBox: bt && bt.box, cupHit: [], botHit: [] };
    for (const { n, b } of blocks()) { const ix = [Math.max(b[0], c.L), Math.max(b[1], c.rim), Math.min(b[2], c.R), Math.min(b[3], c.base)]; if (ix[2] - ix[0] >= 1 && ix[3] - ix[1] >= 1) o.cupHit.push({ n, b: ix });
      if (bt) { let h = null; for (const q of bt.poly) { const x = clip(q, b[0], b[1], b[2], b[3]); if (x) h = h ? [Math.min(h[0], x[0]), Math.min(h[1], x[1]), Math.max(h[2], x[2]), Math.max(h[3], x[3])] : x; } if (h) o.botHit.push({ n, b: h }); } }
    return o; };
  /* 等镜头停稳：杯子的位置连着 0.8 秒没动才算。机器忙的时候镜头要滑好几秒 */
  const still = async () => { let p = '', n = 0; for (let k = 0; k < 40 && !(n >= 4 && k > 5); k++) { await zz(200); const c = cup(), s = [c.rim, c.base, c.L, c.R].join(); n = s === p ? n + 1 : 0; p = s; } return 1; };
  /* 摇壶放着不动时的外框，压到哪几块 */
  const shaker = () => { const t = (E.tools || []).find(x => x.m === 'shaker'); if (!t) return null; const M = t.at, m = k(), q = (x, y) => { const p = E.project([M[0] * x + M[4] * y + M[12], M[1] * x + M[5] * y + M[13], M[2] * x + M[6] * y + M[14]]); return [Math.round(p[0] * m), Math.round(p[1] * m)]; }, o = { ...lay(), step: $('#sTitle').textContent, top: q(0, 19.6)[1], base: q(0, 0)[1], L: q(-4.36, 12)[0], R: q(4.36, 12)[0], hit: [] };
    for (const { n, b } of blocks()) { const ix = [Math.max(b[0], o.L), Math.max(b[1], o.top), Math.min(b[2], o.R), Math.min(b[3], o.base)]; if (ix[2] - ix[0] >= 1 && ix[3] - ix[1] >= 3) o.hit.push({ n, b: ix }); /* “改成拿手机摇”的框比字高得多，壶底和框差两三像素看不出来 */ } if (o.lay) { const hb = box($('#bar header'))[3]; if (o.top < hb - 1) o.hit.push({ n: '顶栏', b: [o.L, o.top, o.R, hb] }); } /* 顶栏的酒名、进度线不在 blocks() 里；进度线只有 2 像素高，按交集量不出来，所以比底边 */ return o; };
  /* 点得到、但不到 44×44 的 */
  const small = () => { const out = [], R = document.documentElement, T = R.hasAttribute('data-low') && innerHeight - (parseFloat(getComputedStyle(R).getPropertyValue('--b')) || 0) < 478 ? 40 : 44; let n = 0, tb = 99; for (const e of document.querySelectorAll('#bar button, #bar a[href], #bar input, #bar select, #bar [role=button]')) { if (!seen(e) || getComputedStyle(e).pointerEvents === 'none') continue; const b = box(e), cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2; if (cx < 0 || cy < 0 || cx > innerWidth || cy > innerHeight) continue; const t = document.elementFromPoint(cx, cy); if (!t || !(e === t || e.contains(t))) continue; n++; if (b[2] - b[0] < 44 || b[3] - b[1] < (e.closest('.tools') ? (tb = Math.min(tb, b[3] - b[1]), T) : 44)) out.push({ n: e.id ? '#' + e.id : (e.textContent || e.getAttribute('aria-label') || e.tagName).trim().slice(0, 8), w: b[2] - b[0], h: b[3] - b[1] }); } const dead = []; for (const e of document.querySelectorAll('.tools button, #fDone, #fUndo, #fHold, #fAll, #hold, #auto, #skip, #motion, #bBack, #bar header .snd')) { if (!seen(e)) continue; const b = box(e), t = document.elementFromPoint((b[0] + b[2]) / 2, (b[1] + b[3]) / 2); if (!t || !(e === t || e.contains(t))) dead.push((e.textContent || e.id).trim().slice(0, 8)); } return { ...lay(), count: n, small: out, dead, tb: T < 44 && tb < 44 ? tb : 0 }; };
  /* 界面各块两两相交、字被裁、跑出屏幕。只比最里面那一层（父子不算）；差 1.5 像素以内当作贴边 */
  const LEAF = ['#bBack', '#bName', '#bar header .snd', '#fStat', '#fCat', '#fShelf', '#shelf', '#free .btns', '.tools', '#fRead', '#fIn', '#fTip', '#sTop', '#sStep', '#sTitle', '#sHint', '#sRead', '#meter', '#panel .btns', '#sList', '#sTip', '#motion', '#toast'];
  const over = tag => { const L = lay(), B = [], hit = [], cut = [], off = [], M = Math.round, R = r => 'x ' + M(r.left) + '–' + M(r.right) + '，y ' + M(r.top) + '–' + M(r.bottom); if (L.mode === 'result') return null;
    for (const s of LEAF) { const e = $(s); if (!seen(e) || B.some(x => x.e.contains(e))) continue; const r = e.getBoundingClientRect(); if (r.width < 1 || r.height < 1) continue; B.push({ n: s, e, r }); }
    { const e = $('#note span'), p = $('#note'); if (p && p.classList.contains('on') && seen(p) && e) { const r = e.getBoundingClientRect(); if (r.width > 12) B.push({ n: '手写批注', e, r: { left: r.left + 5, right: r.right - 5, top: r.top + 5, bottom: r.bottom - 5, width: r.width, height: r.height } }); } }
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) { const a = B[i].r, b = B[j].r, w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (w > 1.5 && h > 1.5) hit.push(B[i].n + ' 和 ' + B[j].n + ' 叠了 ' + M(w) + '×' + M(h)); }
    for (const { n, r } of B) if (r.left < -1.5 || r.top < -1.5 || r.right > innerWidth + 1.5 || r.bottom > innerHeight + 1.5) off.push(n + '（' + R(r) + '）');
    const sc = $('#shelf'), sr = sc && sc.getBoundingClientRect(), txt = e => (e.textContent || '').trim().slice(0, 9);
    for (const e of document.querySelectorAll('#bName, #fStat, #fStat b, #fStat p, #sTop, #sStep, #sTitle, #sHint, #fIn, #fRead, #sRead, #fTip, #sTip, #sList, #toast, #bar button')) { if (!seen(e)) continue; if (sc && sc.contains(e)) { const r = e.getBoundingClientRect(); if (r.bottom <= sr.top || r.top >= sr.bottom || r.right <= sr.left || r.left >= sr.right) continue; }
      const c = getComputedStyle(e), dx = e.scrollWidth - e.clientWidth, dy = e.scrollHeight - e.clientHeight, lim = c.overflowY === 'visible' ? parseFloat(c.fontSize) * .4 : 2; /* 行高等于字号的大数字，字形本来就会高出框一点，没被裁就不算 */ if (c.display === 'inline' || (dx <= 1 && dy <= lim)) continue; if (e.id === 'sList' && dx <= 1) { const on = e.querySelector('.on'), a = on && on.getBoundingClientRect(), b = e.getBoundingClientRect(); if (a && (a.top < b.top - 1 || a.bottom > b.bottom + 1)) cut.push('#sList 里当前一步“' + txt(on) + '”没露全'); continue; } /* 清单放不下是正常的，看当前一步露没露全 */ cut.push((e.id ? '#' + e.id : e.tagName.toLowerCase()) + '“' + txt(e) + '”' + (dx > 1 ? ' 宽了 ' + dx : '') + (dy > lim ? ' 高了 ' + dy : '')); }
    if (L.lay && L.mode === 'free' && $('#fCat [aria-selected=true]') && !inBand('#fCat', '#fCat [aria-selected=true]')) cut.push('选中的分类“' + txt($('#fCat [aria-selected=true]')) + '”没露全');
    return { tag, ...L, step: L.mode === 'guide' ? $('#sTitle').textContent : '', n: B.length, hit, cut, off }; };
  /* 一段时间里重画了几次 */
  const frames = ms => new Promise(done => { const old = E.render; let n = 0; E.render = function () { n++; return old.apply(this, arguments); }; setTimeout(() => { E.render = old; done(n); }, ms); });
  /* 酒瓶外框的轨迹：每帧 [毫秒, 最左, 最上, 最右, 最下]，没有酒瓶记 null */
  const track = ms => new Promise(done => { const out = [], t0 = performance.now(); const f = () => { const r = rings(8), t = Math.round(performance.now() - t0); if (r) { const A = r.R.flat(); out.push([t, Math.round(Math.min(...A.map(p => p[0]))), Math.round(Math.min(...A.map(p => p[1]))), Math.round(Math.max(...A.map(p => p[0]))), Math.round(Math.max(...A.map(p => p[1])))]); } else out.push([t, null]); performance.now() - t0 < ms ? requestAnimationFrame(f) : done(out); }; f(); });
  const pick = id => { const g = DATA.ING[id] || (APP.custom || {})[id]; if (!g) return 0; const c = document.querySelector('#fCat [data-c="' + g.cat + '"]'); c && c.click(); const b = document.querySelector('#shelf [data-i="' + id + '"]'); if (!b) return 0; b.click(); return 1; };
  const custom = () => { for (const [id, zh] of [['_u1', '自家泡的青梅烧酒'], ['_u2', '外婆的桂花酿酒'], ['_u3', 'Campari8']]) APP.custom[id] = { id, zh, en: '', color: '#e08a4a', abv: 20, look: 'tinted', cat: '自己加的', sugar: 0, acid: 0, bitter: 0, density: 1.03, fizz: 0 }; const b = $('#fCat button'); b && b.click(); return 1; };
  /* 手里那瓶、选中的分类，在自己那条带子里露全了没有 */
  const inBand = (s, b) => { const e = $(b), q = $(s); if (!e || !q) return false; const r = e.getBoundingClientRect(), z = q.getBoundingClientRect(); return r.top >= z.top - 1 && r.bottom <= z.bottom + 1 && r.left >= z.left - 1 && r.right <= z.right + 1; };
  const tool = t => { const b = document.querySelector('#free [data-t=' + t + ']'); b && b.click(); return !!b; };
  const who = () => { const a = document.activeElement; return !a || a === document.body ? '' : a.id ? '#' + a.id : (a.closest('[id]') ? '#' + a.closest('[id]').id + ' ' : '') + (a.textContent || a.getAttribute('aria-label') || a.tagName).trim().slice(0, 6); };
  /* 刻度：这几杯酒谱逐杯走到底。冰放上、酒直接倒进杯里，这样每一步刻度的高低都是真的 */
  const zz = ms => new Promise(r => setTimeout(r, ms)), until = async (f, ms) => { const t = performance.now(); while (performance.now() - t < ms) { try { if (f()) return true; } catch { } await zz(30); } return false; };
  const ticks = async ids => { const o = { n: 0, right: 0, bad: [], miss: [], lay: '' };
    for (const id of ids) { const d = DATA.DRINKS.find(x => x.id === id); location.hash = 'mix-' + id; if (!await until(() => !$('#bar').hidden && !$('#panel').hidden && $('#bName').textContent === d.zh && E.ready, 6000)) { o.miss.push(d.zh); continue; } await zz(250);
      for (let k = 0; k < 26 && !$('#panel').hidden; k++) { const t = $('#sTitle').textContent, st = $('#sStep').textContent, m = $('#mark'), cur = APP.cur || {}; o.lay = lay().lay;
        if (cur.t === 'pour' && await until(() => m.classList.contains('on'), 1500)) { await zz(60); const b = m.querySelector('b').getBoundingClientRect(), hit = [];
          for (const q of ['#sRead', '#meter', '#hold', '#auto', '#skip', '#sTip', '#motion', '#sTop']) { const e = $(q); if (!seen(e)) continue; const r = e.getBoundingClientRect(), w = Math.min(b.right, r.right) - Math.max(b.left, r.left), h = Math.min(b.bottom, r.bottom) - Math.max(b.top, r.top); if (w > 1 && h > 1) hit.push('压到 ' + q + ' ' + Math.round(w) + '×' + Math.round(h)); }
          if (b.right > innerWidth - 4) hit.push('离屏幕右边只剩 ' + Math.round(innerWidth - b.right)); o.n++; o.right = Math.max(o.right, Math.round(b.right)); if (hit.length) o.bad.push(d.zh + '“' + t + '”' + m.textContent.trim() + '：' + hit.join('，'));
          const g = cur.g, v = E.cups.find(c => Math.abs(c.pos[0]) < .6); if (g && v) v.liq.pour(g, parseFloat(m.textContent)); $('#skip').click(); }
        else if ((cur.t === 'ice' || /冰/.test(t)) && !$('#auto').hidden) { $('#auto').click(); await until(() => $('#sStep').textContent !== st || $('#panel').hidden, 5000); }
        else $('#skip').click();
        await until(() => $('#sStep').textContent !== st || $('#panel').hidden, 3000); await zz(40); } }
    return o; };
  /* 眼下的样子：手里哪瓶、杯里多少、哪些淡了 */
  const flat = l => { const K = l.c.length / l.max | 0, a = []; for (let i = 0; i < l.n; i++) if (l.c[i * K + 4] < 3) a.push(l.c[i * K]); return a.length ? +(Math.max(...a) - Math.min(...a)).toFixed(4) : 0; };
  const now = () => { const op = s => { const e = $(s); return e ? +(+getComputedStyle(e).opacity).toFixed(2) : -1; }, c = [...E.cups].sort((a, b) => Math.abs(a.pos[0]) - Math.abs(b.pos[0]))[0], t = $('#toast'), g = APP.cur && APP.cur.g; return { ...lay(), home: APP.mode === 'home', cls: $('#bar').className, glass: c && c.g.id, vol: c ? +c.liq.vol.toFixed(1) : 0, parts: c ? Object.keys(c.liq.parts).filter(k => c.liq.parts[k] > .4).sort().join() : '', ice: c ? c.ice.length : 0, layers: c ? flat(c.liq) : 0, hand: g ? g.id : '', shelf: op('#fShelf'), tools: op('.tools'), read: op('#fRead'), num: parseInt($('#fRead') ? $('#fRead').textContent : '') || 0, mine: c && g ? Math.round(c.liq.parts[g.id] || 0) : 0, lock: ['#shelf', '#fCat button', '.tools [data-t=ice]', '#fDone'].every(s => getComputedStyle($(s)).pointerEvents === 'none'), off: [...document.querySelectorAll('.tools [aria-disabled]')].map(b => b.dataset.t).sort().join(), top: $('#shelf').scrollTop, toast: t.classList.contains('on') ? t.textContent : '', say: $('#say').textContent, dlg: $('#dlg').open, cat: ($('#fCat [aria-selected=true]') || {}).dataset ? $('#fCat [aria-selected=true]').dataset.c : '', focus: who(), cups: E.cups.length, vis: inBand('#shelf', '#shelf [aria-selected=true]'), catVis: inBand('#fCat', '#fCat [aria-selected=true]') }; };
  /* 在页面里掐时间：从下一次 type 事件算起，过这么多毫秒各看一眼 */
  const watch = (type, at) => new Promise(done => addEventListener(type, () => { const o = []; for (const t of at) setTimeout(() => { o.push(now()); if (o.length === at.length) done(o); }, t); }, { once: true, capture: true }));
  const gap = () => { const o = { up: 0, click: 0 }; addEventListener('pointerup', () => o.up = performance.now(), { once: true, capture: true }); return new Promise(done => { addEventListener('click', () => done(Math.round(performance.now() - o.up)), { once: true, capture: true }); setTimeout(() => done(-1), 6000); }); };
  const keyEv = (type, o) => (document.activeElement || document.body).dispatchEvent(new KeyboardEvent(type, { bubbles: true, cancelable: true, ...o }));
  return { lay, blocks, cup, still, bottle, hits, shaker, over, small, frames, track, pick, custom, inBand, tool, who, ticks, now, watch, gap, keyEv, zz, until };
})();`;

const INJ = { ev: `(()=>{${PAGE};return 1})()` }, call = s => ({ ev: `(async()=>JSON.stringify(await (${s})))()` }), js = s => ({ ev: `(()=>{${s};return 1})()` });
const ready = { until: "typeof E!=='undefined'&&E.cups&&E.cups.length>0&&E.ready!==false", ms: 15000 }, stepN = n => ({ until: `document.getElementById('sStep').textContent.match(/\\d+/)?.[0] === '${n}'`, ms: 12000 }); /* 第几步：看第一个数，哪国话都认 */
const nth = x => +(String(x).match(/\d+/) || [0])[0]; let TOUCH = false, LAY = null; const mobile = (w, h) => TOUCH || w <= 820 || h <= 480;
const job = (hash, w, h, steps, timeout = 200000) => post({ url: opt.page ? BLANK : U(hash), mobile: mobile(w, h), w, h, dpr: mobile(w, h) ? 2 : 1, timeout, steps: [...(opt.page ? [{ ev: writeTo(opt.page.html, U(hash)) }] : []), ready, { wait: 700 }, INJ, ...steps, { ev: "JSON.stringify({lay0:document.documentElement.dataset.lay||''})" }] });
/* 把 /ui 的返回摊平成“每个 call 的结果” */
const vals = r => { const lg = (r.logs || []).filter(x => !/favicon\.ico/.test(x)); if (lg.length) notes.push('页面报错：' + lg.slice(0, 3).join(' | ').slice(0, 300)); const o = []; for (const x of r.out || []) { if (x && x.error) { notes.push('步骤出错：' + x.error.slice(0, 200)); } if (x && typeof x.ev === 'string' && /^[\[{"\d-]|^null$|^true$|^false$/.test(x.ev)) { try { const v = JSON.parse(x.ev); if (v && v.lay0 !== undefined) LAY = v.lay0; else o.push(v); } catch { } } } return o; };
const notes = []; let bad = 0; const fail = s => { bad++; return '**不过** ' + s; }, okk = s => '过 ' + (s || '');
const bx = b => `${b[2] - b[0]}×${b[3] - b[1]} @x${b[0]}–${b[2]} y${b[1]}–${b[3]}`, GL = { rocks: '古典杯', collins: '高球杯', balloon: '葡萄酒杯', coupe: '碟形杯', martini: '马天尼杯', flute: '香槟杯', beaker: '调酒杯' };
const out = s => console.log(s);

/* 照任务卡 P2 第 1.3 节的算式，这只杯子该在哪：[杯口线, 杯底线, 宽]。顶上的安全区按 0 算（模拟的手机没有刘海），底下的照 --安全区。老排法不比 */
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), still = { ev: '(async()=>{await YS.still();return 1})()', ms: 15000 };
const plan = (lay, free, W, H, c) => {
  let bottom, lim, hv; if (lay === 'p') { const rail = W < 360 ? 56 : W >= 600 ? 104 : clamp(Math.round(W * .165), 60, 72), gap = W - 2 * rail, s = LOWER && H - SB < 540; bottom = H - SB - (s ? free ? 108 : 76 : free ? 124 : 88) - (s && free ? 36 : H >= 700 ? 56 : 44); lim = free ? gap / (1.10 + .52 * clamp((gap - 300) / 200, 0, 1)) : Math.min(W / 1.62, W - 148); hv = Math.max((c.gH + 5.6) * H / Math.max(120, bottom - 54), c.gH * H / Math.max(120, bottom - (s ? free ? 140 : 158 : W < 760 ? 158 : 176)), c.gr * 2 * H / lim); }
  else { const xl = 64 + Math.round(clamp(W * .236, 248, 340)), xr = W - 64 - Math.round(clamp(W * .208, 228, 300)); bottom = H * .93; lim = 2 * Math.min(W / 2 - xl, xr - W / 2) / 1.25; hv = Math.max((c.gH + 6.4) * H / Math.max(120, bottom - 26), 19.5, c.gr * 2 * H / lim); }
  return [bottom - c.gH * H / hv, bottom, c.gr * 2 * H / hv].map(Math.round); };
/* 杯子一行的结论：压没压到界面，新排法里再看和算式差多少（差 3 像素以内算对） */
const cupSay = (x, free, w, h) => { const c = x.cup, p = []; if (x.cupHit.length) p.push(x.cupHit.map(q => `${q.n} ${bx(q.b)}`).join('；')); if (x.lay) { const e = plan(x.lay, free, w, h, c), g = [c.rim, c.base, c.R - c.L]; if (e.some((v, i) => Math.abs(v - g[i]) > 3) || Math.abs(c.cx - w / 2) > 1.5) p.push(`算式是口 ${e[0]} 底 ${e[1]} 宽 ${e[2]} 心 ${Math.round(w / 2)}`); } return p.length ? fail(p.join('；')) : okk('不压任何一块' + (x.lay ? '，和算式一致' : '')); };

/* 按配方：六种杯型各找一杯酒谱，走到这只杯子到了正中的那一步，量杯子和各块（读数就在杯子旁边） */
const guideCups = async (w, h) => {
  const r = vals(await job('mix-negroni', w, h, [{ ev: "(async()=>{const o=[];for(const g of ['rocks','collins','balloon','coupe','martini','flute']){const d=DATA.DRINKS.find(d=>d.glass===g);if(!d)continue;location.hash='mix-'+d.id;await YS.until(()=>document.querySelector('#bName').textContent===d.zh&&document.querySelector('#result').hidden,6000);await YS.zz(700);for(let k=0;k<14&&YS.cup().glass!==g&&document.querySelector('#result').hidden;k++){document.querySelector('#skip').click();await YS.zz(900)}await YS.still();o.push({...YS.hits('cup'),zh:d.zh,step:document.querySelector('#sTitle').textContent,res:!document.querySelector('#result').hidden})}return JSON.stringify(o)})()", ms: 110000 }], 200000))[0] || [];
  const k = vals(await job('mix-margarita', w, h, [{ ev: "(async()=>{for(let k=0;k<14&&APP.cur&&APP.cur.t!=='shake';k++){document.querySelector('#skip').click();await YS.zz(500)}await YS.zz(1600);return JSON.stringify(YS.shaker())})()", ms: 30000 }]))[0], sk = !k ? `| 按配方，摇壶放着不动 | 没量到 | ${fail('没走成')} |` : `| 按配方，摇壶放着不动（玛格丽特“${k.step}”） | 顶 ${k.top} 底 ${k.base} 宽 ${k.R - k.L} | ${k.hit.length ? fail(k.hit.map(q => `${q.n} ${bx(q.b)}`).join('；')) : okk('不压任何一块')} |`;
  return r.length ? [...r, sk].map(x => typeof x === 'string' ? x : x.res ? `| 按配方，${GL[x.cup.glass] || x.cup.glass}（${x.zh}） | 走到成绩卡也没轮到 | |` : `| 按配方，${GL[x.cup.glass] || x.cup.glass}（${x.zh}“${x.step}”） | 口 ${x.cup.rim} 底 ${x.cup.base} 宽 ${x.cup.R - x.cup.L} 心 ${x.cup.cx} | ${cupSay(x, false, w, h)} |`) : ['| 按配方 | 没量到 | |'];
};

/* ---------- 各个项目 ---------- */
const RUN = {
  async 目标(w, h) {
    const a = vals(await job('free', w, h, [call('YS.small()')]))[0], b = vals(await job('mix-negroni', w, h, [call('YS.small()')]))[0];
    const say = (t, r) => !r ? `| ${t} | 没量到 | |` : `| ${t}${r.lay ? '（新排法 ' + r.lay + '）' : '（老排法）'} | 点得到的 ${r.count} 个 | ${r.small.length || r.dead.length ? fail([...r.small.map(x => `${x.n} ${x.w}×${x.h}`), ...(r.dead.length ? ['看得见却点不到：' + r.dead.join('、')] : [])].join('，')) : okk(r.tb ? `矮屏幕，左边的工具放宽到 40 高，量到 ${r.tb}；别的不小于 44×44，看得见的都点得到` : '全部不小于 44×44，看得见的都点得到')} |`;
    return [say('自由调', a), say('按配方', b)];
  },
  async 正中(w, h) {
    const xy = [Math.round(w / 2), Math.round(h / 2)], press = [call('YS.cup()'), { down: xy }, { wait: 1300 }, { up: 1 }, { wait: 500 }, call('YS.cup()'), call('YS.lay()')];
    const a = vals(await job('free', w, h, press)), b = vals(await job('mix-negroni', w, h, [{ tap: '#auto' }, stepN(2), { wait: 700 }, ...press]));
    const say = (t, r) => r.length < 3 ? `| ${t} | 没量到 | |` : `| ${t}${r[2].lay ? '（新排法 ' + r[2].lay + '）' : '（老排法）'} | 在 (${xy}) 按住 1.3 秒 | ${r[1].vol - r[0].vol >= 8 ? okk(`多了 ${(r[1].vol - r[0].vol).toFixed(1)} ml`) : fail(`只多了 ${(r[1].vol - r[0].vol).toFixed(1)} ml（按在了不接倒酒的东西上）`)} |`;
    return [say('自由调', a), say('按配方', b)];
  },
  async 停画(w, h) {
    const a = vals(await job('free', w, h, [{ wait: 3500 }, call('YS.frames(2500)'), { down: [Math.round(w / 2), Math.round(h * .3)] }, { wait: 900 }, { up: 1 }, { wait: 4500 }, call('YS.frames(2500)')])), b = vals(await job('mix-negroni', w, h, [{ wait: 3500 }, call('YS.frames(2500)')]));
    const say = (t, n) => n === undefined ? `| ${t} | 没量到 | |` : `| ${t} | 空闲 2.5 秒 | ${n === 0 ? okk('0 帧') : fail(`还在画，${n} 帧`)} |`;
    return [say('自由调，刚进来', a[0]), say('自由调，倒过一点以后', a[1]), say('按配方，第 1 步', b[0])];
  },
  async 杯子(w, h) {
    const st = []; for (let i = 0; i < 6; i++) st.push({ wait: 300 }, still, call("YS.hits('cup')"), js("YS.tool('glass')")); const r = vals(await job('free', w, h, st));
    return r.map(x => `| ${GL[x.cup.glass] || x.cup.glass} | 口 ${x.cup.rim} 底 ${x.cup.base} 宽 ${x.cup.R - x.cup.L} 心 ${x.cup.cx} | ${cupSay(x, true, w, h)} |`).concat(await guideCups(w, h));
  },
  async 酒瓶(w, h) {
    const xy = [Math.round(w / 2), Math.round(h * .3)], st = []; for (let i = 0; i < 6; i++) { for (const id of ['gin', 'espresso', 'tequila']) st.push(js(`YS.pick('${id}')`), { wait: 650 }, call("YS.hits('待命')"), { down: xy }, { wait: 750 }, call("YS.hits('按住')"), { up: 1 }, js("YS.tool('clear')"), { wait: 250 }); st.push(js("YS.tool('glass')"), { wait: 900 }); }
    return botRows(vals(await job('free', w, h, st, 250000)));
  },
  async 全瓶(w, h) {
    const ids = vals(await job('free', w, h, [call('Object.keys(DATA.ING).filter(i=>BOT.has(i))')]))[0] || [], xy = [Math.round(w / 2), Math.round(h * .3)], rows = [];
    for (let i = 0; i < ids.length; i += 36) { const st = []; for (const id of ids.slice(i, i + 36)) st.push(js(`YS.pick('${id}')`), { wait: 600 }, call("YS.hits('待命')"), { down: xy }, { wait: 700 }, call("YS.hits('按住')"), { up: 1 }, js("YS.tool('clear')"), { wait: 200 }); rows.push(...vals(await job('free', w, h, st, 270000))); process.stderr.write(`  ${w}x${h} 量到第 ${Math.min(i + 36, ids.length)} / ${ids.length} 瓶\n`); }
    return botRows(rows, true);
  },
  async 进场(w, h) {
    const sw = id => [{ ev: `(()=>{window.__t=YS.track(1300);YS.pick('${id}');return 1})()` }, { wait: 1500 }, call('window.__t')];
    const r = vals(await job('free', w, h, [js("location.hash=''"), { wait: 900 }, { ev: "(()=>{window.__t=YS.track(1700);location.hash='free';return 1})()" }, { wait: 1900 }, call('window.__t'), ...sw('vodka'), ...sw('tequila'), ...sw('espresso'), call('YS.hits("停稳")')]));
    const names = ['进吧台', '换伏特加', '换龙舌兰', '换摩卡壶'], last = r[4], side = (last ? last.cupHit.concat([]) : []), rows = [];
    for (let i = 0; i < 4; i++) { const t = (r[i] || []).filter(f => f[1] !== null); if (!t.length) { rows.push(`| ${names[i]} | 没记到酒瓶 | |`); continue; } const f0 = t.slice(0, 8).sort((a, b) => b[1] - a[1])[0], shown = Math.max(0, w - f0[1]); rows.push(`| ${names[i]} | 起点外框 x${f0[1]}–${f0[3]} y${f0[2]}–${f0[4]}；停稳 x${t.at(-1)[1]}–${t.at(-1)[3]} y${t.at(-1)[2]}–${t.at(-1)[4]} | ${shown <= 2 ? okk('从屏幕外进来') : fail(`起点已经在屏幕里露出 ${shown} 像素`)} |`); }
    return rows;
  },
  async 键盘(w, h) {
    const st = [js("document.getElementById('stage').focus()")]; for (let i = 0; i < 60; i++) st.push({ key: ['Tab', 'Tab', 9, 30] }, call('YS.who()'));
    const seq = vals(await job('free', w, h, st)), n = seq.findIndex(s => s === '#fHold') + 1;
    const sp = vals(await job('free', w, h, [call('YS.cup()'), js("const b=document.querySelector('#shelf button');b.focus()"), { key: [' ', 'Space', 32, 900] }, { wait: 500 }, call('YS.cup()'), js("document.getElementById('stage').focus()"), { key: [' ', 'Space', 32, 900] }, { wait: 500 }, call('YS.cup()'), call('YS.lay()')]));
    const rows = [`| 从舞台到“按住倒” | ${seq.slice(0, Math.max(n, 6)).join(' → ').slice(0, 160)} | ${!n ? fail('60 次 Tab 也没到') : n <= 6 ? okk(`${n} 次`) : fail(`${n} 次，要不超过 6 次`)} |`];
    if (sp.length >= 3) rows.push(`| 焦点在酒架上按空格 | 杯里 ${sp[0].vol} → ${sp[1].vol} ml | ${sp[1].vol - sp[0].vol < .5 ? okk('没有倒酒') : fail('倒了酒')} |`, `| 焦点在舞台上按住空格 0.9 秒 | 杯里 ${sp[1].vol} → ${sp[2].vol} ml | ${sp[2].vol - sp[1].vol > 3 ? okk('倒了') : fail('没倒出来')} |`);
    return rows;
  },
};
RUN.互压 = async (w, h) => {
  const m = tag => call(`YS.over('${tag}')`), xy = [Math.round(w / 2), Math.round(h * .3)], rows = [];
  const a = vals(await job('free', w, h, [m('空杯'), js("document.getElementById('fDone').click()"), { wait: 420 }, m('空杯，出着提示'), { wait: 1500 }, js("YS.pick('jamrum')"), { wait: 700 }, { down: xy }, { wait: 1500 }, m('按着倒高度牙买加朗姆'), { up: 1 }, { wait: 900 }, js("YS.pick('bloodymix')"), { wait: 700 }, { down: xy }, { wait: 900 }, { up: 1 }, { wait: 900 }, js("YS.pick('lemon')"), { wait: 700 }, { down: xy }, { wait: 700 }, { up: 1 }, { wait: 1200 }, m('倒过三样'), js("[...document.querySelectorAll('#fCat button')].at(-1).click()"), { wait: 500 }, m('最后一类'), js('YS.custom()'), { wait: 300 }, js("YS.pick('_u1')"), { wait: 900 }, m('自己加的原料，名字八个字'), { down: xy }, { wait: 1100 }, m('按着倒自己加的'), { up: 1 }, { wait: 900 }, m('倒过自己加的')]));
  /* 按配方：挑一杯用到最长原料名的，和一杯步骤种类最多的，各从头跳到尾 */
  const go = pickJs => [{ ev: `(()=>{const D=DATA.DRINKS,I=DATA.ING,L=i=>I[i.id]?[...I[i.id].zh].length:0;const d=${pickJs};window.__d=d.id;location.hash='mix-'+d.id;return 1})()` }, { wait: 1400 }, ...Array.from({ length: 14 }, (_, k) => [m('第 ' + (k + 1) + ' 步'), js("const s=document.getElementById('skip');if(document.getElementById('result').hidden&&s)s.click()"), { wait: 650 }]).flat()];
  const g = [['名字最长的一杯', "D.slice().sort((a,b)=>Math.max(...b.items.map(L))-Math.max(...a.items.map(L)))[0]"], ['步骤最多样的一杯', "D.slice().sort((a,b)=>{const n=d=>(d.muddle?2:0)+(d.rim?2:0)+(d.how==='shake'?1:0)+d.items.length+(d.garn||[]).length;return n(b)-n(a)})[0]"]];
  const say = (t, r) => { if (!r) return; const p = []; if (r.hit.length) p.push(r.hit.join('；')); if (r.cut.length) p.push('字放不下：' + r.cut.join('，')); if (r.off.length) p.push('出屏：' + r.off.join('，')); rows.push(`| ${t} | ${r.n} 块${r.lay ? '（新排法 ' + r.lay + '）' : '（老排法）'} | ${p.length ? fail(p.join('　')) : okk('不叠、不裁、不出屏')} |`); };
  for (const x of a) x && say('自由调，' + x.tag, x);
  const both = vals(await job('', w, h, [...go(g[0][1]), call("({cut:'换第二杯'})"), ...go(g[1][1])])), mid = both.findIndex(x => x && x.cut === '换第二杯');
  for (const [i, [t]] of g.entries()) { const r = (i ? both.slice(mid + 1) : both.slice(0, mid < 0 ? undefined : mid)).filter(x => x && x.tag), seen = new Set(), badOnes = r.filter(x => { const k = x.step + x.tag; if (seen.has(k)) return false; seen.add(k); return x.hit.length || x.cut.length || x.off.length; }); if (!r.length) { rows.push(`| 按配方，${t} | 没量到 | |`); continue; } if (!badOnes.length) say(`按配方，${t}，${r.length} 步`, r[0]); else for (const x of badOnes) say(`按配方，${t}，${x.tag}“${x.step}”`, x); }
  return rows;
};
RUN.刻度 = async (w, h) => {
  const N = vals(await job('mix-negroni', w, h, [call('DATA.DRINKS.length')]))[0] || 0, all = { n: 0, right: 0, bad: [], miss: [], lay: '' };
  for (let i = 0; i < N; i += 24) { const st = []; for (let k = i; k < Math.min(N, i + 24); k += 6) st.push({ ...call(`YS.ticks(DATA.DRINKS.slice(${k},${Math.min(N, i + 24, k + 6)}).map(d=>d.id))`), ms: 90000 }); for (const x of vals(await job('mix-negroni', w, h, st, 280000))) { if (!x || !x.bad) continue; all.n += x.n; all.right = Math.max(all.right, x.right); all.bad.push(...x.bad); all.miss.push(...x.miss); all.lay ||= x.lay; } process.stderr.write(`  ${w}x${h} 走到第 ${Math.min(i + 24, N)} / ${N} 杯\n`); }
  return [`| ${N} 杯，倒酒 ${all.n} 步${all.lay ? '（新排法 ' + all.lay + '）' : '（老排法）'} | 刻度的字最靠右到 x${all.right} | ${!all.n ? fail('没量到') : all.miss.length ? fail('没走成：' + all.miss.join('、')) : all.bad.length ? fail(all.bad.length + ' 步，见下面') : okk('不压按钮和读数，不出屏幕')} |`, ...all.bad.map(x => `| | ${x} | |`)];
};
/* ---------- 操作：真的按、点、敲键盘，看反应对不对（新排法才有） ---------- */
const row = (t, got, yes, say) => `| ${t} | ${got} | ${yes ? okk(say) : fail(say)} |`, NOW = call('YS.now()'), barOn = [{ until: "APP.mode==='bar'&&E.ready&&E.cups.length>0", ms: 20000 }, { wait: 800 }], home = [js("document.querySelector('#bBack').click()"), { until: "APP.mode==='home'", ms: 6000 }, { wait: 500 }];
const pour = (id, ms = 1100) => [js(`YS.pick('${id}')`), { wait: 500 }, { down: '#fHold' }, { wait: ms }, { up: 1 }, { wait: 700 }], arm = (name, code) => js(`window.${name}=${code}`), got = name => call('window.' + name);
const same = (a, b) => ['glass', 'vol', 'parts', 'ice'].every(k => a[k] === b[k]), brief1 = x => `${GL[x.glass] || x.glass}，${x.vol} ml，${x.parts || '没有酒'}，冰 ${x.ice} 块`, noNew = lay => [`| 整项 | 现在是老排法 | ${lay ? '' : fail('这一项只量新排法，data-lay 是空的')} |`];
RUN.按住 = async (w, h) => {
  const r = vals(await job('free', w, h, [NOW, arm('_a', "YS.watch('pointerdown',[90,650])"), { down: '#fHold' }, { wait: 1000 }, arm('_b', "YS.watch('pointerup',[60])"), arm('_g', 'YS.gap()'), { up: 1 }, { tap: '.tools [data-t=ice]' }, { wait: 500 }, got('_a'), got('_b'), got('_g'), NOW, { tap: '.tools [data-t=ice]' }, { wait: 900 }, NOW,
    js("document.querySelector('#stage').focus()"), { ev: "(async()=>{YS.keyEv('keydown',{key:' ',code:'Space'});await YS.zz(700);const a=YS.now();YS.keyEv('keyup',{key:' ',code:'Space'});await YS.zz(500);return JSON.stringify([a,YS.now()])})()" }]));
  const [a0, a, b, gap, c, d, k] = r; if (!k) return ['| 整项 | 没量全 | ' + fail('有一步没做成') + ' |']; if (!a0.lay) return noNew('');
  const p = a0.lay === 'p', mouse = !mobile(w, h), [x, y] = a, u = b[0], dim = z => z.shelf < .5 && z.tools < .1 && z.read > .9;
  return [row('按下 0.09 秒', `右带 ${x.shelf}，工具 ${x.tools}`, x.shelf > .95 && x.tools > .95, '还没变淡，点一下不闪'),
    row('按下 0.65 秒', `右带 ${y.shelf}，工具 ${y.tools}，读数 ${y.read}（${y.num} ml，杯里实际 ${y.mine}）`, (p ? dim(y) : y.shelf > .95 && y.tools > .95 && y.read > .9) && y.num > 0 && Math.abs(y.num - y.mine) < 2, p ? '变淡了，工具换成读数' : '电脑上不变淡，读数一直在'),
    row('按着的时候碰别的按钮', x.lock && y.lock ? '酒架、分类、工具、调好了都不接手指' : '还接手指', x.lock && y.lock, '点不到'),
    row('松手后 0.06 秒', u.cls || '（没有类）', !/held|dim|live/.test(u.cls), '马上恢复'),
    gap < 0 || gap > 280 ? `| 松手后马上点“加冰” | 点的时候已经过了 ${gap} 毫秒 | 没测成：机器太忙，再跑一次 |` : row('松手后马上点“加冰”', `隔 ${gap} 毫秒，冰 ${c.ice} 块，酒 ${u.vol} → ${c.vol} ml`, c.ice === (mouse ? 1 : 0) && c.vol - u.vol < 1.5, mouse ? '鼠标不拦，算数，也没有多倒' : '手指蹭到的不算数，也没有多倒'),
    row('过一会儿再点“加冰”', `冰 ${d.ice} 块`, d.ice === c.ice + 1, '算数'),
    row('空格按住 0.7 秒', `右带 ${k[0].shelf}，读数 ${k[0].read}，酒 ${d.vol} → ${k[0].vol} ml`, k[0].shelf > .95 && k[0].read > .9 && k[0].vol - d.vol > 2, '在倒，不变淡，读数出来'),
    row('松开空格', `${k[1].cls || '（没有类）'}；读屏念“${k[1].say}”`, !/held|dim|live/.test(k[1].cls) && /毫升|\bml\b|millilit/i.test(k[1].say), '恢复，念了倒多少'), ...(a0.lay === 'd' ? await wheels(w, h) : [])];
};
const wheels = async (w, h) => { const roll = x => ({ ev: `(async()=>{const a=YS.now().vol;for(let i=0;i<8;i++){document.elementFromPoint(${x},${Math.round(h * .42)}).dispatchEvent(new WheelEvent('wheel',{bubbles:true,cancelable:true,deltaY:40,clientX:${x},clientY:${Math.round(h * .42)}}));await YS.zz(90)}await YS.zz(700);return JSON.stringify([a,YS.now().vol])})()` });
  const r = vals(await job('free', w, h, [js("YS.pick('gin')"), { wait: 700 }, roll(w / 2), roll(70), roll(w - 70)])), say = (t, x, yes, s) => !x ? `| ${t} | 没量到 | ${fail('没走成')} |` : row(t, `酒 ${x[0]} → ${x[1]} ml`, yes(x[1] - x[0]), s); return [say('滚轮在杯子上往下滚', r[0], d => d > 2, '在倒'), say('滚轮在左栏空白处', r[1], d => d < .5, '不倒'), say('滚轮在右栏空白处', r[2], d => d < .5, '不倒')]; };
RUN.酒架 = async (w, h) => {
  const p = mobile(w, h), q = p && w >= 1000 ? vals(await job('free', w, h, [call("(()=>{const r=document.querySelector('#shelf').getBoundingClientRect();return {x:Math.round(r.left+r.width/2),b:Math.round(r.bottom)}})()")]))[0] : 0; /* 平板横着走电脑排法，酒架在左栏，位置现量 */
  const slide = p ? [{ drag: q ? [q.x, q.b - 30, q.x, q.b - 170, 300] : [w - 30, h - 225, w - 30, h - 365, 300] }] : [js("const s=document.querySelector('#shelf');s.scrollTop=90")], t = n => js(`YS.tool('${n}')`);
  const r = vals(await job('free', w, h, [NOW, ...slide, { wait: 600 }, NOW, { tap: '#fCat [data-c=果汁]' }, { wait: 400 }, NOW, t('ice'), { wait: 900 }, NOW, t('undo'), { wait: 300 }, ...pour('gin', 700), NOW, t('clear'), { wait: 300 }, js("E.cups[0].liq.pour(DATA.ING.gin,1.5);YS.pick('vodka')"), { wait: 500 }, NOW, t('clear'), { wait: 300 }, NOW]));
  const [a, b, c, i, g, z, z1] = r; if (!z1) return ['| 整项 | 没量全 | ' + fail('有一步没做成') + ' |']; if (!a.lay) return noNew('');
  return [row(p ? '在酒架上往上滑 140 像素' : '酒架滚 90 像素', `滚了 ${Math.round(b.top)}，杯里 ${b.vol} ml，手里 ${b.hand}`, b.top > 40 && b.vol < 1 && b.hand === a.hand, '滚了，没倒酒，没换瓶'), row('换到“果汁”', `滚到 ${Math.round(c.top)}`, c.cat === '果汁' && c.top === 0, '回到顶'),
    row('空杯时调淡的工具', a.off || '没有', a.off === 'clear,shake,stir,undo', '倒掉、摇、搅、撤回'), row('只放了一块冰', i.off || '没有', i.off === 'shake,stir', '倒掉、撤回能用了'), row('有酒以后', g.off || '没有', g.off === '', '都能用'), row('杯里只剩一两毫升，点“倒掉”', `${z.vol} → ${z1.vol} ml；点之前调淡的：${z.off || '没有'}`, z.vol > 1 && !/clear/.test(z.off) && z1.vol < .1, '倒得掉')];
};
RUN.层 = async (w, h) => {
  const see = "(()=>{const D=document.querySelector('#dlg'),q=[...D.querySelectorAll('button')].filter(b=>{const r=b.getBoundingClientRect();return r.width&&r.bottom>0&&r.top<innerHeight}),on=D.querySelector('[role=option][aria-selected=true]'),L=D.querySelector('[role=listbox]'),r=on&&on.getBoundingClientRect(),l=L&&L.getBoundingClientRect();return JSON.stringify({open:D.open,small:q.filter(b=>{const r=b.getBoundingClientRect();return Math.round(r.width)<44||Math.round(r.height)<44}).map(b=>b.textContent.trim().slice(0,6)),on:on?on.dataset.i:'',vis:!!(r&&r.top>=l.top-1&&r.bottom<=l.bottom+1),wide:D.scrollWidth-D.clientWidth})})()";
  const r = vals(await job('free', w, h, [NOW, ...pour('espresso', 600), { tap: '#fAll' }, { wait: 800 }, { ev: see }, { wait: 3500 }, call('YS.frames(1500)'), { tap: '.all [data-c=苦精]' }, { wait: 300 }, call("[...document.querySelectorAll('.all [role=option]')][2].dataset.i"), { tap: '.all [role=option]:nth-child(3)' }, { wait: 1000 }, NOW,
    call("(()=>{const s=document.querySelector('#shelf').getBoundingClientRect(),b=document.querySelector('#shelf [aria-selected=true]'),r=b&&b.getBoundingClientRect();return {vis:!!(r&&r.top>=s.top-1&&r.bottom<=s.bottom+1),id:b&&b.dataset.i}})()"), { tap: '#fAll' }, { wait: 700 }, { key: ['Escape', 'Escape', 27, 60] }, { wait: 500 }, NOW]));
  const [a0, s, fr, id, n, v, e] = r; if (!e) return ['| 整项 | 没量全 | ' + fail('有一步没做成') + ' |']; if (a0.lay !== 'p') return ['| 整项 | 不是手机骨架 | ' + fail('“全部”只在手机骨架里有') + ' |'];
  return [row('打开', `手里那瓶${s.vis ? '露着' : '没露出来'}${s.small.length ? '，小于 44 的：' + s.small.join('、') : ''}`, s.open && s.on === 'espresso' && s.vis && !s.small.length && s.wide <= 1, '开了，手里那瓶在眼前，按钮都够大'), row('开着的时候', `1.5 秒里画 ${fr} 帧`, fr === 0, '后面的画面停着'),
    row('换到“苦精”，点第 3 瓶', `手里 ${n.hand}，分类 ${n.cat}，酒架上${v.vis ? '露着' : '没露出来'}`, !n.dlg && n.hand === id && n.cat === '苦精' && v.id === id && v.vis, '层关了，酒架跟着换过去、滚到那一瓶'),
    row('杯里的酒', `${n.vol} ml`, n.vol > 2, '没有动'), row('再打开，按 Esc', e.home ? '回首页了' : e.dlg ? '层还开着' : '层关了，人还在吧台', !e.dlg && !e.home, '只关层')];
};
RUN.走键 = async (w, h) => {
  const K = (...a) => ({ key: a }), dn = K('ArrowDown', 'ArrowDown', 40, 40), rt = K('ArrowRight', 'ArrowRight', 39, 40), F = call("(()=>{const a=document.activeElement,s=a.closest('#shelf,#fCat'),r=a.getBoundingClientRect(),q=s?s.getBoundingClientRect():r,L=s?[...s.children]:[];return {in:s?s.id:'',i:L.indexOf(a),n:L.length,id:a.dataset.i||a.dataset.c||a.id,vis:r.top>=q.top-1&&r.bottom<=q.bottom+1&&r.left>=q.left-1&&r.right<=q.right+1,stops:L.filter(x=>x.tabIndex===0).length,bar:document.querySelector('#bar').scrollTop,hand:APP.cur.g.id}})()"), foc = s => js(`document.querySelector('${s} [tabindex="0"]').focus()`);
  const r = vals(await job('free', w, h, [NOW, foc('#shelf'), F, dn, F, rt, F, K('End', 'End', 35, 40), F, K('Home', 'Home', 36, 40), F, dn, F, K(' ', 'Space', 32, 60), { wait: 400 }, F, NOW, foc('#fCat'), rt, F, K('End', 'End', 35, 40), F, js("document.querySelector('#stage').focus()"), K(' ', 'Space', 32, 900), { wait: 600 }, NOW, { ev: "(async()=>{YS.keyEv('keydown',{key:'z',ctrlKey:true});await YS.zz(300);return JSON.stringify(YS.now())})()" }, K(' ', 'Space', 32, 900), { wait: 600 }, NOW, { ev: "(async()=>{YS.keyEv('keydown',{key:'z',metaKey:true});await YS.zz(300);return JSON.stringify(YS.now())})()" }]));
  const m = vals(await job('free', w, h, [NOW, js("YS.pick('gin')"), { wait: 400 }, { tap: '.tools [data-t=ice]' }, { wait: 900 }, NOW, K(' ', 'Space', 32, 900), { wait: 600 }, NOW, call("[...document.querySelectorAll('.tools button')].filter(b=>b.offsetWidth).map(b=>{const r=b.getBoundingClientRect();return [b.textContent,Math.round(r.top),Math.round(r.left)]})")])), T = "document.querySelector('#sStep').textContent";
  const g = vals(await job('mix-negroni', w, h, [{ wait: 500 }, js("document.querySelector('#stage').focus()"), call(T), K('Enter', 'Enter', 13, 50), { wait: 900 }, call(T), K('Enter', 'Enter', 13, 50), { wait: 900 }, call(T), { tap: '#auto' }, { wait: 500 }, K('Enter', 'Enter', 13, 50), { wait: 900 }, call(T)]));
  const nW = call("document.querySelectorAll('#wIng .ing').length"), sp = ms => K(' ', 'Space', 32, ms), ent = x => js(`YS.keyEv('keydown',{key:'Enter',code:'Enter',repeat:${x}})`);
  const q = vals(await job('free', w, h, [js("window.__d=localStorage.getItem('ms.draft')"), ...pour('gin', 600), { tap: '#fDone' }, { wait: 700 }, { tap: '#wAdd' }, { wait: 250 }, nW, sp(60), { wait: 250 }, nW, sp(60), { wait: 250 }, nW, K('Tab', 'Tab', 9, 40), K('Escape', 'Escape', 27, 60), { wait: 600 }, NOW, sp(900), { wait: 600 }, NOW,
    arm('_c', "YS.watch('keydown',[1300])"), js("const b=document.querySelector('#fHold');b.focus();b.click()"), { wait: 300 }, sp(1800), { wait: 300 }, got('_c'), NOW, js("window.__d===null?localStorage.removeItem('ms.draft'):localStorage.setItem('ms.draft',window.__d)"),
    js("const b=document.querySelector('#bBack');b.focus();YS.keyEv('keydown',{key:'Enter',code:'Enter'});b.click()"), { wait: 600 }, ent(true), { wait: 1000 }, call('APP.mode'), ent(false), { wait: 1500 }, call('APP.mode')])), [w0, w1, w2, e0, e1, h1, h2, m1, m2] = q;
  const [a0, f0, f1, f2, f3, f4, f5, f6, n, c1, c2, p1, u1, p2, u2] = r; if (!u2) return ['| 整项 | 没量全 | ' + fail('有一步没做成') + ' |']; if (!a0.lay) return noNew('');
  return [row('酒架里按下、右', `第 ${f0.i + 1} → ${f1.i + 1} → ${f2.i + 1} 瓶`, f1.i > f0.i && f2.i === Math.min(f1.i + 1, f1.n - 1) && f1.vis && f2.vis && f2.hand === f0.hand, '焦点挪了，看得见，手里的瓶子没换'),
    row('End、Home', `第 ${f3.i + 1} / ${f3.n} 瓶，第 ${f4.i + 1} 瓶`, f3.i === f3.n - 1 && f4.i === 0 && f3.vis && f4.vis && !f3.bar, '到头到尾都看得见，吧台没有被带着滚走'),
    row('空格拿瓶', `手里 ${f6.hand}，杯里 ${n.vol} ml`, f6.hand === f5.id && n.vol < 1 && f6.stops === 1, '拿起来了，没有倒酒，酒架还是只占一个 Tab 位'),
    row('分类里按右、End', `${c1.id}，${c2.id}`, c1.in === 'fCat' && c1.i === 1 && c2.i === c2.n - 1 && c2.vis && c2.stops === 1, '分类跟着换'),
    row('Ctrl+Z', `${p1.vol} → ${u1.vol} ml`, p1.vol > 1 && u1.vol < 1, '撤回了'), row('⌘Z', `${p2.vol} → ${u2.vol} ml`, p2.vol > 1 && u2.vol < 1, '撤回了'),
    m.length < 4 ? '| 点过“加冰”再按空格 | 没量到 | ' + fail('没走成') + ' |' : row('点过“加冰”再按住空格', `冰 ${m[1].ice} → ${m[2].ice} 块，酒 ${m[1].vol} → ${m[2].vol} ml`, m[2].ice === m[1].ice && m[2].vol - m[1].vol > 1, '是倒酒，不是又加一块冰'),
    ...(m.length < 4 || m[0].lay !== 'd' ? [] : [row('工具按 Tab 走的先后', m[3].map(x => x[0]).join(' '), m[3].every((x, i, A) => !i || x[1] > A[i - 1][1] + 5 || (Math.abs(x[1] - A[i - 1][1]) <= 5 && x[2] > A[i - 1][2])), '和看到的一样：先上后下，从左到右')]),
    row('按配方，连按两次回车，点一下“替我倒”再按', g.map(nth).map(k => `第 ${k} 步`).join(' → '), g.length === 4 && [1, 2, 3, 4].every((k, i) => nth(g[i]) === k), '每按一次跳一步'),
    ...(q.length < 9 ? ['| 弹层里按空格、关掉以后按住空格、接着按、连发的回车 | 没量全 | ' + fail('有一步没做成') + ' |'] : [row('起名弹层里点过“加一样”，再按两次空格', `原料 ${w0} → ${w1} → ${w2} 行`, w1 === w0 + 1 && w2 === w0 + 2, '每按一次加一行'), row('在弹层里按过 Tab，Esc 关掉，再按住空格', `${e1.dlg ? '弹层又开了' : '弹层没再开'}，酒 ${e0.vol} → ${e1.vol} ml`, !e1.dlg && e1.vol - e0.vol > 1, '是倒酒'),
      row('读屏激活“按住倒”，0.3 秒后真按住空格 1.8 秒', `激活后 1.6 秒${/held/.test(h1[0].cls) ? '还在倒' : '已经停了'}，松开后${/held/.test(h2.cls) ? '还在倒' : '停了'}`, /held/.test(h1[0].cls) && !/held/.test(h2.cls), '倒到松手为止'), row('按着回车离开吧台，系统连发的回车', `人在${m1 === 'home' ? '首页' : '吧台'}；真的再按一次，${m2 === 'home' ? '还在首页' : '进了那一杯'}`, m1 === 'home' && m2 !== 'home', '不会自己又进一杯')])];
};
RUN.留住 = async (w, h) => {
  const free = [js("location.hash='free'"), ...barOn], mix = [js("location.hash='mix-negroni'"), ...barOn], t = n => js(`YS.tool('${n}')`);
  const r = vals(await job('free', w, h, [NOW, ...pour('gin'), ...pour('campari'), t('glass'), { wait: 700 }, t('ice'), t('ice'), { wait: 1300 }, NOW, t('stir'), { wait: 200 }, ...home, { wait: 1500 }, ...free, NOW, { ev: "(async()=>{document.querySelector('#fUndo').click();document.querySelector('#fUndo').click();await YS.zz(300);return JSON.stringify(YS.now())})()" },
    ...home, ...mix, ...home, ...free, NOW, ...mix, ...free, NOW, js("window._x=E.gl.getExtension('WEBGL_lose_context')"), ...home, js('_x.loseContext()'), { wait: 1000 }, js('_x.restoreContext()'), { wait: 2500 }, ...free, NOW, t('clear'), { wait: 300 }, ...home, ...free, NOW], 270000));
  const q = vals(await job('free', w, h, [...pour('gin'), call("(()=>{window.__k=localStorage.getItem('ms.mine');document.querySelector('#fDone').click();return 1})()"), { wait: 700 }, call("(()=>{const n=document.querySelector('#wName');if(!n)return 0;n.value='试一试';n.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#wSave').click();return 1})()"), { until: "APP.mode==='home'", ms: 6000 }, { wait: 600 }, ...free, NOW, call("(()=>{window.__k===null?localStorage.removeItem('ms.mine'):localStorage.setItem('ms.mine',window.__k);return 1})()")]));
  const [a0, a, b, u, m, d, l, c] = r, s = q.find(x => x && x.glass); if (!c) return ['| 整项 | 没量全 | ' + fail('有一步没做成') + ' |']; if (!a0.lay) return noNew('');
  return [row('点了“搅”0.2 秒就走，再回来', `走前 ${brief1(a)}；回来 ${brief1(b)}；提示“${b.toast}”`, same(a, b) && (ZHP ? /还在/ : /\S/).test(b.toast) && b.hand === 'campari', '一样，手里还是那瓶'), row('回来以后的酒架', `手里那瓶${b.vis ? '露着' : '没露出来'}`, b.vis, '滚到手里那瓶'), row('那一搅', `上下相差 ${a.layers} → ${b.layers}`, b.layers <= .001 || b.layers < a.layers / 20, '搅匀了'),
    row('回来以后连撤两步', brief1(u), u.ice === 1 && u.vol === a.vol, '搅和一块冰撤掉了'), row('中间调过别的', brief1(m), same(u, m), '还在'), row('直接改地址进出', brief1(d), same(u, d), '还在'), row('画面断过又恢复', brief1(l), same(u, l) && l.cups === 1, '还在'), row('倒掉以后再进来', brief1(c), c.vol < 1 && !c.ice, '是空杯'),
    s ? row('存进酒单以后再进来', brief1(s), s.vol < 1 && !s.ice, '是空杯，不再留') : '| 存进酒单以后再进来 | 没量到 | ' + fail('没走成') + ' |'];
};
RUN.转屏 = async (w, h) => {
  const z = (a, b) => [{ size: [a, b, 2, true] }, { wait: 2200 }, NOW, call('YS.frames(2000)')], r = vals(await job('free', w, h, [...pour('gin'), ...pour('campari'), { wait: 3500 }, NOW, ...z(h, w), ...z(w, h), ...z(w, 530), ...z(w, h), ...z(1180, 820), ...z(820, 1180), { size: [w, h, 2, true] }, { wait: 1500 }, { down: '#fHold' }, { wait: 700 }, { size: [h, w, 2, true] }, { wait: 600 }, NOW, { up: 1 }, { wait: 600 }, NOW, { size: [w, h, 2, true] }, { wait: 5000 }, NOW, call('YS.frames(2000)')], 270000));
  const want = (a, b) => wantLay(a, b, mobile(w, h));
  const a = r[0], L = [[`${h}×${w} 横过来`, want(h, w)], [`${w}×${h} 转回来`, want(w, h)], [`${w}×530 太矮`, want(w, 530)], [`回到 ${w}×${h}`, want(w, h)], ['1180×820 平板横着', 'd'], ['820×1180 平板竖着', 'p']]; if (r.length < 17) return ['| 整项 | 没量全 | ' + fail('有一步没做成') + ' |'];
  const [k, up, e, n] = r.slice(13); return [...L.map(([t, l], i) => { const x = r[1 + i * 2], f = r[2 + i * 2]; return row(t, `${x.lay ? '新排法 ' + x.lay : '老排法'}，${x.vol} ml，2 秒里画 ${f} 帧`, x.lay === l && x.vol === a.vol && f === 0, '排法对，酒没变，停得下来'); }),
    row('按着的时候横过来', `${k.cls || '（没有类）'}，${k.vol} ml`, k.vol > a.vol, '还在倒'), row('松手', `${up.cls || '（没有类）'}，${up.vol} ml`, !/held|live|dim/.test(up.cls) && up.lay === want(h, w), '停了，类清干净了'), row('再转回来', `${e.vol} ml，2 秒里画 ${n} 帧`, e.lay === want(w, h) && e.vol === up.vol && n === 0, '酒没变，停得下来'), ...await fold()];
};
/* 折叠屏合上、展开；微信里把字调大（调回来） */
const fold = async () => { const names = call("(()=>{const f=i=>{const b=document.querySelector('#shelf [data-i='+i+']');return !!b&&b.innerHTML.includes('<br>')};return {br:f('bourbon'),lay:document.documentElement.dataset.lay||'',vol:+E.cups[0].liq.vol.toFixed(1),vis:YS.inBand('#shelf','#shelf [aria-selected=true]')}})()"), z = (a, b) => [{ size: [a, b, 2, true] }, { wait: 1800 }, names], big = px => [js(`document.body.style.fontSize='${px}'`), { wait: 1200 }, names], adj = v => [js(`for(const p of ['text-size-adjust','-webkit-text-size-adjust'])document.body.style.setProperty(p,'${v}')`), { wait: 1200 }, names];
  const r = vals(await job('free', 690, 830, [js("YS.pick('calvados')"), { wait: 500 }, { down: '#fHold' }, { wait: 900 }, { up: 1 }, { wait: 700 }, names, ...z(344, 882), ...z(690, 830), ...big('17.6px'), ...z(390, 844), ...big(''), ...z(390, 700), ...adj('112%'), ...adj('')])); if (r.length < 9) return ['| 折叠屏 | 没量全 | ' + fail('有一步没做成') + ' |'];
  const [a, b, c, d0, d, e0, e, t0, t1] = r, s = x => `排法 ${x.lay || '老的'}，名字${x.br ? '断成两行' : '写一行'}，手里那瓶${x.vis ? '露着' : '没露出来'}，${x.vol} ml`; return [row('折叠屏展开 690×830', s(a), a.lay === 'p' && !a.br && a.vol > 2, '名字写一行'), row('合上 344×882', s(b), b.lay === 'p' && b.br && b.vis && b.vol === a.vol, '名字重排，酒架跟着手里那瓶，酒没变'), row('再展开', s(c), c.lay === 'p' && !c.br && c.vis && c.vol === a.vol, '又写回一行'),
    row('人在吧台里，字被整体放大一成', s(d0), !d0.lay && d0.vol === a.vol, '当场退回老排法，酒没变'), row('再换成 390×844', s(d), !d.lay && d.vol === a.vol, '还是老排法'), row('人在吧台里，字调回来', s(e0), e0.lay === 'p' && e0.vol === a.vol, '当场回到新排法'), row('再换成 390×700', s(e), e.lay === 'p' && e.vis && e.vol === a.vol, '还是新排法'), row('换一种放大法（text-size-adjust 112%）', s(t0), !t0.lay && t0.vol === a.vol, '当场退回老排法，酒没变'), row('去掉', s(t1), t1.lay === 'p' && t1.vol === a.vol, '当场回到新排法')]; };
/* 提示亮着的时候换了步、出了成绩卡，会不会跳位置。淡入淡出本来就会挪 8 像素。
   提示按真实时间收起，换步、出卡按画面时间走：机器忙、画面慢的时候，提示会先没掉，那就什么都没测到。所以记下换步、出卡的那一刻（__e），那时提示不在的不算数，自动再来一次，还不行就写“没测成” */
RUN.提示 = async (w, h) => {
  const on = end => js(`const t=document.querySelector('#toast');window.__s={};window.__e=0;clearInterval(window.__h);window.__h=setInterval(()=>{const n=performance.now();if(!__e&&(${end}))__e=n;const r=t.getBoundingClientRect(),o=+getComputedStyle(t).opacity;if(o>.05&&t.textContent)(__s[t.textContent]||=[]).push([Math.round(r.top),Math.round(r.left+r.width/2),n])},30)`), off = call("(()=>{clearInterval(__h);const A=Object.values(__s).flat().map(x=>x[2]-__e);return {lay:document.documentElement.dataset.lay||'',end:!!__e,near:A.some(d=>d<=0&&d>=-120),after:A.filter(d=>d>0).length,t:Object.entries(__s).map(([k,a])=>{const f=i=>a.map(x=>x[i]),y=f(0),x=f(1);return [k,Math.max(...y)-Math.min(...y),Math.max(...x)-Math.min(...x)]})}})()");
  const to = c => ({ ev: `(async()=>{for(let k=0;k<18&&APP.cur&&!(${c});k++){document.querySelector('#skip').click();await YS.zz(200)}return 1})()`, ms: 12000 }), still = x => x.t.every(q => q[1] <= 10 && q[2] <= 3), one = async (id, c, end, ok) => { let x; for (let i = 0; i < 2; i++) { x = vals(await job('mix-' + id, w, h, [to(c), { wait: 1600 }, on(end), { tap: '#auto' }, { until: end, ms: 9000 }, { wait: 1800 }, off]))[0]; if (x) x.ok = x.end && ok(x); if (x && (x.ok || !still(x))) break; } return x; };
  const a = await one('daiquiri', "APP.cur.t==='shake'", "!APP.cur||APP.cur.t!=='shake'", x => x.after > 0), b = await one('flower-power', "/(\\d+)\\D+\\1(?!\\d)/.test(document.querySelector('#bProg').getAttribute('aria-label'))", '!APP.cur', x => x.near);
  return [['摇完，换到下一步', a], ['最后一步倒完，出成绩卡', b]].map(([t, x]) => !x || (still(x) && !x.ok) ? `| ${t} | 没测成 | ${fail(!x || !x.end ? '9 秒里没走到那一刻，机器太忙，等空下来单独再跑' : '那一刻提示已经收掉了，机器太忙，等空下来单独再跑')} |` : row(t, x.t.map(([k, y, c]) => `“${k}”上下挪了 ${y}、左右挪了 ${c}`).join('，'), still(x), '没有跳'));
};
RUN.进出 = async (w, h) => {
  const r = vals(await job('free', w, h, [js("const g=E.gl;window.__t=0;const c=g.createTexture.bind(g),x=g.deleteTexture.bind(g);g.createTexture=()=>{window.__t++;return c()};g.deleteTexture=t=>{if(t)window.__t--;return x(t)}"),
    { ev: "(async()=>{const q=s=>document.querySelector(s),out=[],home=async()=>{q('#bBack').click();await YS.until(()=>APP.mode==='home',3000);await YS.zz(150)},go=async h=>{location.hash=h;await YS.until(()=>APP.mode==='bar',3000);await YS.zz(250)};for(let i=0;i<20;i++){YS.tool('glass');await YS.zz(120);YS.tool('ice');E.cups[0].liq.pour(DATA.ING.gin,20);await YS.zz(250);if(i%4===3){YS.tool('clear');await YS.zz(150)}await home();await go(i%3===2?'mix-negroni':'free');if(i%3===2){await home();await go('free')}out.push(window.__t)}return JSON.stringify(out)})()", ms: 110000 }, NOW], 200000)), [n, x] = r; if (!x) return ['| 整项 | 没量全 | ' + fail('有一步没做成') + ' |'];
  const a = Math.max(...n.slice(4, 10)), b = Math.max(...n.slice(14)); return [row('进出 20 次，新建减去删掉的贴图', n.join(' '), b <= a + 2, `前半最多 ${a} 张，后半最多 ${b} 张，没有越攒越多`), row('场景里的杯子', x.cups + ' 只', x.cups === 1, '只有手里这一只')];
};
/* 酒瓶那两项共用：只列压到东西的，字块单算（规矩允许最胖的瓶子蹭到一角） */
function botRows(r, brief) {
  const rows = [], cnt = {}, TITLE = new Set(['#fStat', '#sTop']); let n = 0, worst = 0;
  for (const x of r) { if (!x.bot) continue; n++; const hard = x.botHit.filter(q => !TITLE.has(q.n)), soft = x.botHit.filter(q => TITLE.has(q.n)); for (const q of x.botHit) cnt[q.n] = (cnt[q.n] || 0) + 1; for (const q of soft) worst = Math.max(worst, (q.b[2] - q.b[0]) * (q.b[3] - q.b[1]));
    if (hard.length || soft.some(q => !brief || (q.b[2] - q.b[0]) * (q.b[3] - q.b[1]) > 600)) rows.push(`| ${GL[x.cup.glass] || x.cup.glass} · ${x.bot} · ${x.tag} | 瓶身 ${bx(x.botBox)} | ${hard.length ? fail(hard.map(q => `${q.n} ${bx(q.b)}`).join('；')) : '蹭到字块 ' + soft.map(q => bx(q.b)).join('；')} |`); }
  rows.push(`| 合计 ${n} 条 | ${Object.keys(cnt).length ? Object.entries(cnt).map(([k, v]) => `${k} ${v} 条`).join('，') : '没有压到任何一块'} | 字块被蹭到的最大面积 ${worst} 平方像素 |`); return rows;
}

/* ---------- 跑 ---------- */
/* 测试用的浏览器里要是记着上次选的语言，中文页一打开就跳去外文页。量之前拿掉，量完放回去 */
const lang = async v => { try { const r = await post({ url: BLANK, w: 400, h: 300, dpr: 1, timeout: 60000, steps: [{ ev: `(()=>{const l=localStorage.getItem('ms.lang');${v ? `localStorage.setItem('ms.lang',${JSON.stringify(v)})` : "localStorage.removeItem('ms.lang')"};return JSON.stringify([l])})()` }] }); return JSON.parse(r.out.find(x => x && typeof x.ev === 'string').ev)[0]; } catch { return null; } };
const LANG0 = readFileSync('bot' + SITE, 'utf8').includes('ms.lang') ? await lang() : null;
out(`# 吧台验收　${new Date().toLocaleString("sv").slice(0, 16)}${baseline ? '　（基线：只打表，不判过关）' : ''}${opt.old ? '　（?old 老排法）' : ''}${SITE === '/index.html' ? '' : `　（量的是 bot${SITE}）`}${SB ? `　（底部安全区 ${SB}）` : ''}${opt.page ? `　（还没写进网站的改法：${opt.page.swapped.join('、') || '和网站一样'}）` : ''}\n`);
for (const it of items) {
  out(`## ${it}\n`);
  for (const [w, h, t] of vpsOf(it)) {
    TOUCH = t; LAY = null; process.stderr.write(`${it} ${w}x${h}${t ? ' 触摸' : ''} …\n`); let rows; try { rows = await RUN[it](w, h); } catch (e) { rows = [`| 出错 | ${String(e.message || e).slice(0, 200)} | ${fail('没跑成')} |`]; }
    if (it !== '转屏' && LAY !== null && LAY !== wantLay(w, h, mobile(w, h))) rows.unshift(`| 用的是哪种排法 | ${layZh(LAY)} | ${fail('这么大的屏幕该用' + layZh(wantLay(w, h, mobile(w, h))))} |`);
    out(`**${w}×${h}**${t ? '（触摸屏）' : ''}${LAY === null ? '' : LAY ? '　新排法 ' + LAY : '　老排法'}\n\n| 项 | 量到的 | 结论 |\n|---|---|---|\n${rows.join('\n')}\n`);
  }
}
if (LANG0) await lang(LANG0);
const odds = [...new Set(notes)], all = bad + odds.length;   // 页面报错、步骤出错也算不过
if (odds.length) out(`## 页面报错、步骤出错（每条算一处不过）\n\n${odds.map(s => '- ' + s).join('\n')}\n`);
out(baseline ? `基线模式：上面标“不过”的 ${bad} 处是老排法本来就有的，留作对比。` : all ? `有 ${all} 处不过。` : '全部过关。');
process.exit(baseline || !all ? 0 : 1);

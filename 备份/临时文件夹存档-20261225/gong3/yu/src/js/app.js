(() => {
  const Z = YU.zh; /* 中文页。外文页的数据在 about.js 开头换成了译文，中文原名在 zh0、sub0、say0、line0 里 */
  const $ = id => document.getElementById(id), { ING, DRINKS, TASTES, BASES, GARN, HOW, CATS, ALIAS, FRESH, MASTERS } = DATA, { finished, garnish, MUDDLE, iceSize, FOAM, ingOf, iceOptics, rimC, tint } = CUPS;
  const clamp = (x, a, b) => x < a ? a : x > b ? b : x, mix = (a, b, f) => a + (b - a) * f, esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), fmt = n => Z ? String(Math.round(n * 10) / 10) : YU.num(Math.round(n * 10) / 10);
  /* 中文用全角空格隔开的几样，外文用一个点；中文的逗号、句号，外文换成自己的 */
  const SEP = Z ? '　' : ' · ', COMMA = Z ? '，' : ', ', STOP = Z ? '。' : '. ', sp = Z ? '' : ' ', NB = Z ? ' ' : '\u00a0', full_ = x => Z ? `${x}。` : /[.!?…]$/.test(x) ? x : `${x}.`;
  const zh0 = o => o.zh0 || o.zh, low = x => !Z && /^[A-ZÀ-ÖØ-Þ][^A-ZÀ-ÖØ-Þ]/.test(x) ? x.charAt(0).toLowerCase() + x.slice(1) : x, minor = x => /!/.test(YU.N[x] || '') ? x : low(x), chain = (l, end) => YU.list(l.map((x, i) => i ? minor(x) : x), end);
  /* 分类、口味里头存的是中文，程序要比；显示的时候才译。同一个词别处还有别的意思（“糖浆”也是一样原料的名字，“气泡”也是一种口味），所以分类单独写一份 */
  const CATN = { 基酒: T('基酒¦原料分类'), 利口酒: T('利口酒¦原料分类'), 葡萄酒和清酒: T('葡萄酒和清酒¦原料分类'), 苦精: T('苦精¦原料分类'), 果汁: T('果汁¦原料分类'), 糖浆: T('糖浆¦原料分类'), 气泡: T('气泡¦原料分类，苏打水、汤力水、可乐这些带汽的'), 其他: T('其他¦原料分类'), 自己加的: T('自己加的¦原料分类，用的人自己加进来的') };
  const catN = c => CATN[c] || T(c), tasteN = t => t === '气泡' ? T('气泡¦口味，说一杯酒是带汽的') : T(t), tastes = l => Z ? l.join('、') : l.map((t, i) => i ? low(tasteN(t)) : tasteN(t)).join(', ');
  /* 重音不重音、大写小写都当一样：搜索、比两个名字是不是同一个 */
  const fold = x => Z ? x.toLowerCase() : x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/[‘’]/g, "'");
  /* 外文页搜东西时多认的叫法：牌子名、别国的写法。中文的别名在数据里（ALIAS） */
  const ALSO = Z ? {} : { triple: 'Cointreau', orangecur: 'Grand Marnier Cointreau', kahlua: 'Kahlúa Tia Maria', elder: 'St-Germain Saint-Germain', dvermouth: 'Noilly Prat', svermouth: 'vermouth rosso', bourbon: 'whisky', rye: 'whisky', scotch: 'whisky whiskey', islay: 'whisky whiskey scotch', malt: 'whisky whiskey scotch', jwhisky: 'whiskey', newmake: 'whisky whiskey', cognac: 'brandy', pisco: 'brandy', grappa: 'brandy', calvados: 'brandy', prosecco: 'sparkling wine', champagne: 'sparkling wine', soda: 'club soda seltzer sparkling water', sprite: 'Sprite 7Up', cola: 'Coca-Cola Coke Pepsi', tonic: 'Schweppes', syrup: 'sugar syrup', rich: 'sugar syrup', espresso: 'coffee', lager: 'beer', cream: 'heavy cream' };
  const enOf = d => !d.en || !Z && fold(d.en) === fold(d.zh) ? '' : d.en; /* 名字底下那行外文名：外文页里跟名字一样就不写第二遍 */
  const bEn = g => { const b = BOT.has(g.id) && BOT.DEF[g.id]; return !b ? g.en || '' : !Z && /^(现榨|自制|新鲜|冷泡|一[只颗]|鲜)/.test(b.zh) ? '' : b.en; };
  const subOf = g => !Z && Object.values(ING).some(x => x.zh === g.sub) ? minor(g.sub) : g.sub;
  const soft = t => Z ? t : t.replace(/\p{L}{10,}/gu, w => { const V = 'aeiouyàâéèêëîïôûùœæ', v = c => c && V.includes(c.toLowerCase()), on = x => /^(?:[bcdfgkptv][lr]|[cpst]h|gn|qu)/i.test(x) ? 2 : 1; let o = w.slice(0, 3); for (let i = 3; i < w.length; i++) { const r = w.slice(i), k = on(r); if (r.length > 3 && !v(r[0]) && v(r[k]) && on(w[i - 1] + r[0]) === 1) o += '\u00ad'; o += w[i]; } return o; });
  const noBr = x => x.replace(Z ? /（.*）/ : /\s*\(.*\)/, ''); /* 去掉用量后头括号里那截 */
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('ms.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('ms.' + k, JSON.stringify(v)); } catch { } } };
  const calm = matchMedia('(prefers-reduced-motion:reduce)'), touch = matchMedia('(pointer:coarse)').matches;
  const APP = window.APP = { custom: {} };
  const arr = k => { const v = store.get(k, []); return Array.isArray(v) ? v.filter(Boolean) : []; }, customList = arr('ing'), mine = arr('mine'); let own = new Set(arr('own')), unit = store.get('unit', 'ml');
  const addCustom = c => { APP.custom[c.id] = { ...c, cat: '自己加的', sugar: c.sugar || 0, acid: c.acid || 0, bitter: 0, density: c.abv > 30 ? .95 : 1.03, look: c.look || 'tinted', fizz: 0 }; }; customList.forEach(addCustom);
  const allIng = () => [...Object.values(ING), ...Object.values(APP.custom)], ing = id => ING[id] || APP.custom[id] || { ...ING.soda, id, zh: T('没找到的原料') };
  const buzz = n => { try { const u = navigator.userActivation; navigator.vibrate && (!u || u.hasBeenActive) && navigator.vibrate(n); } catch { } };

  /* ---------- 颜色 ---------- */
  const hex = c => '#' + c.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join(''), rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const dropCol = c => { const a = c.liq.average(), k = Math.min(1, a[4] * 3); return c.tint().map((x, i) => (x * .8 + .16) * (1 - k) + Math.min(1, a[5 + i]) * k); }; // 溅起来的水花，颜色跟着杯里的酒

  /* 杯子里除了冰还能装多少。旧版杯子大一些，那时存的大杯配方换个装得下的杯子，都装不下就按比例减 */
  const roomOf = (id, d) => { const g = E.G[id]; return d.ice ? g.cap * .985 - Math.min(g.cap * .5, d.ice * 8 * iceSize(d) ** 3 * .82) - 2 : g.cap * .95; };
  const fit = d => {
    const t = d.items.reduce((a, i) => a + i.ml, 0); if (!E.G[d.glass] || t <= roomOf(d.glass, d)) return d; const g = ['rocks', 'collins', 'balloon', 'coupe', 'martini', 'flute'].filter(k => roomOf(k, d) >= t).sort((a, b) => roomOf(a, d) - roomOf(b, d))[0];
    if (g) d.glass = g; else { d.glass = 'balloon'; const k = roomOf('balloon', d) / t; d.items = d.items.map(i => ({ ...i, ml: Math.max(1, Math.floor(i.ml * k * 2) / 2) })); } return d;
  };
  mine.forEach(d => Array.isArray(d.items) && fit(d));

  /* ---------- 酒单索引 ---------- */
  let deck = []; const rebuild = () => { deck = [...DRINKS, ...mine]; }; rebuild(); const find = id => deck.find(d => d.id === id), cupOf = d => d._cup || (d._cup = finished(d));
  const JUICE = { limes: { id: 'lime', ml: 30, tag: '' } }, full = d => d.muddle && JUICE[d.muddle[0]] ? [...d.items, JUICE[d.muddle[0]]] : d.items; // 捣一整颗青柠约出 30 ml 汁
  const spec = d => { let v = 0, a = 0, s = 0, c = 0, b = 0; for (const i of full(d)) { const g = ingOf(d, i.id); v += i.ml; a += i.ml * g.abv / 100; s += i.ml * g.sugar / 100; c += i.ml * g.acid / 100; b += i.ml * g.bitter; } const w = d.how === 'shake' ? .25 : d.how === 'blend' ? .4 : d.how === 'stir' ? .2 : d.ice ? .1 : 0, f = v * (1 + w); return { ml: f, abv: f ? a / f * 100 : 0, g: a * .789, sugar: s, acid: c, bitter: v ? b / v : 0 }; };
  const abvText = d => { const s = spec(d); return s.abv < .5 ? T('无酒精') : T`约 ${Math.round(s.abv)} 度¦酒精度`; }, quarter = x => { const q = Math.max(.25, Math.round(x * 4) / 4), w = Math.floor(q); return `${w || ''}${['', '¼', '½', '¾'][Math.round((q - w) * 4)]}`; };
  const BIT = new Set(['bitters', 'obitters', 'peychaud', 'cbitters', 'gbitters', 'zgarden']); /* 苦精一类，按“甩”算 */
  const amt = (i, u = unit) => i.say || amount(i.ml, i.about, i.id, u), amount = (ml, about, id, u = unit) => {
    if (BIT.has(id) && ml <= 3) return T`${Math.max(1, Math.round(ml))} 甩（约 ${fmt(ml)} ml）¦用量，括号照样留着`; if (u === 'oz' && ml < 6) return about ? T`约 ${quarter(ml / 5)} 吧勺¦用量，空格子是一、一又二分之一这样的数` : T`${quarter(ml / 5)} 吧勺¦用量，空格子是一、一又二分之一这样的数`;
    const q = u === 'oz' ? `${quarter(ml / 30)}${NB}oz` : `${fmt(ml)}${NB}ml`; return about ? T`约 ${q}¦用量，空格子是几毫升` : q; };

  /* ---------- 画布与自适应清晰度 ---------- */
  const geo = { dirty: true }, cv = $('gl'); let W = 1, H = 1, level = 0, dirty = true, alive = true; const LV = [1, .82, .66, .52, .42];
  const base = () => { const cap = Math.sqrt((touch ? 2.4e6 : 3.6e6) / (W * H)); return Math.min(devicePixelRatio || 1, 2, Math.max(1, cap)); };
  function size() { W = cv.clientWidth || innerWidth; H = cv.clientHeight || innerHeight; E.lod = LV[level]; E.resize(W, H, base() * LV[level]); dirty = geo.dirty = true; relay(); }
  /* 明显不到 60 帧就降一档；降了没用再降一档，降到底还没用说明是系统限帧（省电模式），退回原样 */
  const pace = { a: [], sum: 0, skip: 40, tried: 0, ban: 0, prev: 0, ok: 0, need: 3, up: 0 };
  function watchPace(ms) {
    if (ms > 1000) { pace.a.length = pace.sum = 0; return; } if (pace.skip > 0) { pace.skip -= Math.max(1, ms / 25); return; }
    pace.a.push(ms); pace.sum += ms; if (pace.a.length < 45 && !(pace.sum > 1500 && pace.a.length >= 5)) return;
    const p = [...pace.a].sort((x, y) => x - y)[Math.floor(pace.a.length * .74)], end = LV.length - 1, to = n => { pace.tried += n - level; level = n; size(); pace.skip = 30; };
    pace.a.length = pace.sum = 0; if (p < 20.5) pace.ban = 0;
    if (level && p < 17.6) { pace.tried = 0; if (++pace.ok >= pace.need) { pace.ok = 0; pace.up = 1; level--; size(); pace.skip = 30; } return; }
    pace.ok = 0; if (pace.up && p > 20.5) pace.need = Math.min(64, pace.need * 2); pace.up = 0;
    if (pace.tried) { if (p > pace.prev * .9) { if (level < end) return to(level + 1); pace.ban = p; to(level - pace.tried); pace.tried = 0; return; } pace.tried = 0; }
    if (p > 20.5 && p > pace.ban * 1.3 && level < end) { pace.prev = p; to(p > 100 ? end : Math.min(end, level + (p > 34 ? 2 : 1))); }
  }

  /* ---------- 构图：根据界面留出的空位，把杯子摆进去 ---------- */
  const WIDE = matchMedia('(min-width:560px) and (min-aspect-ratio:6/5)'), narrow = () => !WIDE.matches, ease = /* 和样式表里分宽窄的那一条是同一句，别各算各的 */ x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  /* 吧台用哪套排法：'p' 手机骨架，'d' 电脑，'' 老排法。脚本说了算，写在 <html data-lay> 上给样式用。地址带 ?old 就整站用老排法 */
  const TRI = !/[?&]old\b/.test(location.search); // 改成 const TRI = false; 就是彻底关掉新排法
  const root = document.documentElement;
  const seen = () => Math.min(H, $('bar').clientHeight || innerHeight); // 看得见的高度。画布按 100lvh 铺，真手机上地址栏占着的那一截也算在 H 里；#bar 铺满看得见的那一块
  /* 微信和安卓系统能把网页的字整体放大。新排法的高度是写死的，字大 5% 就开始放不下，这时退回会跟着长高的老排法。正文本来是 16px */
  const bigText = () => parseFloat(getComputedStyle(document.body).fontSize) > 16.5;
  const tall = () => seen() - (parseFloat(getComputedStyle(root).getPropertyValue('--b')) || 0); // 手机这套排法真正能用的高：再减去手机底下那条横线占的
  const layNow = () => !TRI || bigText() ? '' : narrow() ? (W >= 320 && tall() >= 458 ? 'p' : '') : (W >= 1000 && seen() >= 600 ? 'd' : touch && W >= 600 && tall() >= 458 ? 'p' : ''); // 最后这一种：折叠屏展开、横着拿
  /* 排法变了就重拼酒架。同样是手机骨架，跨过 600 宽（折叠屏合上、展开）名字的断法不一样，也要重拼 */
  const relay = () => { const l = layNow(), w = l === 'p' && W >= 600, s = l === 'p' && tall() < 540; if (root.dataset.lay === l && relay.w === w && relay.s === s) return; root.dataset.lay = l; relay.w = w; relay.s = s; root.toggleAttribute('data-low', s); geo.dirty = dirty = true; { const tl = document.querySelector('.tools'), a = document.activeElement; for (const t of (l === 'd' ? 'glass undo clear ice stir shake' : 'ice stir shake glass undo clear').split(' ')) tl.append(tl.querySelector(`[data-t=${t}]`)); tl.contains(a) && a.focus({ preventScroll: true }); } if (cur && cur.t === 'free' && serve) { shelf(); stat(true); requestAnimationFrame(seek); } else if (cur) hintTo($('sHint').textContent); };
  const view = { hv: 34, cx: 0, base: -.4, mid: 8 }, want = { ...view }; let mode = 'home';
  { const ro = new ResizeObserver(() => { geo.dirty = dirty = true; }); for (const i of ['info', 'panel', 'free', 'result', 'hero', 'bar', 'fB', 'pB']) { const e = $(i); e && ro.observe(e); }
    /* 一个看不见的字，大小跟着正文走：人在吧台里把字调大时，新排法里别的块高度是写死的，不会动，靠它来触发重量。
       放一个真的字，不写 1em：有的手机是在画的时候把字放大，1em 不跟着变 */
    const z = document.createElement('i'); z.textContent = Z ? '口' : 'M'; z.style.cssText = 'position:absolute;left:0;top:0;white-space:nowrap;visibility:hidden;pointer-events:none'; $('bar').append(z); ro.observe(z); }
  /* 酒瓶从哪进来：杯心到屏幕右边有多少厘米，再多留三成。每帧先挪一步再画，第一帧已经走了一两成，留少了会露在屏幕里 */
  const off = () => Math.max(14, (1 - view.cx) / 2 * W * view.hv / H * 1.3 + 1);
  const toView = v => E.view = { hv: v.hv, cx: v.cx, cy: v.base, yc: 0, mid: v.mid, elev: .075 };
  /* 古典杯在这块屏幕上的杯口线（两边的带子、栏的顶）和别的几条线，写成样式变量给样式用 */
  function edges(L, bottom, hr) {
    L.rim = bottom - E.G.rocks.H * H / hr; const s = $('bar').style, o = { xl: L.xl, xr: L.xr, rim: Math.round(L.rim), base: Math.round(bottom), tb: L.low ? clamp(Math.floor((L.yb - L.cap - 10) / 5), 40, 48) : L.yb && L.yb - 8 - L.rim < 252 ? 44 : 48 };
    for (const k in o) s.setProperty('--' + k, o[k] + 'px'); $('mark').classList.toggle('s', L.xr - W / 2 - (E.G.rocks.rmax + .25) * H / hr < 100);
  }
  /* 新排法的几条线：两边多宽、杯底在哪、杯子最宽多少。只跟屏幕有关，重量的时候算一次 */
  function measure(res) {
    const lay = mode === 'home' || res ? '' : root.dataset.lay; geo.L = null; if (!lay) return;
    if (lay === 'p') {
      const free = !$('free').hidden, rail = (W < 360 ? 56 : W >= 600 ? 104 : clamp(Math.round(W * .165), 60, 72)) + (Z || !free ? 0 : W < 360 ? 4 : 8), gap = W - 2 * rail, yb = $(free ? 'fB' : 'pB').getBoundingClientRect().top;
      geo.L = { xl: rail, xr: W - rail, yb, low: relay.s, bottom: yb - (relay.s && free ? 36 : geo.bar >= 700 ? 56 : 44), lim: free ? gap / (1.10 + .52 * clamp((gap - 300) / 200, 0, 1)) : Math.min(W / 1.62, W - 148), cap: (relay.s ? free ? 140 : 158 : W < 760 ? 158 : 176) + (Z || relay.s || W >= 600 ? 0 : 34) + geo.sat };
    } else {
      const xl = 64 + Math.round(clamp(W * .236, 248, 340)), xr = W - 64 - Math.round(clamp(W * .208, 228, 300));
      geo.L = { xl, xr, bottom: geo.bar * .93, cap: 84 + geo.sat, lim: 2 * Math.min(W / 2 - xl, xr - W / 2) / 1.25 }; if (cur && cur.t !== 'free') requestAnimationFrame(() => listTo(si));
    }
  }
  function compose(g, snap) {
    const wide = !narrow(), low = H < 480, res = !$('result').hidden, box = mode === 'home' ? $('info') : res ? $('result') : $('free').hidden ? $('panel') : $('free');
    if (geo.box !== box || geo.dirty) { geo.box = box; geo.dirty = false; relay(); geo.title = 0; if (res) box.classList.toggle('long', box.scrollHeight > box.clientHeight + 2); geo.h = box.offsetHeight; geo.right = box.getBoundingClientRect().right; geo.hero = $('hero').clientHeight; geo.bar = $('bar').clientHeight; geo.sat = Math.max(0, parseFloat(getComputedStyle((mode === 'home' ? $('hero') : $('bar')).querySelector('header')).paddingTop) - 6) || 0; measure(res); }
    const full = mode === 'home' ? geo.hero : geo.bar, tall = ease((g.H - 8) / 11), shaking = cur && cur.t === 'shake'; let bottom, hv, cx = 0;
    if (mode === 'home') {
      if (wide) { bottom = full * (low ? .93 : .885); cx = -.21; hv = g.H / mix(.36, low ? .72 : .64, tall) * (H / full); }
      else { bottom = full - geo.h - 36; hv = g.H / mix(.60, .95, tall) * H / Math.max(120, bottom - 78 - geo.sat); }
    } else {
      const L = geo.L, wd = wide && !(L && root.dataset.lay === 'p'), up = res ? 2.6 : wd ? 6.4 : 5.6, top = low && !L ? 34 : wd ? 26 : (res ? 76 : 54) + geo.sat; // 杯口上面给酒瓶留的高度
      const fit = (q, sh) => { let h = Math.max((sh ? wd ? 18.5 : 21.5 : q.H + up) * H / Math.max(120, bottom - top), wd ? 19.5 : 0); if (L) h = Math.max(h, L.cap ? (sh ? wd ? 22.5 : 17.64 : q.H) * H / Math.max(120, bottom - L.cap) : 0, q.rmax * 2 * H / L.lim); return h; };
      if (L) bottom = L.bottom; else if (wide) { bottom = full * .93; const c = (geo.right + W) / 2; cx = 2 * c / W - 1; } else bottom = full - geo.h - (H < 700 ? 16 : 26);
      hv = fit(g, shaking); if (L && L.rim === undefined) edges(L, bottom, fit(E.G.rocks, false));
    }
    const room = mode === 'home' ? (wide ? W * .34 : W) : wide ? (W - geo.right) : W; if (mode === 'home' || !geo.L) hv = Math.max(hv, g.rmax * 2 * (mode === 'home' ? 1.5 : 1.62) * H / room);
    want.hv = hv; want.cx = cx; want.base = 1 - 2 * bottom / H; want.mid = g.H * .5; if (snap) Object.assign(view, want);
  }

  /* ---------- 首页滑动 ---------- */
  const strip = $('strip'); let at = 0, act = -1, sPrev = 0, vPrev = 0, coverd = false, peek = 0, pageW = 0; // peek：第一次来时露一下旁边那杯，提示能左右滑
  for (const n of ['pointerdown', 'wheel', 'scroll']) strip.addEventListener(n, () => peek = 0, { passive: true });
  const pw = () => pageW || (pageW = strip.firstElementChild ? strip.firstElementChild.getBoundingClientRect().width : 0) || 1; // 滑动一格的宽度
  function fillStrip() { pageW = 0; $('pBar').max = deck.length; $('pAll').textContent = deck.length; strip.innerHTML = deck.map((d, i) => `<div data-i="${i}"></div>`).join(''); }
  function go(i, smooth = true) { i = clamp(i, 0, deck.length - 1); strip.scrollTo({ left: i * pw(), behavior: smooth && !calm.matches && Math.abs(i - at) < 4 ? 'smooth' : 'instant' }); }
  let swT; function setActive(i) {
    if (i === act) return; const d = deck[i]; if (!d) return; const first = act < 0; act = i; const fill = () => { $('iName').textContent = d.zh; $('iEn').textContent = enOf(d); if (!Z) $('iEn').hidden = !enOf(d); $('iLine').textContent = d.line || ''; $('iFacts').innerHTML = `${esc(tastes(d.taste.slice(0, Z || W >= 376 ? 4 : 3)))}${SEP}<span>${low(abvText(d))}</span><span class="n">${SEP}${i + 1}/${deck.length}</span>`; $('info').classList.remove('sw'); };
    clearTimeout(swT); if (first) fill(); else { $('info').classList.add('sw'); swT = setTimeout(fill, 130); SND.tick(); }
    $('pNow').textContent = String(i + 1).padStart(2, '0'); $('pBar').value = i + 1; $('pBar').setAttribute('aria-valuetext', d.zh); $('prev').disabled = !i; $('next').disabled = i === deck.length - 1; strip.setAttribute('aria-label', T`${d.zh}，第 ${i + 1} 杯，共 ${deck.length} 杯。左右滑动或按方向键换一杯¦读屏念的`);
  }
  /* 相邻的杯子往后退、往两边让，越远越虚越淡；滑到正中间时最清楚 */
  function lay(o) {
    const a = Math.abs(o), s = Math.sign(o), b = Math.min(a, 1), e = Math.max(0, a - 1);
    if (narrow()) return { x: s * 1.04 * a, z: -.40 * Math.pow(b, 1.25) - .2 * e, blur: 4 * ease((a - .5) * 2), op: a <= 1 ? 1 - .22 * ease((a - .5) * 2) : .78 * (1 - e * 2) };
    const lo = H < 480 ? .86 : 1; return { x: s * lo * (.42 * b + (s < 0 ? .235 : .125) * Math.min(e, 1) + .3 * Math.max(0, e - 1)), z: -.285 * Math.pow(b, 1.25) - .33 * e, blur: 2.6 * ease((a - .5) * 2) + 6 * Math.min(e, 1.2), op: a <= 1 ? 1 : Math.max(0, 1 - .42 * Math.min(e, 1) - 1.4 * Math.max(0, e - 1)) };
  }
  function homeFrame(dt) {
    if (peek) { peek = Math.max(0, peek - dt); } { const e = strip.firstElementChild, n = e ? e.getBoundingClientRect().width : 0; if (pageW && n && Math.abs(n - pageW) > .3) { pageW = n; strip.scrollTo({ left: Math.max(0, act) * n, behavior: 'instant' }); } } const w = pw(), s = clamp(strip.scrollLeft / w + (peek && peek < 1.3 ? .24 * Math.sin(Math.PI * peek / 1.3) ** 2 : 0), 0, deck.length - 1), i = Math.round(s), v = (s - sPrev) / Math.max(dt, .004); sPrev = s; at = s; setActive(i);
    const a = Math.min(deck.length - 1, Math.floor(s)), b = Math.min(deck.length - 1, a + 1), f = ease(s - a), ga = cupOf(deck[a]).g, gb = cupOf(deck[b]).g;
    const q = hvOf(ga), r = hvOf(gb); want.hv = mix(q, r, f); want.mid = mix(ga.H, gb.H, f) * .5; Object.assign(view, want); toView(view);
    const dist = view.hv * E.FL / 2, acc = clamp(v - vPrev, -3, 3), n = narrow() ? 1 : 2; vPrev = v; E.cups = [];
    for (let k = Math.max(0, i - n); k <= Math.min(deck.length - 1, i + n); k++) { const o = k - s, l = lay(o); if (l.op < .02) continue; const c = cupOf(deck[k]); c.pos[1] = l.z * dist; c.pos[0] = E.place(view.cx + l.x, c.pos[1]); c.blur = l.blur; c.op = l.op; c.push[0] += -acc * (narrow() ? 1.1 : .8); c.frozen = Math.abs(o) > .7 && Math.abs(v) < .01 && c.calm; E.cups.push(c); }
    if (!narrow() && E.project && Math.abs(s - i) < .12) { const p = deck[i - 1], c = p && cupOf(p); if (!geo.title) { const r = $('hTitle').getBoundingClientRect(); geo.title = [r.right, r.bottom - $('hero').getBoundingClientRect().top]; } let hitT = false; if (c) { const q = px([c.pos[0] - c.g.rim, c.g.H + (p.garn.length ? 2.4 : .3), c.pos[1]]); hitT = q[0] < geo.title[0] + 8 && q[1] < geo.title[1] + 6; } $('hTitle').classList.toggle('off', hitT); }
  }
  const px = p => { const k = W / (E.gl ? E.gl.drawingBufferWidth : W), q = E.project(p); return [q[0] * k, q[1] * k]; };
  const hvOf = g => { compose(g); return want.hv; };

  /* 鼠标拖动 + 左右键 + 点杯子进吧台 */
  { let d = null; strip.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; d = { x: e.clientX, s: strip.scrollLeft, m: 0, t: e.timeStamp }; strip.classList.add('drag'); }); addEventListener('pointermove', e => { if (d) { const m = e.clientX - d.x; d.m = Math.max(d.m, Math.abs(m)); strip.scrollLeft = d.s - m; } else if (mode === 'home' && e.pointerType === 'mouse' && E.cups.length && !coverd) { const c = cupOf(deck[Math.round(at)]); c.push[0] += clamp(e.movementX * .02, -.5, .5); } }, { passive: true }); addEventListener('pointerup', e => { if (!d) return; const m = e.clientX - d.x, fast = Math.abs(m) > 30 && e.timeStamp - d.t < 400, w = pw(), i = Math.round(d.s / w - (fast ? Math.sign(m) : m / w)); if (d.m > 6) { const to = clamp(i, 0, deck.length - 1); strip.scrollTo({ left: to * w, behavior: calm.matches ? 'instant' : 'smooth' }); setTimeout(() => strip.classList.remove('drag'), 420); d.block = true; setTimeout(() => d = null, 0); } else { strip.classList.remove('drag'); d = null; } });
    strip.addEventListener('click', e => { if (d && d.block) return; const x = e.clientX / W; const c = cupOf(deck[Math.round(at)]), ed = narrow() ? clamp(.5 - (px([c.pos[0] + c.g.rmax, c.g.H * .5, 0])[0] / W - .5) - .02, .16, .24) : .29; if (x < ed) return go(Math.round(at) - 1); if (narrow() ? x > 1 - ed : x > .5) return x < .74 || narrow() ? go(Math.round(at) + 1) : 0; open('mix-' + deck[Math.round(at)].id); }); }
  addEventListener('keydown', e => { if (mode !== 'home' || $('dlg').open || pk.open || dead || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || scrollY > innerHeight * .5 || (e.target.closest && e.target.closest('#list'))) return; if (e.key === 'ArrowRight') { go(Math.round(at) + 1); e.preventDefault(); } if (e.key === 'ArrowLeft') { go(Math.round(at) - 1); e.preventDefault(); } if (e.key === 'Enter' && !e.repeat && e.target === strip) open('mix-' + deck[Math.round(at)].id); });
  $('prev').onclick = () => go(Math.round(at) - 1); $('next').onclick = () => go(Math.round(at) + 1); $('iGo').onclick = () => open('mix-' + deck[Math.round(at)].id); $('iRec').onclick = () => recipe(deck[Math.round(at)]); $('pBar').oninput = e => go(e.target.value - 1, false); $('goFree').onclick = () => open('free'); $('goCab').onclick = () => cabinet(1);
  const toList = v => { v = v === 'M' ? 'M' : 'A'; if (tab !== v) setTab(v); $('lTitle').tabIndex = -1; $('lTitle').focus({ preventScroll: true }); $('list').scrollIntoView({ behavior: calm.matches ? 'instant' : 'smooth' }); }; $('iAll').onclick = $('goList').onclick = toList; { const h = new Date().getHours(); if (h >= 4 && h < 17) Z ? $('hDay').textContent = '今天' : $('hTitle').innerHTML = T('今天，<br>调一杯。¦首页大标题，两行，白天用这句'); }
  document.querySelector('.logo').onclick = e => { e.preventDefault(); history.replaceState(null, '', location.pathname + location.search); scrollTo({ top: 0, behavior: calm.matches ? 'instant' : 'smooth' }); go(0, false); };
  $('hero').addEventListener('focusin', () => { if (kb && scrollY > 44) { scrollTo(0, 0); dirty = true; } });

  /* ---------- 路由 ---------- */
  let fromHome = false, backTo = '', dead = false, backT = 0; const bare = () => location.pathname + location.search;
  const open = h => { if (location.hash === '#' + h) return route(); if (mode === 'home') { fromHome = true; if (kDeep()) return kLeave(h); if (location.hash) history.replaceState(null, '', bare()); location.hash = h; return history.replaceState('bar', ''); } location.hash = h; };
  function route() {
    let h = location.hash.slice(1); try { h = decodeURIComponent(h); } catch { }
    const d = h.startsWith('mix-') && find(h.slice(4)); if (dead && (d || h === 'free')) { history.replaceState(kUp ? kWas + 1 : null, '', bare()); kWas = 0; kFree = !kUp; if (d) { toHome(d.id); recipe(d); } else kHist(); return; }
    if (kUp && mode === 'home' && (d || h === 'free')) history.replaceState('bar', ''); if (d) return startBar(d); if (h === 'free') return startFree();
    if (h.startsWith('r-')) { const x = decode((h.slice(2).match(/^[a-z0-9]+/i) || [''])[0]); leave(); kFree = !kUp; const one = kUp ? kWas + 1 : null; kWas = 0; if (!x) { history.replaceState(one, '', bare()); return badLink(); } history.replaceState(one, '', '#' + x.id); saveMine(x); toHome(x.id); recipe(x); return; } // 换成这杯自己的地址，刷新不会重复导入
    leave(); const t = backTo || h; backTo = ''; if (find(t)) toHome(t);
  }
  /* 回首页：从首页进来的就真的退一步，免得返回键要空按好几下 */
  function goHome(id) { const flat = () => { history.replaceState(null, '', bare()); leave(); if (id) toHome(id); }; if (!fromHome && history.state !== 'bar') return flat(); fromHome = false; backTo = id || ''; history.back(); clearTimeout(backT); backT = setTimeout(() => { if (mode !== 'home') { backTo = ''; flat(); } }, 500); }
  const badLink = () => { sheet(`<h2>${T`这个分享链接不完整`}</h2><p>${T`可能是转发的时候被截断了。让朋友重新复制一次，或者把整段配方贴进来。`}</p><div class="btns"><button class="main" id="bPaste" type="button">${T`粘贴分享码`}</button></div>`); $('bPaste').onclick = importer; };
  function toHome(id) { const i = deck.findIndex(d => d.id === id); if (i >= 0) requestAnimationFrame(() => { scrollTo(0, 0); dead ? setActive(i) : go(i, false); }); }
  function leave() { if (mode === 'home') return; mode = 'home'; clearTimeout(backT); swapT = performance.now(); autoOn = fromHome = false; document.documentElement.classList.remove('bar'); $('dlg').open && $('dlg').close(); hold(false); stash(); SND.pour(0, 0); $('bar').hidden = true; $('home').hidden = false; $('free').hidden = $('result').hidden = true; $('panel').hidden = false; E.stream = null; E.tools = []; E.pts = []; cur = null; $('mark').classList.remove('on'); note(''); { const i = Math.max(0, act), put = () => { pageW = 0; strip.scrollTo({ left: i * pw(), behavior: 'instant' }); }; put(); requestAnimationFrame(() => { put(); scrollTo(0, keepY); }); } act = -1; wake(false); document.title = T('满上调酒台'); kb && strip.focus({ preventScroll: true }); }
  let keepY = 0, swapT = -1e9; const enter = () => { swapT = performance.now(); if (mode === 'home') keepY = scrollY; mode = 'bar'; document.documentElement.classList.add('bar'); cv.style.visibility = ''; hid = false; $('home').hidden = true; $('bar').hidden = false; $('dlg').open && $('dlg').close(); pk.open && pk.close(); WALL.close(true); wake(true); };
  let lock = null, awake = false; async function wake(on) {
    awake = on; if (!on) { lock && lock.release().catch(() => { }); lock = null; return; } if (lock && !lock.released) return;
    try { const l = await navigator.wakeLock.request('screen'); if (!awake || (lock && !lock.released)) l.release(); else lock = l; } catch { }
  }
  addEventListener('hashchange', route); $('bBack').onclick = () => goHome();

  /* ================= 吧台 ================= */
  let D = null, steps = [], si = 0, cur = null, work = null, serve = null, log = [], holding = false, autoOn = false, tilt = 0, tool = null, doneT = 0; const B = { x: 0, y: 0, a: 0 };
  function stepsOf(d) {
    const s = [], mixed = ['shake', 'stir', 'blend'].includes(d.how), P = i => ({ t: i.tag === 'dash' || i.n || BIT.has(i.id) ? 'dash' : 'pour', i, g: ingOf(d, i.id), ml: i.ml, soft: i.tag === 'float', on: mixed && i.tag !== 'top' && i.tag !== 'float' ? 'work' : 'serve' });
    const body = d.items.filter(i => !i.tag || i.tag === 'dash'), pre = d.items.filter(i => i.tag === 'pre' || (d.how === 'build' && i.tag === 'dash')), post = d.items.filter(i => i.tag === 'top' || i.tag === 'float');
    if (d.rim) s.push({ t: 'rim', on: 'serve', name: d.rim });
    if (mixed) { pre.forEach(i => s.push({ ...P(i), on: 'serve' })); if (d.muddle) s.push({ t: 'muddle', on: 'work' }); d.items.filter(i => !post.includes(i) && !pre.includes(i)).forEach(i => s.push(P(i))); s.push({ t: 'ice', n: 4, size: 1.45, on: 'work' }); s.push({ t: d.how, on: 'work' }); if (d.ice) s.push({ t: 'ice', n: d.ice, size: iceSize(d), on: 'serve' }); s.push({ t: 'strain', on: 'serve' }); }
    else { pre.forEach(i => s.push(P(i))); if (d.muddle) s.push({ t: 'muddle', on: 'serve' }); if (d.ice) s.push({ t: 'ice', n: d.ice, size: iceSize(d), on: 'serve' }); body.filter(i => !pre.includes(i)).forEach(i => s.push(P(i))); if (!d.nostir && d.items.length > 1) s.push({ t: 'stir', on: 'serve', light: 1 }); }
    post.forEach(i => s.push(P(i))); d.garn.forEach(g => s.push({ t: 'garnish', g, on: 'serve' })); return s;
  }
  const VES = (a, b, c) => D.how === 'stir' ? b : D.how === 'blend' ? c : a, heavy = g => g.density > 1.1, isB = g => BIT.has(g.id), spray = i => (i.say0 || i.say || '')[0] === '喷'; /* VES：摇壶、调酒杯、搅拌机，三句里挑一句 */
  const ADD = new Set(['wholeegg', 'matcha', 'marmalade', 'sweetpot']);
  const TXT = {
    pour: s => [ADD.has(s.g.id) ? T`加${s.g.zh}¦步骤标题，空格子是原料名` : T`倒${s.g.zh}¦步骤标题，空格子是原料名`, s.soft ? (heavy(s.g) ? T('慢慢倒，它会自己沉下去，别搅') : T('慢慢铺在上面，别冲散了')) : s.on === 'work' ? VES(T('按住画面，先倒进摇壶，松手就停'), T('按住画面，先倒进调酒杯，松手就停'), T('按住画面，先倒进搅拌机，松手就停')) : T('按住画面倒酒，松手就停'), T('按住倒')],
    dash: s => spray(s.i) ? [T`喷${s.g.zh}¦步骤标题，空格子是原料名`, T('点一下，在杯壁上喷一层'), T('喷一下')] : isB(s.g) ? [T`甩${s.g.zh}¦步骤标题，空格子是一种苦精`, T('瓶口朝下，点一下甩一下'), T('甩一下')] : [T`滴${s.g.zh}¦步骤标题，空格子是原料名`, T('点一下，滴一下'), T('滴一下')],
    ice: s => s.size < 1 ? [T('加碎冰¦步骤标题'), T('点一下撒一把，按住连着撒'), T('撒一把')] : [s.size > 2 ? T('放一块大冰¦步骤标题') : s.on === 'work' ? VES(T('往摇壶里加冰¦步骤标题'), T('往调酒杯里加冰¦步骤标题'), T('往搅拌机里加冰¦步骤标题')) : T('加冰¦步骤标题'), s.n > 1 ? T('点一下掉一块，按住连着掉') : T('点一下放进去'), s.n > 1 ? T('加一块') : T('放冰')],
    stir: s => [T('搅拌¦步骤标题'), s.light ? T('在杯子上画圈，轻轻几下就够') : T('在杯子上画圈，搅到冰透'), T('按住搅')], shake: () => [T('摇¦步骤标题'), T('抓住摇壶上下甩，越快越冰'), T('按住摇')], blend: () => [T('打成冰沙¦步骤标题'), T('按住别松，打到没有冰碴'), T('按住打')],
    strain: () => D.how === 'blend' ? [T('倒进杯子¦步骤标题'), T('按住往外倒，冰沙全倒出来'), T('按住倒')] : [T('滤进杯子¦步骤标题'), D.how === 'stir' ? T('按住往外倒，冰留在调酒杯里') : T('按住往外倒，冰留在壶里'), T('按住倒')],
    muddle: () => [T`捣压${D.muddle[1]}¦步骤标题，空格子是薄荷、青柠、生姜这些`, 'mint basil'.includes(D.muddle[0]) ? T('轻轻压几下出香味，别捣烂') : T('压几下，把味道挤出来'), T('压一下')], rim: s => [T`蘸${T(s.name)}边¦步骤标题，空格子是盐、紫苏盐、可可粉`, T('沿着杯口画圈，蘸半圈就好'), T('按住蘸')], garnish: s => [s.g === 'nutmeg' ? T`撒${GARN[s.g]}¦步骤标题，空格子是肉豆蔻粉` : T`放${GARN[s.g]}¦步骤标题，空格子是装饰，像橙片、樱桃`, T('点一下放上去'), T('放上去')],
  };
  /* 杯口旁边的手写批注：说一句提示里没有的 */
  const NOTE = s => { const g = s.g, t = s.t;
    if (t === 'pour') return s.soft ? (heavy(g) ? T('让它自己|沉下去') : T('贴着勺背|铺上去')) : g.id === 'egg' ? T('摇出一层|细泡沫') : g.fizz ? T('倒慢一点，|留住气泡') : g.cat === '糖浆' ? T('糖浆重，|会先沉底') : g.acid > 3 ? T('现挤的最好') : g.cat === '果汁' ? T('冰过的|更好喝') : g.abv >= 30 ? T('手稳一点') : T('看着|刻度线倒');
    return { dash: T('一点点就够'), ice: s.size > 2 ? T('一大块，|化得慢') : T('冰放足，|酒才不淡'), stir: T('勺背贴着|杯壁转'), strain: D.how === 'blend' ? T('一口气倒完') : T('冰留在外面'), muddle: D.muddle && 'mint basil'.includes(D.muddle[0]) ? T('闻到香味|就停') : T('把汁水|压出来'), rim: (s.name || '').includes('盐') ? T('咸一口，|酸一口') : T('杯口也是|配方'), garnish: T('最后一笔') }[t] || ''; };
  let noteOn = false; function note(s) { noteOn = !!s; $('note').classList.remove('on'); if (s) $('note').firstElementChild.innerHTML = s.split('|').map(x => `<span>${x}</span>`).join(''); geo.note = 0; }
  const vessel = () => cur && cur.on === 'work' ? work : serve;
  const dump = c => { if (c && c.ltex) { E.freeType(c.ltex); c.ltex = null; } };
  function startBar(d) {
    enter(); stash(); dump(work); dump(serve); D = d; document.title = T`调一杯${d.zh}¦浏览器标签上的字`; $('bName').textContent = d.zh; $('bName').style.setProperty('--n', d.zh.length); $('free').hidden = $('result').hidden = true; $('panel').hidden = false; $('bProg').removeAttribute('aria-hidden'); relay(); E.pts = []; E.tools = []; E.stream = null; log = []; autoOn = false; doneT = 0;
    steps = stepsOf(d); tilt = steps[0].on === 'work' ? 1 : 0; { const q = [...new Set(d.items.map(i => i.id))], f = () => { if (D !== d || mode === 'home' || !q.length) return; if (!E.ready) return setTimeout(f, 300); BOT.warm([q.shift()]); setTimeout(f, 60); }; setTimeout(f, 120); } work = new E.Cup('beaker'); serve = new E.Cup(d.glass); for (const c of [work, serve]) { c.mudT = 0; c.solo = 1; } serve.rimC = rimC(d);
    $('bProg').innerHTML = steps.map(() => '<i></i>').join(''); $('sList').innerHTML = steps.map(s => `<div><span>${esc(s.i ? s.g.zh : TXT[s.t](s)[0])}</span><em>${esc(s.i ? noBr(amt(s.i, 'ml')) : s.t === 'ice' && s.size >= 1 && s.n > 1 ? T`${s.n} 块¦几块冰` : '')}</em></div>`).join(''); show(0); compose(vessel().g, true); toView(view); B.x = off(); B.y = vessel().g.H + 5.6; B.a = 1.6; kb && !ptr && $('stage').focus({ preventScroll: true });
  }
  /* 左栏的整张清单走到第几步。放不下时把当前一步摆在中间，上下还有的那一头渐隐 */
  const listTo = i => { const L = $('sList'); [...L.children].forEach((x, k) => x.className = k < i ? 'done' : k === i ? 'on' : ''); const x = L.children[i]; if (!x || !L.clientHeight) return; L.scrollTop = x.offsetTop - (L.clientHeight - x.offsetHeight) / 2; L.classList.toggle('up', L.scrollTop > 2); L.classList.toggle('dn', L.scrollTop + L.clientHeight < L.scrollHeight - 2); };
  let kb = false; const when = e => e.timeStamp > 0 ? e.timeStamp : performance.now(); addEventListener('keydown', () => kb = true, true); addEventListener('pointerdown', () => kb = false, true);
  document.addEventListener('click', e => { if (e.isTrusted && !kb && when(e) - swapT < 400) { swapT = Math.max(swapT, when(e)); e.stopPropagation(); e.preventDefault(); } }, true); // 刚换了画面，手还在接着点的那几下不算数，停 0.4 秒再点就算。按手指点下去的时刻算：慢手机换画面会卡一下，后面几下是排着队等的
  /* fk：焦点是不是用键盘、读屏挪过去的。鼠标和手指点过的按钮也会留着焦点，那种不算，空格照样倒酒、回车照样跳过。
     只认在吧台里按的那几个挪焦点的键：点开“调好了”、在弹层里打字或按 Tab、按 Esc 关掉，焦点会自己回到“调好了”上，那也不算 */
  let ptr = false, fk = true; addEventListener('pointerdown', () => ptr = true, true); addEventListener('keydown', e => { if (!$('dlg').open && /^(Tab|Arrow|Home|End)/.test(e.key)) ptr = false; }, true); addEventListener('focusin', () => { fk = !ptr; strip.classList.toggle('tap', ptr); }, true);
  let autoBack = false; function show(i) {
    const lost = document.activeElement === $('auto') || (autoBack && document.activeElement === $('hold')); stir_(); si = i; cur = steps[i]; for (const c of [work, serve]) c.garn = c.garn.filter(g => !g.mdl && !g.spoon); if (!cur) return finish(); hold(false); autoOn = false; Object.assign(cur, { k: 0, done: 0, flow: 0, next: 0, end: 0, tail: 0, over: 0, byAuto: 0, mixed: 0, fin: 0 }); if (i && cur.on === 'work' && steps[i - 1].on === 'serve') toast(T('杯子先放一边')); const v = vessel(); if (cur.t === 'pour') { cur.v0 = v.liq.vol; cur.snap = v.liq.clone(); cur.rate = clamp(cur.ml / 2.3, cur.ml < 4 ? 2.5 : 7, 46); const c = new E.Cup(v.g.id); c.liq = v.liq.clone(); c.ice = keepIce(v.ice); c.liq.pour(cur.g, cur.ml, cur.soft); for (let q = 0; q < 70; q++) c.step(1 / 60); cur.top = Math.min(v.g.H, c.liq.level); }
    if (cur.t === 'strain') { cur.total = work.liq.vol; cur.o = work.liq.average(); cur.o[4] = Math.min(cur.o[4], 2.6); for (let k = 5; k < 8; k++) cur.o[k] *= cur.o[4]; cur.parts = { ...work.liq.parts }; cur.rate = clamp(cur.total / 2.6, 20, 60); }
    if (cur.t === 'dash') cur.n = cur.i.n || Math.max(1, Math.round(cur.ml)); if (cur.t === 'muddle') { MUDDLE[D.muddle[0]](v); v.garn.forEach(g => { if (g.mud !== undefined && g.t0 === undefined) g.t0 = E.time + g.mud * .05; }); SND.pop(); }
    const [t, h, b] = TXT[cur.t](cur); $('sTitle').textContent = t; $('sTitle').style.setProperty('--n', Z ? [...t].length : titleW(t)); hintTo(h); $('sStep').textContent = T`第 ${i + 1} 步，共 ${steps.length} 步`; note(NOTE(cur)); $('say').textContent = cur.t === 'pour' ? T`${t} ${fmt(cur.ml)} 毫升，${h}¦读屏念的：这一步的标题、多少毫升、怎么做` : `${t}${Z ? COMMA : STOP}${h}`; $('hold').textContent = b; $('auto').textContent = ['ice', 'garnish'].includes(cur.t) ? T('全放好¦按钮，一下子全放进去') : T('替我来¦按钮，这一步让程序代劳'); $('auto').hidden = cur.t === 'garnish' || (cur.t === 'ice' && cur.n < 2); $('skip').textContent = T('跳过'); $('meter').hidden = ['ice', 'garnish'].includes(cur.t) ; $('meter').children[1].hidden = cur.t !== 'pour';
    $('motion').hidden = !(cur.t === 'shake' && touch && window.DeviceMotionEvent && !window.claude && self === top && isSecureContext); [...$('bProg').children].forEach((x, k) => x.style.setProperty('--p', k < i ? 1 : 0)); $('bProg').setAttribute('aria-label', T`第 ${i + 1} 步，共 ${steps.length} 步`); $('mark').classList.remove('on', 'hit'); label = null; listTo(i); $('sTip').textContent = ['stir', 'shake', 'rim'].includes(cur.t) ? T('按住空格键也行，回车跳过') : T('按住画面或空格键也行，回车跳过'); hud(true); autoBack = lost && $('auto').hidden; if (lost) $(autoBack ? 'hold' : 'auto').focus({ preventScroll: true }); else if (kb && !ptr && document.activeElement === document.body) $('stage').focus({ preventScroll: true });
  }
  for (const n of ['pointerdown', 'pointerup', 'keydown', 'click']) addEventListener(n, () => { if (mode !== 'home') stir_(); }, { capture: true, passive: true });
  const next = (wait = 0) => { if (cur && !cur.end) cur.end = E.time + wait; };
  let dimT = 0, coolT = 0, ckT = 0; // 按稳了 0.2 秒才变淡，点一下不闪；手指抬起后 0.3 秒内碰到别的按钮不算数（鼠标、空格不管）
  function hold(on) {
    clearTimeout(ckT); if (on === holding) return; holding = on; for (const i of ['hold', 'fHold']) $(i).classList.toggle('down', on);
    { const c = $('bar').classList; clearTimeout(dimT); if (on) { const k = kb; c.add('held'); dimT = setTimeout(() => { c.add('live'); k || c.add('dim'); }, 200); } else c.remove('held', 'live', 'dim'); }
    if (!cur) return; if (on) cur.v1 = vessel().liq.vol; else sayPour(); if (cur.t === 'free') { on ? snapFree() : undo.length && !undo.at(-1).cup && Math.abs(undo.at(-1).l.vol - serve.liq.vol) < .05 && undo.pop(); return; }
    if (on) { if (cur.t === 'pour') cur.end = 0; tap(); } else if (cur.t === 'pour' && cur.done > 0) settlePour(); // 只有倒酒可以“再按住接着倒”，别的步骤做完就往下走
  }
  $('bar').addEventListener('click', e => { if (e.isTrusted && !kb && performance.now() < coolT && !e.target.closest('.main')) { e.stopPropagation(); e.preventDefault(); } }, true);
  /* 松手时给读屏念一句倒了多少。倒准了、倒多了另有提示，不重复 */
  function sayPour() {
    const g = cur.g; if (cur.t === 'free') { if (serve.liq.vol - cur.v1 > .5) $('say').textContent = T`${g.zh} ${Math.round(serve.liq.parts[g.id] || 0)} 毫升，杯里共 ${Math.round(serve.liq.vol)} 毫升¦读屏念的，第一个空格子是原料名`; }
    else if (cur.t === 'pour' && cur.done > 0 && cur.ml - cur.done > Math.max(2.5, cur.ml * .1)) $('say').textContent = T`倒了 ${Math.round(cur.done)} 毫升，还差 ${Math.round(cur.ml - cur.done)} 毫升`;
    else if (cur.t !== 'pour' && cur.t !== 'garnish' && cur.k && !cur.end) { hud(); $('say').textContent = T`做到 ${$('sRead').textContent.replace('/ ', Z ? '，共 ' : ' / ')}¦读屏念的，空格子是几分之几或百分之几`; }
  }
  function tap() {
    if (!cur) return; const v = vessel(); if (cur.t === 'ice' && cur.k < cur.n) { cur.next = E.time + (cur.size < 1 ? .07 : .24); const many = cur.size < 1 ? 3 : 1; for (let q = 0; q < many && cur.k < cur.n; q++) { v.addIce(cur.size); cur.k++; } if (cur.k >= cur.n) next(cur.size < 1 ? 1 : .8); }
    if (cur.t === 'dash' && cur.k < cur.n) { cur.next = E.time + .32; cur.k++; const ml = cur.ml / cur.n; cur.drip = E.time; v.liq.pour(cur.g, ml); cur.done += ml; SND.pop(); buzz(8); if (cur.k >= cur.n) { log.push({ s: cur, ml: cur.done }); next(.7); } }
    if (cur.t === 'muddle' && cur.k < 5) { cur.next = E.time + .4; cur.k++; cur.hit = E.time; if (D.muddle[0] === 'limes') v.liq.pour(ING.lime, JUICE.limes.ml / 5); tint(v.liq, D, .2); if (cur.k >= 5) next(.6); }
    if (cur.t === 'garnish' && !cur.k) { cur.k = 1; garnish(v, cur.g); SND.pop(); buzz(10); next(.75); }
  }
  function settlePour() { const e = cur.done - cur.ml, tol = Math.max(1.5, cur.ml * .06); $('skip').textContent = T('就这样'); if (e >= -Math.max(2.5, cur.ml * .1)) { if (Math.abs(e) <= tol) { toast(T('正好')); SND.good(); buzz([10, 40, 10]); $('mark').classList.add('hit'); } else if (e > tol) { toast(T`多了 ${fmt(e)} ml`); cur.over = 1; $('auto').textContent = T('倒回去'); hintTo(T('倒多了可以倒回去，也可以就这样')); return; } next(1.15); } }
  $('skip').onclick = () => { if (!cur) return; if (cur.t === 'pour' || cur.t === 'dash') { if (!log.some(l => l.s === cur)) log.push({ s: cur, ml: cur.done }); } if (cur.t === 'strain') { drain(1); } if (['shake', 'stir', 'blend'].includes(cur.t)) finishMix(); cur.end = 0; show(si + 1); };
  $('auto').onclick = () => { if (!cur) return; if (cur.over) { const v = vessel(); v.liq = cur.snap; v.liq.texDirty = true; return show(si); } cur.byAuto = 1; autoOn = true; if (cur.t === 'garnish') tap(); };
  function finishMix() { if (cur.mixed) return; cur.mixed = 1; const v = vessel(); if (cur.t === 'blend') { v.ice = []; v.liq.pour(null, D.frozen || 30, false, iceOptics(v)); } v.liq.homogenize(); }
  function drain(k) { const n = Math.min(cur.total - cur.done, k * cur.total); if (n <= 0) return; serve.liq.pour(null, n, false, cur.o); cur.done += n; work.liq.vol = Math.max(0, cur.total - cur.done); if (cur.done >= cur.total - .05) { for (const p in cur.parts) serve.liq.parts[p] = (serve.liq.parts[p] || 0) + cur.parts[p]; if (D.foam && !cur.foamed) { cur.foamed = 1; serve.liq.pour(null, D.foam[0], true, optics(FOAM(D.foam))); } } }

  /* 每帧推进当前动作 */
  function barFrame(dt) {
    E.tools = []; const v = vessel(), s = cur, t = s && s.t, on = holding || autoOn; let flow = 0, from = null, sig = null, alb = null, r = .2; const L = v.liq;
    if (s) {
      if (on && E.time > s.next && (t === 'ice' || t === 'dash' || t === 'muddle')) tap();
      if (t === 'pour' || t === 'free') {
        const room = v.g.cap * .985 - L.vol - L.solid; if (t === 'pour' && autoOn && s.done >= s.ml - .04) { autoOn = false; s.flow = 0; settlePour(); } else if (t === 'pour' && autoOn && room <= .05) { autoOn = false; toast(T('杯子满了，后面的倒不下了')); next(1.2); }
        const rate = (s.soft ? .55 : 1) * s.rate, goal = (holding || autoOn) && room > 0 ? (autoOn && t === 'pour' ? rate * clamp((s.ml - s.done) / (rate * .16), .12, 1) : rate) : 0; if (holding && room <= 0) { hold(false); if (!s.over) toast(T('满了¦杯子满了')); if (t === 'pour' && !s.over) next(1.4); } s.flow += (goal - s.flow) * (1 - Math.exp(-dt * (goal ? 9 : 26))); if (s.flow < .25 && !goal) s.flow = 0;
        s.head = goal ? Math.min(1, (s.head || 0) + dt * 7) : s.flow ? s.head : 0; if (goal) s.tail = 0; else s.tail = Math.min(1, s.tail + dt * 8);
        if (s.head > .9 && s.flow > 0) { let ml = Math.min(s.flow * dt, Math.max(0, room)); if (autoOn) ml = Math.min(ml, Math.max(0, s.ml - s.done)); L.pour(s.g, ml, s.soft); s.done += ml; if (s.g.fizz) v.fizz = Math.min(1, v.fizz + dt * .6); splashy(v, s.flow / s.rate, s.soft, s.g); }
        flow = s.flow / Math.max(20, s.rate); r = .10 + .012 * Math.min(18, s.flow); const o = optics(s.g); sig = [o[1], o[2], o[3], o[4]]; alb = o[4] > 0 ? [o[5] / o[4], o[6] / o[4], o[7] / o[4]] : [1, 1, 1];
      }
      if (t === 'strain') { const goal = on && s.done < s.total ? s.rate : 0; s.flow += (goal - s.flow) * (1 - Math.exp(-dt * (goal ? 7 : 22))); if (s.flow < .3 && !goal) s.flow = 0; s.head = goal ? Math.min(1, (s.head || 0) + dt * 6) : s.flow ? s.head : 0; s.tail = goal ? 0 : Math.min(1, s.tail + dt * 8); if (s.head > .9 && s.flow) { drain(s.flow * dt / s.total); splashy(serve, .7, false, { look: 'x' }); } flow = s.flow / 40; r = .26; sig = s.o.slice(1, 5); alb = s.o[4] > 0 ? [5, 6, 7].map(k => s.o[k] / s.o[4]) : [1, 1, 1]; s.k = s.total > .05 ? s.done / s.total : 1; if (s.done >= s.total - .05) next(.7); }
      if (t === 'dash' && s.drip && E.time - s.drip < .24) { const o = optics(s.g), k = (E.time - s.drip) / .24; s.head = Math.min(1, k * 1.4); s.tail = Math.max(0, k * 1.4 - .16); sig = [o[1], o[2], o[3], o[4]]; alb = [1, 1, 1]; r = .13; flow = .01; } else if (t === 'dash') s.head = s.tail = 0;
      if (t === 'stir') { const g = holding || autoOn ? dt * (s.light ? .55 : .36) : 0; s.k += g; if (g) { L.swirl = Math.min(1, L.swirl + dt * 3); s.ang = (s.ang || 0) + dt * 8; } if (L.swirl > .2 && E.time > (s.cl || 0) && v.ice.length) { s.cl = E.time + .16 + Math.random() * .16; SND.clink(.16, true); } if (s.k >= 1) { if (!s.fin) { s.fin = 1; finishMix(); } next(.6); } }
      if (t === 'blend') { if (on && s.k < 1) { s.k += dt / 2.2; L.agit = 1; L.swirl = 1; const q = Math.max(.15, 1 - s.k * .85); v.ice.forEach(c => { c.s = 1.45 * q; c.r = c.s * 1.06; }); v.push[0] += Math.sin(E.time * 90) * 1.2; if (E.time > (s.cl || 0)) { s.cl = E.time + .09; SND.shake(.5); } } if (s.k >= 1 && !s.fin) { s.fin = 1; finishMix(); next(.7); } }
      if (t === 'rim') { if (on) s.k += dt / 1.8; v.rim = [.02, clamp(s.k, 0, 1) * .56]; if (on && E.time > (s.cl || 0)) { s.cl = E.time + .07; SND.tick(); } if (s.k >= 1) next(.5); }
      if (t === 'shake') shaking(dt, on);
      if (t === 'garnish' && autoOn && !s.k) tap();
      if (['stir', 'blend', 'rim', 'shake'].includes(t) && s.k >= 1) autoOn = false;
      if (s.end && E.time > s.end) { if (t === 'pour' && !log.some(l => l.s === s)) log.push({ s, ml: s.done }); if (t === 'free') s.end = 0; else return show(si + 1); }
    }
    /* 舞台：谁在台上 */
    const swap = s && s.on === 'work' ? 1 : 0; tilt += (swap - tilt) * (1 - Math.exp(-dt * 7)); const hw = view.hv * W / H; E.cups = []; const hide = t === 'shake';
    if (work && (tilt > .02 || hide)) { const o = 1 - tilt; if (narrow() || hide) { work.pos[0] = -o * hw * 1.1; work.blur = 0; work.op = 1; } else { work.pos[0] = -o * hw * .34; work.pos[1] = -o * 6; work.blur = o * 12; work.op = Math.max(0, 1 - o * 1.7); } work.hide = hide && (s.cap || 0) > .5; if (hide || narrow() || work.op > .02) E.cups.push(work); } if (serve && tilt < .98) { serve.pos[0] = tilt * hw * 1.1; E.cups.push(serve); }
    compose(v.g); const k = 1 - Math.exp(-dt * 5); for (const q in view) view[q] += (want[q] - view[q]) * k; toView(view);
    /* 瓶子、壶、吧勺 */
    const top = v.g.H + 3.4, pouring = t === 'pour' || t === 'free' || t === 'dash' || t === 'strain', up = pouring && !(s.end && t !== 'free'), go_ = (on || flow > .01 || (t === 'dash' && s.drip && E.time - s.drip < .3));
    const d_ = geo.L && !narrow(), tx = up ? (go_ ? (d_ ? 1.7 : .7) : d_ ? Math.max(3.4, hw / 2 - 11.2) : 3.4) : off() + 3, ty = up ? (go_ ? top : top + 2.2) : top + 9, ta = up ? (go_ ? (narrow() ? 2.2 : 1.95) : 1.6) : .5, e = 1 - Math.exp(-dt * (go_ ? 15 : 8)); B.x += (tx - B.x) * e; B.y += (ty - B.y) * e; B.a += (ta - B.a) * e; B.m = Math.abs(tx - B.x) + Math.abs(ty - B.y) + Math.abs(ta - B.a);
    if (pouring && B.x < off() + 2.5) { if (t === 'strain') tinAt('tin', 17, .70); else bottleAt(s.g); }
    const lip = pouring && t !== 'strain' && s.g && BOT.has(s.g.id) ? lipOf(s.g.id) : 1, q = lip < .4 ? lip * .1 : lip > 2 ? lip - .45 : .32; if (lip < .4) r = Math.min(r, lip * .9); // 尖嘴的口很细，酒从正中出来，也不比口粗
    if (pouring && s.head > .02 && s.tail < .99) E.stream = { cup: v, from: [v.pos[0] + B.x + Math.sin(B.a) * .35 - Math.cos(B.a) * q, B.y - Math.cos(B.a) * .35 - Math.sin(B.a) * q, 0], to: [v.pos[0], Math.max(L.level, v.g.yb + .1), .3], cut: [s.tail, s.head], r, sig, alb }; else E.stream = null;
    SND.pour(s && s.head > .85 && flow > .01 ? clamp(flow, 0, 1) : 0, clamp((L.level - v.g.yb) / (v.g.H - v.g.yb), 0, 1));
    spoon(v, s, t); if (t === 'muddle') muddler(v, s); hud();
  }
  let splT = 0; function splashy(v, f, soft, g) { if (soft) { v.rip[2] = Math.max(v.rip[2], .05); return; } v.rip = [v.pos[0] * 0, .3, Math.max(v.rip[2], .035 + .02 * f), v.rip[3]]; if (E.time > splT && !calm.matches) { splT = E.time + .05; E.splash(v, 1 + (Math.random() * 2 | 0), v.pos[0], .3, dropCol(v), .55 + f * .4); } if (g.fizz && Math.random() < .12) SND.fizz(); }
  /* 玻璃瓶里装着这样酒，瓶身贴一张纸标；果汁和奶用广口瓶 */
  const LAB = new Map(), SPK = { clear: [.955, .975, .97] }; function tagOf(g) {
    let L = LAB.get(g.id); if (L) { LAB.delete(g.id); LAB.set(g.id, L); return L; } const F = k => getComputedStyle(document.documentElement).getPropertyValue(k);
    L = E.canvasTex(1024, 430, (c, w, h) => { w *= 2; h *= 2; c.scale(.5, .5);
      c.fillStyle = '#fdfcf8'; c.fillRect(0, 0, w, h); c.translate(w / 2, h / 2); c.rotate(Math.PI / 2); c.scale(-1, 1); const n = g.zh.slice(0, Z ? 6 : 22), H2 = 230; // 旋转以后 x 顺着瓶身
      c.strokeStyle = '#9c4122'; c.lineWidth = 3; c.strokeRect(-h / 2 + 34, -H2, h - 68, H2 * 2); c.fillStyle = '#1b1b1a'; c.textAlign = 'center'; c.textBaseline = 'middle';
      let z = 168; do { c.font = `400 ${z}px ${F('--disp')}`; z -= 6; } while (c.measureText(n).width > h - 150 && z > 60); const en = enOf(g); c.fillText(n, 0, en ? -42 : 0); if (en) { z = 84; do { c.font = `italic 400 ${z}px ${F('--en')}`; z -= 4; } while (c.measureText(en).width > h - 150 && z > 34); c.fillStyle = '#9c4122'; c.fillText(en, 0, 104); }
    }); if (LAB.size > 7) { const [k, o] = LAB.entries().next().value; E.freeType(o.tex); LAB.delete(k); } LAB.set(g.id, L); return L;
  }
  const botSc = z => clamp(12.2 / z.mouth, .44, .80) * (narrow() ? 1.12 : 1), lipOf = id => { const z = BOT.size(id); return Math.min(...BOT.DEF[id].body.filter(p => p[0] === z.mouth).map(p => p[1])) * botSc(z); }; // 瓶子画多大；瓶口在画面里有多粗（半径）
  function bottleAt(g) {
    if (BOT.has(g.id)) { const z = BOT.size(g.id), sc = botSc(z), a = B.a; E.tools.push({ bot: g.id, g, open: 1, hi: 1, at: mul(E.trs([B.x + Math.sin(a) * z.mouth * sc, B.y - Math.cos(a) * z.mouth * sc, 0], [0, 0, a], sc), E.trs([0, 0, 0], [0, -.35, 0], 1)) }); return; }
    const big = g.cat === '果汁' || g.cat === '其他', sc = big ? .66 : narrow() ? .60 : .52, a = B.a, h = big ? 13 : 25.3, c = hexLin(g.color), milk = { cloudy: .72, opaque: 1, foam: 1 }[g.look] || 0;
    const at = E.trs([B.x + Math.sin(a) * h * sc, B.y - Math.cos(a) * h * sc, 0], [0, 0, a], sc); E.tools.push({ m: big ? 'carafe' : 'bottle', at, vial: 1, col: g.look === 'clear' ? SPK.clear : c.map(x => clamp(x, .012, .97)), spec: milk, trans: .8 });
    if (!big) E.tools.push({ m: 'label', at: mul(at, E.trs([0, 0, 0], [0, Math.PI, 0], 1)), t: tagOf(g), spec: .06 });
  }
  const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
  const tinAt = (m, h, sc) => E.tools.push({ m, at: E.trs([B.x + Math.sin(B.a) * h * sc, B.y - Math.cos(B.a) * h * sc, 0], [0, 0, B.a], sc), col: [.90, .905, .91], metal: 1 });
  function spoon(v, s, t) { const has = v.garn.find(g => g.spoon); if (t !== 'stir' || (s.end && E.time > s.end - .25)) { if (has) v.garn.splice(v.garn.indexOf(has), 1); return; } if (!has) { const o = { m: 'spoon', metal: 1, col: [.9, .86, .78], spoon: 1 }; o.at = c => { const a = (cur && cur.ang) || 0, y = c.g.yb + .7, R = c.g.Rin(y + 1) * .5, x = Math.cos(a) * R, z = Math.sin(a) * R, tx = c.g.rim * .5, lean = Math.atan2(tx - x, 26); return E.trs([x, y, z], [z * -.03, 0, -lean], 1); }; v.garn.push(o); } }
  function muddler(v, s) { const h = s.hit ? E.time - s.hit : 9, p = h < .34 ? Math.sin(Math.min(1, h / .34) * Math.PI) : 0; if (h < .34 && h > .15 && !s.th) { s.th = 1; SND.thud(); buzz(12); v.mudT++; v.push[0] += Math.random() - .5; v.liq.agit = Math.min(1, v.liq.agit + .4); v.liq.vol > 1 && E.splash(v, 4, v.pos[0], 0, dropCol(v), .6); } if (h > .34) s.th = 0; const y = v.g.yb + 5.2 - p * 4.4 + (s.end ? (E.time - s.end + .6) * 40 : 0); if (y < 40) { v.garn = v.garn.filter(g => !g.mdl); v.garn.push({ m: 'muddler', mdl: 1, col: [.50, .27, .12], spec: .5, at: E.trs([.3, y, 0], [0, 0, -.06], .92) }); } if (s.end && E.time > s.end - .1) v.garn = v.garn.filter(g => !g.mdl); }
  /* 摇壶：拖着甩，或按住自动摇 */
  const SH = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, drag: false, last: 0, dir: 0 };
  function shaking(dt, on) {
    const s = cur; s.cap = Math.min(1, (s.cap || 0) + dt * 4); const auto = on && !SH.drag; if (auto) { const q = narrow() || geo.L ? 2.3 : 3.4; SH.ty = Math.sin(E.time * 21) * q + q + .2; SH.tx = Math.sin(E.time * 10.5) * .9; } else if (!SH.drag) { SH.ty = 0; SH.tx = 0; }
    const n = 4; for (let i = 0; i < n; i++) { const h = dt / n; SH.vx += ((SH.tx - SH.x) * 900 - SH.vx * 42) * h; SH.vy += ((SH.ty - SH.y) * 900 - SH.vy * 42) * h; SH.x += SH.vx * h; SH.y += SH.vy * h; } const sp = Math.abs(SH.vy) + Math.abs(SH.vx) * .7; if (s.cap >= 1) s.k += Math.min(sp, 95) * dt / ((narrow() || geo.L) && auto ? 84 : 118);
    const d = Math.sign(SH.vy); if (d !== SH.dir && Math.abs(SH.vy) > 12) { SH.dir = d; SND.shake(clamp(sp / 80, .25, 1)); buzz(10); } if (s.k >= 1 && !s.fin) { s.fin = 1; finishMix(); autoOn = false; if (root.dataset.lay) $('motion').hidden = true; toast(T('壶身结霜了')); SND.good(); next(.9); }
    if (s.fin) { SH.ty = SH.tx = 0; SH.drag = false; } const y = Math.max(0, SH.y) + (1 - s.cap) * 16, f = clamp(s.k, 0, 1); E.tools.push({ m: 'shaker', metal: 1, col: [mix(.84, .95, f), mix(.86, .98, f), mix(.88, 1, f)], at: E.trs([SH.x, y, 0], [0, 0, clamp(-SH.vx * .006 - SH.x * .03, -.5, .5)], .90) }); work.lift = y;
  }

  /* 读数、刻度线 */
  let label = null; function hud(force) {
    const s = cur; if (!s) return; if (s.t === 'free') { $('mark').classList.remove('on'); return; } const t = s.t; let txt = '', p = clamp(s.k, 0, 1);
    if (t === 'pour') { const q = Math.round(s.done); txt = `${q}<small>/ ${fmt(s.ml)} ml</small>`; p = Math.min(1, s.done / (s.ml * 1.3)); } else if (t === 'ice' && s.n > 1) txt = `${s.k}<small>/ ${s.n}</small>`; else if (t === 'dash') { txt = !Z && spray(s.i) ? T`${s.k}<small>/ ${s.n} 下</small>¦大号读数，喷了几下、共几下` : isB(s.g) || spray(s.i) ? T`${s.k}<small>/ ${s.n} 下</small>¦大号读数，甩了几下、共几下` : T`${s.k}<small>/ ${s.n} 滴</small>¦大号读数，滴了几滴、共几滴`; p = s.k / s.n; } else if (t === 'muddle') { txt = T`${s.k}<small>/ 5 下</small>¦大号读数，压了几下、共五下`; p = s.k / 5; } else if (['stir', 'shake', 'blend', 'strain', 'rim'].includes(t)) txt = `${Math.round(p * 100)}<small>%</small>`;
    if (txt !== label) { label = txt; $('sRead').innerHTML = txt; $('sRead').classList.toggle('w', /^\d{3}/.test(txt)); const el = $('bProg').children[si]; el && el.style.setProperty('--p', t === 'pour' ? Math.min(1, s.done / s.ml) : t === 'ice' ? s.k / s.n : p); } $('meter').firstElementChild.style.transform = `scaleX(${p.toFixed(3)})`;
    if (noteOn && E.project) { const v = vessel(), g = v.g, q = px([v.pos[0] - g.rim, g.H, 0]), el = $('note'), lay = root.dataset.lay, n = narrow() || !!lay; if (!geo.note) { geo.note = el.offsetWidth; geo.noteH = el.offsetHeight; } const x = Math.max(geo.note + (lay === 'd' ? geo.L ? geo.L.xl + 14 : 0 : n ? 18 : geo.right + 14), q[0] - (lay === 'd' ? 6 : n ? -14 : 12)); el.style.transform = `translate(${(x - geo.note).toFixed(1)}px,${(q[1] - (n ? geo.noteH + (lay === 'd' ? 14 : 22) : x > q[0] - 11 ? 52 : 34)).toFixed(1)}px) rotate(-5deg)`; el.classList.toggle('on', (lay && geo.L ? q[1] - geo.noteH - 14 > (geo.L.cap || 84) + 8 : !n || q[1] > 150) && !((narrow() || lay === 'p') && (s.flow > 0 || s.t === 'shake')) && Math.abs((s.on === 'work' ? 1 : 0) - tilt) < .06 && !s.end && Math.abs(view.hv - want.hv) < want.hv * .06); }
    const m = $('mark'); if (t === 'pour' && E.project) { const v = vessel(), g = v.g, y = s.top, q = px([v.pos[0] + g.Rout(y) + .25, y, 0]); m.style.transform = `translate(${q[0].toFixed(1)}px,${q[1].toFixed(1)}px)`; m.classList.toggle('on', Math.abs(v.pos[0]) < .6 && !!E.ready); if (m.dataset.v !== s.ml + '') { m.dataset.v = s.ml; m.lastElementChild.textContent = `${fmt(s.ml)} ml`; m.lastElementChild.className = fmt(s.ml).length > 2 ? 'l' : ''; } } else m.classList.remove('on');
  }
  let toT; function toast(s) { const t = $('toast'); t.textContent = s; t.classList.add('on'); clearTimeout(toT); toT = setTimeout(() => t.classList.remove('on'), 1300); }

  /* 手势：整块画面都能按 */
  { const st = $('stage'), hb = $('hold'); let id = null, lx = 0, ly = 0, ang = null; const perCm = () => H / view.hv;
    const down = (e, btn) => { if (e.button) return; e.preventDefault(); if (id !== null) return; id = e.pointerId; try { e.currentTarget.setPointerCapture(id); } catch { } lx = e.clientX; ly = e.clientY; ang = null; autoOn = false; if (e.pointerType === 'mouse') SND.unlock(); if (cur && cur.t === 'shake' && !btn) { SH.drag = true; SH.ox = lx; SH.oy = ly; } else if (cur && (cur.t === 'stir' || cur.t === 'rim') && !btn) { cur.drag = 1; } else hold(true); };
    const move = e => { if (e.pointerId !== id || !cur) return; const ev = e.getCoalescedEvents ? e.getCoalescedEvents() : []; for (const p of ev.length ? ev : [e]) { if (SH.drag) { SH.tx = clamp((p.clientX - SH.ox) / perCm(), -5, 5); SH.ty = clamp((SH.oy - p.clientY) / perCm(), -2, narrow() || root.dataset.lay === 'p' ? 8 : 11); } else if (cur.drag) { const v = vessel(), c = px([v.pos[0], cur.t === 'rim' ? v.g.H : v.liq.level, 0]), a = Math.atan2((p.clientY - c[1]) * 1.6, p.clientX - c[0]), dist = Math.hypot(p.clientX - lx, p.clientY - ly); if (ang !== null) { let d = a - ang; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; const q = Math.min(Math.abs(d), .6), use = Math.max(q, dist / 60); if (cur.t === 'stir') { cur.k += use / (cur.light ? 13 : 24); cur.ang = (cur.ang || 0) + d; vessel().liq.swirl = Math.min(1, vessel().liq.swirl + use * .16); } else cur.k += use / 7; } ang = a; lx = p.clientX; ly = p.clientY; } } };
    const up = e => { if (e.pointerId !== id) return; id = null; SND.unlock(); if (cur) cur.drag = 0; SH.drag = false; hold(false); if (e.pointerType !== 'mouse') coolT = performance.now() + 300; };
    for (const [el, b] of [[st, false], [hb, true], [$('fHold'), true]]) { let n = 0; el.addEventListener('touchcancel', () => n = 0); el.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') n++; down(e, b); }); el.addEventListener('pointermove', move); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(n, up); el.addEventListener('contextmenu', e => e.preventDefault()); el.addEventListener('touchstart', e => e.cancelable && e.preventDefault(), { passive: false }); el.addEventListener('touchend', e => { SND.unlock(); if (n) n = Math.max(0, n - e.changedTouches.length); else if (b) el.click(); }); }
    addEventListener('blur', () => { id = null; if (cur) cur.drag = 0; SH.drag = false; hold(false); });
    let wT; st.addEventListener('wheel', e => { if (e.ctrlKey || (window.visualViewport && visualViewport.scale > 1)) return; e.preventDefault(); if (!cur || e.deltaY <= 0 || (root.dataset.lay === 'd' && geo.L && (e.clientX < geo.L.xl || e.clientX > geo.L.xr))) return; SND.unlock(); hold(true); clearTimeout(wT); wT = setTimeout(() => { if (id === null) hold(false); }, 130); }, { passive: false });
    addEventListener('keydown', e => { if (mode === 'home' || $('dlg').open) return; if (e.key === 'Escape') return e.repeat || $('bBack').click(); if (e.repeat && (e.code === 'Space' || e.key === 'Enter')) return e.preventDefault(); if ((e.key === 'Enter' || (e.code === 'Space' && !cur)) && when(e) - swapT < 400) { swapT = Math.max(swapT, when(e)); return e.preventDefault(); } if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && /^z$/i.test(e.key) && cur && cur.t === 'free') { e.preventDefault(); if (!holding && !e.repeat) $('fUndo').click(); return; } const btn = (fk || !cur) && e.target.closest && e.target.closest('button'); if (e.code === 'Space' && (!btn || btn.id === 'hold' || btn.id === 'fHold')) { e.preventDefault(); if (!e.repeat) { SND.unlock(); hold(true); } } if (e.key === 'Enter' && !btn && cur && cur.t !== 'free') { e.preventDefault(); if (!e.repeat) $('skip').click(); } }); addEventListener('keyup', e => { if (e.code === 'Space') { if (mode === 'home' || $('dlg').open) return hold(false); const btn = (fk || !cur) && e.target.closest && e.target.closest('button'); if (!btn || btn.id === 'hold' || btn.id === 'fHold') e.preventDefault(); hold(false); } }); }
  $('motion').onclick = async () => { try { if (DeviceMotionEvent.requestPermission && await DeviceMotionEvent.requestPermission() !== 'granted') return toast(T('没有拿到权限，用手指甩也一样')); let got = 0; const f = e => { const a = e.accelerationIncludingGravity || e.acceleration; if (!a || a.x == null) return; got = 1; if (!cur || cur.t !== 'shake') return removeEventListener('devicemotion', f); const m = Math.hypot(a.x, a.y, a.z) - 9.8; if (Math.abs(m) > 4) { SH.ty = 3.5 + clamp(a.y || m, -14, 14) * .28; clearTimeout(SH.mt); SH.drag = true; SH.mt = setTimeout(() => SH.drag = false, 160); } }; addEventListener('devicemotion', f); $('motion').hidden = true; toast(T('握紧手机，摇')); setTimeout(() => { if (!got) { removeEventListener('devicemotion', f); toast(T('这台设备感应不到，用手指甩吧')); } }, 1200); } catch { toast(T('用手指甩也一样')); } };

  /* ---------- 完成 ---------- */
  const EFFECT = (g, more) => g.id === 'water' ? (more ? T('会偏淡¦说整杯酒，接在“某样多了几毫升，”后头') : T('会偏浓¦说整杯酒，接在“某样少了几毫升，”后头')) : g.acid > 3 ? (more ? T('会更酸¦说整杯酒，接在“某样多了几毫升，”后头') : T('酸度不够¦说整杯酒，接在“某样少了几毫升，”后头')) : g.cat === '糖浆' ? (more ? T('会偏甜¦说整杯酒，接在“某样多了几毫升，”后头') : T('会不够甜¦说整杯酒，接在“某样少了几毫升，”后头')) : g.bitter >= 2.5 ? (more ? T('会更苦¦说整杯酒，接在“某样多了几毫升，”后头') : T('苦味不够¦说整杯酒，接在“某样少了几毫升，”后头')) : g.fizz ? (more ? T('会偏淡¦说整杯酒，接在“某样多了几毫升，”后头') : T('气泡不够¦说整杯酒，接在“某样少了几毫升，”后头')) : g.abv >= 30 ? (more ? T('会更冲¦说整杯酒，接在“某样多了几毫升，”后头') : T('酒味偏淡¦说整杯酒，接在“某样少了几毫升，”后头')) : (more ? T('味道会偏重¦说整杯酒，接在“某样多了几毫升，”后头') : T('味道会偏轻¦说整杯酒，接在“某样少了几毫升，”后头'));
  /* 相近：原料和口味都像；进阶：也像，但步骤更多 */
  const kin = id => KIN[id] || id, idSet = d => new Set(full(d).map(i => kin(i.id))), jac = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return n / (a.size + b.size - n || 1); };
  function kinOf(d) {
    const A = idSet(d), tset = new Set(d.taste), L = DRINKS.filter(x => x.id !== d.id).map(x => ({ x, s: .6 * jac(A, idSet(x)) + .4 * jac(tset, new Set(x.taste)) })).sort((a, b) => b.s - a.s), near = L.slice(0, 3).map(q => q.x), n = stepsOf(d).length;
    return { near, up: L.filter(q => !near.includes(q.x) && q.s > .2 && stepsOf(q.x).length > n).slice(0, 2).map(q => q.x) };
  }
  const kinRow = d => { const k = kinOf(d), row = (t, l) => l.length ? `<div><span>${t}</span>${l.map(x => `<button type="button" data-kin="${x.id}">${esc(x.zh)}</button>`).join('')}</div>` : ''; return `<div class="kin">${row(T('相近的¦左边的小标，右边是几杯差不多的酒'), k.near)}${row(T('再进一步¦左边的小标，右边是几杯步骤更多的酒'), k.up)}</div>`; };
  addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-kin]'); if (b) recipe(find(b.dataset.kin)); });
  const played = new Set();
  function finish() {
    swapT = performance.now(); cur = null; hold(false); SND.pour(0, 0); E.stream = null; $('mark').classList.remove('on'); note(''); serve.pos = [0, 0]; tilt = 0; played.add(D.id);
    const errs = log.filter(l => l.s.t === 'pour').map(l => ({ g: l.s.g, ml: l.ml, want: l.s.ml, auto: l.s.byAuto, e: l.ml - l.s.ml, p: Math.min(1, Math.max(0, Math.abs(l.ml - l.s.ml) - .5) / Math.max(10, l.s.ml) * 1.7) })), hand = errs.filter(x => !x.auto), demo = !hand.length; // 只给亲手倒的打分
    const score = demo ? 0 : Math.round(100 * (1 - hand.reduce((a, b) => a + b.p, 0) / hand.length)), worst = [...hand].sort((a, b) => b.p - a.p)[0], best = store.get('best', {}), rec = best[D.id] || 0; if (score > rec) { best[D.id] = score; store.set('best', best); }
    const say = demo ? T('看会了吧，换你来倒') : [worst.p < .07 ? T('倒得都很准') : worst.e > 0 ? T`${worst.g.zh}多了 ${fmt(Math.abs(worst.e))} ml，${EFFECT(worst.g, true)}¦空格子是原料名、毫升数、“会更酸”这样半句` : T`${worst.g.zh}少了 ${fmt(Math.abs(worst.e))} ml，${EFFECT(worst.g, false)}¦空格子是原料名、毫升数、“酸度不够”这样半句`, rec && score > rec ? T`比上次高了 ${score - rec} 分` : ''].filter(Boolean).join(STOP);
    const has = spec({ ...D, items: log.map(l => ({ id: l.s.g.id, ml: l.ml })) }), wet = D.ice || ['shake', 'stir', 'blend'].includes(D.how), nx = kinOf(D).near.find(x => !played.has(x.id)) || DRINKS.find(x => !played.has(x.id)) || DRINKS[0]; root.dataset.lay && $('toast').classList.remove('on'); $('panel').hidden = true; const R = $('result'); R.hidden = false; R.scrollTop = 0;
    R.innerHTML = `<div><h2>${T`${esc(D.zh)}好了¦结果页的大标题，空格子是酒名`}</h2>${enOf(D) ? `<p class="en">${esc(D.en)}</p>` : ''}</div><div class="big"><b${demo ? ' class="demo"' : ''}>${demo ? T('示范¦大号字，这一杯是程序替人倒的，不打分') : score}</b><p>${esc(say)}</p></div><div class="bars${!demo && errs.some(x => x.auto) ? ' wide' : ''}">${errs.map(x => { const m = Math.max(x.want, x.ml) * 1.05; return `<div><span>${esc(x.g.zh)}</span><em><i style="width:${x.ml / m * 100}%"></i><u style="left:${x.want / m * 100}%"></u></em><span>${x.auto && !demo ? T('代倒¦小字，写在数字前头：这一样是程序替人倒的') + ' ' : ''}${fmt(x.ml)} / ${fmt(x.want)}${NB}ml</span></div>`; }).join('')}</div><p>${has.abv < .5 ? T('这杯没有酒精') : wet ? T`酒精度约 ${Math.round(has.abv)} 度，含酒精约 ${fmt(has.g)} 克，已经算上化冰的水` : T`酒精度约 ${Math.round(has.abv)} 度，含酒精约 ${fmt(has.g)} 克`}</p>
    <div class="btns">${demo ? `<button class="main" id="rAgain" type="button">${T('自己倒一次')}</button>` : `<button class="main" id="rNext" type="button">${T`接着试：${esc(nx.zh)}¦按钮，空格子是下一杯的酒名`}</button><button class="sub" id="rAgain" type="button">${T('重调¦按钮，这杯再来一遍')}</button>`}</div><div class="more"><button id="rSend" type="button">${T`发给朋友`}</button><button id="rPic" type="button">${T`存成图片`}</button><button id="rRec" type="button">${T`看配方`}</button><button id="rHome" type="button">${T`回酒单`}</button></div>${kinRow(D)}`;
    if ($('rNext')) $('rNext').onclick = () => { history.replaceState(history.state, '', '#mix-' + nx.id); route(); }; $('rAgain').onclick = () => startBar(D); $('rSend').onclick = e => send(D, e.currentTarget); $('rPic').onclick = () => picture(D, serve, demo ? 0 : score); $('rRec').onclick = () => recipe(D); $('rHome').onclick = () => goHome(D.id);
    $('say').textContent = demo ? T`${D.zh}好了，${say}¦读屏念的` : T`${D.zh}好了，${score} 分，${say}¦读屏念的`; [...$('bProg').children].forEach(x => x.style.setProperty('--p', 1)); serve.push[0] += 1.4; SND.cheers(); buzz([14, 60, 20]); kb && ($('rNext') || $('rAgain')).focus({ preventScroll: true });
  }

  /* ================= 自由调 ================= */
  let FREE = { id: 'free', zh: T('自由调¦吧台顶上的名字'), items: [], garn: [], own: {} }, undo = [], fCat = '基酒', glassI = 0; const GL = ['rocks', 'collins', 'balloon', 'coupe', 'martini', 'flute'], did = { shake: 0, stir: 0, fizz: 0 };
  /* 离开自由调时，把这一杯连同能撤回的几步一起留着；存进酒单的那杯、空杯不留 */
  let kept = null, saved = false, jot = {}; const stash = () => { if (!cur || cur.t !== 'free') return; kept = !saved && serve && (serve.liq.vol > 1 || serve.ice.length) ? { serve, undo, did: { ...did }, g: cur.g } : null; saved = false; if (kept) serve = null; };
  function startFree() {
    enter(); stash(); const k = kept; kept = null; autoOn = false; D = null; document.title = $('bName').textContent = T('自由调¦吧台顶上的名字'); note(''); $('panel').hidden = $('result').hidden = true; $('free').hidden = false; relay(); $('bProg').innerHTML = ''; $('bProg').setAttribute('aria-hidden', 'true'); E.pts = []; E.stream = null; E.tools = []; steps = []; log = []; if (!k) { jot = {}; for (const u of undo) dump(u.cup); } undo = k ? k.undo : []; Object.assign(did, k ? k.did : { shake: 0, stir: 0, fizz: 0 }); dump(serve); dump(work); serve = k ? k.serve : new E.Cup(GL[glassI]); serve.mudT = 0; work = null; tilt = 0;
    cur = { t: 'free', on: 'serve', g: k ? k.g : ING.gin, rate: 16, k: 0, flow: 0, done: 0, next: 0, tail: 0 }; shelf(); compose(serve.g, true); toView(view); B.x = off(); B.y = serve.g.H + 5.6; B.a = 1.6; stat(true); if (k) { toast(T('刚才那杯还在')); requestAnimationFrame(seek); } kb && !ptr && $('stage').focus({ preventScroll: true });
  }
  /* 窄的地方名字怎么断行：每一行几个字。五个字以上的都在这里，没写的让浏览器自己折 */
  const BRK = { zspice: [2, 3, 2], zgarden: [2, 3, 2], jamrum: [2, 3, 2], bloodymix: [4, 3], malt: [4, 3],
    italicus: [3, 3], yvette: [2, 4], scotch: [3, 3], islay: [3, 3], framboise: [3, 3], cocosy: [4, 2], spicran: [2, 4], elderc: [4, 2],
    kahlua: [2, 3], heering: [2, 3], suze: [2, 3], jasminel: [2, 3], elder: [3, 2], cacao: [2, 3], becher: [2, 3], nonino: [3, 2], montenegro: [2, 3], pandanliq: [2, 3], walnut: [2, 3],
    citron: [2, 3], bourbon: [2, 3], rye: [2, 3], cognac: [2, 3], repo: [2, 3], oldtom: [3, 2], vvodka: [2, 3], oldgrappa: [2, 3], calvados: [2, 3], pearbrandy: [2, 3], jwhisky: [2, 3], newmake: [3, 2],
    yuzu: [2, 3], sarsa: [2, 3], grenadine: [3, 2], raspberry: [3, 2], agave: [3, 2], dillsh: [2, 3], eucal: [3, 2], lavhoney: [3, 2],
    oloroso: [3, 2], px: [2, 2], port: [3, 2], cocchi: [2, 3], yuzusake: [2, 3] };
  const brkName = g => { if (!Z || !BRK[g.id]) return esc(g.zh); const z = [...g.zh.replace(/\s/g, '')]; return BRK[g.id].map(n => esc(z.splice(0, n).join(''))).join('<br>'); };
  const two = g => { const k = Z && BRK[g.id], z = [...g.zh], n = k && z.length > 5 ? z.length - k[k.length - 1] : 0; return n ? `<span>${esc(z.slice(0, n).join(''))}</span><span>${esc(z.slice(n).join(''))}</span>` : esc(g.zh); };
  function shelf() {
    const lay = root.dataset.lay, cats = KINDS(), L = allIng().filter(i => i.cat === fCat), s = $('shelf');
    $('fCat').innerHTML = cats.map(c => `<button type="button" role="tab" aria-selected="${c === fCat}" data-c="${esc(c)}"${lay === 'p' && c === '葡萄酒和清酒' ? ` aria-label="${esc(catN(c))}">${T('葡萄酒¦酒架上的一类，葡萄酒和清酒，手机上窄，写短的')}` : `>${esc(catN(c))}`}</button>`).join('');
    s.innerHTML = L.map(i => `<button type="button" role="option" aria-selected="${cur && cur.g.id === i.id}" data-i="${esc(i.id)}" style="--c:${esc(i.color)}"${lay ? ` aria-label="${esc(i.zh)}"` : ''}><i></i>${lay && !(lay === 'p' && W >= 600) ? `<span${Z ? '' : ` style="--w:${word(soft(i.zh))}"`}>${Z ? brkName(i) : esc(soft(i.zh))}</span>` : esc(i.zh)}</button>`).join('');
    s.scrollLeft = s.scrollTop = 0; $('fAll').textContent = T`全部 ${L.length}¦按钮，这一类共几样`; $('fAll').setAttribute('aria-label', T`全部 ${L.length} 样，打开原料表`); stops($('fCat')); stops(s);
  }
  /* 一组按钮只占一个 Tab 位：选中的那个，没有选中的就是第一个 */
  const stops = box => { const L = [...box.children], on = L.find(x => x.getAttribute('aria-selected') === 'true') || L[0]; for (const x of L) x.tabIndex = x === on ? 0 : -1; };
  /* 方向键在一组按钮里挪：左右一个，上下一行，Home、End 到头尾。go 决定挪过去以后只移焦点，还是当场选中 */
  const rove = (box, go) => box.addEventListener('keydown', e => {
    const L = [...box.children], i = L.indexOf(e.target); if (i < 0 || e.ctrlKey || e.metaKey || e.altKey) return;
    const n = L.filter(x => x.offsetTop === L[0].offsetTop).length, j = { ArrowLeft: i - 1, ArrowRight: i + 1, ArrowUp: i - n, ArrowDown: i + n, Home: 0, End: L.length - 1 }[e.key]; if (j === undefined) return;
    e.preventDefault(); if (L[j]) go(L[j], box);
  });
  const inView = (s, b) => { const r = s.getBoundingClientRect(), q = b.getBoundingClientRect(), [t, p] = s.id === 'shelf' ? { p: [14, 62], d: [14, 26] }[root.dataset.lay] || [0, 20] : [0, 0]; s.scrollTop += Math.min(0, q.top - r.top - t) + Math.max(0, q.bottom - r.bottom + p); s.scrollLeft += Math.min(0, q.left - r.left) + Math.max(0, q.right - r.right); };
  const hop = (b, box) => { for (const x of box.children) x.tabIndex = x === b ? 0 : -1; b.focus({ preventScroll: true }); inView(box, b); };
  rove($('fCat'), b => b.click()); rove($('shelf'), hop);
  $('shelf').addEventListener('scroll', e => e.target.classList.toggle('up', e.target.scrollTop > 2), { passive: true });
  /* 回车、读屏的“激活”、语音控制只发一个 click，没有按下和松开：当成按住 0.9 秒，掉冰、滴苦精这类当成点一下 */
  for (const i of ['hold', 'fHold']) $(i).addEventListener('click', e => { if (e.detail || holding || !cur) return; hold(true); ckT = setTimeout(() => hold(false), ['ice', 'dash', 'muddle', 'garnish'].includes(cur.t) ? 90 : 900); });
  /* 把手里这瓶、选中的分类滚到带子中间。不用 scrollIntoView：它会把外层的吧台一起滚走 */
  const seek = () => { for (const s of [$('shelf'), $('fCat')]) { const b = s.querySelector('[aria-selected=true]'); if (!b) continue; const r = s.getBoundingClientRect(), q = b.getBoundingClientRect(); s.scrollTop += q.top - r.top + (q.height - r.height) / 2; s.scrollLeft += q.left - r.left + (q.width - r.width) / 2; } };
  /* iOS 15 不认 overscroll-behavior：酒架、“全部原料”层滚到头还接着拉，拉动的是整页，会触发下拉刷新，这一杯就没了。到头了就把这一下拦住 */
  if (!CSS.supports('overscroll-behavior', 'contain')) {
    let y = 0; addEventListener('touchstart', e => { y = e.touches[0].clientY; }, { passive: true });
    addEventListener('touchmove', e => { const s = root.dataset.lay && e.target.closest && e.target.closest('#shelf,.all>div,html[data-lay=d] #fCat'), d = e.touches[0].clientY - y; if (s && e.cancelable && (d > 0 ? s.scrollTop <= 0 : s.scrollTop >= s.scrollHeight - s.clientHeight - 1)) e.preventDefault(); }, { passive: false });
  }
  $('fCat').onclick = e => { const b = e.target.closest('button'); if (!b) return; fCat = b.dataset.c; shelf(); hop($('fCat').querySelector('[aria-selected=true]'), $('fCat')); }; $('shelf').onclick = e => { const b = e.target.closest('button'); if (b && cur) take(ing(b.dataset.i)); };
  /* 把一瓶拿到手里。从“全部原料”层里拿的，酒架要跟着切到那一类、滚到那一瓶 */
  function take(g, far) { cur.g = g; cur.flow = 0; B.x = off(); if (far) { fCat = g.cat; shelf(); seek(); } else { for (const x of $('shelf').children) x.setAttribute('aria-selected', x.dataset.i === g.id); stops($('shelf')); } $('say').textContent = T`拿起${g.zh}¦读屏念的`; SND.unlock(); SND.tick(); stat(true); }
  $('fAll').onclick = () => {
    let c0 = fCat; const cats = KINDS();
    sheet(`<h2>${T`全部原料<small>${allIng().length} 样</small>`}</h2><div class="all"><div role="tablist" aria-label="${T('原料分类')}" aria-orientation="vertical"></div><div role="listbox" aria-label="${T('原料')}"></div></div>`); const [tb, L] = $('dBody').querySelector('.all').children;
    const draw = () => { tb.innerHTML = cats.map(c => `<button type="button" role="tab" aria-selected="${c === c0}" data-c="${esc(c)}"><span>${Z && c === '葡萄酒和清酒' ? '葡萄酒<br>和清酒' : esc(catN(c))}</span></button>`).join(''); L.innerHTML = allIng().filter(i => i.cat === c0).map(i => `<button type="button" role="option" aria-selected="${cur.g.id === i.id}" data-i="${esc(i.id)}" style="--c:${esc(i.color)}${Z ? '' : `;--w:${word(soft(i.zh))}`}"><i></i><span>${Z ? two(i) : esc(soft(i.zh))}</span><small>${i.abv ? T`${fmt(i.abv)} 度¦酒精度，写在原料名底下或后头` : ''}</small></button>`).join(''); L.scrollTop = 0; const b = L.querySelector('[aria-selected=true]'); if (b) L.scrollTop = b.offsetTop - L.offsetTop - 60; stops(tb); stops(L); };
    tb.onclick = e => { const b = e.target.closest('button'); if (!b) return; c0 = b.dataset.c; draw(); tb.querySelector('[aria-selected=true]').focus({ preventScroll: true }); };
    L.onclick = e => { const b = e.target.closest('button'); if (!b || !cur) return; dlg.close(); take(ing(b.dataset.i), true); }; rove(tb, b => b.click()); rove(L, hop); draw();
  };
  const freeSpec = () => ({ ...FREE, glass: serve.g.id, how: did.shake ? 'shake' : did.stir ? 'stir' : 'build', ice: serve.ice.length, items: Object.entries(serve.liq.parts).filter(x => x[1] > .4).map(([id, ml]) => ({ id, ml })) });
  /* 和经典酒谱比相似度：把同一类基酒算作相近 */
  const KIN = { champagne: 'prosecco', rye: 'bourbon', citron: 'vodka', amberrum: 'darkrum', gingerale: 'gingerbeer', repo: 'tequila', oldtom: 'gin', jwhisky: 'scotch', orangecur: 'triple', obitters: 'bitters', peychaud: 'bitters', agave: 'syrup', rich: 'syrup', rawhoney: 'honey', malt: 'scotch' }; const vec = d => { const v = {}; let t = 0; for (const i of full(d)) { t += i.ml; const k = KIN[i.id] || i.id; v[k] = (v[k] || 0) + i.ml; } for (const k in v) v[k] /= t; return v; };
  function nearest(d) { const a = vec(d); let best = null; for (const x of DRINKS) { const b = x._v || (x._v = vec(x)); let s = 0, p = 0, q = 0; for (const k in a) { p += a[k] ** 2; s += a[k] * (b[k] || 0); } for (const k in b) q += b[k] ** 2; const c = s / Math.sqrt(p * q || 1), r = c - (x.by ? Object.keys(b).filter(k => !a[k]).length * .015 : 0); if (!best || r > best.r) best = { d: x, c, r }; } return best; } /* 大师的酒少了哪样就往后排，免得一杯普通马天尼被认成他们的 */
  function verdict(d) {
    const has = f => d.items.some(i => f(ing(i.id))), s = spec(d), n = nearest(d), A = idSet(d), B = idSet(n.d), lack = full(n.d).find(i => i.tag !== 'dash' && !OPT.has(i.id) && !A.has(kin(i.id))), more = [...A].some(x => !B.has(x)), like = Math.min(96, Math.round(n.c * 100));
    if (has(i => i.id === 'cream') && has(i => i.acid > 3)) return T('奶油碰到柠檬会结块，真调的时候别这么放'); if (did.fizz) return T('带气的进了摇壶，现实里盖子已经飞了');
    if (A.size === 1) return s.abv < .5 ? T('刚倒了一样，再加点别的') : T`现在还是纯${ing(d.items[0].id).zh}，再加点别的¦空格子是原料名`; if (n.c > .97 && !lack && !more) return T`这就是${n.d.zh}¦空格子是酒名`;
    const sour = s.acid / s.ml * 100, sweet = s.sugar / s.ml * 100; if (sour > 1.6 && sweet < 3) return T('酸得皱眉，加点糖浆'); if (sweet > 16) return T('甜得发齁，挤点青柠救一救');
    if (n.c > .72) return lack ? T`有点像${n.d.zh}，还差${ing(lack.id).zh}¦第一个空格子是酒名，第二个是原料名` : T`有 ${like}% 像${n.d.zh}¦第二个空格子是酒名`; if (s.abv > 34) return T('几乎是纯烈酒，慢点喝'); if (s.bitter > 3) return T('很苦，适合配聊天'); if (s.abv < .5) return has(g => g.abv) ? T('酒精很少，不到半度') : T('这杯没放酒'); return T('酒单上没有，算你的原创');
  }
  /* 判语、提示怎么折行：一段（到逗号为止）放得进一行就不拆；放不进的，在名字、词的前面断；名字还放不下，才照断点表拆（苏格兰｜威士忌）。
     每行按 per 个字算（数字、字母算半个），怎么都超过 max 行就不管它，让浏览器自己折 */
  const KEEP = ['摇壶', '调酒杯', '搅拌机', '沉下去', '柠檬会结块', '别这么放', '盖子已经飞了']; let zhRe; /* 只管中文，外文按词折行就行 */
  const clauses = (t, per, max) => {
    if (!Z) return esc(t);
    const len = s => [...s].reduce((n, c) => n + (c.charCodeAt(0) < 128 ? .5 : 1), 0), rows = l => { let n = 1, x = 0; for (const c of l) { const k = len(c); if (x + k <= per) x += k; else { n += (x ? 1 : 0) + Math.ceil(k / per) - 1; x = k; } } return n; };
    zhRe ||= RegExp([...KEEP, ...[...DRINKS, ...Object.values(ING)].map(g => g.zh)].sort((a, b) => b.length - a.length).join('|'));
    const a = t.match(/[^，]+，?/g) || [t], cut = (deep, all) => a.flatMap(c => {
      const m = (all || len(c) > per) && zhRe.exec(c); if (!m) return [c]; const g = deep && Object.values(ING).find(g => g.zh === m[0]), z = [...c.slice(m.index)];
      return [c.slice(0, m.index), ...(g && BRK[g.id] && !/\s/.test(g.zh) ? BRK[g.id].slice(0, -1).map(n => z.splice(0, n).join('')) : []), z.join('')].filter(Boolean);
    });
    const b = [a, cut(), cut(1), cut(0, 1), cut(1, 1)].find(l => l.every(c => len(c) <= per) && rows(l) <= max) || (rows(a) <= max ? a : null);
    return b ? b.map(x => `<span>${esc(x)}</span>`).join('') : esc(t);
  };
  /* 外文的步骤标题：两行里长的那一行大约合几个汉字宽，样式里照它定字号。word：名字里最长的词几个字母，酒架上的字号照它缩 */
  const titleRows = t => { const w = t.split(' '); let b = [t], m = t.length; if (m > 15) for (let i = 1; i < w.length; i++) { const l = [w.slice(0, i).join(' '), w.slice(i).join(' ')], k = Math.max(l[0].length, l[1].length); if (k < m) { m = k; b = l; } } return b; }, titleW = t => Math.max(5, Math.max(...titleRows(t).map(x => x.length)) * .46).toFixed(1), word = t => Math.max(...t.split(/[\s-]+/).map(x => Math.max(...x.split('\u00ad').map((y, i, l) => y.length + (i < l.length - 1 ? .7 : 0)))));
  /* 每一步的提示也这样断。老排法是整行宽，照旧 */
  const hintTo = t => { const l = root.dataset.lay; $('sHint').innerHTML = l ? clauses(t, Math.floor(l === 'p' ? Math.min(300, W / 2 - 32) / 13 : clamp(W * .236, 248, 340) / 16), 2) : esc(t); };
  /* 内容没变就不写：写一次页面就要重排一次 */
  const put = (id, h) => { const e = $(id); if (e._h !== h) { e._h = h; e.innerHTML = h; } };
  /* 自由调的读数：手里这瓶在杯里一共有多少。每一帧都看，数字变了才写 */
  function reads() { const lay = root.dataset.lay, g = cur.g, n = Math.round(serve.liq.parts[g.id] || 0); if (!lay) return; put('fRead', lay === 'p' ? `${n}<small>ml<br>${brkName(g)}</small>` : `${n}<small>ml${SEP}${esc(g.zh)}</small>`); $('fRead').classList.toggle('w', n > 99); }
  const noSub = ({ sub: s, sub0: r = s }) => !s ? T('自己加的原料') : r.startsWith('自己做') ? s : r.startsWith('家里') ? T`用${s}就行¦空格子像“家里的普通酱油”` : T`家里没有的话：${s}¦空格子是拿什么顶替`;
  let stT = 0; function stat(now) {
    reads(); if (!now && E.time < stT) return; stT = E.time + (holding && root.dataset.lay === 'd' ? .05 : .2); const lay = root.dataset.lay, d = freeSpec(), v = serve.liq.vol, g = cur.g, s = v < 1 ? null : spec(d), deg = s && low(s.abv < .5 ? T('无酒精') : T`约 ${Math.round(s.abv)} 度¦酒精度`), hand = g.abv ? T`${esc(g.zh)}，${fmt(g.abv)} 度¦手里拿的这瓶：原料名和酒精度` : esc(g.zh);
    if (lay === 'p') { const t = s && verdict(d), per = Math.floor(Math.min(300, W / 2 - 32) / 17), z = s && clauses(t, per, relay.s ? 2 : 3); put('fStat', s ? `<b>${z}</b>${relay.s && z[0] !== '<' && t.length > per * (Z ? 2 : 4) ? '' : `<p>${W < (Z ? 375 : 600) ? '' : T`${d.items.length} 样¦放了几样原料` + ' · '}${Math.round(v)}${NB}ml · ${deg}</p>`}` : `<b>${T('选一瓶，按住倒')}</b><p>${hand}</p>`); }
    else if (lay === 'd') {
      put('fStat', `<b>${s ? clauses(verdict(d), 11, 2) : T('选一瓶，按住倒')}</b><p>${hand}<span>${STOP}${esc(noSub(g))}</span></p>`);
      const n = clamp(Math.floor((geo.L ? geo.L.bottom - geo.L.rim - 268 : 0) / 30), 0, 5), P = d.items.length > n ? d.items.filter(i => i.id !== g.id).slice(-n) : d.items; // 放不下时，手里这瓶上面的大数字已经写了，让给别的
      put('fIn', (s ? T`杯里共 ${Math.round(v)} ml，${deg}¦第二个空格子是“约多少度”或“无酒精”` : serve.ice.length ? T('还没倒酒，只有冰') : T('杯子还是空的')) + (n && s ? P.map(i => `<button type="button" tabindex="-1" data-g="${esc(i.id)}"${i.id === g.id ? ' class="on"' : ''}><span>${esc(ing(i.id).zh)}</span><em>${Math.round(i.ml)}</em></button>`).join('') : ''));
    } else put('fStat', s ? `<b>${clauses(verdict(d), Math.floor($('fStat').clientWidth / parseFloat(getComputedStyle($('fStat').firstElementChild || $('fStat')).fontSize)), 2)}</b><p>${d.items.slice(-4).map((i, k, L) => `<span>${esc(ing(i.id).zh)} ${Math.round(i.ml)}${k === L.length - 1 ? ' ml' : ''}</span>`).join(SEP)}${SEP}<span>${deg}</span></p>` : `<b>${T('选一瓶，按住倒')}</b><p>${hand}${STOP}${esc(noSub(g))}</p>`);
    put('fHoldN', esc(g.zh));
    /* 眼下用不上的工具调淡，留在原位；点了会说为什么 */
    for (const b of $('free').querySelectorAll('[data-t]')) { const t = b.dataset.t, x = !!lay && (t === 'undo' ? !undo.length : t === 'clear' ? v < 1 && !serve.ice.length : (t === 'stir' || t === 'shake') && v < 2); if (x !== b.hasAttribute('aria-disabled')) x ? b.setAttribute('aria-disabled', 'true') : b.removeAttribute('aria-disabled'); }
  }
  const keepIce = l => l.map(c => ({ ...c, p: [...c.p], v: [...c.v], q: [...c.q], w: [...c.w] })), push = u => { undo.push({ ...u, did: { ...did } }); if (undo.length > 20) { const o = undo.shift(); o.cup && dump(o.cup); } };
  const snapFree = () => push({ l: serve.liq.clone(), ice: keepIce(serve.ice), garn: [...serve.garn], fz: serve.fizz });
  $('free').onclick = e => {
    const r = e.target.closest('#fIn button'); if (r && cur && cur.g.id !== r.dataset.g) return take(ing(r.dataset.g), true);
    const b = e.target.closest('button[data-t]'); if (!b || !cur) return; const t = b.dataset.t; SND.unlock();
    if (root.dataset.lay && (t === 'clear' ? serve.liq.vol < 1 && !serve.ice.length : (t === 'stir' || t === 'shake') && serve.liq.vol <= 2)) return toast(t === 'clear' ? T('杯子还是空的') : T('先倒点酒')); // 调淡了的，点了说一句为什么
    if (t === 'ice') { if (serve.ice.length < 6 && serve.liq.vol + serve.liq.solid < serve.g.cap * .9) { snapFree(); serve.addIce(1.4); } else toast(T('放不下了')); }
    if ((t === 'stir' || t === 'shake') && serve.liq.vol > 2) { snapFree(); did[t]++; if (t === 'shake' && Object.entries(serve.liq.parts).some(([id, ml]) => ml > .4 && ing(id).fizz)) did.fizz = 1; const l = serve.liq; l.agit = 1; l.swirl = 1; if (t === 'shake') { SND.shake(1); setTimeout(() => SND.shake(.8), 130); setTimeout(() => SND.shake(.9), 260); serve.push[0] = 2.5; } setTimeout(() => { if ((serve && serve.liq === l) || (kept && kept.serve.liq === l)) l.homogenize(); }, 1500); }
    if (t === 'glass') {
      const o = serve; push({ cup: o, gi: glassI }); glassI = (glassI + 1) % GL.length; serve = new E.Cup(GL[glassI]); serve.mudT = 0; const k = Math.min(1, serve.g.cap * .9 / Math.max(1, o.liq.vol)), lost = o.liq.vol * (1 - k); if (o.liq.vol > 1) { const parts = o.liq.parts, a = o.liq.average(); for (let q = 5; q < 8; q++) a[q] *= a[4]; serve.liq.pour(null, o.liq.vol * k, false, a); for (const p in parts) serve.liq.parts[p] = parts[p] * k; }
      o.ice.slice(0, serve.g.rmax < 3 ? 2 : 6).forEach(() => serve.addIce(serve.g.rmax < 3 ? 1.1 : 1.4)); serve.fizz = o.fizz; toast(lost > 1 ? T`${serve.g.zh}小，洒了 ${Math.round(lost)} ml¦空格子是杯子名和毫升数` : o.ice.length > serve.ice.length ? T`${serve.g.zh}窄，冰只留了 ${serve.ice.length} 块¦第一个空格子是杯子名` : serve.g.zh);
    }
    if (t === 'undo') { const u = undo.pop(); if (!u) return toast(T('没有可以撤回的了')); if (u.cup) { dump(serve); serve = u.cup; glassI = u.gi; toast(serve.g.zh); } else { serve.liq = u.l; serve.ice = u.ice; serve.garn = u.garn; serve.fizz = u.fz; } serve.liq.texDirty = true; Object.assign(did, u.did); }
    if (t === 'clear') { jot = {}; snapFree(); serve.liq.clear(); serve.ice = []; serve.garn = []; serve.fizz = 0; did.shake = did.stir = did.fizz = 0; } stat(true);
    if (t !== 'glass') $('say').textContent = { ice: T`杯里 ${serve.ice.length} 块冰¦读屏念的`, stir: did.stir ? T`搅了 ${did.stir} 次¦读屏念的` : T('先倒点酒'), shake: did.shake ? T`摇了 ${did.shake} 次¦读屏念的` : T('先倒点酒'), undo: T`撤回了，杯里 ${Math.round(serve.liq.vol)} 毫升，${serve.ice.length} 块冰¦读屏念的`, clear: T('倒掉了，杯子空了') }[t];
  };
  $('fDone').onclick = () => { const d = freeSpec(); if (d.items.length < 1) return toast(T('杯子还是空的')); compose_({ ...d, zh: jot.zh || '', line: jot.line || '', taste: guess(d), garn: jot.garn || [], items: d.items.map(i => ({ id: i.id, ml: Math.round(i.ml * 2) / 2, tag: '' })) }); };
  const guess = d => { const s = spec(d), h = f => d.items.some(i => f(ing(i.id))), o = []; if (s.acid / s.ml > .008) o.push('酸'); if (s.sugar / s.ml > .06) o.push('甜'); if (s.bitter > 1.2) o.push('苦'); if (s.abv > 22) o.push('烈'); if (h(i => i.fizz)) o.push('气泡'); if (h(i => i.cat === '果汁')) o.push('果香'); return o.length ? o : ['清爽']; };

  /* ================= 弹层 ================= */
  const dlg = $('dlg'); dlg.close = () => { HTMLDialogElement.prototype.close.call(dlg); swapT = performance.now(); }; const sheet = html => { $('dBody').innerHTML = html; dlg.classList.toggle('full', !!$('dBody').querySelector('.all')); const h = $('dBody').querySelector('h2'); if (h) { h.id = 'dT'; dlg.setAttribute('aria-labelledby', 'dT'); } if (!dlg.open) { dlg.classList.toggle('tap', !kb); dlg.showModal(); swapT = performance.now(); } dlg.scrollTop = 0; }; $('dX').onclick = () => dlg.close(); dlg.addEventListener('keydown', e => { dlg.classList.remove('tap'); if (/^( |Enter)$/.test(e.key) && (e.repeat || when(e) - swapT < 400) && e.target.closest('button')) e.preventDefault(); });
  { let back = false; dlg.addEventListener('pointerdown', e => back = e.target === dlg); dlg.addEventListener('click', e => { if (e.target === dlg && back && !$('wSave')) dlg.close(); }); } // 在输入框里拖选文字、松手落在外面，不算点背景；写配方时点背景也不关
  const mudText = d => d.muddle ? `${d.muddle[1]} ${d.muddle[2]}` : '', extras = d => [...(d.add || []), d.rim && [T(d.rim), T('蘸杯口¦配方表里写在用量那一栏')], d.salt && [T('盐¦配方表里的一样料'), T('一小撮¦配方表里写在用量那一栏')]].filter(Boolean);
  /* 含坚果、荞麦这些、看名字又看不出来的原料，步骤最前面提醒一句 */
  const NUT = { orgeat: T('杏仁¦接在“含”后头，过敏提醒'), falernum: T('杏仁¦接在“含”后头，过敏提醒'), walnut: T('核桃¦接在“含”后头，过敏提醒'), buckw: T('荞麦¦接在“含”后头，过敏提醒'), bloodymix: T('鱼（伍斯特酱里有鳀鱼）、大豆、麸质（小麦、大麦）、芥末¦接在“含”后头，过敏提醒') };
  const lines = d => [...(d.muddle ? [mudText(d)] : []), ...d.items.map(i => `${ingOf(d, i.id).zh} ${amt(i)}`), ...extras(d).map(x => x.join(' '))];
  function stepText(d) {
    const mixed = ['shake', 'stir', 'blend'].includes(d.how), G = E.G[d.glass].zh, zh = i => ingOf(d, i.id).zh, join = l => chain(l.map(zh), 1), top = d.items.filter(i => i.tag === 'top'), fl = d.items.filter(i => i.tag === 'float'), pre = d.items.filter(i => i.tag === 'pre' || (d.how === 'build' && i.tag === 'dash')), rest = d.items.filter(i => ![...top, ...fl, ...pre].includes(i)), few = d.big ? 3 : d.crushed ? 0 : d.ice < 3 ? d.ice : 0, mud = d.muddle, add = d.add && chain(d.add.map(x => x[0]), 1), o = []; /* few：1 一块冰、2 两块冰、3 一块大冰、0 装满 */
    const nut = [...new Set(d.items.map(i => NUT[i.id]).filter(Boolean))]; if (nut.length) o.push(T`含${YU.list(nut, 1)}，对它过敏的人别喝¦空格子是“杏仁”“核桃”这些`);
    if (d.items.some(i => i.id === 'egg')) o.push(T('蛋清是生吃的，用标明可生食的鸡蛋或盒装杀菌蛋清，不放心就不加'));
    if (d.items.some(i => i.id === 'wholeegg')) o.push(T('鸡蛋是生吃的，用标明可生食的，不放心就不加'));
    if (d.pre) o.push(d.pre); if (mixed && d.how !== 'blend' && !d.ice && !d.pre) o.push(T`先把${G}放进冷冻室冰几分钟¦空格子是杯子名`); if (d.rim) o.push(T`杯口用青柠擦半圈，蘸上${T(d.rim)}¦空格子是盐、紫苏盐、可可粉`);
    if (mixed) {
      if (pre.length) o.push(d.wash || T`${join(pre)}在杯子里转一圈，挂在杯壁上¦空格子是原料名`);
      if (mud) o.push(d.how === 'stir' ? T`${mud[1]}（${mud[2]}）放进调酒杯，压出味道¦空格子是料名和用量` : T`${mud[1]}（${mud[2]}）放进摇壶，压出味道¦空格子是料名和用量`); const all = join(rest);
      if (d.mix) o.push(d.mix); else if (rest.length) {
        if (add) o.push(d.how === 'shake' ? d.dry === 1 ? T`${all}，再放${add}，先不加冰摇出泡沫，再加冰用力摇到壶身结霜¦空格子是一串原料名，第二个是小料，像香菜、辣椒` : d.dry === 2 ? T`${all}，再放${add}，加冰，用力摇到壶身结霜，把冰滤掉再空摇一遍，打出泡沫¦空格子是一串原料名，第二个是小料，像香菜、辣椒` : T`${all}，再放${add}，加冰，用力摇到壶身结霜¦空格子是一串原料名，第二个是小料，像香菜、辣椒` : d.how === 'stir' ? T`${all}，再放${add}倒进调酒杯，加冰搅到冰透¦空格子是一串原料名，第二个是小料，像香菜、辣椒` : T`${all}，再放${add}，加冰，用搅拌机打成冰沙¦空格子是一串原料名，第二个是小料，像香菜、辣椒`);
        else o.push(d.how === 'shake' ? d.dry === 1 ? T`${all}先不加冰摇出泡沫，再加冰用力摇到壶身结霜¦空格子是一串原料名` : d.dry === 2 ? T`${all}加冰，用力摇到壶身结霜，把冰滤掉再空摇一遍，打出泡沫¦空格子是一串原料名` : T`${all}加冰，用力摇到壶身结霜¦空格子是一串原料名` : d.how === 'stir' ? T`${all}倒进调酒杯，加冰搅到冰透¦空格子是一串原料名` : T`${all}加冰，用搅拌机打成冰沙¦空格子是一串原料名`); }
      o.push(d.how === 'blend' ? T`倒进${G}¦空格子是杯子名` : [d.fine ? T('滤冰器下面再接一个细网') : '', !d.ice ? d.pre ? T`滤进熏好的${G}¦空格子是杯子名` : T`滤进冰过的${G}¦空格子是杯子名` : few === 3 ? T`滤进放了一块大冰的${G}¦空格子是杯子名` : few === 2 ? T`滤进放了两块冰的${G}¦空格子是杯子名` : few ? T`滤进放了一块冰的${G}¦空格子是杯子名` : d.crushed ? T`滤进装满碎冰的${G}¦空格子是杯子名` : T`滤进装满冰块的${G}¦空格子是杯子名`].filter(Boolean).join(Z ? '，' : '. '));
    } else {
      if (pre.length || mud) o.push(!mud ? T`${join(pre)}放进杯底搅匀¦空格子是一串原料名` : pre.length ? T`${join(pre)}、${mud[1]}（${mud[2]}）放进杯里，轻轻压出味道¦第一个空格子是一串原料名，后两个是要压的料和用量` : T`${mud[1]}（${mud[2]}）放进杯里，轻轻压出味道¦空格子是要压的料和用量`);
      if (d.ice) o.push([few === 3 ? T`${G}里放一块大冰¦空格子是杯子名` : few === 2 ? T`${G}里放两块冰¦空格子是杯子名` : few ? T`${G}里放一块冰¦空格子是杯子名` : d.crushed ? T`${G}装满碎冰¦空格子是杯子名` : T`${G}装满冰块¦空格子是杯子名`, d.salt ? T('撒一小撮盐') : ''].filter(Boolean).join(Z ? '，' : '. '));
      if (rest.length) o.push(rest.length > 1 ? T`依次倒入${join(rest)}¦空格子是一串原料名` : T`倒入${join(rest)}¦空格子是原料名`); if (!d.nostir && d.items.length > 1) o.push(T('轻轻搅几圈'));
    }
    if (top.length) o.push(T`用${join(top)}补满¦空格子是原料名，多半是气泡水、香槟`); const dn = fl.filter(i => heavy(ingOf(d, i.id))), up = fl.filter(i => !dn.includes(i)); if (d.fl) o.push(d.fl); else { if (dn.length) o.push(d.crushed ? T`${join(dn)}绕圈淋在碎冰上，让它自己往下渗¦空格子是原料名` : T`${join(dn)}沿杯壁慢慢倒，让它沉到杯底，别搅¦空格子是原料名`); if (up.length) o.push(T`${join(up)}贴着勺背慢慢倒，别搅¦空格子是原料名`); }
    if (d.fin) o.push(d.fin); if (d.garn.length) { const g = chain(d.garn.map(x => GARN[x]), 1); o.push(d.garn[0] === 'nutmeg' ? T`撒上${g}¦空格子是肉豆蔻粉` : T`放上${g}¦空格子是装饰，像橙片、樱桃`); } return o;
  }
  function recipe(d) {
    if (!d) return; const look = mode === 'home', s = spec(d), best = store.get('best', {})[d.id], say = g => /^(自己做|家里)/.test(g.sub0 || g.sub) ? noSub(g) : T`没有的话：${subOf(g)}¦空格子是拿什么顶替`, tip = (id, g) => { const x = stand(id), sub = g && g.sub; return !own.size || OPT.has(id) ? (sub ? say(g) : '') : got(id) ? short(id, d) ? T('家里那瓶不够一杯了') : '' : x ? T`用你酒柜里的${nameOf(x)}代替¦空格子是原料名` : [own.has(id) ? T('家里那瓶用完了') : T('酒柜里没有'), sub ? (g.sub0 || sub).startsWith('自己做') ? sub : T`可以换：${sub}¦空格子是拿什么顶替` : ''].filter(Boolean).join(Z ? '，' : '. '); }, row = (l, v, t, id) => `<tr><td>${id ? `<button type="button" class="who" data-who="${esc(id)}">${esc(l)}</button>` : esc(l)}${t ? `<small>${esc(t)}</small>` : ''}</td><td>${esc(v)}</td></tr>`;
    sheet(`<h2>${esc(d.zh)}</h2>${Z || !d.en || enOf(d) ? `<p class="en">${esc(d.en || T('自己的配方¦酒名底下的小字'))}</p>` : ''}<div class="line"><p>${T`${abvText(d)}，用${E.G[d.glass].zh}¦第一个空格子是“约多少度”或“无酒精”，第二个是杯子名`}</p><div class="seg" role="group" aria-label="${T('单位')}"><button type="button" data-u="ml" aria-pressed="${unit === 'ml'}">ml</button><button type="button" data-u="oz" aria-pressed="${unit === 'oz'}">oz</button></div></div>
    <table><tbody>${d.muddle ? row(d.muddle[1], d.muddle[2], own.size ? tip(MUD[d.muddle[0]]) : '', look && MUD[d.muddle[0]]) : ''}${d.items.map(i => { const g = ingOf(d, i.id); return row(g.zh, amt(i), tip(i.id, g), look && (ING[i.id] || APP.custom[i.id]) && i.id !== 'water' ? i.id : ''); }).join('')}${extras(d).map(x => row(x[0], x[1])).join('')}${d.garn.length ? row(T('装饰'), chain(d.garn.map(x => GARN[x]))) : ''}</tbody></table><h3>${T('怎么做')}</h3><ol>${stepText(d).map(x => `<li>${esc(Z ? x : full_(x))}</li>`).join('')}</ol>${d.line ? `<p>${esc(d.line)}</p>` : ''}<p class="fine">${[...(d.mine ? [T('自己写的配方，只存在这台设备上。')] : d.by ? [d.team ? full_(esc(d.team)) : Z ? `${esc(byZh(d))}（${esc(MASTERS[d.by].en)}）的作品。` : T`${esc(byZh(d))}的作品。¦空格子是调酒师的名字`, d.adapt ? T`用量来自 ${d.url ? ext(d.url, d.src) : esc(d.src)} 的改编版。¦空格子是一本杂志或一个网站的名字` : T`用量来自 ${d.url ? ext(d.url, d.src) : esc(d.src)}。¦空格子是一本杂志或一个网站的名字`, d.note && full_(esc(d.note))] : [T`用量来自 ${esc(d.src)}。¦空格子是一本杂志或一个网站的名字`]), T`含酒精约 ${fmt(s.g)} 克。`, best && T`你的最好成绩 ${best} 分。`].filter(Boolean).join(sp)}</p>${kinRow(d)}
    <div class="btns${d.mine ? ' four' : ''}"><button class="main" id="dGo" type="button">${T`上手调`}</button><button class="sub" id="dCopy" type="button">${T`复制配方`}</button>${d.mine ? `<button class="sub" id="dEdit" type="button">${T('改¦按钮，改自己写的配方')}</button><button class="sub" id="dDel" type="button">${T`删除`}</button>` : ''}</div>`);
    $('dBody').querySelectorAll('[data-u]').forEach(b => b.onclick = () => { unit = b.dataset.u; store.set('unit', unit); const y = dlg.scrollTop; recipe(d); dlg.scrollTop = y; $('dBody').querySelector(`[data-u="${unit}"]`).focus({ preventScroll: true }); });
    $('dBody').querySelectorAll('[data-who]').forEach(b => b.onclick = () => meet(b.dataset.who, d)); $('dGo').onclick = () => { dlg.close(); if (mode === 'home') return open('mix-' + d.id); history.replaceState(history.state, '', '#mix-' + d.id); startBar(d); }; $('dCopy').onclick = e => copy(shareText(d), e.currentTarget);
    if (d.mine) { $('dEdit').onclick = () => compose_(d); $('dDel').onclick = e => { const b = e.currentTarget; if (b.dataset.sure) { sync(); const i = mine.findIndex(x => x.id === d.id); if (i >= 0) mine.splice(i, 1); dlg.close(); if (D === d && mode !== 'home') goHome(); keepMine(); } else { b.dataset.sure = 1; b.textContent = T('确定删除？¦按钮，再点一下才真删'); } }; }
  }
  /* 分享：能唤起系统分享就用，不能就复制整段文字 */
  function shareText(d) {
    const code = encode(d), web = /^https?:$/.test(location.protocol), pub = document.documentElement.dataset.home, link = !window.claude && self === top && web ? `${location.origin}${location.pathname}#r-${code}` : '';
    return [d.zh + (Z ? d.en ? ' ' + d.en : '' : enOf(d) ? ` (${enOf(d)})` : ''), ...lines(d), d.garn.length && T`装饰：${chain(d.garn.map(x => GARN[x]))}¦发给朋友的整段配方里的一行`, T`做法：${stepText(d).join(Z ? '；' : '. ')}¦发给朋友的整段配方里的一行`, link ? T`上手调：${link}¦发给朋友的整段配方里的最后一行，空格子是网址` : T`满上分享码：${code}¦发给朋友的整段配方里的一行`, !link && pub && T`打开 ${pub} ，在酒单里粘贴分享码¦空格子是网址`].filter(Boolean).join('\n');
  }
  async function send(d, b) { const t = shareText(d); if (touch && navigator.share) { try { return await navigator.share({ title: d.zh, text: t }); } catch (e) { if (e.name === 'AbortError') return; } } copy(t, b); }
  async function copy(t, b) {
    const o = b.dataset.o || (b.dataset.o = b.textContent); clearTimeout(b._t); try { await navigator.clipboard.writeText(t); b.textContent = T('已复制，去粘贴¦按钮上的字，点完变成这句'); }
    catch { const box = b.closest('.btns,.more'); let a = box.parentNode.querySelector('textarea.cp'); if (!a) { a = document.createElement('textarea'); a.className = 'cp'; a.readOnly = true; box.before(a); } a.value = t; a.select(); a.scrollIntoView({ block: 'nearest' }); b.textContent = T('长按文字复制¦按钮上的字，点完变成这句'); } b._t = setTimeout(() => b.textContent = o, 2200);
  }

  /* 酒柜 */
  const OPT = new Set(['egg', 'wholeegg', 'framboise', 'water', 'saline', 'soy', 'orangefl', 'zgarden']), SWAP = { lime: 'lemon', lemon: 'lime' }, MUD = { limes: 'lime', mint: 'mint', ginger: 'ginger', basil: 'basil', cucumber: 'cucumber', berries: 'berries' }, nameOf = id => FRESH[id] || ing(id).zh;
  /* 酒柜里能顶替它的那一样。柠檬伏特加有味道，不拿去顶普通伏特加 */
  const obj = k => { const v = store.get(k, {}); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }, leftOf = id => { const v = obj('left')[id]; return typeof v === 'number' && v >= 0 && v <= 1 ? v : 1; }, got = id => own.has(id) && leftOf(id) > .012;
  /* 剩的不够这一杯要的，也算差它 */
  const short = (id, d) => { const ab = ABOUT.T[id], i = ab && ab.ml && own.has(id) && d.items.find(x => x.id === id); return !!i && leftOf(id) * ab.ml < i.ml; };
  const stand = (id, any) => got(id) && !any ? '' : [KIN[id], SWAP[id], ...Object.keys(KIN).filter(k => KIN[k] === id && k !== 'citron')].find(k => k && got(k)) || '', covers = id => got(id) || !!stand(id), lack = d => [...new Set([...(d.muddle ? [MUD[d.muddle[0]]] : []), ...d.items.map(i => i.id)])].filter(i => !OPT.has(i) && (!covers(i) || short(i, d) && !stand(i, 1)));
  function buyTip() { const c = {}; for (const d of deck) { const m = lack(d); if (m.length === 1) c[m[0]] = (c[m[0]] || 0) + 1; } return Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 3); }
  function cabinet(jump) {
    if (!dead) { setTab('B'); if (jump) { $('tabB').focus({ preventScroll: true }); } $('list').scrollIntoView({ behavior: calm.matches ? 'instant' : 'smooth' }); return; }
    const draw = () => { const can = deck.filter(d => !lack(d).length).length, tip = buyTip(); $('cStat').textContent = own.size ? [T`现在能调 ${can} 杯`, tip[0] && T`再添一样${nameOf(tip[0][0])}，能多调 ${tip[0][1]} 杯¦第一个空格子是原料名`].filter(Boolean).join(STOP) : tapOwn ? T('点一下你家里有的，马上告诉你能调什么') : T('点一样，看它是什么、什么味、怎么喝'); $('cGo').textContent = can ? T`看这 ${can} 杯¦按钮，看现在能调的那几杯` : T('看还差什么¦按钮'); };
    const cats = KINDS(), of = c => [...allIng().filter(i => i.cat === c), ...(c === '其他' ? Object.entries(FRESH).map(([id, zh]) => ({ id, zh })) : [])];
    sheet(`<h2>${T`我的酒柜`}</h2><div class="seg" id="cTap" role="group" aria-label="${T('点一下做什么')}"><span>${T('点一下¦后头跟着两个选项：看介绍、记成家里有')}</span><button type="button" data-t="0" aria-pressed="${!tapOwn}">${T('看介绍¦选项，跟在“点一下”后头')}</button><button type="button" data-t="1" aria-pressed="${tapOwn}">${T('记成家里有¦选项，跟在“点一下”后头')}</button></div><p id="cStat" aria-live="polite"></p>${cats.map(c => `<h3>${catN(c)}</h3><div class="chips">${of(c).map(i => `<button type="button" data-i="${esc(i.id)}" aria-pressed="${own.has(i.id)}">${esc(i.zh)}</button>`).join('')}</div>`).join('')}<div class="btns"><button class="main" id="cGo" type="button"></button><button class="sub" id="cClr" type="button">${T`清空`}</button></div>`); draw(); cDraw = () => { if (!$('cStat')) return; $('dBody').querySelectorAll('[data-i]').forEach(b => b.setAttribute('aria-pressed', own.has(b.dataset.i))); draw(); };
    $('dBody').onclick = e => { const t = e.target.closest('#cTap button'), b = e.target.closest('[data-i]'); if (t) { tapOwn = t.dataset.t === '1'; $('cTap').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === t)); draw(); return SND.tick(); } if (!b || !$('cStat')) return; const i = b.dataset.i; if (!tapOwn) { kLow = { c: 1 }; return goIng(i); } ownFlip(i); b.setAttribute('aria-pressed', own.has(i)); SND.unlock(); SND.tick(); draw(); list(); }; $('cClr').onclick = () => { own.clear(); store.set('own', []); kOwnNone(); $('dBody').querySelectorAll('[data-i]').forEach(b => b.setAttribute('aria-pressed', false)); draw(); list(); }; $('cGo').onclick = () => { F.own = own.size > 0; dlg.close(); list(); toList(); };
  }

  /* 写配方 / 改配方 */
  const newId = () => 'my-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  function compose_(d) {
    const src = d || store.get('draft', null); let it = src && Array.isArray(src.items) ? src.items.map(i => ({ ...i })) : [{ id: 'gin', ml: 45, tag: '' }, { id: 'lemon', ml: 20, tag: '' }, { id: 'syrup', ml: 15, tag: '' }]; const edit = d && d.mine, few = src && !src.big && !src.crushed && src.ice < 3 ? src.ice || 0 : 0, opt = (v, t, s) => `<option value="${esc(v)}"${v === s ? ' selected' : ''}>${esc(t)}</option>`;
    sheet(`<h2>${edit ? T('改配方') : d ? T('给这杯起个名字') : T('写一份配方')}</h2><label>${T`名字`}<input id="wName" maxlength="${Z ? 6 : 22}" placeholder="${T`最多 ${Z ? 6 : 22} 个字¦输入框里的灰字`}" value="${esc(src ? src.zh || '' : '')}"></label><h3>${T('原料')}</h3><div id="wIng" style="display:grid;gap:8px"></div><div class="line"><button class="sub" id="wAdd" type="button">${T`加一样`}</button><button class="sub" id="wNew" type="button">${T`列表里没有？自己加原料`}</button></div><div id="wBox" hidden class="two"><label>${T('原料名')}<input id="wN" maxlength="${Z ? 8 : 22}"></label><label>${T`颜色`}<input id="wC" type="color" value="#e08a4a"></label><label>${T`酒精度`}<input id="wA" type="number" inputmode="decimal" min="0" max="95" value="0"></label><label>${T`质地`}<select id="wL">${opt('tinted', T('透明¦这样原料看着什么样'), '')}${opt('cloudy', T('有点浑¦这样原料看着什么样'), '')}${opt('opaque', T('不透明¦这样原料看着什么样'), '')}</select></label><button class="sub" id="wOk" type="button">${T`加进列表`}</button></div>
    <div class="two"><label>${T`杯子`}<select id="wG">${GL.map(g => opt(g, E.G[g].zh, src ? src.glass : 'coupe')).join('')}</select></label><label>${T`手法`}<select id="wH">${opt('build', HOW.build, src ? src.how : '')}${opt('shake', HOW.shake, src ? src.how : 'shake')}${opt('stir', HOW.stir, src ? src.how : '')}</select></label><label>${T`杯里的冰`}<select id="wI">${[[0, T('不加¦杯里的冰')], ...(few ? [[['1.0', 2][few - 1], [T('一块¦杯里的冰'), T('两块¦杯里的冰')][few - 1]]] : []), [1, T('一块大冰¦杯里的冰')], [3, T('三块¦杯里的冰')], [4, T('四块¦杯里的冰')], [18, T('碎冰¦杯里的冰')]].map(([v, t]) => `<option value="${v}"${(src ? (src.crushed ? 18 : few ? ['1.0', 2][few - 1] : [0, 1, 3, 3, 4][Math.min(4, src.ice || 0)]) : 0) === v ? ' selected' : ''}>${t}</option>`).join('')}</select></label><label>${T`装饰`}<select id="wD">${opt('', T('不放¦不放装饰'), '')}${['orange', 'lime', 'lemon', 'cherry', 'mint', 'olive', 'peelO', 'peelL', 'beans', 'pineapple', 'raspberry'].map(g => opt(g, GARN[g], src && src.garn && src.garn[0])).join('')}</select></label></div><label>${T`一句话说说它`}<textarea id="wT" maxlength="60" placeholder="${T`比如：下雨天喝的，酸一点`}">${esc(src ? src.line || '' : '')}</textarea></label>
    <div class="btns"><p class="err" id="wE" role="alert"></p><button class="main" id="wSave" type="button">${T`存进酒单`}</button>${d ? '' : `<button class="sub" id="wImp" type="button">${T`粘贴分享码`}</button>`}</div>`);
    const rows = () => { $('wIng').innerHTML = it.map((x, i) => `<div class="ing"><select data-k="${i}" aria-label="${T`第 ${i + 1} 样原料`}">${[...CATS, '自己加的'].map(c => { const l = allIng().filter(g => g.cat === c); return l.length ? `<optgroup label="${catN(c)}">${l.map(g => opt(g.id, g.zh, x.id)).join('')}</optgroup>` : ''; }).join('')}</select><input data-m="${i}" type="number" inputmode="decimal" min="1" max="250" step="0.5" value="${x.ml}" aria-label="${T`毫升`}"><button data-x="${i}" type="button" aria-label="${T`去掉这一样`}">−</button></div>`).join(''); }; rows();
    $('wIng').oninput = e => { const t = e.target; if (t.dataset.k) { const x = it[+t.dataset.k]; x.id = t.value; x.tag = ''; } if (t.dataset.m) it[+t.dataset.m].ml = parseFloat(t.value) || 0; }; $('wIng').onclick = e => { const b = e.target.closest('[data-x]'); if (b) { it.splice(+b.dataset.x, 1); rows(); keep(); } }; $('wAdd').onclick = () => { if (it.length < 20) { it.push({ id: 'soda', ml: 30, tag: '' }); rows(); keep(); } }; $('wNew').onclick = () => { $('wBox').hidden = !$('wBox').hidden; if (!$('wBox').hidden) $('wN').focus(); };
    const bad = (msg, el) => { $('wE').textContent = msg; $('dBody').querySelectorAll('[aria-invalid]').forEach(x => x.removeAttribute('aria-invalid')); if (el) { el.setAttribute('aria-invalid', 'true'); el.focus({ preventScroll: true }); el.scrollIntoView({ block: 'center' }); } }, shape = () => { const n = +$('wI').value; return { zh: $('wName').value.trim(), line: $('wT').value.trim(), glass: $('wG').value, how: $('wH').value, ice: n, crushed: n === 18 ? 1 : 0, big: $('wI').value === '1' ? 1 : 0, garn: $('wD').value ? [$('wD').value] : [], items: it }; };
    const keep = () => { if (!$('wSave')) return; if (!d) store.set('draft', shape()); else if (!edit) jot = shape(); }; $('dBody').oninput = e => { if (!$('wSave')) return; if (e.target.getAttribute('aria-invalid')) { e.target.removeAttribute('aria-invalid'); $('wE').textContent = ''; } keep(); }; // 没存就关掉也不丢，下次接着写
    $('wOk').onclick = () => { const n = $('wN').value.trim(); if (!n) return bad(T('给原料写个名字'), $('wN')); const c = { id: 'u' + Date.now().toString(36), zh: n, en: '', color: $('wC').value, abv: clamp(parseFloat($('wA').value) || 0, 0, 95), look: $('wL').value }; syncIng(); customList.push(c); store.set('ing', customList); addCustom(c); moreFont(c.zh); it.push({ id: c.id, ml: 30, tag: '' }); $('wBox').hidden = true; $('wN').value = ''; bad(''); rows(); keep(); if (cur && cur.t === 'free') { const P = ['shelf', 'fCat'].map(k => [$(k), $(k).scrollTop, $(k).scrollLeft]); shelf(); for (const [f, y, x] of P) { f.scrollTop = y; f.scrollLeft = x; } } };
    if ($('wImp')) $('wImp').onclick = importer; $('wSave').onclick = () => {
      if (!$('wBox').hidden && $('wN').value.trim()) $('wOk').click(); const z = it.findIndex(x => !(x.ml > 0)); if (z >= 0) return bad(T('毫升数要大于 0，不要的那一样点右边的减号'), $('wIng').querySelector(`[data-m="${z}"]`));
      const w = shape(), use = it.filter(x => x.ml > 0), g = E.G[w.glass], tot = use.reduce((a, b) => a + b.ml, 0), room = roomOf(w.glass, w); if (!w.zh) return bad(T('还没写名字'), $('wName')); if (!use.length) return bad(T('至少要有一样原料'), $('wAdd'));
      if (tot > room) return bad(w.ice ? T`一共 ${fmt(tot)} ml，${g.zh}加了冰以后只装得下约 ${Math.floor(room / 5) * 5} ml，换大一点的杯子或减量¦第二个空格子是杯子名` : T`一共 ${fmt(tot)} ml，${g.zh}只装得下约 ${Math.floor(room / 5) * 5} ml，换大一点的杯子或减量¦第二个空格子是杯子名`, $('wG'));
      const x = make({ ...w, id: edit ? d.id : newId(), items: use }); if (!d) store.set('draft', null); saveMine(x); saved = !!(cur && cur.t === 'free'); dlg.close(); mode !== 'home' ? goHome(x.id) : toHome(x.id);
    };
  }
  function make(r) { r.mine = 1; r.en = ''; r.base = ''; r.src = ''; r.items = r.items.map(i => ({ id: i.id, ml: i.ml, tag: i.tag || (ing(i.id).fizz && r.how !== 'build' ? 'top' : '') })); r.taste = guess(r); const need = r.items.map(i => APP.custom[i.id]).filter(Boolean); if (need.length) r.own = Object.fromEntries(need.map(x => [x.id, x])); return r; }
  /* 别的标签页可能刚改过酒单、加过原料，动之前先按本机里存的来 */
  const syncIng = () => { for (const c of arr('ing')) if (!customList.some(x => x.id === c.id)) { customList.push(c); addCustom(c); } }, sync = () => { syncIng(); const L = store.get('mine', null); if (Array.isArray(L)) mine.splice(0, mine.length, ...L.filter(x => x && Array.isArray(x.items)).map(fit)); };
  function keepMine() { kDrop(0); store.set('mine', mine.map(({ _cup, _v, pal, ...d }) => d)); const id = deck[Math.round(at)] && deck[Math.round(at)].id; rebuild(); fillStrip(); list(); act = -1; const i = Math.max(0, deck.findIndex(d => d.id === id)); requestAnimationFrame(() => go(i, false)); }
  function saveMine(r) { if (!r.mine) return; sync(); const i = mine.findIndex(x => x.id === r.id); if (i >= 0) mine[i] = r; else mine.push(r); keepMine(); moreFont(r.zh + r.items.map(i => ing(i.id).zh).join('')); }
  function importer() { sheet(`<h2>${T`粘贴分享码`}</h2><p>${T`把朋友发来的整段配方贴进来就行。`}</p><textarea id="pT" rows="5" aria-label="${T`分享码`}"></textarea><div class="btns"><p class="err" id="pE" role="alert"></p><button class="main" id="pGo" type="button">${T`导入`}</button></div>`); $('pGo').onclick = () => { const v = $('pT').value, m = v.match(/(?:分享码：|#r-)\s*([a-z0-9]+)/i); let d = m && decode(m[1]); if (!d) for (const x of v.match(/\b[a-z0-9]{16,}\b/gi) || []) if (d = decode(x)) break; /* 哪种语言的页发出来的都认得：整段里头够长、解得开的那一串就是 */ if (!d) return $('pE').textContent = T('没认出分享码，检查一下有没有贴全'); saveMine(d); dlg.close(); toHome(d.id); recipe(d); }; }

  /* 分享码：字节 -> 36 进制，只有小写字母和数字，可以放进网址 # 后面 */
  const IK = Object.keys(ING), GK = Object.keys(GARN), HK = ['build', 'shake', 'stir', 'muddle', 'blend'], TK = ['', 'top', 'float', 'pre', 'dash'];
  const clip = (x, n) => x.slice(0, YU.HAN.test(x) ? n : 22); /* 汉字的名字最多 n 个字，拉丁字母的 22 个 */
  function encode(d) { const enc = new TextEncoder(), b = [1, 1, GL.indexOf(d.glass), HK.indexOf(d.how), d.ice, (d.crushed ? 1 : 0) | (d.big ? 2 : 0), d.garn.length ? GK.indexOf(d.garn[0]) + 1 : 0, d.items.length], str = s => { const x = enc.encode(s); b.push(x.length, ...x); }; for (const i of d.items) { const k = IK.indexOf(i.id), g = ingOf(d, i.id); b.push(k < 0 ? 255 : k, Math.min(255, Math.round(i.ml * 2) >> 4), (Math.round(i.ml * 2) & 15) << 4 | TK.indexOf(i.tag || '')); if (k < 0) { b.push(...rgb(g.color), Math.round(g.abv), ['tinted', 'cloudy', 'opaque', 'clear'].indexOf(g.look)); str(g.zh); } } str(zh0(d)); str((d.line0 || d.line || '').slice(0, 60)); let c = 7; for (const x of b) c = (c * 31 + x) & 255; b.push(c); let n = 0n; for (const x of b) n = n * 256n + BigInt(x); return n.toString(36); }
  function decode(s) {
    try {
      if (!s || s.length > 1500) return null; let n = 0n; for (const ch of s.toLowerCase()) n = n * 36n + BigInt(parseInt(ch, 36)); const b = []; while (n) { b.unshift(Number(n % 256n)); n /= 256n; } let c = 7; for (const x of b.slice(0, -1)) c = (c * 31 + x) & 255; if (c !== b.at(-1) || b[0] !== 1 || b[1] !== 1) return null; let p = 2; const dec = new TextDecoder(), str = () => { const l = b[p++], x = dec.decode(new Uint8Array(b.slice(p, p + l))); p += l; return x; }; const glass = GL[b[p++]], how = HK[b[p++]], ice = Math.min(20, b[p++]), fl = b[p++], gn = b[p++], k = b[p++], items = [], fresh = []; if (!glass || !how || !k || k > 60) return null;
      syncIng(); for (let i = 0; i < k; i++) { const id = b[p++], hi = b[p++], lo = b[p++], ml = ((hi << 4) | (lo >> 4)) / 2, tag = TK[lo & 15] || ''; if (id === 255) { const col = hex([b[p++], b[p++], b[p++]]), abv = Math.min(95, b[p++]), look = ['tinted', 'cloudy', 'opaque', 'clear'][b[p++]] || 'tinted', zh = clip(str(), 8), was = customList.find(x => x.zh === zh && x.color === col && Math.round(x.abv) === abv && x.look === look), x = was || { id: 'u' + Date.now().toString(36) + i, zh, en: '', color: col, abv, look }; if (!was) fresh.push(x); items.push({ id: x.id, ml, tag }); } else { if (!IK[id]) return null; items.push({ id: IK[id], ml, tag }); } }
      const nm = str(), zh = clip(nm, 6), line = str().slice(0, 60), same = DRINKS.find(d => zh0(d).slice(0, 6) === nm.slice(0, 6) && d.glass === glass && d.items.length === items.length && d.items.every((x, i) => x.id === items[i].id && Math.abs(x.ml - items[i].ml) < .6)); if (same) return same; const tot = items.reduce((a, x) => a + x.ml, 0); if (!zh || !(tot > 0) || tot > E.G[glass].cap * 1.7) return null; fresh.forEach(x => { customList.push(x); addCustom(x); }); if (fresh.length) store.set('ing', customList);
      const old = mine.find(m => m.zh === zh && encode(m) === s.toLowerCase()); return old || fit(make({ id: newId(), zh, line, glass, how: how === 'muddle' || how === 'blend' ? 'shake' : how, ice, crushed: fl & 1, big: fl >> 1 & 1, garn: gn && GK[gn - 1] ? [GK[gn - 1]] : [], items }));
    } catch { return null; }
  }

  /* 存图：把这一杯画成一张海报 */
  function portrait(cup, w, h, up = 0) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = cup.g, keep = [...cup.pos], hv = Math.max((g.H + 3.6) / (up ? .62 : .84), 16.5, g.rmax * 2 * 1.42 / (w / h)); cup.pos = [0, 0]; const th = E.theme; if (!up) E.theme = { ...th, ground: [1.04, 1.04, 1.04] }; E.snapshot(cup, { hv, cx: 0, cy: up ? -.40 : -.80, yc: 0, mid: g.H * .5, elev: .085 }, c); cup.pos = keep; E.theme = th; if (!up) { const x = c.getContext('2d'), q = x.createLinearGradient(0, h * .90, 0, h); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(1, '#fff'); x.fillStyle = q; x.fillRect(0, h * .90, w, h * .1 + 1); } return c; }
  async function picture(d, cup, score) {
    const s = 1080, h = 1440, cw = cv.width, ch = cv.height; cv.width = s; cv.height = h; const src = portrait(cup, s, h, 1); cv.width = cw; cv.height = ch; E.render(); // 借主画布按成品尺寸画，画完马上还原
    const c = document.createElement('canvas'); c.width = s; c.height = h; const x = c.getContext('2d'), V = k => getComputedStyle(document.documentElement).getPropertyValue(k), F = V('--disp'), I = V('--en'), B = V('--body'), ink = '#1b1b1a', soft = '#6f6f6b', acc = '#9c4122', m = 76, site = !window.claude && self === top && /^https?:$/.test(location.protocol) && !/^(localhost|127\.|\[)/.test(location.hostname) ? location.host : '';
    x.drawImage(src, 0, 0); x.textBaseline = 'alphabetic'; const wr = (s, X, Y, f, col, al = 'left') => { x.font = f; x.fillStyle = col; x.textAlign = al; x.fillText(s, X, Y); return x.measureText(s).width; };
    const small = (t, z, f, max) => { if (!Z) for (x.font = f(z); z > 12 && x.measureText(t).width > max; x.font = f(z)) z -= 1; return f(z); }; /* 外文名长，放不下就缩小一点 */
    wr(d.zh, m - 4, 168, small(d.zh, 88, z => `400 ${z}px ${F}`, s - m * 2 - 130), ink); if (enOf(d)) wr(d.en, m, 232, `italic 400 46px ${I}`, soft); wr(T('满上¦网站名，海报右上角'), s - m, 128, `400 36px ${F}`, ink, 'right'); if (score) { const w = wr(T('分¦海报上，跟在大号分数后头'), s - m, 262, `400 26px ${B}`, soft, 'right'); wr(String(score), s - m - w - 12, 262, `italic 400 116px ${I}`, acc, 'right'); }
    const L = [...(d.muddle ? [[d.muddle[1], d.muddle[2]]] : []), ...d.items.map(i => [ingOf(d, i.id).zh, i.say ? Z ? i.say.replace(/（.*/, '') : noBr(i.say) : `${fmt(i.ml)}${NB}ml`])], two = L.length > 4, rows = two ? Math.ceil(L.length / 2) : L.length, rh = two ? 46 : 50, y0 = h - 74 - (rows - 1) * rh - (site ? 40 : 0), cw2 = two ? (s - m * 2 - 60) / 2 : s - m * 2; x.fillStyle = '#dadad6';
    for (let k = 0; k < L.length; k++) { const X = m + (k >= rows ? cw2 + 60 : 0), Y = y0 + (k % rows) * rh; x.fillStyle = '#dadad6'; x.fillRect(X, Y - 34, cw2, 1); const w1 = wr(L[k][1], X + cw2, Y, `400 25px ${B}`, soft, 'right'); wr(L[k][0], X, Y, small(L[k][0], 25, z => `400 ${z}px ${B}`, cw2 - w1 - 14), ink); } if (site) wr(site, m, h - 48, `400 22px ${B}`, soft);
    const ua = navigator.userAgent, wx = /MicroMessenger/i.test(ua), ios = /iP(hone|ad|od)/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), name = `${Z ? d.zh : d.zh.replace(/[\\/:*?"<>|]/g, ' ')}.jpg`;
    sheet(`<h2>${T`这一杯的海报`}</h2><p>${touch ? T('长按图片，存到相册。') : T('右键图片可以另存。')}</p><img alt="${T`${esc(d.zh)}的海报¦空格子是酒名`}" src="${c.toDataURL('image/jpeg', .92)}">${wx ? '' : `<div class="btns"><button class="main" id="pSave" type="button">${T`下载图片`}</button></div>`}`); const b = $('pSave'); if (!b) return; // 微信里点下载没有反应，只留长按
    const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .92)), file = new File([blob], name, { type: 'image/jpeg' });
    if (window.claude && claude.use) { b.parentNode.hidden = true; const dl = await claude.use('downloads').catch(() => null); if (dl) { b.parentNode.hidden = false; b.onclick = () => dl.save({ filename: name, data: blob }).catch(() => { b.textContent = T('没有保存，长按图片也可以¦按钮上的字，没存成时变成这句'); }); } }
    else if (ios && navigator.canShare && navigator.canShare({ files: [file] })) { b.textContent = T('存到相册或分享'); b.onclick = () => navigator.share({ files: [file] }).catch(() => { }); }
    else b.onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
  }

  /* ================= 酒单列表 ================= */
  const F = { taste: new Set(), base: '', own: false, q: '' }; 
  function chips() { $('fTaste').innerHTML = TASTES.map(t => `<button type="button" data-t="${t}" aria-pressed="${F.taste.has(t)}">${tasteN(t)}</button>`).join(''); const m = mine.length ? { mine: T('我的配方¦筛选，自己写的那几杯') } : {}; $('fBase').innerHTML = `<button type="button" data-o="1" aria-pressed="${F.own}">${T('我家能调的¦筛选，照家里有的料')}</button>` + Object.entries({ ...m, ...BASES }).map(([k, v]) => `<button type="button" data-b="${k}" aria-pressed="${F.base === k}">${v}</button>`).join(''); }
  function list() {
    pk.open && pk.close(); if (!own.size) F.own = false; $('iAll').textContent = T`全部 ${deck.length} 杯`; if (F.base === 'mine' && !mine.length) F.base = ''; chips(); const q = fold(F.q.trim()), names = o => [o.zh, o.zh0, o.en], hit = d => [...F.taste].every(t => d.taste.includes(t)) && (!F.base || (F.base === 'mine' ? d.mine : (d.base || '').split(' ').includes(F.base))) && (!q || ((L, w) => w.every(k => L.some(x => x && x.includes(k))))([...names(d), ALIAS[d.id], ...(d.by ? [...names(MASTERS[d.by]), T('大师¦搜索用的词')] : []), ...d.items.flatMap(i => [...names(ingOf(d, i.id)), ALIAS[i.id], ALSO[i.id]]), ...(d.muddle ? [d.muddle[1], ALIAS[d.muddle[0]]] : []), ...d.garn.map(g => GARN[g]), d.rim && T(d.rim), ...(d.add || []).map(x => x[0]), d.salt && T('盐¦配方表里的一样料')].map(x => x && fold(x)), Z ? [q] : q.split(/\s+/))); /* 外文一个词一个词找，都找到才算 */ let L = deck.map((d, i) => ({ d, i, m: own.size ? lack(d) : null })).filter(x => hit(x.d)); if (F.own && own.size) L = L.filter(x => x.m.length <= 1).sort((a, b) => a.m.length - b.m.length || a.i - b.i);
    if (tab === 'M') return masterWall(); if (tab === 'B' && !dead) return shelfWall(); const can = L.filter(x => x.m && !x.m.length).length; $('lCount').textContent = F.own && own.size ? T`${can} 杯现在就能调，${L.length - can} 杯只差一样` : L.length ? dead ? T`${L.length} 杯，都能看配方` : T`${L.length} 杯，每一杯都能上手调` : T('0 杯¦筛完一杯也不剩'); $('none').hidden = L.length > 0; $('none').textContent = q && !F.taste.size && !F.base && !F.own ? T`没找到“${F.q.trim()}”。换个叫法试试，或者去自由调里自己来一杯。` : T('没有同时符合的酒。少选一个条件试试，或者去自由调里自己来一杯。'); const tip = F.own && own.size ? buyTip() : []; $('buy').textContent = tip.length ? T`最值得添的：${tip.map(([i, n]) => T`${nameOf(i)}（多 ${n} 杯）¦原料名，添上它能多调几杯`).join(COMMA)}¦空格子是一串原料` : '';
    const best = store.get('best', {});
    $('grid').innerHTML = L.map(({ d, m }, n) => { const tag = m && !m.length ? T('现在能调') : m && m.length === 1 ? T`差${nameOf(m[0])}¦家里就差这一样，格子里的小字` : d.mine ? T('我的配方') : ''; return card(n, d.id, d.zh, d.en ? enOf(d) : T('自己的配方¦酒名底下的小字'), [tastes(d.taste.slice(0, 3)), abvText(d), best[d.id] && T`最好 ${best[d.id]} 分`, tag].filter(Boolean).map((x, i) => i ? low(x) : x).join(SEP)); }).join('');
    if (!dead) WALL.set(L.map(({ d, m }) => ({ key: d.id, d, name: d.zh, hot: !!(m && m.length < 2 || d.mine), sub: m && !m.length ? T('能调¦格子柜里酒名底下的小字') : m && m.length === 1 ? T`差${nameOf(m[0])}¦家里就差这一样，格子里的小字` : d.mine ? T('我的配方') : best[d.id] ? abvText(d) + SEP + T`${best[d.id]} 分¦得分，格子里的小字` : byZh(d) || abvText(d), make: () => cupBody(d) })), {});
  }
  const card = (n, id, zh, en, f, more = '') => `<li><button class="card" type="button" data-n="${n}" data-id="${esc(id)}"${more}><h3>${esc(zh)}</h3>${Z || en ? `<p class="en">${esc(en)}</p>` : ''}<p class="f">${esc(f)}</p></button></li>`;
  const cupBody = d => { const c = cupOf(d), g = c.g; return { cup: c, H: g.H + (d.garn.length ? 2.5 : .6), r: g.rmax + (d.garn.some(x => /^(orange|blood|lime|lemon|grapefruit|pineapple)$/.test(x)) ? 1.1 : .35) }; };

  /* ================= 我的酒柜：一格一瓶，家里有的亮着灯 ================= */
  let tab = 'A', kind = '', who = '';
  function setTab(v) { if (tab === v) return; tab = v; for (const k of ['A', 'M', 'B']) { $('tab' + k).setAttribute('aria-pressed', v === k); $('for' + k).hidden = v !== k; } list(); if ($('list').getBoundingClientRect().top < 0) $('list').scrollIntoView({ behavior: 'instant' }); dirty = true; }
  $('tabA').onclick = () => { setTab('A'); SND.tick(); }; $('tabM').onclick = () => { setTab('M'); SND.tick(); }; $('goMas').onclick = () => toList('M');
  const byZh = d => d.by ? MASTERS[d.by].zh : '', ext = (u, s) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(s)}</a>`;
  function masterWall() {
    const ids = Object.keys(MASTERS), L = DRINKS.filter(d => d.by && (!who || d.by === who)).sort((a, b) => ids.indexOf(a.by) - ids.indexOf(b.by)), best = store.get('best', {}), m = MASTERS[who], x = $('fWho').scrollLeft;
    $('fWho').innerHTML = ['', ...ids].map(k => `<button type="button" data-k="${k}" aria-pressed="${who === k}">${k ? esc(MASTERS[k].nick) : T('全部¦筛选，一个也不挑')}</button>`).join(''); $('fWho').scrollLeft = x; $('none').hidden = true; $('lCount').textContent = m ? T`${L.length} 杯¦这位调酒师的作品有几杯` : dead ? T`${ids.length} 位调酒师，${L.length} 杯，都能看配方` : T`${ids.length} 位调酒师，${L.length} 杯，都能上手调`;
    $('mBio').innerHTML = m ? `<b>${esc(m.zh)}</b>${enOf(m) ? `<span class="nb">${esc(m.en)}</span>` : ''}<br>${esc(m.line)}<br>${m.ig ? ext(`https://www.instagram.com/${m.ig}/`, `Instagram @${m.ig}`) : ''}${[m.url].flat().map((u, i, a) => ext(u, a.length > 1 ? T`头衔出处${Z ? '一二'[i] : i + 1}¦链接，空格子是第几个` : T('这些头衔的出处¦链接'))).join('')}` : T('配方来自本人、酒吧、比赛和酒类媒体公开的资料，每杯注明出处。画面和介绍是我们自己做的，和他们没有合作关系。');
    $('grid').innerHTML = L.map((d, n) => card(n, d.id, d.zh, enOf(d), byZh(d) + SEP + low(abvText(d)))).join(''); if (!dead) WALL.set(L.map(d => ({ key: d.id, d, name: d.zh, sub: who ? abvText(d) : byZh(d), hot: false, make: () => cupBody(d) })), {});
  }
  $('fWho').onclick = e => { const b = e.target.closest('button'); if (!b) return; who = b.dataset.k; masterWall(); const f = $('fWho'), n = f.querySelector('[aria-pressed=true]'); n.focus({ preventScroll: true }); const r = n.getBoundingClientRect(), l = r.left - f.getBoundingClientRect().left; if (l < 24 || r.right > innerWidth - 24) f.scrollBy({ left: l - innerWidth * .38, behavior: calm.matches ? 'instant' : 'smooth' }); };
  $('tabB').onclick = () => { dead ? cabinet() : setTab('B'); SND.tick(); };
  const stock = () => [...allIng(), ...Object.entries(FRESH).map(([id, zh]) => ({ id, zh, cat: '其他', fresh: 1 }))], KINDS = () => [...CATS, ...(Object.keys(APP.custom).length ? ['自己加的'] : [])]; /* 分类里头一律是中文，显示时过 catN */
  function shelfStat() {
    const can = deck.filter(d => !lack(d).length).length, tip = own.size ? buyTip() : []; $('lCount').textContent = own.size ? [T`家里有 ${[...own].filter(got).length} 样，现在能调 ${can} 杯`, tip[0] && T`再添一样${nameOf(tip[0][0])}，能多调 ${tip[0][1]} 杯¦第一个空格子是原料名`].filter(Boolean).join(STOP) : tapOwn ? T('点一下你家里有的，那一格就亮灯。按住不放，看它的介绍') : T('点一瓶，看它是什么、什么味、怎么喝。按住不放，记成家里有');
    $('bGo').textContent = can ? T`看这 ${can} 杯¦按钮，看现在能调的那几杯` : T('看还差什么¦按钮'); $('bGo').disabled = !own.size; $('bClr').hidden = !own.size; $('none').hidden = true;
  }
  const bSub = g => own.has(g.id) ? got(g.id) ? T('家里有¦格子里原料名底下的小字') : T('用完了¦格子里原料名底下的小字') : g.fresh ? T('鲜¦格子里原料名底下的小字，说这是新鲜的料') : BOT.has(g.id) ? T(BOT.DEF[g.id].short) : g.abv >= .5 ? T`${fmt(g.abv)} 度¦酒精度，写在原料名底下或后头` : T('无酒精');
  function shelfWall() {
    if (kind && !KINDS().includes(kind)) kind = ''; $('fKind').innerHTML = ['', ...KINDS()].map(k => `<button type="button" data-k="${esc(k)}" aria-pressed="${kind === k}">${esc(k ? catN(k) : T('全部¦筛选，一个也不挑'))}</button>`).join('');
    const order = KINDS(), l = stock().filter(g => !kind || g.cat === kind).sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat)); $('grid').innerHTML = l.map((g, n) => card(n, g.id, g.zh, enOf({ zh: g.zh, en: bEn(g) }), bSub(g), ` aria-pressed="${got(g.id)}"`)).join('');
    WALL.set(l.map(g => ({ key: 'b-' + g.id, g, name: g.zh, sub: bSub(g), hot: got(g.id), off: !got(g.id), make: () => bottleBody(g) })), { tall: true }); shelfStat(); if (!dead) BOT.preload();
  }
  function flip(id, b) {
    ownFlip(id); SND.unlock(); own.has(id) ? SND.clink(.35, true) : SND.tick(); buzz(8); b.setAttribute('aria-pressed', own.has(id));
    const it = WALL.at(+b.dataset.n); if (it) { it.kick = own.has(id) ? E.time || .001 : 0; it.off = !own.has(id); it.hot = !it.off; it.sub = bSub(it.g); b.lastElementChild.textContent = it.sub; } WALL.touch(); shelfStat(); dirty = true;
  }
  $('fKind').onclick = e => { const b = e.target.closest('button'); if (!b) return; const x = $('fKind').scrollLeft; kind = b.dataset.k; shelfWall(); $('fKind').scrollLeft = x; $('fKind').querySelector('[aria-pressed=true]').focus({ preventScroll: true }); };
  $('bGo').onclick = () => { F.own = own.size > 0; F.q = $('q').value = ''; F.taste.clear(); F.base = ''; toList(); list(); }; $('bClr').onclick = () => { own.clear(); store.set('own', []); kOwnNone(); shelfWall(); $('tabB').focus({ preventScroll: true }); };
  /* 立着的瓶子：标签竖着写，瓶口有盖 */
  /* 拉丁字母的名字横着写、整个转过来贴，长的断成两行 */
  const lieTag = (c, t, w, h, F) => { const l = titleRows(t.slice(0, 22)); let z = l.length > 1 ? 50 : 54; const font = () => { c.font = `400 ${z}px ${F}`; }; for (font(); z > 12 && Math.max(...l.map(x => c.measureText(x).width)) > h - 44; font()) z--; c.translate(w / 2, h / 2); c.rotate(-Math.PI / 2); l.forEach((x, i) => c.fillText(x, 0, (i - (l.length - 1) / 2) * z * 1.05)); };
  const TAG = new Map(); function wallTag(g) {
    let L = TAG.get(g.id); if (L) { TAG.delete(g.id); TAG.set(g.id, L); return L.tex; } const F = getComputedStyle(document.documentElement).getPropertyValue('--disp');
    L = E.canvasTex(512, 215, (c, w, h) => { c.translate(0, h); c.scale(1, -1); c.fillStyle = '#fdfcf8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#9c4122'; c.lineWidth = 2.5; c.strokeRect(w / 2 - 62, 12, 124, h - 24); c.fillStyle = '#1b1b1a'; c.textAlign = 'center'; c.textBaseline = 'middle'; if (!YU.HAN.test(g.zh) && (!Z || [...g.zh].length > 8)) return lieTag(c, g.zh, w, h, F); const n = [...g.zh].slice(0, 6), z = Math.min(58, (h - 44) / n.length); c.font = `500 ${z * .94}px ${F}`; n.forEach((s, i) => c.fillText(s, w / 2, h / 2 + (i - (n.length - 1) / 2) * z)); });
    if (TAG.size > 40) { const [k, o] = TAG.entries().next().value; E.freeType(o.tex); TAG.delete(k); } TAG.set(g.id, L); return L.tex;
  }
  function bottleBody(g) {
    if (g.fresh) { const c = new E.Cup('rocks'); if (g.id === 'mint') for (const s of [0, 1]) garnish(c, 'mint', false); else (MUDDLE[g.id] || MUDDLE.ginger)(c); c.mudT = 0; return { cup: c, H: g.id === 'mint' ? 11.5 : 9, r: 4.4 }; }
    if (BOT.has(g.id)) { const z = BOT.size(g.id), at = E.trs([0, 0, 0]); const lf = leftOf(g.id); return { tools: [{ bot: g.id, g, at, lv: lf > .995 ? undefined : BOT.fillAt(g.id, lf) }], tint: BOT.tintOf(g.id, g), H: z.H, r: z.r, foot: z.foot, turn(a) { this.a = a; this.tools[0].at = E.trs([this.bx || 0, 0, 0], [0, a, 0]); }, near(v) { this.tools[0].hi = v; } }; }
    const big = g.cat === '果汁' || g.cat === '其他', c = hexLin(g.color), clear = g.look === 'clear', milk = { cloudy: .72, opaque: 1, foam: 1 }[g.look] || 0, I = [0, 0, 0], at = E.trs(I, I, 1), tint = clear ? [.55, .56, .55] : c.map(x => clamp(x, .03, .9));
    const tools = [{ m: big ? 'carafe' : 'bottle', at, vial: 1, col: clear ? SPK.clear : c.map(x => clamp(x, .012, .97)), spec: milk, trans: .8 }]; if (big) return { tools, tint, H: 13.4, r: 4.5, foot: 3.9 };
    const [kx, ky] = { 利口酒: [1.16, .86], 气泡: [.86, .80], 糖浆: [.98, .74] }[g.cat] || [1, 1], K = [kx, ky, kx]; tools[0].at = E.trs(I, I, K);
    const cap = g.cat === '气泡' ? [.80, .66, .36] : g.cat === '糖浆' ? [.62, .36, .16] : ['利口酒', '葡萄酒和清酒', '苦精'].includes(g.cat) ? [.34, .09, .035] : [.035, .035, .036]; tools.push({ m: 'label', at: E.trs(I, [0, Math.PI, 0], K), t: { get tex() { return wallTag(g); } }, spec: .06 }, { m: 'stick', at: E.trs([0, 23.4 * ky, 0], I, [1.45 * kx, 2.5 * ky, 1.45 * kx]), col: cap, spec: .7 }, { m: 'sphere', at: E.trs([0, 25.9 * ky, 0], I, [1.45 * kx, .30, 1.45 * kx]), col: cap, spec: .7 });
    return { tools, tint, H: 26.3 * ky, r: 3.6 * kx, foot: 3.3 * kx };
  }

  /* ================= 推进一格看 ================= */
  const pk = $('pk'); let pi = -1, held = false;
  function peekAt(i) { const it = WALL.at(i); if (!it) return; pi = i; const d = it.d || bottleCard(it.g); kBtns(it); $('kName').textContent = d.zh; $('kEn').textContent = enOf(d); $('kEn').hidden = !enOf(d); const by = d.by && !it.g ? d.team || T`${byZh(d)}的作品¦空格子是调酒师的名字` : ''; $('kBy').textContent = it.g ? d.by : by && d.year ? T`${by}，${d.year} 年¦第一个空格子是“某人的作品”那半句，第二个是年份` : by; $('kBy').hidden = !d.by; $('kLine').textContent = d.line || ''; $('kFacts').textContent = it.g ? d.facts : tastes(d.taste.slice(0, 4)) + SEP + low(abvText(d)); const on = document.activeElement; $('kPrev').disabled = !i; $('kNext').disabled = i >= WALL.items.length - 1; if (pk.open && on && on.disabled) $('kName').focus({ preventScroll: true }); pk.classList.toggle('long', !!it.g); if (!pk.open) { kUnder = dlg.open; pk.showModal(); swapT = performance.now(); kHist(); $('kName').focus({ preventScroll: true }); } kPage(it); kNow(); document.documentElement.classList.add('pk'); WALL.open(i, kPane); dirty = true; SND.tick(); }
  /* ---------- 点开一样原料：下面（电脑上是右边）是长介绍，瓶子旁边摆一杯或者另一瓶，讲到哪换到哪 ---------- */
  let tapOwn = false, cDraw = null; const kRoll = $('kRoll'), kLong = () => pk.classList.contains('long'), kPane = {
    getBoundingClientRect() { const r = $('kInfo').getBoundingClientRect(); return !kLong() || r.left > W * .3 ? r : { left: r.left, top: Math.max(r.top, $('kSheet').getBoundingClientRect().top) }; },
    /* 纸往上推的时候瓶子不缩小，跟着往上走，酒标和杯子一直看得清 */
    get fit() { const r = $('kInfo').getBoundingClientRect(); return kLong() && r.left <= W * .3 ? r.top + $('kGap').offsetHeight : 0; } };
  $('bTap').onclick = e => { const b = e.target.closest('button'); if (!b) return; tapOwn = b.dataset.t === '1'; $('bTap').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); shelfStat(); SND.tick(); };
  const kMineLine = id => { const t = ABOUT.mine(id, openAt()[id], leftOf(id)) || kMore0; $('kMine').textContent = t; $('kMine').hidden = !t; };
  const openAt = () => Object.fromEntries(Object.entries(obj('opened')).filter(x => x[1] > 1e12)); let kUsed = [];
  const kAmt = i => !i ? '' : !Z ? noBr(amt(i)) : amt(i).replace(/（约.*?）$/, '').replace(/ml/g, '毫升').replace(/^(\S+) 甩$/, '甩 $1 下').replace(/^(?=[\d¼½¾]|满|约)/, '放 ').replace('放 约', '放约').replace('放 满', '放满');
  const kUse = (d, id) => { const i = d.items.find(x => x.id === id); return i ? kAmt(i) : d.muddle && MUD[d.muddle[0]] === id ? (Z ? '放 ' : '') + d.muddle[2] : d.garn.includes(id) ? T('当装饰¦写在酒名右边，代替用量') : ''; };
  /* 酒名底下那一句：添上它能多调几杯，或者酒单里几杯用到它 */
  const kCan = () => deck.filter(d => !lack(d).length).length, kMoreSay = (g, n) => { let m = 0; if (own.size && !own.has(g.id)) { const had = kCan(); own.add(g.id); m = kCan() - had; own.delete(g.id); } return m > 0 ? T`照你家现在有的，添上它能多调 ${m} 杯` : n ? T`酒单里有 ${n} 杯用到它` : ''; };
  /* 单子上“放多少”和“家里还差几样”，照现在的重写一遍：刚记了家里有、刚换了单位，都会变 */
  function kRows() { const it = WALL.at(pi); if (it && it.g) for (const li of $('kMore').querySelectorAll('[data-k="tiao"] .uses li')) { const d = find(li.querySelector('[data-d]').dataset.d); if (!d) continue; li.querySelector('.lk').textContent = ABOUT.lack(own.size ? lack(d).length : -1); li.querySelector('span').textContent = kUse(d, it.g.id); } }
  /* 苹果的浏览器不会自己补位：上头的字多了少了，正读着的那一段别跟着跳 */
  const kNeed = g => { const s = kAt && $('kMore').querySelector(`section[data-k="${kAt}"]`), y = s && s.getBoundingClientRect().top; kMore0 = kMoreSay(g, kUsed.length); kMineLine(g.id); kRows(); const n = s ? s.getBoundingClientRect().top - y : 0; if (n) kRoll.scrollTop += n; };
  function kPage(it) {
    sipOff(); dotOff(); const g = it.g, stay = kStay && kRoll.scrollTop > 40 ? kAt : '', was = [...$('kMore').querySelectorAll('.nums i')].map(x => x.style.getPropertyValue('--k')); kStay = false; $('kSay').hidden = $('kMine').hidden = $('kAka').hidden = true; $('kCap').textContent = ''; g ? $('kAka').after($('kBy')) : $('kLine').before($('kBy')); g ? $('kLine').before($('kFacts')) : $('kAka').after($('kFacts')); if (!g) { $('kMore').innerHTML = ''; return; }
    const used = usedIn(g).map(d => { const i = d.items.find(x => x.id === g.id); return { id: d.id, zh: d.zh, by: d.by, mine: d.mine, ml: i ? i.ml * (BIT.has(g.id) && i.ml <= 3 ? .7 : 1) : 0, amt: kUse(d, g.id), say: tastes((d.taste || []).slice(0, 3)), lack: own.size ? lack(d).length : -1 }; }).sort((a, b) => !!a.by - !!b.by || b.ml - a.ml);
    const pal = {}; for (const d of usedIn(g)) for (const x of new Set(d.items.map(i => i.id))) if (x !== g.id && x !== 'water' && ING[x]) pal[x] = (pal[x] || 0) + 1; const best = Object.entries(pal).sort((a, b) => b[1] - a[1])[0]; kMore0 = kMoreSay(g, used.length); kSayOff();
    const by = BOT.has(g.id) ? BOT.DEF[g.id] : null, brand = !!by && !!by.zh && !/^(现榨|自制|新鲜|冷泡|一[只颗]|鲜)/.test(by.zh); kUsed = used; const P = ABOUT.page(g, { flat: dead || !BOT.has(g.id), used, brand, top: used.find(u => !u.mine) || used[0], pal: best && [...best, used.length], opened: openAt()[g.id], left: leftOf(g.id) }), ab = ABOUT.T[g.id]; const like = Z ? brand && (ab && ab.by || by.zh).replace(/^(?=[A-Za-z])/, ' ') : brand && (ab && ab.by || by.en); $('kBy').textContent = [brand && !dead && by.zh !== zh0(g) && (by.abv && Math.abs(by.abv - g.abv) > .4 ? T`瓶子是照着${like}做的，那瓶 ${fmt(by.abv)} 度。¦第一个空格子是牌子和酒名，第二个是酒精度` : T`瓶子是照着${like}做的。¦空格子是牌子和酒名`), by && ab && ab.dots && !dead && T('瓶身上有小圆点，点哪儿讲哪儿。')].filter(Boolean).join(sp); $('kBy').hidden = !$('kBy').textContent;
    kMineLine(g.id); $('kLine').textContent = P.one || (g.cat === '自己加的' ? T('这是你自己加的。') : g.fresh ? used.length ? T('这一样的介绍还没写，先看看拿它调什么。') : T('这一样的介绍还没写，先看看。') : used.length ? T('这一样的介绍还没写，先看看它的数字，和拿它调什么。') : T('这一样的介绍还没写，先看看它的数字。')); $('kFacts').textContent = P.warn; $('kSay').hidden = !P.say; $('kAka').textContent = P.aka; $('kAka').hidden = !P.aka; $('kMore').innerHTML = P.html; kFontHere(ab); kRoll.scrollTop = 0; kAt = kLock = ''; if (!calm.matches) { const l = [...$('kMore').querySelectorAll('.nums i')], to = l.map(x => x.style.getPropertyValue('--k')); l.forEach((x, i) => x.style.setProperty('--k', was[i] || 0)); $('kMore').offsetWidth; requestAnimationFrame(() => l.forEach((x, i) => x.style.setProperty('--k', to[i]))); } sipOn(it, used); dotOn(it); const nx = stay && [...$('kMore').querySelectorAll('.jump button')].find(b => b.dataset.ks.split(' ').includes(stay)); if (nx) kJump(nx.dataset.j, 'instant'); kSpy(); if (pk.open && !pk.contains(document.activeElement)) $('kName').focus({ preventScroll: true });
  }
  /* 网页字体只装了用得到的字，介绍里新冒出来的在这儿补。不补的话，苹果手机上一句话里半截宋体、半截黑体 */
  const kFont = s => { const miss = [...new Set(s)].filter(c => c > ' ' && !sayT.includes(c)).sort().join(''); if (!sayT || !miss || fullF) return; sayT += miss; css('family=Noto+Serif+SC&text=' + encodeURIComponent(miss)); };
  const kFontHere = ab => kFont([...$('kSheet').querySelectorAll('#kLine,#kMore :is(h3,dt,.keys,.where,.trap b,.left label,.uses b)')].map(x => x.textContent).join('') + (ab && ab.dots || []).map(d => d[2]).join(''));
  /* 转屏、展开、合上以后字重新排过，回到刚才读的那一段 */
  let kPos = null, kPT = 0; const kHere = () => { const y = kRoll.getBoundingClientRect().top + 60; let a = null; if (kRoll.scrollTop > 4) for (const x of $('kMore').querySelectorAll('h3,p,li,dt,dd')) { const r = x.getBoundingClientRect(); if (!r.height) continue; if (r.top > y) break; a = [x, (y - r.top) / r.height]; } return { w: kRoll.clientWidth, a }; };
  new ResizeObserver(() => { const p = kPos, w = kRoll.clientWidth; if (!p || !w || p.w === w) return; kPos = null; if (!p.a || !p.a[0].isConnected) return; const r = p.a[0].getBoundingClientRect(); kRoll.scrollTop += r.top + Math.min(p.a[1], 1.4) * r.height - kRoll.getBoundingClientRect().top - 60; }).observe(kRoll);
  let kStay = false, kMore0 = ''; const kJump = (k, how) => { const s = $('kMore').querySelector(`section[data-k="${k}"]`); if (!s) return; kLock = k; kSpy(); kRoll.scrollTo({ top: kRoll.scrollTop + s.getBoundingClientRect().top - kRoll.getBoundingClientRect().top - 40, behavior: how || (calm.matches ? 'instant' : 'smooth') }); };
  let kAt = '', kT = 0, kPick = {}, kOffs = {}, kLock = ''; for (const n of ['wheel', 'touchmove', 'keydown', 'pointerdown']) pk.addEventListener(n, () => { kLock = ''; }, { passive: true, capture: true }); function kSpy() {
    const h = kRoll.clientHeight, base = Math.min(150, h * .3), rest = kRoll.scrollHeight - h - kRoll.scrollTop, top = kRoll.getBoundingClientRect().top + base + Math.max(0, 1 - rest / (h * .6)) * (h - base - 60); let k = ''; if (kRoll.scrollTop > 4) for (const s of $('kMore').querySelectorAll('section')) if (s.getBoundingClientRect().top <= top) k = s.dataset.k; k = kLock || k; if (k === kAt) return; kAt = k;
    const nav = $('kMore').querySelector('.jump'); if (nav) for (const b of nav.children) { const on = b.dataset.ks.split(' ').includes(k); b.setAttribute('aria-pressed', on); if (on) nav.scrollTo({ left: b.offsetLeft - nav.clientWidth / 2 + b.offsetWidth / 2, behavior: calm.matches ? 'instant' : 'smooth' }); }
    clearTimeout(kT); kT = setTimeout(() => { sipTo(kPick[k], kOffs[k]); const it = WALL.at(pi), f = it && it.g && ABOUT.T[it.g.id] && ABOUT.T[it.g.id].face, a = f && f[k]; if (a !== undefined) WALL.turnTo(-a * Math.PI / 180); }, 260);
  }
  const kMark = key => { for (const b of $('kMore').querySelectorAll('[data-s],[data-v],[data-c]')) b.setAttribute('aria-pressed', key === (b.dataset.s ? 's' + b.dataset.s : b.dataset.c ? 'd:' + b.dataset.c : 'b:' + b.dataset.v)); const w = $('kOutWho'), d = key.startsWith('d:') && find(key.slice(2)); if (w && d) w.textContent = T`瓶子旁边这杯是“${d.zh}”。¦空格子是酒名`; };
  kRoll.addEventListener('scroll', () => { kSpy(); noteOff(); clearTimeout(kPT); kPT = setTimeout(() => { kPos = kHere(); }, 120); }, { passive: true });
  /* 手机静音的时候念了也听不见，按钮上总得有个动静 */
  let kSayT = 0; function kSayOff() { clearTimeout(kSayT); $('kSay').textContent = T('听听怎么念¦按钮，念一遍外文原名'); }
  $('kSay').onclick = () => { const it = WALL.at(pi); if (!it || !it.g) return; ABOUT.say(it.g.id); $('kSay').textContent = T('正在念……¦按钮上的字，正念着'); clearTimeout(kSayT); kSayT = setTimeout(kSayOff, 2500); };
  $('kMore').addEventListener('click', e => {
    const b = e.target.closest('button'), it = WALL.at(pi); if (!b || !it) return; const t = b.dataset;
    if (t.j) { kJump(t.j); const h = !e.detail && $('kMore').querySelector(`section[data-k="${t.j}"] h3`); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } } /* 用键盘跳的，光标跟过去，接着按 Tab 就在这一段里 */
    else if (t.d) { if (dead && dlg.open) { kTrail.push({ tab, kind, y: scrollY, ...kLow, s: dlg.scrollTop }); dlg.close(); kUnder = false; } recipe(find(t.d)); }
    else if (t.all) { const l = b.previousElementSibling.querySelectorAll('[hidden]'); l.forEach(x => { x.hidden = false; }); b.remove(); l[0] && l[0].querySelector('button').focus({ preventScroll: true }); }
    else if (t.s) { sipTo(kPick.he = 's' + t.s); SND.tick(); }
    else if (t.v) { const k = b.closest('section').dataset.k; kOffs[k] = ''; sipTo(kPick[k] = 'b:' + t.v); offSay(); SND.tick(); }
    else if (t.c) { kOffs.tiao = ''; sipTo(kPick.tiao = 'd:' + t.c); offSay(); SND.tick(); }
    else if (t.x) { if (!sip) return; sipTo(kPick.tiao, kOffs.tiao = kOffs.tiao ? '' : 'x'); offSay(); SND.tick(); }
    else if (t.sw) { if (!sip) return; sipTo(kPick.huan = 'd:' + t.dr, kOffs.huan = kOffs.huan === t.sw ? '' : t.sw); offSay(); SND.tick(); }
    else if (t.g) goIng(t.g);
    else if (t.w) { if (sip) { sip.key = ''; sipTo('water'); } }
    else if (t.o) { const o = openAt(), id = it.g.id; if (o[id]) delete o[id]; else { own.has(id) && !got(id) ? kFlip(it) : kHave(it); o[id] = Date.now(); } store.set('opened', o); if (!o[id]) kUndo(it); kOpenSay(id); b.textContent = o[id] ? T('记错了，去掉¦按钮，去掉记下的开瓶日期') : T('今天开的，帮我记着¦按钮，记下开瓶日期'); kMineLine(id); SND.tick(); }
  });
  /* 拖一下“瓶里还剩多少”，瓶子里的酒跟着降下去；记在这台设备上，下回打开还是这么多 */
  $('kMore').addEventListener('input', e => { const it = WALL.at(pi); if (e.target.id !== 'kLeft' || !it) return; const k = e.target.value / 100; e.target.style.setProperty('--v', e.target.value + '%'); if (it.body && it.body.tools) it.body.tools[0].lv = BOT.fillAt(it.g.id, k); $('kLeftSay').textContent = ABOUT.left(it.g.id, k, kUsed); it.dirty = true; WALL.poke(); dirty = true; });
  $('kMore').addEventListener('change', e => { const it = WALL.at(pi); if (e.target.id !== 'kLeft' || !it) return; if (e.target.value < 99.5) kHave(it); const l = obj('left'), k = e.target.value / 100; if (k > .995) delete l[it.g.id]; else l[it.g.id] = k; store.set('left', l); if (k > .995) kUndo(it); kNeed(it.g); kTag(it); kBtns(it); SND.tick(); });
  /* 用完了、又有了：柜子上那行字、那盏灯、“现在能调几杯”、“最好在哪天以前喝完”都跟着变 */
  const kTag = it => { const b = $('grid').querySelector(`[data-n="${pi}"]`); it.sub = bSub(it.g); it.off = !got(it.g.id); it.hot = !it.off; if (b) { b.lastElementChild.textContent = it.sub; b.setAttribute('aria-pressed', it.hot); } kOpenSay(it.g.id); WALL.touch(); shelfStat(); dirty = true; };
  const kOpenSay = id => { const e = $('kOpen'), at = openAt()[id]; if (e) e.textContent = at && leftOf(id) > .012 ? ABOUT.opened(ABOUT.T[id], at) : ''; };
  /* “家里有”去掉，就当这瓶没了：开瓶日期、剩多少跟着收起来。手滑点错了马上点回来，还是原来那瓶；用完了的不拿回来，再点就是新买的一瓶 */
  const kGone = {}, kLv = it => { if (!it || !it.g || !it.body || !it.body.tools || !BOT.has(it.g.id)) return; const k = leftOf(it.g.id); it.body.tools[0].lv = k > .995 ? undefined : BOT.fillAt(it.g.id, k); it.dirty = true; WALL.poke(); dirty = true; };
  /* 点一下“家里有”：有就去掉，没有就记上；用完了的那瓶，点一下就是又买了一瓶 */
  function ownFlip(id) { if (own.has(id) && !got(id)) { own.delete(id); kOwn(id); } own.has(id) ? own.delete(id) : own.add(id); { const o = new Set(arr('own')); own.has(id) ? o.add(id) : o.delete(id); store.set('own', [...o]); } kOwn(id); }
  function kOwn(id) {
    kAuto.delete(id); const o = openAt(), l = obj('left'), g = kGone[id]; if (own.has(id)) { delete kGone[id]; if (!g || g[1] < .012) return; if (g[0]) o[id] = g[0]; if (g[1] !== undefined) l[id] = g[1]; } else { if (!o[id] && l[id] === undefined) return; kGone[id] = [o[id], l[id]]; delete o[id]; delete l[id]; }
    store.set('opened', o); store.set('left', l); kLv(WALL.items.find(x => x.g && x.g.id === id)); const it = WALL.at(pi); if (!pk.open || !it || !it.g || it.g.id !== id) return; kMineLine(id); const b = $('kMore').querySelector('[data-o]'), s = $('kLeft'), v = Math.round(leftOf(id) * 100);
    kOpenSay(id); if (b) { b.textContent = o[id] ? T('记错了，去掉¦按钮，去掉记下的开瓶日期') : T('今天开的，帮我记着¦按钮，记下开瓶日期'); } if (s) { s.value = v; s.style.setProperty('--v', v + '%'); $('kLeftSay').textContent = ABOUT.left(id, v / 100, kUsed); }
  }
  function kOwnNone() { for (const k in kGone) delete kGone[k]; kAuto.clear(); store.set('opened', {}); store.set('left', {}); WALL.items.forEach(kLv); }
  /* 记开瓶日期、拖剩多少的时候，顺手记成“家里有”。这两样又都撤了，“家里有”也跟着撤，免得手滑一下柜子里多出一瓶 */
  const kAuto = new Set(), kFlip = it => { flip(it.g.id, $('grid').querySelector(`[data-n="${pi}"]`)); it.kick = 0; kBtns(it); kNeed(it.g); };
  function kHave(it) { const id = it.g.id; if (own.has(id)) return; delete kGone[id]; kFlip(it); kAuto.add(id); }
  function kUndo(it) { const id = it.g.id; if (!kAuto.has(id) || openAt()[id] || leftOf(id) < .995) return; kAuto.delete(id); if (own.has(id)) kFlip(it); }
  /* 手机上往回划、按返回键：一层一层收，别让整个网站退走。首页上每开一层（配方、介绍、配方里又点开的一样），返回记录里就添一格，都在点开的那一下添。
     别等退过一格了再补：苹果的浏览器会跳过没人点、网页自己加的那一格，看配方超过十秒再划两下，整个网站就退走了。
     kTrail 是先收起来、待会儿还要回来的那几层：从配方里点一样原料，看完一关，还是那张配方 */
  let kUp = false, kUnder = false, kBusy = 0, kBT = 0, kThen = '', kNext = false, kMute = false, kFree = false, kSpot = null, kWas = 0; const kTrail = []; /* kWas：开着几层的时候又贴进来一条链接，那几层占着几格。 kSpot：几层一下子全收了，人该回到首页的哪儿。 kFree：打开分享链接自己弹出来的配方，没人点过，不算一层；里头随便点一下就算了。 kUp：网页已经开起来了 */
  const kDeep = () => typeof history.state === 'number' ? history.state : 0, kWant = () => mode !== 'home' ? 0 : kTrail.length + (pk.open ? 1 : 0) + (dlg.open && !kFree ? 1 : 0), kWait = () => kBusy, kBack = n => { kBusy = 1; clearTimeout(kBT); kBT = setTimeout(() => { kBT = setTimeout(() => { const h = kThen; kBusy = 0; kThen = ''; if (h) { history.replaceState('bar', '', '#' + h); route(); } else if (kDeep() > kWant()) history.replaceState(kWant() || null, ''); }, 1000); }, 3000); history.go(-n); }; /* 退出去了就等浏览器说“退到了”；分两段等，是免得手机一卡，钟先响了 */
  function kHist() {
    let a = kDeep(); const w = kWant(); if (kMute || kWait() || a === w) return; if (a > w) return kBack(a - w);
    if (!a && location.hash) history.replaceState(null, '', bare()); history.scrollRestoration = 'manual'; while (a < w) history.pushState(++a, '');
  }
  /* 往回退了：收到只剩 a 层。先收看得见的，还不够就从收起来的里头去掉 */
  function kFold(a) { let n = kWant() - a; for (const x of kUnder ? [pk, dlg] : [dlg, pk]) if (n > 0 && x.open && (x === pk || !kFree)) { x.close(); n--; } if (n > 0) kDrop(Math.max(0, kTrail.length - n)); }
  const kDrop = n => { const cut = kTrail.splice(n); if (!n && cut.length) kSpot = cut[0]; };
  /* 去吧台：先退到只剩一格，再把那一格换成吧台的地址，回来的时候一步就到首页 */
  function kLeave(h) { kDrop(0); const a = kDeep(); if (kWait()) { kThen = h; return; } if (a > 1) { kThen = h; return kBack(a - 1); } if (kSpot) kPut(kSpot); if (a) { history.replaceState('bar', '', '#' + h); route(); } else { location.hash = h; history.replaceState('bar', ''); } }
  if (kDeep()) { history.scrollRestoration = 'auto'; kBack(kDeep()); } /* 开着几层的时候网页重新载入（手机切走一会儿再回来，常这样）：那几层没了，格子也一起退掉，不然往回划一下没反应 */ dlg.showModal = () => { HTMLDialogElement.prototype.showModal.call(dlg); kHist(); }; dlg.addEventListener('close', () => { if (!dlg.open) kFree = false; kHist(); if (pk.open) kRows(); }); dlg.addEventListener('click', e => { if (kFree && e.target !== dlg && !e.target.closest('#dX')) { kFree = false; kHist(); } }, true);
  addEventListener('popstate', () => {
    kWas = 0; if (kWait()) { const h = kThen; kBusy = 0; clearTimeout(kBT); kThen = ''; h ? kLeave(h) : kHist(); } else if (kDeep() < kWant()) { if (location.hash) kWas = kWant(); kFold(kDeep()); } else kHist();
    if (!kDeep()) history.scrollRestoration = 'auto';
  });
  /* 翻到下一瓶，光标还在“右边一格”上，读屏不会自己念新的酒名，这里替它念 */
  let kSeen = false; const kNow = () => { $('kNow').textContent = kSeen ? $('kName').textContent + STOP + $('kLine').textContent : ''; kSeen = pk.open; };
  /* 在配方里碰见不认识的，点名字就去看它。看完一关，底下那几层照原样放回来。
     画不出 3D 的时候，配方（或者酒柜那张单子）就留在介绍底下不收，kLow 记着它是哪张；从介绍里又点开别的配方，才把它收进 kTrail */
  let kLow = null;
  function meet(id, d) {
    const at = { tab, kind, y: scrollY }, it = pk.open && WALL.at(pi); if (dead && !it) { kLow = { r: d, who: id }; cDraw = () => { if (!dlg.open || !$('dCopy')) return; const y = dlg.scrollTop; recipe(find(d.id)); dlg.scrollTop = y; }; return goIng(id); }
    if (it) kTrail.push({ ...at, a: it.key, s: kRoll.scrollTop, w: kRoll.clientWidth, all: !$('kMore').querySelector('[data-all]'), p: kPick, o: kOffs, x: sip && [sip.want, sip.off && sip.off.to], q: WALL.peek.rot }); kTrail.push({ ...at, r: d, who: id, s: dlg.scrollTop }); kNext = true;
    dlg.close(); if (it) pk.close(); if (dead) { goIng(id); kNext = false; return; } if (tab !== 'B') setTab('B'); $('list').scrollIntoView({ behavior: 'instant' }); const c = $('grid').querySelector(`[data-id="${id}"]`); c && c.scrollIntoView({ block: 'center', behavior: 'instant' }); requestAnimationFrame(() => { goIng(id); kNext = false; if (!pk.open && kTrail.length) kAgain(); });
  }
  const kPut = x => { const same = tab === x.tab; kSpot = null; if (kind !== x.kind) { kind = x.kind; same && tab === 'B' && shelfWall(); } setTab(x.tab); scrollTo({ top: x.y, behavior: 'instant' }); };
  function kAgain() {
    const pop = k => kTrail.length && kTrail.at(-1)[k] ? kTrail.pop() : null, r = pop('r'), u = pop('a'), c = !r && pop('c'); kMute = true; kPut(u || r || c || kSpot); if (c) { cabinet(); dlg.scrollTop = c.s; }
    if (u) { const i = WALL.items.findIndex(z => z.key === u.a); if (i >= 0) { peekAt(i); WALL.peek.k = 1; if (kLong()) { const m = $('kMore').querySelector('[data-all]'); if (u.all && m) m.click(); Object.assign(kPick, u.p); Object.assign(kOffs, u.o); offSay(); WALL.turnTo(u.q); kRoll.scrollTop = u.s; kSpy(); if (u.x) { clearTimeout(kT); sipTo(...u.x); } } } }
    /* 光标也回到当初点的那个“配方”上；中间展开、合上过手机，就把它摆到正中 */
    if (u && r) { const q = $('kMore').querySelector(`[data-d="${r.r.id}"].sub`), f = q || !kLong() && $('kRec'); f && f.focus({ preventScroll: true }); if (q && u.w !== kRoll.clientWidth) q.scrollIntoView({ block: 'center', behavior: 'instant' }); }
    if (r && find(r.r.id)) { recipe(find(r.r.id)); dlg.scrollTop = r.s; const b = $('dBody').querySelector(`[data-who="${r.who}"]`); b && b.focus({ preventScroll: true }); }
    kMute = false; kHist();
  }
  /* 跳到另一样原料。现在筛着别的类就先回到“全部” */
  function goIng(id) { let i = WALL.items.findIndex(x => x.g && x.g.id === id); if (i < 0 || dead && !pk.open) { kind = ''; shelfWall(); i = WALL.items.findIndex(x => x.g && x.g.id === id); } if (i >= 0) { const c = !dead && $('grid').querySelector(`[data-n="${i}"]`); c && c.scrollIntoView({ block: 'center', behavior: 'instant' }); peekAt(i); } }
  function tryPour(g) { pk.close(); open('free'); const t0 = performance.now(), f = () => { if (mode !== 'home' && cur && cur.t === 'free') take(g, true); else if (performance.now() - t0 < 3000) requestAnimationFrame(f); }; requestAnimationFrame(f); }

  /* 旁边那一样。杯子里的颜色、清浊、气泡、冰、沉浮，都跟真调的时候一样算。换的时候旧的往右退，新的从右边推进来 */
  const SIP = { 基酒: ['rocks', 45], 利口酒: ['rocks', 45], 葡萄酒和清酒: ['balloon', 100], 苦精: ['rocks', 6], 气泡: ['collins', 190], 果汁: ['rocks', 95], 糖浆: ['rocks', 45], 其他: ['rocks', 60] }, SIP1 = { champagne: ['flute', 120], prosecco: ['flute', 120], absinthe: ['rocks', 30], espresso: ['rocks', 40] };
  /* 从这杯里拿掉它（或者放回去）：杯子、冰、装饰都不动，只换里面的酒，颜色慢慢变过去 */
  const lessOf = (d, id, to) => ({ ...d, items: to === 'x' ? d.items.filter(i => i.id !== id) : d.items.map(i => i.id === id ? { ...i, id: to } : i), foam: id === 'egg' && to === 'x' ? null : d.foam, muddle: id === 'lime' && d.muddle && d.muddle[0] === 'limes' ? null : d.muddle });
  /* 按钮上的字和底下那几条线。拿掉没有、换成什么，每一段各记各的：翻走再翻回来还是那样，字也不会忽然少一截、把正在看的地方顶跑 */
  function offSay() {
    const s = sip; if (!s) return; const zh = s.g.zh;
    for (const b of $('kMore').querySelectorAll('[data-x],[data-sw]')) { const sw = b.dataset.sw, to = sw || 'x', d = find(sw ? b.dataset.dr : (kPick.tiao || '').slice(2)), on = !!d && (sw ? kOffs.huan : kOffs.tiao) === to, out = b.nextElementSibling; b.setAttribute('aria-pressed', on); b.textContent = sw ? on ? T`换回${zh}¦按钮，空格子是原料名` : T`换到${b.dataset.in}里看看¦按钮，空格子是酒名` : on ? T`把${zh}放回去¦按钮，空格子是原料名` : T`把${zh}拿掉，看看差多少¦按钮，空格子是原料名`; const h = on ? sw ? ABOUT.swapped(s.g, ING[to], d, spec(d), spec(lessOf(d, s.g.id, to))) : ABOUT.without(s.g, d, spec(d), spec(lessOf(d, s.g.id, 'x'))) : ''; if (out.innerHTML !== h) out.innerHTML = h; }
  }
  function sipLess(s) {
    const m = s.m, d = m.d, c = CUPS.finished(m.off ? lessOf(d, s.g.id, m.off) : d), a = m.c.liq, b = c.liq; a.c.set(b.c); a.n = b.n; a.parts = { ...b.parts }; a.agit = a.swirl = 0; a.busy = false; a.settle = 90; a.first = false; a.dirty = true; m.v = [a.vol, b.vol, 0]; dump(c); m.c.push[0] = .5; $('kCap').textContent = !m.off ? d.zh : m.off === 'x' ? T`${d.zh}，没放${s.g.zh}¦酒名和原料名，写在瓶子旁边那杯底下的小字` : T`${d.zh}，${s.g.zh}换成${ING[m.off].zh}¦酒名和两样原料，写在瓶子旁边那杯底下的小字`;
  }
  const SEEN = new Set(); let sip = null; const glassOf = (gl, l) => { const c = new E.Cup(gl); c.mudT = 0; for (const [g, ml] of l) { c.liq.pour(g, Math.min(ml, c.g.cap * .82)); if (g.fizz) c.fizz = .8; } c.liq.homogenize(); return c; };
  function sipMake(s, key) {
    const g = s.g, ab = ABOUT.T[g.id], cup = (c, cap, pour) => ({ c, cap, pour, r: c.g.rmax, foot: Math.max(2.2, c.g.Rout(.1)), H: c.g.H + 3 });
    if (key.startsWith('b:')) { const id = key.slice(2), z = BOT.size(id); return { id, tool: { bot: id, g: ING[id], at: null, hi: true }, cap: T`旁边是${ING[id].zh}，点它看介绍¦小字，空格子是原料名`, r: z.r, foot: z.foot || z.r, H: z.H }; }
    if (key === 'water') return g.cat === '苦精' ? cup(glassOf('collins', [[ING.water, 165]]), T`往一杯水里甩几下${g.zh}¦小字，空格子是一种苦精`, 6) : cup(glassOf('collins', [[ING.water, 165]]), T`往一杯水里倒 45 毫升${g.zh}¦小字，空格子是原料名`, 45);
    if (key[0] === 's' && ab && ab.drink && ab.drink[+key.slice(1)][2]) { const w = ab.drink[+key.slice(1)], v = w[2]; return cup(CUPS.finished({ glass: v.glass, how: v.how || 'build', ice: v.ice || 0, big: v.big, crushed: v.crushed, rim: v.rim, nostir: v.nostir, foam: v.foam, garn: v.garn || [], items: v.items.map(([id, ml, tag]) => ({ id, ml, tag })) }), w[0]); }
    if (key.startsWith('d:')) { const d = find(key.slice(2)), m = cup(CUPS.finished(d), d.zh); m.d = d; return m; }
    const [gl, ml] = SIP1[g.id] || SIP[g.cat] || SIP.其他, first = !SEEN.has(g.id) && !calm.matches; SEEN.add(g.id); return cup(glassOf(gl, first ? [] : [[g, ml]]), g.cat === '苦精' ? T('几滴，什么都没加') : T`${ml} 毫升，什么都没加`, first ? ml : 0);
  }
  function sipOff() { if (!sip) return; const s = sip, b = s.it.body; sip = null; clearTimeout(kT); if (b && b.tools) { b.cup = b.cupAt = b.two = b.stream = null; b.bx = 0; b.r = s.z.r; b.H = s.z.H; b.still = false; b.tools.length = 1; b.tools[0].open = 0; b.turn(b.a || 0); s.it.dirty = true; } if (s.m && s.m.c) dump(s.m.c); SND.pour(0, 0); $('kCap').textContent = ''; WALL.poke(); }
  function sipOn(it, used) {
    const g = it.g; sipOff(); if (dead || !BOT.has(g.id)) return; const ab = ABOUT.T[g.id] || {}, top = used.find(u => !u.mine) || used[0], beside = l => { const x = (l || []).find(a => ING[a[0]] && BOT.has(a[0])); return x ? 'b:' + x[0] : 'neat'; }, D0 = (ab.drink || []).findIndex(x => x[2]);
    const auto = $('kMore').querySelector('section[data-k="huan"] [data-v]'); kOffs = {}; kPick = { he: D0 >= 0 ? 's' + D0 : 'neat', tiao: top ? 'd:' + top.id : 'neat', chen: 'water', huan: ab.alt ? beside(ab.alt) : auto ? 'b:' + auto.dataset.v : 'neat', fen: beside(ab.mixup) };
    sip = { it, g, z: BOT.size(g.id), m: null, key: '', want: 'neat', t: 0, ph: 'wait', k: 0 };
  }
  const sipTo = (key, to) => { if (sip) { sip.want = key || 'neat'; sip.off = to ? { key: sip.want, to } : null; kMark(sip.want); } };
  function sipStep(dt) {
    const s = sip; if (!s || !s.it.body || !s.it.body.tools) return; const b = s.it.body, quiet = calm.matches; s.t += dt; if (s.t < 1.05 && !quiet) return; const ease = x => x * x * (3 - 2 * x);
    const put = x => { s.x = x; if (s.m.c) b.cupAt = [x, 1.3]; else s.m.tool.at = E.trs([x, 0, 0], [0, s.m.a || 0, 0]); b.two = [b.bx || 0, s.z.foot || s.z.r, x, s.m.foot, s.m.c ? s.m.c.tint() : BOT.tintOf(s.m.id, ING[s.m.id])]; };
    if (s.ph !== 'out' && s.want !== s.key) { if (s.m) s.m.off = ''; if (s.m) { s.ph = 'out'; s.k = 0; s.x0 = s.x; b.stream = null; SND.pour(0, 0); } else s.ph = 'new'; }
    if (s.ph === 'out') { s.k = quiet ? 1 : Math.min(1, s.k + dt / .24); if (s.m.c) s.m.c.push[0] = -1.2; put(s.x0 + (s.far - s.x0) * s.k * s.k); if (s.k >= 1) s.ph = 'new'; }
    if (s.ph === 'new') {
      if (s.m) { if (s.m.c) dump(s.m.c); b.tools.length = 1; b.cup = null; } else if (!quiet) SND.pop();
      const m = s.m = sipMake(s, s.key = s.want); b.cup = m.c || null; if (m.tool) b.tools[1] = m.tool; s.w = s.z.r * 2 + (m.c ? 1.7 : 2.2) + m.r * 2; s.far = Math.max(s.w, 26); s.x1 = s.w / 2 - m.r; b.tools[0].open = m.c ? 1 : 0; b.H = Math.max(s.z.H, m.H); s.ph = 'in'; s.k = 0; s.ml = 0; s.hold = 0; b.still = false; $('kCap').textContent = m.cap; s.b0 = b.bx || 0; s.r0 = b.r; put(s.far); }
    if (s.ph === 'in') { s.k = quiet ? 1 : Math.min(1, s.k + dt / .5); const e = 1 - Math.pow(1 - s.k, 3), f = ease(s.k); if (s.m.c) s.m.c.push[0] = (1 - s.k) * 1.6; b.bx = s.b0 + (-s.w / 2 + s.z.r - s.b0) * f; b.r = s.r0 + (s.w / 2 - s.r0) * f; b.turn(b.a || 0); put(s.far + (s.x1 - s.far) * e); if (s.k >= 1) { s.ph = 'set'; if (!quiet) SND.clink(.25, 1); } }
    else if (s.ph === 'set' && s.m.pour && s.ml < s.m.pour && (s.hold += dt) > (s.key === 'water' ? .45 : .12)) { const L = s.m.c.liq, q = quiet ? s.m.pour - s.ml : Math.min(s.m.pour - s.ml, Math.max(30, s.m.pour / 2.2) * dt), o = optics(s.g); L.pour(s.g, q, true); s.ml += q; if (s.g.fizz) s.m.c.fizz = .8; b.stream = s.ml < s.m.pour ? { cup: s.m.c, from: [s.x, b.H + 14, 1.3], to: [s.x, L.level, 1.6], cut: [0, 1], r: .16, sig: o.slice(1, 5), alb: o[4] > 0 ? [5, 6, 7].map(k => o[k] / o[4]) : [1, 1, 1] } : null; SND.pour(b.stream ? .55 : 0, s.ml / s.m.pour); if (quiet) s.m.c.settle(150); s.rest = 0; }
    if (s.ph === 'set' && s.m.d) { const m = s.m; const to = s.off && s.off.key === s.key ? s.off.to : ''; if (to !== (m.off || '')) { m.off = to; sipLess(s); s.rest = 0; b.still = false; } if (m.v) { const v = m.v; v[2] = quiet ? 1 : Math.min(1, v[2] + dt / .7); m.c.liq.vol = v[0] + (v[1] - v[0]) * ease(v[2]); m.c.liq.dirty = true; if (v[2] >= 1) { m.v = null; if (quiet) m.c.settle(90); } s.rest = 0; } }
    /* 静下来以后别再每帧重画，省电；有气泡的一直冒 */
    if (s.ph === 'set' && !b.stream) { s.rest = (s.rest || 0) + dt; b.still = s.rest > (s.m.pour ? 9 : 2.6) && !(s.m.c && s.m.c.fizz); } else { s.rest = 0; b.still = false; }
    if (!b.still) { s.it.dirty = true; WALL.poke(); dirty = true; }
  }

  /* 瓶身上的小圆点：点哪讲哪，瓶子自己转过去。[离瓶底几厘米, 转到几度, 标题, 一两句话] */
  let dots = []; const noteOff = () => { $('kNote').hidden = true; $('kCap').classList.remove('off'); dots.forEach(d => d.el.setAttribute('aria-expanded', false)); };
  function dotOff() { dots = []; $('kDots').innerHTML = ''; $('kNote').hidden = true; $('kCap').classList.remove('off'); }
  function dotOn(it) {
    const ab = ABOUT.T[it.g.id]; if (dead || !ab || !ab.dots || !BOT.has(it.g.id)) return; const body = BOT.DEF[it.g.id].body, rAt = y => { let a = body[0]; for (const p of body) { if (p[0] > y) { const k = (y - a[0]) / Math.max(1e-3, p[0] - a[0]); return a[1] + (p[1] - a[1]) * k; } a = p; } return a[1]; };
    dots = ab.dots.map(([y, th, t, x]) => { const el = document.createElement('button'); el.type = 'button'; el.setAttribute('aria-label', t); el.setAttribute('aria-expanded', false); const me = { y, th: th * Math.PI / 180, r: rAt(y), el, p: null, ok: false, tap() { const on = el.getAttribute('aria-expanded') === 'true'; noteOff(); if (on) return; el.setAttribute('aria-expanded', true); $('kNote').innerHTML = `<b>${esc(t)}</b><p>${esc(x)}</p>`; $('kNote').hidden = false; $('kNote').style.maxWidth = ''; if ($('kNote').offsetHeight > innerHeight - 28) $('kNote').style.maxWidth = '62vw'; $('kCap').classList.add('off'); WALL.turnTo(-th * Math.PI / 180 * .82); SND.tick(); dirty = true; } }; el.onclick = () => me.tap(); el.onfocus = () => { if (!me.ok) { WALL.turnTo(-me.th * .82); dirty = true; } }; $('kDots').append(el); return me; });
  }
  /* 每一帧把小圆点贴回瓶子上，转到背面的藏起来 */
  function dotStep() {
    if (!dots.length) return; const it = WALL.at(pi), b = it && it.body, ready = b && WALL.peek.k > .9, top = kPane.getBoundingClientRect(), wide = top.left > W * .3; let on = null;
    for (const d of dots) { const a = d.th + (b && b.a || 0), z = Math.cos(a) * d.r, p = ready && WALL.spot((b.bx || 0) + Math.sin(a) * d.r, d.y, z); d.p = p; d.ok = !!p && Math.cos(a) > .25 && p[1] > (wide ? 24 : 58) && (wide || p[1] < top.top - 14); }
    const see = dots.filter(d => d.ok).sort((a, b) => a.p[1] - b.p[1]); for (let n = 0; n < 3; n++) for (let i = 1; i < see.length; i++) { const u = see[i - 1].p, v = see[i].p, dx = v[0] - u[0], gap = Math.sqrt(Math.max(0, 900 - dx * dx)) - (v[1] - u[1]); if (gap > 0) { u[1] -= gap / 2; v[1] += gap / 2; } }
    for (const d of dots) { const p = d.p, ok = d.ok; d.el.style.opacity = ok ? 1 : 0; if (p) d.el.style.transform = `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`; if (d.el.getAttribute('aria-expanded') === 'true') on = ok ? p : 0; }
    const n = $('kNote'); if (n.hidden) return; if (!on) { if (on === 0) n.style.opacity = 0; return; } const w = n.offsetWidth, h = n.offsetHeight, mx = wide ? top.left : W, end = (wide ? H : top.top) - h - 10, side = on[0] + 20 + w < mx - 10 ? on[0] + 20 : on[0] - 20 - w > 10 ? on[0] - 20 - w : 0, x = side || Math.max(10, Math.min(on[0] - w / 2, mx - w - 10)), y = side ? on[1] - h / 2 : on[1] - h - 22 > 14 ? on[1] - h - 22 : on[1] + 22; n.style.opacity = 1; n.style.transform = `translate(${x.toFixed(1)}px,${Math.max(14, Math.min(y, end)).toFixed(1)}px)`;
  }
  /* 手机上：在瓶子上横着划是转瓶子，竖着划是翻介绍；点一下旁边那瓶就去看它 */
  const kDot = (x, y) => { const l = dots.filter(d => d.ok).map(d => [Math.hypot(d.p[0] - x, d.p[1] - y), d]).sort((a, b) => a[0] - b[0])[0]; return l && l[0] < 24 ? l[1] : null; };
  $('kStage').addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && !e.buttons) $('kStage').style.cursor = kDot(e.clientX, e.clientY) ? 'pointer' : ''; }); $('kStage').addEventListener('mousedown', e => e.preventDefault()); /* 在瓶子上按一下，光标别丢，翻页键接着管用 */
  const kTap = (x, y) => { const hit = kDot(x, y); if (hit) return hit.tap(); noteOff(); if (!sip || !sip.m || !sip.m.id || sip.ph !== 'set') return; const a = WALL.spot(sip.x - sip.m.r - .8, 0, 0), b = WALL.spot(sip.x + sip.m.r + .8, sip.m.H, 0); if (a && b && x > a[0] && x < b[0] && y > b[1] && y < a[1] + 12) goIng(sip.m.id); };
  { const g = $('kGap'); let l = null, x0 = 0, y0 = 0; g.addEventListener('pointerdown', e => { if (e.button) return; try { g.setPointerCapture(e.pointerId); } catch { } l = x0 = e.clientX; y0 = e.clientY; }); g.addEventListener('pointermove', e => { if (l === null) return; WALL.spin((e.clientX - l) * .011); l = e.clientX; dirty = true; }); g.addEventListener('pointerup', e => { if (l !== null && Math.hypot(e.clientX - x0, e.clientY - y0) < 7) kTap(e.clientX, e.clientY); l = null; }); g.addEventListener('pointercancel', () => { l = null; }); }
  /* 样子里专用：先写好的几样，摆在酒柜最上面 */
  { const l = Object.keys(ABOUT.T).filter(id => ING[id]); if (l.length) { const p = document.createElement('p'); p.id = 'yang'; p.innerHTML = T`先写好这 ${l.length} 样，点名字直接看：¦后头跟着几个原料名` + l.map(id => `<button type="button" data-id="${id}">${esc(ING[id].zh)}</button>`).join(''); p.onclick = e => { const b = e.target.closest('button'); if (b) goIng(b.dataset.id); }; $('forB').prepend(p); } }

  /* 瓶子拿近了看：是哪款酒、多少度、没有的话换什么、几杯用得到 */
  const usedIn = g => deck.filter(d => g.fresh ? d.muddle && d.muddle[0] === g.id || d.garn.includes(g.id) : d.items.some(i => i.id === g.id) || !!d.muddle && MUD[d.muddle[0]] === g.id);
  function bottleCard(g) { const b = BOT.has(g.id) && BOT.DEF[g.id], n = usedIn(g).length; return { zh: g.zh, en: bEn(g), by: b && Z ? b.zh : '', line: !g.sub ? '' : /^(自己做|家里|可以不放)/.test(g.sub0 || g.sub) ? noSub(g) : T`家里没有的话，可以换成：${subOf(g)}¦空格子是拿什么顶替`, facts: [g.abv >= .5 ? T`约 ${fmt(g.abv)} 度¦酒精度` : T('无酒精'), n && T`${n} 杯酒用到它`].filter(Boolean).join(SEP) }; }
  const kBtns = it => { const g = it.g; $('kGo').textContent = g ? own.has(g.id) ? got(g.id) ? T('家里有了¦按钮，已经记上了，再点就去掉') : T('又买了一瓶¦按钮，用完了的这样又有了') : T('我家有这样¦按钮，记成家里有') : T('上手调这杯'); $('kGo').classList.toggle('has', !!g && got(g.id)); $('kRec').textContent = g ? T('倒一杯试试') : T('看配方'); $('kRec').hidden = !!g && (!!g.fresh || dead); };
  const step_ = n => { const i = pi + n; if (WALL.at(i)) { kStay = true; peekAt(i); } };
  pk.addEventListener('close', () => { if (pk.open) return; sipOff(); dotOff(); kSeen = false; kNow(); if (mode !== 'home') { kTrail.length = 0; kSpot = null; } kHist(); if (dead) { list(); cDraw && cDraw(); } document.documentElement.classList.remove('pk'); const more = kTrail.length || kSpot; WALL.close(mode !== 'home' || !!more); dirty = true; if (more) return kNext || kAgain(); const b = $('grid').querySelector(`[data-n="${pi}"]`); if (b && mode === 'home' && !dead) { b.focus({ preventScroll: true }); const r = b.getBoundingClientRect(); if (r.bottom < 40 || r.top > innerHeight - 40) b.scrollIntoView({ block: 'center', behavior: 'instant' }); } });
  $('kX').onclick = () => { pk.close(); swapT = performance.now(); }; $('kPrev').onclick = () => step_(-1); $('kNext').onclick = () => step_(1); $('kGo').onclick = () => { const it = WALL.at(pi); if (it.d) return open('mix-' + it.d.id); flip(it.g.id, $('grid').querySelector(`[data-n="${pi}"]`)); kBtns(it); kNeed(it.g); }; $('kRec').onclick = () => { const it = WALL.at(pi); if (it.d) return recipe(it.d); tryPour(it.g); };
  pk.addEventListener('keydown', e => { if (e.target.id === 'kLeft' || e.metaKey || e.ctrlKey || e.altKey) return; if (e.key === 'ArrowRight') step_(1); else if (e.key === 'ArrowLeft') step_(-1); else return; e.preventDefault(); }); pk.addEventListener('wheel', e => { if (e.ctrlKey || e.target.closest('#kInfo')) return; e.preventDefault(); if (kLong()) kRoll.scrollTop += e.deltaY * (e.deltaMode ? 24 : 1); }, { passive: false });
  { const st = $('kStage'); let q = null; st.addEventListener('pointerdown', e => { if (e.button) return; q = { x: e.clientX, y: e.clientY, id: e.pointerId, t: e.timeStamp, s: kLong() && kPane.fit ? kRoll.scrollTop : -1 }; try { st.setPointerCapture(e.pointerId); } catch { } }); st.addEventListener('pointermove', e => { if (q && q.id === e.pointerId) { const x = e.clientX - q.x, it = WALL.at(pi); if (q.s >= 0 && (q.v || Math.abs(e.clientY - q.y) > Math.abs(x) + 6)) { q.v = 1; kRoll.scrollTop = q.s - (e.clientY - q.y); } else if (it && it.body && it.body.turn) { WALL.spin((e.clientX - (q.lx ?? q.x)) * .011); q.lx = e.clientX; WALL.orbit(0, -(e.clientY - q.y) * .9); } else WALL.orbit(-x * 1.3, -(e.clientY - q.y) * .9); if (it && it.body && it.body.cup) it.body.cup.push[0] += clamp(e.movementX * .03, -.6, .6); dirty = true; } else if (!q && e.pointerType === 'mouse') { WALL.orbit((e.clientX - W * .35) * .30, (e.clientY - H * .5) * .16); dirty = true; } });
    const up = e => { if (!q || q.id !== e.pointerId) return; const x = e.clientX - q.x, y = e.clientY - q.y, it = WALL.at(pi), was = q, far = !(it && it.body && it.body.turn) && (Math.abs(x) > Math.min(110, W * .22) || Math.abs(x) > 36 && e.timeStamp - q.t < 260); q = null; WALL.orbit(0, 0); dirty = true; if (e.type === 'pointerup') { if (kLong() && Math.hypot(x, y) < 7) kTap(e.clientX, e.clientY); else if (far && Math.abs(x) > Math.abs(y)) step_(x < 0 ? 1 : -1); else if (y > 90 && Math.abs(y) > Math.abs(x) && was.s < 9) pk.close(); } }; for (const n of ['pointerup', 'pointercancel']) st.addEventListener(n, up); }

  $('fTaste').onclick = e => { const b = e.target.closest('button'); if (!b) return; const t = b.dataset.t, x = $('fTaste').scrollLeft; F.taste.has(t) ? F.taste.delete(t) : F.taste.add(t); list(); $('fTaste').scrollLeft = x; $('fTaste').querySelector(`[data-t="${t}"]`).focus({ preventScroll: true }); }; $('fBase').onclick = e => { const b = e.target.closest('button'); if (!b) return; const x = $('fBase').scrollLeft; if (b.dataset.o) { if (!own.size) return cabinet(1); F.own = !F.own; } else F.base = F.base === b.dataset.b ? '' : b.dataset.b; list(); $('fBase').scrollLeft = x; const f = $('fBase').querySelector(b.dataset.o ? '[data-o]' : `[data-b="${b.dataset.b}"]`); f && f.focus({ preventScroll: true }); };
  /* 拼音还没选定汉字时先不搜 */
  { const go = () => { F.q = $('q').value; list(); }; $('q').oninput = e => { if (!e.isComposing) go(); }; $('q').addEventListener('compositionend', go); $('q').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) e.target.blur(); }); }
  $('wPaste').onclick = importer; $('write').onclick = () => compose_(); $('grid').onclick = e => { const b = e.target.closest('.card'); if (!b) return; if (held) { held = false; if (e.detail) return; } if (dead) return recipe(find(b.dataset.id)); tab === 'B' && tapOwn ? flip(b.dataset.id, b) : peekAt(+b.dataset.n); };
  { let t = 0, x = 0, y = 0; const g = $('grid'), stop = () => { clearTimeout(t); t = 0; }, near = b => { stop(); held = true; buzz(12); if (!tapOwn) return flip(b.dataset.id, b); pk.classList.add('press'); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => pk.classList.remove('press'), { once: true }); peekAt(+b.dataset.n); };
    g.addEventListener('pointerdown', e => { held = false; const b = e.target.closest('.card'); if (!b || dead || tab !== 'B' || e.button) return; x = e.clientX; y = e.clientY; stop(); t = setTimeout(() => near(b), 450); });
    g.addEventListener('pointermove', e => { if (t && Math.hypot(e.clientX - x, e.clientY - y) > 9) stop(); }); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) g.addEventListener(n, stop); addEventListener('scroll', stop, { passive: true });
    g.addEventListener('contextmenu', e => { const b = e.target.closest('.card'); if (!b || dead || tab !== 'B') return; e.preventDefault(); if (e.pointerType !== 'touch' && !pk.open) near(b); }); g.addEventListener('keydown', e => { const b = e.target.closest('.card'); if (b && e.key === 'Enter' && e.shiftKey && tab === 'B' && !dead) { e.preventDefault(); tapOwn ? peekAt(+b.dataset.n) : flip(b.dataset.id, b); } }); }
  addEventListener('claude:export', e => e.detail.setRows('#grid', deck.map(d => ({ [T('酒名¦导出表格的表头')]: d.zh, ...(Z ? { [T('英文¦导出表格的表头，写着外文名的一列')]: d.en } : {}), [T('口味¦导出表格的表头')]: Z ? d.taste.join(' ') : tastes(d.taste), [T('杯子¦导出表格的表头')]: E.G[d.glass].zh, [T('配方¦导出表格的表头')]: lines(d).join(COMMA), [T('做法¦导出表格的表头')]: stepText(d).join(Z ? '；' : '. ') }))));

  /* ================= 换语言 ================= */
  for (const x of document.querySelectorAll('.yu select')) x.value = YU.lang; for (const a of document.querySelectorAll('a[data-yu]')) a.dataset.yu === YU.lang ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); if (!Z) $('goWine').href = 'hong/' + YU.page();

  /* ================= 声音按钮 ================= */
  const snds = document.querySelectorAll('.snd'), setSnd = v => { SND.toggle(v); store.set('snd', v); snds.forEach(b => b.setAttribute('aria-pressed', v)); }; if (store.get('snd', true) === false) { SND.toggle(false); snds.forEach(b => b.setAttribute('aria-pressed', false)); } snds.forEach(b => b.onclick = () => { setSnd(!SND.want); SND.tick(); }); for (const n of ['click', 'keydown']) addEventListener(n, () => SND.unlock(), { passive: true });
  E.onHit = (v, k, p) => { if (mode === 'home') return; if (k === 'splash') { SND.splash(.7); buzz(12); if (cur) E.splash(vessel(), 7, vessel().pos[0] + p[0], p[2], dropCol(vessel()), .9); } else SND.clink(clamp(v / 160, .05, .9), k === 'glass'); };

  /* ================= 主循环 ================= */
  let last = 0, raf = 0, hid = false, needSize = false, quiet = 0, drawn = false, shownT = 1e9;
  /* 画面里有没有东西在动。没有就不重画，省电，手机也不发烫 */
  let busyT = 0; const stir_ = () => { busyT = performance.now() + 1500; dirty = true; };
  const rest = () => performance.now() > busyT && (!cur || !holding && !autoOn && !cur.end && !cur.drag && !SH.drag && !E.stream && !(cur.flow > 0) && B.m < .02 && Math.abs(tilt - Math.round(tilt)) < .002 && Math.abs(SH.vx) + Math.abs(SH.vy) < .05 && !(cur.t === 'shake' && !(cur.cap >= 1)) && E.time - (cur.hit ?? -9) > .5 && E.time - (cur.drip ?? -9) > .3);
  const still = () => dlg.open || ((mode === 'home' ? Math.abs(vPrev) < .001 && !peek : rest() && Math.abs(want.hv - view.hv) < .02 && Math.abs(want.base - view.base) + Math.abs(want.cx - view.cx) < .001) && !E.pts.length && E.cups.every(c => c.frozen || c.calm && c.fizz < .02 && !c.liq.agit && !c.liq.swirl && !c.liq.busy && !c.liq.settle && c.rip[2] < .002));
  function frame(t) {
    raf = requestAnimationFrame(frame); if (needSize) { needSize = false; onSize(); } const ms = t - last, dt = clamp(ms / 1000, 0, .05); last = t; if (E.gl.isContextLost()) return;
    if (!E.ready) { try { if (E.compiled()) { warm(); cv.style.opacity = 1; } } catch (e) { console.error(e); live = false; cancelAnimationFrame(raf); noGL(); } if (geo.dirty && mode !== 'home' && cur) compose(vessel().g, true); return; }
    const home = mode === 'home', hh = geo.hero || H, heroOn = !home || scrollY <= hh + 44 && WALL.peek.k < .6, wallOn = home && WALL.visible(); coverd = home && !heroOn;
    if (home) { const lt = Math.round(clamp($('list').getBoundingClientRect().top, 0, H)); if (lt + H * 1e4 !== clipH) { clipH = lt + H * 1e4; const h = $('hero'), t = h.clientHeight; h.style.clipPath = lt < t ? `inset(0 0 ${t - lt}px 0)` : ''; } }
    if (home && (coverd && !wallOn) !== hid) { hid = !hid; cv.style.visibility = hid ? 'hidden' : ''; } if (home && hid && !dirty) { quiet = 0; drawn = false; return; }
    if (pk.open) sipStep(dt); const busy = wallOn && WALL.update(dt); if (pk.open) dotStep(); if (home) { if (heroOn) homeFrame(dt); } else { barFrame(dt); if (cur && cur.t === 'free') stat(); }
    if (!dirty && !busy && (!heroOn || still())) { if (quiet++ > 30) { drawn = false; return; } } else quiet = 0; if (drawn && !dlg.open) watchPace(ms); // 只拿真正画过的帧来判断快慢
    if (heroOn) E.step(dt); else E.time += dt; if (wallOn) WALL.prep(); if (heroOn) E.render(); if (wallOn) WALL.draw(heroOn); dirty = false; drawn = true; if (!shown) { shown = true; shownT = t; document.body.classList.add('ready'); if (home && !act && !calm.matches && !store.get('peek', 0)) { peek = 2.3; store.set('peek', 1); } }
  }
  /* 趁空把后面的杯子一只一只先调好，滑到格子柜时就不用等 */
  let clipH = -1, shown = false; function warm() { const o = [act + 1, act - 1, act + 2, ...deck.keys()].filter(i => deck[i]); const f = () => { const i = o.shift(); if (i === undefined) return; const d = deck[i]; if (!d || d._cup) return f(); if (mode !== 'home' || Math.abs(vPrev) > .01) { o.unshift(i); return setTimeout(f, 400); } cupOf(d); setTimeout(f, 90); }; setTimeout(f, 200); }
  let live = false; const start = () => { if (!live) return; cancelAnimationFrame(raf); last = performance.now(); pace.skip = 20; dirty = true; raf = requestAnimationFrame(frame); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(raf); hold(false); SND.pause(); } else { start(); SND.resume(); if (mode !== 'home') wake(true); if (live && E.gl.isContextLost()) watchLost(); } });
  /* 画面断了三秒还没自己恢复，就请用户点一下刷新 */
  let lostT; const watchLost = () => { clearTimeout(lostT); lostT = setTimeout(() => { if (document.hidden || !E.gl.isContextLost() || $('lost')) return; const b = document.createElement('button'); b.id = 'lost'; b.className = 'main'; b.type = 'button'; b.textContent = T('画面断了，点这里刷新'); b.onclick = () => location.reload(); document.body.append(b); }, 3000); };
  let rT; const onSize = () => {
    const w = cv.clientWidth, was = W; size(); if (w !== was || !WALL.L.h) WALL.layout(); WALL.peek.on && WALL.aim(); pageW = 0; geo.note = 0; pace.skip = 40;
    if (w !== was && mode === 'home') { const i = Math.max(0, act), f = () => { pageW = 0; strip.scrollLeft = i * pw(); }; f(); clearTimeout(rT); rT = setTimeout(f, 200); }
  }; new ResizeObserver(() => { needSize = true; if (!live) onSize(); }).observe(cv); // 留到下一帧开头再改尺寸，改完马上重画，不会闪黑

  /* 画不出 3D：酒谱、配方、酒柜照常能用 */
  function noGL() {
    dead = true; document.body.classList.add('no3d'); const f = document.createElement('div'); f.id = 'fail'; f.textContent = T('这个浏览器画不出 3D 杯子，酒谱和配方还能照常看。换新版 Safari 或 Chrome 就能上手调。'); $('hero').append(f);
    if (mode !== 'home') { history.replaceState(null, '', bare()); leave(); } list(); setActive(Math.max(0, act));
  }
  /* 网页字体只取用得到的那几百个字，一次请求，几十 KB。取不到就用系统自带的宋体和楷体。
     自己写的酒名可能有生僻字，那时才去取整套 */
  let sayT = '', fullF = 0; const css = q => new Promise(r => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?' + q + '&display=swap'; l.onload = () => r(1); l.onerror = () => r(0); document.head.append(l); });
  const relabel = () => { LAB.forEach(L => E.freeType(L.tex)); LAB.clear(); TAG.forEach(L => E.freeType(L.tex)); TAG.clear(); WALL.relabel(); geo.dirty = dirty = true; geo.note = 0; };
  function moreFont(s) { if (!sayT || fullF || [...s].every(c => c < '\u3400' || sayT.includes(c))) return; fullF = 1; css('family=Noto+Serif+SC').then(() => document.fonts.load('40px "Noto Serif SC"', s)).then(relabel).catch(() => { }); }
  function fonts() {
    /* 外文页：标题用 Instrument Serif，手写批注用 Caveat，中文的一个字也不取（sayT 空着，后面补字的那几处自己就停了） */
    if (!Z) { Promise.all([css('family=Instrument+Serif:ital@0;1'), css('family=Caveat')]).then(() => Promise.all([document.fonts.load('40px "Instrument Serif"', 'A'), document.fonts.load('italic 40px "Instrument Serif"', 'A'), document.fonts.load('24px "Caveat"', 'A')])).then(() => relabel()).catch(() => { }); return; }
    const uniq = s => [...new Set(s.replace(/\s/g, ''))].sort().join(''), han = f => String(f).replace(/¦[^'`]*/g, '').replace(/[^\u3400-\u9fff]/g, ''); /* ¦ 后头是写给译者看的，不上屏 */
    const say = uniq(DRINKS.map(d => d.zh + d.garn.map(g => GARN[g]).join('') + (d.muddle ? d.muddle[1] : '') + (d.rim || '')).join('') + Object.values(ING).map(g => g.zh).join('') + Object.values(E.G).map(g => g.zh).join('') + CATS.join('') + Object.values(MASTERS).map(m => m.zh).join('') + '大师' + han(verdict) + '摇壶调酒杯搅拌机杯子' + Object.values(TXT).map(han).join('') + '自己加的“”' + '满上今晚天，调一杯。全部酒单自由好了示范倒甩滴加碎冰放块大往里搅拌摇打成沙滤进子捣压蘸边怎么做我的柜写份配方改给这起个名字原料粘贴分享码链接不完整选瓶按住海报0123456789'), hand = uniq(han(NOTE) + '，让它自己沉下去贴着勺背铺上去摇出一层细泡沫倒慢一点，留住气泡糖浆重会先底现挤的最好冰过更喝手稳看刻度线点就够大块化得放足酒才不淡杯壁转留在外面闻到香味停把汁水压出来咸口酸后笔气完');
    sayT = say; Promise.all([css('family=Noto+Serif+SC&text=' + encodeURIComponent(say)), css('family=Instrument+Serif:ital@1'), css('family=Long+Cang&text=' + encodeURIComponent(hand)), [...mine.map(d => d.zh), ...customList.map(c => c.zh)].some(s => [...s].some(c => c >= '\u3400' && !say.includes(c))) ? css('family=Noto+Serif+SC') : 0])
      .then(() => Promise.all([document.fonts.load('40px "Noto Serif SC"', '满上'), document.fonts.load('italic 40px "Instrument Serif"', 'A')])).then(() => relabel()).catch(() => { });
  }
  function boot() {
    size(); BOT.wake = id => { for (const i of WALL.items) if (i.g && (!id || i.g.id === id)) i.dirty = true; WALL.touch(); dirty = true; }; WALL.init({ W: () => W, H: () => H, q: base, bw: () => E.gl.drawingBufferWidth, calm: () => calm.matches, paused: () => dlg.open, budget: () => (touch ? [4, 3, 2, 1, 1] : [7, 5, 3, 2, 1])[level] }); fillStrip(); let ok = false; try { ok = E.setup(cv); } catch (e) { console.error(e); } live = ok; size(); if (ok) list();
    if (!ok) { noGL(); route(); kUp = true; return; }
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); cancelAnimationFrame(raf); SND.pour(0, 0); watchLost(); }); cv.addEventListener('webglcontextrestored', () => { clearTimeout(lostT); $('lost') && $('lost').remove(); E.lost(); LAB.clear(); TAG.clear(); WALL.lost(); for (const d of [...deck, FREE]) if (d._cup) d._cup.ltex = null; for (const x of WALL.items) if (x.body && x.body.cup) x.body.cup.ltex = null; for (const c of [work, serve, ...undo.map(u => u.cup), ...(kept ? [kept.serve, ...kept.undo.map(u => u.cup)] : [])]) if (c) c.ltex = null; E.setup(cv); start(); });
    fonts();
    route(); kUp = true; if (mode === 'home') setActive(Math.round(at)); start();
  }
  Object.assign(APP, { encode, decode, stepsOf, spec, find, pace, view, hold, nearest, vec });
  for (const [k, f] of Object.entries({ cur: () => cur, serve: () => serve, work: () => work, log: () => log, level: () => level, mode: () => mode })) Object.defineProperty(APP, k, { get: f });
  boot();
})();

(() => {
  const $ = id => document.getElementById(id), { ING, DRINKS, TASTES, BASES, GARN, HOW, CATS, ALIAS, FRESH, MASTERS } = DATA, { finished, garnish, MUDDLE, iceSize, FOAM, ingOf, iceOptics, rimC, tint } = CUPS;
  const clamp = (x, a, b) => x < a ? a : x > b ? b : x, mix = (a, b, f) => a + (b - a) * f, esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), fmt = n => String(Math.round(n * 10) / 10);
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('ms.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('ms.' + k, JSON.stringify(v)); } catch { } } };
  const calm = matchMedia('(prefers-reduced-motion:reduce)'), touch = matchMedia('(pointer:coarse)').matches;
  const APP = window.APP = { custom: {} };
  const arr = k => { const v = store.get(k, []); return Array.isArray(v) ? v.filter(Boolean) : []; }, customList = arr('ing'), mine = arr('mine'); let own = new Set(arr('own')), unit = store.get('unit', 'ml');
  const addCustom = c => { APP.custom[c.id] = { ...c, cat: '自己加的', sugar: c.sugar || 0, acid: c.acid || 0, bitter: 0, density: c.abv > 30 ? .95 : 1.03, look: c.look || 'tinted', fizz: 0 }; }; customList.forEach(addCustom);
  const allIng = () => [...Object.values(ING), ...Object.values(APP.custom)], ing = id => ING[id] || APP.custom[id] || { ...ING.soda, id, zh: '没找到的原料' };
  const buzz = n => { try { const u = navigator.userActivation; navigator.vibrate && (!u || u.hasBeenActive) && navigator.vibrate(n); } catch { } };

  /* ---------- 颜色 ---------- */
  const hex = c => '#' + c.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join(''), rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const dropCol = c => c.tint().map(x => x * .8 + .16); // 溅起来的水花，颜色跟着杯里的酒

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
  const abvText = d => { const s = spec(d); return s.abv < .5 ? '无酒精' : `约 ${Math.round(s.abv)} 度`; }, quarter = x => { const q = Math.max(.25, Math.round(x * 4) / 4), w = Math.floor(q); return `${w || ''}${['', '¼', '½', '¾'][Math.round((q - w) * 4)]}`; };
  const BIT = new Set(['bitters', 'obitters', 'peychaud', 'cbitters', 'gbitters', 'zgarden']); /* 苦精一类，按“甩”算 */
  const amt = i => i.say || amount(i.ml, i.about, i.id), amount = (ml, about, id) => { const p = about ? '约 ' : ''; if (BIT.has(id) && ml <= 3) return `${Math.max(1, Math.round(ml))} 甩（约 ${fmt(ml)} ml）`; return unit === 'oz' ? ml < 6 ? `${p}${quarter(ml / 5)} 吧勺` : `${p}${quarter(ml / 30)} oz` : `${p}${fmt(ml)} ml`; };

  /* ---------- 画布与自适应清晰度 ---------- */
  const geo = { dirty: true }, cv = $('gl'); let W = 1, H = 1, level = 0, dirty = true, alive = true; const LV = [1, .82, .66, .52, .42];
  const base = () => { const cap = Math.sqrt((touch ? 2.4e6 : 3.6e6) / (W * H)); return Math.min(devicePixelRatio || 1, 2, Math.max(1, cap)); };
  function size() { W = cv.clientWidth || innerWidth; H = cv.clientHeight || innerHeight; E.lod = LV[level]; E.resize(W, H, base() * LV[level]); dirty = geo.dirty = true; }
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
  const narrow = () => W < 560 || W / H < 1.2, ease = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  const view = { hv: 34, cx: 0, base: -.4, mid: 8 }, want = { ...view }; let mode = 'home';
  { const ro = new ResizeObserver(() => { geo.dirty = dirty = true; }); for (const i of ['info', 'panel', 'free', 'result', 'hero', 'bar']) ro.observe($(i)); }
  const toView = v => E.view = { hv: v.hv, cx: v.cx, cy: v.base, yc: 0, mid: v.mid, elev: .075 };
  function compose(g, snap) {
    const wide = !narrow(), low = H < 480, res = !$('result').hidden, box = mode === 'home' ? $('info') : res ? $('result') : $('free').hidden ? $('panel') : $('free');
    if (geo.box !== box || geo.dirty) { geo.box = box; geo.dirty = false; geo.title = 0; if (res) box.classList.toggle('long', box.scrollHeight > box.clientHeight + 2); geo.h = box.offsetHeight; geo.right = box.getBoundingClientRect().right; geo.hero = $('hero').clientHeight; geo.bar = $('bar').clientHeight; geo.sat = Math.max(0, parseFloat(getComputedStyle((mode === 'home' ? $('hero') : $('bar')).querySelector('header')).paddingTop) - 6) || 0; }
    const full = mode === 'home' ? geo.hero : geo.bar, tall = ease((g.H - 8) / 11), shaking = cur && cur.t === 'shake'; let bottom, hv, cx = 0;
    if (mode === 'home') {
      if (wide) { bottom = full * (low ? .93 : .885); cx = -.21; hv = g.H / mix(.36, low ? .72 : .64, tall) * (H / full); }
      else { bottom = full - geo.h - 36; hv = g.H / mix(.60, .95, tall) * H / Math.max(120, bottom - 78 - geo.sat); }
    } else {
      const up = res ? 2.6 : wide ? 6.4 : 5.6, top = low ? 34 : wide ? 26 : (res ? 76 : 54) + geo.sat; // 杯口上面给酒瓶留的高度
      if (wide) { bottom = full * .93; const c = (geo.right + W) / 2; cx = 2 * c / W - 1; } else bottom = full - geo.h - (H < 700 ? 16 : 26);
      hv = Math.max((shaking ? wide ? 18.5 : 21.5 : g.H + up) * H / Math.max(120, bottom - top), wide ? 19.5 : 0);
    }
    const room = mode === 'home' ? (wide ? W * .34 : W) : wide ? (W - geo.right) : W; hv = Math.max(hv, g.rmax * 2 * (mode === 'home' ? 1.5 : 1.62) * H / room);
    want.hv = hv; want.cx = cx; want.base = 1 - 2 * bottom / H; want.mid = g.H * .5; if (snap) Object.assign(view, want);
  }

  /* ---------- 首页滑动 ---------- */
  const strip = $('strip'); let at = 0, act = -1, sPrev = 0, vPrev = 0, coverd = false, peek = 0, pageW = 0; // peek：第一次来时露一下旁边那杯，提示能左右滑
  for (const n of ['pointerdown', 'wheel', 'scroll']) strip.addEventListener(n, () => peek = 0, { passive: true });
  const pw = () => pageW || (pageW = strip.firstElementChild ? strip.firstElementChild.getBoundingClientRect().width : 0) || 1; // 滑动一格的宽度
  function fillStrip() { pageW = 0; $('pBar').max = deck.length; $('pAll').textContent = deck.length; strip.innerHTML = deck.map((d, i) => `<div data-i="${i}"></div>`).join(''); }
  function go(i, smooth = true) { i = clamp(i, 0, deck.length - 1); strip.scrollTo({ left: i * pw(), behavior: smooth && !calm.matches && Math.abs(i - at) < 4 ? 'smooth' : 'instant' }); }
  let swT; function setActive(i) {
    if (i === act) return; const d = deck[i]; if (!d) return; const first = act < 0; act = i; const fill = () => { $('iName').textContent = d.zh; $('iEn').textContent = d.en || ''; $('iLine').textContent = d.line || ''; $('iFacts').innerHTML = `${esc(d.taste.slice(0, 4).join('、'))}　<span>${abvText(d)}</span><span class="n">　${i + 1}/${deck.length}</span>`; $('info').classList.remove('sw'); };
    clearTimeout(swT); if (first) fill(); else { $('info').classList.add('sw'); swT = setTimeout(fill, 130); SND.tick(); }
    $('pNow').textContent = String(i + 1).padStart(2, '0'); $('pBar').value = i + 1; $('pBar').setAttribute('aria-valuetext', d.zh); $('prev').disabled = !i; $('next').disabled = i === deck.length - 1; strip.setAttribute('aria-label', `${d.zh}，第 ${i + 1} 杯，共 ${deck.length} 杯。左右滑动或按方向键换一杯`);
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
  addEventListener('keydown', e => { if (mode !== 'home' || $('dlg').open || pk.open || dead || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || scrollY > innerHeight * .5 || (e.target.closest && e.target.closest('#list'))) return; if (e.key === 'ArrowRight') { go(Math.round(at) + 1); e.preventDefault(); } if (e.key === 'ArrowLeft') { go(Math.round(at) - 1); e.preventDefault(); } if (e.key === 'Enter' && e.target === strip) open('mix-' + deck[Math.round(at)].id); });
  $('prev').onclick = () => go(Math.round(at) - 1); $('next').onclick = () => go(Math.round(at) + 1); $('iGo').onclick = () => open('mix-' + deck[Math.round(at)].id); $('iRec').onclick = () => recipe(deck[Math.round(at)]); $('pBar').oninput = e => go(e.target.value - 1, false); $('goFree').onclick = () => open('free'); $('goCab').onclick = () => cabinet(1);
  const toList = v => { v = v === 'M' ? 'M' : 'A'; if (tab !== v) setTab(v); $('lTitle').tabIndex = -1; $('lTitle').focus({ preventScroll: true }); $('list').scrollIntoView({ behavior: calm.matches ? 'instant' : 'smooth' }); }; $('iAll').onclick = $('goList').onclick = toList; { const h = new Date().getHours(); if (h >= 4 && h < 17) $('hDay').textContent = '今天'; }
  document.querySelector('.logo').onclick = e => { e.preventDefault(); history.replaceState(null, '', location.pathname + location.search); scrollTo({ top: 0, behavior: calm.matches ? 'instant' : 'smooth' }); go(0, false); };
  $('hero').addEventListener('focusin', () => { if (kb && scrollY > 44) scrollTo(0, 0); });

  /* ---------- 路由 ---------- */
  let fromHome = false, backTo = '', dead = false; const bare = () => location.pathname + location.search;
  const open = h => { if (location.hash === '#' + h) return route(); if (mode === 'home') { fromHome = true; if (location.hash) history.replaceState(null, '', bare()); } location.hash = h; };
  function route() {
    let h = location.hash.slice(1); try { h = decodeURIComponent(h); } catch { }
    const d = h.startsWith('mix-') && find(h.slice(4)); if (dead && (d || h === 'free')) { history.replaceState(null, '', bare()); if (d) { toHome(d.id); recipe(d); } return; }
    if (d) return startBar(d); if (h === 'free') return startFree();
    if (h.startsWith('r-')) { const x = decode((h.slice(2).match(/^[a-z0-9]+/i) || [''])[0]); leave(); if (!x) { history.replaceState(null, '', bare()); return badLink(); } history.replaceState(null, '', '#' + x.id); saveMine(x); toHome(x.id); recipe(x); return; } // 换成这杯自己的地址，刷新不会重复导入
    leave(); const t = backTo || h; backTo = ''; if (find(t)) toHome(t);
  }
  /* 回首页：从首页进来的就真的退一步，免得返回键要空按好几下 */
  function goHome(id) { const flat = () => { history.replaceState(null, '', bare()); leave(); if (id) toHome(id); }; if (!fromHome) return flat(); fromHome = false; backTo = id || ''; history.back(); setTimeout(() => { if (mode !== 'home') { backTo = ''; flat(); } }, 500); }
  const badLink = () => { sheet('<h2>这个分享链接不完整</h2><p>可能是转发的时候被截断了。让朋友重新复制一次，或者把整段配方贴进来。</p><div class="btns"><button class="main" id="bPaste" type="button">粘贴分享码</button></div>'); $('bPaste').onclick = importer; };
  function toHome(id) { const i = deck.findIndex(d => d.id === id); if (i >= 0) requestAnimationFrame(() => { scrollTo(0, 0); dead ? setActive(i) : go(i, false); }); }
  function leave() { if (mode === 'home') return; mode = 'home'; autoOn = fromHome = false; document.documentElement.classList.remove('bar'); $('dlg').open && $('dlg').close(); hold(false); SND.pour(0, 0); $('bar').hidden = true; $('home').hidden = false; $('free').hidden = $('result').hidden = true; $('panel').hidden = false; E.stream = null; E.tools = []; E.pts = []; cur = null; $('mark').classList.remove('on'); note(''); { const i = Math.max(0, act), put = () => { pageW = 0; strip.scrollTo({ left: i * pw(), behavior: 'instant' }); }; put(); requestAnimationFrame(() => { put(); scrollTo(0, keepY); }); } act = -1; wake(false); document.title = '满上调酒台'; kb && strip.focus({ preventScroll: true }); }
  let keepY = 0; const enter = () => { if (mode === 'home') keepY = scrollY; mode = 'bar'; document.documentElement.classList.add('bar'); cv.style.visibility = ''; hid = false; $('home').hidden = true; $('bar').hidden = false; $('dlg').open && $('dlg').close(); pk.open && pk.close(); WALL.close(true); wake(true); };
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
  const VES = () => ({ shake: '摇壶', stir: '调酒杯', blend: '搅拌机' })[D.how] || '杯子', heavy = g => g.density > 1.1, isB = g => BIT.has(g.id);
  const ADD = new Set(['wholeegg', 'matcha', 'marmalade', 'sweetpot']);
  const TXT = {
    pour: s => [`${ADD.has(s.g.id) ? '加' : '倒'}${s.g.zh}`, s.soft ? (heavy(s.g) ? '慢慢倒，它会自己沉下去，别搅' : '慢慢铺在上面，别冲散了') : s.on === 'work' ? `按住画面，先倒进${VES()}，松手就停` : '按住画面倒酒，松手就停', '按住倒'],
    dash: s => (s.i.say || '')[0] === '喷' ? [`喷${s.g.zh}`, '点一下，在杯壁上喷一层', '喷一下'] : isB(s.g) ? [`甩${s.g.zh}`, '瓶口朝下，点一下甩一下', '甩一下'] : [`滴${s.g.zh}`, '点一下，滴一下', '滴一下'],
    ice: s => s.size < 1 ? ['加碎冰', '点一下撒一把，按住连着撒', '撒一把'] : [s.size > 2 ? '放一块大冰' : s.on === 'work' ? `往${VES()}里加冰` : '加冰', s.n > 1 ? '点一下掉一块，按住连着掉' : '点一下放进去', s.n > 1 ? '加一块' : '放冰'],
    stir: s => ['搅拌', s.light ? '在杯子上画圈，轻轻几下就够' : '在杯子上画圈，搅到冰透', '按住搅'], shake: () => ['摇', '抓住摇壶上下甩，越快越冰', '按住摇'], blend: () => ['打成冰沙', '按住别松，打到没有冰碴', '按住打'],
    strain: () => D.how === 'blend' ? ['倒进杯子', '按住往外倒，冰沙全倒出来', '按住倒'] : ['滤进杯子', `按住往外倒，冰留在${D.how === 'stir' ? '调酒杯里' : '壶里'}`, '按住倒'],
    muddle: () => [`捣压${D.muddle[1]}`, 'mint basil'.includes(D.muddle[0]) ? '轻轻压几下出香味，别捣烂' : '压几下，把味道挤出来', '压一下'], rim: s => [`蘸${s.name}边`, '沿着杯口画圈，蘸半圈就好', '按住蘸'], garnish: s => [`${s.g === 'nutmeg' ? '撒' : '放'}${GARN[s.g]}`, '点一下放上去', '放上去'],
  };
  /* 杯口旁边的手写批注：说一句提示里没有的 */
  const NOTE = s => { const g = s.g, t = s.t;
    if (t === 'pour') return s.soft ? (heavy(g) ? '让它自己沉下去' : '贴着勺背铺上去') : g.id === 'egg' ? '摇出一层细泡沫' : g.fizz ? '倒慢一点，留住气泡' : g.cat === '糖浆' ? '糖浆重，会先沉底' : g.acid > 3 ? '现挤的最好' : g.cat === '果汁' ? '冰过的更好喝' : g.abv >= 30 ? '手稳一点' : '看着刻度线倒';
    return { dash: '一点点就够', ice: s.size > 2 ? '一大块，化得慢' : '冰放足，酒才不淡', stir: '勺背贴着杯壁转', strain: D.how === 'blend' ? '一口气倒完' : '冰留在外面', muddle: D.muddle && 'mint basil'.includes(D.muddle[0]) ? '闻到香味就停' : '把汁水压出来', rim: (s.name || '').includes('盐') ? '咸一口，酸一口' : '杯口也是配方', garnish: '最后一笔' }[t] || ''; };
  let noteOn = false; function note(s) { noteOn = !!s; $('note').classList.remove('on'); if (s) $('note').firstElementChild.textContent = s; geo.note = 0; }
  const vessel = () => cur && cur.on === 'work' ? work : serve;
  const dump = c => { if (c && c.ltex) { E.freeType(c.ltex); c.ltex = null; } };
  function startBar(d) {
    enter(); dump(work); dump(serve); D = d; document.title = `调一杯${d.zh}`; $('bName').textContent = d.zh; $('free').hidden = $('result').hidden = true; $('panel').hidden = false; E.pts = []; E.tools = []; E.stream = null; log = []; autoOn = false; doneT = 0;
    steps = stepsOf(d); work = new E.Cup('beaker'); serve = new E.Cup(d.glass); for (const c of [work, serve]) { c.mudT = 0; c.solo = 1; } serve.rimC = rimC(d); B.x = 14; B.y = 6; B.a = .6;
    $('bProg').innerHTML = steps.map(() => '<i></i>').join(''); show(0); compose(vessel().g, true); toView(view); kb && $('stage').focus({ preventScroll: true });
  }
  let kb = false; addEventListener('keydown', () => kb = true, true); addEventListener('pointerdown', () => kb = false, true);
  function show(i) {
    stir_(); si = i; cur = steps[i]; for (const c of [work, serve]) c.garn = c.garn.filter(g => !g.mdl && !g.spoon); if (!cur) return finish(); hold(false); autoOn = false; Object.assign(cur, { k: 0, done: 0, flow: 0, next: 0, end: 0, tail: 0, over: 0, byAuto: 0, mixed: 0, fin: 0 }); if (i && cur.on === 'work' && steps[i - 1].on === 'serve') toast('杯子先放一边'); const v = vessel(); if (cur.t === 'pour') { cur.v0 = v.liq.vol; cur.snap = v.liq.clone(); cur.rate = clamp(cur.ml / 2.3, cur.ml < 4 ? 2.5 : 7, 46); const c = new E.Cup(v.g.id); c.liq = v.liq.clone(); c.ice = keepIce(v.ice); c.liq.pour(cur.g, cur.ml, cur.soft); for (let q = 0; q < 70; q++) c.step(1 / 60); cur.top = Math.min(v.g.H, c.liq.level); }
    if (cur.t === 'strain') { cur.total = work.liq.vol; cur.o = work.liq.average(); cur.o[4] = Math.min(cur.o[4], 2.6); for (let k = 5; k < 8; k++) cur.o[k] *= cur.o[4]; cur.parts = { ...work.liq.parts }; cur.rate = clamp(cur.total / 2.6, 20, 60); }
    if (cur.t === 'dash') cur.n = cur.i.n || Math.max(1, Math.round(cur.ml)); if (cur.t === 'muddle') { MUDDLE[D.muddle[0]](v); v.garn.forEach(g => { if (g.mud !== undefined && g.t0 === undefined) g.t0 = E.time + g.mud * .05; }); SND.pop(); }
    const [t, h, b] = TXT[cur.t](cur); $('sTitle').textContent = t; $('sHint').textContent = h; $('sStep').textContent = `第 ${i + 1} 步，共 ${steps.length} 步`; note(NOTE(cur)); $('say').textContent = `${t}${cur.t === 'pour' ? ` ${fmt(cur.ml)} 毫升` : ''}，${h}`; $('hold').textContent = b; $('auto').textContent = ['ice', 'garnish'].includes(cur.t) ? '全放好' : '替我来'; $('auto').hidden = cur.t === 'garnish' || (cur.t === 'ice' && cur.n < 2); $('skip').textContent = '跳过'; $('meter').hidden = ['ice', 'garnish'].includes(cur.t) ; $('meter').children[1].hidden = cur.t !== 'pour';
    $('motion').hidden = !(cur.t === 'shake' && touch && window.DeviceMotionEvent && !window.claude && self === top && isSecureContext); [...$('bProg').children].forEach((x, k) => x.style.setProperty('--p', k < i ? 1 : 0)); $('bProg').setAttribute('aria-label', `第 ${i + 1} 步，共 ${steps.length} 步`); $('mark').classList.remove('on', 'hit'); label = null; hud(true); if (kb && document.activeElement === document.body) $('hold').focus({ preventScroll: true });
  }
  for (const n of ['pointerdown', 'pointerup', 'keydown', 'click']) addEventListener(n, () => { if (mode !== 'home') stir_(); }, { capture: true, passive: true });
  const next = (wait = 0) => { if (cur && !cur.end) cur.end = E.time + wait; };
  function hold(on) {
    if (on === holding) return; holding = on; $('hold').classList.toggle('down', on); if (!cur) return; if (cur.t === 'free') { on ? snapFree() : undo.length && !undo.at(-1).cup && Math.abs(undo.at(-1).l.vol - serve.liq.vol) < .05 && undo.pop(); return; }
    if (on) { if (cur.t === 'pour') cur.end = 0; tap(); } else if (cur.t === 'pour' && cur.done > 0) settlePour(); // 只有倒酒可以“再按住接着倒”，别的步骤做完就往下走
  }
  function tap() {
    if (!cur) return; const v = vessel(); if (cur.t === 'ice' && cur.k < cur.n) { cur.next = E.time + (cur.size < 1 ? .07 : .24); const many = cur.size < 1 ? 3 : 1; for (let q = 0; q < many && cur.k < cur.n; q++) { v.addIce(cur.size); cur.k++; } if (cur.k >= cur.n) next(cur.size < 1 ? 1 : .8); }
    if (cur.t === 'dash' && cur.k < cur.n) { cur.next = E.time + .32; cur.k++; const ml = cur.ml / cur.n; cur.drip = E.time; v.liq.pour(cur.g, ml); cur.done += ml; SND.pop(); buzz(8); if (cur.k >= cur.n) { log.push({ s: cur, ml: cur.done }); next(.7); } }
    if (cur.t === 'muddle' && cur.k < 5) { cur.next = E.time + .4; cur.k++; cur.hit = E.time; if (D.muddle[0] === 'limes') v.liq.pour(ING.lime, JUICE.limes.ml / 5); tint(v.liq, D, .2); if (cur.k >= 5) next(.6); }
    if (cur.t === 'garnish' && !cur.k) { cur.k = 1; garnish(v, cur.g); SND.pop(); buzz(10); next(.75); }
  }
  function settlePour() { const e = cur.done - cur.ml, tol = Math.max(1.5, cur.ml * .06); $('skip').textContent = '就这样'; if (e >= -Math.max(2.5, cur.ml * .1)) { if (Math.abs(e) <= tol) { toast('正好'); SND.good(); buzz([10, 40, 10]); $('mark').classList.add('hit'); } else if (e > tol) { toast(`多了 ${fmt(e)} ml`); cur.over = 1; $('auto').textContent = '倒回去'; $('sHint').textContent = '倒多了。可以倒回去重来，也可以就这样'; return; } next(1.15); } }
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
        const room = v.g.cap * .985 - L.vol - L.solid; if (t === 'pour' && autoOn && s.done >= s.ml - .04) { autoOn = false; s.flow = 0; settlePour(); } else if (t === 'pour' && autoOn && room <= .05) { autoOn = false; toast('杯子满了，后面的倒不下了'); next(1.2); }
        const rate = (s.soft ? .55 : 1) * s.rate, goal = (holding || autoOn) && room > 0 ? (autoOn && t === 'pour' ? rate * clamp((s.ml - s.done) / (rate * .16), .12, 1) : rate) : 0; if (holding && room <= 0) { hold(false); if (!s.over) toast('满了'); if (t === 'pour' && !s.over) next(1.4); } s.flow += (goal - s.flow) * (1 - Math.exp(-dt * (goal ? 9 : 26))); if (s.flow < .25 && !goal) s.flow = 0;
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
    const tx = up ? (go_ ? .7 : 3.4) : 17, ty = up ? (go_ ? top : top + 2.2) : top + 9, ta = up ? (go_ ? (narrow() ? 2.2 : 1.95) : 1.6) : .5, e = 1 - Math.exp(-dt * (go_ ? 15 : 8)); B.x += (tx - B.x) * e; B.y += (ty - B.y) * e; B.a += (ta - B.a) * e; B.m = Math.abs(tx - B.x) + Math.abs(ty - B.y) + Math.abs(ta - B.a);
    if (pouring && B.x < 16.5) { if (t === 'strain') tinAt('tin', 17, .70); else bottleAt(s.g); }
    if (pouring && s.head > .02 && s.tail < .99) E.stream = { cup: v, from: [v.pos[0] + B.x + Math.sin(B.a) * .35 - Math.cos(B.a) * .32, B.y - Math.cos(B.a) * .35 - Math.sin(B.a) * .32, 0], to: [v.pos[0], Math.max(L.level, v.g.yb + .1), .3], cut: [s.tail, s.head], r, sig, alb }; else E.stream = null;
    SND.pour(s && s.head > .85 && flow > .01 ? clamp(flow, 0, 1) : 0, clamp((L.level - v.g.yb) / (v.g.H - v.g.yb), 0, 1));
    spoon(v, s, t); if (t === 'muddle') muddler(v, s); hud();
  }
  let splT = 0; function splashy(v, f, soft, g) { if (soft) { v.rip[2] = Math.max(v.rip[2], .05); return; } v.rip = [v.pos[0] * 0, .3, Math.max(v.rip[2], .035 + .02 * f), v.rip[3]]; if (E.time > splT && !calm.matches) { splT = E.time + .05; E.splash(v, 1 + (Math.random() * 2 | 0), v.pos[0], .3, dropCol(v), .55 + f * .4); } if (g.fizz && Math.random() < .12) SND.fizz(); }
  /* 玻璃瓶里装着这样酒，瓶身贴一张纸标；果汁和奶用广口瓶 */
  const LAB = new Map(), SPK = { clear: [.955, .975, .97] }; function tagOf(g) {
    let L = LAB.get(g.id); if (L) { LAB.delete(g.id); LAB.set(g.id, L); return L; } const F = k => getComputedStyle(document.documentElement).getPropertyValue(k);
    L = E.canvasTex(1024, 430, (c, w, h) => { w *= 2; h *= 2; c.scale(.5, .5);
      c.fillStyle = '#fdfcf8'; c.fillRect(0, 0, w, h); c.translate(w / 2, h / 2); c.rotate(Math.PI / 2); c.scale(-1, 1); const n = g.zh.slice(0, 6), H2 = 230; // 旋转以后 x 顺着瓶身
      c.strokeStyle = '#9c4122'; c.lineWidth = 3; c.strokeRect(-h / 2 + 34, -H2, h - 68, H2 * 2); c.fillStyle = '#1b1b1a'; c.textAlign = 'center'; c.textBaseline = 'middle';
      let z = 168; do { c.font = `400 ${z}px ${F('--disp')}`; z -= 6; } while (c.measureText(n).width > h - 150 && z > 60); c.fillText(n, 0, g.en ? -42 : 0); if (g.en) { z = 84; do { c.font = `italic 400 ${z}px ${F('--en')}`; z -= 4; } while (c.measureText(g.en).width > h - 150 && z > 34); c.fillStyle = '#9c4122'; c.fillText(g.en, 0, 104); }
    }); if (LAB.size > 7) { const [k, o] = LAB.entries().next().value; E.freeType(o.tex); LAB.delete(k); } LAB.set(g.id, L); return L;
  }
  function bottleAt(g) {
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
    const s = cur; s.cap = Math.min(1, (s.cap || 0) + dt * 4); const auto = on && !SH.drag; if (auto) { const q = narrow() ? 2.3 : 3.4; SH.ty = Math.sin(E.time * 21) * q + q + .2; SH.tx = Math.sin(E.time * 10.5) * .9; } else if (!SH.drag) { SH.ty = 0; SH.tx = 0; }
    const n = 4; for (let i = 0; i < n; i++) { const h = dt / n; SH.vx += ((SH.tx - SH.x) * 900 - SH.vx * 42) * h; SH.vy += ((SH.ty - SH.y) * 900 - SH.vy * 42) * h; SH.x += SH.vx * h; SH.y += SH.vy * h; } const sp = Math.abs(SH.vy) + Math.abs(SH.vx) * .7; if (s.cap >= 1) s.k += Math.min(sp, 95) * dt / (narrow() && auto ? 84 : 118);
    const d = Math.sign(SH.vy); if (d !== SH.dir && Math.abs(SH.vy) > 12) { SH.dir = d; SND.shake(clamp(sp / 80, .25, 1)); buzz(10); } if (s.k >= 1 && !s.fin) { s.fin = 1; finishMix(); autoOn = false; toast('壶身结霜了'); SND.good(); next(.9); }
    if (s.fin) { SH.ty = SH.tx = 0; SH.drag = false; } const y = Math.max(0, SH.y) + (1 - s.cap) * 16, f = clamp(s.k, 0, 1); E.tools.push({ m: 'shaker', metal: 1, col: [mix(.84, .95, f), mix(.86, .98, f), mix(.88, 1, f)], at: E.trs([SH.x, y, 0], [0, 0, clamp(-SH.vx * .006 - SH.x * .03, -.5, .5)], .90) }); work.lift = y;
  }

  /* 读数、刻度线 */
  let label = null; function hud(force) {
    const s = cur; if (!s) return; if (s.t === 'free') { $('mark').classList.remove('on'); return; } const t = s.t; let txt = '', p = clamp(s.k, 0, 1);
    if (t === 'pour') { const q = Math.round(s.done); txt = `${q}<small>/ ${fmt(s.ml)} ml</small>`; p = Math.min(1, s.done / (s.ml * 1.3)); } else if (t === 'ice' && s.n > 1) txt = `${s.k}<small>/ ${s.n}</small>`; else if (t === 'dash') { txt = `${s.k}<small>/ ${s.n} ${isB(s.g) || (s.i.say || '')[0] === '喷' ? '下' : '滴'}</small>`; p = s.k / s.n; } else if (t === 'muddle') { txt = `${s.k}<small>/ 5 下</small>`; p = s.k / 5; } else if (['stir', 'shake', 'blend', 'strain', 'rim'].includes(t)) txt = `${Math.round(p * 100)}<small>%</small>`;
    if (txt !== label) { label = txt; $('sRead').innerHTML = txt; const el = $('bProg').children[si]; el && el.style.setProperty('--p', t === 'pour' ? Math.min(1, s.done / s.ml) : t === 'ice' ? s.k / s.n : p); } $('meter').firstElementChild.style.transform = `scaleX(${p.toFixed(3)})`;
    if (noteOn && E.project) { const v = vessel(), g = v.g, q = px([v.pos[0] - g.rim, g.H, 0]), el = $('note'), n = narrow(); if (!geo.note) { geo.note = el.offsetWidth; geo.noteH = el.offsetHeight; } const x = Math.max(geo.note + (n ? 18 : geo.right + 14), q[0] - (n ? -14 : 12)); el.style.transform = `translate(${(x - geo.note).toFixed(1)}px,${(q[1] - (n ? geo.noteH + 22 : x > q[0] - 11 ? 52 : 34)).toFixed(1)}px) rotate(-5deg)`; el.classList.toggle('on', (!n || q[1] > 150) && !(n && (s.flow > 0 || s.t === 'shake')) && Math.abs((s.on === 'work' ? 1 : 0) - tilt) < .06 && !s.end && Math.abs(view.hv - want.hv) < want.hv * .06); }
    const m = $('mark'); if (t === 'pour' && E.project) { const v = vessel(), g = v.g, y = s.top, q = px([v.pos[0] + g.Rout(y) + .25, y, 0]); m.style.transform = `translate(${q[0].toFixed(1)}px,${q[1].toFixed(1)}px)`; m.classList.toggle('on', Math.abs(v.pos[0]) < .6 && !!E.ready); if (m.dataset.v !== s.ml + '') { m.dataset.v = s.ml; m.lastElementChild.textContent = `${fmt(s.ml)} ml`; } } else m.classList.remove('on');
  }
  let toT; function toast(s) { const t = $('toast'); t.textContent = s; t.classList.add('on'); clearTimeout(toT); toT = setTimeout(() => t.classList.remove('on'), 1300); }

  /* 手势：整块画面都能按 */
  { const st = $('stage'), hb = $('hold'); let id = null, lx = 0, ly = 0, ang = null; const perCm = () => H / view.hv;
    const down = (e, btn) => { if (e.button) return; e.preventDefault(); if (id !== null) return; id = e.pointerId; try { e.currentTarget.setPointerCapture(id); } catch { } lx = e.clientX; ly = e.clientY; ang = null; autoOn = false; if (e.pointerType === 'mouse') SND.unlock(); if (cur && cur.t === 'shake' && !btn) { SH.drag = true; SH.ox = lx; SH.oy = ly; } else if (cur && (cur.t === 'stir' || cur.t === 'rim') && !btn) { cur.drag = 1; } else hold(true); };
    const move = e => { if (e.pointerId !== id || !cur) return; const ev = e.getCoalescedEvents ? e.getCoalescedEvents() : []; for (const p of ev.length ? ev : [e]) { if (SH.drag) { SH.tx = clamp((p.clientX - SH.ox) / perCm(), -5, 5); SH.ty = clamp((SH.oy - p.clientY) / perCm(), -2, narrow() ? 8 : 11); } else if (cur.drag) { const v = vessel(), c = px([v.pos[0], cur.t === 'rim' ? v.g.H : v.liq.level, 0]), a = Math.atan2((p.clientY - c[1]) * 1.6, p.clientX - c[0]), dist = Math.hypot(p.clientX - lx, p.clientY - ly); if (ang !== null) { let d = a - ang; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; const q = Math.min(Math.abs(d), .6), use = Math.max(q, dist / 60); if (cur.t === 'stir') { cur.k += use / (cur.light ? 13 : 24); cur.ang = (cur.ang || 0) + d; vessel().liq.swirl = Math.min(1, vessel().liq.swirl + use * .16); } else cur.k += use / 7; } ang = a; lx = p.clientX; ly = p.clientY; } } };
    const up = e => { if (e.pointerId !== id) return; id = null; SND.unlock(); if (cur) cur.drag = 0; SH.drag = false; hold(false); };
    for (const [el, b] of [[st, false], [hb, true], [$('fHold'), true]]) { el.addEventListener('pointerdown', e => down(e, b)); el.addEventListener('pointermove', move); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(n, up); el.addEventListener('contextmenu', e => e.preventDefault()); el.addEventListener('touchstart', e => e.cancelable && e.preventDefault(), { passive: false }); el.addEventListener('touchend', () => SND.unlock()); }
    addEventListener('blur', () => { id = null; SH.drag = false; hold(false); });
    let wT; st.addEventListener('wheel', e => { e.preventDefault(); if (!cur || e.deltaY <= 0) return; SND.unlock(); hold(true); clearTimeout(wT); wT = setTimeout(() => hold(false), 130); }, { passive: false });
    addEventListener('keydown', e => { if (mode === 'home' || $('dlg').open) return; if (e.key === 'Escape') return $('bBack').click(); const btn = e.target.closest && e.target.closest('button'); if (e.code === 'Space' && (!btn || btn.id === 'hold' || btn.id === 'fHold')) { e.preventDefault(); if (!e.repeat) { SND.unlock(); hold(true); } } if (e.key === 'Enter' && !btn && cur && cur.t !== 'free') { e.preventDefault(); if (!e.repeat) $('skip').click(); } }); addEventListener('keyup', e => { if (e.code === 'Space') { const btn = e.target.closest && e.target.closest('button'); if (!btn || btn.id === 'hold' || btn.id === 'fHold') e.preventDefault(); hold(false); } }); }
  $('motion').onclick = async () => { try { if (DeviceMotionEvent.requestPermission && await DeviceMotionEvent.requestPermission() !== 'granted') return toast('没有拿到权限，用手指甩也一样'); let got = 0; const f = e => { const a = e.accelerationIncludingGravity || e.acceleration; if (!a || a.x == null) return; got = 1; if (!cur || cur.t !== 'shake') return removeEventListener('devicemotion', f); const m = Math.hypot(a.x, a.y, a.z) - 9.8; if (Math.abs(m) > 4) { SH.ty = 3.5 + clamp(a.y || m, -14, 14) * .28; clearTimeout(SH.mt); SH.drag = true; SH.mt = setTimeout(() => SH.drag = false, 160); } }; addEventListener('devicemotion', f); $('motion').hidden = true; toast('握紧手机，摇'); setTimeout(() => { if (!got) { removeEventListener('devicemotion', f); toast('这台设备感应不到，用手指甩吧'); } }, 1200); } catch { toast('用手指甩也一样'); } };

  /* ---------- 完成 ---------- */
  const EFFECT = (g, more) => g.id === 'water' ? (more ? '会偏淡' : '会偏浓') : g.acid > 3 ? (more ? '会更酸' : '酸度不够') : g.cat === '糖浆' ? (more ? '会偏甜' : '会不够甜') : g.bitter >= 2.5 ? (more ? '会更苦' : '苦味不够') : g.fizz ? (more ? '会偏淡' : '气泡不够') : g.abv >= 30 ? (more ? '会更冲' : '酒味偏淡') : (more ? '味道会偏重' : '味道会偏轻');
  /* 相近：原料和口味都像；进阶：也像，但步骤更多 */
  const kin = id => KIN[id] || id, idSet = d => new Set(full(d).map(i => kin(i.id))), jac = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return n / (a.size + b.size - n || 1); };
  function kinOf(d) {
    const A = idSet(d), T = new Set(d.taste), L = DRINKS.filter(x => x.id !== d.id).map(x => ({ x, s: .6 * jac(A, idSet(x)) + .4 * jac(T, new Set(x.taste)) })).sort((a, b) => b.s - a.s), near = L.slice(0, 3).map(q => q.x), n = stepsOf(d).length;
    return { near, up: L.filter(q => !near.includes(q.x) && q.s > .2 && stepsOf(q.x).length > n).slice(0, 2).map(q => q.x) };
  }
  const kinRow = d => { const k = kinOf(d), row = (t, l) => l.length ? `<div><span>${t}</span>${l.map(x => `<button type="button" data-kin="${x.id}">${esc(x.zh)}</button>`).join('')}</div>` : ''; return `<div class="kin">${row('相近的', k.near)}${row('再进一步', k.up)}</div>`; };
  addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-kin]'); if (b) recipe(find(b.dataset.kin)); });
  const played = new Set();
  function finish() {
    cur = null; hold(false); SND.pour(0, 0); E.stream = null; $('mark').classList.remove('on'); note(''); serve.pos = [0, 0]; tilt = 0; played.add(D.id);
    const errs = log.filter(l => l.s.t === 'pour').map(l => ({ g: l.s.g, ml: l.ml, want: l.s.ml, auto: l.s.byAuto, e: l.ml - l.s.ml, p: Math.min(1, Math.max(0, Math.abs(l.ml - l.s.ml) - .5) / Math.max(10, l.s.ml) * 1.7) })), hand = errs.filter(x => !x.auto), demo = !hand.length; // 只给亲手倒的打分
    const score = demo ? 0 : Math.round(100 * (1 - hand.reduce((a, b) => a + b.p, 0) / hand.length)), worst = [...hand].sort((a, b) => b.p - a.p)[0], best = store.get('best', {}), rec = best[D.id] || 0; if (score > rec) { best[D.id] = score; store.set('best', best); }
    const say = demo ? '看会了吧，换你来倒' : `${worst.p < .07 ? '倒得都很准' : `${worst.g.zh}${worst.e > 0 ? '多' : '少'}了 ${fmt(Math.abs(worst.e))} ml，${EFFECT(worst.g, worst.e > 0)}`}${rec && score > rec ? `。比上次高了 ${score - rec} 分` : ''}`;
    const sp = spec({ ...D, items: log.map(l => ({ id: l.s.g.id, ml: l.ml })) }), wet = D.ice || ['shake', 'stir', 'blend'].includes(D.how), nx = kinOf(D).near.find(x => !played.has(x.id)) || DRINKS.find(x => !played.has(x.id)) || DRINKS[0]; $('panel').hidden = true; const R = $('result'); R.hidden = false; R.scrollTop = 0;
    R.innerHTML = `<div><h2>${esc(D.zh)}好了</h2>${D.en ? `<p class="en">${esc(D.en)}</p>` : ''}</div><div class="big"><b${demo ? ' class="demo"' : ''}>${demo ? '示范' : score}</b><p>${esc(say)}</p></div><div class="bars${!demo && errs.some(x => x.auto) ? ' wide' : ''}">${errs.map(x => { const m = Math.max(x.want, x.ml) * 1.05; return `<div><span>${esc(x.g.zh)}</span><em><i style="width:${x.ml / m * 100}%"></i><u style="left:${x.want / m * 100}%"></u></em><span>${x.auto && !demo ? '代倒 ' : ''}${fmt(x.ml)} / ${fmt(x.want)} ml</span></div>`; }).join('')}</div><p>${sp.abv < .5 ? '这杯没有酒精' : `酒精度约 ${Math.round(sp.abv)} 度，含酒精约 ${fmt(sp.g)} 克${wet ? '，已经算上化冰的水' : ''}`}</p>
    <div class="btns">${demo ? '<button class="main" id="rAgain" type="button">自己倒一次</button>' : `<button class="main" id="rNext" type="button">接着试：${esc(nx.zh)}</button><button class="sub" id="rAgain" type="button">重调</button>`}</div><div class="more"><button id="rSend" type="button">发给朋友</button><button id="rPic" type="button">存成图片</button><button id="rRec" type="button">看配方</button><button id="rHome" type="button">回酒单</button></div>${kinRow(D)}`;
    if ($('rNext')) $('rNext').onclick = () => { history.replaceState(null, '', '#mix-' + nx.id); route(); }; $('rAgain').onclick = () => startBar(D); $('rSend').onclick = e => send(D, e.currentTarget); $('rPic').onclick = () => picture(D, serve, demo ? 0 : score); $('rRec').onclick = () => recipe(D); $('rHome').onclick = () => goHome(D.id);
    $('say').textContent = `${D.zh}好了，${demo ? '' : score + ' 分，'}${say}`; [...$('bProg').children].forEach(x => x.style.setProperty('--p', 1)); serve.push[0] += 1.4; SND.cheers(); buzz([14, 60, 20]); kb && ($('rNext') || $('rAgain')).focus({ preventScroll: true });
  }

  /* ================= 自由调 ================= */
  let FREE = { id: 'free', zh: '自由调', items: [], garn: [], own: {} }, undo = [], fCat = '基酒', glassI = 0; const GL = ['rocks', 'collins', 'balloon', 'coupe', 'martini', 'flute'], did = { shake: 0, stir: 0, fizz: 0 };
  function startFree() {
    enter(); autoOn = false; D = null; document.title = '自由调'; $('bName').textContent = '自由调'; note(''); $('panel').hidden = $('result').hidden = true; $('free').hidden = false; $('bProg').innerHTML = ''; E.pts = []; E.stream = null; E.tools = []; steps = []; log = []; undo = []; did.shake = did.stir = did.fizz = 0; dump(serve); dump(work); serve = new E.Cup(GL[glassI]); serve.mudT = 0; work = null; tilt = 0; B.x = 14; B.y = 8; B.a = .6;
    cur = { t: 'free', on: 'serve', g: ING.gin, rate: 16, k: 0, flow: 0, done: 0, next: 0, tail: 0 }; shelf(); compose(serve.g, true); toView(view); stat(true); kb && $('stage').focus({ preventScroll: true });
  }
  function shelf() {
    const cats = [...CATS, ...(Object.keys(APP.custom).length ? ['自己加的'] : [])]; $('fCat').innerHTML = cats.map(c => `<button type="button" role="tab" aria-selected="${c === fCat}" data-c="${esc(c)}">${esc(c)}</button>`).join(''); $('shelf').innerHTML = allIng().filter(i => i.cat === fCat).map(i => `<button type="button" role="option" aria-selected="${cur && cur.g.id === i.id}" data-i="${esc(i.id)}" style="--c:${esc(i.color)}"><i></i>${esc(i.zh)}</button>`).join(''); $('shelf').scrollLeft = 0;
  }
  $('fCat').onclick = e => { const b = e.target.closest('button'); if (!b) return; fCat = b.dataset.c; shelf(); $('fCat').querySelector('[aria-selected=true]').focus({ preventScroll: true }); }; $('shelf').onclick = e => { const b = e.target.closest('button'); if (!b || !cur) return; cur.g = ing(b.dataset.i); cur.flow = 0; B.x = 14; for (const x of $('shelf').children) x.setAttribute('aria-selected', x === b); SND.unlock(); SND.tick(); stat(true); };
  const freeSpec = () => ({ ...FREE, glass: serve.g.id, how: did.shake ? 'shake' : did.stir ? 'stir' : 'build', ice: serve.ice.length, items: Object.entries(serve.liq.parts).filter(x => x[1] > .4).map(([id, ml]) => ({ id, ml })) });
  /* 和经典酒谱比相似度：把同一类基酒算作相近 */
  const KIN = { champagne: 'prosecco', rye: 'bourbon', citron: 'vodka', amberrum: 'darkrum', gingerale: 'gingerbeer', repo: 'tequila', oldtom: 'gin', jwhisky: 'scotch', orangecur: 'triple', obitters: 'bitters', peychaud: 'bitters', agave: 'syrup', rich: 'syrup', rawhoney: 'honey', malt: 'scotch' }; const vec = d => { const v = {}; let t = 0; for (const i of full(d)) { t += i.ml; const k = KIN[i.id] || i.id; v[k] = (v[k] || 0) + i.ml; } for (const k in v) v[k] /= t; return v; };
  function nearest(d) { const a = vec(d); let best = null; for (const x of DRINKS) { const b = x._v || (x._v = vec(x)); let s = 0, p = 0, q = 0; for (const k in a) { p += a[k] ** 2; s += a[k] * (b[k] || 0); } for (const k in b) q += b[k] ** 2; const c = s / Math.sqrt(p * q || 1), r = c - (x.by ? Object.keys(b).filter(k => !a[k]).length * .015 : 0); if (!best || r > best.r) best = { d: x, c, r }; } return best; } /* 大师的酒少了哪样就往后排，免得一杯普通马天尼被认成他们的 */
  function verdict(d) {
    const has = f => d.items.some(i => f(ing(i.id))), s = spec(d), n = nearest(d), A = idSet(d), B = idSet(n.d), lack = full(n.d).find(i => i.tag !== 'dash' && !OPT.has(i.id) && !A.has(kin(i.id))), more = [...A].some(x => !B.has(x)), like = Math.min(96, Math.round(n.c * 100));
    if (has(i => i.id === 'cream') && has(i => i.acid > 3)) return '奶油碰到柠檬会结块，真调的时候别这么放'; if (did.fizz) return '带气的进了摇壶，现实里盖子已经飞了';
    if (A.size === 1) return s.abv < .5 ? '刚倒了一样，再加点别的' : `现在还是纯${ing(d.items[0].id).zh}，再加点别的`; if (n.c > .97 && !lack && !more) return `这就是${n.d.zh}`;
    const sour = s.acid / s.ml * 100, sweet = s.sugar / s.ml * 100; if (sour > 1.6 && sweet < 3) return '酸得皱眉，加点糖浆'; if (sweet > 16) return '甜得发齁，挤点青柠救一救';
    if (n.c > .72) return lack ? `有点像${n.d.zh}，还差${ing(lack.id).zh}` : `有 ${like}% 像${n.d.zh}`; if (s.abv > 34) return '几乎是纯烈酒，慢点喝'; if (s.bitter > 3) return '很苦，适合配聊天'; if (s.abv < .5) return '没有酒精，谁都能喝'; return '酒单上没有，算你的原创';
  }
  let stT = 0; function stat(now) { if (!now && E.time < stT) return; stT = E.time + .2; const d = freeSpec(), v = serve.liq.vol; if (v < 1) { $('fStat').innerHTML = `<b>选一瓶，按住倒</b><p>${esc(cur.g.zh)}${cur.g.abv ? `，${fmt(cur.g.abv)} 度` : ''}。家里没有的话：${esc(cur.g.sub || '自己加的原料')}</p>`; return; } const s = spec(d); $('fStat').innerHTML = `<b>${esc(verdict(d))}</b><p>${d.items.slice(-4).map(i => `${esc(ing(i.id).zh)} ${Math.round(i.ml)}`).join('　')} ml　<span>${s.abv < .5 ? '无酒精' : `约 ${Math.round(s.abv)} 度`}</span></p>`; }
  const keepIce = l => l.map(c => ({ ...c, p: [...c.p], v: [...c.v], q: [...c.q], w: [...c.w] })), push = u => { undo.push({ ...u, did: { ...did } }); if (undo.length > 20) { const o = undo.shift(); o.cup && dump(o.cup); } };
  const snapFree = () => push({ l: serve.liq.clone(), ice: keepIce(serve.ice), garn: [...serve.garn], fz: serve.fizz });
  document.querySelector('.tools').onclick = e => {
    const b = e.target.closest('button'); if (!b || !cur) return; const t = b.dataset.t; SND.unlock(); if (t === 'ice') { if (serve.ice.length < 6 && serve.liq.vol + serve.liq.solid < serve.g.cap * .9) { snapFree(); serve.addIce(1.4); } else toast('放不下了'); }
    if ((t === 'stir' || t === 'shake') && serve.liq.vol > 2) { snapFree(); did[t]++; if (t === 'shake' && Object.entries(serve.liq.parts).some(([id, ml]) => ml > .4 && ing(id).fizz)) did.fizz = 1; const l = serve.liq; l.agit = 1; l.swirl = 1; if (t === 'shake') { SND.shake(1); setTimeout(() => SND.shake(.8), 130); setTimeout(() => SND.shake(.9), 260); serve.push[0] = 2.5; } setTimeout(() => { if (serve.liq === l) l.homogenize(); }, 1500); }
    if (t === 'glass') {
      const o = serve; push({ cup: o, gi: glassI }); glassI = (glassI + 1) % GL.length; serve = new E.Cup(GL[glassI]); serve.mudT = 0; const k = Math.min(1, serve.g.cap * .9 / Math.max(1, o.liq.vol)), lost = o.liq.vol * (1 - k); if (o.liq.vol > 1) { const parts = o.liq.parts, a = o.liq.average(); for (let q = 5; q < 8; q++) a[q] *= a[4]; serve.liq.pour(null, o.liq.vol * k, false, a); for (const p in parts) serve.liq.parts[p] = parts[p] * k; }
      o.ice.slice(0, serve.g.rmax < 3 ? 2 : 6).forEach(() => serve.addIce(serve.g.rmax < 3 ? 1.1 : 1.4)); serve.fizz = o.fizz; toast(lost > 1 ? `${serve.g.zh}小，洒了 ${Math.round(lost)} ml` : serve.g.zh);
    }
    if (t === 'undo') { const u = undo.pop(); if (!u) return toast('没有可以撤回的了'); if (u.cup) { dump(serve); serve = u.cup; glassI = u.gi; toast(serve.g.zh); } else { serve.liq = u.l; serve.ice = u.ice; serve.garn = u.garn; serve.fizz = u.fz; } serve.liq.texDirty = true; Object.assign(did, u.did); }
    if (t === 'clear') { snapFree(); serve.liq.clear(); serve.ice = []; serve.garn = []; serve.fizz = 0; did.shake = did.stir = did.fizz = 0; } stat(true);
  };
  $('fDone').onclick = () => { const d = freeSpec(); if (d.items.length < 1) return toast('杯子还是空的'); compose_({ ...d, zh: '', line: '', taste: guess(d), garn: [], items: d.items.map(i => ({ id: i.id, ml: Math.round(i.ml * 2) / 2, tag: '' })) }); };
  const guess = d => { const s = spec(d), h = f => d.items.some(i => f(ing(i.id))), o = []; if (s.acid / s.ml > .008) o.push('酸'); if (s.sugar / s.ml > .06) o.push('甜'); if (s.bitter > 1.2) o.push('苦'); if (s.abv > 22) o.push('烈'); if (h(i => i.fizz)) o.push('气泡'); if (h(i => i.cat === '果汁')) o.push('果香'); return o.length ? o : ['清爽']; };

  /* ================= 弹层 ================= */
  const dlg = $('dlg'), sheet = html => { $('dBody').innerHTML = html; const h = $('dBody').querySelector('h2'); if (h) { h.id = 'dT'; dlg.setAttribute('aria-labelledby', 'dT'); } if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; }; $('dX').onclick = () => dlg.close();
  { let back = false; dlg.addEventListener('pointerdown', e => back = e.target === dlg); dlg.addEventListener('click', e => { if (e.target === dlg && back && !$('wSave')) dlg.close(); }); } // 在输入框里拖选文字、松手落在外面，不算点背景；写配方时点背景也不关
  const mudText = d => d.muddle ? `${d.muddle[1]} ${d.muddle[2]}` : '', extras = d => [...(d.add || []), d.rim && [d.rim, '蘸杯口'], d.salt && ['盐', '一小撮']].filter(Boolean);
  /* 含坚果、荞麦的原料，步骤最前面提醒一句 */
  const NUT = { orgeat: '杏仁', falernum: '杏仁', walnut: '核桃', buckw: '荞麦' };
  const lines = d => [...(d.muddle ? [mudText(d)] : []), ...d.items.map(i => `${ingOf(d, i.id).zh} ${amt(i)}`), ...extras(d).map(x => x.join(' '))];
  function stepText(d) {
    const mixed = ['shake', 'stir', 'blend'].includes(d.how), G = E.G[d.glass].zh, zh = i => ingOf(d, i.id).zh, join = l => l.map(zh).join('、'), top = d.items.filter(i => i.tag === 'top'), fl = d.items.filter(i => i.tag === 'float'), pre = d.items.filter(i => i.tag === 'pre' || (d.how === 'build' && i.tag === 'dash')), rest = d.items.filter(i => ![...top, ...fl, ...pre].includes(i)), iceT = d.crushed ? '碎冰' : '冰块', mud = d.muddle && `${d.muddle[1]}（${d.muddle[2]}）`, o = [];
    const nut = [...new Set(d.items.map(i => NUT[i.id]).filter(Boolean))]; if (nut.length) o.push(`含${nut.join('、')}，对它过敏的人别喝`);
    if (d.items.some(i => i.id === 'egg')) o.push('蛋清是生吃的，用标明可生食的鸡蛋或盒装杀菌蛋清，不放心就不加');
    if (d.items.some(i => i.id === 'wholeegg')) o.push('鸡蛋是生吃的，用标明可生食的，不放心就不加');
    if (d.pre) o.push(d.pre); if (mixed && d.how !== 'blend' && !d.ice && !d.pre) o.push(`先把${G}放进冷冻室冰几分钟`); if (d.rim) o.push(`杯口用青柠擦半圈，蘸上${d.rim}`);
    if (mixed) {
      if (pre.length) o.push(d.wash || `${join(pre)}在杯子里转一圈，挂在杯壁上`);
      if (mud) o.push(`${mud}放进${d.how === 'stir' ? '调酒杯' : '摇壶'}，压出味道`); const all = join(rest) + (d.add ? `，再放${d.add.map(x => x[0]).join('、')}` : ''), c = d.add ? '，' : '';
      if (d.mix) o.push(d.mix); else if (rest.length) o.push(d.how === 'shake' ? d.dry === 1 ? `${all}${c}先不加冰摇出泡沫，再加冰用力摇到壶身结霜` : `${all}${c}加冰，用力摇到壶身结霜${d.dry === 2 ? '，把冰滤掉再空摇一遍，打出泡沫' : ''}` : d.how === 'stir' ? `${all}倒进调酒杯，加冰搅到冰透` : `${all}${c}加冰，用搅拌机打成冰沙`);
      o.push(d.how === 'blend' ? `倒进${G}` : (d.fine ? '滤冰器下面再接一个细网，' : '') + (!d.ice ? `滤进${d.pre ? '熏好' : '冰过'}的${G}` : d.big ? `滤进放了一块大冰的${G}` : `滤进装满${iceT}的${G}`));
    } else {
      if (pre.length || mud) o.push([join(pre), mud].filter(Boolean).join('、') + (mud ? '放进杯里，轻轻压出味道' : '放进杯底搅匀')); if (d.ice) o.push((d.big ? `${G}里放一块大冰` : `${G}装满${iceT}`) + (d.salt ? '，撒一小撮盐' : ''));
      if (rest.length) o.push(`${rest.length > 1 ? '依次倒入' : '倒入'}${join(rest)}`); if (!d.nostir && d.items.length > 1) o.push('轻轻搅几圈');
    }
    if (top.length) o.push(`用${join(top)}补满`); const dn = fl.filter(i => heavy(ingOf(d, i.id))), up = fl.filter(i => !dn.includes(i)); if (d.fl) o.push(d.fl); else { if (dn.length) o.push(d.crushed ? `${join(dn)}绕圈淋在碎冰上，让它自己往下渗` : `${join(dn)}沿杯壁慢慢倒，让它沉到杯底，别搅`); if (up.length) o.push(`${join(up)}贴着勺背慢慢倒，别搅`); }
    if (d.fin) o.push(d.fin); if (d.garn.length) o.push(`${d.garn[0] === 'nutmeg' ? '撒' : '放'}上${d.garn.map(x => GARN[x]).join('、')}`); return o;
  }
  function recipe(d) {
    if (!d) return; const s = spec(d), best = store.get('best', {})[d.id], say = s => s.startsWith('自己做') ? s : `没有的话：${s}`, tip = (id, sub) => { const x = stand(id); return !own.size || OPT.has(id) ? (sub ? say(sub) : '') : own.has(id) ? '' : x ? `用你酒柜里的${nameOf(x)}代替` : `酒柜里没有${sub ? sub.startsWith('自己做') ? `，${sub}` : `，可以换：${sub}` : ''}`; }, row = (l, v, t) => `<tr><td>${esc(l)}${t ? `<small>${esc(t)}</small>` : ''}</td><td>${esc(v)}</td></tr>`;
    sheet(`<h2>${esc(d.zh)}</h2><p class="en">${esc(d.en || '自己的配方')}</p><div class="line"><p>${abvText(d)}，用${E.G[d.glass].zh}</p><div class="seg" role="group" aria-label="单位"><button type="button" data-u="ml" aria-pressed="${unit === 'ml'}">ml</button><button type="button" data-u="oz" aria-pressed="${unit === 'oz'}">oz</button></div></div>
    <table><tbody>${d.muddle ? row(d.muddle[1], d.muddle[2], own.size ? tip(MUD[d.muddle[0]], '') : '') : ''}${d.items.map(i => { const g = ingOf(d, i.id); return row(g.zh, amt(i), tip(i.id, g.sub)); }).join('')}${extras(d).map(x => row(x[0], x[1])).join('')}${d.garn.length ? row('装饰', d.garn.map(x => GARN[x]).join('、')) : ''}</tbody></table><h3>怎么做</h3><ol>${stepText(d).map(x => `<li>${esc(x)}</li>`).join('')}</ol>${d.line ? `<p>${esc(d.line)}</p>` : ''}<p class="fine">${d.mine ? '自己写的配方，只存在这台设备上' : d.by ? `${esc(d.team || `${byZh(d)}（${MASTERS[d.by].en}）的作品`)}。用量来自 ${d.url ? ext(d.url, d.src) : esc(d.src)}${d.adapt ? ' 的改编版' : ''}${d.note ? `。${esc(d.note)}` : ''}` : `用量来自 ${esc(d.src)}`}。含酒精约 ${fmt(s.g)} 克。${best ? `你的最好成绩 ${best} 分。` : ''}</p>${kinRow(d)}
    <div class="btns${d.mine ? ' four' : ''}"><button class="main" id="dGo" type="button">上手调</button><button class="sub" id="dCopy" type="button">复制配方</button>${d.mine ? '<button class="sub" id="dEdit" type="button">改</button><button class="sub" id="dDel" type="button">删除</button>' : ''}</div>`);
    $('dBody').querySelectorAll('[data-u]').forEach(b => b.onclick = () => { unit = b.dataset.u; store.set('unit', unit); const y = dlg.scrollTop; recipe(d); dlg.scrollTop = y; $('dBody').querySelector(`[data-u="${unit}"]`).focus({ preventScroll: true }); });
    $('dGo').onclick = () => { dlg.close(); if (mode === 'home') return open('mix-' + d.id); history.replaceState(null, '', '#mix-' + d.id); startBar(d); }; $('dCopy').onclick = e => copy(shareText(d), e.currentTarget);
    if (d.mine) { $('dEdit').onclick = () => compose_(d); $('dDel').onclick = e => { const b = e.currentTarget; if (b.dataset.sure) { const i = mine.findIndex(x => x.id === d.id); if (i >= 0) mine.splice(i, 1); dlg.close(); if (D === d && mode !== 'home') goHome(); keepMine(); } else { b.dataset.sure = 1; b.textContent = '确定删除？'; } }; }
  }
  /* 分享：能唤起系统分享就用，不能就复制整段文字 */
  function shareText(d) {
    const code = encode(d), web = /^https?:$/.test(location.protocol), pub = document.documentElement.dataset.home, link = !window.claude && self === top && web ? `${location.origin}${location.pathname}#r-${code}` : '';
    return `${d.zh}${d.en ? ' ' + d.en : ''}\n${lines(d).join('\n')}${d.garn.length ? `\n装饰：${d.garn.map(x => GARN[x]).join('、')}` : ''}\n做法：${stepText(d).join('；')}\n${link ? `上手调：${link}` : `满上分享码：${code}${pub ? `\n打开 ${pub} ，在酒单里粘贴分享码` : ''}`}`;
  }
  async function send(d, b) { const t = shareText(d); if (touch && navigator.share) { try { return await navigator.share({ title: d.zh, text: t }); } catch (e) { if (e.name === 'AbortError') return; } } copy(t, b); }
  async function copy(t, b) {
    const o = b.dataset.o || (b.dataset.o = b.textContent); clearTimeout(b._t); try { await navigator.clipboard.writeText(t); b.textContent = '已复制，去粘贴'; }
    catch { const box = b.closest('.btns,.more'); let a = box.parentNode.querySelector('textarea.cp'); if (!a) { a = document.createElement('textarea'); a.className = 'cp'; a.readOnly = true; box.before(a); } a.value = t; a.select(); a.scrollIntoView({ block: 'nearest' }); b.textContent = '长按文字复制'; } b._t = setTimeout(() => b.textContent = o, 2200);
  }

  /* 酒柜 */
  const OPT = new Set(['egg', 'wholeegg', 'framboise', 'water', 'saline', 'soy', 'orangefl', 'zgarden']), SWAP = { lime: 'lemon', lemon: 'lime' }, MUD = { limes: 'lime', mint: 'mint', ginger: 'ginger', basil: 'basil', cucumber: 'cucumber', berries: 'berries' }, nameOf = id => FRESH[id] || ing(id).zh;
  /* 酒柜里能顶替它的那一样。柠檬伏特加有味道，不拿去顶普通伏特加 */
  const stand = id => own.has(id) ? '' : [KIN[id], SWAP[id], ...Object.keys(KIN).filter(k => KIN[k] === id && k !== 'citron')].find(k => k && own.has(k)) || '', covers = id => own.has(id) || !!stand(id), lack = d => [...new Set([...(d.muddle ? [MUD[d.muddle[0]]] : []), ...d.items.map(i => i.id)])].filter(i => !OPT.has(i) && !covers(i));
  function buyTip() { const c = {}; for (const d of deck) { const m = lack(d); if (m.length === 1) c[m[0]] = (c[m[0]] || 0) + 1; } return Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 3); }
  function cabinet(jump) {
    if (!dead) { setTab('B'); if (jump) { $('tabB').focus({ preventScroll: true }); } $('list').scrollIntoView({ behavior: calm.matches ? 'instant' : 'smooth' }); return; }
    const draw = () => { const can = deck.filter(d => !lack(d).length).length, tip = buyTip(); $('cStat').textContent = own.size ? `现在能调 ${can} 杯${tip[0] ? `。再添一样${nameOf(tip[0][0])}，能多调 ${tip[0][1]} 杯` : ''}` : '点一下你家里有的，马上告诉你能调什么'; $('cGo').textContent = can ? `看这 ${can} 杯` : '看还差什么'; };
    const cats = [...CATS, ...(Object.keys(APP.custom).length ? ['自己加的'] : [])], of = c => [...allIng().filter(i => i.cat === c), ...(c === '其他' ? Object.entries(FRESH).map(([id, zh]) => ({ id, zh })) : [])];
    sheet(`<h2>我的酒柜</h2><p id="cStat" aria-live="polite"></p>${cats.map(c => `<h3>${c}</h3><div class="chips">${of(c).map(i => `<button type="button" data-i="${esc(i.id)}" aria-pressed="${own.has(i.id)}">${esc(i.zh)}</button>`).join('')}</div>`).join('')}<div class="btns"><button class="main" id="cGo" type="button"></button><button class="sub" id="cClr" type="button">清空</button></div>`); draw();
    $('dBody').onclick = e => { const b = e.target.closest('[data-i]'); if (!b || !$('cStat')) return; const i = b.dataset.i; own.has(i) ? own.delete(i) : own.add(i); b.setAttribute('aria-pressed', own.has(i)); store.set('own', [...own]); SND.unlock(); SND.tick(); draw(); list(); }; $('cClr').onclick = () => { own.clear(); store.set('own', []); $('dBody').querySelectorAll('[data-i]').forEach(b => b.setAttribute('aria-pressed', false)); draw(); list(); }; $('cGo').onclick = () => { F.own = own.size > 0; dlg.close(); list(); toList(); };
  }

  /* 写配方 / 改配方 */
  const newId = () => 'my-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  function compose_(d) {
    const src = d || store.get('draft', null); let it = src && Array.isArray(src.items) ? src.items.map(i => ({ ...i })) : [{ id: 'gin', ml: 45, tag: '' }, { id: 'lemon', ml: 20, tag: '' }, { id: 'syrup', ml: 15, tag: '' }]; const edit = d && d.mine, opt = (v, t, s) => `<option value="${esc(v)}"${v === s ? ' selected' : ''}>${esc(t)}</option>`;
    sheet(`<h2>${edit ? '改配方' : d ? '给这杯起个名字' : '写一份配方'}</h2><label>名字<input id="wName" maxlength="6" placeholder="最多 6 个字" value="${esc(src ? src.zh || '' : '')}"></label><h3>原料</h3><div id="wIng" style="display:grid;gap:8px"></div><div class="line"><button class="sub" id="wAdd" type="button">加一样</button><button class="sub" id="wNew" type="button">列表里没有？自己加原料</button></div><div id="wBox" hidden class="two"><label>原料名<input id="wN" maxlength="8"></label><label>颜色<input id="wC" type="color" value="#e08a4a"></label><label>酒精度<input id="wA" type="number" inputmode="decimal" min="0" max="95" value="0"></label><label>质地<select id="wL">${opt('tinted', '透明', '')}${opt('cloudy', '有点浑', '')}${opt('opaque', '不透明', '')}</select></label><button class="sub" id="wOk" type="button">加进列表</button></div>
    <div class="two"><label>杯子<select id="wG">${GL.map(g => opt(g, E.G[g].zh, src ? src.glass : 'coupe')).join('')}</select></label><label>手法<select id="wH">${opt('build', HOW.build, src ? src.how : '')}${opt('shake', HOW.shake, src ? src.how : 'shake')}${opt('stir', HOW.stir, src ? src.how : '')}</select></label><label>杯里的冰<select id="wI">${[[0, '不加'], [1, '一块大冰'], [3, '三块'], [4, '四块'], [18, '碎冰']].map(([v, t]) => `<option value="${v}"${(src ? (src.crushed ? 18 : [0, 1, 3, 3, 4][Math.min(4, src.ice || 0)]) : 0) === v ? ' selected' : ''}>${t}</option>`).join('')}</select></label><label>装饰<select id="wD">${opt('', '不放', '')}${['orange', 'lime', 'lemon', 'cherry', 'mint', 'olive', 'peelO', 'peelL', 'beans', 'pineapple', 'raspberry'].map(g => opt(g, GARN[g], src && src.garn && src.garn[0])).join('')}</select></label></div><label>一句话说说它<textarea id="wT" maxlength="60" placeholder="比如：下雨天喝的，酸一点">${esc(src ? src.line || '' : '')}</textarea></label>
    <div class="btns"><p class="err" id="wE" role="alert"></p><button class="main" id="wSave" type="button">存进酒单</button>${d ? '' : '<button class="sub" id="wImp" type="button">粘贴分享码</button>'}</div>`);
    const rows = () => { $('wIng').innerHTML = it.map((x, i) => `<div class="ing"><select data-k="${i}" aria-label="第 ${i + 1} 样原料">${[...CATS, '自己加的'].map(c => { const l = allIng().filter(g => g.cat === c); return l.length ? `<optgroup label="${c}">${l.map(g => opt(g.id, g.zh, x.id)).join('')}</optgroup>` : ''; }).join('')}</select><input data-m="${i}" type="number" inputmode="decimal" min="1" max="250" step="0.5" value="${x.ml}" aria-label="毫升"><button data-x="${i}" type="button" aria-label="去掉这一样">−</button></div>`).join(''); }; rows();
    $('wIng').oninput = e => { const t = e.target; if (t.dataset.k) { const x = it[+t.dataset.k]; x.id = t.value; x.tag = ''; } if (t.dataset.m) it[+t.dataset.m].ml = parseFloat(t.value) || 0; }; $('wIng').onclick = e => { const b = e.target.closest('[data-x]'); if (b) { it.splice(+b.dataset.x, 1); rows(); keep(); } }; $('wAdd').onclick = () => { if (it.length < 20) { it.push({ id: 'soda', ml: 30, tag: '' }); rows(); keep(); } }; $('wNew').onclick = () => { $('wBox').hidden = !$('wBox').hidden; if (!$('wBox').hidden) $('wN').focus(); };
    const bad = (msg, el) => { $('wE').textContent = msg; $('dBody').querySelectorAll('[aria-invalid]').forEach(x => x.removeAttribute('aria-invalid')); if (el) { el.setAttribute('aria-invalid', 'true'); el.focus({ preventScroll: true }); el.scrollIntoView({ block: 'center' }); } }, shape = () => { const n = +$('wI').value; return { zh: $('wName').value.trim(), line: $('wT').value.trim(), glass: $('wG').value, how: $('wH').value, ice: n, crushed: n === 18 ? 1 : 0, big: n === 1 ? 1 : 0, garn: $('wD').value ? [$('wD').value] : [], items: it }; };
    const keep = () => { if (!d && $('wSave')) store.set('draft', shape()); }; $('dBody').oninput = e => { if (!$('wSave')) return; if (e.target.getAttribute('aria-invalid')) { e.target.removeAttribute('aria-invalid'); $('wE').textContent = ''; } keep(); }; // 没存就关掉也不丢，下次接着写
    $('wOk').onclick = () => { const n = $('wN').value.trim(); if (!n) return bad('给原料写个名字', $('wN')); const c = { id: 'u' + Date.now().toString(36), zh: n, en: '', color: $('wC').value, abv: clamp(parseFloat($('wA').value) || 0, 0, 95), look: $('wL').value }; customList.push(c); store.set('ing', customList); addCustom(c); moreFont(c.zh); it.push({ id: c.id, ml: 30, tag: '' }); $('wBox').hidden = true; $('wN').value = ''; bad(''); rows(); keep(); };
    if ($('wImp')) $('wImp').onclick = importer; $('wSave').onclick = () => {
      if (!$('wBox').hidden && $('wN').value.trim()) $('wOk').click(); const z = it.findIndex(x => !(x.ml > 0)); if (z >= 0) return bad('毫升数要大于 0，不要的那一样点右边的减号', $('wIng').querySelector(`[data-m="${z}"]`));
      const w = shape(), use = it.filter(x => x.ml > 0), g = E.G[w.glass], tot = use.reduce((a, b) => a + b.ml, 0), room = roomOf(w.glass, w); if (!w.zh) return bad('还没写名字', $('wName')); if (!use.length) return bad('至少要有一样原料', $('wAdd'));
      if (tot > room) return bad(`一共 ${fmt(tot)} ml，${g.zh}${w.ice ? '加了冰以后' : ''}只装得下约 ${Math.floor(room / 5) * 5} ml，换大一点的杯子或减量`, $('wG'));
      const x = make({ ...w, id: edit ? d.id : newId(), items: use }); if (!d) store.set('draft', null); saveMine(x); dlg.close(); mode !== 'home' ? goHome(x.id) : toHome(x.id);
    };
  }
  function make(r) { r.mine = 1; r.en = ''; r.base = ''; r.src = ''; r.items = r.items.map(i => ({ id: i.id, ml: i.ml, tag: i.tag || (ing(i.id).fizz && r.how !== 'build' ? 'top' : '') })); r.taste = guess(r); const need = r.items.map(i => APP.custom[i.id]).filter(Boolean); if (need.length) r.own = Object.fromEntries(need.map(x => [x.id, x])); return r; }
  function keepMine() { store.set('mine', mine.map(({ _cup, _v, pal, ...d }) => d)); const id = deck[Math.round(at)] && deck[Math.round(at)].id; rebuild(); fillStrip(); list(); act = -1; const i = Math.max(0, deck.findIndex(d => d.id === id)); requestAnimationFrame(() => go(i, false)); }
  function saveMine(r) { if (!r.mine) return; const i = mine.findIndex(x => x.id === r.id); if (i >= 0) mine[i] = r; else mine.push(r); keepMine(); moreFont(r.zh + r.items.map(i => ing(i.id).zh).join('')); }
  function importer() { sheet(`<h2>粘贴分享码</h2><p>把朋友发来的整段配方贴进来就行。</p><textarea id="pT" rows="5" aria-label="分享码"></textarea><div class="btns"><p class="err" id="pE" role="alert"></p><button class="main" id="pGo" type="button">导入</button></div>`); $('pGo').onclick = () => { const m = $('pT').value.match(/(?:分享码：|#r-)\s*([a-z0-9]+)/i) || $('pT').value.match(/\b([a-z0-9]{16,})\b/i), d = m && decode(m[1]); if (!d) return $('pE').textContent = '没认出分享码，检查一下有没有贴全'; saveMine(d); dlg.close(); toHome(d.id); recipe(d); }; }

  /* 分享码：字节 -> 36 进制，只有小写字母和数字，可以放进网址 # 后面 */
  const IK = Object.keys(ING), GK = Object.keys(GARN), HK = ['build', 'shake', 'stir', 'muddle', 'blend'], TK = ['', 'top', 'float', 'pre', 'dash'];
  function encode(d) { const T = new TextEncoder(), b = [1, 1, GL.indexOf(d.glass), HK.indexOf(d.how), d.ice, (d.crushed ? 1 : 0) | (d.big ? 2 : 0), d.garn.length ? GK.indexOf(d.garn[0]) + 1 : 0, d.items.length], str = s => { const x = T.encode(s); b.push(x.length, ...x); }; for (const i of d.items) { const k = IK.indexOf(i.id), g = ingOf(d, i.id); b.push(k < 0 ? 255 : k, Math.min(255, Math.round(i.ml * 2) >> 4), (Math.round(i.ml * 2) & 15) << 4 | TK.indexOf(i.tag || '')); if (k < 0) { b.push(...rgb(g.color), Math.round(g.abv), ['tinted', 'cloudy', 'opaque', 'clear'].indexOf(g.look)); str(g.zh); } } str(d.zh); str((d.line || '').slice(0, 60)); let c = 7; for (const x of b) c = (c * 31 + x) & 255; b.push(c); let n = 0n; for (const x of b) n = n * 256n + BigInt(x); return n.toString(36); }
  function decode(s) {
    try {
      if (!s || s.length > 1500) return null; let n = 0n; for (const ch of s.toLowerCase()) n = n * 36n + BigInt(parseInt(ch, 36)); const b = []; while (n) { b.unshift(Number(n % 256n)); n /= 256n; } let c = 7; for (const x of b.slice(0, -1)) c = (c * 31 + x) & 255; if (c !== b.at(-1) || b[0] !== 1 || b[1] !== 1) return null; let p = 2; const T = new TextDecoder(), str = () => { const l = b[p++], x = T.decode(new Uint8Array(b.slice(p, p + l))); p += l; return x; }; const glass = GL[b[p++]], how = HK[b[p++]], ice = Math.min(20, b[p++]), fl = b[p++], gn = b[p++], k = b[p++], items = [], fresh = []; if (!glass || !how || !k || k > 60) return null;
      for (let i = 0; i < k; i++) { const id = b[p++], hi = b[p++], lo = b[p++], ml = ((hi << 4) | (lo >> 4)) / 2, tag = TK[lo & 15] || ''; if (id === 255) { const col = hex([b[p++], b[p++], b[p++]]), abv = Math.min(95, b[p++]), look = ['tinted', 'cloudy', 'opaque', 'clear'][b[p++]] || 'tinted', zh = str().slice(0, 8), was = customList.find(x => x.zh === zh && x.color === col && Math.round(x.abv) === abv && x.look === look), x = was || { id: 'u' + Date.now().toString(36) + i, zh, en: '', color: col, abv, look }; if (!was) fresh.push(x); items.push({ id: x.id, ml, tag }); } else { if (!IK[id]) return null; items.push({ id: IK[id], ml, tag }); } }
      const zh = str().slice(0, 6), line = str().slice(0, 60), same = DRINKS.find(d => d.zh.slice(0, 6) === zh && d.glass === glass && d.items.length === items.length && d.items.every((x, i) => x.id === items[i].id && Math.abs(x.ml - items[i].ml) < .6)); if (same) return same; const tot = items.reduce((a, x) => a + x.ml, 0); if (!zh || !(tot > 0) || tot > E.G[glass].cap * 1.7) return null; fresh.forEach(x => { customList.push(x); addCustom(x); }); if (fresh.length) store.set('ing', customList);
      const old = mine.find(m => m.zh === zh && encode(m) === s.toLowerCase()); return old || fit(make({ id: newId(), zh, line, glass, how: how === 'muddle' || how === 'blend' ? 'shake' : how, ice, crushed: fl & 1, big: fl >> 1 & 1, garn: gn && GK[gn - 1] ? [GK[gn - 1]] : [], items }));
    } catch { return null; }
  }

  /* 存图：把这一杯画成一张海报 */
  function portrait(cup, w, h, up = 0) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = cup.g, keep = [...cup.pos], hv = Math.max((g.H + 3.6) / (up ? .62 : .84), 16.5, g.rmax * 2 * 1.42 / (w / h)); cup.pos = [0, 0]; const th = E.theme; if (!up) E.theme = { ...th, ground: [1.04, 1.04, 1.04] }; E.snapshot(cup, { hv, cx: 0, cy: up ? -.40 : -.80, yc: 0, mid: g.H * .5, elev: .085 }, c); cup.pos = keep; E.theme = th; if (!up) { const x = c.getContext('2d'), q = x.createLinearGradient(0, h * .90, 0, h); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(1, '#fff'); x.fillStyle = q; x.fillRect(0, h * .90, w, h * .1 + 1); } return c; }
  async function picture(d, cup, score) {
    const s = 1080, h = 1440, cw = cv.width, ch = cv.height; cv.width = s; cv.height = h; const src = portrait(cup, s, h, 1); cv.width = cw; cv.height = ch; E.render(); // 借主画布按成品尺寸画，画完马上还原
    const c = document.createElement('canvas'); c.width = s; c.height = h; const x = c.getContext('2d'), V = k => getComputedStyle(document.documentElement).getPropertyValue(k), F = V('--disp'), I = V('--en'), B = V('--body'), ink = '#1b1b1a', soft = '#6f6f6b', acc = '#9c4122', m = 76, site = !window.claude && self === top && /^https?:$/.test(location.protocol) && !/^(localhost|127\.|\[)/.test(location.hostname) ? location.host : '';
    x.drawImage(src, 0, 0); x.textBaseline = 'alphabetic'; const T = (s, X, Y, f, col, al = 'left') => { x.font = f; x.fillStyle = col; x.textAlign = al; x.fillText(s, X, Y); return x.measureText(s).width; };
    T(d.zh, m - 4, 168, `400 88px ${F}`, ink); if (d.en) T(d.en, m, 232, `italic 400 46px ${I}`, soft); T('满上', s - m, 128, `400 36px ${F}`, ink, 'right'); if (score) { const w = T('分', s - m, 262, `400 26px ${B}`, soft, 'right'); T(String(score), s - m - w - 12, 262, `italic 400 116px ${I}`, acc, 'right'); }
    const L = [...(d.muddle ? [[d.muddle[1], d.muddle[2]]] : []), ...d.items.map(i => [ingOf(d, i.id).zh, i.say ? i.say.replace(/（.*/, '') : `${fmt(i.ml)} ml`])], two = L.length > 4, rows = two ? Math.ceil(L.length / 2) : L.length, rh = two ? 46 : 50, y0 = h - 74 - (rows - 1) * rh - (site ? 40 : 0), cw2 = two ? (s - m * 2 - 60) / 2 : s - m * 2; x.fillStyle = '#dadad6';
    for (let k = 0; k < L.length; k++) { const X = m + (k >= rows ? cw2 + 60 : 0), Y = y0 + (k % rows) * rh; x.fillStyle = '#dadad6'; x.fillRect(X, Y - 34, cw2, 1); T(L[k][0], X, Y, `400 25px ${B}`, ink); T(L[k][1], X + cw2, Y, `400 25px ${B}`, soft, 'right'); } if (site) T(site, m, h - 48, `400 22px ${B}`, soft);
    const ua = navigator.userAgent, wx = /MicroMessenger/i.test(ua), ios = /iP(hone|ad|od)/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), name = `${d.zh}.jpg`;
    sheet(`<h2>这一杯的海报</h2><p>${touch ? '长按图片，存到相册。' : '右键图片可以另存。'}</p><img alt="${esc(d.zh)}的海报" src="${c.toDataURL('image/jpeg', .92)}">${wx ? '' : '<div class="btns"><button class="main" id="pSave" type="button">下载图片</button></div>'}`); const b = $('pSave'); if (!b) return; // 微信里点下载没有反应，只留长按
    const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .92)), file = new File([blob], name, { type: 'image/jpeg' });
    if (window.claude && claude.use) { b.parentNode.hidden = true; const dl = await claude.use('downloads').catch(() => null); if (dl) { b.parentNode.hidden = false; b.onclick = () => dl.save({ filename: name, data: blob }).catch(() => { b.textContent = '没有保存，长按图片也可以'; }); } }
    else if (ios && navigator.canShare && navigator.canShare({ files: [file] })) { b.textContent = '存到相册或分享'; b.onclick = () => navigator.share({ files: [file] }).catch(() => { }); }
    else b.onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
  }

  /* ================= 酒单列表 ================= */
  const F = { taste: new Set(), base: '', own: false, q: '' }; 
  function chips() { $('fTaste').innerHTML = TASTES.map(t => `<button type="button" data-t="${t}" aria-pressed="${F.taste.has(t)}">${t}</button>`).join(''); const m = mine.length ? { mine: '我的配方' } : {}; $('fBase').innerHTML = `<button type="button" data-o="1" aria-pressed="${F.own}">我家能调的</button>` + Object.entries({ ...m, ...BASES }).map(([k, v]) => `<button type="button" data-b="${k}" aria-pressed="${F.base === k}">${v}</button>`).join(''); }
  function list() {
    pk.open && pk.close(); if (!own.size) F.own = false; $('iAll').textContent = `全部 ${deck.length} 杯`; if (F.base === 'mine' && !mine.length) F.base = ''; chips(); const q = F.q.trim().toLowerCase(), hit = d => [...F.taste].every(t => d.taste.includes(t)) && (!F.base || (F.base === 'mine' ? d.mine : (d.base || '').split(' ').includes(F.base))) && (!q || [d.zh, d.en, ALIAS[d.id], ...(d.by ? [MASTERS[d.by].zh, MASTERS[d.by].en, '大师'] : []), ...d.items.flatMap(i => { const g = ingOf(d, i.id); return [g.zh, g.en, ALIAS[i.id]]; }), ...(d.muddle ? [d.muddle[1], ALIAS[d.muddle[0]]] : []), ...d.garn.map(g => GARN[g]), d.rim, ...(d.add || []).map(x => x[0]), d.salt && '盐'].some(x => x && x.toLowerCase().includes(q))); let L = deck.map((d, i) => ({ d, i, m: own.size ? lack(d) : null })).filter(x => hit(x.d)); if (F.own && own.size) L = L.filter(x => x.m.length <= 1).sort((a, b) => a.m.length - b.m.length || a.i - b.i);
    if (tab === 'M') return masterWall(); if (tab === 'B' && !dead) return shelfWall(); const can = L.filter(x => x.m && !x.m.length).length; $('lCount').textContent = F.own && own.size ? `${can} 杯现在就能调，${L.length - can} 杯只差一样` : L.length ? `${L.length} 杯，${dead ? '都能看配方' : '每一杯都能上手调'}` : '0 杯'; $('none').hidden = L.length > 0; $('none').textContent = q && !F.taste.size && !F.base && !F.own ? `没找到“${F.q.trim()}”。换个叫法试试，或者去自由调里自己来一杯。` : '没有同时符合的酒。少选一个条件试试，或者去自由调里自己来一杯。'; const tip = F.own && own.size ? buyTip() : []; $('buy').textContent = tip.length ? `最值得添的：${tip.map(([i, n]) => `${nameOf(i)}（多 ${n} 杯）`).join('，')}` : '';
    const best = store.get('best', {});
    $('grid').innerHTML = L.map(({ d, m }, n) => { const tag = m && !m.length ? '现在能调' : m && m.length === 1 ? `差${nameOf(m[0])}` : d.mine ? '我的配方' : ''; return card(n, d.id, d.zh, d.en || '自己的配方', `${d.taste.slice(0, 3).join('、')}　${abvText(d)}${best[d.id] ? `　最好 ${best[d.id]} 分` : ''}${tag ? `　${tag}` : ''}`); }).join('');
    if (!dead) WALL.set(L.map(({ d, m }) => ({ key: d.id, d, name: d.zh, hot: !!(m && m.length < 2 || d.mine), sub: m && !m.length ? '能调' : m && m.length === 1 ? `差${nameOf(m[0])}` : d.mine ? '我的配方' : best[d.id] ? `${abvText(d)}　${best[d.id]} 分` : byZh(d) || abvText(d), make: () => cupBody(d) })), {});
  }
  const card = (n, id, zh, en, f, more = '') => `<li><button class="card" type="button" data-n="${n}" data-id="${esc(id)}"${more}><h3>${esc(zh)}</h3><p class="en">${esc(en)}</p><p class="f">${esc(f)}</p></button></li>`;
  const cupBody = d => { const c = cupOf(d), g = c.g; return { cup: c, H: g.H + (d.garn.length ? 2.5 : .6), r: g.rmax + (d.garn.some(x => /^(orange|blood|lime|lemon|grapefruit|pineapple)$/.test(x)) ? 1.1 : .35) }; };

  /* ================= 我的酒柜：一格一瓶，家里有的亮着灯 ================= */
  let tab = 'A', kind = '', who = '';
  function setTab(v) { if (tab === v) return; tab = v; for (const k of ['A', 'M', 'B']) { $('tab' + k).setAttribute('aria-pressed', v === k); $('for' + k).hidden = v !== k; } list(); if ($('list').getBoundingClientRect().top < 0) $('list').scrollIntoView({ behavior: 'instant' }); dirty = true; }
  $('tabA').onclick = () => { setTab('A'); SND.tick(); }; $('tabM').onclick = () => { setTab('M'); SND.tick(); }; $('goMas').onclick = () => toList('M');
  const byZh = d => d.by ? MASTERS[d.by].zh : '', ext = (u, s) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(s)}</a>`;
  function masterWall() {
    const ids = Object.keys(MASTERS), L = DRINKS.filter(d => d.by && (!who || d.by === who)).sort((a, b) => ids.indexOf(a.by) - ids.indexOf(b.by)), best = store.get('best', {}), m = MASTERS[who], x = $('fWho').scrollLeft;
    $('fWho').innerHTML = ['', ...ids].map(k => `<button type="button" data-k="${k}" aria-pressed="${who === k}">${k ? esc(MASTERS[k].nick) : '全部'}</button>`).join(''); $('fWho').scrollLeft = x; $('none').hidden = true; $('lCount').textContent = m ? `${L.length} 杯` : `${ids.length} 位调酒师，${L.length} 杯，${dead ? '都能看配方' : '都能上手调'}`;
    $('mBio').innerHTML = m ? `<b>${esc(m.zh)}</b><span class="nb">${esc(m.en)}</span><br>${esc(m.line)}<br>${m.ig ? ext(`https://www.instagram.com/${m.ig}/`, `Instagram @${m.ig}`) : ''}${[m.url].flat().map((u, i, a) => ext(u, a.length > 1 ? `头衔出处${'一二'[i]}` : '这些头衔的出处')).join('')}` : '配方来自本人、酒吧、比赛和酒类媒体公开的资料，每杯注明出处。画面和介绍是我们自己做的，和他们没有合作关系。';
    $('grid').innerHTML = L.map((d, n) => card(n, d.id, d.zh, d.en, `${byZh(d)}　${abvText(d)}`)).join(''); if (!dead) WALL.set(L.map(d => ({ key: d.id, d, name: d.zh, sub: who ? abvText(d) : byZh(d), hot: false, make: () => cupBody(d) })), {});
  }
  $('fWho').onclick = e => { const b = e.target.closest('button'); if (!b) return; who = b.dataset.k; masterWall(); const f = $('fWho'), n = f.querySelector('[aria-pressed=true]'); n.focus({ preventScroll: true }); const r = n.getBoundingClientRect(), l = r.left - f.getBoundingClientRect().left; if (l < 24 || r.right > innerWidth - 24) f.scrollBy({ left: l - innerWidth * .38, behavior: calm.matches ? 'instant' : 'smooth' }); };
  $('tabB').onclick = () => { dead ? cabinet() : setTab('B'); SND.tick(); };
  const stock = () => [...allIng(), ...Object.entries(FRESH).map(([id, zh]) => ({ id, zh, cat: '其他', fresh: 1 }))], KINDS = () => [...CATS, ...(Object.keys(APP.custom).length ? ['自己加的'] : [])];
  function shelfStat() {
    const can = deck.filter(d => !lack(d).length).length, tip = own.size ? buyTip() : []; $('lCount').textContent = own.size ? `家里有 ${own.size} 样，现在能调 ${can} 杯${tip[0] ? `。再添一样${nameOf(tip[0][0])}，能多调 ${tip[0][1]} 杯` : ''}` : '点一下你家里有的，那一格就亮灯';
    $('bGo').textContent = can ? `看这 ${can} 杯` : '看还差什么'; $('bGo').disabled = !own.size; $('bClr').hidden = !own.size; $('none').hidden = true;
  }
  const bSub = g => own.has(g.id) ? '家里有' : g.fresh ? '鲜' : g.abv >= .5 ? `${fmt(g.abv)} 度` : '无酒精';
  function shelfWall() {
    if (kind && !KINDS().includes(kind)) kind = ''; $('fKind').innerHTML = ['', ...KINDS()].map(k => `<button type="button" data-k="${esc(k)}" aria-pressed="${kind === k}">${esc(k || '全部')}</button>`).join('');
    const order = KINDS(), l = stock().filter(g => !kind || g.cat === kind).sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat)); $('grid').innerHTML = l.map((g, n) => card(n, g.id, g.zh, g.en || '', bSub(g), ` aria-pressed="${own.has(g.id)}"`)).join('');
    WALL.set(l.map(g => ({ key: 'b-' + g.id, g, name: g.zh, sub: bSub(g), hot: own.has(g.id), off: !own.has(g.id), make: () => bottleBody(g) })), { tall: true }); shelfStat();
  }
  function flip(id, b) {
    own.has(id) ? own.delete(id) : own.add(id); store.set('own', [...own]); SND.unlock(); own.has(id) ? SND.clink(.35, true) : SND.tick(); buzz(8); b.setAttribute('aria-pressed', own.has(id));
    const it = WALL.at(+b.dataset.n); if (it) { it.off = !own.has(id); it.hot = !it.off; it.sub = bSub(it.g); b.lastElementChild.textContent = it.sub; } WALL.touch(); shelfStat(); dirty = true;
  }
  $('fKind').onclick = e => { const b = e.target.closest('button'); if (!b) return; const x = $('fKind').scrollLeft; kind = b.dataset.k; shelfWall(); $('fKind').scrollLeft = x; $('fKind').querySelector('[aria-pressed=true]').focus({ preventScroll: true }); };
  $('bGo').onclick = () => { F.own = own.size > 0; F.q = $('q').value = ''; F.taste.clear(); F.base = ''; toList(); list(); }; $('bClr').onclick = () => { own.clear(); store.set('own', []); shelfWall(); $('tabB').focus({ preventScroll: true }); };
  /* 立着的瓶子：标签竖着写，瓶口有盖 */
  const TAG = new Map(); function wallTag(g) {
    let L = TAG.get(g.id); if (L) { TAG.delete(g.id); TAG.set(g.id, L); return L.tex; } const F = getComputedStyle(document.documentElement).getPropertyValue('--disp');
    L = E.canvasTex(512, 215, (c, w, h) => { c.translate(0, h); c.scale(1, -1); c.fillStyle = '#fdfcf8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#9c4122'; c.lineWidth = 2.5; c.strokeRect(w / 2 - 62, 12, 124, h - 24); const n = [...g.zh].slice(0, 6), z = Math.min(58, (h - 44) / n.length); c.fillStyle = '#1b1b1a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `500 ${z * .94}px ${F}`; n.forEach((s, i) => c.fillText(s, w / 2, h / 2 + (i - (n.length - 1) / 2) * z)); });
    if (TAG.size > 40) { const [k, o] = TAG.entries().next().value; E.freeType(o.tex); TAG.delete(k); } TAG.set(g.id, L); return L.tex;
  }
  function bottleBody(g) {
    if (g.fresh) { const c = new E.Cup('rocks'); if (g.id === 'mint') for (const s of [0, 1]) garnish(c, 'mint', false); else (MUDDLE[g.id] || MUDDLE.ginger)(c); c.mudT = 0; return { cup: c, H: g.id === 'mint' ? 11.5 : 9, r: 4.4 }; }
    const big = g.cat === '果汁' || g.cat === '其他', c = hexLin(g.color), clear = g.look === 'clear', milk = { cloudy: .72, opaque: 1, foam: 1 }[g.look] || 0, I = [0, 0, 0], at = E.trs(I, I, 1), tint = clear ? [.55, .56, .55] : c.map(x => clamp(x, .03, .9));
    const tools = [{ m: big ? 'carafe' : 'bottle', at, vial: 1, col: clear ? SPK.clear : c.map(x => clamp(x, .012, .97)), spec: milk, trans: .8 }]; if (big) return { tools, tint, H: 13.4, r: 4.5, foot: 3.9 };
    const [kx, ky] = { 利口酒: [1.16, .86], 气泡: [.86, .80], 糖浆: [.98, .74] }[g.cat] || [1, 1], K = [kx, ky, kx]; tools[0].at = E.trs(I, I, K);
    const cap = g.cat === '气泡' ? [.80, .66, .36] : g.cat === '糖浆' ? [.62, .36, .16] : ['利口酒', '葡萄酒和清酒', '苦精'].includes(g.cat) ? [.34, .09, .035] : [.035, .035, .036]; tools.push({ m: 'label', at: E.trs(I, [0, Math.PI, 0], K), t: { get tex() { return wallTag(g); } }, spec: .06 }, { m: 'stick', at: E.trs([0, 23.4 * ky, 0], I, [1.45 * kx, 2.5 * ky, 1.45 * kx]), col: cap, spec: .7 }, { m: 'sphere', at: E.trs([0, 25.9 * ky, 0], I, [1.45 * kx, .30, 1.45 * kx]), col: cap, spec: .7 });
    return { tools, tint, H: 26.3 * ky, r: 3.6 * kx, foot: 3.3 * kx };
  }

  /* ================= 推进一格看 ================= */
  const pk = $('pk'); let pi = -1;
  function peekAt(i) { const it = WALL.at(i); if (!it || !it.d) return; pi = i; const d = it.d; $('kName').textContent = d.zh; $('kEn').textContent = d.en || ''; $('kEn').hidden = !d.en; $('kBy').textContent = d.by ? (d.team || `${byZh(d)}的作品`) + (d.year ? `，${d.year} 年` : '') : ''; $('kBy').hidden = !d.by; $('kLine').textContent = d.line || ''; $('kFacts').textContent = `${d.taste.slice(0, 4).join('、')}　${abvText(d)}`; const on = document.activeElement; $('kPrev').disabled = !i; $('kNext').disabled = i >= WALL.items.length - 1; if (pk.open && on && on.disabled) $('kName').focus({ preventScroll: true }); if (!pk.open) { pk.showModal(); $('kName').focus({ preventScroll: true }); } document.documentElement.classList.add('pk'); WALL.open(i, $('kInfo')); dirty = true; SND.tick(); }
  const step_ = n => { const i = pi + n; if (WALL.at(i)) peekAt(i); };
  pk.addEventListener('close', () => { document.documentElement.classList.remove('pk'); WALL.close(mode !== 'home'); dirty = true; const b = $('grid').querySelector(`[data-n="${pi}"]`); if (b && mode === 'home') { b.focus({ preventScroll: true }); const r = b.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) b.scrollIntoView({ block: 'center', behavior: 'instant' }); } });
  $('kX').onclick = () => pk.close(); $('kPrev').onclick = () => step_(-1); $('kNext').onclick = () => step_(1); $('kGo').onclick = () => open('mix-' + WALL.at(pi).d.id); $('kRec').onclick = () => recipe(WALL.at(pi).d);
  pk.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step_(1); else if (e.key === 'ArrowLeft') step_(-1); else return; e.preventDefault(); }); pk.addEventListener('wheel', e => { if (!e.target.closest('#kInfo')) e.preventDefault(); }, { passive: false });
  { const st = $('kStage'); let q = null; st.addEventListener('pointerdown', e => { if (e.button) return; q = { x: e.clientX, y: e.clientY, id: e.pointerId, t: e.timeStamp }; try { st.setPointerCapture(e.pointerId); } catch { } }); st.addEventListener('pointermove', e => { if (q && q.id === e.pointerId) { const x = e.clientX - q.x, it = WALL.at(pi); WALL.orbit(-x * 1.3, -(e.clientY - q.y) * .9); if (it && it.body && it.body.cup) it.body.cup.push[0] += clamp(e.movementX * .03, -.6, .6); dirty = true; } else if (!q && e.pointerType === 'mouse') { WALL.orbit((e.clientX - W * .35) * .30, (e.clientY - H * .5) * .16); dirty = true; } });
    const up = e => { if (!q || q.id !== e.pointerId) return; const x = e.clientX - q.x, y = e.clientY - q.y, far = Math.abs(x) > Math.min(110, W * .22) || Math.abs(x) > 36 && e.timeStamp - q.t < 260; q = null; WALL.orbit(0, 0); dirty = true; if (e.type === 'pointerup') { if (far && Math.abs(x) > Math.abs(y)) step_(x < 0 ? 1 : -1); else if (y > 90 && Math.abs(y) > Math.abs(x)) pk.close(); } }; for (const n of ['pointerup', 'pointercancel']) st.addEventListener(n, up); }

  $('fTaste').onclick = e => { const b = e.target.closest('button'); if (!b) return; const t = b.dataset.t, x = $('fTaste').scrollLeft; F.taste.has(t) ? F.taste.delete(t) : F.taste.add(t); list(); $('fTaste').scrollLeft = x; $('fTaste').querySelector(`[data-t="${t}"]`).focus({ preventScroll: true }); }; $('fBase').onclick = e => { const b = e.target.closest('button'); if (!b) return; const x = $('fBase').scrollLeft; if (b.dataset.o) { if (!own.size) return cabinet(1); F.own = !F.own; } else F.base = F.base === b.dataset.b ? '' : b.dataset.b; list(); $('fBase').scrollLeft = x; const f = $('fBase').querySelector(b.dataset.o ? '[data-o]' : `[data-b="${b.dataset.b}"]`); f && f.focus({ preventScroll: true }); };
  /* 拼音还没选定汉字时先不搜 */
  { const go = () => { F.q = $('q').value; list(); }; $('q').oninput = e => { if (!e.isComposing) go(); }; $('q').addEventListener('compositionend', go); $('q').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) e.target.blur(); }); }
  $('wPaste').onclick = importer; $('write').onclick = () => compose_(); $('grid').onclick = e => { const b = e.target.closest('.card'); if (!b) return; if (dead) return recipe(find(b.dataset.id)); tab === 'B' ? flip(b.dataset.id, b) : peekAt(+b.dataset.n); };
  addEventListener('claude:export', e => e.detail.setRows('#grid', deck.map(d => ({ 酒名: d.zh, 英文: d.en, 口味: d.taste.join(' '), 杯子: E.G[d.glass].zh, 配方: lines(d).join('，'), 做法: stepText(d).join('；') }))));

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
    if (!E.ready) { try { if (E.compiled()) { warm(); cv.style.opacity = 1; } } catch (e) { console.error(e); live = false; cancelAnimationFrame(raf); noGL(); } return; }
    const home = mode === 'home', hh = geo.hero || H, heroOn = !home || scrollY <= hh + 44 && WALL.peek.k < .6, wallOn = home && WALL.visible(); coverd = home && !heroOn;
    if (home) { const lt = Math.round(clamp($('list').getBoundingClientRect().top, 0, H)); if (lt !== clipH) { clipH = lt; const h = $('hero'); h.style.clipPath = lt < H ? `inset(0 0 ${H - lt}px 0)` : ''; } }
    if (home && (coverd && !wallOn) !== hid) { hid = !hid; cv.style.visibility = hid ? 'hidden' : ''; } if (home && hid && !dirty) { quiet = 0; drawn = false; return; }
    const busy = wallOn && WALL.update(dt); if (home) { if (heroOn) homeFrame(dt); } else { barFrame(dt); if (cur && cur.t === 'free') stat(); }
    if (!dirty && !busy && (!heroOn || still())) { if (quiet++ > 30) { drawn = false; return; } } else quiet = 0; if (drawn && !dlg.open) watchPace(ms); // 只拿真正画过的帧来判断快慢
    if (heroOn) E.step(dt); else E.time += dt; if (wallOn) WALL.prep(); if (heroOn) E.render(); if (wallOn) WALL.draw(heroOn); dirty = false; drawn = true; if (!shown) { shown = true; shownT = t; document.body.classList.add('ready'); if (home && !act && !calm.matches && !store.get('peek', 0)) { peek = 2.3; store.set('peek', 1); } }
  }
  /* 趁空把后面的杯子一只一只先调好，滑到格子柜时就不用等 */
  let clipH = -1, shown = false; function warm() { const o = [act + 1, act - 1, act + 2, ...deck.keys()].filter(i => deck[i]); const f = () => { const i = o.shift(); if (i === undefined) return; const d = deck[i]; if (!d || d._cup) return f(); if (mode !== 'home' || Math.abs(vPrev) > .01) { o.unshift(i); return setTimeout(f, 400); } cupOf(d); setTimeout(f, 90); }; setTimeout(f, 200); }
  let live = false; const start = () => { if (!live) return; cancelAnimationFrame(raf); last = performance.now(); pace.skip = 20; dirty = true; raf = requestAnimationFrame(frame); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(raf); hold(false); SND.pause(); } else { start(); SND.resume(); if (mode !== 'home') wake(true); if (live && E.gl.isContextLost()) watchLost(); } });
  /* 画面断了三秒还没自己恢复，就请用户点一下刷新 */
  let lostT; const watchLost = () => { clearTimeout(lostT); lostT = setTimeout(() => { if (document.hidden || !E.gl.isContextLost() || $('lost')) return; const b = document.createElement('button'); b.id = 'lost'; b.className = 'main'; b.type = 'button'; b.textContent = '画面断了，点这里刷新'; b.onclick = () => location.reload(); document.body.append(b); }, 3000); };
  let rT; const onSize = () => {
    const w = cv.clientWidth, was = W; size(); if (w !== was || !WALL.L.h) WALL.layout(); else WALL.peek.on && WALL.aim(); pageW = 0; geo.note = 0; pace.skip = 40;
    if (w !== was && mode === 'home') { const i = Math.max(0, act), f = () => { pageW = 0; strip.scrollLeft = i * pw(); }; f(); clearTimeout(rT); rT = setTimeout(f, 200); }
  }; new ResizeObserver(() => { needSize = true; if (!live) onSize(); }).observe(cv); // 留到下一帧开头再改尺寸，改完马上重画，不会闪黑

  /* 画不出 3D：酒谱、配方、酒柜照常能用 */
  function noGL() {
    dead = true; document.body.classList.add('no3d'); const f = document.createElement('div'); f.id = 'fail'; f.textContent = '这个浏览器画不出 3D 杯子，酒谱和配方还能照常看。换新版 Safari 或 Chrome 就能上手调。'; $('hero').append(f);
    if (mode !== 'home') { history.replaceState(null, '', bare()); leave(); } list(); setActive(Math.max(0, act));
  }
  /* 网页字体只取用得到的那几百个字，一次请求，几十 KB。取不到就用系统自带的宋体和楷体。
     自己写的酒名可能有生僻字，那时才去取整套 */
  let sayT = '', fullF = 0; const css = q => new Promise(r => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?' + q + '&display=swap'; l.onload = () => r(1); l.onerror = () => r(0); document.head.append(l); });
  const relabel = () => { LAB.forEach(L => E.freeType(L.tex)); LAB.clear(); TAG.forEach(L => E.freeType(L.tex)); TAG.clear(); WALL.relabel(); geo.dirty = dirty = true; geo.note = 0; };
  function moreFont(s) { if (!sayT || fullF || [...s].every(c => c < '\u3400' || sayT.includes(c))) return; fullF = 1; css('family=Noto+Serif+SC').then(() => document.fonts.load('40px "Noto Serif SC"', s)).then(relabel).catch(() => { }); }
  function fonts() {
    const uniq = s => [...new Set(s.replace(/\s/g, ''))].sort().join(''), han = f => String(f).replace(/[^\u3400-\u9fff]/g, '');
    const say = uniq(DRINKS.map(d => d.zh + d.garn.map(g => GARN[g]).join('') + (d.muddle ? d.muddle[1] : '') + (d.rim || '')).join('') + Object.values(ING).map(g => g.zh).join('') + Object.values(E.G).map(g => g.zh).join('') + CATS.join('') + Object.values(MASTERS).map(m => m.zh).join('') + '大师' + han(verdict) + han(VES) + Object.values(TXT).map(han).join('') + '自己加的“”' + '满上今晚天，调一杯。酒单自由好了示范倒甩滴加碎冰放块大往里搅拌摇打成沙滤进子捣压蘸边怎么做我的柜写份配方改给这起个名字原料粘贴分享码链接不完整选瓶按住海报0123456789'), hand = uniq(han(NOTE) + '，让它自己沉下去贴着勺背铺上去摇出一层细泡沫倒慢一点，留住气泡糖浆重会先底现挤的最好冰过更喝手稳看刻度线点就够大块化得放足酒才不淡杯壁转留在外面闻到香味停把汁水压出来咸口酸后笔气完');
    sayT = say; Promise.all([css('family=Noto+Serif+SC&text=' + encodeURIComponent(say)), css('family=Instrument+Serif:ital@1'), css('family=Long+Cang&text=' + encodeURIComponent(hand)), [...mine.map(d => d.zh), ...customList.map(c => c.zh)].some(s => [...s].some(c => c >= '\u3400' && !say.includes(c))) ? css('family=Noto+Serif+SC') : 0])
      .then(() => Promise.all([document.fonts.load('40px "Noto Serif SC"', '满上'), document.fonts.load('italic 40px "Instrument Serif"', 'A')])).then(() => relabel()).catch(() => { });
  }
  function boot() {
    size(); WALL.init({ W: () => W, H: () => H, q: base, bw: () => E.gl.drawingBufferWidth, calm: () => calm.matches, paused: () => dlg.open, budget: () => (touch ? [4, 3, 2, 1, 1] : [7, 5, 3, 2, 1])[level] }); fillStrip(); let ok = false; try { ok = E.setup(cv); } catch (e) { console.error(e); } live = ok; size(); if (ok) list();
    if (!ok) { noGL(); route(); return; }
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); cancelAnimationFrame(raf); SND.pour(0, 0); watchLost(); }); cv.addEventListener('webglcontextrestored', () => { clearTimeout(lostT); $('lost') && $('lost').remove(); E.lost(); LAB.clear(); TAG.clear(); WALL.lost(); for (const d of [...deck, FREE]) if (d._cup) d._cup.ltex = null; for (const x of WALL.items) if (x.body && x.body.cup) x.body.cup.ltex = null; for (const c of [work, serve, ...undo.map(u => u.cup)]) if (c) c.ltex = null; E.setup(cv); start(); });
    fonts();
    route(); if (mode === 'home') setActive(Math.round(at)); start();
  }
  Object.assign(APP, { encode, decode, stepsOf, spec, find, pace, view, hold, nearest, vec });
  for (const [k, f] of Object.entries({ cur: () => cur, serve: () => serve, work: () => work, log: () => log, level: () => level, mode: () => mode })) Object.defineProperty(APP, k, { get: f });
  boot();
})();

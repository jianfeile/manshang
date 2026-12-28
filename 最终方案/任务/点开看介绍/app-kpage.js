  /* ---------- 点开一样原料：下面（电脑上是右边）是长介绍，瓶子旁边摆一杯或者另一瓶，讲到哪换到哪 ---------- */
  let tapOwn = false, cDraw = null; const kRoll = $('kRoll'), kLong = () => pk.classList.contains('long'), kPane = {
    getBoundingClientRect() { const r = $('kInfo').getBoundingClientRect(); return !kLong() || r.left > W * .3 ? r : { left: r.left, top: Math.max(r.top, $('kSheet').getBoundingClientRect().top) }; },
    /* 纸往上推的时候瓶子不缩小，跟着往上走，酒标和杯子一直看得清 */
    get fit() { const r = $('kInfo').getBoundingClientRect(); return kLong() && r.left <= W * .3 ? r.top + $('kGap').offsetHeight : 0; } };
  $('bTap').onclick = e => { const b = e.target.closest('button'); if (!b) return; tapOwn = b.dataset.t === '1'; $('bTap').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); shelfStat(); SND.tick(); };
  const kMineLine = id => { const t = ABOUT.mine(id, openAt()[id], leftOf(id)) || kMore0; $('kMine').textContent = t; $('kMine').hidden = !t; };
  const openAt = () => Object.fromEntries(Object.entries(obj('opened')).filter(x => x[1] > 1e12)); let kUsed = [];
  const kAmt = i => i ? amt(i).replace(/（约.*?）$/, '').replace(/ml/g, '毫升').replace(/^(\S+) 甩$/, '甩 $1 下').replace(/^(?=[\d¼½¾]|满|约)/, '放 ').replace('放 约', '放约').replace('放 满', '放满') : '';
  const kUse = (d, id) => { const i = d.items.find(x => x.id === id); return i ? kAmt(i) : d.muddle && MUD[d.muddle[0]] === id ? `放 ${d.muddle[2]}` : d.garn.includes(id) ? '当装饰' : ''; };
  /* 酒名底下那一句：添上它能多调几杯，或者酒单里几杯用到它 */
  const kCan = () => deck.filter(d => !lack(d).length).length, kMoreSay = (g, n) => { let m = 0; if (own.size && !own.has(g.id)) { const had = kCan(); own.add(g.id); m = kCan() - had; own.delete(g.id); } return m > 0 ? `照你家现在有的，添上它能多调 ${m} 杯` : n ? `酒单里有 ${n} 杯用到它` : ''; };
  /* 单子上“放多少”和“家里还差几样”，照现在的重写一遍：刚记了家里有、刚换了单位，都会变 */
  function kRows() { const it = WALL.at(pi); if (it && it.g) for (const li of $('kMore').querySelectorAll('[data-k="tiao"] .uses li')) { const d = find(li.querySelector('[data-d]').dataset.d); if (!d) continue; li.querySelector('.lk').textContent = ABOUT.lack(own.size ? lack(d).length : -1); li.querySelector('span').textContent = kUse(d, it.g.id); } }
  /* 苹果的浏览器不会自己补位：上头的字多了少了，正读着的那一段别跟着跳 */
  const kNeed = g => { const s = kAt && $('kMore').querySelector(`section[data-k="${kAt}"]`), y = s && s.getBoundingClientRect().top; kMore0 = kMoreSay(g, kUsed.length); kMineLine(g.id); kRows(); const n = s ? s.getBoundingClientRect().top - y : 0; if (n) kRoll.scrollTop += n; };
  function kPage(it) {
    sipOff(); dotOff(); const g = it.card ? null : it.g, stay = kStay && kRoll.scrollTop > 40 ? kAt : '', was = [...$('kMore').querySelectorAll('.nums i')].map(x => x.style.getPropertyValue('--k')); kStay = false; $('kSay').hidden = $('kMine').hidden = $('kAka').hidden = true; $('kCap').textContent = ''; g ? $('kAka').after($('kBy')) : $('kLine').before($('kBy')); g ? $('kLine').before($('kFacts')) : $('kAka').after($('kFacts')); if (!g) { $('kMore').innerHTML = it.card && it.card().more || ''; kRoll.scrollTop = 0; return; }
    const used = usedIn(g).map(d => { const i = d.items.find(x => x.id === g.id); return { id: d.id, zh: d.zh, by: d.by, mine: d.mine, ml: i ? i.ml * (BIT.has(g.id) && i.ml <= 3 ? .7 : 1) : 0, amt: kUse(d, g.id), say: (d.taste || []).slice(0, 3).join('、'), lack: own.size ? lack(d).length : -1 }; }).sort((a, b) => !!a.by - !!b.by || b.ml - a.ml);
    const pal = {}; for (const d of usedIn(g)) for (const x of new Set(d.items.map(i => i.id))) if (x !== g.id && x !== 'water' && ING[x]) pal[x] = (pal[x] || 0) + 1; const best = Object.entries(pal).sort((a, b) => b[1] - a[1])[0]; kMore0 = kMoreSay(g, used.length); kSayOff();
    const by = BOT.has(g.id) ? BOT.DEF[g.id] : null, brand = !!by && !!by.zh && !/^(现榨|自制|新鲜|冷泡|一[只颗]|鲜)/.test(by.zh); kUsed = used; const P = ABOUT.page(g, { flat: dead || !BOT.has(g.id), used, brand, top: used.find(u => !u.mine) || used[0], pal: best && [...best, used.length], opened: openAt()[g.id], left: leftOf(g.id) }), T = ABOUT.T[g.id]; $('kBy').textContent = [brand && !dead && by.zh !== g.zh && `瓶子是照着${(T && T.by || by.zh).replace(/^(?=[A-Za-z])/, ' ')}做的${by.abv && Math.abs(by.abv - g.abv) > .4 ? `，那瓶 ${fmt(by.abv)} 度` : ''}。`, by && T && T.dots && !dead && '瓶身上有小圆点，点哪儿讲哪儿。'].filter(Boolean).join(''); $('kBy').hidden = !$('kBy').textContent;
    kMineLine(g.id); $('kLine').textContent = P.one || (g.cat === '自己加的' ? '这是你自己加的。' : `这一样的介绍还没写，先看看${[!g.fresh && '它的数字', used.length && '拿它调什么'].filter(Boolean).join('，和')}。`); $('kFacts').textContent = P.warn; $('kSay').hidden = !P.say; $('kAka').textContent = P.aka; $('kAka').hidden = !P.aka; $('kMore').innerHTML = P.html; kFontHere(T); kRoll.scrollTop = 0; kAt = kLock = ''; if (!calm.matches) { const l = [...$('kMore').querySelectorAll('.nums i')], to = l.map(x => x.style.getPropertyValue('--k')); l.forEach((x, i) => x.style.setProperty('--k', was[i] || 0)); $('kMore').offsetWidth; requestAnimationFrame(() => l.forEach((x, i) => x.style.setProperty('--k', to[i]))); } sipOn(it, used); dotOn(it); const nx = stay && [...$('kMore').querySelectorAll('.jump button')].find(b => b.dataset.ks.split(' ').includes(stay)); if (nx) kJump(nx.dataset.j, 'instant'); kSpy(); if (pk.open && !pk.contains(document.activeElement)) $('kName').focus({ preventScroll: true });
  }
  /* 网页字体只装了用得到的字，介绍里新冒出来的在这儿补。不补的话，苹果手机上一句话里半截宋体、半截黑体 */
  const kFont = s => { const miss = [...new Set(s)].filter(c => c > ' ' && !sayT.includes(c)).sort().join(''); if (!sayT || !miss || fullF) return; sayT += miss; css('family=Noto+Serif+SC&text=' + encodeURIComponent(miss)); };
  const kFontHere = T => kFont([...$('kSheet').querySelectorAll('#kLine,#kMore :is(h3,dt,.keys,.where,.trap b,.left label,.uses b)')].map(x => x.textContent).join('') + (T && T.dots || []).map(d => d[2]).join(''));
  /* 转屏、展开、合上以后字重新排过，回到刚才读的那一段 */
  let kPos = null, kPT = 0; const kHere = () => { const y = kRoll.getBoundingClientRect().top + 60; let a = null; if (kRoll.scrollTop > 4) for (const x of $('kMore').querySelectorAll('h3,p,li,dt,dd')) { const r = x.getBoundingClientRect(); if (!r.height) continue; if (r.top > y) break; a = [x, (y - r.top) / r.height]; } return { w: kRoll.clientWidth, a }; };
  new ResizeObserver(() => { const p = kPos, w = kRoll.clientWidth; if (!p || !w || p.w === w) return; kPos = null; if (!p.a || !p.a[0].isConnected) return; const r = p.a[0].getBoundingClientRect(); kRoll.scrollTop += r.top + Math.min(p.a[1], 1.4) * r.height - kRoll.getBoundingClientRect().top - 60; }).observe(kRoll);
  let kStay = false, kMore0 = ''; const kJump = (k, how) => { const s = $('kMore').querySelector(`section[data-k="${k}"]`); if (!s) return; kLock = k; kSpy(); kRoll.scrollTo({ top: kRoll.scrollTop + s.getBoundingClientRect().top - kRoll.getBoundingClientRect().top - 40, behavior: how || (calm.matches ? 'instant' : 'smooth') }); };
  let kAt = '', kT = 0, kPick = {}, kOffs = {}, kLock = ''; for (const n of ['wheel', 'touchmove', 'keydown', 'pointerdown']) pk.addEventListener(n, () => { kLock = ''; }, { passive: true, capture: true }); function kSpy() {
    const h = kRoll.clientHeight, base = Math.min(150, h * .3), rest = kRoll.scrollHeight - h - kRoll.scrollTop, top = kRoll.getBoundingClientRect().top + base + Math.max(0, 1 - rest / (h * .6)) * (h - base - 60); let k = ''; if (kRoll.scrollTop > 4) for (const s of $('kMore').querySelectorAll('section')) if (s.getBoundingClientRect().top <= top) k = s.dataset.k; k = kLock || k; if (k === kAt) return; kAt = k;
    const nav = $('kMore').querySelector('.jump'); if (nav) for (const b of nav.children) { const on = b.dataset.ks.split(' ').includes(k); b.setAttribute('aria-pressed', on); if (on) nav.scrollTo({ left: b.offsetLeft - nav.clientWidth / 2 + b.offsetWidth / 2, behavior: calm.matches ? 'instant' : 'smooth' }); }
    clearTimeout(kT); kT = setTimeout(() => { sipTo(kPick[k], kOffs[k]); const it = WALL.at(pi), f = it && it.g && ABOUT.T[it.g.id] && ABOUT.T[it.g.id].face, a = f && f[k]; if (a !== undefined) WALL.turnTo(-a * Math.PI / 180); }, 260);
  }
  const kMark = key => { for (const b of $('kMore').querySelectorAll('[data-s],[data-v],[data-c]')) b.setAttribute('aria-pressed', key === (b.dataset.s ? 's' + b.dataset.s : b.dataset.c ? 'd:' + b.dataset.c : 'b:' + b.dataset.v)); const w = $('kOutWho'), d = key.startsWith('d:') && find(key.slice(2)); if (w && d) w.textContent = `瓶子旁边这杯是“${d.zh}”。`; };
  kRoll.addEventListener('scroll', () => { kSpy(); noteOff(); clearTimeout(kPT); kPT = setTimeout(() => { kPos = kHere(); }, 120); }, { passive: true });
  /* 手机静音的时候念了也听不见，按钮上总得有个动静 */
  let kSayT = 0; function kSayOff() { clearTimeout(kSayT); $('kSay').textContent = '听听怎么念'; }
  $('kSay').onclick = () => { const it = WALL.at(pi); if (!it || !it.g) return; ABOUT.say(it.g.id); $('kSay').textContent = '正在念……'; clearTimeout(kSayT); kSayT = setTimeout(kSayOff, 2500); };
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
    else if (t.o) { const o = openAt(), id = it.g.id; if (o[id]) delete o[id]; else { own.has(id) && !got(id) ? kFlip(it) : kHave(it); o[id] = Date.now(); } store.set('opened', o); if (!o[id]) kUndo(it); kOpenSay(id); b.textContent = o[id] ? '记错了，去掉' : '今天开的，帮我记着'; kMineLine(id); SND.tick(); }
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
    kOpenSay(id); if (b) { b.textContent = o[id] ? '记错了，去掉' : '今天开的，帮我记着'; } if (s) { s.value = v; s.style.setProperty('--v', v + '%'); $('kLeftSay').textContent = ABOUT.left(id, v / 100, kUsed); }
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
  let kSeen = false; const kNow = () => { $('kNow').textContent = kSeen ? `${$('kName').textContent}。${$('kLine').textContent}` : ''; kSeen = pk.open; };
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
    for (const b of $('kMore').querySelectorAll('[data-x],[data-sw]')) { const sw = b.dataset.sw, to = sw || 'x', d = find(sw ? b.dataset.dr : (kPick.tiao || '').slice(2)), on = !!d && (sw ? kOffs.huan : kOffs.tiao) === to, out = b.nextElementSibling; b.setAttribute('aria-pressed', on); b.textContent = sw ? on ? `换回${zh}` : `换到${b.dataset.in}里看看` : on ? `把${zh}放回去` : `把${zh}拿掉，看看差多少`; const h = on ? sw ? ABOUT.swapped(s.g, ING[to], d, spec(d), spec(lessOf(d, s.g.id, to))) : ABOUT.without(s.g, d, spec(d), spec(lessOf(d, s.g.id, 'x'))) : ''; if (out.innerHTML !== h) out.innerHTML = h; }
  }
  function sipLess(s) {
    const m = s.m, d = m.d, c = CUPS.finished(m.off ? lessOf(d, s.g.id, m.off) : d), a = m.c.liq, b = c.liq; a.c.set(b.c); a.n = b.n; a.parts = { ...b.parts }; a.agit = a.swirl = 0; a.busy = false; a.settle = 90; a.first = false; a.dirty = true; m.v = [a.vol, b.vol, 0]; dump(c); m.c.push[0] = .5; $('kCap').textContent = !m.off ? d.zh : m.off === 'x' ? `${d.zh}，没放${s.g.zh}` : `${d.zh}，${s.g.zh}换成${ING[m.off].zh}`;
  }
  const SEEN = new Set(); let sip = null; const glassOf = (gl, l) => { const c = new E.Cup(gl); c.mudT = 0; for (const [g, ml] of l) { c.liq.pour(g, Math.min(ml, c.g.cap * .82)); if (g.fizz) c.fizz = .8; } c.liq.homogenize(); return c; };
  function sipMake(s, key) {
    const g = s.g, T = ABOUT.T[g.id], cup = (c, cap, pour) => ({ c, cap, pour, r: c.g.rmax, foot: Math.max(2.2, c.g.Rout(.1)), H: c.g.H + 3 });
    if (key.startsWith('b:')) { const id = key.slice(2), z = BOT.size(id); return { id, tool: { bot: id, g: ING[id], at: null, hi: true }, cap: `旁边是${ING[id].zh}，点它看介绍`, r: z.r, foot: z.foot || z.r, H: z.H }; }
    if (key === 'water') return g.cat === '苦精' ? cup(glassOf('collins', [[ING.water, 165]]), `往一杯水里甩几下${g.zh}`, 6) : cup(glassOf('collins', [[ING.water, 165]]), `往一杯水里倒 45 毫升${g.zh}`, 45);
    if (key[0] === 's' && T && T.drink && T.drink[+key.slice(1)][2]) { const w = T.drink[+key.slice(1)], v = w[2]; return cup(CUPS.finished({ glass: v.glass, how: v.how || 'build', ice: v.ice || 0, big: v.big, crushed: v.crushed, rim: v.rim, nostir: v.nostir, foam: v.foam, garn: v.garn || [], items: v.items.map(([id, ml, tag]) => ({ id, ml, tag })) }), w[0]); }
    if (key.startsWith('d:')) { const d = find(key.slice(2)), m = cup(CUPS.finished(d), d.zh); m.d = d; return m; }
    const [gl, ml] = SIP1[g.id] || SIP[g.cat] || SIP.其他, first = !SEEN.has(g.id) && !calm.matches; SEEN.add(g.id); return cup(glassOf(gl, first ? [] : [[g, ml]]), `${g.cat === '苦精' ? '几滴' : `${ml} 毫升`}，什么都没加`, first ? ml : 0);
  }
  function sipOff() { if (!sip) return; const s = sip, b = s.it.body; sip = null; clearTimeout(kT); if (b && b.tools) { b.cup = b.cupAt = b.two = b.stream = null; b.bx = 0; b.r = s.z.r; b.H = s.z.H; b.still = false; b.tools.length = 1; b.tools[0].open = 0; b.turn(b.a || 0); s.it.dirty = true; } if (s.m && s.m.c) dump(s.m.c); SND.pour(0, 0); $('kCap').textContent = ''; WALL.poke(); }
  function sipOn(it, used) {
    const g = it.g; sipOff(); if (dead || !BOT.has(g.id)) return; const T = ABOUT.T[g.id] || {}, top = used.find(u => !u.mine) || used[0], beside = l => { const x = (l || []).find(a => ING[a[0]] && BOT.has(a[0])); return x ? 'b:' + x[0] : 'neat'; }, D0 = (T.drink || []).findIndex(x => x[2]);
    const auto = $('kMore').querySelector('section[data-k="huan"] [data-v]'); kOffs = {}; kPick = { he: D0 >= 0 ? 's' + D0 : 'neat', tiao: top ? 'd:' + top.id : 'neat', chen: 'water', huan: T.alt ? beside(T.alt) : auto ? 'b:' + auto.dataset.v : 'neat', fen: beside(T.mixup) };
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
    const T = ABOUT.T[it.g.id]; if (dead || !T || !T.dots || !BOT.has(it.g.id)) return; const body = BOT.DEF[it.g.id].body, rAt = y => { let a = body[0]; for (const p of body) { if (p[0] > y) { const k = (y - a[0]) / Math.max(1e-3, p[0] - a[0]); return a[1] + (p[1] - a[1]) * k; } a = p; } return a[1]; };
    dots = T.dots.map(([y, th, t, x]) => { const el = document.createElement('button'); el.type = 'button'; el.setAttribute('aria-label', t); el.setAttribute('aria-expanded', false); const me = { y, th: th * Math.PI / 180, r: rAt(y), el, p: null, ok: false, tap() { const on = el.getAttribute('aria-expanded') === 'true'; noteOff(); if (on) return; el.setAttribute('aria-expanded', true); $('kNote').innerHTML = `<b>${esc(t)}</b><p>${esc(x)}</p>`; $('kNote').hidden = false; $('kNote').style.maxWidth = ''; if ($('kNote').offsetHeight > innerHeight - 28) $('kNote').style.maxWidth = '62vw'; $('kCap').classList.add('off'); WALL.turnTo(-th * Math.PI / 180 * .82); SND.tick(); dirty = true; } }; el.onclick = () => me.tap(); el.onfocus = () => { if (!me.ok) { WALL.turnTo(-me.th * .82); dirty = true; } }; $('kDots').append(el); return me; });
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
  { const l = Object.keys(ABOUT.T).filter(id => ING[id]); if (l.length) { const p = document.createElement('p'); p.id = 'yang'; p.innerHTML = `先写好这 ${l.length} 样，点名字直接看：${l.map(id => `<button type="button" data-id="${id}">${esc(ING[id].zh)}</button>`).join('')}`; p.onclick = e => { const b = e.target.closest('button'); if (b) goIng(b.dataset.id); }; $('forB').prepend(p); } }

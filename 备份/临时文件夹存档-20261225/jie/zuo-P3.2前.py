import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '..'))
# 从 duo（新吧台＋横着拿）拷一份，套上“点开看介绍”，写到 bot/dev/out/jie。每处原文必须正好出现一次
import os,shutil,glob
R=(_BAO + '/bot/'); N=os.environ.get('JIE_OUT','jie'); J=R+'dev/out/'+N+'/'; S=os.path.dirname(os.path.abspath(__file__))+'/'
def patch(f,src,edits):
    s=open(src).read()
    for a,b in edits:
        n=s.count(a); assert n==1,(f,n,a[:90]); s=s.replace(a,b)
    open(J+f,'w').write(s)
if N!='jie' and not os.path.exists(J): shutil.copytree(R+'dev/out/jie',J,symlinks=True)
os.makedirs(J+'js/about',exist_ok=True)
shutil.copy(S+'about.js',J+'js/about.js')
for f in glob.glob(J+'js/about/*.js'): os.remove(f)
for f in glob.glob(S+'about/*.js'): shutil.copy(f,J+'js/about/')
parts=sorted(os.path.basename(f) for f in glob.glob(S+'about/*.js'))
patch('index.html',R+'dev/out/duo2/index.html',[
('''  <section id="kInfo">
    <div class="txt"><h2 id="kName" tabindex="-1"></h2><p id="kEn" class="en"></p><p id="kBy"></p><p id="kLine"></p><p id="kFacts"></p></div>
''','''  <p id="kNow" class="sr" aria-live="polite"></p><p id="kCap" aria-live="polite"></p>
  <section id="kInfo">
    <div id="kRoll"><div id="kGap" aria-hidden="true"></div><div id="kSheet">
    <div class="txt"><h2 id="kName" tabindex="-1"></h2><div class="kEn"><p id="kEn" class="en"></p><button id="kSay" class="sub" type="button" hidden>听听怎么念</button></div><p id="kBy"></p><p id="kLine"></p><p id="kMine" hidden></p><p id="kAka" hidden></p><p id="kFacts"></p></div>
    <div id="kMore"></div>
    </div></div>
'''),
('''  </section>
</dialog>
<noscript>''','''  </section>
  <div id="kDots"></div><div id="kNote" role="status" hidden></div>
</dialog>
<noscript>'''),
('<script src="js/app.js"></script>',''.join(f'<script src="js/{x}"></script>\n' for x in ['about.js']+['about/'+p for p in parts])+'<script src="js/app.js"></script>'),
('<div class="btns"><button class="main" id="bGo" type="button"></button><button class="sub" id="bClr" type="button">清空</button></div>','<div class="btns"><button class="main" id="bGo" type="button"></button><button class="sub" id="bClr" type="button">清空</button><div class="seg" id="bTap" role="group" aria-label="点一下做什么"><span>点一下</span><button type="button" data-t="0" aria-pressed="true">看介绍</button><button type="button" data-t="1" aria-pressed="false">记成家里有</button></div></div>'),
])
patch('js/engine.js',R+'js/engine.js',[
# 一格里除了瓶子，旁边还能放一只杯子（不在正中）
("c = body.cup;\n    cam = eye;","c = body.cup, at = body.cupAt || [0, 0];\n    cam = eye;"),
("...(c ? [0, 0, Math.max(2.2, c.g.Rout(.1)), .8] : z4)","...(c ? [...at, Math.max(2.2, c.g.Rout(.1)), .8] : z4)"),
("c.pos = [0, 0]; c.hide = false; E.stream = null; drawCup(c);","c.pos = at; c.hide = false; E.stream = body.stream || null; drawCup(c);"),
# 拿近看的那一格：两样东西各有各的影子
("uEye: o.eye, uOut: o.out });","uEye: o.eye, uOut: o.out, uMe: o.me, uTwo: o.two, uTwoC: o.twoC });"),
])
patch('js/bottle.js',R+'js/bottle.js',[
# 瓶里还剩多少：酒面能降下去
("function level(L, up, open) {\n    const d = L.d, f = d.fill ?? L.H * .82;","function level(L, up, open, lv) {\n    const d = L.d, f = lv ?? d.fill ?? L.H * .82;"),
("uLv: level(L, I([0, 1, 0]), o.open)","uLv: level(L, I([0, 1, 0]), o.open, o.lv)"),
("  const tintOf = (id, g) =>",'''  /* 还剩 k 成（0–1）的时候，酒面在多高：照瓶子里头的粗细一层层算 */
  function fillAt(id, k) {
    const d = DEF[id]; if (d.solid) return null; const w = d.wall ?? .3, y0 = d.foot ?? .8, top = d.fill ?? max(...d.body.map(p => p[0])) * .82, N = 160, h = (top - y0) / N, V = [0]; if (k >= 1) return top;
    const at = y => { let a = d.body[0]; for (const p of d.body) { if (p[0] > y) { const t = (y - a[0]) / max(1e-6, p[0] - a[0]), z = a[2] ?? a[1]; return [a[1] + (p[1] - a[1]) * t, z + ((p[2] ?? p[1]) - z) * t]; } a = p; } return [a[1], a[2] ?? a[1]]; };
    for (let i = 0; i < N; i++) { const [a, b] = at(y0 + (i + .5) * h); V.push(V[i] + max(0, a - w) * max(0, b - w)); }
    const v = V[N] * max(0, k); let i = 1; while (i < N && V[i] < v) i++; return y0 + (i - 1 + (v - V[i - 1]) / max(1e-9, V[i] - V[i - 1])) * h;
  }
  const tintOf = (id, g) =>'''),
("return { add, alias, has, draw, size, tintOf,","return { add, alias, has, draw, size, fillAt, tintOf,"),
])
patch('js/shaders.js',R+'js/shaders.js',[
("uniform vec4 uOrg,uGeo,uEye,uOut; uniform sampler2D uLab,uCells;","uniform vec4 uOrg,uGeo,uEye,uOut,uTwo; uniform vec2 uMe; uniform vec3 uTwoC; uniform sampler2D uLab,uCells; vec4 gT;"),
("if(a.w>.01){ vec2 w=vec2(h.x-ow*.5,(h.z-b.w)); float R=a.z;","if(a.w>.01) for(int j=0;j<2;j++){ vec2 T=j==0?gT.xy:gT.zw; float R=T.y; if(R<=0.) continue; vec3 bc=j==0?b.rgb:uTwoC; vec2 w=vec2(h.x-ow*.5-T.x,(h.z-b.w));"),
("c=mix(c,c*(b.rgb*1.5+.10)+b.rgb*.05,ca*ca*.55*a.w*lit);","c=mix(c,c*(bc*1.5+.10)+bc*.05,ca*ca*.55*a.w*lit);"),
("vec2 g2=vec2((h.x-ow*.5)/(R*1.7),(h.y)/(oh*.62));","vec2 g2=vec2(w.x/(R*1.7),(h.y)/(oh*.62));"),
("vec2 ey=vec2(uEye.x-uOrg.x-id.x*pit.x-th*.5,","gT=id==uMe?uTwo:vec4(0.,a.z,0.,0.); vec2 ey=vec2(uEye.x-uOrg.x-id.x*pit.x-th*.5,"),
])
patch('js/wall.js',R+'js/wall.js',[
# 瓶子旁边多了杯子以后，灯影按瓶子算，不按杯子
("const tint = b.cup ? b.cup.tint() : b.tint || [0, 0, 0];","const tint = b.cup && !b.tools ? b.cup.tint() : b.tint || [0, 0, 0]; if (me) P.map = { X, Y, s, ez, ex: eyeL[0], ey: eyeL[1], p: F / (F + zc), EX, EY };"),
("spin, relabel:","spin, turnTo(a) { P.rot = a; force = true; }, poke() { force = true; }, spot(x, y, z) { const m = P.map; if (!m) return null; const k = m.ez / (m.ez - z), u = m.X + (m.ex + (x - m.ex) * k) * m.s, v = m.Y - (m.ey + (y - m.ey) * k) * m.s; return [m.EX + (u - m.EX) * m.p, m.EY + (v - m.EY) * m.p]; }, relabel:"),
# 看长介绍时，瓶子按一开始的地方定大小，往上推纸它跟着往上走，不缩
("(ah - (wide ? 70 : 18)) /","((P.panel.fit || ah) - (wide ? 70 : 18)) /"),
("const live = b.cup && (me || i === hover) && !calm && !O.paused();","const live = b.cup && !b.still && (me || i === hover) && !calm && !O.paused();"),
("const { q, W, H, Z, ox, oy, F, EX, EY } = M, D = L.D * Z,","const { q, W, H, Z, ox, oy, F, EX, EY } = M, me = M.k > 0 && items[P.i], two = me && me.body && me.body.two, sq = two && P.map ? P.map.s * q : 0, D = L.D * Z,"),
("out: [(L.x0 && L.side) * Z * q, L.crown * Z * q, L.base * Z * q, 0],","out: [(L.x0 && L.side) * Z * q, L.crown * Z * q, L.base * Z * q, 0], me: sq ? [P.i % L.cols, P.i / L.cols | 0] : [-9, -9], two: sq ? two.slice(0, 4).map(v => v * sq) : [0, 0, 0, 0], twoC: sq ? two[4] : [0, 0, 0],"),
])
patch('js/app.js',R+'dev/out/duo2/js/app.js',[
# 瓶子能往旁边让，给杯子腾地方
("turn(a) { this.tools[0].at = E.trs([0, 0, 0], [0, a, 0]); }, near(v)","turn(a) { this.a = a; this.tools[0].at = E.trs([this.bx || 0, 0, 0], [0, a, 0]); }, near(v)"),
# 柜子里的瓶子，也照记下的剩多少来画
("return { tools: [{ bot: g.id, g, at }], tint: BOT.tintOf(g.id, g),","const lf = leftOf(g.id); return { tools: [{ bot: g.id, g, at, lv: lf > .995 ? undefined : BOT.fillAt(g.id, lf) }], tint: BOT.tintOf(g.id, g),"),
# 配方里每样原料的名字都能点
("row = (l, v, t) => `<tr><td>${esc(l)}${t","row = (l, v, t, id) => `<tr><td>${id ? `<button type=\"button\" class=\"who\" data-who=\"${esc(id)}\">${esc(l)}</button>` : esc(l)}${t"),
("return row(g.zh, amt(i), tip(i.id, g.sub)); })","return row(g.zh, amt(i), tip(i.id, g.sub), look && (ING[i.id] || APP.custom[i.id]) && i.id !== 'water' ? i.id : ''); })"),
("own.size ? tip(MUD[d.muddle[0]], '') : '')","own.size ? tip(MUD[d.muddle[0]], '') : '', look && MUD[d.muddle[0]])"),
("if (!d) return; const s = spec(d), best =","if (!d) return; const look = mode === 'home', s = spec(d), best ="),
("$('dGo').onclick = () => { dlg.close(); if (mode === 'home') return open('mix-' + d.id);","$('dBody').querySelectorAll('[data-who]').forEach(b => b.onclick = () => meet(b.dataset.who, d)); $('dGo').onclick = () => { dlg.close(); if (mode === 'home') return open('mix-' + d.id);"),
# 从介绍里进吧台：吧台的地址直接顶掉“介绍”那一步，免得返回键空按一下
("const open = h => { if (location.hash === '#' + h) return route(); if (mode === 'home') { fromHome = true; if (location.hash)","const open = h => { if (location.hash === '#' + h) return route(); if (mode === 'home') { fromHome = true; if (kDeep()) return kLeave(h); if (location.hash)"),
# 吧台那一格做个记号，说明前一格就是首页：前进回来、重新载入以后再点“离开”，照样真的退一步，不多留一格
("history.replaceState(null, '', bare()); } location.hash = h; };","history.replaceState(null, '', bare()); location.hash = h; return history.replaceState('bar', ''); } location.hash = h; };"),
("if (!fromHome) return flat();","if (!fromHome && history.state !== 'bar') return flat();"),
("history.replaceState(null, '', '#mix-' + d.id); startBar(d); };","history.replaceState(history.state, '', '#mix-' + d.id); startBar(d); };"),
("history.replaceState(null, '', '#mix-' + nx.id); route(); };","history.replaceState(history.state, '', '#mix-' + nx.id); route(); };"),
# 用完了的那瓶不算数：能调几杯、配方里“用什么代替”、柜子上那行字，都照这个来
("  const stand = id => own.has(id) ? '' :","  const obj = k => { const v = store.get(k, {}); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }, leftOf = id => { const v = obj('left')[id]; return typeof v === 'number' && v >= 0 && v <= 1 ? v : 1; }, got = id => own.has(id) && leftOf(id) > .012;\n  /* 剩的不够这一杯要的，也算差它 */\n  const short = (id, d) => { const T = ABOUT.T[id], i = T && T.ml && own.has(id) && d.items.find(x => x.id === id); return !!i && leftOf(id) * T.ml < i.ml; };\n  const stand = (id, any) => got(id) && !any ? '' :"),
(".filter(i => !OPT.has(i) && !covers(i));",".filter(i => !OPT.has(i) && (!covers(i) || short(i, d) && !stand(i, 1)));"),
(".find(k => k && own.has(k)) || '', covers = id => own.has(id) || !!stand(id)",".find(k => k && got(k)) || '', covers = id => got(id) || !!stand(id)"),
(": own.has(id) ? '' : x ? `用你酒柜里的${nameOf(x)}代替` : `酒柜里没有${sub",": got(id) ? short(id, d) ? '家里那瓶不够一杯了' : '' : x ? `用你酒柜里的${nameOf(x)}代替` : `${own.has(id) ? '家里那瓶用完了' : '酒柜里没有'}${sub"),
("const bSub = g => own.has(g.id) ? '家里有' :","const bSub = g => own.has(g.id) ? got(g.id) ? '家里有' : '用完了' :"),
("hot: own.has(g.id), off: !own.has(g.id), make","hot: got(g.id), off: !got(g.id), make"),
("bSub(g), ` aria-pressed=\"${own.has(g.id)}\"`)","bSub(g), ` aria-pressed=\"${got(g.id)}\"`)"),
# 青柠汁那页也算上捣了一整颗青柠的
(": d.items.some(i => i.id === g.id));",": d.items.some(i => i.id === g.id) || !!d.muddle && MUD[d.muddle[0]] === g.id);"),
# 打开分享链接自己弹出来的配方，没人点过，返回记录里不算一层
("history.replaceState(null, '', bare()); if (d) { toHome(d.id); recipe(d); } return; }","history.replaceState(kUp ? kWas + 1 : null, '', bare()); kWas = 0; kFree = !kUp; if (d) { toHome(d.id); recipe(d); } else kHist(); return; }"),
("if (!ok) { noGL(); route(); return; }","if (!ok) { noGL(); route(); kUp = true; return; }"),
# 同一个标签页里贴进吧台的地址：浏览器自己多记的那一格就算吧台那格，离开的时候才退得掉，不然往回划一下没反应
("if (d) return startBar(d); if (h === 'free') return startFree();","if (kUp && mode === 'home' && (d || h === 'free')) history.replaceState('bar', ''); if (d) return startBar(d); if (h === 'free') return startFree();"),
# 同一个标签页里贴进分享链接：浏览器自己已经多记了一格，那一格就算第一层
("leave(); if (!x) { history.replaceState(null, '', bare()); return badLink(); } history.replaceState(null, '', '#' + x.id); saveMine(x);","leave(); kFree = !kUp; const one = kUp ? kWas + 1 : null; kWas = 0; if (!x) { history.replaceState(one, '', bare()); return badLink(); } history.replaceState(one, '', '#' + x.id); saveMine(x);"),
("route(); if (mode === 'home') setActive(Math.round(at)); start();","route(); kUp = true; if (mode === 'home') setActive(Math.round(at)); start();"),
# 自己的配方存了、删了，底下收着的那几层就不回去了
("function keepMine() { store.set('mine'","function keepMine() { kDrop(0); store.set('mine'"),
# 点叉手快点了两下：第二下别落到底下那一格上
("$('kX').onclick = () => pk.close();","$('kX').onclick = () => { pk.close(); swapT = performance.now(); };"),
# 点了“我家有这样”，单子上“家里还差几样”跟着改
("flip(it.g.id, $('grid').querySelector(`[data-n=\"${pi}\"]`)); kBtns(it); };","flip(it.g.id, $('grid').querySelector(`[data-n=\"${pi}\"]`)); kBtns(it); kNeed(it.g); };"),
# 老毛病两处：翻着柜子把手机展开，首页那排字漏出来压在瓶子上；键盘走回首页，画面还停在柜子
("if (lt !== clipH) { clipH = lt;","if (lt + H * 1e4 !== clipH) { clipH = lt + H * 1e4;"),
("if (kb && scrollY > 44) scrollTo(0, 0); });","if (kb && scrollY > 44) { scrollTo(0, 0); dirty = true; } });"),
("own.size ? `家里有 ${own.size} 样，","own.size ? `家里有 ${[...own].filter(got).length} 样，"),
# 底下还有要回来的那一层，就先不管柜子
("WALL.close(mode !== 'home'); dirty = true; const b = $('grid')","const more = kTrail.length || kSpot; WALL.close(mode !== 'home' || !!more); dirty = true; if (more) return kNext || kAgain(); const b = $('grid')"),
# 不再是“家里有”，开瓶日期和剩多少也一起收起来
("own.has(id) ? own.delete(id) : own.add(id); { const o = new Set(arr('own')); own.has(id) ? o.add(id) : o.delete(id); store.set('own', [...o]); } SND.unlock();","ownFlip(id); SND.unlock();"),
("own.clear(); store.set('own', []); shelfWall();","own.clear(); store.set('own', []); kOwnNone(); shelfWall();"),
("own.has(i) ? own.delete(i) : own.add(i); b.setAttribute('aria-pressed', own.has(i)); store.set('own', [...own]); SND.unlock();","ownFlip(i); b.setAttribute('aria-pressed', own.has(i)); SND.unlock();"),
("own.clear(); store.set('own', []); $('dBody')","own.clear(); store.set('own', []); kOwnNone(); $('dBody')"),
# 点开：原料走长介绍
("if (!pk.open) { pk.showModal(); $('kName').focus({ preventScroll: true }); } document.documentElement.classList.add('pk'); WALL.open(i, $('kInfo')); dirty = true; SND.tick(); }",
 "pk.classList.toggle('long', !!it.g); if (!pk.open) { kUnder = dlg.open; pk.showModal(); swapT = performance.now(); kHist(); $('kName').focus({ preventScroll: true }); } kPage(it); kNow(); document.documentElement.classList.add('pk'); WALL.open(i, kPane); dirty = true; SND.tick(); }\n"+open(S+'app-kpage.js').read()),
("if (b && mode === 'home') { b.focus({ preventScroll: true });","if (b && mode === 'home' && !dead) { b.focus({ preventScroll: true });"),
# 关掉以后，那一格还露着就别挪；翻远了、看不见了才把它摆到正中
("if (r.top < 0 || r.bottom > innerHeight) b.scrollIntoView({ block: 'center', behavior: 'instant' });","if (r.bottom < 40 || r.top > innerHeight - 40) b.scrollIntoView({ block: 'center', behavior: 'instant' });"),
("$('kGo').textContent = g ? own.has(g.id) ? '家里有了，点一下取消' : '我家有这样' : '上手调这杯';","$('kGo').textContent = g ? own.has(g.id) ? got(g.id) ? '家里有了' : '又买了一瓶' : '我家有这样' : '上手调这杯';"),
("$('kGo').classList.toggle('has', !!g && own.has(g.id));","$('kGo').classList.toggle('has', !!g && got(g.id));"),
("$('kRec').textContent = g ? '看用到它的酒' : '看配方'; $('kRec').hidden = !!g && !usedIn(g).length; };","$('kRec').textContent = g ? '倒一杯试试' : '看配方'; $('kRec').hidden = !!g && (!!g.fresh || dead); };"),
("if (it.d) return recipe(it.d); pk.close(); F.own = false; F.taste.clear(); F.base = ''; F.q = $('q').value = it.g.zh; toList(); list(); };","if (it.d) return recipe(it.d); tryPour(it.g); };"),
("pk.addEventListener('close', () => { document.documentElement.classList.remove('pk');","pk.addEventListener('close', () => { if (pk.open) return; sipOff(); dotOff(); kSeen = false; kNow(); if (mode !== 'home') { kTrail.length = 0; kSpot = null; } kHist(); if (dead) { list(); cDraw && cDraw(); } document.documentElement.classList.remove('pk');"),
("q = { x: e.clientX, y: e.clientY, id: e.pointerId, t: e.timeStamp }; try { st.setPointerCapture","q = { x: e.clientX, y: e.clientY, id: e.pointerId, t: e.timeStamp, s: kLong() && kPane.fit ? kRoll.scrollTop : -1 }; try { st.setPointerCapture"),
("const x = e.clientX - q.x, it = WALL.at(pi); if (it && it.body && it.body.turn) {","const x = e.clientX - q.x, it = WALL.at(pi); if (q.s >= 0 && (q.v || Math.abs(e.clientY - q.y) > Math.abs(x) + 6)) { q.v = 1; kRoll.scrollTop = q.s - (e.clientY - q.y); } else if (it && it.body && it.body.turn) {"),
("it = WALL.at(pi), far = !(it && it.body && it.body.turn)","it = WALL.at(pi), was = q, far = !(it && it.body && it.body.turn)"),
("if (e.type === 'pointerup') { if (far && Math.abs(x) > Math.abs(y)) step_(x < 0 ? 1 : -1); else if (y > 90 && Math.abs(y) > Math.abs(x)) pk.close(); } };","if (e.type === 'pointerup') { if (kLong() && Math.hypot(x, y) < 7) kTap(e.clientX, e.clientY); else if (far && Math.abs(x) > Math.abs(y)) step_(x < 0 ? 1 : -1); else if (y > 90 && Math.abs(y) > Math.abs(x) && was.s < 9) pk.close(); } };"),
# 酒柜里：点一下看介绍，按住记成家里有（可以换过来）
("tab === 'B' ? flip(b.dataset.id, b) : peekAt(+b.dataset.n); };","tab === 'B' && tapOwn ? flip(b.dataset.id, b) : peekAt(+b.dataset.n); };"),
("near = b => { stop(); held = true; buzz(12); peekAt(+b.dataset.n); setTimeout(() => { held = false; }, 700); };","near = b => { stop(); held = true; buzz(12); if (!tapOwn) return flip(b.dataset.id, b); pk.classList.add('press'); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => pk.classList.remove('press'), { once: true }); peekAt(+b.dataset.n); };"),
("if (held) { held = false; return; }","if (held) { held = false; if (e.detail) return; }"),
("if (b && e.key === 'Enter' && e.shiftKey && tab === 'B' && !dead) { e.preventDefault(); peekAt(+b.dataset.n); }","if (b && e.key === 'Enter' && e.shiftKey && tab === 'B' && !dead) { e.preventDefault(); tapOwn ? peekAt(+b.dataset.n) : flip(b.dataset.id, b); }"),
("'点一下你家里有的，那一格就亮灯。按住不放，拿近了看';\n","tapOwn ? '点一下你家里有的，那一格就亮灯。按住不放，看它的介绍' : '点一瓶，看它是什么、什么味、怎么喝。按住不放，记成家里有';\n"),
# 画不出 3D 的浏览器：酒柜是一张清单，点名字看介绍，也能换成记家里有
("sheet(`<h2>我的酒柜</h2><p id=\"cStat\" aria-live=\"polite\"></p>","sheet(`<h2>我的酒柜</h2><div class=\"seg\" id=\"cTap\" role=\"group\" aria-label=\"点一下做什么\"><span>点一下</span><button type=\"button\" data-t=\"0\" aria-pressed=\"${!tapOwn}\">看介绍</button><button type=\"button\" data-t=\"1\" aria-pressed=\"${tapOwn}\">记成家里有</button></div><p id=\"cStat\" aria-live=\"polite\"></p>"),
(": '点一下你家里有的，马上告诉你能调什么'; $('cGo')",": tapOwn ? '点一下你家里有的，马上告诉你能调什么' : '点一样，看它是什么、什么味、怎么喝'; $('cGo')"),
("id=\"cClr\" type=\"button\">清空</button></div>`); draw();\n","id=\"cClr\" type=\"button\">清空</button></div>`); draw(); cDraw = () => { if (!$('cStat')) return; $('dBody').querySelectorAll('[data-i]').forEach(b => b.setAttribute('aria-pressed', own.has(b.dataset.i))); draw(); };\n"),
("$('dBody').onclick = e => { const b = e.target.closest('[data-i]'); if (!b || !$('cStat')) return; const i = b.dataset.i;","$('dBody').onclick = e => { const t = e.target.closest('#cTap button'), b = e.target.closest('[data-i]'); if (t) { tapOwn = t.dataset.t === '1'; $('cTap').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === t)); draw(); return SND.tick(); } if (!b || !$('cStat')) return; const i = b.dataset.i; if (!tapOwn) { kLow = { c: 1 }; return goIng(i); }"),
# 左右翻：下一样也停在同一章；拖滑块时左右键不翻瓶子
("const step_ = n => { const i = pi + n; if (WALL.at(i)) peekAt(i); };","const step_ = n => { const i = pi + n; if (WALL.at(i)) { kStay = true; peekAt(i); } };"),
("pk.addEventListener('keydown', e => { if (e.key === 'ArrowRight')","pk.addEventListener('keydown', e => { if (e.target.id === 'kLeft' || e.metaKey || e.ctrlKey || e.altKey) return; if (e.key === 'ArrowRight')"),
# 滚轮停在瓶子上，照样翻旁边的介绍
("if (!e.target.closest('#kInfo')) e.preventDefault(); }, { passive: false });","if (e.ctrlKey || e.target.closest('#kInfo')) return; e.preventDefault(); if (kLong()) kRoll.scrollTop += e.deltaY * (e.deltaMode ? 24 : 1); }, { passive: false });"),
# 转屏、展开以后，拿近看的那瓶按新的大小重画（原来只重排柜子，瓶子还是小图放大的，是糊的）
("if (w !== was || !WALL.L.h) WALL.layout(); else WALL.peek.on && WALL.aim();","if (w !== was || !WALL.L.h) WALL.layout(); WALL.peek.on && WALL.aim();"),
("$('for' + k).hidden = v !== k; } list();","$('for' + k).hidden = v !== k; } list();"),
# 每一帧：旁边那杯、瓶身上的小圆点
("const busy = wallOn && WALL.update(dt);","if (pk.open) sipStep(dt); const busy = wallOn && WALL.update(dt); if (pk.open) dotStep();"),
])
patch('css/style.css',R+'dev/out/duo2/css/style.css',[
("#none{margin-top:32px;max-width:34em}",open(S+'about.css').read()+"#none{margin-top:32px;max-width:34em}"),
])
h=open(J+'index.html').read(); open(J+'no3d.html','w').write(h.replace('<head>','<head><script>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:g.call(this,t,...a)}}</script>',1)); open(J+'calm.html','w').write(h.replace('<head>','<head><script>{const m=window.matchMedia.bind(window);window.matchMedia=q=>/reduced-motion/.test(q)?{matches:true,media:q,addEventListener(){},removeEventListener(){},addListener(){}}:m(q)}</script>',1)) # 只用来试“减少动态效果”
print('写好了', N, len(parts), '样')

/* 立体格子柜：一格放一款酒，或者一瓶原料。
   画面全在画布上；格子上面盖着一层看不见的真按钮，点按、键盘、读屏都走它们。
   单位：柜子平面上一律用屏幕点（CSS px），杯子内部用厘米。 */
(() => {
  const clamp = (x, a, b) => x < a ? a : x > b ? b : x, mix = (a, b, k) => a + (b - a) * k, ease = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  const L = { cols: 3, rows: 1, cw: 118, ch: 178, th: 7, rail: 46, ow: 111, oh: 132, D: 84, x0: 0, y0: 0, side: 6, crown: 10, base: 10, h: 0 };
  const P = { on: false, i: -1, k: 0, x: 0, y: 0, z: 0, ox: 0, oy: 0, tox: 0, toy: 0, rot: 0, panel: null }; // 推进去看的那一格
  const eye = { x: 0, y: 0, mx: null, my: null }, M = {}; // M：这一帧的换算
  const LAT = window.YU && !YU.zh; // 法文、英文页：名字长，层板高一点，写两行
  let el, grid, O, items = [], opt = {}, cells = null, lab = null, labSrc = null, labDirty = true, hover = -1, list = [], pend = 0, moving = false, key = '', shownAt = 0, small = [0, 0], force = true;

  /* ---------- 排格子 ---------- */
  function layout() {
    const W = O.W(), H = O.H(), n = items.length, narrow = W < 560, big = !narrow && H > 480, gut = narrow ? 0 : Math.max(24, parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--g')) || 24);
    const full = Math.min(W - gut * 2, opt.tall ? 1500 : 1560), side = L.side = narrow ? 7 : 11, room = full - side * 2, want = opt.tall ? narrow ? 93 : 130 : narrow ? 124 : 156;
    let cols = Math.max(2, Math.round(room / want)); if (!narrow && !opt.tall) { let best = 1e9; for (let c = Math.max(3, Math.ceil(room / 186)); c <= room / 128; c++) { const s = Math.abs(room / c - want) / want + (n % c ? .22 * (1 - (n % c) / c) + .06 : 0); if (s < best) { best = s; cols = c; } } }
    const cw = Math.floor(Math.min(room / cols, opt.tall ? 142 : 190)); L.th = narrow ? 6 : 9; L.rail = !LAT ? narrow ? 45 : 48 : narrow ? 54 : 60;
    L.cols = cols; L.cw = cw; L.ow = cw - L.th; L.oh = Math.round(L.ow * (opt.tall ? 1.52 : 1.20)); L.ch = L.oh + L.rail; L.D = L.ow * (opt.tall ? .86 : .80);
    L.rows = Math.max(Math.ceil(n / cols), 1); L.x0 = Math.round((W - cw * cols) / 2); L.crown = narrow ? 9 : 13; L.base = narrow ? 8 : 16; L.y0 = (big ? 34 : 20) + L.crown; L.h = L.y0 + L.rows * L.ch + L.base + (big ? 90 : 56);
    for (const [k, v] of Object.entries({ '--n': cols, '--w': cw + 'px', '--c': L.ch + 'px', '--x': L.x0 + 'px', '--y': L.y0 + 'px', '--h': L.h + 'px', '--rail': L.rail + 'px' })) el.style.setProperty(k, v);
    const q = O.q(); small = [Math.round(L.ow * q), Math.round(L.oh * q)]; labDirty = force = true;
  }
  /* 现在这个宽度，一排放得下几格 */
  function cols() { const W = O.W(), narrow = W < 560, gut = narrow ? 0 : Math.max(24, parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--g')) || 24), full = Math.min(W - gut * 2, 1500), room = full - (narrow ? 7 : 11) * 2; return Math.max(2, Math.round(room / (narrow ? 93 : 130))); }
  /* 外文的名字长：一行放得下就一行，放不下分两行（两行差不多长），再放不下就截短 */
  function fitName(x, s, w, wide, F) {
    const face = z => { x.font = `400 ${z}px ${F}`; }, W = t => x.measureText(t).width, a = s.split(' '), z0 = wide ? 19 : 16.5;
    for (let z = z0; z >= z0 - 2; z -= .5) { face(z); if (W(s) <= w) return [z, [s]]; }
    for (let z = z0 - 1; z >= 12; z -= .5) { face(z); let b = null, m = 1e9; for (let i = 1; i < a.length; i++) { const r = [a.slice(0, i).join(' '), a.slice(i).join(' ')], k = Math.max(...r.map(W)); if (k < m) { m = k; b = r; } } if (m <= w) return [z, b]; }
    face(12); const r = ['']; for (const t of a) { const i = r.length - 1, g = r[i] ? r[i] + ' ' + t : t; if (!r[i] || W(g + (i ? '…' : '')) <= w) r[i] = g; else if (!i) r.push(t); else { r[1] += '…'; break; } } return [12, r];
  }
  function latin(x, wide, F, B) {
    items.forEach((it, i) => { if (it.blank) return; const X = (i % L.cols + .5) * L.cw, Y = (i / L.cols | 0) * L.rail, w = L.cw - (wide ? 12 : 8), [z, r] = fitName(x, it.name, w, wide, F), mid = wide ? 21 : 19;
      x.font = `400 ${z}px ${F}`; x.fillStyle = it.off ? '#6f6f6b' : '#1b1b1a'; r.forEach((s, k) => x.fillText(s, X, Y + mid + z * .3 + (k - (r.length - 1) / 2) * z * 1.02, w)); if (!it.sub) return;
      let b = wide ? 12.5 : 12; x.font = `400 ${b}px ${B}`; while (x.measureText(it.sub).width > w && b > 9.5) { b -= .5; x.font = `400 ${b}px ${B}`; } x.fillStyle = it.hot ? '#9c4122' : '#6f6f6b'; x.fillText(it.sub, X, Y + (wide ? 50 : 46), w); });
  }
  /* 层板上的字：排成和柜子一样的一张图，正好一个像素对一个像素 */
  function labels() {
    labDirty = false; const q0 = O.q(), w0 = L.cols * L.cw * q0, h0 = L.rows * L.rail * q0, q = q0 * Math.min(1, 4096 / Math.max(w0, h0)), c = labSrc || (labSrc = document.createElement('canvas')), css = getComputedStyle(document.documentElement), F = css.getPropertyValue('--disp'), B = css.getPropertyValue('--body');
    c.width = Math.max(2, Math.round(L.cols * L.cw * q)); c.height = Math.max(2, Math.round(L.rows * L.rail * q)); const x = c.getContext('2d'); x.scale(q, q); x.textAlign = 'center'; x.textBaseline = 'alphabetic'; const wide = L.cw > 130;
    if (LAT) latin(x, wide, F, B); else items.forEach((it, i) => { if (it.blank) return; const X = (i % L.cols + .5) * L.cw, Y = (i / L.cols | 0) * L.rail; let z = wide ? 17 : opt.tall ? 14 : 15.5; do { x.font = `400 ${z}px ${F}`; z -= .5; } while (x.measureText(it.name).width > L.cw - 10 && z > 9);
      x.fillStyle = it.off ? '#6f6f6b' : '#1b1b1a'; x.fillText(it.name, X, Y + (wide ? 21.5 : 20)); if (!it.sub) return; x.font = `400 ${wide ? 12.5 : 12}px ${B}`; x.fillStyle = it.hot ? '#9c4122' : '#6f6f6b'; x.fillText(it.sub, X, Y + (wide ? 38.5 : 36), L.cw - 8); });
    if (lab) E.freeType(lab); lab = E.labelTex(c);
  }
  function set(list_, o = {}) {
    const old = new Map(items.map(i => [i.key, i])); opt = o; items = list_.map(i => { const p = old.get(i.key); if (p) { old.delete(i.key); if (i.d ? p.d !== i.d : p.g.zh !== i.g.zh || p.g.color !== i.g.color) { p.body = null; p.dirty = true; } return Object.assign(p, i); } return { lit: 0, hov: 0, a: 0, z: 0, tile: null, dir: null, body: null, ...i }; });
    old.forEach(drop); hover = -1; if (P.on) close(true); el.hidden = !items.length; layout(); labDirty = true; shownAt = 0;
  }
  const drop = it => { if (it.tile) { E.tileFree(it.tile); it.tile = null; it.dir = null; } };
  /* 只改了灯和字（比如点亮一瓶），不用重排 */
  const touch = () => { labDirty = force = true; };

  /* ---------- 每一帧 ---------- */
  const rowsIn = (H, Z, oy) => [Math.max(0, Math.floor((0 - oy) / (L.ch * Z))), Math.min(L.rows - 1, Math.floor((H - oy) / (L.ch * Z)))];
  function visible() { if (!items.length || el.hidden) return false; if (P.on || P.k > .001) return true; const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < O.H(); }
  function target() { /* 推进去以后，这一格摆在屏幕哪里、放大多少 */
    const W = O.W(), H = O.H(), r = P.panel.getBoundingClientRect(), wide = r.left > W * .3, aw = wide ? r.left : W, ah = wide ? H : r.top, z = Math.min((wide ? aw * .80 : W * .945) / L.ow, ((P.panel.fit || ah) - (wide ? 70 : 18)) / (L.oh + (wide ? L.rail * .5 : 0)));
    return { x: aw / 2, y: wide ? H * .5 - L.rail * z * .2 : r.top - L.oh * z / 2, z };
  }
  function update(dt) {
    const W = O.W(), H = O.H(), calm = O.calm(), r = el.getBoundingClientRect(), f = k => calm ? 1 : 1 - Math.exp(-dt * k); moving = false; const go = (v, t, k, e) => { const n = v + (t - v) * f(k); if (Math.abs(t - n) < e) return t; moving = true; return n; };
    /* 推近、拉远、挪到隔壁格 */
    P.k = go(P.k, P.on ? 1 : 0, P.on ? 6.5 : 8, .0015); const A = P.panel && P.i >= 0 && (P.on || P.k) ? P.last = P.on ? target() : P.last : null, c = P.i % L.cols, w = P.i / L.cols | 0, k = ease(P.k); let Z = 1, ox = L.x0, oy = r.top + L.y0, ax = 0, ay = 0;
    if (A && k > 0) {
      const tx = (c + .5) * L.cw, ty = w * L.ch + L.oh / 2; if (!P.seated) { P.x = tx; P.y = ty; P.seated = true; } P.x = go(P.x, tx, 8, .1); P.y = go(P.y, ty, 8, .1); P.ox = go(P.ox, P.tox, 10, .2); P.oy = go(P.oy, P.toy, 10, .2);
      Z = Math.exp(Math.log(A.z) * k); ax = mix(ox + P.x, A.x, k); ay = mix(oy + P.y, A.y, k); ox = ax - P.x * Z; oy = ay - P.y * Z;
    } else P.seated = false;
    const q = O.bw() / W; if (Z === 1) { ox = Math.round(ox * q) / q; oy = Math.round(oy * q) / q; }
    const F = Math.max(1.5 * H, 1.35 * W), ex = W / 2 + (eye.mx === null ? 0 : (eye.mx - W / 2) * .62), ey = H * .30 + (eye.my === null ? 0 : (eye.my - H / 2) * .30); if (!eye.x) { eye.x = ex; eye.y = ey; } eye.x = go(eye.x, ex, 7, .3); eye.y = go(eye.y, ey, 7, .3);
    const EX = mix(eye.x, ax + P.ox, k), EY = mix(eye.y, ay - L.oh * Z * .16 + P.oy, k); Object.assign(M, { W, H, Z, ox, oy, q, F, EX, EY, k, top: r.top, bottom: r.bottom });
    const now = [Math.round(ox * q), Math.round(oy * q), Z.toFixed(4), W, H, q.toFixed(3)].join(); if (now !== key) { key = now; moving = true; }
    if (labDirty) { labels(); moving = true; } if (force) { force = false; moving = true; }

    /* 每格：灯、前后位置、要不要重画 */
    const [r0, r1] = rowsIn(H, Z, oy), D = L.D * Z; list = []; pend = 0; if (!shownAt && r1 >= r0) shownAt = E.time || .001; let made = 0; const redo = [];
    if (!cells || cells.w !== L.cols || cells.h !== L.rows * 2) { cells && cells.t && E.freeType(cells.t.tex); cells = { w: L.cols, h: L.rows * 2, d: new Float32Array(L.cols * L.rows * 8), t: null }; }
    for (let i = 0; i < L.cols * L.rows; i++) {
      const row = i / L.cols | 0, col = i % L.cols, it = items[i], near = row >= r0 - 1 && row <= r1 + 1, o = row * 2 * L.cols * 4 + col * 4, o2 = o + L.cols * 4, d = cells.d; if (!it || it.blank) { d[o] = .35 * (1 - .5 * k); d[o + 1] = d[o + 3] = 0; continue; }
      if (!near) { if (row < r0 - 2 || row > r1 + 2) drop(it); continue; }
      const seen = row >= r0 && row <= r1, me = i === P.i && k > 0, late = calm || opt.quick ? 0 : (col * .045 + (row - r0) * .07); if (seen && it.born === undefined) it.born = Math.max(E.time, shownAt) + (E.time - shownAt < .6 ? late : col * .03);
      const up = it.born !== undefined && E.time >= it.born; if (it.born !== undefined && !up) moving = true;
      it.lit = go(it.lit, up ? (it.off ? opt.tall ? .36 : 0 : 1) * (me || !k ? 1 : 1 - .55 * k) : 0, it.off || !up ? 9 : 6, .004); it.hov = go(it.hov, i === hover || me ? 1 : 0, 9, .004); it.z = go(it.z, i === hover && !k ? .24 : me ? .46 : .50, 8, .001);
      if (!it.body && !made) { it.body = it.make(); made++; } else if (!it.body) { pend++; continue; }
      const b = it.body, H0 = b.H, s0 = Math.min(L.oh * .87 * Math.pow(Math.min(1, H0 / 23), .5) / H0, L.ow * .82 / (b.r * 2)), s = s0 * Z, zc = D * it.z;
      const X = ox + (col + .5) * L.cw * Z, Y = oy + (row * L.ch + L.oh) * Z, ez = (F + zc) / s, dir = [(EX - X) / (F + zc), (Y - EY) / (F + zc)], eyeL = [(EX - X) / s, (Y - EY) / s, ez], pad = .11, win = [0, L.oh * Z * (1 - pad) / 2 / s, L.ow * Z / 2 / s, L.oh * Z * (1 + pad) / 2 / s];
      /* 瓶子：鼠标移上去跟着转一点，点一下自己转一圈 */
      let spun = false; if (b.turn) { const near = me && k > .25; if (near !== !!it.near) { it.near = near; b.near(near); it.dirty = true; } it.tn = go(it.tn || 0, me && P.on ? P.rot : !calm && i === hover && eye.mx !== null ? clamp((eye.mx - X) / (L.cw * Z), -.6, .6) * 1.5 : 0, me ? 14 : 7, .004); let an = it.tn; if (it.kick && calm) it.kick = 0; if (it.kick) { const u = (E.time - it.kick) / 1.1; if (u >= 1) it.kick = 0; else { an += 6.28318 * ease(u); moving = true; } } if (an !== (it.an || 0)) { it.an = an; b.turn(an); spun = true; moving = true; } }
      const live = b.cup && !b.still && (me || i === hover) && !calm && !O.paused(); if (live) { b.cup.step(dt, null); moving = true; }
      const size = me && k > .02 ? P.size : P.side && P.on && k > .6 && row === w && Math.abs(col - c) === 1 ? P.side : small, /* 左右邻格露出来的那半只也画细一点，不然放大了有锯齿 */ stale = !it.tile || it.tile.w !== size[0] || it.tile.h !== size[1], err = stale ? 9 : it.dirty ? 5 : Math.hypot(dir[0] - it.dir[0], dir[1] - it.dir[1]) + Math.abs(it.zs - it.z) * .1; if (live || spun || err > .0025) redo.push({ it, err: me ? 99 : live || spun ? 50 : err + (seen ? 1 : 0), size, stale, eyeL, win, dir });
      it.a = go(it.a, it.tile && up ? 1 : 0, 9, .01); const tint = b.cup && !b.tools ? b.cup.tint() : b.tint || [0, 0, 0]; if (me) P.map = { X, Y, s, ez, ex: eyeL[0], ey: eyeL[1], p: F / (F + zc), EX, EY }; d[o] = it.lit; d[o + 1] = it.hov * (me ? .5 : 1); d[o + 2] = Math.max(2.2, b.foot || (b.cup ? b.cup.g.Rout(.1) : 3)) * s * q; d[o + 3] = it.a; d[o2] = tint[0]; d[o2 + 1] = tint[1]; d[o2 + 2] = tint[2]; d[o2 + 3] = zc * q;
      if (!seen) continue; const p = F / (F + zc), sx = v => (EX + (v - EX) * p) * q, sy = v => (EY + (v - EY) * p) * q, hw = L.ow * Z / 2, cx0 = ox + col * L.cw * Z + L.th * Z / 2, cy0 = oy + row * L.ch * Z;
      list.push({ it, rect: [sx(X - hw), sy(Y - L.oh * Z), sx(X + hw), sy(Y + L.oh * Z * pad)], floor: sy(Y), clip: [cx0 * q, cy0 * q, (cx0 + L.ow * Z) * q, (cy0 + L.oh * Z) * q], me });
    }
    redo.sort((a, b) => b.err - a.err); const max = O.budget(); redo.slice(0, max).forEach(e => { const { it } = e; if (e.stale) { drop(it); it.tile = E.tileNew(...e.size); } it.dir = e.dir; it.zs = it.z; it.dirty = false; e.go = 1; }); jobs = redo.filter(e => e.go); pend += redo.length - jobs.length; if (pend) moving = true;
    return moving || jobs.length > 0;
  }
  let jobs = [];
  function prep() { for (const j of jobs) if (j.it.tile) E.tileDraw(j.it.tile, j.eyeL, j.win, { ...j.it.body, ground: [.90, .895, .88] }); jobs = []; cells.t = E.cellsTex(cells.t, cells.w, cells.h, cells.d); }
  function draw(hero) {
    const { q, W, H, Z, ox, oy, F, EX, EY } = M, me = M.k > 0 && items[P.i], two = me && me.body && me.body.two, sq = two && P.map ? P.map.s * q : 0, D = L.D * Z, y0 = hero && !(M.k > 0) ? Math.max(0, M.top - 160) : 0, y1 = H; // 多画一截，手机上快速滑动时边上不会露黑
    E.wall({ view: [0, y0 * q, W * q, y1 * q], lab, cells: cells.t, n: [L.cols, L.rows], org: [ox * q, oy * q, L.cw * Z * q, L.ch * Z * q], geo: [L.th * Z * q, L.rail * Z * q, D * q, 1 - ease(M.k * 1.6)], eye: [EX * q, EY * q, F * q, q], out: [(L.x0 && L.side) * Z * q, L.crown * Z * q, L.base * Z * q, 0], me: sq ? [P.i % L.cols, P.i / L.cols | 0] : [-9, -9], two: sq ? two.slice(0, 4).map(v => v * sq) : [0, 0, 0, 0], twoC: sq ? two[4] : [0, 0, 0],
      list: list.filter(t => t.it.tile && t.it.dir && t.it.a > .01).map(t => ({ tex: t.it.tile.tex, rect: t.rect, clip: t.clip, floor: t.floor, lit: t.it.lit, a: t.it.a, mir: .13 })) });
  }

  /* ---------- 推进一格 ---------- */
  function open(i, panel) { if (!items[i]) return; P.panel = panel; P.on = true; P.i = i; P.tox = P.toy = P.rot = 0; hover = -1; aim(); }
  function aim() { const t = target(), q = O.q(), k = Math.min(1, 1180 / (L.oh * t.z * q)); P.size = [Math.round(L.ow * t.z * q * k), Math.round(L.oh * t.z * q * k)]; P.side = t.x < O.W() * .45 ? P.size.map(v => Math.round(v * .9)) : null; force = true; }
  function close(now) { P.on = false; P.tox = P.toy = 0; if (now) { P.k = 0; P.i = -1; P.seated = false; } force = true; }
  const spin = a => { P.rot += a; force = true; };
  const orbit = (x, y) => { P.tox = clamp(x, -260, 260); P.toy = clamp(y, -150, 120); force = true; };

  function init(o) {
    O = o; el = document.getElementById('wall'); grid = document.getElementById('grid');
    addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; eye.mx = e.clientX; eye.my = e.clientY; if (P.on || !visible()) return; const b = e.target.closest && e.target.closest('#grid .card'), i = b ? +b.dataset.n : -1; if (i !== hover) { hover = i; force = true; const it = items[i]; if (it && it.body && it.body.cup) it.body.cup.push[0] += clamp(e.movementX * .12, -1.6, 1.6); } }, { passive: true });
    document.addEventListener('mouseleave', () => { eye.mx = eye.my = null; hover = -1; force = true; });
  }
  window.WALL = { init, set, touch, layout, cols, visible, update, draw, prep, open, close, aim, orbit, spin, turnTo(a) { P.rot = a; force = true; }, poke() { force = true; }, spot(x, y, z) { const m = P.map; if (!m) return null; const k = m.ez / (m.ez - z), u = m.X + (m.ex + (x - m.ex) * k) * m.s, v = m.Y - (m.ey + (y - m.ey) * k) * m.s; return [m.EX + (u - m.EX) * m.p, m.EY + (v - m.EY) * m.p]; }, relabel: () => { labDirty = true; items.forEach(i => i.dirty = true); }, lost: () => { items.forEach(i => { i.tile = i.dir = null; }); cells = lab = null; labDirty = force = true; },
    get peek() { return P; }, get L() { return L; }, get items() { return items; }, get busy() { return moving; }, at: i => items[i] };
})();

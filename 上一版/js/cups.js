/* 把一份酒谱变成杯子里的样子：装饰、冰、成品酒液。 */
(() => {
  const { ING, DRINKS } = window.DATA, { Cup, trs } = E;
  const ease = t => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
  const drop = o => { if (o.t0 === undefined) return 0; const t = (E.time - o.t0) / .5; return t >= 1 ? 0 : (1 - ease(t)) * 9; };
  const add = (c, o) => { c.garn.push(o); return o; };
  const RND = [.13, .71, .42, .93, .27, .58, .84, .06, .37, .66, .19, .98, .49, .31];
  const wheelOnRim = (t, r = 1.85, side = 1) => (c, t0) => { const o = { m: 'wheel', t, trans: .5, spec: .5, out: true, t0 }; o.at = c => trs([side * (c.g.rim - .3), c.g.H + r * .16 + drop(o), .75], [.04, -.5 * side, .25], r); add(c, o); };
  const wheelIn = (t, r = 2) => (c, t0) => { const k = Math.min(r, c.g.rmax * .52), o = { m: 'wheel', t, trans: .6, spec: .4, t0 }; o.at = c => { const y = Math.max(c.g.yb + k + .3, Math.min(c.liq.level + k * .05, c.g.H - k * .2)), R = c.g.Rin(Math.min(c.g.H, y)); return trs([R * .40, y + drop(o), R * .36], [-.12, .16, .5], k); }; add(c, o); };
  const cherry = inside => (c, t0) => {
    const o = { m: 'sphere', col: [.42, .012, .03], spec: 1.6, trans: .06, t0 }, s = { m: 'stem', col: [.16, .10, .03], spec: .3, t0 };
    const at = c => { const y = inside ? c.g.yb + 1.35 : Math.max(c.liq.level, ...c.ice.map(i => i.p[1] * .5 + (c.liq.level + 1.2) * .5)) + .55, R = c.g.Rin(Math.min(c.g.H, y)); return [inside ? 0 : -R * .30, y + drop(o), inside ? 0 : R * .42]; };
    o.at = c => trs(at(c), [0, 0, 0], .82); s.at = c => { const p = at(c); return trs([p[0], p[1] + .66, p[2]], [0, 0, -.2], .95); }; add(c, o); add(c, s);
  };
  const berry = col => (c, t0) => { for (let i = 0; i < 13; i++) { const a = i * 2.4, v = 1 - (i + .5) / 6.5, r = Math.sqrt(Math.max(0, 1 - v * v)), o = { m: 'sphere', col, spec: 1, trans: .22, t0 }; o.at = c => { const R = c.g.Rin(Math.min(c.g.H, c.liq.level + .3)), top = c.ice.length ? .9 : .28; return trs([-R * .22 + Math.cos(a) * r * .52, c.liq.level + top + v * .55 + drop(o), R * .40 + Math.sin(a) * r * .52], [0, 0, 0], .33); }; add(c, o); } };
  const peel = t => (c, t0) => { const o = { m: 'twist', t, trans: .35, spec: .5, t0, out: true, pith: [.90, .78, .56] }; o.at = c => trs([c.g.rim * .62, c.g.H - .62 + drop(o), c.g.rim * .56], [.30, .85, .35], .86); add(c, o); };
  const GARN = {
    orange: wheelOnRim('orange', 2), blood: wheelOnRim('blood'), lime: wheelOnRim('lime', 1.6), lemon: wheelOnRim('lemon', 1.7), grapefruit: wheelOnRim('grapefruit', 2.1), pineapple: wheelOnRim('pineapple', 2.1),
    orangeIn: wheelIn('orange', 2.5), limeIn: wheelIn('lime', 1.75), cherry: cherry(false), cherryIn: cherry(true), raspberry: berry([.62, .02, .08]), blackberry: berry([.07, .008, .05]), peelO: peel('peelO'), peelL: peel('peelL'), peelV: peel('peelG'), peelP: peel('peelP'),
    /* 现磨的肉豆蔻：撒在液面上的细粉 */
    nutmeg: (c, t0) => { for (let i = 0; i < 20; i++) { const a = i * 2.4, k = Math.sqrt((i + .6) / 20) * (.75 + .25 * RND[i % 14]), o = { m: 'cube', col: i % 3 ? [.26, .11, .035] : [.42, .20, .07], spec: .1, t0 }; o.at = c => { const y = c.liq.level + .05, R = c.g.Rin(Math.min(c.g.H, y)) * .56; return trs([Math.cos(a) * R * k, y + drop(o), Math.sin(a) * R * k + .2], [a, a * 2, i], .035 + .05 * RND[(i * 3) % 14]); }; add(c, o); } },
    chili: (c, t0) => { const o = { m: 'chili', col: [.62, .012, .01], spec: 1.7, trans: .08, t0, out: true }, s = { m: 'stem', col: [.16, .34, .06], spec: .4, t0, out: true }, at = c => [c.g.rim * .80 - .62, c.g.H - .75 + drop(o), 1.1]; o.at = c => trs(at(c), [0, 0, -.62], 1); s.at = c => { const p = at(c); return trs([p[0] + Math.sin(.62) * 2.6, p[1] + Math.cos(.62) * 2.6, p[2]], [0, 0, -.72], [.9, .34, .9]); }; add(c, o); add(c, s); },
    basil: (c, t0) => { for (let i = 0; i < 2; i++) { const o = { m: 'leaf', t: 'basil', trans: .55, spec: .5, out: true, t0 }; o.at = c => { const y = c.liq.level + .12 + i * .10; return trs([-c.g.Rin(Math.min(c.g.H, y)) * (.30 - i * .42), y + drop(o), .9 - i * .5], [-1.02 + i * .1, .5 - i * 1.7, .1], 2.5 - i * .5); }; add(c, o); } },
    olive: (c, t0) => { const p0 = c => [-c.g.Rin(c.g.yb + 2.6) * .55, c.g.yb + 1.9, .4], p1 = c => [c.g.rim + .9, c.g.H + 1.7, .5]; const st = { m: 'stick', col: [.72, .58, .36], spec: .5, t0 }; st.at = c => { const a = p0(c), b = p1(c), d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d); return trs([a[0], a[1] + drop(st), a[2]], [0, 0, Math.atan2(-d[0], d[1])], [.055, l, .055]); }; add(c, st); [.24, .40, .56].forEach(k => { const o = { m: 'sphere', col: [.30, .36, .06], spec: 1.1, trans: .2, t0 }; const q = { m: 'sphere', col: [.60, .05, .02], spec: .6, t0 }; const pos = c => { const a = p0(c), b = p1(c); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k + drop(o), a[2] + (b[2] - a[2]) * k]; }; o.at = c => trs(pos(c), [0, 0, -.9], [.62, .78, .62]); q.at = c => { const p = pos(c); return trs([p[0] - .36, p[1] + .30, p[2] + .42], [0, 0, 0], .19); }; add(c, o); add(c, q); }); },
    beans: (c, t0) => [0, 1, 2].forEach(i => { const o = { m: 'sphere', col: [.060, .022, .010], spec: 1.3, t0 }, a = i * 2.094 + .5; o.at = c => trs([Math.cos(a) * .72, c.liq.level + .16 + drop(o), Math.sin(a) * .72 + .5], [0, -a, 0], [.62, .26, .40]); add(c, o); }),
    mint: (c, t0) => { for (let i = 0; i < 9; i++) { const a = i * 2.4, k = i / 9, o = { m: 'leaf', t: 'leaf', trans: .55, spec: .35, out: true, t0 }; o.at = c => { const y = Math.min(c.g.H + .2, Math.max(c.g.H - 1.6, c.liq.level + 1.2)); return trs([-c.g.rim * .42 + Math.cos(a) * .25, y + k * 1.5 + drop(o), .9 + Math.sin(a) * .3], [-.55 + k * .5 + Math.sin(a) * .5, a * .16, Math.cos(a) * (1.05 - k * .7) + .1], 2.7 - k * .8); }; add(c, o); }
      const s = { m: 'stick', col: [.16, .34, .09], trans: .3, spec: .3, t0 }; s.at = c => { const y = Math.min(c.g.H + .2, Math.max(c.g.H - 1.6, c.liq.level + 1.2)), l = 5.2; return trs([-c.g.rim * .42 + .5, y + .9 - l + drop(s), .5], [.07, 0, .10], [.13, l, .13]); }; add(c, s); },
    ginger: (c, t0) => { const o = { m: 'cube', col: [.86, .58, .16], spec: .9, trans: .5, t0, out: true }; o.at = c => trs([c.g.rim * .5, c.g.H + .2 + drop(o), 1], [.4, .5, .3], [.8, .5, .62]); add(c, o); const s = { m: 'stick', col: [.72, .58, .36], t0, out: true }; s.at = c => trs([-c.g.rim - .5, c.g.H + .15 + drop(s), 1], [0, 0, -Math.PI / 2 + .02], [.05, c.g.rim * 2 + 1.4, .05]); add(c, s); },
  };
  /* 杯底捣压的薄荷 / 青柠 / 姜 */
  const MUDDLE = {
    mint: c => { for (let i = 0; i < 9; i++) { const o = { m: 'leaf', t: 'leaf', trans: .5, spec: .2, mud: i }; o.at = c => { const u = RND[i], v = RND[(i * 5 + 3) % 14], a = i * 2.4 + c.mudT * .1, h = Math.max(.9, (c.liq.level - c.g.yb - 1) * u * (c.ice.length ? 1 : .3)), y = c.g.yb + .3 + h, R = c.g.Rin(y) * .62; return trs([Math.cos(a) * R * v, y + drop(o), Math.sin(a) * R * v + .8], [u * 3, a, v * 3], 1.05 - .12 * Math.min(3, c.mudT)); }; add(c, o); } },
    basil: c => { for (let i = 0; i < 6; i++) { const o = { m: 'leaf', t: 'basil', trans: .5, spec: .3, mud: i }; o.at = c => { const u = RND[i], v = RND[(i * 5 + 3) % 14], a = i * 2.4 + c.mudT * .1, h = Math.max(.9, (c.liq.level - c.g.yb - 1) * u * (c.ice.length ? 1 : .3)), y = c.g.yb + .3 + h, R = c.g.Rin(y) * .6; return trs([Math.cos(a) * R * v, y + drop(o), Math.sin(a) * R * v + .8], [u * 3, a, v * 3], 1.5 - .14 * Math.min(3, c.mudT)); }; add(c, o); } },
    cucumber: c => { for (let i = 0; i < 2; i++) { const o = { m: 'wheel', t: 'cucumber', trans: .5, spec: .5, mud: i }; o.at = c => { const y = c.g.yb + .7 + i * .8, R = c.g.Rin(y) * .22; return trs([i ? -R : R, y + drop(o), .5], [-1.2 + i * .3, i * .6, .2 - i * .5], [1.5, 1.5 * (1 - .05 * Math.min(4, c.mudT)), 1.4]); }; add(c, o); } },
    berries: c => { for (let n = 0; n < 5; n++) for (let i = 0; i < 9; i++) { const a = i * 2.4, v = 1 - (i + .5) / 4.5, r = Math.sqrt(Math.max(0, 1 - v * v)), o = { m: 'sphere', col: [.62, .02, .08], spec: 1, trans: .22, mud: n }; o.at = c => { const sq = 1 - .13 * Math.min(4, c.mudT), an = n * 1.257 + .4, y = c.g.yb + .55 * sq, R = c.g.Rin(y + .3) * .52, w = 1 + .1 * Math.min(4, c.mudT); return trs([Math.cos(an) * R + Math.cos(a) * r * .42 * w, y + v * .42 * sq + drop(o), Math.sin(an) * R + Math.sin(a) * r * .42 * w], [0, 0, 0], [.27, .27 * sq, .27]); }; add(c, o); } },
    limes: c => { for (let i = 0; i < 6; i++) { const o = { m: 'wheel', t: 'lime', trans: .5, spec: .3, mud: i }; o.at = c => { const u = RND[i], v = RND[(i * 5 + 3) % 14], a = i * 1.05, y = c.g.yb + .9 + u * Math.max(.6, (c.liq.level - c.g.yb) * .7), R = c.g.Rin(y) - 1.3; return trs([Math.cos(a) * R, y + drop(o), Math.sin(a) * R], [u * 2, a, v * 2], [1.15, 1.15 * (1 - .06 * Math.min(4, c.mudT)), 1.6]); }; add(c, o); } },
    ginger: c => { for (let i = 0; i < 3; i++) { const o = { m: 'cube', col: [.88, .70, .32], spec: .3, trans: .4, mud: i }; o.at = c => trs([(i - 1) * 1.5, c.g.yb + .5 + i * .2 + drop(o), .6 - i * .3], [.2 * i, i, .2], [.95, .22, .8]); add(c, o); } },
  };
  const garnish = (cup, id, now = true) => GARN[id](cup, now ? E.time : undefined);
  const iceSize = d => d.big ? 2.35 : d.crushed ? .78 : 1.45;
  const RIM = { 可可粉: [.34, .17, .08], 紫苏盐: [.80, .52, .64] }, rimC = d => RIM[d.rim];
  /* 捣碎的覆盆子会把酒染红：只算颜色和体积 */
  const TINT = { berries: [10, { density: 1.03, color: '#c01840', look: 'cloudy' }] }, tint = (l, d, k = 1) => { const t = d.muddle && TINT[d.muddle[0]]; if (t) l.pour(null, t[0] * k, false, optics(t[1])); };
  const FOAM = f => ({ density: .32, color: f[1], look: 'foam' });
  /* 成品杯 */
  function finished(d) {
    const c = new Cup(d.glass); c.mudT = 4; c.done = true;
    const mixed = d.how !== 'build' && d.how !== 'muddle', pre = d.items.filter(i => i.tag !== 'top' && i.tag !== 'float'), post = d.items.filter(i => i.tag === 'top' || i.tag === 'float');
    const first = mixed || !d.nostir ? pre : pre; for (const i of first) c.liq.pour(ingOf(d, i.id), i.ml); if (d.muddle && d.muddle[0] === 'limes') c.liq.pour(ING.lime, 30); tint(c.liq, d); c.liq.homogenize();
    if (d.frozen) { c.liq.pour(null, d.frozen, false, iceOptics(c)); c.liq.homogenize(); }
    for (let i = 0; i < d.ice; i++) c.addIce(iceSize(d), false);
    if (d.muddle && !mixed) MUDDLE[d.muddle[0]](c);
    c.settle(d.ice ? (d.crushed ? 150 : 200) : 6);
    for (const i of post) { const n = 12; for (let k = 0; k < n; k++) { c.liq.pour(ingOf(d, i.id), i.ml / n, i.tag === 'float'); c.liq.step(1 / 60); } }
    if (d.foam) { c.liq.pour(null, d.foam[0], true, optics(FOAM(d.foam))); }
    c.settle(post.length ? 260 : 10); if (d.rim) { c.rim = [.02, .56]; c.rimC = rimC(d); } c.fizz = d.items.some(i => ingOf(d, i.id).fizz) ? .8 : 0;
    d.garn.forEach(g => garnish(c, g, false)); c.push = [0, 0]; c.tilt = [0, 0]; c.tv = [0, 0]; c.rip = [0, 0, 0, 0]; return c;
  }
  const iceOptics = c => { const a = c.liq.average(), m = 2.4; return [.95, a[1] * .4, a[2] * .4, a[3] * .4, m, ...[.03, .05, .08].map((v, i) => Math.min(1, a[5 + i] + v) * m), 0]; };
  const ingOf = (d, id) => ING[id] || (d.own && d.own[id]) || (window.APP && window.APP.custom[id]) || ING.soda;
  window.CUPS = { finished, garnish, MUDDLE, iceSize, FOAM, ingOf, iceOptics, GARN, rimC, tint };
})();

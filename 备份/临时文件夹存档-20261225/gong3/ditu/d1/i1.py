"""地图按试用报告改：白底、名字不乱跳、点哪块进哪块、滚轮指哪放哪、往外一级一级退、挤不下的名字拉根线"""
import re
p = 'map.js'; s = open(p, encoding='utf-8').read()
def cut(a, b, new):
    """从 a 到 b（不含 b）整段换掉"""
    global s
    assert s.count(a) == 1, (s.count(a), a); i = s.index(a); j = s.index(b, i + len(a)); s = s[:i] + new + s[j:]
def sub(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:160]); s = s.replace(a, b)

# ---- 颜色：白纸、浅灰海
sub("LOOK = { sea: '#f4f5f3', land: '#efe9dc', wave: '#d9dcd8'", "LOOK = { sea: '#e9ebe8', land: '#fbfbfa', wave: '#dadeda'")
sub("[[17, LOOK.wave], [15.6, LOOK.sea], [11, '#cfd3ce'], [9.6, LOOK.sea], [5.6, '#c3c8c2'], [4.2, LOOK.sea]]", "[[17, LOOK.wave], [15.6, LOOK.sea], [11, '#cdd2cc'], [9.6, LOOK.sea], [5.6, '#bfc5be'], [4.2, LOOK.sea]]")
sub("g.addColorStop(0, '#fbfcfa'); g.addColorStop(.72, '#f1f2ef'); g.addColorStop(1, '#dfe0db');", "g.addColorStop(0, '#eceeeb'); g.addColorStop(.72, '#e2e5e1'); g.addColorStop(1, '#ccd1cb');")

# ---- 产区的颜色：收得越多越深；选中的那块不把里头的小块盖掉
cut("    const TINT = [", "    let flat = false;", """    const tint = k => k > 29 ? '#7d3440' : k > 9 ? '#93505a' : k > 2 ? '#ab7678' : k ? '#c39c97' : '#dccbc4', col = (n, a) => { const s = shade && shade(n); return s ? s : S.f && n !== S.f && a > .5 && n.size > .8 * S.f.size ? '#c3a09b' : a < .3 ? '#e2d5cf' : tint(n.count || 0); }; list.sort((a, b) => (a[1] > .3) - (b[1] > .3) || b[0].size - a[0].size); /* 现在站的这一块，自己先淡淡地铺一层 */ if (S.f && !S.lone && S.f.g && S.f.level > 1) { area(ox, S.f, lod); ox.fillStyle = '#ecdbd4'; ox.fill(); }
    /* 站在国家里头：别的大区先垫在底下；正在看的那几块后画，小的压着大的 */
""")
sub("ox.lineWidth = n.id === hot || kind === 2 ? 2 : kind ? 1.1 : .7; ox.strokeStyle = n.id === hot || kind === 2 ? '#4a0c16' : kind ? a < .5 ? '#a98984' : '#5a1f28' : '#bfa39d'; ox.stroke(); } }", "ox.lineWidth = n.id === hot ? 2 : kind ? 1.1 : .7; ox.strokeStyle = n.id === hot ? '#4a0c16' : kind ? '#5a1f28' : '#c9b2ac'; ox.stroke(); } }\n    if (S.lone && S.f.g) { area(ox, S.f, lod); ox.lineWidth = 2.6; ox.strokeStyle = '#4a0c16'; ox.stroke(); }")

# ---- 名字
cut("  /* 名字：重要的先放，放不下的不放。", "  function pin(c) {", """  /* 名字：收了酒的先放，放不下的往旁边空地上拉一根线写；没收酒的有空才写。每个名字也是一个能点的地方。
     放在哪边会记住，下一帧先试老地方，转起来、放大缩小的时候才不会上下乱跳 */
  function names(c) {
    hits = []; const S = shown(), box = (opt.block ? opt.block() : []).slice(), F = fonts, tap = 6, still = !(fly || held || spin || hypot(...vel) > 4), pinned = pinAt && S.f, late = []; if (pinAt) { const q = place(pinAt); if (q[2] > .05) box.push([q[0] - 8, q[1] - 8, q[0] + 8, q[1] + 8]); }
    const free = b => b[0] > 3 && b[2] < V.w - 3 && b[1] > (opt.top || 0) + 2 && b[3] < V.h - (opt.bottom || 0) - 2 && box.every(o => b[0] > o[2] || b[2] < o[0] || b[1] > o[3] || b[3] < o[1]);
    const wide = V.w > 700, top = S.f ? wide ? 17 : 15 : wide ? 16 : 14, kinds = new Map(), size = (n, z, sub, bold) => { c.font = `${bold ? 500 : 400} ${z}px ${F.zh}`; const w = c.measureText(n.zh).width; c.font = `400 ${round(z * .74)}px ${F.body}`; return [w, w + (sub ? c.measureText(sub).width + 4 : 0)]; };
    const write = (o, x0, y0) => { const { n, z, sub, bold, w, W } = o, b = [x0 - 3, y0 - 2, x0 + W + 3, y0 + z * 1.16], y = y0 + z * .92; box.push(b); hits.push({ id: n.id, t: b, b: [b[0] - tap, b[1] - tap - 4, b[2] + tap, b[3] + tap + 4] }); c.lineWidth = 4.4; c.lineJoin = 'round'; c.strokeStyle = 'rgba(251,251,250,.93)'; c.font = `${bold ? 500 : 400} ${z}px ${F.zh}`; c.strokeText(n.zh, x0, y); c.fillStyle = n.count || bold ? `rgb(${INK})` : `rgba(${INK},.6)`; c.fillText(n.zh, x0, y); if (sub) { c.font = `400 ${round(z * .74)}px ${F.body}`; c.strokeText(sub, x0 + w + 4, y - .5); c.fillStyle = LOOK.acc; c.fillText(sub, x0 + w + 4, y - .5); } return true; };
    const put = o => { const { n, z, W, p: [px, py], dot } = o, T = dot ? [[8, -z * .5], [-W - 8, -z * .5], [-W / 2, 8], [-W / 2, -z - 8]] : [[-W / 2, -z * .55], [-W / 2, z * .5], [-W / 2, -z * 1.6], ...(n.level === 1 ? [[-W * .92, -z * .55], [-W * .92, z * .5], [-W * .08, -z * .55], [-W * .08, z * .5]] : []), ...(pinned ? [[13, -z * .55], [-W - 13, -z * .55], [-W / 2, 12], [-W / 2, -z - 13]] : [])], ok = i => { const t = T[i]; if (!t) return false; const x = px + t[0], y = py + t[1]; return free([x - 3, y - 2, x + W + 3, y + z * 1.16]) && write(o, x, y); };
      if (n.lt && ok(n.lt)) return true; for (let i = 0; i < T.length; i++) if (ok(i)) { n.lt = i; return true; } return false; };
    /* 拉线：绕着那一点找一块空地 */
    const lead = o => { const { n, z, W, p: [px, py] } = o, h = z * 1.16, go = i => { const r = [24, 36, 50, 66, 86, 110][i >> 4], t = (i & 15) / 16 * PI * 2, ex = px + r * cos(t), ey = py + r * sin(t), x = cos(t) > .35 ? ex + 3 : cos(t) < -.35 ? ex - W - 3 : ex - W / 2, y = ey - h / 2; if (!free([x - 3, y - 2, x + W + 3, y + h])) return false; c.beginPath(); c.moveTo(px, py); c.lineTo(ex, ey); c.lineWidth = 3; c.strokeStyle = 'rgba(251,251,250,.8)'; c.stroke(); c.lineWidth = 1; c.strokeStyle = `rgba(${INK},.6)`; c.stroke(); c.beginPath(); c.arc(px, py, 1.8, 0, 7); c.fillStyle = `rgb(${INK})`; c.fill(); return write(o, x, y); }; if (n.ld !== undefined && go(n.ld)) return true; for (let i = 0; i < 96; i++) if (go(i)) { n.ld = i; return true; } return false; };
    c.textAlign = 'left'; c.textBaseline = 'alphabetic'; const src = pinned ? [S.f, ...(S.lone ? S.kids.filter(n => n !== S.f) : [])] : S.kids;
    const list = src.filter(n => n.c && (S.f || n.count)).map(n => ({ n, p: pinned && n === S.f ? place(pinAt) : place(n.at || n.c), rank: (n.count || 0) + (n.id === focus ? 1e6 : 0) })).filter(o => o.p[2] > .12 && o.p[0] > -20 && o.p[0] < V.w + 20 && o.p[1] > -20 && o.p[1] < V.h + 20).sort((a, b) => b.rank - a.rank);
    /* 小得看不见的先点一个红点，把点占的地方也算上，名字都躲着点 */
    for (const o of list) { const n = o.n; o.bold = n.id === focus; o.z = o.bold ? top + 3 : n.count ? top : top - 1.5; o.sub = n.count && !pinned ? String(n.count) : ''; [o.w, o.W] = size(n, o.z, o.sub, o.bold); o.dot = !!S.f && !(pinned && n === S.f) && (n.g ? V.R * n.r < 9 : true); if (!o.dot) continue; const [x, y] = o.p; c.beginPath(); c.arc(x, y, 3.2, 0, 7); c.fillStyle = n.count ? '#7a202c' : '#b79a94'; c.fill(); c.lineWidth = 1.4; c.strokeStyle = LOOK.paper; c.stroke(); box.push([x - 4.5, y - 4.5, x + 4.5, y + 4.5]); hits.push({ id: n.id, t: [x - 7, y - 7, x + 7, y + 7], b: [x - 15, y - 15, x + 15, y + 15] }); }
    const seen_ = o => o.p[0] > 6 && o.p[0] < V.w - 6 && o.p[1] > 6 && o.p[1] < V.h - 6; for (const o of list) if (o.n.count || o.bold) put(o) || late.push(o); if (still && S.f && !pinned) for (const o of late.splice(0)) if (seen_(o)) lead(o); for (const o of list) if (!o.n.count && !o.bold) put(o);
    /* 鼠标指着的那块要是没写名字，写在旁边 */
    if (hot && !hits.some(h => h.id === hot && h.t[2] - h.t[0] > 15)) { const o = list.find(o => o.n.id === hot); if (o && seen_(o)) put(o) || lead(o); }
    /* 城市，给人认路用 */
    if (V.k > 24 || S.f && V.k > 7) { const lim = V.k < 45 ? 1 : V.k < 130 ? 2 : V.k < 420 ? 3 : 4; for (const t of G.cities) { if (t.rank > lim) continue; const p = place(t.c); if (p[2] < .2 || p[0] < 0 || p[0] > V.w || p[1] < 0 || p[1] > V.h || !free([p[0] - 4, p[1] - 4, p[0] + 4, p[1] + 4])) continue; c.font = `400 12px ${F.body}`; const w = c.measureText(t.zh).width; for (const [dx, dy] of [[7, 4], [-w - 7, 4], [-w / 2, 17], [-w / 2, -8]]) { const b = [p[0] + dx - 3, p[1] + dy - 12, p[0] + dx + w + 3, p[1] + dy + 4]; if (!free(b)) continue; box.push(b, [p[0] - 5, p[1] - 5, p[0] + 5, p[1] + 5]); c.beginPath(); c.arc(p[0], p[1], 2, 0, 7); c.fillStyle = LOOK.paper; c.fill(); c.lineWidth = 1.1; c.strokeStyle = `rgba(${INK},.75)`; c.stroke(); c.lineWidth = 3; c.strokeStyle = 'rgba(251,251,250,.85)'; c.strokeText(t.zh, p[0] + dx, p[1] + dy); c.fillStyle = `rgba(${INK},.62)`; c.fillText(t.zh, p[0] + dx, p[1] + dy); break; } } }
  }
""")

# ---- 放大缩小：指着哪一点，哪一点就不动
cut("  function zoomAt(k, x, y) {", "  /* 朝某一点慢慢放大", """  function zoomAt(k, x, y) {
    const R = clamp(V.R * k, Rmin(), Rmax); if (R === V.R) return; Object.assign(B, basis()); const p = unplace(x, y); V.R = R; if (p) stick(p, x, y); if (R < world().R * 1.02) V.lat = mix(V.lat, 36, .2); dirty = true;
  }
  /* 转到让球面上这一点正好落在屏幕的 x、y 上。落点跑到球外头了，就让它贴着球边 */
  function stick(p, x, y) {
    const [a, b] = geoOf(p); for (let i = 0; i < 6; i++) { Object.assign(B, basis()); let q = unplace(x, y); if (!q) { const dx = x - V.x, dy = y - V.y, l = hypot(dx, dy) || 1; q = unplace(V.x + dx / l * V.R * .96, V.y + dy / l * V.R * .96); } const [c, d] = geoOf(q); let e = a - c; if (e > 180) e -= 360; if (e < -180) e += 360; V.lon += e; V.lat = clamp(V.lat + b - d, -72, 78); if (abs(e) + abs(b - d) < 1e-7) break; } if (V.lon > 180) V.lon -= 360; if (V.lon < -180) V.lon += 360;
  }
  /* 手停了：看看现在站在哪一级。往外缩，顺着上一级一级一级退；往里放、或者整个挪到别处了，才走进底下有酒的那一块 */
  let base_ = 0; function settle() {
    if (!opt.move) return; Object.assign(B, basis()); const c = unplace(V.x, room().y); let f = G.nodes.get(focus) || null, went = !f; if (!c || V.R <= world().R * 1.35) f = null; else {
      const RR = n => n.fR || (n.fR = fit(n).R), by = n => inside(n, c) ? -5 : acos(clamp(dot(n.c, c), -1, 1)) / ((n.r || .01) * 1.15); while (f) { const off_ = by(f) > 1; if (V.R >= RR(f) * .55 && !off_) break; if (off_) went = true; f = G.nodes.get(f.parent) || null; }
      if (went || V.R > base_ * 1.3) for (; ;) { let hit = null, hd = 9; for (const n of f ? G.kids.get(f.id) || [] : [...G.nodes.values()].filter(n => n.level === 1)) { if (!n.c || n.all || !n.count || cap(n) || V.R < RR(n) * (n.level === 1 ? .55 : .8)) continue; const d = by(n); if (d > (n.g && n.level > 1 ? 0 : 1)) continue; const k = d < 0 ? d + n.size * 1e-9 : d; if (k < hd) { hd = k; hit = n; } } if (!hit) break; f = hit; } }
    const best = f ? f.id : ''; if (best !== focus) { base_ = V.R; opt.move(best); }
  }
""")
sub("goTo(t); clearTimeout(nT); nT = setTimeout(settle, (fly ? fly.ms : 0) + 60); } let nT = 0;", """goTo(t); soon(); } let nT = 0; const soon = () => { clearTimeout(nT); nT = setTimeout(settle, (fly ? fly.ms : 0) + 60); };
  /* 还在看整个地球时按加号：朝最近的、有酒的国家凑过去，别放大一片海 */
  function toward(k) { const c = basis().f; let b = null, bd = 9; for (const n of G.nodes.values()) if (n.level === 1 && n.count) { const d = acos(clamp(dot(n.c, c), -1, 1)) / (1 + log(1 + n.count) * .12); if (d < bd) { bd = d; b = n; } } if (!b) return nudge(k, V.x, V.y); const t = fit(b), R = min(V.R * k, max(t.R, V.R * 1.05)), s = clamp(max(.55, log(R / V.R) / max(.01, log(t.R / V.R))), 0, 1), q = vec(t.lon, t.lat), [lon, lat] = geoOf([0, 1, 2].map(i => mix(c[i], q[i], s))); goTo({ lon, lat, R }); soon(); }""")

# ---- 点了哪儿：正好点在字上算字的；底下是哪块红就进哪块；都不是，再看离谁近
cut("  function pick(x, y) {", "\n  /* ---------- 手 ----------", """  function pick(x, y) {
    const S = shown(), on = (h, b) => x > b[0] && x < b[2] && y > b[1] && y < b[3], near_ = k => hits.filter(h => on(h, h[k])).sort((a, b) => hypot((a.t[0] + a.t[2]) / 2 - x, (a.t[1] + a.t[3]) / 2 - y) - hypot((b.t[0] + b.t[2]) / 2 - x, (b.t[1] + b.t[3]) / 2 - y))[0], small = L => L.sort((a, b) => a.size - b.size)[0]; let h = near_('t'); if (h) return h.id; const p = unplace(x, y);
    if (p) { const L = S.f ? S.kids : [...G.nodes.values()].filter(n => n.level === 1), n = small(L.filter(n => !n.all && inside(n, p))) || small(L.filter(n => inside(n, p))); if (n) return n.id; if (!S.f) { const m = small([...G.nodes.values()].filter(n => n.level === 2 && inside(n, p))); if (m) return m.parent; } }
    h = near_('b'); if (h) return h.id; if (!p) return ''; /* 没点着：离得最近的一个，二十来个点以内也算 */
    let best = null, bd = 26; for (const n of S.kids) { if (!n.c) continue; const o = place(n.at || n.c); if (o[2] < .1) continue; const d = hypot(o[0] - x, o[1] - y); if (d < bd) { bd = d; best = n; } } if (best) return best.id;
    if (S.f) { const n = small([...G.nodes.values()].filter(n => n.level === 2 && inside(n, p))) || [...G.nodes.values()].filter(n => n.level === 1 && inside(n, p))[0]; if (n && n.id !== focus && !S.path.includes(n)) return n.id; } return null;
  }
""")
# ---- 鼠标放上来，地球就别转了；手停下以后再画一遍，把拉线的名字补上
sub("if (e.pointerType === 'mouse') { const id = pick(...at(e)) || '';", "if (e.pointerType === 'mouse') { if (spin) { spin = 0; dirty = true; } const id = pick(...at(e)) || '';")
sub("lastT = t; const m = step(dt); if (!dirty) return false; dirty = false; draw(); return true; }", "lastT = t; step(dt); const b = !!(fly || held || spin || hypot(...vel) > 4); if (wasB && !b) dirty = true; wasB = b; if (!dirty) return false; dirty = false; draw(); return true; } let wasB = false;")
# ---- 键盘
sub("clearTimeout(wt); wt = setTimeout(settle, 220); }, { passive: false });", "clearTimeout(wt); wt = setTimeout(settle, 220); }, { passive: false });\n    el.addEventListener('keydown', e => { const m = { ArrowLeft: [70, 0], ArrowRight: [-70, 0], ArrowUp: [0, 70], ArrowDown: [0, -70] }[e.key]; if (m) { e.preventDefault(); fly = null; spin = 0; shift(...m); dirty = true; clearTimeout(wt); wt = setTimeout(settle, 500); } else if (e.key === '+' || e.key === '=') { e.preventDefault(); spin = 0; focus ? nudge(1.9, V.x, V.y) : toward(1.9); } else if (e.key === '-') { e.preventDefault(); spin = 0; nudge(1 / 1.9, V.x, V.y); } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const id = pick(V.x, V.y); if (id && id !== focus) opt.pick && opt.pick(id); } });")
# ---- 对外
sub("goTo(n ? fit(n, (G.kids.get(n.id) || []).length ? 1 : .62) : { ...world(), lon: V.lon }, now); dirty = true; }", "const t = n ? fit(n, (G.kids.get(n.id) || []).length ? 1 : .62) : { ...world(), lon: V.lon }; base_ = t.R; goTo(t, now); dirty = true; }, /* 现在是不是没看见整个地球 */ get away() { return !!focus || V.R > world().R * 1.12; }")
sub("zoom(k) { spin = 0; nudge(k, V.x, V.y); }", "zoom(k) { spin = 0; k > 1 && !focus ? toward(k) : nudge(k, V.x, V.y); }, settle")
open(p, 'w', encoding='utf-8').write(s); print(len(s))

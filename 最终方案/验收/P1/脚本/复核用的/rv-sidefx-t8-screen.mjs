// 倒酒那一刻，瓶身酒标在屏幕里露出多少（正对镜头的采样点里，落在画布内的比例；按投影面积加权）
import { load, NEW, OLD, IDS, ROOT } from './lib.mjs';
import { rows } from './t5-steps.mjs';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const A = load(OLD), B = load(NEW), clamp = (x, a, b) => x < a ? a : x > b ? b : x, FL = 1 / Math.tan(12 * Math.PI / 180);
const gctx = vm.createContext({}); gctx.window = gctx; vm.runInContext(readFileSync(ROOT + '/bot/js/glass.js', 'utf8'), gctx); const G = gctx.GLASS;
// 屏幕、面板上沿（由取景基线倒推：cy = 1 - 2*bottom/H）
const SCR = [['手机 390x844', 390, 844, 0, -.46445, 1], ['手机 360x640', 360, 640, 0, -.325, 1], ['手机 430x932', 430, 932, 0, -.51502, 1], ['平板 768x1024', 768, 1024, 0, -.55859, 1], ['电脑 1440x900', 1440, 900, .32222, -.86, 0], ['电脑 1280x720', 1280, 720, .3625, -.86, 0], ['电脑 1920x1080', 1920, 1080, .24167, -.86, 0]];
const view = (g, W, H, cx, cy, nar) => { const bottom = (1 - cy) / 2 * H, up = nar ? 5.6 : 6.4, top = nar ? 54 : 26; let hv = Math.max((g.H + up) * H / Math.max(120, bottom - top), nar ? 0 : 19.5); const right = nar ? 0 : (cx + 1) / 2 * W * 2 - W, room = nar ? W : W - right; hv = Math.max(hv, g.rmax * 2 * 1.62 * H / room); return { hv, cx, cy, mid: g.H * .5, bottom }; };
const proj = (v, W, H) => { const dist = v.hv * FL / 2, camY = v.mid + dist * .075, sx = v.cx, sy = v.cy + FL * camY / dist, asp = W / H, AA = FL / asp; return p => { const z = dist - p[2]; return [((p[0]) * AA / z + sx + 1) / 2 * W, (1 - ((p[1] - camY) * FL / z + sy)) / 2 * H, z]; }; };
const mat = (c, id, a, nar, g, bx = .7, by) => { const m = c.BOT.size(id).mouth, sc = clamp(12.2 / m, .44, .8) * (nar ? 1.12 : 1), By = by ?? g.H + 3.4; return c.__I.mul(c.__trs([bx + Math.sin(a) * m * sc, By - Math.cos(a) * m * sc, 0], [0, 0, a], sc), c.__trs([0, 0, 0], [0, -.35, 0], 1)); };
const ap = (M, p) => [0, 1, 2].map(i => M[i] * p[0] + M[4 + i] * p[1] + M[8 + i] * p[2] + M[12 + i]);
function shown(lab, M, P, W, H, dist, yMax) { // 三角形：朝镜头的投影面积，和落在屏幕里的那部分
  const p = lab.m.p, t = lab.m.x; let tot = 0, inn = 0, minx = 1e9, maxx = -1e9; const V = []; for (let i = 0; i < p.length; i += 3) { const w = ap(M, [p[i], p[i + 1], p[i + 2]]); V.push(P(w)); }
  for (let i = 0; i < t.length; i += 3) { const [a, b, c] = [V[t[i]], V[t[i + 1]], V[t[i + 2]]], ar = ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2; const f = -ar * (lab.flip || 1); if (f <= 0) continue; tot += f; const x = (a[0] + b[0] + c[0]) / 3, y = (a[1] + b[1] + c[1]) / 3; minx = Math.min(minx, x); maxx = Math.max(maxx, x); if (x > 0 && x < W && y > 0 && y < yMax) inn += f; } return [tot, inn, minx, maxx]; }
const only = process.argv[2];
for (const [name, W, H, cx, cy, nar] of SCR) { if (only && !name.includes(only)) continue; console.log('\n== ' + name); const seen = {};
  for (const r of rows) { const g = G[r.on === 'work' ? 'beaker' : r.glass], k = r.id + (r.on === 'work' ? 'beaker' : r.glass); if (seen[k]) continue; seen[k] = 1; const v = view(g, W, H, cx, cy, nar), P = proj(v, W, H), a = nar ? 2.2 : 1.95, L0 = A.BOT.live(r.id), L1 = B.BOT.live(r.id), out = [];
    L1.labels.forEach((l, i) => { // 判断哪面朝镜头：用面积符号，先对正面标试
      const f = (L, c) => { const M = mat(c, r.id, a, nar, g), x = shown(L.labels[i], M, P, W, H, 0, H); return x; }; const [t0, i0] = f(L0, A), [t1, i1, mn, mx] = f(L1, B); if (t1 < 60 && t0 < 60) return; out.push(`${l.q.art.replace(r.id + '-', '')} ${(i0 / t0 * 100).toFixed(0)}%→${(i1 / t1 * 100).toFixed(0)}%`); });
    // 整瓶在屏幕里的部分：瓶轴上每 .25 厘米一点
    const ax = (c) => { const M = mat(c, r.id, a, nar, g), m = c.BOT.size(r.id).mouth; let n = 0, k = 0; for (let y = 0; y <= m; y += .1) { const q = P(ap(M, [0, y, 0])); n++; if (q[0] > 0 && q[0] < W && q[1] > 0 && q[1] < H) k++; } return k * .1; };
    console.log(r.id.padEnd(11), (r.on === 'work' ? 'beaker' : r.glass).padEnd(8), 'hv', v.hv.toFixed(2), ' 瓶轴在屏幕里(厘米)', ax(A).toFixed(1) + '→' + ax(B).toFixed(1), ' ', out.join('  ')); } }

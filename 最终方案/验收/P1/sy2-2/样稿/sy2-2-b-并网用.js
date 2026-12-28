/* 并网用：和 sy2-2-b-b.js 一样，只是莳萝的铁丝扣塞子照网站里的共用函数 clip 写，不引用 BOT.DEF（单独打开跑不了，给 并函数瓶.mjs 用）。
   sy2 组第 2 批样稿：lemonsh（柠檬糖液）、dillsh（莳萝酸甜汁）。只写改了的字段。
   要和 zz/sy2-common/b.js 一起用（那份在前）：梅森罐的螺纹、铁丝扣的弯管在那边改。 */
(() => {
  const { sin, cos, PI, hypot, max, min, abs, pow } = Math, mix = (a, b, k) => a + (b - a) * k;
  const put = (id, o) => BOT.add(id, { ...BOT.DEF[id], ...o });
  const geo = () => ({ p: [], n: [], t: [], x: [] }), mesh = (k, g) => k.mesh(g.p, g.n, g.t, g.x);
  const rnd = (s = 1) => () => (s = (s * 16807 + 11) % 2147483647) / 2147483647, sub = (a, b) => a.map((v, i) => v - b[i]), add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], nor = v => { const l = hypot(...v) || 1; return v.map(q => q / l); }, crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const quad = (g, b, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = b + j * (w + 1) + i, c = a + w + 1; g.x.push(a, a + 1, c, a + 1, c + 1, c); } };

  /* ==================== 柠檬糖液 ==================== */
  /* 一条削下来的柠檬皮：宽片，外黄里白，自己卷成一个圈，两处着地。
     贴图左半是外皮，右半是里面的白瓤。躺在台面上，y 从 0 起 */
  const PEEL = (() => { let G = null; return k => { if (!G) {
    G = geo(); const N = 100, M = 14, TURN = 1.30, W = 1.42, TH = .075, U0 = .5 - .5 / TURN;
    const C = u => { const a = -PI / 2 + 2 * PI * TURN * (u - U0), e = abs(2 * u - 1), r = 1.02 + .30 * pow(e, 2.2); return [3.0 * (u - .5) + .10 * sin(u * 9), r * sin(a), r * cos(a)]; };
    const F = u => { const c = C(u), t = nor(sub(C(u + .004), C(u - .004))), a = -PI / 2 + 2 * PI * TURN * (u - U0), q = [0, sin(a), cos(a)], n = nor(add(q, t, -dot(q, t))); return { c, n, s: crs(t, n) }; };
    const wd = u => W * (.40 + .60 * pow(max(0, 1 - pow(abs(2 * u - 1), 5)), .6)) * (1 + .05 * sin(u * 17) + .035 * sin(u * 31 + 1));
    const at = (u, v, f) => { const { c, n, s } = F(u), w = wd(u); return add(add(c, s, v * w * .5 + .05 * sin(u * 12 + v)), n, f * TH * (1 - .55 * pow(abs(v), 4)) - .13 * w * v * v + .02 * sin(u * 23 + v * 3)); };
    for (const f of [1, -1]) { const b = G.p.length / 3; for (let j = 0; j <= N; j++) for (let i = 0; i <= M; i++) { const u = mix(.0005, .9995, .5 - .5 * cos(j / N * PI)), v = i / M * 2 - 1, p = at(u, v, f), a = sub(at(u, min(1, v + .05), f), at(u, max(-1, v - .05), f)), d = sub(at(min(.9995, u + .004), v, f), at(max(.0005, u - .004), v, f)), n = nor(crs(a, d)), g = F(u).n, q = dot(n, g) * f < 0 ? n.map(z => -z) : n; G.p.push(...p); G.n.push(...q); G.t.push(f > 0 ? .25 + v * .235 : .75 + v * .235, .015 + .97 * u); } quad(G, b, M, N); }
    /* 刀口：外皮和白瓤之间那一道厚度，两头也封上 */
    for (const v of [-1, 1]) { const b = G.p.length / 3; for (let j = 0; j <= N; j++) for (let i = 0; i <= 1; i++) { const u = mix(.0005, .9995, .5 - .5 * cos(j / N * PI)); G.p.push(...at(u, v, i ? 1 : -1)); G.n.push(...F(u).s.map(z => z * v)); G.t.push(.75, .015 + .97 * u); } quad(G, b, 1, N); }
    for (const u of [.0005, .9995]) { const b = G.p.length / 3, t = nor(sub(C(u + .004), C(u - .004))).map(z => u < .5 ? -z : z); for (const f of [-1, 1]) for (let i = 0; i <= M; i++) { G.p.push(...at(u, i / M * 2 - 1, f)); G.n.push(...t); G.t.push(.75, u < .5 ? .02 : .98); } quad(G, b, M, 1); }
    let lo = 9; for (let i = 1; i < G.p.length; i += 3) lo = min(lo, G.p[i]); for (let i = 1; i < G.p.length; i += 3) G.p[i] -= lo;
  } return mesh(k, G); }; })();
  /* 倒酒时从罐口看进去的那一面糖液：口下 2 毫米一片，缺掉朝上的那一角（那里是空的）。
     盖着、立着都看不见它：引擎先画玻璃，它只从罐口露出来 */
  const FILM = k => { const p = [0, 13.1, 0], n = [.557, .659, .507], t = [.5, .5], x = [], M = 64; for (let i = 0; i <= M; i++) { const a = i / M * 2 * PI, c = .94 * sin(a) - .342 * cos(a), r = min(3.06, c > .01 ? 1.2 / c : 9); p.push(sin(a) * r, 13.1, cos(a) * r); n.push(.557, .659, .507); t.push(.5, .5); if (i) x.push(0, i, i + 1); } return k.mesh(p, n, t, x); };
  put('lemonsh', {
    liquid: '#fff0a0', inside: undefined, foot: .36, heel: .5, wall: .22, frost: .18, glass: '#fcfdfb',
    body: [[0, 3.55], [.5, 3.95], [1.3, 4.05], [9.4, 4.05], [11.0, 3.6, , , 1.2], [11.5, 3.42, , , .3], [11.89, 3.4, , , .13], [12.12, 3.533, , , .13], [12.35, 3.4, , , .13], [12.41, 3.4, , , .13], [12.64, 3.533, , , .13], [12.87, 3.4, , , .13], [13.18, 3.39, , , .1], [13.3, 3.28, , , .07], [13.3, 3.16, , , .05], [13.1, 3.10, , , .1], [11.4, 3.10]],
    parts: [{ make: FILM, top: 0, mat: 'matte', col: '#e8d88a' }],
    cap: [{ body: [[11.75, 3.62], [11.85, 3.74, , , .06], [12.15, 3.70, , , .08], [12.45, 3.76, , , .08], [12.75, 3.70, , , .08], [13.4, 3.72], [13.55, 3.58, , , .1]], mat: 'satin', col: '#d6d5cf', ribs: [90, .06, 12.8, 13.35] }, { body: [[13.4, 3.5], [13.62, 3.45, , , .08], [13.6, 3.1], [13.66, 2.9]], mat: 'metal', col: '#c9ccce' },
      { make: PEEL, top: 0, at: [3.55, 0, 3.95], rot: [0, 42, 0], art: 'sy2-peel', cm: 2.8, mat: 'skin' }],
  });

  /* ==================== 莳萝酸甜汁 ==================== */
  /* 一小枝莳萝：主茎上左右错开长几片羽叶，每片再分两级，最末一级是细丝。躺在瓶脚右前边 */
  const DILL = (() => { let G = null; return k => { if (!G) {
    G = geo(); const r = rnd(23), AT = [3.68, 4.20], TH = 40 * PI / 180, RB = 3.86;
    /* 摆到台面上：自己的 x 顺着茎，z 朝外；碰到玻璃就贴着玻璃，碰到台面就搁在台面上 */
    const set = ([x, y, z], w) => { let X = AT[0] + x * cos(TH) + z * sin(TH), Z = AT[1] - x * sin(TH) + z * cos(TH); const l = hypot(X, Z); if (l < RB + w) { X *= (RB + w) / l; Z *= (RB + w) / l; } return [X, max(w, y), Z]; };
    const thread = (P, r0, r1, tone, m = 3, v0 = .04) => { const Q = P.map((p, i) => set(p, mix(r0, r1, i / (P.length - 1)))), b = G.p.length / 3, L = Q.length; let s = null; Q.forEach((p, i) => { const t = nor(sub(Q[min(L - 1, i + 1)], Q[max(0, i - 1)])), z = s || crs(t, abs(t[1]) > .9 ? [1, 0, 0] : [0, 1, 0]); s = nor(add(z, t, -dot(z, t))); const u = crs(s, t), w = mix(r0, r1, i / (L - 1)); for (let q = 0; q < m; q++) { const a = q / m * 2 * PI, n = s.map((v, j) => v * cos(a) + u[j] * sin(a)); G.p.push(...add(p, n, w)); G.n.push(...n); G.t.push(tone, v0 + (.96 - v0) * i / (L - 1)); } }); for (let i = 0; i < L - 1; i++) for (let q = 0; q < m; q++) { const a = b + i * m + q, c = b + i * m + (q + 1) % m; G.x.push(a, c, a + m, c, c + m, a + m); } };
    const bend = (p, d, l, sag, n) => { const o = [p]; let c = p, e = d; for (let i = 0; i < n; i++) { e = nor(add(e, [0, -1, 0], sag / n)); c = add(c, e, l / n); o.push(c); } return o; };
    const turn = (d, n, a) => { const s = crs(n, d); return nor(add(d.map(v => v * cos(a)), s, sin(a))); };
    /* 一片羽叶：d 朝哪长，n 叶面朝哪 */
    const frond = (p, d, n, l, tone, sag) => {
      const R = bend(add(p, d, -.03), d, l, sag, 8); thread(R, .042, .014, .92, 5, .45);
      const at = f => { const x = f * 8, i = min(7, x | 0), q = x - i; return [R[i].map((v, j) => mix(v, R[i + 1][j], q)), nor(sub(R[i + 1], R[i]))]; };
      const NP = 7; for (let i = 0; i <= NP; i++) for (const s of i === NP ? [0] : [-1, 1]) { const f = i === NP ? .97 : .20 + .74 * (i + (s > 0 ? .28 : 0)) / NP, [c, t] = at(f), pl = l * (i === NP ? .17 : .46 * pow(1 - f * .78, .9)) * (.88 + .24 * r()), nn = nor([n[0] + (r() - .5) * .5, n[1] + (r() - .5) * .5, n[2] + (r() - .5) * .5]), e = s ? turn(t, nn, s * (.92 - .30 * f + (r() - .5) * .22)) : t, A = bend(c, e, pl, .22 + r() * .25, 4), tn = min(.70, max(.04, tone + (r() - .5) * .22));
        thread(A, .021, .011, tn); const at2 = f => { const x = f * 4, i = min(3, x | 0), q = x - i; return [A[i].map((v, j) => mix(v, A[i + 1][j], q)), nor(sub(A[i + 1], A[i]))]; };
        const NT = max(2, Math.round(pl / .30)); for (let j = 0; j < NT; j++) for (const s2 of [-1, 1]) { const g = .22 + .74 * (j + (s2 > 0 ? .4 : 0)) / NT, [c2, t2] = at2(g), n2 = nor([nn[0] + (r() - .5) * 1.1, nn[1] + (r() - .5) * 1.1, nn[2] + (r() - .5) * 1.1]); thread(bend(c2, turn(t2, n2, s2 * (.62 + (r() - .5) * .34)), pl * (.50 - .26 * g) * (.85 + .4 * r()) + .10, .15 + r() * .5, 3), .0185, .0085, min(.72, max(.03, tn + (r() - .5) * .16))); } }
    };
    /* 主茎：右头是切口，往左前慢慢细下去 */
    const S = [[4.0, .10, -.62], [2.7, .14, -.12], [1.3, .30, .12], [-.1, .46, .10], [-1.3, .52, -.06], [-2.2, .46, -.24]], ST = []; for (let i = 0; i < S.length - 1; i++) { const a = S[max(0, i - 1)], b = S[i], c = S[i + 1], d = S[min(S.length - 1, i + 2)]; for (let j = 0; j < 5; j++) { const t = j / 5; ST.push([0, 1, 2].map(q => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t))); } } ST.push(S[S.length - 1]);
    thread(ST, .085, .045, .92, 8, .45);
    const on = f => { const x = f * (ST.length - 1), i = min(ST.length - 2, x | 0); return ST[i].map((v, j) => mix(v, ST[i + 1][j], x - i)); };
    for (const [f, dx, dy, dz, l, tone, sag] of [[.30, -.50, .66, -.50, 2.3, .10, .50], [.40, -.62, .30, .62, 2.6, .30, .55], [.52, -.58, .74, -.30, 2.5, .16, .55], [.62, -.72, .40, .50, 2.5, .44, .60], [.74, -.78, .60, -.40, 2.3, .26, .60], [.86, -.86, .36, .30, 2.2, .52, .50], [1, -.93, .26, -.24, 2.2, .40, .40]]) { const d = nor([dx, dy, dz]); frond(on(f), d, nor(crs(crs(d, [0, 1, .35]), d)), l, tone, sag); }
  } return mesh(k, G); }; })();
  put('dillsh', {
    liquid: '#cada74', inside: undefined, foot: .42, heel: .4, wall: .2, frost: .18, glass: '#f8fbf9',
    body: [[0, 3.25], [.5, 3.65], [1.3, 3.75], [11.2, 3.75], [14.2, 3.0, , , 2.2], [16.6, 1.6, , , 1.8], [17.9, 1.40], [19.05, 1.38], [19.25, 1.62, , , .18], [20.22, 1.62, , , .16], [20.4, 1.42, , , .12], [20.36, 1.16, , , .10], [20.1, 1.06, , , .12], [18.6, 1.05]],
    cap: [...clip(20.4, 1.62, 1.38), { make: DILL, top: 0, art: 'sy2-dill', cm: 2, mat: 'skin' }],
  });
})();

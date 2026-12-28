/* 杯型：外轮廓 / 内轮廓都是 [半径, 高度]，单位 cm。 */
(() => {
  const foot = (stemTop, r = 3.7) => [[0, 0], [r, 0], [r, .06], [r - .3, .12], [1.2, .26], [.40, .7], [.24, 1.8], [.195, stemTop * .6], [.24, stemTop - .9]];
  const sc = (g, k) => ({ ...g, outer: g.outer.map(([r, y], i) => [g.stem && i < 9 ? r : r * k, g.stem && i < 9 ? y : y * k + (g.stem ? g.stem * (1 - k) : 0)]), inner: g.inner.map(([r, y]) => [r * k, y * k + (g.stem ? g.stem * (1 - k) : 0)]) });
  const RAW = {
    rocks: {
      zh: '古典杯',
      outer: [[0, 0], [3.6, 0], [3.95, .12], [4.08, .6], [4.2, 5], [4.3, 9.2]],
      inner: [[0, 1.45], [3.1, 1.45], [3.55, 1.62], [3.78, 2.4], [3.95, 5], [4.08, 9.2]],
      ribs: [0, 0, 0, 0],
    },
    collins: {
      zh: '高球杯',
      outer: [[0, 0], [2.75, 0], [3.05, .12], [3.14, .6], [3.2, 7], [3.3, 15.4]],
      inner: [[0, 1.35], [2.35, 1.35], [2.72, 1.55], [2.9, 2.4], [2.98, 7], [3.1, 15.4]],
      ribs: [0, 0, 0, 0],
    },
    balloon: {
      zh: '葡萄酒杯',
      outer: [...foot(7.4), [.62, 7.2], [1.7, 7.75], [3.5, 9.1], [4.75, 11.2], [4.95, 13.2], [4.6, 15.4], [3.95, 17.6]],
      inner: [[0, 7.55], [.9, 7.62], [1.9, 8.05], [3.42, 9.25], [4.62, 11.2], [4.82, 13.2], [4.48, 15.4], [3.85, 17.6]],
      ribs: [0, 0, 0, 0],
    },
    coupe: {
      zh: '碟形杯',
      outer: [...foot(8.6), [.6, 8.5], [2.0, 8.95], [3.9, 10.0], [4.85, 11.6], [5.0, 13.4]],
      inner: [[0, 8.8], [1.0, 8.86], [2.2, 9.18], [3.82, 10.15], [4.72, 11.6], [4.9, 13.4]],
      ribs: [0, 0, 0, 0],
    },
    martini: {
      zh: '马天尼杯',
      outer: [...foot(9), [.42, 8.7], [.8, 9.15], [3.2, 11.9], [5.7, 14.9]],
      inner: [[0, 9.1], [.35, 9.12], [.8, 9.42], [3.1, 11.98], [5.6, 14.9]],
      ribs: [0, 0, 0, 0],
    },
    flute: {
      zh: '香槟杯',
      outer: [...foot(7.4, 3.1), [.6, 7.4], [1.5, 8.4], [2.35, 10.8], [2.62, 14], [2.5, 17], [2.25, 20.4]],
      inner: [[0, 7.85], [.6, 8.0], [1.4, 8.75], [2.22, 10.9], [2.5, 14], [2.39, 17], [2.15, 20.4]],
      ribs: [0, 0, 0, 0],
    },
    beaker: {
      zh: '调酒杯',
      outer: [[0, 0], [3.9, 0], [4.3, .15], [4.42, .7], [4.45, 6], [4.55, 13.4]],
      inner: [[0, 1.2], [3.5, 1.2], [4.0, 1.4], [4.15, 2.1], [4.2, 6], [4.33, 13.4]],
      ribs: [0, 0, 0, 0],
    },
  };
  /* 杯子按真实酒量收小，脚拉长，杯壁削薄 */
  const thin = (g, w) => ({ ...g, inner: g.inner.map(([r, y], i) => { if (i < g.inner.length - 3) return [r, y]; const o = g.outer[g.outer.length - (g.inner.length - i)]; return o && Math.abs(o[1] - y) < .3 ? [o[0] - w, y] : [r, y]; }) });
  for (const [id, k, stem, lift] of [['rocks', .86], ['collins', .905], ['balloon', .84, 7.4, 3.4], ['coupe', .86, 8.6, 3.6], ['martini', .935, 9, 2.4], ['flute', .99, 7.4, 1.5]]) { const g = RAW[id]; if (stem) g.stem = stem; let q = thin(sc(g, k), .07); if (lift) { q = { ...q, outer: q.outer.map(([r, y], i) => [r, i >= 7 ? y + lift * (i === 7 ? .6 : 1) : y]), inner: q.inner.map(([r, y]) => [r, y + lift]) }; } RAW[id] = q; }
  /* 两只红酒杯：尺寸就是真杯子的，不再缩放 */
  RAW.bordeaux = { zh: '波尔多杯', stem: 9.6, outer: [...foot(9.6, 4.0), [.6, 9.5], [1.9, 10.1], [3.6, 11.4], [4.6, 13.4], [4.75, 15.4], [4.45, 18.2], [3.75, 20.6], [3.3, 22.5]], inner: [[0, 9.85], [1.0, 9.92], [2.1, 10.4], [3.52, 11.55], [4.5, 13.4], [4.66, 15.4], [4.37, 18.2], [3.68, 20.6], [3.23, 22.5]], ribs: [0, 0, 0, 0] };
  RAW.burgundy = { zh: '勃艮第杯', stem: 9.4, outer: [...foot(9.4, 4.2), [.6, 9.3], [2.1, 9.85], [4.1, 11.1], [5.2, 13.0], [5.4, 14.8], [5.0, 17.2], [4.1, 19.6], [3.55, 21.4]], inner: [[0, 9.65], [1.1, 9.72], [2.3, 10.15], [4.02, 11.25], [5.1, 13.0], [5.31, 14.8], [4.92, 17.2], [4.03, 19.6], [3.48, 21.4]], ribs: [0, 0, 0, 0] };
  const chaikin = (p, n) => {
    for (; n--;) {
      const q = [p[0]];
      for (let i = 0; i < p.length - 1; i++) {
        const [a, b] = [p[i], p[i + 1]];
        if (i) q.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25]);
        if (i < p.length - 2) q.push([a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]);
      }
      q.push(p[p.length - 1]);
      p = q;
    }
    return p;
  };
  const N = 256;
  /* 高度 -> 半径 */
  const table = (p, H) => {
    const t = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const y = i / (N - 1) * H;
      let r = 0;
      for (let k = 0; k < p.length - 1; k++) {
        const [a, b] = [p[k], p[k + 1]], lo = Math.min(a[1], b[1]), hi = Math.max(a[1], b[1]);
        if (y < lo - 1e-6 || y > hi + 1e-6) continue;
        const f = hi - lo < 1e-6 ? 1 : (y - a[1]) / (b[1] - a[1]);
        r = Math.max(r, a[0] + (b[0] - a[0]) * f);
      }
      t[i] = r;
    }
    return t;
  };
  const GLASS = {};
  for (const id in RAW) {
    const g = RAW[id], outer = chaikin(g.outer, 3), inner = chaikin(g.inner, 3), H = g.outer.at(-1)[1];
    const ro = table(outer, H), ri = table(inner, H), yb = g.inner[0][1], dy = H / (N - 1);
    const vol = new Float32Array(N);
    for (let i = 1; i < N; i++) {
      const y = i * dy, r = y > yb ? (ri[i] + ri[i - 1]) / 2 : 0;
      vol[i] = vol[i - 1] + Math.PI * r * r * dy;
    }
    const at = (t, y) => { const f = Math.max(0, Math.min(N - 1.001, y / dy)), i = f | 0; return t[i] + (t[i + 1] - t[i]) * (f - i); };
    GLASS[id] = {
      id, zh: g.zh, outer, inner, H, yb, ro, ri, vol, ribs: g.ribs, N,
      rmax: Math.max(...ro), foot: g.stem ? g.outer[1][0] : 1, rim: g.outer.at(-1)[0], cap: vol[N - 1],
      Rin: y => at(ri, y), Rout: y => at(ro, y), volAt: y => at(vol, y),
      levelOf(v) {
        let a = 0, b = N - 1;
        while (b - a > 1) { const m = (a + b) >> 1; vol[m] < v ? a = m : b = m; }
        const d = vol[b] - vol[a];
        return Math.max(yb, (a + (d > 1e-6 ? Math.min(1, Math.max(0, (v - vol[a]) / d)) : 0)) * dy);
      },
    };
  }
  Object.defineProperty(GLASS, 'smooth', { value: chaikin });
  window.GLASS = GLASS;
})();

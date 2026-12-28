/* 酒液模拟：一列按体积等分的小格，各带吸光系数、浑浊度、密度。
   倒入 = 插入新格；重的下沉、轻的上浮；搅动越强混得越匀。 */
(() => {
  const DV = 1.5, K = 9; // 每格 1.5ml；字段：密度 σr σg σb 浑浊 白r 白g 白b 气泡
  const lin = c => c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4);
  const hexLin = h => [1, 3, 5].map(i => lin(parseInt(h.slice(i, i + 2), 16) / 255));
  const DARK = { kahlua: [.95, 1.55, 2.3], espresso: [.95, 1.6, 2.4], cola: [.48, .86, 1.14], violette: [1.5, 1.75, .35], pandan: [.44, .09, .74] };
  const optics = ing => {
    if (ing._o) return ing._o;
    const c = hexLin(ing.color), m = ing.id === 'wholeegg' ? .6 : ing.id === 'pandan' ? .5 : ing.juice ? .85 : { clear: 0, tinted: 0, cloudy: .26, opaque: 1.7, foam: 5 }[ing.look] || 0;
    const s = DARK[ing.id] || c.map(v => ing.look === 'clear' ? .003 : Math.min(3.2, -Math.log(Math.max(.006, v)) / 5) * (m ? .45 : 1));
    return ing._o = [ing.density, ...s, m, ...c.map(v => v * m), ing.fizz ? 1 : 0]; // 白度按浑浊度加权，清酒不会把果汁冲灰
  };
  class Liquid {
    constructor(glass) {
      this.g = glass; this.n = 0; this.max = Math.ceil(glass.cap / DV) + 8;
      this.c = new Float32Array(this.max * K);
      this.acc = 0; this.agit = 0; this.swirl = 0; this.vol = 0; this.solid = 0;
      this.tex = new Float32Array(64 * 4 * 4); this.dirty = true; this.level = glass.yb; this.first = true;
      this.parts = {};
    }
    clone() { const l = new Liquid(this.g); l.n = this.n; l.c.set(this.c); l.vol = this.vol; l.solid = this.solid; l.tex.set(this.tex); l.first = this.first; l.parts = { ...this.parts }; l.refresh(); return l; }
    clear() { this.n = 0; this.vol = 0; this.acc = 0; this.agit = 0; this.swirl = 0; this.solid = 0; this.parts = {}; this.first = true; this.dirty = true; this.refresh(); }
    /* 倒入：gentle=true 表示沿勺背轻轻铺 */
    pour(ing, ml, gentle, optic) {
      if (!(ml > 0)) return;
      const o = optic || optics(ing);
      if (ing && ing.id) this.parts[ing.id] = (this.parts[ing.id] || 0) + ml;
      this.vol += ml; this.acc += ml;
      while (this.acc >= DV && this.n < this.max) {
        this.acc -= DV;
        const pen = gentle ? .02 : .55, at = this.n - Math.floor(Math.random() * Math.random() * this.n * pen);
        const i = Math.max(0, Math.min(this.n, at));
        this.c.copyWithin((i + 1) * K, i * K, this.n * K);
        this.c.set(o, i * K); this.n++;
        if (!gentle && i > 0) this.mix(i, i - 1, .3);
      }
      this.agit = gentle ? Math.max(this.agit, .10) : Math.min(1, this.agit + ml * .05);
      this.dirty = true;
    }
    mix(a, b, f) {
      const c = this.c; a *= K; b *= K;
      for (let k = 0; k < K; k++) { const x = c[a + k], y = c[b + k], d = (y - x) * f; c[a + k] = x + d; c[b + k] = y - d; }
    }
    step(dt) {
      if (this.agit < .004 && this.swirl < .01 && !this.busy) { this.agit = 0; this.swirl = 0; if (this.settle) { this.settle--; this.dirty = true; } return this.refresh(); }
      const c = this.c, n = this.n, it = 6, a = this.agit, w = this.swirl; let moved = 0;
      for (let q = 0; q < it; q++) for (let j = q & 1; j < n - 1; j += 1) {
        const lo = j * K, up = lo + K, d = c[up] - c[lo];          // d>0：上面更重，不稳定
        if (d > .004) {
          moved++;
          for (let k = 0; k < K; k++) { const t = c[lo + k]; c[lo + k] = c[up + k]; c[up + k] = t; }
          this.mix(j, j + 1, Math.min(.2, .006 + a * a * .22 + w * .1));
        } else {
          const ri = Math.max(0, -d) * 220 / (a * a + .05 + w * 40);
          if (Math.abs(c[up + 4] - c[lo + 4]) < 2) this.mix(j, j + 1, Math.min(.48, (a * .5 + w * 2) / (1 + ri)));
        }
      }
      if (w > .25 && n > 3) { const L = (Math.random() * n) | 0, M = (Math.random() * n) | 0; if (L !== M && c[L * K + 4] < 3 && c[M * K + 4] < 3) this.mix(L, M, .4); }
      this.agit *= Math.exp(-dt * 1.5); this.swirl *= Math.exp(-dt * 1.1);
      this.busy = moved > 0; this.settle = 40; this.dirty = true; this.refresh();
    }
    /* 完全混匀（保留顶部泡沫） */
    homogenize() {
      const c = this.c, s = new Float32Array(K); let m = 0;
      for (let i = 0; i < this.n; i++) if (c[i * K + 4] < 3) { m++; for (let k = 0; k < K; k++) s[k] += c[i * K + k]; }
      for (let i = 0; i < this.n; i++) if (c[i * K + 4] < 3) for (let k = 0; k < K; k++) c[i * K + k] = s[k] / m;
      this.dirty = true; this.refresh(true);
    }
    average() {
      const c = this.c, s = new Array(K).fill(0);
      for (let i = 0; i < this.n; i++) for (let k = 0; k < K; k++) s[k] += c[i * K + k];
      const a = s.map(v => v / Math.max(1, this.n)); for (let k = 5; k < 8; k++) a[k] = a[4] > 1e-4 ? a[k] / a[4] : 1; return a; // 白度已还原
    }
    refresh(hard) {
      this.level = this.vol > .05 ? this.g.levelOf(this.vol + this.solid) : this.g.yb;
      if (!this.dirty) return; this.dirty = false;
      const t = this.tex, c = this.c, n = this.n, f = this.first || hard ? 1 : .22, { yb } = this.g, tot = this.vol + this.solid;
      if (!n) return;
      this.first = false;
      for (let i = 0; i < 64; i++) {
        const y = yb + (this.level - yb) * i / 63, u = Math.min(n - 1.001, Math.max(0, this.g.volAt(y) / Math.max(1, tot) * n - .5)), j = Math.max(0, u | 0), e = Math.max(0, u - j), A = j * K, B = Math.min(n - 1, j + 1) * K;
        const L = k => c[A + k] + (c[B + k] - c[A + k]) * e;
        for (let k = 0; k < 4; k++) t[i * 4 + k] += (L(1 + k) - t[i * 4 + k]) * f;
        const m = Math.max(1e-4, L(4)); for (let k = 0; k < 4; k++) t[256 + i * 4 + k] += ((k < 3 ? L(5 + k) / m : L(8)) - t[256 + i * 4 + k]) * f;
      }
      /* 第 3、4 行是从杯底往上的累积量，着色器用它精确算一段光路，薄薄的分层也不会出条纹 */
      const A = [0, 0, 0, 0], B = [0, 0, 0], P = [0, 0, 0, 0], Q = [0, 0, 0];
      for (let i = 0; i < 64; i++) { const o = i * 4, m = t[o + 3]; for (let k = 0; k < 4; k++) { if (i) A[k] += (P[k] + t[o + k]) * .5; P[k] = t[o + k]; t[512 + o + k] = A[k]; } for (let k = 0; k < 3; k++) { const q = m * t[256 + o + k]; if (i) B[k] += (Q[k] + q) * .5; Q[k] = q; t[768 + o + k] = B[k]; } }
      this.texDirty = true;
    }
  }
  Object.assign(window, { Liquid, optics, hexLin });
})();

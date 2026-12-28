/* 渲染引擎：WebGL2，无第三方库。 */
(() => {
  const S = window.SHADERS, G = window.GLASS;
  const V = {
    sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], len: a => Math.hypot(a[0], a[1], a[2]),
    clamp: (x, a, b) => x < a ? a : x > b ? b : x, mix: (a, b, f) => a + (b - a) * f,
  };
  const { clamp, mix } = V;
  const quatRot = q => { const [x, y, z, w] = q; return [1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w), 2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w), 2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y)]; };
  const quatMul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
  const quatN = q => { const l = Math.hypot(...q) || 1; return q.map(v => v / l); };
  /* TRS -> mat4（列主序），欧拉角 ZYX */
  const trs = (p, r = [0, 0, 0], s = 1) => {
    const [a, b, c] = r, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cc = Math.cos(c), sc = Math.sin(c);
    const [sx, sy, sz] = Array.isArray(s) ? s : [s, s, s];
    return new Float32Array([cc * cb * sx, sc * cb * sx, -sb * sx, 0, (cc * sb * sa - sc * ca) * sy, (sc * sb * sa + cc * ca) * sy, cb * sa * sy, 0, (cc * sb * ca + sc * sa) * sz, (sc * sb * ca - cc * sa) * sz, cb * ca * sz, 0, p[0], p[1], p[2], 1]);
  };

  let gl, cv, W = 1, H = 1, dpr = 1, P = {}, M = {}, T = {}, noise, dummy;
  const UNIT = { uImg: 0, uProf: 2, uLiq: 3, uNoise: 4, uTex: 5, uLab: 0, uCells: 5 };
  const LOC = { aP: 0, aN: 1, aT: 2, aS: 3 };

  function program(vs, fs) {
    const p = gl.createProgram();
    for (const [t, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); p[t] = s; }
    for (const k in LOC) gl.bindAttribLocation(p, LOC[k], k);
    gl.linkProgram(p);
    return { p, vs: p[gl.VERTEX_SHADER], fs: p[gl.FRAGMENT_SHADER] };
  }
  function finish(o, name) {
    if (!gl.getProgramParameter(o.p, gl.LINK_STATUS)) { if (gl.isContextLost()) return; throw new Error(name + ': ' + (gl.getShaderInfoLog(o.vs) || '') + (gl.getShaderInfoLog(o.fs) || '') + gl.getProgramInfoLog(o.p)); }
    o.u = {}; gl.useProgram(o.p);
    for (let i = gl.getProgramParameter(o.p, gl.ACTIVE_UNIFORMS); i--;) {
      const a = gl.getActiveUniform(o.p, i), n = a.name.replace('[0]', ''); o.u[n] = { l: gl.getUniformLocation(o.p, a.name), t: a.type };
      if (n in UNIT) gl.uniform1i(o.u[n].l, UNIT[n]);
    }
  }
  function set(o, vals) {
    for (const k in vals) {
      const u = o.u[k]; if (!u) continue; const v = vals[k];
      switch (u.t) {
        case gl.FLOAT: gl.uniform1f(u.l, v); break;
        case gl.FLOAT_VEC2: gl.uniform2fv(u.l, v); break;
        case gl.FLOAT_VEC3: gl.uniform3fv(u.l, v); break;
        case gl.FLOAT_VEC4: gl.uniform4fv(u.l, v); break;
        case gl.FLOAT_MAT3: gl.uniformMatrix3fv(u.l, false, v); break;
        case gl.FLOAT_MAT4: gl.uniformMatrix4fv(u.l, false, v); break;
      }
    }
  }
  function mesh(pos, nrm, uv, idx) {
    const m = { vao: gl.createVertexArray(), n: idx.length, b: [] }, mk = () => { const b = gl.createBuffer(); m.b.push(b); return b; }; gl.bindVertexArray(m.vao);
    const buf = (loc, d, s) => { gl.bindBuffer(gl.ARRAY_BUFFER, mk()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, s, gl.FLOAT, false, 0, 0); };
    buf(0, pos, pos.stride || 3); if (nrm) buf(1, nrm, 3); if (uv) buf(2, uv, 2);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mk()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW); gl.bindVertexArray(null);
    return m;
  }
  const draw = m => { gl.bindVertexArray(m.vao); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0); };
  const grid = (a, b, wrap) => { const i = []; for (let y = 0; y < b; y++) for (let x = 0; x < a; x++) { const p = y * (a + 1) + x, q = p + a + 1; i.push(p, p + 1, q, p + 1, q + 1, q); } return i; };
  function lathe(prof, seg = 72) {
    const pos = [], nrm = [], uv = [], n = prof.length, arc = [0]; for (let i = 1; i < n; i++) arc.push(arc[i - 1] + Math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1]));
    const nn = prof.map((p, i) => { const a = prof[Math.max(0, i - 1)], b = prof[Math.min(n - 1, i + 1)], dr = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dr, dy) || 1; return [dy / l, -dr / l]; });
    prof.forEach((p, i) => { for (let s = 0; s <= seg; s++) { const a = s / seg * Math.PI * 2, x = Math.sin(a), z = Math.cos(a); pos.push(p[0] * x, p[1], p[0] * z); nrm.push(nn[i][0] * x, nn[i][1], nn[i][0] * z); uv.push(s / seg, arc[i] / (arc[n - 1] || 1)); } });
    return mesh(pos, nrm, uv, grid(seg, n - 1));
  }
  function tube(path, r, seg = 10, up0) {
    const pos = [], nrm = [], uv = [];
    path.forEach((p, i) => {
      const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)], d = V.sub(b, a), l = V.len(d), t = d.map(v => v / l);
      const up = up0 || (Math.abs(t[1]) > .9 ? [1, 0, 0] : [0, 1, 0]), s = [t[1] * up[2] - t[2] * up[1], t[2] * up[0] - t[0] * up[2], t[0] * up[1] - t[1] * up[0]], sl = V.len(s), S1 = s.map(v => v / sl), U = [S1[1] * t[2] - S1[2] * t[1], S1[2] * t[0] - S1[0] * t[2], S1[0] * t[1] - S1[1] * t[0]];
      const R = typeof r === 'function' ? r(i / (path.length - 1)) : r;
      for (let k = 0; k <= seg; k++) { const g = k / seg * Math.PI * 2, c = Math.cos(g), z = Math.sin(g), n = [0, 1, 2].map(j => S1[j] * c + U[j] * z); pos.push(p[0] + n[0] * R, p[1] + n[1] * R, p[2] + n[2] * R); nrm.push(...n); uv.push(k / seg, i / (path.length - 1)); }
    });
    return mesh(pos, nrm, uv, grid(seg, path.length - 1));
  }
  function sphere(a = 20, b = 12) { const p = [], n = [], t = []; for (let j = 0; j <= b; j++) for (let i = 0; i <= a; i++) { const u = i / a * Math.PI * 2, v = j / b * Math.PI, q = [Math.sin(v) * Math.sin(u), -Math.cos(v), Math.sin(v) * Math.cos(u)]; p.push(...q); n.push(...q); t.push(i / a, j / b); } return mesh(p, n, t, grid(a, b)); }
  /* 圆角冰块 */
  function cube() {
    const p = [], n = [], idx = [], N = 7, r = .17; let base = 0;
    const f = [[0, 1, 2, 1], [0, 1, 2, -1], [1, 2, 0, 1], [1, 2, 0, -1], [2, 0, 1, 1], [2, 0, 1, -1]];
    for (const [a, b, c, s] of f) {
      for (let y = 0; y <= N; y++) for (let x = 0; x <= N; x++) {
        const q = [0, 0, 0]; q[a] = (x / N * 2 - 1) * s; q[b] = y / N * 2 - 1; q[c] = s;
        const k = q.map(v => clamp(v, -1 + r, 1 - r)), d = V.sub(q, k), l = V.len(d) || 1, m = d.map(v => v / l);
        const w = 1 + .035 * Math.sin(q[0] * 3.1 + q[1] * 2.3) + .03 * Math.sin(q[2] * 3.7 - q[1] * 1.9);
        p.push(...k.map((v, i) => (v + m[i] * r) * w)); n.push(...m);
      }
      for (const i of grid(N, N)) idx.push(base + i); base += (N + 1) * (N + 1);
    }
    return mesh(p, n, null, idx);
  }
  function disc() { const p = [], idx = [], A = 48, B = 12; for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const u = i / A * Math.PI * 2, r = Math.pow(j / B, .8); p.push(Math.sin(u) * r, 0, Math.cos(u) * r); } return mesh(p, null, null, grid(A, B)); }
  /* 柑橘圆片：两面贴图 + 侧边 */
  function wheel(cut) {
    const p = [], n = [], t = [], idx = [], A = 64, h = .065;
    for (const s of [1, -1]) { const b = p.length / 3; p.push(0, 0, h * s); n.push(0, 0, s); t.push(.5, .5); for (let i = 0; i <= A; i++) { const a = i / A * Math.PI * 2; p.push(Math.cos(a), Math.sin(a), h * s); n.push(0, 0, s); t.push(.5 + .49 * Math.cos(a), .5 + .49 * Math.sin(a)); } for (let i = 0; i < A; i++) s > 0 ? idx.push(b, b + 1 + i, b + 2 + i) : idx.push(b, b + 2 + i, b + 1 + i); }
    const b = p.length / 3; for (let i = 0; i <= A; i++) { const a = i / A * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); for (const z of [h, -h]) { p.push(c, s, z); n.push(c, s, 0); t.push(.5 + .497 * c, .5 + .497 * s); } } for (let i = 0; i < A; i++) { const q = b + i * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); }
    return mesh(p, n, t, idx);
  }
  function leaf() { const p = [], n = [], t = [], A = 10, B = 16; for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const u = i / A * 2 - 1, v = j / B, a = Math.abs(u), q = Math.sin(v * 21 - a * 5) * .022 * (1 - a * .4), z = -.42 * v * v + .17 * a - .10 * a * a + q; p.push(u * .46, v, z); const m = [-.32 * Math.sign(u) * (1 - a * .7) , .62 * v - Math.cos(v * 21 - a * 5) * .34, 1], l = V.len(m); n.push(...m.map(k => k / l)); t.push(i / A, 1 - v); } return mesh(p, n, t, grid(A, B)); }
  /* 削下来的一片果皮，自己卷起来，外面是皮，里面是白瓤 */
  function twist() {
    const p = [], n = [], t = [], A = 64, B = 8;
    for (let j = 0; j <= A; j++) { const k = j / A, u = k * 2 - 1, a = u * 2.15 + .12 * Math.sin(u * 5), R = 1.22 + .22 * u, wd = .66 * Math.pow(Math.max(0, 1 - Math.abs(u) ** 6), .5) * (1 + .06 * Math.sin(u * 9)), tl = .30 * u; for (let i = 0; i <= B; i++) { const w = (i / B * 2 - 1), z = w * wd + u * .95, r = R - .13 * w * w + tl * w * .5; p.push(Math.sin(a) * r, Math.cos(a) * r, z); const m = [Math.sin(a), Math.cos(a), .35 * w], l = V.len(m); n.push(...m.map(v => v / l)); t.push(i / B, k); } }
    return mesh(p, n, t, grid(B, A));
  }

  /* ---------- 贴图 ---------- */
  const canvas = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
  function texture(src, mip = true, red) {
    const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !(window.ImageBitmap && src instanceof ImageBitmap));
    if (red) gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, src); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (mip) { if (mip > 1) gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAX_LEVEL, mip); gl.generateMipmap(gl.TEXTURE_2D); const x = gl.getExtension('EXT_texture_filter_anisotropic'); if (x) gl.texParameterf(gl.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, 4); }
    return t;
  }
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const citrus = (rind, pith, flesh, deep, n = 10) => canvas(768, 768, (c, w) => {
    const R = w / 2; c.translate(R, R); let g = c.createRadialGradient(0, 0, R * .9, 0, 0, R); g.addColorStop(0, rind); g.addColorStop(1, deep); c.fillStyle = g; c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill();
    g = c.createRadialGradient(0, 0, R * .84, 0, 0, R * .965); g.addColorStop(0, pith); g.addColorStop(.7, pith); g.addColorStop(1, rind); c.fillStyle = g; c.beginPath(); c.arc(0, 0, R * .962, 0, 7); c.fill();
    let a0 = .2; const cuts = []; for (let i = 0; i < n; i++) cuts.push(1 + (rnd() - .5) * .34); const sum = cuts.reduce((a, b) => a + b);
    for (let i = 0; i < n; i++) {
      const wd = cuts[i] / sum * Math.PI * 2, a = a0 + wd / 2, d = wd / 2 - .014, r = R * (.895 + (rnd() - .5) * .02); a0 += wd; c.save(); c.rotate(a);
      const p = new Path2D(), q = R * .055; p.moveTo(q, 0); p.lineTo(Math.cos(d) * r * .9, Math.sin(d) * r * .9); p.quadraticCurveTo(Math.cos(d * .96) * r, Math.sin(d * .96) * r, Math.cos(d * .74) * r, Math.sin(d * .74) * r); p.quadraticCurveTo(r * 1.015, 0, Math.cos(d * .74) * r, -Math.sin(d * .74) * r); p.quadraticCurveTo(Math.cos(d * .96) * r, -Math.sin(d * .96) * r, Math.cos(d) * r * .9, -Math.sin(d) * r * .9); p.closePath();
      g = c.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, flesh); g.addColorStop(.5, deep); g.addColorStop(.85, flesh); g.addColorStop(1, pith); c.fillStyle = g; c.fill(p); c.clip(p);
      for (let k = 0; k < 230; k++) { const u = Math.sqrt(rnd()), x = r * (.06 + u * .95), y = (rnd() - .5) * 2 * Math.tan(d) * x, l = R * (.05 + rnd() * .13), t = Math.atan2(y, x); c.save(); c.translate(x, y); c.rotate(t + (rnd() - .5) * .22); const z = rnd(); c.globalAlpha = .10 + rnd() * .22; c.fillStyle = z > .62 ? pith : z > .3 ? flesh : deep; c.beginPath(); c.moveTo(-l, 0); c.quadraticCurveTo(l * .2, -l * .2, l, 0); c.quadraticCurveTo(l * .2, l * .2, -l, 0); c.fill(); if (z > .86) { c.globalAlpha = .5; c.fillStyle = '#fff'; c.beginPath(); c.ellipse(l * .3, -l * .05, l * .22, l * .035, 0, 0, 7); c.fill(); } c.restore(); }
      c.restore();
    }
  });
  /* 菠萝片：一圈鱼眼疤的外皮、细直的放射纤维、中间一块浅色硬芯 */
  const pineTex = () => canvas(768, 768, (c, w) => {
    const R = w / 2, N = 15; c.translate(R, R);
    const ring = (k, d) => { c.beginPath(); for (let i = 0; i <= 360; i++) { const a = i / 360 * Math.PI * 2, r = R * (k - d + d * Math.pow(Math.abs(Math.cos(a * N / 2)), .55)); c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); };
    ring(1, .07); c.fillStyle = '#7d6a2c'; c.fill(); ring(.965, .07); c.fillStyle = '#b98a2e'; c.fill(); ring(.935, .075); c.fillStyle = '#f2cf52'; c.fill(); c.save(); c.clip();
    const g = c.createRadialGradient(0, 0, R * .2, 0, 0, R * .93); g.addColorStop(0, '#ffe98c'); g.addColorStop(.35, '#ffdc55'); g.addColorStop(.8, '#fbc92f'); g.addColorStop(1, '#e9ad22'); c.fillStyle = g; c.fillRect(-R, -R, w, w);
    for (let i = 0; i < 900; i++) { const a = rnd() * 6.2832, r0 = R * (.22 + rnd() * .6), l = R * (.05 + rnd() * .22); c.globalAlpha = .10 + rnd() * .28; c.strokeStyle = rnd() > .5 ? '#fff3b8' : '#d9920f'; c.lineWidth = 1 + rnd() * 2.2; c.beginPath(); c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); c.lineTo(Math.cos(a + .012) * (r0 + l), Math.sin(a + .012) * (r0 + l)); c.stroke(); }
    for (let i = 0; i < N; i++) { const a = (i + .5) / N * Math.PI * 2; c.globalAlpha = .75; c.fillStyle = '#8f6420'; c.beginPath(); c.ellipse(Math.cos(a) * R * .835, Math.sin(a) * R * .835, R * .055, R * .014, a, 0, 7); c.fill(); }
    c.restore(); c.globalAlpha = 1; c.fillStyle = '#e2b23a'; c.beginPath(); c.arc(0, 0, R * .215, 0, 7); c.fill(); c.fillStyle = '#fff0b0'; c.beginPath(); c.arc(0, 0, R * .195, 0, 7); c.fill();
    for (let i = 0; i < 120; i++) { const a = rnd() * 6.2832, r = R * .19 * Math.sqrt(rnd()); c.globalAlpha = .25; c.fillStyle = '#d9b75a'; c.beginPath(); c.arc(Math.cos(a) * r, Math.sin(a) * r, 2.2, 0, 7); c.fill(); }
  });
  const leafTex = () => canvas(256, 512, (c, w, h) => {
    const N = 17, ed = s => { for (let i = 0; i <= N; i++) { const v = i / N, r = Math.pow(Math.sin(Math.PI * Math.pow(v, .82)), .72) * w * .47, y = 8 + v * (h - 16); s > 0 ? L.push([w / 2 + r, y], [w / 2 + r * .93, y + h / N * .55]) : R.unshift([w / 2 - r * .93, y + h / N * .55], [w / 2 - r, y]); } }, L = [], R = []; ed(1); ed(-1);
    c.beginPath(); [...L, ...R].forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.clip();
    const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#5f9c3c'); g.addColorStop(.5, '#3b7f31'); g.addColorStop(1, '#2a6428'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const y = h * (.97 - i * .104); const q = c.createRadialGradient(w / 2 + s * w * .22, y - h * .10, 2, w / 2 + s * w * .22, y - h * .10, w * .20); q.addColorStop(0, 'rgba(150,200,96,.42)'); q.addColorStop(1, 'rgba(150,200,96,0)'); c.fillStyle = q; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(20,62,26,.55)'; c.lineWidth = 5; c.beginPath(); c.moveTo(w / 2, y + 3); c.quadraticCurveTo(w / 2 + s * w * .26, y - h * .035, w / 2 + s * w * .5, y - h * .125); c.stroke(); c.strokeStyle = 'rgba(178,214,132,.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(w / 2, y); c.quadraticCurveTo(w / 2 + s * w * .26, y - h * .04, w / 2 + s * w * .5, y - h * .13); c.stroke(); }
    c.strokeStyle = 'rgba(196,224,150,.75)'; c.lineWidth = 5; c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.stroke();
  });
  /* 罗勒：边是光的，中间鼓起来 */
  const basilTex = () => canvas(256, 512, (c, w, h) => {
    c.beginPath(); for (let k = 0; k <= 80; k++) { const v = k <= 40 ? k / 40 : 2 - k / 40, r = Math.pow(Math.sin(Math.PI * Math.pow(v, .78)), .62) * w * .47, x = w / 2 + (k <= 40 ? r : -r), y = 8 + v * (h - 16); k ? c.lineTo(x, y) : c.moveTo(x, y); } c.closePath(); c.clip();
    let g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#7fbf48'); g.addColorStop(.5, '#4f9a34'); g.addColorStop(1, '#357a2a'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const y = h * (.92 - i * .145); g = c.createRadialGradient(w / 2 + s * w * .24, y - h * .12, 2, w / 2 + s * w * .24, y - h * .12, w * .24); g.addColorStop(0, 'rgba(186,226,120,.5)'); g.addColorStop(1, 'rgba(186,226,120,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(30,84,28,.5)'; c.lineWidth = 4; c.beginPath(); c.moveTo(w / 2, y); c.quadraticCurveTo(w / 2 + s * w * .3, y - h * .03, w / 2 + s * w * .44, y - h * .17); c.stroke(); }
    c.strokeStyle = 'rgba(214,236,168,.8)'; c.lineWidth = 6; c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.stroke();
  });
  const cucTex = () => canvas(384, 384, (c, w) => {
    const R = w / 2; c.translate(R, R); const g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, '#dcebb0'); g.addColorStop(.52, '#d3e8a4'); g.addColorStop(.6, '#e8f3c8'); g.addColorStop(.9, '#c3dd8c'); g.addColorStop(.93, '#3f7a2c'); g.addColorStop(1, '#22511c'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill();
    for (let i = 0; i < 30; i++) { const a = i / 30 * 6.2832 + rnd() * .12, r = R * (.26 + (i % 3) * .11); c.save(); c.translate(Math.cos(a) * r, Math.sin(a) * r); c.rotate(a); c.fillStyle = 'rgba(248,250,222,.95)'; c.strokeStyle = 'rgba(140,170,80,.55)'; c.lineWidth = 2; c.beginPath(); c.ellipse(0, 0, R * .065, R * .026, 0, 0, 7); c.fill(); c.stroke(); c.restore(); }
  });
  const peelTex = (a, b) => canvas(32, 128, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); for (let i = 0; i < 180; i++) { c.fillStyle = rnd() > .5 ? 'rgba(255,255,255,.14)' : 'rgba(0,0,0,.08)'; c.fillRect(rnd() * w, rnd() * h, 2, 2); } c.fillStyle = b; c.fillRect(0, 0, 3, h); c.fillRect(w - 3, 0, 3, h); });

  /* ---------- 杯子（含酒、冰、装饰） ---------- */
  let uid = 0;
  class Cup {
    /* 液面最多能歪多少：不能漫出杯口，敞口杯更要收着 */
    tiltMax() { const g = this.g, y = this.liq.level, r = g.Rin(y), open = Math.max(0, r - g.Rin(y - .5)) * 2; return clamp((g.H - .35 - y) / Math.max(.5, r) * .85, .015, .3) / (1 + open * 2.2); }
    get calm() { return Math.abs(this.tilt[0]) < .006 && Math.abs(this.tv[0]) < .03 && Math.abs(this.push[0]) < .02 && this.ice.every(c => c.sleep || Math.hypot(...c.v) < 1.2); }
    constructor(type) { this.id = ++uid; this.blur = 0; this.op = 1; this.setType(type); this.pos = [0, 0]; this.ice = []; this.garn = []; this.tilt = [0, 0]; this.tv = [0, 0]; this.rip = [0, 0, 0, 0]; this.rim = [0, 0]; this.lift = 0; this.push = [0, 0]; this.fizz = 0; this.spin = 0; }
    setType(t) { this.g = G[t]; this.liq = new Liquid(this.g); this.ltex = null; }
    addIce(s = 1.45, drop = true, x) {
      const a = Math.random() * 6.28, r = Math.random() * .6, g = this.g;
      this.ice.push({ p: [x ?? Math.cos(a) * r, drop ? g.H + 6 + Math.random() * 1.5 : g.yb + s + this.ice.length * s * 1.1, Math.sin(a) * r], v: [0, drop ? -30 : 0, 0], q: quatN([Math.random() - .5, Math.random() - .5, Math.random() - .5, Math.random()]), w: [Math.random() * 6 - 3, Math.random() * 6 - 3, Math.random() * 6 - 3], s, seed: Math.random() * 9, a: 1, hit: 0, r: s * 1.06 });
    }
    stepIce(dt, onHit) {
      const g = this.g, L = this.liq, n = Math.max(1, Math.ceil(dt / .009)), h = Math.min(dt, .05) / n, I = this.ice;
      for (let k = 0; k < n; k++) {
        for (const c of I) {
          const sub = L.vol > 1 ? clamp((L.level - c.p[1] + c.r) / (2 * c.r), 0, 1) : 0;
          c.v[1] += (-981 * .55 + 981 * .55 * 1.10 * sub) * h; const dr = Math.exp(-h * (sub * 7 + .25)); c.v = c.v.map(v => v * dr);
          c.v[0] += (this.push[0] * 60 - (sub ? this.tilt[0] * 160 : 0)) * h; c.v[2] += this.push[1] * 60 * h;
          if (L.swirl > .02) { c.v[0] += c.p[2] * L.swirl * 60 * h; c.v[2] -= c.p[0] * L.swirl * 60 * h; }
          c.p = c.p.map((p, i) => p + c.v[i] * h);
          const w = c.w; c.q = quatN(quatMul([w[0] * h / 2, w[1] * h / 2, w[2] * h / 2, 1], c.q)); const wd = Math.exp(-h * (1.2 + sub * 3)); c.w = w.map(v => v * wd);
        }
        for (let i = 0; i < I.length; i++) for (let j = i + 1; j < I.length; j++) {
          const a = I[i], b = I[j], d = V.sub(b.p, a.p), l = V.len(d) || .01, m = (a.r + b.r) * .97 - l; if (m <= 0) continue;
          const u = d.map(v => v / l), rv = (b.v[0] - a.v[0]) * u[0] + (b.v[1] - a.v[1]) * u[1] + (b.v[2] - a.v[2]) * u[2];
          for (let q = 0; q < 3; q++) { a.p[q] -= u[q] * m * .5; b.p[q] += u[q] * m * .5; if (rv < 0) { a.v[q] += u[q] * rv * .6; b.v[q] -= u[q] * rv * .6; } }
          if (rv < -25) { onHit && onHit(-rv, 'ice'); a.w = a.w.map(v => v + (Math.random() - .5) * 5); }
        }
        for (const c of I) {
          if (c.p[1] > g.H + c.r) continue;
          const R = g.Rin(clamp(c.p[1] - c.r * .25, g.yb + .3, g.H)) - c.r * .86, r = Math.hypot(c.p[0], c.p[2]);
          if (r > R && r > 1e-4) {
            const nx = c.p[0] / r, nz = c.p[2] / r, over = r - Math.max(0, R), slope = clamp((g.Rin(clamp(c.p[1] + .3, g.yb, g.H)) - g.Rin(clamp(c.p[1] - .3, g.yb, g.H))) / .6, 0, 3), f = 1 / (1 + slope * slope);
            c.p[0] -= nx * over * f; c.p[2] -= nz * over * f; c.p[1] += over * slope * f; const vn = c.v[0] * nx + c.v[2] * nz - c.v[1] * slope;
            if (vn > 0) { c.v[0] -= nx * vn * 1.25 * f; c.v[2] -= nz * vn * 1.25 * f; c.v[1] += vn * slope * 1.1 * f; if (vn > 30) { onHit && onHit(vn, 'glass'); c.w = c.w.map(v => v + (Math.random() - .5) * 6); } }
          }
          const fl = g.yb + c.r * .82; if (c.p[1] < fl) { if (c.v[1] < -30) onHit && onHit(-c.v[1], 'glass'); c.p[1] = fl; c.v[1] *= -.22; c.v[0] *= .9; c.v[2] *= .9; c.w = c.w.map(v => v * .8); }
          if (!c.hit && L.vol > 1 && c.p[1] < L.level + c.r) { c.hit = 1; this.rip = [c.p[0], c.p[2], .28, 0]; onHit && onHit(40, 'splash', c.p); }
        }
      }
      let s = 0; for (const c of I) { const sub = clamp((L.level - c.p[1] + c.r) / (2 * c.r), 0, 1); s += sub * 8 * c.s ** 3 * .82 * c.a; } this.liq.solid += (Math.min(s, this.g.cap * .5) - this.liq.solid) * Math.min(1, dt * 8);
    }
    step(dt, onHit) {
      const L = this.liq; if (this.ice.length) this.stepIce(dt, onHit); else if (L.solid) L.solid *= Math.exp(-dt * 6);
      L.step(dt);
      const tl = this.tiltMax(); for (const i of [0, 1]) { this.tv[i] += (-this.tilt[i] * 95 - this.tv[i] * 3.2 - this.push[i] * 10) * dt; const q = this.tilt[i] + this.tv[i] * dt; this.tilt[i] = clamp(q, -tl, tl); if (q !== this.tilt[i]) this.tv[i] *= -.25; }
      this.rip[2] *= Math.exp(-dt * 2.6); this.rip[3] += dt * 26; this.push[0] *= Math.exp(-dt * 9); this.push[1] *= Math.exp(-dt * 9);
    }
    settle(n = 240) { for (let i = 0; i < n; i++) this.step(1 / 60); this.liq.agit = 0; this.liq.swirl = 0; this.liq.refresh(true); }
    tint() { const a = this.liq.average(), T = [0, 1, 2].map(i => Math.exp(-(a[1 + i] + a[4] * .4) * 6)); return this.liq.vol > 4 ? T.map((v, i) => v * .85 + a[5 + i] * Math.min(1, a[4]) * .25) : [0, 0, 0]; }
  }

  /* ---------- 场景状态 ---------- */
  const FOV = 24 * Math.PI / 180, FL = 1 / Math.tan(FOV / 2), BD = 90;
  const E = {
    G, Cup, trs, FL, cups: [], time: 0, quality: 1, onHit: null,
    theme: { ground: [.985, .985, .98], disc: [1, 1, 1] }, vig: .075,
    view: { hv: 34, cx: 0, cy: 0, yc: 8, elev: .13 }, stream: null, tools: [], pts: [],
  };
  let cam, VP, lens, common;
  E.setup = c => {
    cv = c; gl = c.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance', stencil: false }); if (!gl) return false; E.gl = gl;
    const pr = { bg: [S.VS_QUAD, S.FS_BG], blur: [S.VS_QUAD, S.FS_BLUR], glass: [S.VS_GLASS, S.FS_GLASS], surf: [S.VS_SURF, S.FS_SURF], ice: [S.VS_ICE, S.FS_ICE], obj: [S.VS_OBJ, S.FS_OBJ], stream: [S.VS_STREAM, S.FS_STREAM], pt: [S.VS_PT, S.FS_PT], rim: [S.VS_RIM, S.FS_RIM], bot: [S.VS_BOT, S.FS_BOT], part: [S.VS_PART, S.FS_PART], wall: [S.VS_QUAD, S.FS_WALL], tile: [S.VS_TILE, S.FS_TILE] };
    P = {}; for (const k in pr) P[k] = program(...pr[k]);
    M = { quad: (() => { const p = [-1, -1, 1, -1, -1, 1, 1, 1]; p.stride = 2; return mesh(p, null, null, [0, 1, 2, 1, 3, 2]); })(), disc: disc(), cube: cube(), wheel: wheel(), sphere: sphere(), leaf: leaf(), twist: twist() };
    { const p = [], A = 12, B = 40; for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) p.push(i / A, j / B); p.stride = 2; M.stream = mesh(p, null, null, grid(A, B)); }
    for (const k in G) {
      const g = G[k]; M['g_' + k] = lathe(g.outer); const r = (g.ro[g.N - 1] + g.ri[g.N - 1]) / 2, w = Math.max(.042, (g.ro[g.N - 1] - g.ri[g.N - 1]) * .55), ring = []; for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2; ring.push([r + Math.cos(a) * w, g.H + Math.sin(a) * w]); } M['r_' + k] = lathe(ring);
      const s = []; for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2; s.push([r + Math.cos(a) * (w + .12), g.H - .16 + Math.sin(a) * .34]); } M['s_' + k] = lathe(s);
      const d = new Float32Array(g.N * 4); for (let i = 0; i < g.N; i++) { d[i * 4] = g.ri[i]; d[i * 4 + 1] = g.ro[i]; const a = Math.max(0, i - 2), b = Math.min(g.N - 1, i + 2); d[i * 4 + 2] = clamp((g.ro[b] - g.ro[a]) / ((b - a) * g.H / (g.N - 1)), -6, 6); } T['p_' + k] = ftex(g.N, 1, d);
    }
    const tl = (prof, k = 0) => lathe(k ? GLASS.smooth(prof, k) : prof);
    M.bottle = tl([[0, .5], [2.2, .35], [3.0, 0], [3.35, .1], [3.45, .7], [3.45, 13.6], [3.36, 15.2], [2.5, 17.2], [1.5, 18.6], [1.16, 20.4], [1.10, 24.2], [1.34, 24.3], [1.34, 25.1], [1.12, 25.3], [.86, 25.3]], 2);
    M.label = tl([[3.49, 3.0], [3.49, 12.22]]);
    M.carafe = tl([[0, 0], [3.2, 0], [4.1, .5], [4.2, 3], [3.2, 7.2], [1.9, 9.8], [1.7, 11.4], [2.5, 13], [2.3, 13]], 2);
    M.shaker = tl([[0, 0], [3.0, 0], [3.3, .3], [4.3, 11.8], [4.36, 12], [4.36, 12.5], [4.2, 12.7], [3.9, 14.6], [2.7, 16.2], [2.2, 16.6], [2.2, 17], [2.05, 17.1], [1.95, 18.8], [1.5, 19.5], [0, 19.6]], 2);
    M.tin = tl([[0, 0], [3.0, 0], [3.3, .3], [4.3, 11.8], [4.36, 12], [4.36, 12.5], [4.2, 12.7], [3.9, 14.6], [2.7, 16.2], [2.2, 16.6], [2.2, 17], [1.8, 17], [1.7, 16.4], [0, 16.4]], 2);
    /* 吧勺：扁勺头、拧花的柄 */
    { const p = [], n = [], u = [], A = 14, B = 300, f = (k, g) => { const y = k * 26, e = y < 2.5 ? Math.sqrt(Math.max(0, 1 - ((y - 1.25) / 1.25) ** 2)) : 0, neck = y < 1.25 ? 0 : 1, r = .125 * (1 + .24 * Math.cos(2 * g - k * 75) * clamp((y - 2.5) / 1.5, 0, 1)); return [Math.sin(g) * Math.max(neck * r, .66 * e), y, Math.cos(g) * Math.max(neck * r, .17 * e)]; };
      for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const k = Math.pow(j / B, 1.25), g = i / A * Math.PI * 2, q = f(k, g), a = V.sub(f(k, g + .01), f(k, g - .01)), b = V.sub(f(Math.min(1, k + .0008), g), f(Math.max(0, k - .0008), g)), m = [b[1] * a[2] - b[2] * a[1], b[2] * a[0] - b[0] * a[2], b[0] * a[1] - b[1] * a[0]].map(v => -v), l = V.len(m) || 1; p.push(...q); n.push(...m.map(v => v / l)); u.push(i / A, j / B); } M.spoon = mesh(p, n, u, grid(A, B)); }
    { const p = []; for (let i = 0; i <= 16; i++) { const k = i / 16; p.push([Math.sin(k * 1.5) * 1.0, k * 2.6, -k * .3]); } M.stem = tube(p, k => .06 + k * .02, 6, [0, 0, 1]); }
    { const p = []; for (let i = 0; i <= 26; i++) { const k = i / 26; p.push([-.42 * (1 - k) * (1 - k), k * 2.7, 0]); } M.chili = tube(p, k => .02 + .29 * Math.pow(Math.sin(Math.PI * (.04 + k * .84)), .7) * (.62 + .38 * k), 14, [0, 0, 1]); }
    { const p = [[0, 0, 0], [0, 1, 0]]; M.stick = tube(p, 1, 10); }
    M.muddler = tl([[0, 0], [1.05, 0], [1.2, .2], [1.2, 2.2], [.8, 3.2], [.62, 8], [.7, 20], [.95, 22], [.7, 22.8], [0, 23]]);
    T.orange = texture(citrus('#e87a12', '#ffe9c4', '#ffa02e', '#f07c10')); T.blood = texture(citrus('#d9641c', '#ffd9b8', '#d9412a', '#96161f')); T.lime = texture(citrus('#4f9a22', '#e9f4c0', '#b4d850', '#7fb62c', 9)); T.lemon = texture(citrus('#f0c419', '#fff6cc', '#ffe262', '#f0bf1c', 9)); T.grapefruit = texture(citrus('#ee9a5a', '#ffe4d0', '#f47b72', '#dd4b54', 11)); T.pineapple = texture(pineTex());
    T.leaf = texture(leafTex()); T.peelO = texture(peelTex('#ee7f17', '#ffe7c2')); T.peelL = texture(peelTex('#f3cc28', '#fff7d0')); T.peelG = texture(peelTex('#6aa52c', '#eef7c8')); T.peelP = texture(peelTex('#f2a56c', '#ffeadb')); T.basil = texture(basilTex()); T.cucumber = texture(cucTex());
    dummy = texture(canvas(2, 2, () => { })); noise = noiseTex(); if (window.BOT) BOT.init(E, KIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthFunc(gl.LEQUAL); gl.disable(gl.DEPTH_TEST);
    E.ready = false;
    pbuf = gl.createVertexArray(); gl.bindVertexArray(pbuf); ptb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, ptb); gl.bufferData(gl.ARRAY_BUFFER, PT.byteLength, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 2, gl.FLOAT, false, 24, 16); gl.bindVertexArray(null);
    return true;
  };
  /* 着色器在后台编译，编好再 finish，页面不会卡住 */
  E.compiled = () => { if (E.ready) return true; if (gl.isContextLost()) return false; const x = gl.getExtension('KHR_parallel_shader_compile'); if (x) for (const k in P) if (!gl.getProgramParameter(P[k].p, x.COMPLETION_STATUS_KHR)) return false; for (const k in P) finish(P[k], k); return E.ready = true; };
  const PT = new Float32Array(400 * 6); let pbuf, ptb;
  function ftex(w, h, d) { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.FLOAT, d); for (const k of ['MIN', 'MAG']) gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${k}_FILTER`], gl.LINEAR); for (const k of 'ST') gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_WRAP_' + k], gl.CLAMP_TO_EDGE); return t; }
  function noiseTex() {
    const n = 32, d = new Uint8Array(n * n * n * 4), h = (x, y, z, s) => { let v = Math.imul(x * 374761393 + y * 668265263 + z * 2147483 + s * 9176, 1274126177); v = Math.imul(v ^ (v >>> 13), 1103515245); return ((v ^ (v >>> 16)) >>> 0) / 4294967295; };
    const sum = new Float64Array(d.length); /* 三层格点先算好再插值，比逐点现算快三倍，结果一样 */
    for (const [p, amp, ds] of [[4, .55, 0], [8, .3, 7], [16, .15, 13]]) {
      const f = n / p, lo = new Uint8Array(n), hi = new Uint8Array(n), w = new Float64Array(n); for (let x = 0; x < n; x++) { const i = x / f | 0, t = x / f - i; lo[x] = i; hi[x] = (i + 1) % p; w[x] = t * t * (3 - 2 * t); }
      for (let s = 0; s < 4; s++) {
        const g = new Float64Array(p * p * p); for (let z = 0, o = 0; z < p; z++) for (let y = 0; y < p; y++) for (let x = 0; x < p; x++) g[o++] = h(x, y, z, s + ds);
        for (let z = 0, o = s; z < n; z++) { const c = w[z], z0 = lo[z] * p * p, z1 = hi[z] * p * p; for (let y = 0; y < n; y++) { const b = w[y], A = z0 + lo[y] * p, B = z0 + hi[y] * p, C = z1 + lo[y] * p, D = z1 + hi[y] * p; for (let x = 0; x < n; x++, o += 4) { const a = w[x], l = lo[x], r = hi[x], q = 1 - a; sum[o] += amp * ((1 - c) * ((1 - b) * (q * g[A + l] + a * g[A + r]) + b * (q * g[B + l] + a * g[B + r])) + c * ((1 - b) * (q * g[C + l] + a * g[C + r]) + b * (q * g[D + l] + a * g[D + r]))); } } }
      }
    }
    for (let i = 0; i < d.length; i++) d[i] = 255 * clamp((sum[i] - .5) * 1.35 + .5, 0, 1);
    const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_3D, t); gl.texImage3D(gl.TEXTURE_3D, 0, gl.RGBA8, n, n, n, 0, gl.RGBA, gl.UNSIGNED_BYTE, d); for (const k of ['MIN', 'MAG']) gl.texParameteri(gl.TEXTURE_3D, gl[`TEXTURE_${k}_FILTER`], gl.LINEAR); for (const k of 'STR') gl.texParameteri(gl.TEXTURE_3D, gl['TEXTURE_WRAP_' + k], gl.REPEAT); return t;
  }
  E.resize = (w, h, r) => { W = w; H = h; dpr = r; if (!cv) return; const a = Math.round(w * r), b = Math.round(h * r); if (cv.width !== a || cv.height !== b) { cv.width = a; cv.height = b; } };
  const bind = (u, t) => { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t || dummy); };

  /* 相机：移轴镜头，竖线始终竖直。hv=画面高度对应的厘米数；cx,cy=杯子中心落在屏幕的 NDC 位置 */
  function camera(w, h) {
    const v = E.view, asp = w / h, dist = v.hv * FL / 2, camY = (v.mid ?? v.yc) + dist * v.elev, sx = v.cx, sy = v.cy - FL * (v.yc - camY) / dist;
    cam = [v.camX || 0, camY, dist]; const n = 5, f = dist + 90, A = FL / asp;
    VP = new Float32Array([A, 0, 0, 0, 0, FL, 0, 0, -sx, -sy, (n + f) / (n - f), -1, -A * cam[0] + sx * dist, -FL * camY + sy * dist, -(n + f) / (n - f) * dist + 2 * n * f / (n - f), dist]);
    lens = [asp / FL, 1 / FL, sx, sy];
    E.project = p => { const z = dist - p[2]; return [((p[0] - cam[0]) * A / z + sx + 1) / 2 * w, (1 - ((p[1] - camY) * FL / z + sy)) / 2 * h]; };
  }
  /* 画面横向 ndc 位置、纵深 z -> 世界 x，给首页排杯子用 */
  E.place = (ndc, z) => { const v = E.view, dist = v.hv * FL / 2; return (ndc - v.cx) * (W / H) / FL * (dist - z); };
  const KIT = { ftex32: (w, h, d) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, w, h, 0, gl.RGBA, gl.FLOAT, d); for (const k of ['MIN', 'MAG']) gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${k}_FILTER`], gl.NEAREST); return t; }, gl: () => gl, mesh, tube, sphere, ftex, texture, draw, bind: (u, t) => bind(u, t), use: (k, u) => use(P[k], { uAx: common.uAx, ...u }), set: (k, u) => set(P[k], u), axis: x => axis(x), freeMesh: m => { m.b.forEach(b => gl.deleteBuffer(b)); gl.deleteVertexArray(m.vao); } };
  const axis = (x, z = 0) => (x - cam[0]) / Math.max(1, cam[2] - z);
  E.render = () => {
    if (!E.ready || gl.isContextLost()) return;
    paint(gl.drawingBufferWidth, gl.drawingBufferHeight);
  };
  let TH = 1, PF = FL; // 当前画布的像素高和焦距，气泡按它们换算大小
  function frameU(bw, bh) { gl.viewport(0, 0, bw, bh); TH = bh; common.uVig = [bw, bh, E.vig ?? .075, E.vig === 0 ? 0 : 1]; }
  function paint(bw, bh) {
    PF = FL; camera(bw, bh); const th = E.theme, sh = [], sc = [];
    for (let i = 0; i < 5; i++) { const c = E.cups[i]; sh.push(...(c ? [c.pos[0], c.pos[1], Math.max(2.2, c.g.Rout(.1)), clamp(1 - c.lift / 9, 0, 1) * (c.op ?? 1)] : [0, 0, 1, 0])); sc.push(...(c ? c.tint() : [0, 0, 0])); }
    common = { uCam: cam, uGround: th.ground, uDiscC: th.disc, uD: BD, uSh: sh, uShC: sc, uTime: E.time, uVP: VP, uAx: 0 };
    gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_3D, noise); gl.disable(gl.CULL_FACE);
    const order = [...E.cups].sort((a, c) => a.pos[1] - c.pos[1]), soft = order.filter(c => c.blur > .25).sort((a, c) => c.blur - a.blur); let img = null;
    if (soft.length) img = haze(soft, bw, bh);
    frameU(bw, bh); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND);
    use(P.bg, { uLens: lens }); draw(M.quad); gl.enable(gl.BLEND);
    if (img) { bind(0, img); use(P.blur, { uStep: [0, 0], uGain: 1, uTaps: 0 }); draw(M.quad); }
    order.forEach(c => c.blur > .25 || drawCup(c)); drawLoose();
  }
  /* 后排杯子先画到离屏画布上，由远到近，一只一只虚化再叠上去；都停着不动时直接用上次的结果 */
  let FB = null, hazeKey = '';
  function buffers(w, h) {
    if (FB && FB.w === w && FB.h === h) return FB; if (FB) { FB.t.forEach(t => gl.deleteTexture(t)); FB.f.forEach(f => gl.deleteFramebuffer(f)); gl.deleteRenderbuffer(FB.d); }
    const d = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, d); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h); hazeKey = '';
    const t = [0, 1, 2].map(() => { const x = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, x); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, w, h); for (const k of ['MIN', 'MAG']) gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${k}_FILTER`], gl.LINEAR); for (const k of 'ST') gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_WRAP_' + k], gl.CLAMP_TO_EDGE); return x; });
    const f = t.map((x, i) => { const b = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, b); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, x, 0); if (i === 1) gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d); return b; });
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); return FB = { w, h, t, f, d };
  }
  function haze(soft, bw, bh) {
    const k = Math.min(1, H / bh) * (E.lod || 1), w = Math.max(8, Math.round(bw * k)), h = Math.max(8, Math.round(bh * k)), v = E.view, b = buffers(w, h); // 一格约等于一个屏幕点
    const key = soft.every(c => c.frozen) ? [w, h, v.hv, v.cx, v.cy, v.mid, ...soft.flatMap(c => [c.id, c.pos[0], c.pos[1], c.blur, c.op])].join() : ''; if (key && key === hazeKey) return b.t[0]; hazeKey = key;
    gl.bindFramebuffer(gl.FRAMEBUFFER, b.f[0]); frameU(w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.SCISSOR_TEST);
    for (const c of soft) {
      const g = c.g, z = c.pos[1], q = w / bw, m = (c.blur * 2.6 + 4) * h / H, a = E.project([c.pos[0] - g.rmax - 3, g.H + 4.5, z]), d = E.project([c.pos[0] + g.rmax + 3, -1, z + g.rmax]);
      const x0 = clamp(Math.floor(a[0] * q - m), 0, w), x1 = clamp(Math.ceil(d[0] * q + m), 0, w), y0 = clamp(Math.floor(h - d[1] * q - m), 0, h), y1 = clamp(Math.ceil(h - a[1] * q + m), 0, h), R = Math.max(.5, c.blur) * 2.4 * h / H, n = clamp(Math.ceil(R / 1.35), 3, 16), s = R / n; if (x1 <= x0 || y1 <= y0) continue;
      gl.disable(gl.SCISSOR_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, b.f[2]); gl.clear(gl.COLOR_BUFFER_BIT); gl.bindFramebuffer(gl.FRAMEBUFFER, b.f[1]); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.SCISSOR_TEST); gl.scissor(x0, y0, x1 - x0, y1 - y0); gl.enable(gl.BLEND); drawCup(c);
      gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.bindFramebuffer(gl.FRAMEBUFFER, b.f[2]); bind(0, b.t[1]); use(P.blur, { uStep: [s / w, 0], uGain: c.op ?? 1, uTaps: n }); draw(M.quad);
      gl.enable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER, b.f[0]); bind(0, b.t[2]); use(P.blur, { uStep: [0, s / h], uGain: 1, uTaps: n }); draw(M.quad);
    }
    gl.disable(gl.SCISSOR_TEST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); return b.t[0];
  }
  const use = (p, u) => { gl.useProgram(p.p); set(p, common); if (u) set(p, u); };
  const cull = f => { gl.enable(gl.CULL_FACE); gl.cullFace(f); };
  const NOFILL = { uFill: 0, uLevel: -9, uYb: 0, uTilt: [0, 0], uRip: [0, 0, 0, 0], uPos: [0, 0], uH: 1, uRmax: 1, uAgit: 0, uSwirl: 0, uRibs: [0, 0, 0, 0] };
  function cupU(c) {
    const g = c.g, L = c.liq; if (!c.ltex) { c.ltex = ftex(64, 4, L.tex); L.texDirty = false; } else if (L.texDirty) { gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, c.ltex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 64, 4, gl.RGBA, gl.FLOAT, L.tex); L.texDirty = false; }
    bind(2, T['p_' + g.id]); bind(3, c.ltex);
    return { uAx: axis(c.pos[0], c.pos[1]), uPos: c.pos, uH: g.H, uYb: g.yb, uLevel: L.level, uRmax: g.rmax, uAgit: L.agit, uSwirl: L.swirl, uFill: L.vol > .4 ? 1 : 0, uTilt: c.tilt, uRip: c.rip, uRibs: g.ribs, uFoot: g.foot };
  }
  function drawCup(c) {
    const g = c.g, u = cupU(c), m = M['g_' + g.id], wet = c.liq.vol > .4; if (c.hide) return;
    cull(gl.FRONT); use(P.glass, { ...u, uBack: 1 }); draw(m);
    cull(gl.BACK); use(P.glass, { ...u, uBack: 0 }); draw(m);
    gl.disable(gl.CULL_FACE); if (wet) { use(P.surf, u); draw(M.disc); }
    gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
    if (wet) {
      const inner = () => { gl.disable(gl.CULL_FACE); objs(c, u, 1); gl.enable(gl.CULL_FACE); }; inner();
      if (c.ice.length) { gl.blendFunc(gl.DST_COLOR, gl.ONE); use(P.ice, { ...u, uUnder: 2 }); ices(c); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clear(gl.DEPTH_BUFFER_BIT); if (c.garn.length) { gl.colorMask(false, false, false, false); inner(); gl.colorMask(true, true, true, true); } use(P.ice, { ...u, uUnder: 1 }); ices(c); }
      gl.clear(gl.DEPTH_BUFFER_BIT);
    }
    if (c.ice.length) { use(P.ice, { ...u, uUnder: 0 }); ices(c); }
    gl.disable(gl.CULL_FACE); objs(c, u, 0, false); if (E.stream && E.stream.cup === c) drawStream();
    gl.disable(gl.DEPTH_TEST); points(c);
    cull(gl.BACK); use(P.glass, { ...u, uBack: 2 }); draw(m); set(P.glass, { uBack: 3 }); draw(M['r_' + g.id]);
    if (c.rim[1] > 0) { use(P.rim, { uPos: c.pos, uArc: c.rim, uCol: c.rimC || [.985, .99, 1] }); draw(M['s_' + g.id]); }
    gl.disable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST); objs(c, u, 0, true); gl.disable(gl.DEPTH_TEST);
  }
  function ices(c) { for (const i of c.ice) { set(P.ice, { uRot: quatRot(i.q), uC: i.p, uS: i.s * .80 * i.a, uSeed: i.seed, uA: 1 }); draw(M.cube); } }
  /* 装饰零件：{m:网格, t:贴图, col, at:函数或矩阵, spec, trans, metal, out:是否在杯外最后画} */
  function objs(c, u, under, out) {
    let on = false;
    for (const o of c.garn) {
      if (out !== undefined && !!o.out !== out) continue; if (!on) { use(P.obj, { ...u, uUnder: under }); on = true; }
      set(P.obj, { uM: typeof o.at === 'function' ? o.at(c) : o.at, uUseTex: o.t ? 1 : 0, uCol: o.col || [1, 1, 1], uSpec: o.spec ?? .5, uTrans: o.trans ?? .2, uMetal: o.metal ? 1 : 0, uA: o.a ?? 1, uVial: 0, uPith: o.pith || [0, 0, 0] }); bind(5, o.t ? T[o.t] : null); draw(M[o.m]);
    }
  }
  function drawStream() {
    const s = E.stream; if (s.cut[1] - s.cut[0] < .01) return; use(P.stream, { uS: s.from, uE: s.to, uCut: s.cut, uR: s.r, uV: 2.2, uSig: s.sig, uAlb: s.alb }); draw(M.stream);
  }
  function points(c) {
    let n = 0; const px = TH * PF * .5; const put = (x, y, z, a, s, k) => { if (n < 400) { PT.set([x, y, z, a, s, k], n++ * 6); } };
    const g = c.g, L = c.liq;
    if (c.fizz > .02 && L.vol > 5) { const N = Math.floor(58 * c.fizz), h = L.level - g.yb - .1; for (let i = 0; i < N; i++) { const a = i * 2.39996, sp = .22 + (i * 37 % 11) / 26, k = (E.time * sp + i * .6180339) % 1, y = g.yb + .1 + k * h, R = g.Rin(y) * .92, r = Math.sqrt((i * 53 % 97) / 97) * R; put(c.pos[0] + Math.sin(a) * r + Math.sin(E.time * 5 + i) * .04, y, c.pos[1] + Math.cos(a) * r, .7, .045 + .05 * ((i * 29 % 13) / 13) * (.5 + k), 0); } }
    for (const p of E.pts) if (p.cup === c) put(p.p[0], p.p[1], p.p[2], Math.min(1, p.l * 3), p.s, 1);
    if (!n) return; gl.bindVertexArray(pbuf); gl.bindBuffer(gl.ARRAY_BUFFER, ptb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, PT, 0, n * 6); use(P.pt, { uPx: px, uCol: E.ptCol || [1, 1, 1] }); gl.drawArrays(gl.POINTS, 0, n);
  }
  function drawLoose() {
    if (E.stream && !E.stream.cup) drawStream(); if (E.tools.length) drawTools(E.tools, axis(E.cups[0] ? E.cups[0].pos[0] : 0));
  }
  function drawTools(list, ax) {
    bind(2, T.p_rocks); bind(3, null); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); let on = false;
    for (const o of list) { if (o.bot) { BOT.draw(o, cam); on = false; continue; } if (!on) { bind(2, T.p_rocks); use(P.obj, { ...NOFILL, uUnder: 0, uAx: ax }); on = true; } set(P.obj, { uM: o.at, uUseTex: o.t ? 1 : 0, uCol: o.col || [1, 1, 1], uSpec: o.spec ?? .8, uTrans: o.trans ?? 0, uMetal: o.metal ? 1 : 0, uA: o.a ?? 1, uVial: o.vial ? 1 : 0, uPith: [0, 0, 0], uAxisY: [o.at[4], o.at[5], o.at[6]] }); bind(5, o.t ? (o.t.tex || T[o.t]) : null); draw(M[o.m]); } gl.disable(gl.DEPTH_TEST);
  }
  E.step = dt => {
    E.time += dt; for (const c of E.cups) if (!c.frozen) c.step(dt, E.onHit);
    for (const p of E.pts) { p.v[1] -= 700 * dt; p.p = p.p.map((x, i) => x + p.v[i] * dt); p.l -= dt; if (p.p[1] < p.cup.liq.level) p.l = 0; } E.pts = E.pts.filter(p => p.l > 0);
  };
  E.splash = (cup, n, x, z, col, pow = 1) => { E.ptCol = col; for (let i = 0; i < n && E.pts.length < 90; i++) { const a = Math.random() * 6.28, s = (6 + Math.random() * 16) * pow; E.pts.push({ cup, p: [x, cup.liq.level + .1, z], v: [Math.cos(a) * s * .55, (26 + Math.random() * 40) * pow, Math.sin(a) * s * .55], l: .5, s: .09 + Math.random() * .16 }); } };
  E.freeType = t => t && gl.deleteTexture(t);
  E.canvasTex = (w, h, f) => ({ tex: texture(canvas(w, h, f)) });
  /* 缩略图、海报：临时换场景，画到主画布左下角一块，再拷进 2D 画布 */
  E.snapshot = (cup, view, out) => {
    const keep = [E.cups, E.view, E.stream, E.tools, E.pts, E.vig], b = cup.blur, o = cup.op, w = Math.min(out.width, gl.drawingBufferWidth), h = Math.min(out.height, gl.drawingBufferHeight);
    Object.assign(E, { cups: [cup], view, stream: null, tools: [], pts: [], vig: 0 }); cup.blur = 0; cup.op = 1;
    gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, w, h); paint(w, h); gl.disable(gl.SCISSOR_TEST);
    out.getContext('2d').drawImage(cv, 0, cv.height - h, w, h, 0, 0, out.width, out.height);
    [E.cups, E.view, E.stream, E.tools, E.pts, E.vig] = keep; cup.blur = b; cup.op = o;
  };
  /* ---------- 格子柜 ----------
     每格的东西先按这一格看过去的角度画到自己的小贴图上，再贴进柜子。角度没怎么变就接着用上次的，
     所以一屏十几二十杯也不卡。小贴图用四倍采样抗锯齿。 */
  let MS = null;
  function msBuf(w, h) {
    if (MS && MS.w >= w && MS.h >= h && MS.w * MS.h < w * h * 6) return MS; if (MS) { gl.deleteFramebuffer(MS.f); gl.deleteRenderbuffer(MS.c); gl.deleteRenderbuffer(MS.d); }
    const n = Math.min(4, gl.getParameter(gl.MAX_SAMPLES)), rb = fmt => { const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, fmt, w, h); return r; }, c = rb(gl.RGBA8), d = rb(gl.DEPTH_COMPONENT16), f = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, c); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d); return MS = { w, h, c, d, f };
  }
  E.tileNew = (w, h) => {
    const tex = gl.createTexture(), fbo = gl.createFramebuffer(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, w, h);
    for (const k of ['MIN', 'MAG']) gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${k}_FILTER`], gl.LINEAR); for (const k of 'ST') gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_WRAP_' + k], gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null); return { tex, fbo, w, h };
  };
  E.tileFree = t => { gl.deleteTexture(t.tex); gl.deleteFramebuffer(t.fbo); };
  /* eye：眼睛在这一格里的位置（厘米，原点是杯底中心）；win：贴图盖住杯子所在平面的哪一块 [中心x, 中心y, 半宽, 半高] */
  E.tileDraw = (t, eye, win, body) => {
    const m = msBuf(t.w, t.h), [ex, ey, ez] = eye, [cx, cy, hx, hy] = win, n = Math.max(1, ez - 24), f = ez + 24, k = (n + f) / (n - f), c = body.cup, at = body.cupAt || [0, 0];
    cam = eye; VP = new Float32Array([ez / hx, 0, 0, 0, 0, ez / hy, 0, 0, -(ex - cx) / hx, -(ey - cy) / hy, k, -1, -cx * ez / hx, -cy * ez / hy, -k * ez + 2 * n * f / (n - f), ez]); TH = t.h; PF = ez / hy;
    const z4 = [0, 0, 1, 0], z3 = [0, 0, 0]; common = { uCam: cam, uGround: body.ground || E.theme.ground, uDiscC: E.theme.disc, uD: BD, uSh: [...(c ? [...at, Math.max(2.2, c.g.Rout(.1)), .8] : z4), ...z4, ...z4, ...z4, ...z4], uShC: [...(c ? c.tint() : z3), ...z3, ...z3, ...z3, ...z3], uTime: E.time, uVP: VP, uAx: 0, uVig: [t.w, t.h, 0, 0] };
    gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_3D, noise); gl.disable(gl.SCISSOR_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, m.f); gl.viewport(0, 0, t.w, t.h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    if (c) { const keep = [c.pos, c.hide, E.stream]; c.pos = at; c.hide = false; E.stream = body.stream || null; drawCup(c); [c.pos, c.hide, E.stream] = keep; } if (body.tools) { drawTools(body.tools, axis(0)); gl.disable(gl.CULL_FACE); }
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, m.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, t.fbo); gl.blitFramebuffer(0, 0, t.w, t.h, 0, 0, t.w, t.h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, m.f); gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT]); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  };
  /* 每格的数据：两行一格，浮点贴图 */
  E.cellsTex = (old, w, h, d) => { if (old && old.w === w && old.h === h) { gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, old.tex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, w, h, gl.RGBA, gl.FLOAT, d); return old; } if (old) gl.deleteTexture(old.tex); return { tex: ftex(w, h, d), w, h }; };
  E.labelTex = src => texture(src, false);
  E.wall = o => {
    const bw = gl.drawingBufferWidth, bh = gl.drawingBufferHeight, box = ([x0, y0, x1, y1]) => { const a = Math.max(0, Math.ceil(x0 - .01)), b = Math.min(bw, Math.floor(x1 + .01)), c = Math.max(0, Math.ceil(y0 - .01)), d = Math.min(bh, Math.floor(y1 + .01)); if (b <= a || d <= c) return false; gl.scissor(a, bh - d, b - a, d - c); return true; };
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, bw, bh); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.enable(gl.SCISSOR_TEST);
    if (box(o.view)) {
      gl.disable(gl.BLEND); gl.useProgram(P.wall.p); bind(0, o.lab); bind(5, o.cells.tex); set(P.wall, { uRes: [bw, bh], uN: o.n, uOrg: o.org, uGeo: o.geo, uEye: o.eye, uOut: o.out, uMe: o.me, uTwo: o.two, uTwoC: o.twoC }); draw(M.quad);
      gl.enable(gl.BLEND); gl.useProgram(P.tile.p); const nd = (x0, y0, x1, y1) => [x0 / bw * 2 - 1, 1 - y1 / bh * 2, x1 / bw * 2 - 1, 1 - y0 / bh * 2];
      for (const t of o.list) { if (!box(t.clip)) continue; bind(0, t.tex); const [x0, y0, x1, y1] = t.rect; if (t.mir) { set(P.tile, { uRect: nd(x0, 2 * t.floor - y0, x1, 2 * t.floor - y1), uGain: [t.lit, t.a, t.mir] }); draw(M.quad); } set(P.tile, { uRect: nd(x0, y0, x1, y1), uGain: [t.lit, t.a, 0] }); draw(M.quad); }
    }
    gl.disable(gl.SCISSOR_TEST);
  };
  E.lost = () => { if (window.BOT) BOT.lost(); T = {}; FB = MS = null; hazeKey = ''; };
  window.E = E;
})();

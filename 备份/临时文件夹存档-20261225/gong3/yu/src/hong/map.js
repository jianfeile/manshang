/* 产区地图：一只纸做的地球仪，能一路放大到村子。
   两张画布叠着：下面一张（WebGL）是山的起伏，上面一张（2D）是海、岸线、河、产区和字。
   陆地的地方上面那张是挖空的，看见的是下面的山。没有起伏图或者画不了 WebGL，就给陆地涂一个纸色，照样能用。
   经纬度都先换成球面上的单位向量，每一帧只做一次旋转，放到多大都不用换投影。 */
window.MAP = (() => {
  const { sin, cos, tan, asin, acos, atan2, sqrt, hypot, min, max, abs, exp, log, round, floor, ceil, PI } = Math, D = PI / 180;
  const clamp = (x, a, b) => x < a ? a : x > b ? b : x, mix = (a, b, k) => a + (b - a) * k;
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const vec = (lon, lat) => { const c = cos(lat * D); return [c * cos(lon * D), c * sin(lon * D), sin(lat * D)]; };
  const geoOf = v => [atan2(v[1], v[0]) / D, asin(clamp(v[2] / hypot(...v), -1, 1)) / D];

  /* ---------- 拆压缩过的线 ----------
     一个点记成和上一个点差多少，每 5 位一个字。经度那个数末位是“这一段不描边”，再往上两位是“多近才用得着”（0 一直要，1 放大才要，2 放到最大才要） */
  const AB = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_', IX = new Uint8Array(128); for (let i = 0; i < 64; i++) IX[AB.charCodeAt(i)] = i;
  function line(s, q) {
    const out = []; let i = 0, x = 0, y = 0; const n = s.length, next = () => { let v = 0, m = 1, c; do { c = IX[s.charCodeAt(i++)]; v += (c & 31) * m; m *= 32; } while (c & 32); return v; }, zig = v => v % 2 ? -(v + 1) / 2 : v / 2;
    while (i < n) { const a = next(), f = a % 8; x += zig((a - f) / 8); y += zig(next()); out.push(x / q, y / q, f); }
    const m = out.length / 3, v = new Float32Array(m * 3), pen = new Uint8Array(m), lod = new Uint8Array(m), c = [0, 0, 0];
    for (let k = 0; k < m; k++) { const p = vec(out[k * 3], out[k * 3 + 1]); v.set(p, k * 3); pen[k] = out[k * 3 + 2] & 1; lod[k] = out[k * 3 + 2] >> 1; for (let j = 0; j < 3; j++) c[j] += p[j]; }
    const l = hypot(...c) || 1; for (let j = 0; j < 3; j++) c[j] /= l; let d = 1; for (let k = 0; k < m; k++) d = min(d, c[0] * v[k * 3] + c[1] * v[k * 3 + 1] + c[2] * v[k * 3 + 2]);
    return { v, pen, lod, n: m, c, r: acos(clamp(d, -1, 1)) };
  }
  const lines = (a, q) => a.map(s => line(s, q));

  /* ---------- 东西都放这儿 ---------- */
  const G = { had: new Set(), sea: [], land: new Map(), fine: new Map(), lakes: [], rivers: [], borders: [], cities: [], nodes: new Map(), kids: new Map() };
  const V = { lon: 8, lat: 34, R: 160, w: 390, h: 400, q: 2, x: 0, y: 0, k: 2.8 };
  const INK = '27,27,26', LOOK = { sea: '#e9ebe8', land: '#fbfbfa', wave: '#dadeda', wine: '122,32,44', acc: '#9c4122', paper: '#fbfbfa' };
  let cv, cx, gv = null, gl = null, gp = null, off, ox, opt = {}, dirty = true, fly = null, vel = [0, 0], held = 0, spin = 0, lastT = 0, focus = '', sel = '', hot = '', shade = null, calmly = () => false, fonts = { zh: 'serif', en: 'serif', body: 'sans-serif' }, hits = [], pinAt = null, reliefs = [], seenT = 0;
  const B = { r: [0, 1, 0], u: [0, 0, 1], f: [1, 0, 0] };
  function basis(lon = V.lon, lat = V.lat) { const a = lon * D, b = lat * D, sa = sin(a), ca = cos(a), sb = sin(b), cb = cos(b); return { r: [-sa, ca, 0], u: [-sb * ca, -sb * sa, cb], f: [cb * ca, cb * sa, sb] }; }
  const place = p => { const z = dot(p, B.f); return [V.x + V.R * dot(p, B.r), V.y - V.R * dot(p, B.u), z]; };
  const unplace = (x, y) => { let a = (x - V.x) / V.R, b = (V.y - y) / V.R; const l = a * a + b * b; if (l > 1) return null; const z = sqrt(1 - l); return [0, 1, 2].map(i => a * B.r[i] + b * B.u[i] + z * B.f[i]); };

  /* 看得见吗：整块在背面、整块在窗外的，不用画 */
  function seen(g, pad = 30) {
    const z = dot(g.c, B.f), a = acos(clamp(z, -1, 1)); if (a - g.r > PI / 2) return false; const s = V.R * sin(min(g.r, PI / 2)) + pad;
    if (a < PI / 2) { const p = place(g.c); if (p[0] + s < 0 || p[0] - s > V.w || p[1] + s < 0 || p[1] - s > V.h) return false; } return true;
  }
  /* 描一圈。转到背面的点收到球边上；窗外连着一串的点只留头尾 */
  function trace(c, g, lod, close, strokes, gap = 0) {
    /* gap：描线时，离上一个描过的点不到这么远（平方，像素）的先跳过 */ let lx = 0, ly = 0; const { v, n, pen } = g, L = g.lod, R = V.R, X0 = V.x, Y0 = V.y, [rx, ry, rz] = B.r, [ux, uy, uz] = B.u, [fx, fy, fz] = B.f, M = 60, x1 = V.w + M, y1 = V.h + M; let pc = -1, px = 0, py = 0, skip = false, up = true;
    for (let i = 0; i < n; i++) {
      if (L[i] > lod && i && i < n - 1) continue; const j = i * 3, a = v[j], b = v[j + 1], d = v[j + 2]; let X = a * rx + b * ry + d * rz, Y = a * ux + b * uy + d * uz; const Z = a * fx + b * fy + d * fz; if (Z < 0) { const l = hypot(X, Y) || 1; X /= l; Y /= l; }
      const x = X0 + R * X, y = Y0 - R * Y, k = (x < -M ? 1 : x > x1 ? 2 : 0) | (y < -M ? 4 : y > y1 ? 8 : 0);
      if (strokes && (Z < 0 || pen[i] && i)) { if (skip) { c.lineTo(px, py); skip = false; } up = true; if (Z < 0) { pc = k; continue; } }
      if (k && k === pc && !up) { px = x; py = y; skip = true; continue; }
      if (gap && !up && !skip && i < n - 1 && !pen[i + 1] && (x - lx) * (x - lx) + (y - ly) * (y - ly) < gap) continue; lx = x; ly = y;
      if (skip) { c.lineTo(px, py); skip = false; } if (up) { c.moveTo(x, y); up = false; } else c.lineTo(x, y); pc = k;
    }
    if (skip) c.lineTo(px, py); if (close && !strokes) c.closePath();
  }
  /* 一块大陆正好压着球背面的正中心时（在新西兰看欧亚大陆、在智利看也是），收到球边上的那一圈会绕球整整一圈，海和陆就反了。这时候再添一整圈，翻回来。
     怎么知道压没压着：从背面正中心朝“这块大陆的反面”（那儿一定是海）走一趟，过了单数次岸就是压着 */
  function flip(c, g) {
    if (acos(clamp(dot(g.c, B.f), -1, 1)) + g.r < PI / 2) return; const { v, n, lod } = g, [rx, ry, rz] = B.r, [ux, uy, uz] = B.u, [fx, fy, fz] = B.f, s0 = max(1e-3, 1 + dot(g.c, B.f)); let ex = -dot(g.c, B.r) / s0, ey = -dot(g.c, B.u) / s0; const E = hypot(ex, ey); if (E < 1e-9) return; ex /= E; ey /= E;
    let odd = false, a0 = 0, b0 = 0, first = true; const go = i => { const j = i * 3, a = v[j], b = v[j + 1], d = v[j + 2], z = max(1e-4, 1 - a * fx - b * fy - d * fz), X = (a * rx + b * ry + d * rz) / z, Y = (a * ux + b * uy + d * uz) / z, p = X * ex + Y * ey, q = Y * ex - X * ey; if (!first && (b0 > 0) !== (q > 0)) { const t = a0 + (p - a0) * b0 / (b0 - q); if (t > 0 && t < E) odd = !odd; } a0 = p; b0 = q; first = false; };
    for (let i = 0; i < n; i++) if (!lod[i]) go(i); go(0); if (!odd) return; if (V.R < hypot(V.w, V.h) * 2) { c.moveTo(V.x + V.R, V.y); c.arc(V.x, V.y, V.R, 0, PI * 2); c.closePath(); } else c.rect(-90, -90, V.w + 180, V.h + 180);
  }
  const lodNow = () => V.k < 13 ? 0 : V.k < 80 ? 1 : 2;

  /* ---------- 山的起伏 ---------- */
  const VS = `#version 300 es
in vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }`, FS = `#version 300 es
precision highp float; uniform vec3 uC; uniform vec2 uS; uniform mat3 uB; uniform sampler2D uW, uD; uniform vec4 uBox; uniform vec4 uK; uniform vec3 uLand; out vec4 o; /* 球面、经纬度、取图 */
void main() {
  vec2 q = vec2(gl_FragCoord.x - uC.x, gl_FragCoord.y - uC.y) / uC.z; float r2 = dot(q, q); if (r2 > 1.) { o = vec4(0.); return; }
  float z = sqrt(1. - r2); vec3 w = uB * vec3(q, z); float lon = atan(w.y, w.x) / 6.2831853 + .5, lat = .5 - asin(clamp(w.z, -1., 1.)) / 3.14159265;
  vec2 uv = vec2(lon, lat); vec2 dx = dFdx(uv), dy = dFdy(uv); if (abs(dx.x) > .5) dx.x = 0.; if (abs(dy.x) > .5) dy.x = 0.;
  float a = textureGrad(uW, uv, dx, dy).r; vec2 d = (uv - uBox.xy) / (uBox.zw - uBox.xy), e = min(d, 1. - d); float in_ = uK.y * smoothstep(0., .06, min(e.x, e.y)); if (in_ > 0.) a = mix(a, textureGrad(uD, d, dx / (uBox.zw - uBox.xy), dy / (uBox.zw - uBox.xy)).r, in_);
  float s = (a - .78) * uK.x; vec3 c = uLand * (1. + s); c = mix(c, c * vec3(.94, .92, .90), clamp(-s * 1.4, 0., 1.)); c *= 1. - uK.z * pow(1. - z, 1.6); o = vec4(min(c, vec3(1.)), 1.);
}`;
  function glInit() {
    try { gl = gv.getContext('webgl2', { antialias: false, alpha: true, premultipliedAlpha: true }); } catch { } if (!gl) { gv.hidden = true; return; }
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS) && !gl.isContextLost()) console.error(gl.getShaderInfoLog(x)); return x; }, p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p); gl.useProgram(p);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const l = gl.getAttribLocation(p, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    gp = {}; for (const k of ['uC', 'uB', 'uW', 'uD', 'uBox', 'uK', 'uLand']) gp[k] = gl.getUniformLocation(p, k); for (const t of reliefs) t.tex = null;
  }
  const HEX = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  function reliefTex(t) { if (t.tex || !t.img) return t.tex; const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, t.img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, t.box ? gl.CLAMP_TO_EDGE : gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); const e = gl.getExtension('EXT_texture_filter_anisotropic'); if (e) gl.texParameterf(gl.TEXTURE_2D, e.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t.tex = x; }
  function reliefDraw() {
    if (!gl || gl.isContextLost()) return false; const w = reliefs.find(t => !t.box && t.img); if (!w) return false; const [lo, la] = [V.lon, V.lat], at = V.k > 4 && reliefs.find(t => t.box && lo > t.box[0] && lo < t.box[2] && la > t.box[1] && la < t.box[3]), d = at && at.img ? at : null, rim = d ? clamp(min(lo - d.box[0], d.box[2] - lo, la - d.box[1], d.box[3] - la) / .5, 0, 1) : 0; if (at) reliefGet(at); const W = gv.width, H = gv.height, k = W / V.w; reliefTex(w); if (d) reliefTex(d);
    gl.viewport(0, 0, W, H); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, w.tex); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, d ? d.tex : w.tex); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(gp.uW, 0); gl.uniform1i(gp.uD, 1);
    gl.uniform3f(gp.uC, V.x * k, H - V.y * k, V.R * k); gl.uniformMatrix3fv(gp.uB, false, new Float32Array([...B.r, ...B.u, ...B.f])); gl.uniform3fv(gp.uLand, HEX(LOOK.land));
    /* 放得很大时起伏图不够细，慢慢淡掉，免得糊成一团 */ const soft = 1 - .72 * clamp((log(V.k) - log(60)) / (log(700) - log(60)), 0, 1); gl.uniform4f(gp.uK, .95 * soft, d ? clamp((V.k - 5) / 6, 0, 1) * rim : 0, .16 * clamp(1.6 - V.R / (.5 * hypot(V.w, V.h)), 0, 1), 0);
    if (d) { const b = d.box; gl.uniform4f(gp.uBox, b[0] / 360 + .5, .5 - b[3] / 180, b[2] / 360 + .5, .5 - b[1] / 180); } gl.drawArrays(gl.TRIANGLES, 0, 3); return true;
  }

  /* ---------- 画一帧 ---------- */
  /* 有几块是盖在别人头上的“大帽子”（东南澳、西开普、加州北海岸）：里头装着两个以上的平辈，只淡淡地垫在底下 */
  const cap = n => n.cap === undefined ? n.cap = !!n.g && (G.kids.get(n.parent) || []).filter(k => k !== n && k.g && k.size < n.size * .6 && inside(n, k.c)).length > 1 : n.cap;
  /* 旁边的大区要是把现在站的这块整个盖住了，就别画 */
  const over = (n, f) => { if (!n.g || n.size < f.size * 1.4) return false; if (n.of !== f.id) { n.of = f.id; n.ov = inside(n, f.c); } return n.ov; };
  const shown = () => { /* 现在该画哪些产区：站在哪一级，就画它底下那一级；旁边的淡一点 */
    const out = [], f = G.nodes.get(focus), path = []; for (let n = f; n; n = G.nodes.get(n.parent)) path.unshift(n);
    if (!f) { for (const n of G.nodes.values()) if (n.level === 2) out.push([n, 1, 0]); return { out, path, kids: [...G.nodes.values()].filter(n => n.level === 1) }; }
    const kids = G.kids.get(f.id) || [], up = path[path.length - 2]; const lone = !kids.length; if (lone && up) for (const n of G.kids.get(up.id)) out.push([n, n === f ? 1 : .34, n === f ? 2 : 1]); else { for (const n of kids) out.push([n, 1, 1]); }
    for (const n of G.nodes.values()) if (n.level === 2 && !path.includes(n) && !kids.includes(n) && !over(n, f)) out.push([n, .22, 0]);
    return { out, path, kids: lone && up ? G.kids.get(up.id) : kids, f, lone };
  };
  const area = (c, n, lod) => { c.beginPath(); for (const g of n.g) if (seen(g)) trace(c, g, lod, true); };
  const tileList = () => { const near = V.k > 17, o = []; for (const [k, t] of G.land) o.push(near && G.fine.get(k) || t); return o; };
  function draw() {
    Object.assign(B, basis()); V.k = V.R * D; const c = cx, q = V.q, lod = lodNow(), R = V.R, ball = R < hypot(max(V.x, V.w - V.x), max(V.y, V.h - V.y)) + 4; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); c.setTransform(q, 0, 0, q, 0, 0); c.lineJoin = c.lineCap = 'round';
    const hill = reliefDraw(); if (gv) gv.style.visibility = hill ? '' : 'hidden';
    c.save(); if (ball) { /* 桌上一只球：底下一点影子 */
      const s = c.createRadialGradient(V.x, V.y + R * 1.03, R * .2, V.x, V.y + R * 1.03, R * .98); s.addColorStop(0, 'rgba(27,27,26,.20)'); s.addColorStop(.7, 'rgba(27,27,26,.07)'); s.addColorStop(1, 'rgba(27,27,26,0)'); c.save(); c.translate(0, (V.y + R * 1.03) * (1 - .13)); c.scale(1, .13); c.fillStyle = s; c.fillRect(0, 0, V.w, (V.y + R * 2.2)); c.restore();
      c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; c.beginPath(); c.arc(V.x, V.y, R, 0, 7); c.fill(); c.globalCompositeOperation = 'source-over'; c.beginPath(); c.arc(V.x, V.y, R, 0, 7); c.clip(); }
    const g = ball ? c.createRadialGradient(V.x - R * .35, V.y - R * .45, R * .1, V.x, V.y, R) : null; if (g) { g.addColorStop(0, '#eceeeb'); g.addColorStop(.72, '#e2e5e1'); g.addColorStop(1, '#ccd1cb'); } c.fillStyle = g || LOOK.sea; c.fillRect(0, 0, V.w, V.h);
    if (V.k < 22) grat(c); const T = []; for (const t of tileList()) for (const x of t) if (R * x.r > .7 && seen(x)) T.push(x); /* 看得见的岸，一帧只挑一次；小得不到一个点的岛不画 */
    /* 岸边一圈圈的水纹，老地图的画法 */
    const coast = (gap, big) => { c.beginPath(); for (const x of T) if (R * x.r > big) trace(c, x, lod, false, true, gap); }; const w = clamp(V.k / 9, .55, 1); if (!opt.lite) { c.lineJoin = 'bevel'; coast(25, 4); for (const [a, col] of [[17, LOOK.wave], [15.6, LOOK.sea], [11, '#cdd2cc'], [9.6, LOOK.sea], [5.6, '#bfc5be'], [4.2, LOOK.sea]]) { c.lineWidth = a * w; c.strokeStyle = col; c.stroke(); } }
    c.lineJoin = 'round'; c.beginPath(); for (const x of T) { trace(c, x, lod, true, false, .3); flip(c, x); } if (hill) { c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; c.fill('evenodd'); c.globalCompositeOperation = 'source-over'; } else { c.fillStyle = LOOK.land; c.fill('evenodd'); }
    coast(.5, 0); c.lineWidth = V.k < 8 ? .7 : 1; c.strokeStyle = `rgba(${INK},.62)`; c.stroke();
    /* 湖、河、国界 */
    if (V.k > 6) { c.beginPath(); for (const x of G.lakes) if (V.R * x.r > 2 && seen(x)) trace(c, x, 2, true, false, .5); c.fillStyle = LOOK.sea; c.fill(); c.lineWidth = .6; c.strokeStyle = `rgba(${INK},.45)`; c.stroke(); }
    const flow = () => { if (V.k > 9) for (const [lv, wd, a] of [[4, 1.5, .42], [7, 1, .34], [10, .7, .3]]) { if (lv === 7 && V.k < 26 || lv === 10 && V.k < 80) continue; c.beginPath(); for (const x of G.rivers) if (x.rank <= lv && x.rank > (lv === 4 ? -1 : lv === 7 ? 4 : 7) && seen(x)) trace(c, x, lod, false, true, .5); c.lineWidth = wd; c.strokeStyle = `rgba(58,78,92,${a})`; c.stroke(); } };
    { c.beginPath(); for (const x of G.borders) if (seen(x)) trace(c, x, lod, false, true); c.setLineDash(V.k < 9 ? [1, 2.4] : [5, 3, 1, 3]); c.lineWidth = V.k < 9 ? .6 : .9; c.strokeStyle = `rgba(${INK},.38)`; c.stroke(); c.setLineDash([]); }
    regions(c, lod); flow(); c.restore();
    if (ball) { c.beginPath(); c.arc(V.x, V.y, R, 0, 7); c.lineWidth = 1; c.strokeStyle = `rgba(${INK},.5)`; c.stroke(); }
    names(c); if (pinAt) pin(c);
  }
  function grat(c) { c.beginPath(); const st = V.k < 7 ? 15 : 10; for (let a = -180; a < 180; a += st) run(c, t => [a, -80 + 160 * t], 40); for (let b = -75; b <= 75; b += st) run(c, t => [-180 + 360 * t, b], 90); c.lineWidth = .5; c.strokeStyle = `rgba(${INK},.10)`; c.stroke(); }
  function run(c, f, n) { let up = true; for (let i = 0; i <= n; i++) { const p = place(vec(...f(i / n))); if (p[2] < 0) { up = true; continue; } up ? c.moveTo(p[0], p[1]) : c.lineTo(p[0], p[1]); up = false; } }
  /* 产区的颜色：先不透明地画在另一张画布上，再整张淡淡地盖过来，叠在一起的地方才不会越来越深 */
  function regions(c, lod) {
    const S = shown(), q = V.q; ox.setTransform(1, 0, 0, 1, 0, 0); ox.clearRect(0, 0, off.width, off.height); ox.setTransform(q, 0, 0, q, 0, 0); ox.lineJoin = 'round'; const list = S.out.filter(([n]) => n.g && n.g.some(g => seen(g)));
    const tint = k => k > 29 ? '#7d3440' : k > 9 ? '#93505a' : k > 2 ? '#ab7678' : k ? '#c39c97' : '#dccbc4', col = (n, a) => { const s = shade && shade(n); return s ? s : S.f && n !== S.f && a > .5 && n.size > .8 * S.f.size ? '#c3a09b' : a < .3 ? '#e2d5cf' : tint(n.count || 0); }; list.sort((a, b) => (a[1] > .3) - (b[1] > .3) || b[0].size - a[0].size); /* 现在站的这一块，自己先淡淡地铺一层 */ if (S.f && !S.lone && S.f.g && S.f.level > 1) { area(ox, S.f, lod); ox.fillStyle = '#ecdbd4'; ox.fill(); }
    /* 站在国家里头：别的大区先垫在底下；正在看的那几块后画，小的压着大的 */
    let flat = false; for (const [n, a, kind] of list) { if (S.path.includes(n) && n !== S.f) continue; /* 铺满整个大区的（“波尔多 AOC”）只垫一层底，不描边、不重复垫 */ if (n.all && n !== S.f && n.id !== hot) { if (flat || S.lone) continue; flat = true; area(ox, n, lod); ox.fillStyle = shade && shade(n) || '#c3a09b'; ox.fill(); continue; } area(ox, n, lod); ox.fillStyle = a > .5 && n !== S.f && n.id !== hot && !(shade && shade(n)) && cap(n) ? '#cdaca5' : col(n, a); ox.fill(); if (V.k > 9 || n.id === hot) { ox.lineWidth = n.id === hot ? 2 : kind ? 1.1 : .7; ox.strokeStyle = n.id === hot ? '#4a0c16' : kind ? '#5a1f28' : '#c9b2ac'; ox.stroke(); } }
    if (S.lone && S.f.g) { area(ox, S.f, lod); ox.lineWidth = 2.6; ox.strokeStyle = '#4a0c16'; ox.stroke(); }
    c.globalAlpha = V.k < 9 ? .82 : .7; c.drawImage(off, 0, 0, V.w, V.h); c.globalAlpha = 1;
    if (S.f && !S.lone && S.f.g && S.f.level > 1) { area(c, S.f, lod); c.lineWidth = 1.6; c.strokeStyle = 'rgba(90,15,26,.55)'; c.stroke(); }
  }
  /* 名字：收了酒的先放，放不下的往旁边空地上拉一根线写；没收酒的有空才写。每个名字也是一个能点的地方。
     放在哪边会记住，下一帧先试老地方，转起来、放大缩小的时候才不会上下乱跳 */
  function names(c) {
    hits = []; const S = shown(), box = (opt.block ? opt.block() : []).slice(), F = fonts, tap = 6, still = !(fly || held && gone || spin || hypot(...vel) > 4), pinned = pinAt && S.f, late = []; if (pinAt) { const q = place(pinAt); if (q[2] > .05) box.push([q[0] - 8, q[1] - 8, q[0] + 8, q[1] + 8]); }
    const segs = [], cut = (x0, y0, x1, y1) => { const n = Math.ceil(hypot(x1 - x0, y1 - y0) / 4), L = []; for (let i = 2; i <= n; i++) L.push([x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n]); return L; }, clear = L => hits.every(h => !h.w || L.every(([x, y]) => x < h.t[0] - 1 || x > h.t[2] + 1 || y < h.t[1] || y > h.t[3])) && segs.every(s => !L.some(([x, y]) => s.some(([a, b]) => abs(a - x) < 3 && abs(b - y) < 3)));
    const free = b => b[0] > 3 && b[2] < V.w - 3 && b[1] > (opt.top || 0) + 2 && b[3] < V.h - (opt.bottom || 0) - 2 && box.every(o => b[0] > o[2] || b[2] < o[0] || b[1] > o[3] || b[3] < o[1]);
    const wide = V.w > 700, /* 拉丁的衬线字显小，大一号 */ top = (S.f ? wide ? 17 : 15 : wide ? 16 : 14) + (LAT ? 2.5 : 0), size = (n, z, sub, bold) => { c.font = `${bold ? 500 : 400} ${z}px ${F.zh}`; const w = c.measureText(n.zh).width; c.font = `400 ${round(z * .74)}px ${F.body}`; return [w, w + (sub ? c.measureText(sub).width + 4 : 0)]; };
    const write = (o, x0, y0) => { const { n, z, sub, bold, w, W } = o, b = [x0 - 3, y0 - 2, x0 + W + 3, y0 + z * 1.16], y = y0 + z * .92; box.push(b); hits.push({ id: n.id, w: 1, t: b, b: [b[0] - tap, b[1] - tap - 4, b[2] + tap, b[3] + tap + 4] }); c.lineWidth = 4.4; c.lineJoin = 'round'; c.strokeStyle = 'rgba(251,251,250,.93)'; c.font = `${bold ? 500 : 400} ${z}px ${F.zh}`; c.strokeText(n.zh, x0, y); c.fillStyle = n.count || bold ? `rgb(${INK})` : `rgba(${INK},.6)`; c.fillText(n.zh, x0, y); if (sub) { c.font = `400 ${round(z * .74)}px ${F.body}`; c.strokeText(sub, x0 + w + 4, y - .5); c.fillStyle = LOOK.acc; c.fillText(sub, x0 + w + 4, y - .5); } return true; };
    let dry = false; const put = o => { const { n, z, W, p: [px, py], dot } = o, T = dot ? [[8, -z * .5], [-W - 8, -z * .5], [-W / 2, 8], [-W / 2, -z - 8]] : [[-W / 2, -z * .55], [-W / 2, z * .5], [-W / 2, -z * 1.6], ...(n.level === 1 ? [[-W * .92, -z * .55], [-W * .92, z * .5], [-W * .08, -z * .55], [-W * .08, z * .5]] : []), ...(pinned ? [[13, -z * .55], [-W - 13, -z * .55], [-W / 2, 12], [-W / 2, -z - 13]] : [])], ok = i => { const t = T[i]; if (!t) return false; const x = px + t[0], y = py + t[1], b = [x - 3, y - 2, x + W + 3, y + z * 1.16]; return free(b) && (dry ? box.push(b) : write(o, x, y)); };
      if (n.lt && ok(n.lt)) return true; for (let i = 0; i < T.length; i++) if (ok(i)) { n.lt = i; return true; } return false; };
    /* 拉线：绕着那一点找一块空地 */
    let any = false; const lead = o => { const { n, z, W, p: [px, py] } = o, h = z * 1.16, go = i => { const r = [24, 36, 50, 66, 86, 110][i >> 4], t = (i & 15) / 16 * PI * 2, ex = px + r * cos(t), ey = py + r * sin(t), x = cos(t) > .35 ? ex + 3 : cos(t) < -.35 ? ex - W - 3 : ex - W / 2, y = ey - h / 2; if (!free([x - 3, y - 2, x + W + 3, y + h])) return false; const L = cut(px, py, ex, ey); if (!any && !clear(L)) return false; segs.push(L); for (const [a, b] of L) box.push([a - 2, b - 2, a + 2, b + 2]); c.beginPath(); c.moveTo(px, py); c.lineTo(ex, ey); c.lineWidth = 3; c.strokeStyle = 'rgba(251,251,250,.8)'; c.stroke(); c.lineWidth = 1; c.strokeStyle = `rgba(${INK},.6)`; c.stroke(); c.beginPath(); c.arc(px, py, 1.8, 0, 7); c.fillStyle = `rgb(${INK})`; c.fill(); return write(o, x, y); }; if (n.ld !== undefined && go(n.ld)) return true; if (!still) return false; for (let i = 0; i < 96; i++) if (go(i)) { n.ld = i; return true; } return false; };
    c.textAlign = 'left'; c.textBaseline = 'alphabetic'; const src = pinned ? [S.f, ...(S.lone ? S.kids.filter(n => n !== S.f) : [])] : S.kids;
    const list = src.filter(n => n.c && (S.f || n.count)).map(n => ({ n, p: pinned && n === S.f ? place(pinAt) : place(n.at || n.c), rank: (n.count || 0) + (n.id === focus ? 1e6 : 0) })).filter(o => o.p[2] > .12 && o.p[0] > -20 && o.p[0] < V.w + 20 && o.p[1] > -20 && o.p[1] < V.h + 20).sort((a, b) => b.rank - a.rank);
    /* 小得看不见的先点一个红点，把点占的地方也算上，名字都躲着点 */
    for (const o of list) { const n = o.n; o.bold = n.id === focus; o.z = o.bold ? top + 3 : n.count ? top : top - 1.5; o.sub = n.count && !pinned ? String(n.count) : ''; [o.w, o.W] = size(n, o.z, o.sub, o.bold); o.dot = !!S.f && !(pinned && n === S.f) && (n.g ? V.R * n.r < 9 : true); if (!o.dot) continue; const [x, y] = o.p; c.beginPath(); c.arc(x, y, 3.2, 0, 7); c.fillStyle = n.count ? '#7a202c' : '#b79a94'; c.fill(); c.lineWidth = 1.4; c.strokeStyle = LOOK.paper; c.stroke(); box.push([x - 4.5, y - 4.5, x + 4.5, y + 4.5]); hits.push({ id: n.id, t: [x - 7, y - 7, x + 7, y + 7], b: [x - 15, y - 15, x + 15, y + 15] }); }
    const seen_ = o => o.p[0] > 6 && o.p[0] < V.w - 6 && o.p[1] > 6 && o.p[1] < V.h - 6; const full = list.filter(o => o.n.count || o.bold); if (S.f && !pinned) { const k = box.length; dry = true; for (const o of full) o.no = !put(o) && seen_(o); dry = false; box.length = k; for (const o of full) if (o.no && !o.dot) box.push([o.p[0] - 3, o.p[1] - 3, o.p[0] + 3, o.p[1] + 3]); } for (const o of full) if (o.no) late.push(o); else put(o) || late.push(o); if (S.f && !pinned) { const more = late.splice(0).filter(o => seen_(o) && !lead(o)); any = true; for (const o of more) lead(o); any = false; } for (const o of list) if (!o.n.count && !o.bold) put(o);
    /* 鼠标指着的那块要是没写名字，写在旁边 */
    if (hot && !hits.some(h => h.id === hot && h.t[2] - h.t[0] > 15)) { const o = list.find(o => o.n.id === hot); if (o && seen_(o)) put(o) || lead(o); }
    /* 城市，给人认路用 */
    if (V.k > 24 || S.f && V.k > 7) { const lim = V.k < 45 ? 1 : V.k < 130 ? 2 : V.k < 420 ? 3 : 4; for (const t of G.cities) { if (t.rank > lim) continue; const p = place(t.c); if (p[2] < .2 || p[0] < 0 || p[0] > V.w || p[1] < 0 || p[1] > V.h || !free([p[0] - 4, p[1] - 4, p[0] + 4, p[1] + 4])) continue; c.font = `400 12px ${F.body}`; const w = c.measureText(t.zh).width; for (const [dx, dy] of [[7, 4], [-w - 7, 4], [-w / 2, 17], [-w / 2, -8]]) { const b = [p[0] + dx - 3, p[1] + dy - 12, p[0] + dx + w + 3, p[1] + dy + 4]; if (!free(b)) continue; box.push(b, [p[0] - 5, p[1] - 5, p[0] + 5, p[1] + 5]); c.beginPath(); c.arc(p[0], p[1], 2, 0, 7); c.fillStyle = LOOK.paper; c.fill(); c.lineWidth = 1.1; c.strokeStyle = `rgba(${INK},.75)`; c.stroke(); c.lineWidth = 3; c.strokeStyle = 'rgba(251,251,250,.85)'; c.strokeText(t.zh, p[0] + dx, p[1] + dy); c.fillStyle = `rgba(${INK},.62)`; c.fillText(t.zh, p[0] + dx, p[1] + dy); break; } } }
  }
  function pin(c) { const p = place(pinAt); if (p[2] < .05) return; const [x, y] = p; c.beginPath(); c.arc(x, y, 11, 0, 7); c.fillStyle = 'rgba(156,65,34,.16)'; c.fill(); c.beginPath(); c.arc(x, y, 5, 0, 7); c.fillStyle = LOOK.acc; c.fill(); c.lineWidth = 2; c.strokeStyle = LOOK.paper; c.stroke(); }

  /* ---------- 走到哪儿 ---------- */
  const room = () => ({ x: (V.w - (opt.side || 0)) / 2, y: (opt.top || 0) + (V.h - (opt.top || 0) - (opt.bottom || 0)) / 2, w: V.w - (opt.side || 0), h: V.h - (opt.top || 0) - (opt.bottom || 0) });
  const world = () => { const r = room(); return { lon: V.lon, lat: 36, R: min(r.w, r.h) * .455 }; };
  /* 一个产区正好装进画面，要多大、中心在哪 */
  function fit(n, k = 1) {
    if (n.fit) { const r = room(); return { lon: n.fit[0], lat: n.fit[1], R: min(r.w * .9 / (n.fit[2] * D), r.h * .86 / (n.fit[3] * D)) * k }; }
    let [lon, lat] = geoOf(n.c); const pts = n.g && n.g.length ? n.g : null; if (!pts) return { lon, lat, R: min(room().w, room().h) * .3 / max(.0025, (n.km || 20) / 6371) * k };
    let e = null; for (let t = 0; t < 2; t++) { const b = basis(lon, lat); e = [9, 9, -9, -9]; for (const g of pts) for (let i = 0; i < g.n; i++) { const p = [g.v[i * 3], g.v[i * 3 + 1], g.v[i * 3 + 2]], x = dot(p, b.r), y = dot(p, b.u); e[0] = min(e[0], x); e[1] = min(e[1], y); e[2] = max(e[2], x); e[3] = max(e[3], y); } const mx = (e[0] + e[2]) / 2, my = (e[1] + e[3]) / 2, z = sqrt(max(0, 1 - mx * mx - my * my)); [lon, lat] = geoOf([0, 1, 2].map(i => mx * b.r[i] + my * b.u[i] + z * b.f[i])); }
    const r = room(); return { lon, lat, R: min(r.w * .8 / max(1e-5, e[2] - e[0]), r.h * .74 / max(1e-5, e[3] - e[1]), 6.5e5) * k };
  }
  /* 飞过去：先拉远一点，再凑近（van Wijk 的平滑缩放） */
  function goTo(t, now) {
    vel = [0, 0]; const a = vec(V.lon, V.lat), b = vec(t.lon, t.lat), u1 = acos(clamp(dot(a, b), -1, 1)), W = V.w, w0 = W / V.R, w1 = W / t.R; if (now || calmly()) { Object.assign(V, { lon: t.lon, lat: t.lat, R: t.R }); fly = null; dirty = true; return; }
    const ro = 1.25; let S, wf; if (u1 < 1e-5) { S = abs(log(w1 / w0)) / ro; const s = w1 < w0 ? -1 : 1; wf = v => [w0 * exp(s * ro * v), 0]; }
    else { const b0 = (w1 * w1 - w0 * w0 + ro ** 4 * u1 * u1) / (2 * w0 * ro * ro * u1), b1 = (w1 * w1 - w0 * w0 - ro ** 4 * u1 * u1) / (2 * w1 * ro * ro * u1), r0 = log(sqrt(b0 * b0 + 1) - b0), r1 = log(sqrt(b1 * b1 + 1) - b1); S = (r1 - r0) / ro; wf = v => { const s = ro * v + r0; return [w0 * Math.cosh(r0) / Math.cosh(s), w0 / (ro * ro) * (Math.cosh(r0) * Math.tanh(s) - Math.sinh(r0))]; }; }
    if (!(S > 1e-4)) return goTo(t, true); fly = { S, wf, a, b, u1, t, k: 0, ms: clamp(S * 520, 420, 2100) }; dirty = true;
  }
  function step(dt) {
    if (fly) { fly.k = min(1, fly.k + dt * 1000 / fly.ms); const e = fly.k < .5 ? 4 * fly.k ** 3 : 1 - (-2 * fly.k + 2) ** 3 / 2, [w, u] = fly.wf(e * fly.S), k = fly.u1 < 1e-5 ? 0 : clamp(u / fly.u1, 0, 1), s = sin(fly.u1), p = fly.u1 < 1e-5 ? fly.b : [0, 1, 2].map(i => (sin((1 - k) * fly.u1) * fly.a[i] + sin(k * fly.u1) * fly.b[i]) / s), [lo, la] = geoOf(p); V.lon = lo; V.lat = la; V.R = V.w / w; if (fly.k >= 1) { Object.assign(V, { lon: fly.t.lon, lat: fly.t.lat, R: fly.t.R }); fly = null; opt.rest && opt.rest(); } dirty = true; return true; }
    if (!held && hypot(...vel) > 4) { shift(vel[0] * dt, vel[1] * dt); const f = exp(-dt * 4.2); vel = vel.map(v => v * f); dirty = true; if (hypot(...vel) <= 4) { vel = [0, 0]; settle(); } return true; }
    if (spin && !held && !calmly()) { V.lon += dt * 5 * spin; if (V.lon > 180) V.lon -= 360; dirty = true; return true; }
    return false;
  }
  function shift(dx, dy) { V.lon -= dx / (V.R * D * max(.2, cos(V.lat * D))); V.lat = clamp(V.lat + dy / (V.R * D), -72, 78); if (V.lon > 180) V.lon -= 360; if (V.lon < -180) V.lon += 360; }
  const Rmin = () => world().R * .8, Rmax = 7e5;
  function zoomAt(k, x, y) {
    const R = clamp(V.R * k, Rmin(), Rmax); if (R === V.R) return; Object.assign(B, basis()); const p = unplace(x, y); V.R = R; if (p) stick(p, x, y); if (R < world().R * 1.02) V.lat = mix(V.lat, 36, .2); dirty = true;
  }
  /* 转到让球面上这一点正好落在屏幕的 x、y 上。落点跑到球外头了，就让它贴着球边 */
  function stick(p, x, y) {
    const [a, b] = geoOf(p); for (let i = 0; i < 6; i++) { Object.assign(B, basis()); let q = unplace(x, y); if (!q) { const dx = x - V.x, dy = y - V.y, l = hypot(dx, dy) || 1; q = unplace(V.x + dx / l * V.R * .96, V.y + dy / l * V.R * .96); } const [c, d] = geoOf(q); let e = a - c; if (e > 180) e -= 360; if (e < -180) e += 360; V.lon += e; V.lat = clamp(V.lat + b - d, -72, 78); if (abs(e) + abs(b - d) < 1e-7) break; } if (V.lon > 180) V.lon -= 360; if (V.lon < -180) V.lon += 360;
  }
  /* 手停了：看看现在站在哪一级。往外缩，顺着上一级一级一级退；往里放、或者整个挪到别处了，才走进底下有酒的那一块 */
  let base_ = 0; function settle() {
    if (!opt.move) return; Object.assign(B, basis()); const c = unplace(V.x, room().y); let f = G.nodes.get(focus) || null, went = !f; if (!c || V.R <= world().R * 1.35) f = null; else {
      const RR = n => n.fR || (n.fR = fit(n).R), by = n => inside(n, c) ? -5 : acos(clamp(dot(n.c, c), -1, 1)) / ((n.r || .01) * 1.15); let k = .55; while (f) { const off_ = by(f) > 1; if (V.R >= RR(f) * k && !off_) break; k = .4; if (off_) went = true; f = G.nodes.get(f.parent) || null; }
      if (went || V.R > base_ * 1.3) for (; ;) { let hit = null, hd = 9; for (const n of f ? G.kids.get(f.id) || [] : [...G.nodes.values()].filter(n => n.level === 1)) { if (!n.c || n.all || !n.count || cap(n) || V.R < RR(n) * (n.level === 1 ? .55 : .8)) continue; const d = by(n); if (d > (n.g && n.level > 1 ? 0 : 1)) continue; const k = d < 0 ? d + n.size * 1e-9 : d; if (k < hd) { hd = k; hit = n; } } if (!hit) break; f = hit; } }
    const best = f ? f.id : ''; if (best !== focus) { base_ = V.R; opt.move(best); }
  }
  /* 朝某一点慢慢放大：先算好放大以后停在哪，再飞过去 */
  function nudge(k, x, y) { const o = { lon: V.lon, lat: V.lat, R: V.R }; zoomAt(k, x, y); const t = { lon: V.lon, lat: V.lat, R: V.R }; Object.assign(V, o); goTo(t); soon(); } let nT = 0; const soon = () => { clearTimeout(nT); nT = setTimeout(settle, (fly ? fly.ms : 0) + 60); };
  /* 还在看整个地球时按加号：朝最近的、有酒的国家凑过去，别放大一片海 */
  function toward(k) { const c = basis().f; let b = null, bd = 9; for (const n of G.nodes.values()) if (n.level === 1 && n.count) { const d = acos(clamp(dot(n.c, c), -1, 1)) / (1 + log(1 + n.count) * .12); if (d < bd) { bd = d; b = n; } } if (!b) return nudge(k, V.x, V.y); const t = fit(b), R = min(V.R * k, max(t.R, V.R * 1.05)), s = clamp(max(.55, log(R / V.R) / max(.01, log(t.R / V.R))), 0, 1), q = vec(t.lon, t.lat), [lon, lat] = geoOf([0, 1, 2].map(i => mix(c[i], q[i], s))); goTo({ lon, lat, R }); soon(); }
  function inside(n, p) { if (!n.g) return false; for (const g of n.g) { if (dot(g.c, p) < cos(g.r) - 1e-9) continue; const b = basis(...geoOf(p)); let odd = false; for (let i = 0, j = g.n - 1; i < g.n; j = i++) { const a = [g.v[i * 3], g.v[i * 3 + 1], g.v[i * 3 + 2]], e = [g.v[j * 3], g.v[j * 3 + 1], g.v[j * 3 + 2]], x0 = dot(a, b.r), y0 = dot(a, b.u), x1 = dot(e, b.r), y1 = dot(e, b.u); if ((y0 > 0) !== (y1 > 0) && 0 < (x1 - x0) * (0 - y0) / (y1 - y0) + x0) odd = !odd; } if (odd) return true; } return false; }
  /* 点了哪儿 */
  function pick(x, y) {
    const S = shown(), on = (h, b) => x > b[0] && x < b[2] && y > b[1] && y < b[3], near_ = k => hits.filter(h => on(h, h[k])).sort((a, b) => hypot((a.t[0] + a.t[2]) / 2 - x, (a.t[1] + a.t[3]) / 2 - y) - hypot((b.t[0] + b.t[2]) / 2 - x, (b.t[1] + b.t[3]) / 2 - y))[0], small = L => L.sort((a, b) => a.size - b.size)[0]; let h = near_('t'); if (h) return h.id; const p = unplace(x, y);
    if (p) { const L = S.f ? S.kids : [...G.nodes.values()].filter(n => n.level === 1), n = small(L.filter(n => !n.all && inside(n, p))) || small(L.filter(n => inside(n, p))); if (n) return n.id; if (!S.f) { const m = small([...G.nodes.values()].filter(n => n.level === 2 && inside(n, p))); if (m) return m.parent; } }
    h = near_('b'); if (h) return h.id; if (!p) return ''; /* 没点着：离得最近的一个，二十来个点以内也算 */
    let best = null, bd = 26; for (const n of S.kids) { if (!n.c) continue; const o = place(n.at || n.c); if (o[2] < .1) continue; const d = hypot(o[0] - x, o[1] - y); if (d < bd) { bd = d; best = n; } } if (best) return best.id;
    if (S.f) { const n = small([...G.nodes.values()].filter(n => n.level === 2 && inside(n, p))) || [...G.nodes.values()].filter(n => n.level === 1 && inside(n, p))[0]; if (n && n.id !== focus && !S.path.includes(n)) return n.id; } return null;
  }

  /* ---------- 手 ---------- */
  let gone = false; function hands(el) {
    const P = new Map(); let aim = '', start = null, moved = 0, t0 = 0, pd = 0, pm = null, lt = 0, was = 0, took = -1e9, tap = null; const at = e => { const r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    el.addEventListener('pointerdown', e => { if (e.button || !P.size && performance.now() - took < 380) return; const p = at(e); try { el.setPointerCapture(e.pointerId); } catch { } P.set(e.pointerId, p); held = P.size; if (P.size === 1) { start = p; moved = 0; gone = false; aim = pick(...p); t0 = performance.now(); was = fly || hypot(...vel) > 40 ? 1 : 0; } fly = null; vel = [0, 0]; spin = 0; API.touched = true; if (P.size === 2) { const [a, b] = [...P.values()]; pd = hypot(a[0] - b[0], a[1] - b[1]); pm = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; moved = 99; gone = true; } lt = e.timeStamp; dirty = true; });
    el.addEventListener('pointermove', e => {
      if (!P.has(e.pointerId)) { if (e.pointerType === 'mouse') { if (spin) { spin = 0; dirty = true; } const id = pick(...at(e)) || ''; if (id !== hot) { hot = id; el.style.cursor = id ? 'pointer' : 'grab'; dirty = true; opt.hover && opt.hover(id); } } return; }
      const p = at(e), o = P.get(e.pointerId); P.set(e.pointerId, p); if (P.size === 1) { moved += hypot(p[0] - o[0], p[1] - o[1]); if (moved > 7) { gone = true; shift(p[0] - o[0], p[1] - o[1]); const d = max(4, e.timeStamp - lt) / 1000, f = .35; vel = [mix(vel[0], (p[0] - o[0]) / d, f), mix(vel[1], (p[1] - o[1]) / d, f)]; } } else if (P.size === 2) { const [a, b] = [...P.values()], d = hypot(a[0] - b[0], a[1] - b[1]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; zoomAt(d / max(20, pd), ...m); shift(m[0] - pm[0], m[1] - pm[1]); pd = d; pm = m; } lt = e.timeStamp; dirty = true;
    });
    const end = e => { if (!P.has(e.pointerId)) return; P.delete(e.pointerId); held = P.size; if (P.size === 1) { pm = null; vel = [0, 0]; return; } if (P.size) return; if (e.type === 'pointercancel') { vel = [0, 0]; return settle(); } if (moved <= 7 && performance.now() - t0 < 600) { if (was) return; const id = aim, now = performance.now(); if (id && id !== focus) { took = now; tap = null; opt.pick && opt.pick(id); return; } /* 空地方连点两下：放大 */ if (tap && now - tap[2] < 340 && hypot(tap[0] - start[0], tap[1] - start[1]) < 30) { tap = null; nudge(2.4, ...start); } else tap = [...start, now]; return; } if (e.timeStamp - lt > 60) vel = [0, 0]; if (hypot(...vel) < 60) { vel = [0, 0]; settle(); } dirty = true; };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end); el.addEventListener('pointerleave', () => { if (hot && !P.size) { hot = ''; dirty = true; opt.hover && opt.hover(''); } });
    let wt; el.addEventListener('wheel', e => { e.preventDefault(); fly = null; spin = 0; API.touched = true; zoomAt(exp(-clamp(e.deltaY * (e.deltaMode ? 20 : 1), -160, 160) * (e.ctrlKey ? .012 : .0024)), ...at(e)); clearTimeout(wt); wt = setTimeout(settle, 220); }, { passive: false });
    el.addEventListener('keydown', e => { const m = { ArrowLeft: [70, 0], ArrowRight: [-70, 0], ArrowUp: [0, 70], ArrowDown: [0, -70] }[e.key]; if (m) { e.preventDefault(); fly = null; spin = 0; shift(...m); dirty = true; clearTimeout(wt); wt = setTimeout(settle, 500); } else if (e.key === '+' || e.key === '=') { e.preventDefault(); spin = 0; focus ? nudge(1.9, V.x, V.y) : toward(1.9); } else if (e.key === '-') { e.preventDefault(); spin = 0; nudge(1 / 1.9, V.x, V.y); } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const id = pick(V.x, V.y); if (id && id !== focus) opt.pick && opt.pick(id); } });
  }

  /* ---------- 对外 ---------- */
  function size() { const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; const q = min(devicePixelRatio || 1, opt.dpr || 2.5), was = V.w; V.w = w; V.h = h; V.q = q; for (const x of [cv, off]) if (x.width !== round(w * q) || x.height !== round(h * q)) { x.width = round(w * q); x.height = round(h * q); } if (gv) { const g = min(q, 1.5); gv.width = round(w * g); gv.height = round(h * g); } const r = room(); V.x = r.x; V.y = r.y; for (const n of G.nodes.values()) n.fR = 0; dirty = true; return was !== w; }
  function init(el, o) { cv = el; cx = cv.getContext('2d'); off = document.createElement('canvas'); ox = off.getContext('2d'); opt = o; if (o.gl) { gv = o.gl; glInit(); gv.addEventListener('webglcontextlost', e => e.preventDefault()); gv.addEventListener('webglcontextrestored', () => { glInit(); dirty = true; }); } if (o.calm) calmly = o.calm; if (o.fonts) fonts = o.fonts; if (!o.still) hands(cv); size(); const w = world(); V.R = w.R; }
  /* 城市叫什么：外文页用数据里带的英文、法文名；没带就查字典；再没有就不写，别把中文摆出来 */
  const LAT = window.YU && !YU.zh, town = (zh, en, fr) => { if (!LAT) return zh; const s = (YU.lang === 'fr' ? fr || en : en || fr) || YU.T(zh); return YU.HAN.test(s) ? '' : s; };
  /* 底图：{ q, land: { '格子名': [线…] }, lakes, rivers: [[级别, 线]…], borders, cities: [[中文, 经, 纬, 级别, 英文, 法文]…]，后两样可以没有 } */
  function base(d, fine) { const q = d.q; for (const k in d.land || {}) (fine ? G.fine : G.land).set(k, lines(d.land[k], q)); /* 隔壁国家的那份里也有的河和湖，只收一次，不然描两遍就深了 */ const fresh = s => !G.had.has(s) && G.had.add(s); if (d.lakes) G.lakes.push(...lines(d.lakes.filter(fresh), q)); if (d.rivers) G.rivers.push(...d.rivers.filter(r => fresh(r[1])).map(([r, s]) => Object.assign(line(s, q), { rank: r }))); if (d.borders) G.borders.push(...lines(d.borders, q)); if (d.cities) G.cities.push(...d.cities.map(([zh, lo, la, rank, en, fr]) => ({ zh: town(zh, en, fr), c: vec(lo, la), rank })).filter(t => t.zh)); dirty = true; }
  /* 产区：[{ id, parent, level, zh, lon, lat, km, count, fit }]，形状另外给 */
  function nodes(a) { for (const n of a) { const o = { ...n, c: vec(n.lon, n.lat), r: (n.km || 20) / 6371, size: (n.km || 20) ** 2, g: null }; G.nodes.set(n.id, o); if (!G.kids.has(n.parent)) G.kids.set(n.parent, []); const k = G.kids.get(n.parent); o.nth = k.length; k.push(o); } dirty = true; }
  function shapes(d) { /* “=上一级”：铺满整个大区的，跟上一级一个轮廓 */ const ids = Object.keys(d.shapes), eq = id => String(d.shapes[id][0])[0] === '='; for (const id of [...ids.filter(i => !eq(i)), ...ids.filter(eq)]) { const n = G.nodes.get(id); if (!n) continue; n.all = eq(id); n.g = n.all ? (G.nodes.get(d.shapes[id][0].slice(1)) || {}).g || null : lines(d.shapes[id], d.q); if (!n.g) continue; n.rough = !!(d.rough && d.rough.includes(id)); let r = 0; for (const g of n.g) r = max(r, acos(clamp(dot(g.c, n.c), -1, 1)) + g.r); n.r = r; let s = 0; for (const g of n.g) s += (g.r * 6371) ** 2; n.size = s; n.fR = 0; n.of = ''; } for (const n of G.nodes.values()) n.cap = undefined; dirty = true; }
  function relief(url, box) { const t = { url, box, img: null, tex: null }; reliefs.push(t); if (!box) reliefGet(t); } /* 放大用的那几块，等看到那一带再取 */
  function reliefGet(t) { if (t.ask || !gl) return; t.ask = 1; const url = t.url; fetch(url).then(r => r.ok ? r.blob() : Promise.reject(r.status)).then(b => createImageBitmap(b)).then(i => { t.img = i; dirty = true; }).catch(e => console.warn('起伏图没载到', url, e)); }
  function tick(t) { const dt = clamp((t - lastT) / 1000, 0, .05); lastT = t; step(dt); const b = !!(fly || held || spin || hypot(...vel) > 4); if (wasB && !b) dirty = true; wasB = b; if (!dirty) return false; dirty = false; draw(); return true; } let wasB = false;
  /* 介绍页里的小地图：借用同一套画法，画在另一张画布上，画完把东西都放回原处 */
  function mini(el, id, geo) {
    const n = G.nodes.get(id), w = el.clientWidth, h = el.clientHeight; if (!n || !w || !h) return; const keep = [cv, cx, off, ox, gl, opt, focus, pinAt, hot, shade, hits, { ...V }], q = min(devicePixelRatio || 1, 2); el.width = round(w * q); el.height = round(h * q);
    try { cv = el; cx = el.getContext('2d'); off = document.createElement('canvas'); off.width = el.width; off.height = el.height; ox = off.getContext('2d'); gl = null; opt = { top: 0, bottom: 0 }; hot = ''; shade = null; focus = id; Object.assign(V, { w, h, q, x: w / 2, y: h / 2 }); const p = G.nodes.get(n.parent), t = fit(n.level > 2 && p ? p : n.level === 2 && p ? p : n, n.level > 2 ? .96 : .92); Object.assign(V, { lon: t.lon, lat: t.lat, R: t.R }); pinAt = geo ? vec(geo[1], geo[0]) : null; draw(); }
    finally { const v = keep.pop(); [cv, cx, off, ox, gl, opt, focus, pinAt, hot, shade, hits] = keep; Object.assign(V, v); V.k = V.R * D; Object.assign(B, basis()); for (const m of G.nodes.values()) m.fR = 0; dirty = true; }
  }
  const API = { touched: false, mini, init, base, nodes, shapes, relief, size, tick, draw, vec, geoOf, place: (lo, la) => place(vec(lo, la)), G, V, LOOK, line, fit, world, basis,
    focus(id, now) { focus = id && G.nodes.has(id) ? id : ''; spin = 0; const n = G.nodes.get(focus); const t = n ? fit(n, (G.kids.get(n.id) || []).length ? 1 : .62) : { ...world(), lon: V.lon }; base_ = t.R; goTo(t, now); dirty = true; }, /* 现在是不是没看见整个地球 */ get away() { return !!focus || V.R > world().R * 1.12; }, set at(id) { focus = id; dirty = true; }, get at() { return focus; },
    look(o) { goTo({ lon: o.lon, lat: o.lat, R: o.R }, o.now); }, zoom(k) { spin = 0; k > 1 && !focus ? toward(k) : nudge(k, V.x, V.y); }, settle, shade(f) { shade = f; dirty = true; }, spin(v) { spin = v; dirty = true; }, pin(lo, la) { pinAt = lo === undefined ? null : vec(lo, la); dirty = true; }, wake() { dirty = true; }, get busy() { return !!(fly || held || spin || hypot(...vel) > 4); }, opts(o) { Object.assign(opt, o); size(); }, get flying() { return !!fly; }, get hits() { return hits; } }; return API;
})();

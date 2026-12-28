/* P2.1 取景认新排法（不改外观）：layNow() 暂时一律返回 '' */
const A = 'js/app.js';
export default [
  [A, `  const narrow = () => W < 560 || W / H < 1.2, ease = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
`, `  const narrow = () => W < 560 || W / H < 1.2, ease = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  /* 吧台用哪套排法：'p' 手机骨架，'d' 电脑，'' 老排法。脚本说了算，写在 <html data-lay> 上给样式用。地址带 ?old 就整站用老排法 */
  const TRI = !/[?&]old\\b/.test(location.search); // 改成 const TRI = false; 就是彻底关掉新排法
  const root = document.documentElement;
  const layNow = () => '';
`],
  [A, `E.resize(W, H, base() * LV[level]); dirty = geo.dirty = true; }`, `E.resize(W, H, base() * LV[level]); dirty = geo.dirty = true; root.dataset.lay = layNow(); }`],
  [A, `for (const i of ['info', 'panel', 'free', 'result', 'hero', 'bar']) ro.observe($(i)); }`, `for (const i of ['info', 'panel', 'free', 'result', 'hero', 'bar', 'fB', 'pB']) { const e = $(i); e && ro.observe(e); }
    /* 一个看不见的字，大小跟着正文走：人在吧台里把字调大时，新排法里别的块高度是写死的，不会动，靠它来触发重量。
       放一个真的字，不写 1em：有的手机是在画的时候把字放大，1em 不跟着变 */
    const z = document.createElement('i'); z.textContent = '口'; z.style.cssText = 'position:absolute;left:0;top:0;white-space:nowrap;visibility:hidden;pointer-events:none'; $('bar').append(z); ro.observe(z); }`],
  [A, `paddingTop) - 6) || 0; }
    const full =`, `paddingTop) - 6) || 0; measure(res); }
    const full =`],
  [A, `  function compose(g, snap) {
`, `  /* 新排法的几条线：两边多宽、杯底在哪、杯子最宽多少。只跟屏幕有关，重量的时候算一次 */
  function measure(res) {
    const lay = mode === 'home' || res ? '' : root.dataset.lay; geo.L = null; if (!lay) return;
    if (lay === 'p') {
      const free = !$('free').hidden, rail = W < 360 ? 56 : W >= 600 ? 104 : clamp(Math.round(W * .165), 60, 72), gap = W - 2 * rail, yb = $(free ? 'fB' : 'pB').getBoundingClientRect().top;
      geo.L = { xl: rail, xr: W - rail, yb, bottom: yb - (geo.bar >= 700 ? 56 : 44), lim: free ? gap / (1.10 + .52 * clamp((gap - 300) / 200, 0, 1)) : Math.min(W / 1.62, W - 148), cap: (W < 760 ? 158 : 176) + geo.sat };
    } else {
      const xl = 64 + Math.round(clamp(W * .236, 248, 340)), xr = W - 64 - Math.round(clamp(W * .208, 228, 300));
      geo.L = { xl, xr, bottom: geo.bar * .93, cap: 84 + geo.sat, lim: 2 * Math.min(W / 2 - xl, xr - W / 2) / 1.25 };
    }
  }
  function compose(g, snap) {
`],
  [A, `      if (wide) { bottom = full * .93; const c = (geo.right + W) / 2; cx = 2 * c / W - 1; } else bottom = full - geo.h - (H < 700 ? 16 : 26);
      hv = Math.max((shaking ? wide ? 18.5 : 21.5 : g.H + up) * H / Math.max(120, bottom - top), wide ? 19.5 : 0);
    }
    const room = mode === 'home' ? (wide ? W * .34 : W) : wide ? (W - geo.right) : W; hv = Math.max(hv, g.rmax * 2 * (mode === 'home' ? 1.5 : 1.62) * H / room);
`, `      const L = geo.L, fit = (q, sh) => { let h = Math.max((sh ? wide ? 18.5 : 21.5 : q.H + up) * H / Math.max(120, bottom - top), wide ? 19.5 : 0); if (L) h = Math.max(h, L.cap ? (sh ? 17.64 : q.H) * H / Math.max(120, bottom - L.cap) : 0, q.rmax * 2 * H / L.lim); return h; };
      if (L) bottom = L.bottom; else if (wide) { bottom = full * .93; const c = (geo.right + W) / 2; cx = 2 * c / W - 1; } else bottom = full - geo.h - (H < 700 ? 16 : 26);
      hv = fit(g, shaking); if (L && L.rim === undefined) edges(L, bottom, fit(E.G.rocks, false));
    }
    const room = mode === 'home' ? (wide ? W * .34 : W) : wide ? (W - geo.right) : W; if (mode === 'home' || !geo.L) hv = Math.max(hv, g.rmax * 2 * (mode === 'home' ? 1.5 : 1.62) * H / room);
`],
  [A, `  /* 新排法的几条线：两边多宽、杯底在哪、杯子最宽多少。只跟屏幕有关，重量的时候算一次 */
`, `  /* 古典杯在这块屏幕上的杯口线（两边的带子、栏的顶）和别的几条线，写成样式变量给样式用 */
  function edges(L, bottom, hr) {
    L.rim = bottom - E.G.rocks.H * H / hr; const s = $('bar').style, o = { xl: L.xl, xr: L.xr, rim: Math.round(L.rim), base: Math.round(bottom), tb: L.yb && L.yb - 8 - L.rim < 252 ? 44 : 48 };
    for (const k in o) s.setProperty('--' + k, o[k] + 'px');
  }
  /* 新排法的几条线：两边多宽、杯底在哪、杯子最宽多少。只跟屏幕有关，重量的时候算一次 */
`],
];

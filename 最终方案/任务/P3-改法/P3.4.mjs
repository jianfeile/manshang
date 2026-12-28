/* P3.4 显存两处修补：同屏瓶子上限可设，清晰酒标放回去就退掉 */
const A = "js/bottle.js";
const B = "js/app.js";
export default [
  [A, `const DEF = {}, LIVE = new Map(), N = 512;`,
    `const DEF = {}, LIVE = new Map(), HOT = new Map(), N = 512; let CAP = 56;`],
  [A, `if (LIVE.size > 56) free(LIVE.keys().next().value);`,
    `while (LIVE.size > CAP) free(LIVE.keys().next().value);`],
  [A, `if (!L) return; LIVE.delete(id);`,
    `if (!L) return; LIVE.delete(id); HOT.delete(id);`],
  [A, `function drop(id) { if (K) free(id); }`, { 后面加: [`/* 清晰酒标退回小图。只管从 labels/<id>.webp 载来的那一张（L.one）；制作模式现画的不动 */`,
    `function lower(id) { HOT.delete(id); const L = LIVE.get(id); if (!L) return; L.want = 0; if (L.hi !== 1 || !L.one) return; if (!K.gl().isContextLost()) K.gl().deleteTexture(L.one); L.one = null; L.tex = null; L.hi = 0; }`,
    `const hot = L => { HOT.delete(L.id); HOT.set(L.id, 1); while (HOT.size > 8) lower(HOT.keys().next().value); };`] }],
  [A, `if (!MP) return null; if (L.hi === 1) return L.tex;`,
    `if (!MP) return null; if (hi) L.want = 1; if (L.hi === 1) { if (hi && L.one) hot(L); return L.tex; }`],
  [A, `if (LIVE.get(L.id) !== L || !b) return;`,
    `if (LIVE.get(L.id) !== L || !b) return; if (!L.want) { L.hi = 0; b.close && b.close(); return; }`],
  [A, `L.one = t; L.hi = 1; b.close && b.close();`,
    `L.one = t; L.hi = 1; b.close && b.close(); hot(L);`],
  [A, `LIVE, lost() { LIVE.clear();`,
    `LIVE, lower, get cap() { return CAP; }, set cap(n) { CAP = clamp(Math.round(n) || 56, 56, 120); }, lost() { LIVE.clear(); HOT.clear();`],
  [B, `col = id => COLS.find(c => c.id === id);`,
    `col = id => COLS.find(c => c.id === id), fitLive = () => { const L = WALL.L; BOT.cap = L.cols * (Math.floor(H / L.ch) + 4); };`],
  [B, `u.draw(L, q);`,
    `u.draw(L, q); fitLive();`],
  [B, `near(v) { this.tools[0].hi = v; }`,
    `near(v) { this.tools[0].hi = v; if (!v) BOT.lower(g.id); }`],
  /* 自己写的配方能超过八样：只先备头八样，不然后备的会把头几样挤掉，拿起来时酒标先糊一下 */
  [B, `{ const q = [...new Set(d.items.map(i => i.id))], f = () =>`,
    `{ const q = [...new Set(d.items.map(i => i.id))].slice(0, 8), f = () =>`],
  [B, [`if (w !== was || !WALL.L.h) WALL.layout(); else WALL.peek.on && WALL.aim();`, `if (w !== was || !WALL.L.h) WALL.layout(); WALL.peek.on && WALL.aim();`],
    [`if (w !== was || !WALL.L.h) WALL.layout(); else WALL.peek.on && WALL.aim(); fitLive();`, `if (w !== was || !WALL.L.h) WALL.layout(); WALL.peek.on && WALL.aim(); fitLive();`]],
];

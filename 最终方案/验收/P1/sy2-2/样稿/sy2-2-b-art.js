/* sy2 组第 2 批重画的图案：sy2-peel（柠檬皮：左半外皮，右半白瓤）、sy2-dill（莳萝：从左到右由深到浅，最右一条是茎）。名字没变。 */
(() => {
  const A = ART;
  A.add('sy2-peel', 300, 1000, (c, w, h) => {
    const r = A.rnd(5), H = w / 2; A.fill(c, '#f4cb1b', 0, 0, H, h); A.fill(c, '#fbf6e4', H, 0, H, h);
    c.save(); c.beginPath(); c.rect(0, 0, H, h); c.clip();
    for (let i = 0; i < 130; i++) { const x = r() * H, y = r() * h, z = 14 + r() * 34, g = c.createRadialGradient(x, y, 0, x, y, z), q = r() > .5; g.addColorStop(0, q ? 'rgba(255,226,74,.30)' : 'rgba(226,168,8,.24)'); g.addColorStop(1, q ? 'rgba(255,226,74,0)' : 'rgba(226,168,8,0)'); c.fillStyle = g; c.fillRect(x - z, y - z, z * 2, z * 2); }
    /* 油胞：细密的小凹点，左上一点暗、右下一点亮 */
    for (let i = 0; i < 2600; i++) { const x = r() * H, y = r() * h, z = .8 + r() * .9; c.globalAlpha = .10 + r() * .16; A.circle(c, x, y, z, { col: '#b97f00' }); c.globalAlpha = .13; A.circle(c, x + .9, y + .9, z * .8, { col: '#fff3a8' }); }
    c.globalAlpha = 1; for (const [x, s] of [[0, 1], [H, -1]]) A.fill(c, A.grad(c, x, 0, x + s * 11, 0, [[0, '#fbf0b4'], [.35, 'rgba(250,226,110,.75)'], [1, 'rgba(244,203,27,0)']]), 0, 0, H, h); c.restore();
    c.save(); c.beginPath(); c.rect(H, 0, H, h); c.clip();
    for (let i = 0; i < 200; i++) { const x = H + r() * H, y = r() * h, z = 10 + r() * 26, g = c.createRadialGradient(x, y, 0, x, y, z), q = r(); const k = q > .62 ? '255,253,244' : q > .3 ? '246,234,184' : '238,226,192'; g.addColorStop(0, `rgba(${k},.34)`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - z, y - z, z * 2, z * 2); }
    for (let i = 0; i < 420; i++) { c.globalAlpha = .13; const x = H + r() * H, y = r() * h, a = r() * 6.3, l = 4 + r() * 9; A.line(c, x, y, x + Math.cos(a) * l, y + Math.sin(a) * l, 1.1, r() > .5 ? '#fffdf2' : '#d9c68e'); } c.globalAlpha = 1; c.restore();
  });
  A.add('sy2-dill', 256, 128, (c, w, h) => {
    A.fill(c, A.grad(c, 0, 0, w, 0, [[0, '#335f22'], [.25, '#4a7c2b'], [.5, '#659637'], [.74, '#8bb44b'], [.78, '#86a94c'], [1, '#a9c268']]), 0, 0, w, h);
    A.fill(c, A.grad(c, 0, 0, 0, h, [[0, 'rgba(24,52,14,.22)'], [.45, 'rgba(24,52,14,0)'], [1, 'rgba(214,226,120,.26)']]), 0, 0, w, h);
  });
})();

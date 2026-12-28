  /* ---------- 西施佳雅：象牙白的纸，正中一面蓝圆盘，一颗八个尖的金星 ---------- */
  TAG.zhen('w-sassicaia', {
    w: 9.4, y: [4.6, 13.8], glass: '#1f2c18', cap: { col: '#1a2140', mat: 'satin' }, foil: '#c9a24a', back: '#e9e4d6',
    draw(c, w, h, L, U) {
      const ink = '#1b2040', au = '#b48a34', x = w / 2, y = h * .5, R = 77; U.paper(c, w, h, '#f7f2e5', .5);
      /* 金框：外粗里细，四角凹进去 */
      fs(c, notch(11, 11, w - 22, h - 22, 11), 0, 2.1, lg(c, 0, 0, w, h, ...GOLDS)); fs(c, notch(16, 16, w - 32, h - 32, 9), 0, .7, au);
      U.t(c, 'SASSICAIA', x + 3, 65, 'cin', 41, { w: 500, tr: .15, col: ink, fit: w - 74 });
      U.t(c, L.vin, x, 90, 'gar', 21, { w: 600, tr: .1, col: ink });
      /* 圆盘 */
      c.save(); c.translate(x, y); c.beginPath(); c.arc(0, 0, R, 0, T2); c.fillStyle = lg(c, -R, -R, R, R, '#f5e2a4', '#b98d35', '#8a6420', '#d7b257', '#f2dc99'); c.fill(); c.beginPath(); c.arc(0, 0, R - 2.6, 0, T2); c.fillStyle = '#f7f2e5'; c.fill(); c.beginPath(); c.arc(0, 0, R - 4.6, 0, T2); c.fillStyle = lg(c, -R, -R, R, R, '#dcb95f', '#8a6420', '#e6cb80'); c.fill();
      const r0 = R - 6.6; c.beginPath(); c.arc(0, 0, r0, 0, T2); c.fillStyle = rg(c, -r0 * .25, -r0 * .3, 4, r0 * 1.15, '#2f58b4', '#1f439b', '#152f78'); c.fill();
      /* 盘底：一圈圈细放射线 */
      c.save(); c.beginPath(); c.arc(0, 0, r0, 0, T2); c.clip(); c.strokeStyle = '#8fb0ee'; for (let i = 0; i < 144; i++) { const a = i / 144 * T2; c.globalAlpha = i % 2 ? .16 : .30; c.lineWidth = .45; c.beginPath(); c.moveTo(cos(a) * 20, sin(a) * 20); c.lineTo(cos(a) * r0, sin(a) * r0); c.stroke(); } c.globalAlpha = .55; c.strokeStyle = '#0f2562'; c.lineWidth = 1; c.beginPath(); c.arc(0, 0, r0 - .5, 0, T2); c.stroke(); c.restore();
      /* 星：每个尖一条脊，两面一明一暗 */
      const tip = r0 - 1.5, val = r0 * .335, face = (a, s) => { const b = a + s * PI / 8, k = (s < 0 ? .8 : .14) + (s < 0 ? .16 : .1) * cos(a + s * PI / 2 + PI * .72), g = c.createLinearGradient(0, 0, cos(a) * tip, sin(a) * tip); const A = mix('#8a621c', '#fbe9b0', pow(k, .9)), B = mix('#b48434', '#fff3c9', pow(k, .8)); g.addColorStop(0, B); g.addColorStop(.45, A); g.addColorStop(1, B); c.beginPath(); c.moveTo(0, 0); c.lineTo(cos(b) * val, sin(b) * val); c.lineTo(cos(a) * tip, sin(a) * tip); c.closePath(); c.fillStyle = g; c.fill(); };
      c.save(); c.globalAlpha = .35; c.beginPath(); for (let i = 0; i < 16; i++) { const a = i * PI / 8 - PI / 2, r = i % 2 ? val : tip; c[i ? 'lineTo' : 'moveTo'](cos(a) * r + 1.3, sin(a) * r + 1.8); } c.closePath(); c.fillStyle = '#081640'; c.fill(); c.restore();
      for (let i = 0; i < 8; i++) { const a = i * PI / 4 - PI / 2; face(a, -1); face(a, 1); } c.strokeStyle = '#6f4d14'; c.lineWidth = .5; c.beginPath(); for (let i = 0; i < 16; i++) { const a = i * PI / 8 - PI / 2, r = i % 2 ? val : tip; c[i ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r); } c.closePath(); c.stroke(); c.globalAlpha = .5; c.lineWidth = .4; for (let i = 0; i < 16; i++) { const a = i * PI / 8 - PI / 2, r = i % 2 ? val : tip; c.beginPath(); c.moveTo(0, 0); c.lineTo(cos(a) * r, sin(a) * r); c.stroke(); } c.restore();
      U.t(c, 'BOLGHERI SASSICAIA', x, 288, 'cin', 15.5, { w: 600, tr: .15, col: ink }); U.t(c, 'DENOMINAZIONE DI ORIGINE CONTROLLATA', x, 302, 'gar', 9, { w: 600, tr: .17, col: ink });
      U.rule(c, x - 21, x + 21, 310, .7, au); U.t(c, 'TENUTA SAN GUIDO', x, 325.4, 'cin', 12.5, { w: 600, tr: .16, col: ink }); U.t(c, 'IMBOTTIGLIATO ALL’ORIGINE · BOLGHERI · ITALIA', x, 338.6, 'gar', 7.4, { w: 600, tr: .13, col: ink });
      U.t(c, '750 ml ℮', 32, 338.6, 'gar', 8, { w: 600, a: 'l', col: ink }); U.t(c, '14% vol', w - 32, 338.6, 'gar', 8, { w: 600, a: 'r', col: ink });
    },
    bawo: 7,
    shuo: '象牙白的底、上头一行 SASSICAIA、正中蓝圆盘托着八个尖的金星、外头一圈金框，有把握。年份摆在哪儿、金框四角的花样、深蓝的瓶帽，是猜的。登记文字里还提到十字，想不起在哪儿，没画。',
    src: [['美国商标登记 73635979（西施佳雅酒标）', 'https://www.trademarkelite.com/trademark/trademark-detail/73635979/SASSICAIA-TENUTA-SAN-GUIDO-BOLGHERI']],
  });

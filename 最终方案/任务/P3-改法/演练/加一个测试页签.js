/* 任务卡 P3.5 的“代码戊”：在内存里加一个指向 zt 的“测试”页签，放进 /ui 的一个 ev 里跑，不写任何文件 */
(() => { const $ = id => document.getElementById(id), b = document.createElement('button'), f = document.createElement('div'); b.id = 'tabT'; b.type = 'button'; b.textContent = '测试'; b.setAttribute('aria-pressed', 'false'); b.onclick = () => APP.setTab('T'); $('lTitle').append(b); f.id = 'forT'; f.hidden = true; $('forB').after(f);
  APP.packs.zt = ['dev/test/zt-data.js', 'dev/test/zt-b.js', 'js/labels-zt.js'];
  const body = g => { const z = BOT.size(g.id); return { tools: [{ bot: g.id, g, at: E.trs([0, 0, 0]) }], tint: BOT.tintOf(g.id, g), H: z.H, r: z.r, foot: z.foot, turn(a) { this.tools[0].at = E.trs([0, 0, 0], [0, a, 0]); }, near(v) { this.tools[0].hi = v; if (!v) BOT.lower(g.id); } }; };
  APP.cols.push({ id: 'T', btn: 'tabT', box: 'forT', tap: 'peek', need: 'zt', font: () => '鹦鹉螺', draw() { const l = window.ZT; $('lCount').textContent = l.length + ' 瓶'; $('none').hidden = true;
    $('grid').innerHTML = l.map((g, n) => `<li><button class="card" type="button" data-n="${n}" data-id="${g.id}"><h3>${g.zh}</h3><p class="en">${g.en}</p><p class="f">测试</p></button></li>`).join('');
    WALL.set(l.map(g => ({ key: 't:' + g.id, g, name: g.zh, sub: '测试', make: () => body(g), card: () => ({ zh: g.zh, en: g.en, by: '演练', line: '点开才加载的栏目', facts: '40 度' }), acts: () => ({ go: { text: '记一下', has: !!window.__go, run() { window.__go = (window.__go || 0) + 1; } }, rec: null }) })), { tall: true }); } });
  return 1; })()

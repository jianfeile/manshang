/* 吧台布局示意图用的叠加层。
   只在浏览器内存里运行：把现有面板藏起来、让杯子回到正中，再把新布局画在真实 3D 画面上面。
   不写任何网站文件。数字（栏宽、行高、字号）和《02-吧台布局评审与推荐稿》一致，改稿时两边一起改。 */
window.MK = (() => {
  /* 小图在哪张拼图的第几格。每张拼图 4 格，每格 120×300（取景高 36 厘米，瓶脚在格高 93.5% 处） */
  const TH = {
    gin: ['t1', 0], vodka: ['t1', 1], citron: ['t1', 2], rum: ['t1', 3],
    darkrum: ['t2', 0], amberrum: ['t2', 1], cachaca: ['t2', 2], tequila: ['t2', 3],
    bourbon: ['t3', 0], rye: ['t3', 1], scotch: ['t3', 2], islay: ['t3', 3],
    cognac: ['t4', 0], aquavit: ['t4', 1], mezcal: ['t4', 2], repo: ['t4', 3],
    triple: ['t5', 0], campari: ['t5', 1], svermouth: ['t5', 2], soda: ['t5', 3],
    lime: ['t6', 0], lemon: ['t6', 1], syrup: ['t6', 2], bitters: ['t6', 3],
  };
  const HAND = ['gin', 'vodka', 'rum', 'tequila', 'bourbon', 'campari', 'svermouth', 'triple', 'lemon', 'lime', 'syrup', 'soda'];
  const CATS = ['手边', '基酒', '利口酒', '葡萄酒和清酒', '苦精', '果汁', '糖浆', '气泡', '其他'];
  const $ = id => document.getElementById(id), zh = id => DATA.ING[id].zh, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* h：从格顶到瓶脚线的显示高度；w：显示宽度（从格子正中往两边裁） */
  const th = (id, h, w, st = '') => { const [s, i] = TH[id], k = h / 280.5, cw = 120 * k; return `<span class="mk-th" style="width:${w}px;height:${h}px;background-image:url(/dev/out/mk-th-${s}.jpg);background-size:${480 * k}px ${300 * k}px;background-position:${-(i * cw + (cw - w) / 2)}px 0;${st}"></span>`; };
  const geo = () => { const c = E.cups[0], k = innerWidth / E.gl.drawingBufferWidth, P = p => { const q = E.project(p); return [q[0] * k, q[1] * k]; }, x = c.pos[0], z = c.pos[1];
    return { W: innerWidth, H: innerHeight, rim: P([x, c.g.H, z])[1], base: P([x, 0, z])[1], L: P([x - c.g.rmax, c.g.H * .5, z])[0], R: P([x + c.g.rmax, c.g.H * .5, z])[0], cx: P([x, 0, z])[0], glass: c.g.id }; };

  const CSS = `
#mk,#mk2{position:absolute;inset:0;pointer-events:none;font:15px/1.5 var(--body);color:var(--ink)}
#mk2{z-index:5}
#mk *,#mk2 *{box-sizing:border-box}
.mk-th{display:block;background-repeat:no-repeat;mix-blend-mode:multiply}
.mk-abs{position:absolute}
.mk-soft{color:var(--soft)}.mk-mute{color:var(--mute)}.mk-acc{color:var(--acc)}
.mk-serif{font-family:var(--disp);font-weight:400}
.mk-num{font:italic 400 15px/1 var(--en);font-variant-numeric:lining-nums tabular-nums}
.mk-hr{height:1px;background:var(--line)}
/* 标题块：左上角，只看不按 */
.mk-title b{display:block;font:400 21px/1.35 var(--disp);text-wrap:balance}
.mk-title p{font-size:13px;line-height:1.55;color:var(--soft);margin-top:5px}
/* 手机左列：手边 / 备料 */
.mk-rail{position:absolute;width:64px;overflow:hidden}
.mk-cell{position:relative;padding:60px 0 8px;min-height:82px}
.mk-cell .mk-th{position:absolute;left:17px;top:0}
.mk-cell .mk-ft{position:absolute;left:10px;top:56px;width:40px;height:1px;background:var(--line)}
.mk-cell .mk-nm{display:block;text-align:center;font-size:12px;line-height:14px;color:var(--mute);white-space:nowrap}
.mk-cell .mk-nm.s{font-size:11px}
.mk-cell .mk-ml{position:absolute;left:43px;top:34px;color:var(--soft);font:italic 400 15px/1 var(--en)}
.mk-cell.on .mk-ft{height:2px;background:var(--acc)}
.mk-cell.on .mk-nm{color:var(--ink);font-weight:500}
.mk-cell.on .mk-th{left:23px}
.mk-cell.done>*{opacity:.42}
.mk-rail.g .mk-cell.on .mk-th{left:17px}
.mk-cell.txt{padding:10px 0 8px;min-height:0}.mk-cell.txt .mk-nm{font-size:13px;line-height:16px}.mk-cell.txt .mk-q{display:block;text-align:center;font-size:12px;line-height:16px;color:var(--mute)}
.mk-cell.txt .mk-ft{position:static;display:block;margin:6px auto 0}
/* 手机右列：工具 */
.mk-tools{position:absolute;right:0;width:64px}
.mk-tools span{display:flex;align-items:center;justify-content:center;height:44px;font-size:15px;color:var(--soft)}
.mk-tools i{display:block;width:20px;height:1px;background:var(--line);margin:4px auto}
/* 底行：三格 */
.mk-row{position:absolute;left:0;right:0;display:flex;align-items:center}
.mk-row .mk-side{width:74px;text-align:center;font-size:15px}
.mk-row .main{flex:1;min-height:56px;border-radius:28px;display:flex;align-items:center;justify-content:center;padding:0 10px}
.mk-row .main small{font-size:14px;font-weight:400;opacity:.82;margin-left:.5em;letter-spacing:0}
.mk-sub{color:var(--ink);text-decoration:underline;text-decoration-color:var(--line);text-decoration-thickness:1px;text-underline-offset:9px;white-space:nowrap}
.mk-fade{position:absolute;left:0;width:64px;height:34px;pointer-events:none}
/* 读数贴在杯壁目标刻度旁 */
.mk-read{position:absolute;color:var(--acc)}
.mk-read b{display:block;font:italic 400 34px/1 var(--en);font-variant-numeric:lining-nums tabular-nums}
.mk-read small{display:block;font:italic 400 15px/1.2 var(--en);color:var(--mute);margin-top:3px}
.mk-meter{position:absolute;height:2px;background:var(--line)}
.mk-meter i{position:absolute;inset:0;background:var(--acc);transform-origin:0 50%}
.mk-meter u{position:absolute;top:-4px;height:10px;width:1px;background:var(--ink);left:76.9%}
.mk-note{color:var(--acc);font:400 24px/1.1 var(--hand);display:flex;align-items:center;gap:6px}.mk-note span{max-width:4.2em;text-wrap:balance}.mk-note svg{flex:none;width:44px;margin-left:-8px}
/* 电脑两栏 */
.mk-col{position:absolute}
.mk-chips{display:flex;flex-wrap:wrap;margin:0 -11px}
.mk-chips span{min-height:44px;padding:0 11px;display:flex;align-items:center;color:var(--mute);font-size:15px}
.mk-chips span.on{color:var(--ink);font-weight:500;text-decoration:underline;text-decoration-color:var(--acc);text-decoration-thickness:2px;text-underline-offset:9px}
.mk-grid{display:grid;grid-template-columns:repeat(4,84px);row-gap:6px}
.mk-g{position:relative;height:122px}
.mk-g .mk-th{position:absolute;left:25px;top:0}
.mk-g .mk-ft{position:absolute;left:14px;top:80px;width:56px;height:1px;background:var(--line)}
.mk-g .mk-nm{position:absolute;left:0;right:0;top:86px;text-align:center;font-size:13px;line-height:17px;color:var(--mute)}
.mk-g.on .mk-ft{height:2px;background:var(--acc)}.mk-g.on .mk-nm{color:var(--ink);font-weight:500}
.mk-g .mk-ml{position:absolute;left:58px;top:56px;color:var(--soft);font:italic 400 15px/1 var(--en)}
.mk-t3{display:grid;grid-template-columns:repeat(3,1fr)}
.mk-t3 span{height:44px;display:flex;align-items:center;font-size:15px;color:var(--soft)}
.mk-list .mk-li{position:relative;height:52px;display:flex;align-items:center;border-bottom:1px solid var(--line);font-size:16px;color:var(--soft)}
.mk-list .mk-li .mk-th{margin-right:14px}
.mk-list .mk-li .mk-sp{width:22px;margin-right:14px}
.mk-list .mk-li .mk-q{margin-left:auto;font:italic 400 20px/1 var(--en);font-variant-numeric:lining-nums tabular-nums}
.mk-list .mk-li.done{opacity:.42}
.mk-list .mk-li.on{color:var(--ink);font-weight:500;border-bottom:2px solid var(--acc)}
.mk-big{font:italic 400 76px/1 var(--en);white-space:nowrap;font-variant-numeric:lining-nums tabular-nums}
.mk-big small{font-size:28px;color:var(--mute);margin-left:10px}
/* 手机酒架层 */
.mk-scrim{position:absolute;inset:0;background:rgb(40 40 38/.34)}
.mk-sheet{position:absolute;left:0;right:0;bottom:0;background:var(--white);border-radius:14px 14px 0 0;overflow:hidden}
.mk-sheet .mk-th{mix-blend-mode:normal}
.mk-cat span{display:flex;align-items:center;min-height:48px;padding:0 0 0 20px;font-size:15px;color:var(--mute);line-height:1.25}
.mk-cat span.on{color:var(--ink);font-weight:500}
.mk-cat em{font-style:normal}
.mk-cat span.on em{text-decoration:underline;text-decoration-color:var(--acc);text-decoration-thickness:2px;text-underline-offset:8px}
.mk-s3{display:grid;grid-template-columns:repeat(3,1fr)}
.mk-s{position:relative;height:150px}
.mk-s .mk-th{position:absolute;left:50%;margin-left:-19px;top:0}
.mk-s .mk-ft{position:absolute;left:8px;right:8px;top:96px;height:1px;background:var(--line)}
.mk-s .mk-nm{position:absolute;left:0;right:0;top:103px;text-align:center;font-size:13px;line-height:16px;color:var(--soft)}
.mk-s .mk-ab{position:absolute;left:0;right:0;top:121px;text-align:center;font-size:12px;color:var(--mute)}
.mk-s.on .mk-ft{height:2px;background:var(--acc)}.mk-s.on .mk-nm{color:var(--ink);font-weight:500}
`;

  /* 把现有面板藏起来，并让 compose() 按新布局给杯子留位置。
     手机：底下只留 reserve 高；电脑：左边不再占位，杯子回正中。 */
  function stage({ phone, reserve = 90, hideMark = false, hideNote = false, lift = 0 }) {
    let s = $('mkcss'); if (!s) { s = document.createElement('style'); s.id = 'mkcss'; document.head.appendChild(s); }
    const hide = 'opacity:0!important;pointer-events:none!important;overflow:hidden!important;';
    s.textContent = CSS + (phone ? `#free,#panel{${hide}height:${reserve}px!important;min-height:0!important;padding-top:0!important;padding-bottom:0!important}` : `#free,#panel{${hide}left:0!important;width:0!important;min-width:0!important;padding:0!important;margin:0!important}`) + '#toast{opacity:0!important}' + (hideMark ? '#mark b{opacity:0!important}' : '') + (hideNote ? '#note{opacity:0!important}' : '') + (lift ? `#bar header{padding-top:${6 + lift}px!important;transform:translateY(-${lift}px)}` : '');
    return 1;
  }
  /* 叠加层挂在 body 下、不建层叠上下文：这样小图的白底能和后面的 WebGL 画布（#gl）做 multiply 融掉。
     放进 #bar（fixed + z-index）里就混不到画布了，会露出白方块。 */
  const root = () => { for (const i of ['mk', 'mk2']) { const m = $(i); if (m) m.remove(); } const m = document.createElement('div'); m.id = 'mk'; document.body.appendChild(m); return m; };
  /* 名字超过 4 个字时在品类词前折行：波本｜威士忌 */
  const SUF = ['威士忌', '伏特加', '白兰地', '利口酒', '龙舌兰', '味美思', '朗姆', '金酒', '雪莉', '糖浆', '苦精', '汽水', '苏打水'];
  const nm = id => { const z = zh(id); if (z.length <= 4) return `<span class="mk-nm">${esc(z)}</span>`; if (z.length === 5) return `<span class="mk-nm s">${esc(z)}</span>`; const f = SUF.find(x => z.endsWith(x) && z.length > x.length); return `<span class="mk-nm">${f ? esc(z.slice(0, -f.length)) + '<br>' + esc(f) : esc(z)}</span>`; };
  const parts = () => { const o = {}; try { const c = E.cups[0]; for (const [k, v] of Object.entries(c.liq.parts)) if (v > .4) o[k] = Math.round(v); } catch { } return o; };

  /* ---------- 手机 · 自由调 ---------- */
  function phoneFree({ sel = 'svermouth', scroll = 0, dim = false, hand = HAND } = {}) {
    const g = geo(), m = root(), ml = parts(), W = g.W, H = g.H, rowTop = H - 16 - 56, st = $('fStat'), b = st.querySelector('b'), p = st.querySelector('p');
    const o = dim ? 'opacity:.35;' : '';
    const cells = hand.map(id => `<div class="mk-cell${id === sel ? ' on' : ''}">${th(id, 56, 29, o && 'opacity:.35')}<i class="mk-ft"></i>${nm(id)}${ml[id] ? `<span class="mk-ml">${ml[id]}</span>` : ''}</div>`).join('');
    const railTop = 168, railBot = rowTop - 8;
    m.innerHTML = `
<div class="mk-abs mk-title" style="left:24px;top:72px;max-width:56%"><b>${esc(b ? b.textContent : '选一瓶，按住倒')}</b><p>${p ? p.innerHTML : ''}</p></div>
<div class="mk-rail" style="left:0;top:${railTop}px;height:${railBot - railTop}px;${dim ? '' : ''}"><div style="margin-top:${-scroll}px;${dim ? '' : ''}">${cells}</div></div>
<div class="mk-tools" style="top:${railBot - 6 * 44 - 9}px;${o}"><span>换杯</span><span>撤回</span><span>倒掉</span><i></i><span>加冰</span><span>搅</span><span>摇</span></div>
<div class="mk-row" style="top:${rowTop}px;height:56px"><span class="mk-side" style="${o}"><span class="mk-sub">酒架</span></span><span class="main${dim ? ' down' : ''}">按住倒<small>${esc(zh(sel))}</small></span><span class="mk-side" style="${o}"><span class="mk-sub">调好了</span></span></div>`;
    if (dim) for (const e of m.querySelectorAll('.mk-cell .mk-ft,.mk-cell .mk-nm,.mk-cell .mk-ml')) e.style.opacity = .35;
    fade(m.querySelector('.mk-rail'), scroll ? 26 : 0, 30);
    return { geo: g, railTop, railBot, toolsTop: railBot - 273, rowTop, ml };
  }

  function fade(rail, top, bot) { const R = rail.getBoundingClientRect(); for (const e of rail.querySelectorAll('.mk-th,.mk-ft,.mk-nm,.mk-ml,.mk-q')) { const r = e.getBoundingClientRect(), g = `linear-gradient(to bottom,transparent 0,#000 ${top}px,#000 ${R.height - bot}px,transparent ${R.height}px)`; e.style.webkitMaskImage = e.style.maskImage = g; e.style.webkitMaskSize = e.style.maskSize = `100% ${R.height}px`; e.style.webkitMaskPosition = e.style.maskPosition = `0 ${R.top - r.top}px`; e.style.webkitMaskRepeat = e.style.maskRepeat = 'no-repeat'; } }
  /* ---------- 手机 · 酒架层（全部 145 样） ---------- */
  function phoneSheet({ sel = 'svermouth', cat = '基酒' } = {}) {
    const r = phoneFree({ sel }), m = document.createElement('div'), H = innerHeight, h = Math.round(H * .86), ids = Object.keys(DATA.ING).filter(i => DATA.ING[i].cat === cat), n = c => c === '手边' ? 12 : Object.values(DATA.ING).filter(i => i.cat === c).length;
    const cell = id => `<div class="mk-s${id === sel ? ' on' : ''}">${TH[id] ? th(id, 92, 38) : ''}<i class="mk-ft"></i><span class="mk-nm">${esc(zh(id))}</span><span class="mk-ab">${DATA.ING[id].abv ? DATA.ING[id].abv + ' 度' : ''}</span></div>`;
    const d = document.createElement('div'); d.innerHTML = `<div class="mk-scrim"></div><div class="mk-sheet" style="height:${h}px">
<div style="height:56px;display:flex;align-items:center;padding:0 20px;border-bottom:1px solid var(--line)"><span class="mk-serif" style="font-size:20px">酒架</span><span class="mk-mute" style="font-size:13px;margin-left:10px">全部 ${Object.keys(DATA.ING).length} 样</span><span class="mk-sub" style="margin-left:auto;font-size:15px">收起</span></div>
<div style="display:flex;height:${h - 56}px"><div class="mk-cat" style="width:92px;border-right:1px solid var(--line);padding-top:6px">${CATS.map(c => `<span class="${c === cat ? 'on' : ''}"><em>${c === '葡萄酒和清酒' ? '葡萄酒<br>和清酒' : c}</em></span>`).join('')}</div>
<div style="flex:1;padding:0 8px;overflow:hidden"><div class="mk-mute" style="font-size:12px;height:38px;display:flex;align-items:center;padding-left:8px">${cat}　${n(cat)} 样</div><div class="mk-s3">${ids.slice(0, 15).map(cell).join('')}</div></div></div></div>`;
    m.id = 'mk2'; while (d.firstChild) m.appendChild(d.firstChild); $('bar').appendChild(m); return r;
  }

  /* ---------- 手机 · 按配方 ---------- */
  function phoneGuide({ list, cur = 2 } = {}) {
    const g = geo(), m = root(), W = g.W, H = g.H, rowTop = H - 16 - 56, railTop = 196, railBot = rowTop - 8;
    const cells = list.map((x, i) => x.id ? `<div class="mk-cell${i === cur ? ' on' : i < cur ? ' done' : ''}">${th(x.id, 56, 29)}<i class="mk-ft"></i>${nm(x.id)}<span class="mk-ml">${x.q}</span></div>` : `<div class="mk-cell txt${i === cur ? ' on' : i < cur ? ' done' : ''}"><span class="mk-nm">${esc(x.zh)}</span><span class="mk-q">${esc(x.q || '')}</span><i class="mk-ft" style="width:40px;height:1px;background:var(--line)"></i></div>`).join('');
    m.innerHTML = `
<div class="mk-abs mk-title" style="left:24px;top:84px;max-width:56%"><div class="mk-acc" style="font-size:13px" id="mkStep"></div><b style="font-size:28px;line-height:1.3" id="mkTitle"></b><p style="font-size:14px;margin-top:4px" id="mkHint"></p></div>
<div class="mk-rail g" style="left:0;top:${railTop}px;height:${railBot - railTop}px">${cells}</div>
<div class="mk-read" id="mkRead"><b></b><small></small></div>
<div class="mk-meter" id="mkMeter" style="left:74px;right:74px;top:${rowTop - 12}px"><i></i><u></u></div>
<div class="mk-row" style="top:${rowTop}px;height:56px"><span class="mk-side"><span class="mk-sub" id="mkAuto"></span></span><span class="main down" id="mkHold"></span><span class="mk-side"><span class="mk-sub" id="mkSkip"></span></span></div>`;
    live(); return { geo: g, railTop, railBot, rowTop };
  }
  /* 文字、读数、进度每一帧都从真实界面抄过来，截图时数字和酒面对得上 */
  let raf = 0; function live() {
    cancelAnimationFrame(raf); const f = () => { raf = requestAnimationFrame(f); const t = (a, b) => { const x = $(a), y = $(b); if (x && y && x.textContent !== y.textContent) x.textContent = y.textContent; };
      t('mkStep', 'sStep'); t('mkTitle', 'sTitle'); t('mkHint', 'sHint'); t('mkAuto', 'auto'); t('mkHold', 'hold'); t('mkSkip', 'skip');
      const rd = $('mkRead') || $('mkBig'), sr = $('sRead'); if (rd && sr) { const s = sr.textContent.replace(/\s+/g, ' ').trim(), k = s.match(/^([\d.]+)\s*\/?\s*(.*)$/); if (rd.id === 'mkRead') { rd.children[0].textContent = k ? k[1] : s; rd.children[1].textContent = k ? '/' + k[2].replace(/^\//, '') : ''; const mk = $('mark').getBoundingClientRect(), on = $('mark').classList.contains('on'); rd.style.left = (mk.left + 22) + 'px'; rd.style.top = (mk.top - 16) + 'px'; rd.style.opacity = on ? 1 : 0; } else rd.innerHTML = k ? `${k[1]}<small>/${esc(k[2].replace(/^\//, ''))}</small>` : esc(s); }
      const me = $('mkMeter'), mi = $('meter'); if (me && mi) { me.firstElementChild.style.transform = getComputedStyle(mi.firstElementChild).transform; me.lastElementChild.style.display = mi.children[1].hidden ? 'none' : ''; } };
    f();
  }

  /* ---------- 电脑 · 自由调 ---------- */
  function deskFree({ sel = 'svermouth', cat = '手边', hand = HAND } = {}) {
    const g = geo(), m = root(), ml = parts(), W = g.W, H = g.H, i = DATA.ING[sel], tot = Object.values(ml).reduce((a, b) => a + b, 0), st = $('fStat'), b = st.querySelector('b'), sp = st.querySelector('p span');
    const cell = id => `<div class="mk-g${id === sel ? ' on' : ''}">${th(id, 80, 34)}<i class="mk-ft"></i><span class="mk-nm">${esc(zh(id))}</span>${ml[id] ? `<span class="mk-ml">${ml[id]}</span>` : ''}</div>`;
    const colH = 318, top = Math.round(g.base - colH);
    m.innerHTML = `
<div class="mk-col" style="left:64px;top:104px;width:336px">
  <div class="mk-title"><b style="font-size:30px;line-height:1.3">${esc(b ? b.textContent : '选一瓶，按住倒')}</b><p style="font-size:15px;margin-top:8px">${esc(i.zh)}${i.abv ? `，${i.abv} 度` : ''}。家里没有的话：${esc(i.sub || '')}</p></div>
  <div class="mk-hr" style="margin-top:18px"></div>
  <div class="mk-chips" style="margin-top:4px">${CATS.map(c => `<span class="${c === cat ? 'on' : ''}">${c}</span>`).join('')}</div>
  <div class="mk-hr" style="margin-bottom:22px"></div>
  <div class="mk-grid">${hand.map(cell).join('')}</div>
</div>
<div class="mk-col" style="right:64px;top:${top}px;width:300px;height:${colH}px">
  <div class="mk-big" style="font-size:56px">${ml[sel] || 0}<small style="font:400 16px/1 var(--body);margin-left:10px">ml　${esc(i.zh)}</small></div>
  <p class="mk-soft" style="font-size:14px;margin:12px 0 0">杯里共 ${tot} ml${sp ? '，' + esc(sp.textContent) : ''}</p>
  <p class="mk-mute" style="font-size:14px;margin:2px 0 16px">${Object.entries(ml).map(([k, v]) => `${esc(zh(k))} ${v}`).join('　')}</p>
  <div class="mk-hr"></div>
  <div class="mk-t3" style="margin:4px 0"><span>加冰</span><span>搅</span><span>摇</span><span>换杯</span><span>撤回</span><span>倒掉</span></div>
  <div class="mk-hr"></div>
  <div style="display:flex;align-items:center;gap:32px;margin-top:20px"><span class="main" style="display:flex;align-items:center;min-height:54px;padding:0 36px">按住倒</span><span class="mk-sub">调好了</span></div>
  <p class="mk-mute" style="font-size:13px;margin:10px 0 0">按住画面任意处或空格键也行</p>
</div>`;
    return { geo: g, rightTop: top, ml };
  }

  /* ---------- 电脑 · 按配方 ---------- */
  function deskGuide({ list, cur = 2 } = {}) {
    const g = geo(), m = root(), colH = 262, top = Math.round(g.base - colH);
    const li = (x, i) => `<div class="mk-li${i === cur ? ' on' : i < cur ? ' done' : ''}">${x.id ? th(x.id, 44, 22) : '<span class="mk-sp"></span>'}<span>${esc(x.id ? zh(x.id) : x.zh)}</span><span class="mk-q">${esc(x.q || '')}</span></div>`;
    m.innerHTML = `
<div class="mk-col" style="left:64px;top:118px;width:336px">
  <div class="mk-acc" style="font-size:15px;margin-bottom:10px" id="mkStep"></div>
  <div class="mk-serif" style="font-size:60px;line-height:1.2;margin-left:-.03em" id="mkTitle"></div>
  <div class="mk-hr" style="margin-top:30px"></div>
  <div class="mk-list">${list.map(li).join('')}</div>
</div>
<div class="mk-col" style="right:64px;top:${top}px;width:300px;height:${colH}px">
  <div class="mk-big" id="mkBig"></div>
  <div class="mk-meter" id="mkMeter" style="position:relative;margin-top:18px"><i></i><u></u></div>
  <p class="mk-soft" style="font-size:16px;line-height:1.8;margin:16px 0 0;min-height:58px" id="mkHint"></p>
  <div style="display:flex;align-items:center;gap:28px;margin-top:14px"><span class="main down" style="display:flex;align-items:center;min-height:54px;padding:0 36px" id="mkHold"></span><span class="mk-sub" id="mkAuto"></span><span class="mk-sub" id="mkSkip"></span></div>
</div>`;
    const n = $('note'), d = document.createElement('div'); d.className = 'mk-note'; d.innerHTML = n.innerHTML; d.style.cssText = `position:absolute;right:${Math.round(g.W - g.L - 6)}px;bottom:${Math.round(g.H - g.rim + 14)}px`; m.appendChild(d);
    live(); return { geo: g, rightTop: top };
  }
  /* ---------- 量尺寸：杯子、酒瓶在屏幕上的位置，核对推荐稿的几条间距 ---------- */
  const hull = P => { P = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = []; for (const p of P) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); } for (const p of P.slice().reverse()) { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); } return lo.slice(0, -1).concat(up.slice(0, -1)); };
  /* 凸多边形裁进一个矩形，返回裁剩的外接框（没有交集返回 null） */
  const clipBox = (poly, x0, y0, x1, y1) => { let P = poly; const cut = (P, f, ix) => { const o = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], fa = f(a), fb = f(b); if (fa >= 0) o.push(a); if ((fa >= 0) !== (fb >= 0)) o.push(ix(a, b)); } return o; };
    const X = v => (a, b) => { const t = (v - a[0]) / (b[0] - a[0]); return [v, a[1] + t * (b[1] - a[1])]; }, Y = v => (a, b) => { const t = (v - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), v]; };
    P = cut(P, p => p[0] - x0, X(x0)); if (P.length) P = cut(P, p => x1 - p[0], X(x1)); if (P.length) P = cut(P, p => p[1] - y0, Y(y0)); if (P.length) P = cut(P, p => y1 - p[1], Y(y1)); if (P.length < 3) return null;
    return [Math.min(...P.map(p => p[0])), Math.min(...P.map(p => p[1])), Math.max(...P.map(p => p[0])), Math.max(...P.map(p => p[1]))].map(Math.round); };
  function measure(tag, { colL = 336, colR = 300, colH = 318, titleB = 152, titleW = .56 } = {}) {
    const g = geo(), k = innerWidth / E.gl.drawingBufferWidth, t = (E.tools || []).find(x => x.bot), W = g.W, H = g.H, wide = !(W < 560 || W / H < 1.2), o = { tag, W, H, wide, glass: g.glass, rim: Math.round(g.rim), base: Math.round(g.base), L: Math.round(g.L), R: Math.round(g.R) };
    /* 酒瓶的轮廓：相邻两圈各取一个凸包，拼起来就是整只瓶子（瓶肩和瓶颈之间的凹处不会被算进去）。倒酒时没有盖子，只算瓶身 */
    let poly = null;
    if (t) { const M = t.at, d = BOT.DEF[t.bot], R = d.body.map(q => { const r = Math.max(q[1], q[2] ?? q[1]), P = []; for (let a = 0; a < 16; a++) { const x = Math.cos(a * Math.PI / 8) * r, zz = Math.sin(a * Math.PI / 8) * r, y = q[0], p = E.project([M[0] * x + M[4] * y + M[8] * zz + M[12], M[1] * x + M[5] * y + M[9] * zz + M[13], M[2] * x + M[6] * y + M[10] * zz + M[14]]); P.push([p[0] * k, p[1] * k]); } return P; });
      poly = []; for (let i = 0; i + 1 < R.length; i++) poly.push(hull(R[i].concat(R[i + 1]))); const A = poly.flat();
      Object.assign(o, { bot: t.bot, botL: Math.round(Math.min(...A.map(p => p[0]))), botTop: Math.round(Math.min(...A.map(p => p[1]))), botLow: Math.round(Math.max(...A.map(p => p[1]))) }); }
    const hit = (x0, y0, x1, y1) => { let b = null; for (const q of poly) { const c = clipBox(q, x0, y0, x1, y1); if (c) b = b ? [Math.min(b[0], c[0]), Math.min(b[1], c[1]), Math.max(b[2], c[2]), Math.max(b[3], c[3])] : c; } return b; };
    if (!wide) { const rowTop = H - 16 - 56, toolsTop = rowTop - 8 - 273, tr = Math.round(24 + W * titleW); Object.assign(o, { rowTop, toolsTop, toolsBelowRim: toolsTop - o.rim, gapLeftRail: o.L - 64, roomRight: W - o.R, titleRight: tr });
      if (poly) { const a = hit(W - 64, toolsTop, W + 400, rowTop), b = hit(24, 72, tr, titleB), c = hit(0, 168, 64, rowTop); Object.assign(o, { hitTools: a && [a[0], a[1], a[2], a[3]], hitToolsH: a ? a[3] - a[1] : 0, hitTitle: b, hitTitleW: b ? b[2] - b[0] : 0, hitTitleH: b ? b[3] - b[1] : 0, hitLeftRail: c }); } }
    else { const pad = W >= 900 && H >= 481 ? 64 : 24, colTop = o.base - colH; Object.assign(o, { pad, colL, colR, colTop, colBelowRim: colTop - o.rim, gapLeftCol: o.L - (pad + colL), gapRightCol: (W - pad - colR) - o.R });
      if (poly) { const a = hit(W - pad - colR, colTop, W - pad, o.base), b = hit(pad, 0, pad + colL, H); Object.assign(o, { hitRightCol: a, hitRightColH: a ? a[3] - a[1] : 0, hitRightColW: a ? a[2] - a[0] : 0, hitLeftCol: b }); } }
    return o;
  }
  return { stage, geo, phoneFree, phoneSheet, phoneGuide, deskFree, deskGuide, measure, HAND, TH, th, nm, root, parts, esc, zh, hull, clipBox };
})();

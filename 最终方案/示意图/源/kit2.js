/* 推荐稿（三位评委合成）的示意图叠加层。要先载入 kit.js。
   和 kit.js 一样只在浏览器内存里运行，不写任何网站文件。
   规矩（数字和《02-吧台布局评审与推荐稿》一致）：
   · 杯子居中；手机两侧各一条等宽等高的窄带，带顶 = 古典杯在这块屏幕上的杯口线，带底 = 底栏上方 8
   · 右带挑酒（当前分类，名字 + 色条），左带工具；底栏 = 一行分类 + 一行主按钮
   · 左上文字块固定 92 高，右端不过屏幕中线左边 12
   · 按住倒：左带换成实时读数，其余能点的淡到 35% */
window.MK2 = (() => {
  const { geo, th, root, parts, esc, zh, TH } = MK;
  const $ = id => document.getElementById(id);
  const CAT = ['基酒', '利口酒', '葡萄酒和清酒', '苦精', '果汁', '糖浆', '气泡', '其他'], SHORT = { 葡萄酒和清酒: '葡萄酒' };
  const ids = c => Object.keys(DATA.ING).filter(i => DATA.ING[i].cat === c);
  /* 版式用到的几个数 */
  const K = () => { const W = innerWidth, H = innerHeight; return { W, H, rail: W < 360 ? 56 : Math.max(60, Math.min(72, Math.round(W * .165))), barFree: 124, barGuide: 88, strip: H >= 700 ? 56 : 44, tTop: 58, tH: 92 }; };
  /* 古典杯在这块屏幕上的杯口线（带顶用它，不跟当前杯型变） */
  const rocksRim = (base, phone) => { const g = E.G.rocks, W = innerWidth, H = innerHeight, low = H < 480, sw = W / (1.62 * 2 * g.rmax);
    const s = phone ? Math.min((base - (low ? 34 : 54)) / (g.H + 5.6), sw) : Math.min((base - (low ? 34 : 26)) / (g.H + 6.4), H / 19.5, sw); return base - g.H * s; };
  /* 名字：横排，最多两行，每行 4 个字；六七个字的在品类词前断开 */
  const SUF = ['无酒精烈酒', '威士忌', '伏特加', '白兰地', '利口酒', '龙舌兰', '味美思', '调味汁', '朗姆', '金酒', '雪莉', '糖浆', '苦精', '汽水', '苏打水'];
  const nm2 = id => { const z = zh(id); if (z.length <= 4) return esc(z); const f = SUF.find(x => z.endsWith(x) && z.length > x.length && x.length <= 4 && z.length - x.length <= 4); return f ? esc(z.slice(0, -f.length)) + '<br>' + esc(f) : esc(z.slice(0, 4)) + '<br>' + esc(z.slice(4)); };

  const CSS = `
.k-title{position:absolute;overflow:hidden}
.k-title b{display:block;font:400 17px/23px var(--disp);text-wrap:balance}
.k-title p{font-size:13px;line-height:18px;color:var(--soft);margin-top:5px;white-space:nowrap}
.k-rail{position:absolute;overflow:hidden}
.k-it{position:relative;height:48px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:13px;line-height:16px;color:var(--mute)}
.k-it i{position:absolute;top:9px;bottom:9px;width:3px;border-radius:1px}
.k-it.on{color:var(--ink);font-weight:600}
.k-it.on i{background:var(--acc)!important;top:6px;bottom:6px}
.k-all{position:absolute;left:0;right:0;bottom:0;height:44px;display:flex;align-items:center;justify-content:center;font-size:13px;color:var(--ink);background:linear-gradient(to bottom,rgb(251 251 250/0),rgb(251 251 250/.96) 30%)}
.k-all u{text-decoration-color:var(--line);text-decoration-thickness:1px;text-underline-offset:7px}
.k-tool{height:48px;display:flex;align-items:center;justify-content:center;font-size:15px;color:var(--soft)}
.k-tool.off{color:var(--mute);opacity:.45}
.k-live{position:absolute;text-align:center;color:var(--acc)}
.k-live b{display:block;font:italic 400 40px/1 var(--en);font-variant-numeric:lining-nums tabular-nums}
.k-live small{display:block;font-size:12px;line-height:16px;color:var(--soft);margin-top:6px}
.k-cats{position:absolute;left:0;right:0;display:flex}
.k-cats span{flex:1;height:44px;display:flex;align-items:center;justify-content:center;font-size:13px;color:var(--mute);white-space:nowrap}
.k-cats span.on{color:var(--ink);font-weight:600}
.k-cats span.on em{font-style:normal;padding-bottom:6px;border-bottom:2px solid var(--acc)}
.k-cats em{font-style:normal;padding-bottom:6px;border-bottom:2px solid transparent}
.k-main{position:absolute;display:flex;align-items:center;gap:12px}
.k-main .k-side{width:72px;text-align:center;font-size:15px;color:var(--ink)}
.k-main .k-side u{text-decoration-color:var(--line);text-decoration-thickness:1px;text-underline-offset:9px}
.k-main .main{flex:1;min-height:58px;border-radius:29px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 10px;line-height:1.25}
.k-main .main small{font-size:12px;font-weight:400;opacity:.85;letter-spacing:0}
.k-read{position:absolute;text-align:center}
.k-read b{display:block;font:italic 400 40px/1 var(--en);font-variant-numeric:lining-nums tabular-nums;color:var(--acc)}
.k-read small{display:block;font:italic 400 14px/1.2 var(--en);color:var(--mute);margin-top:6px}
.k-meter{position:absolute;height:2px;background:var(--line)}
.k-meter i{position:absolute;inset:0;background:var(--acc);transform-origin:0 50%}
.k-meter u{position:absolute;top:-4px;height:10px;width:1px;background:var(--ink);left:76.9%}
/* 电脑 */
.k-col{position:absolute}
.k-vcat span{display:flex;align-items:center;height:44px;font-size:15px;color:var(--mute);white-space:nowrap}
.k-vcat span.on{color:var(--ink);font-weight:600}
.k-vcat span.on em{font-style:normal;padding-bottom:5px;border-bottom:2px solid var(--acc)}
.k-vcat em{font-style:normal}
.k-g3{display:grid;grid-template-columns:repeat(3,72px);column-gap:6px;row-gap:4px}
.k-g{position:relative;height:118px}
.k-g .mk-th{position:absolute;left:19px;top:0}
.k-g .k-ft{position:absolute;left:10px;top:74px;width:52px;height:1px;background:var(--line)}
.k-g .k-nm{position:absolute;left:0;right:0;top:80px;text-align:center;font-size:13px;line-height:16px;color:var(--mute)}
.k-g.on .k-ft{height:2px;background:var(--acc)}.k-g.on .k-nm{color:var(--ink);font-weight:600}
.k-in{display:flex;align-items:baseline;height:30px;font-size:15px;color:var(--soft)}
.k-in em{margin-left:auto;font:italic 400 17px/1 var(--en);font-variant-numeric:lining-nums tabular-nums}
.k-in.on{color:var(--ink)}
.k-t3{display:grid;grid-template-columns:repeat(3,1fr)}
.k-t3 span{height:44px;display:flex;align-items:center;font-size:15px;color:var(--soft)}
.k-li{display:flex;align-items:center;height:44px;font-size:16px;color:var(--soft)}
.k-li em{margin-left:auto;font:italic 400 19px/1 var(--en);font-variant-numeric:lining-nums tabular-nums}
.k-li.done{opacity:.4}
.k-li.on{color:var(--ink);font-weight:600}.k-li.on span{padding-bottom:4px;border-bottom:2px solid var(--acc)}
.k-big{font:italic 400 72px/1 var(--en);white-space:nowrap;font-variant-numeric:lining-nums tabular-nums;color:var(--acc)}
.k-big small{font-size:26px;color:var(--mute);margin-left:10px}
`;
  /* 先用 kit.js 的 stage 把旧面板藏掉、给杯子留位置，再补上这一稿的样式。
     手机：杯底线 = 底栏顶再往上一条提示条的高度 */
  function stage({ phone, guide = false, lift = 0, hideNote = false } = {}) {
    const k = K(), bar = guide ? k.barGuide : k.barFree, reserve = bar + k.strip - (k.H < 700 ? 16 : 26);
    MK.stage({ phone, reserve, lift, hideNote });
    let s = $('k2css'); if (!s) { s = document.createElement('style'); s.id = 'k2css'; document.head.appendChild(s); } s.textContent = CSS;
    return { ...k, reserve };
  }
  const head = () => { const h = document.querySelector('#bar header'); return h ? Math.round(h.getBoundingClientRect().bottom) : 0; };

  /* ---------- 手机 · 自由调 ---------- */
  function phoneFree({ sel = 'svermouth', hold = false, scroll = 0 } = {}) {
    const g = geo(), m = root(), k = K(), { W, H, rail } = k, ml = parts(), barTop = H - k.barFree, railBot = barTop - 8, railTop = Math.round(rocksRim(g.base, true)), rh = railBot - railTop;
    const cat = DATA.ING[sel].cat, list = ids(cat), st = $('fStat'), b = st.querySelector('b'), sp = st.querySelector('p span'), n = Object.keys(ml).length, tot = Object.values(ml).reduce((a, c) => a + c, 0);
    const dim = hold ? 'opacity:.35;' : '', empty = tot < 2;
    const line2 = n ? `${n} 样 · ${tot} ml${sp ? ' · ' + esc(sp.textContent) : ''}` : `${esc(zh(sel))}${DATA.ING[sel].abv ? '，' + DATA.ING[sel].abv + ' 度' : ''}`;
    const row = id => `<div class="k-it${id === sel ? ' on' : ''}"><i style="left:0;background:${DATA.ING[id].color || '#ccc'}"></i><span>${nm2(id)}</span></div>`;
    const tool = (t, off) => `<div class="k-tool${off ? ' off' : ''}">${t}</div>`;
    m.innerHTML = `
<div class="k-title" style="left:20px;top:${k.tTop}px;width:${Math.round(W / 2 - 12 - 20)}px;height:${k.tH}px"><b>${esc(b ? b.textContent : '选一瓶，按住倒')}</b><p>${line2}</p></div>
<div class="k-rail" style="right:0;top:${railTop}px;width:${rail}px;height:${rh}px;${dim}"><div style="margin-top:${-scroll}px">${list.map(row).join('')}</div><div class="k-all"><u>全部 ${list.length}</u></div></div>
${hold ? `<div class="k-live" style="left:0;width:${rail + 8}px;top:${Math.round(railTop + rh / 2 - 40)}px"><b>${ml[sel] || 0}</b><small>ml<br>${nm2(sel)}</small></div>`
        : `<div class="k-rail" style="left:0;top:${railBot - 252}px;width:${rail}px;height:252px">${tool('倒掉', empty)}<div style="height:12px"></div>${tool('换杯')}${tool('摇', empty)}${tool('搅', empty)}${tool('加冰')}</div>`}
<div class="k-cats" style="top:${barTop + 2}px;${dim}">${CAT.map(c => `<span class="${c === cat ? 'on' : ''}"><em>${SHORT[c] || c}</em></span>`).join('')}</div>
<div class="k-main" style="left:8px;right:8px;top:${H - 16 - 58}px;height:58px"><span class="k-side" style="${dim}"><u>调好了</u></span><span class="main${hold ? ' down' : ''}">按住倒<small>${esc(zh(sel))}</small></span><span class="k-side" style="${dim}"><u>撤回</u></span></div>`;
    return { geo: g, head: head(), railTop, railBot, rh, rows: +((rh - 44) / 48).toFixed(1), barTop, titleRight: Math.round(W / 2 - 12), gapL: Math.round(g.L - rail), gapR: Math.round(W - rail - g.R), ml };
  }

  /* ---------- 手机 · “全部”弹层 ---------- */
  function phoneSheet({ sel = 'svermouth', cat } = {}) {
    const r = phoneFree({ sel }), m = document.createElement('div'), H = innerHeight, h = Math.round(H * .86); cat = cat || DATA.ING[sel].cat; const list = ids(cat);
    const cell = id => `<div class="mk-s${id === sel ? ' on' : ''}">${TH[id] ? th(id, 92, 38) : `<i style="position:absolute;left:50%;margin-left:-6px;top:36px;width:12px;height:56px;border-radius:2px;background:${DATA.ING[id].color || '#ccc'}"></i>`}<i class="mk-ft"></i><span class="mk-nm">${esc(zh(id))}</span><span class="mk-ab">${DATA.ING[id].abv ? DATA.ING[id].abv + ' 度' : ''}</span></div>`;
    const d = document.createElement('div'); d.innerHTML = `<div class="mk-scrim"></div><div class="mk-sheet" style="height:${h}px">
<div style="height:56px;display:flex;align-items:center;padding:0 20px;border-bottom:1px solid var(--line)"><span class="mk-serif" style="font-size:20px">全部原料</span><span class="mk-mute" style="font-size:13px;margin-left:10px">${Object.keys(DATA.ING).length} 样</span><span class="mk-sub" style="margin-left:auto;font-size:15px">收起</span></div>
<div style="display:flex;height:${h - 56}px"><div class="mk-cat" style="width:92px;border-right:1px solid var(--line);padding-top:6px">${CAT.map(c => `<span class="${c === cat ? 'on' : ''}"><em>${c === '葡萄酒和清酒' ? '葡萄酒<br>和清酒' : c}</em></span>`).join('')}</div>
<div style="flex:1;padding:0 8px;overflow:hidden"><div class="mk-mute" style="font-size:12px;height:38px;display:flex;align-items:center;padding-left:8px">${cat}　${list.length} 样</div><div class="mk-s3">${list.slice(0, 15).map(cell).join('')}</div></div></div></div>`;
    m.id = 'mk2'; while (d.firstChild) m.appendChild(d.firstChild); $('bar').appendChild(m); return r;
  }

  /* ---------- 手机 · 按配方 ---------- */
  function phoneGuide() {
    const g = geo(), m = root(), k = K(), { W, H, rail } = k, barTop = H - k.barGuide, railBot = barTop - 8, railTop = Math.round(rocksRim(g.base, true));
    m.innerHTML = `
<div class="k-title" style="left:20px;top:${k.tTop}px;width:${Math.round(W / 2 - 12 - 20)}px;height:${k.tH}px"><div class="mk-acc" style="font-size:13px;line-height:18px" id="k2Step"></div><b style="font-size:20px;line-height:28px;white-space:nowrap" id="k2Title"></b><p style="white-space:normal;margin-top:4px" id="k2Hint"></p></div>
<div class="k-read" style="left:0;width:${rail + 8}px;top:${Math.round((railTop + railBot) / 2 - 34)}px"><b id="k2Num"></b><small id="k2Den"></small></div>
<div class="k-meter" id="k2Meter" style="left:20px;right:20px;top:${barTop + 4}px"><i></i><u></u></div>
<div class="k-main" style="left:8px;right:8px;top:${H - 16 - 58}px;height:58px"><span class="k-side"><u id="k2Auto"></u></span><span class="main down" id="k2Hold"></span><span class="k-side"><u id="k2Skip"></u></span></div>`;
    live(); return { geo: g, head: head(), railTop, railBot, barTop, roomRight: Math.round(W - g.R) };
  }
  /* 文字、读数、进度每一帧从真实界面抄过来 */
  let raf = 0; function live() {
    cancelAnimationFrame(raf); const f = () => { raf = requestAnimationFrame(f); const t = (a, b) => { const x = $(a), y = $(b); if (x && y && x.textContent !== y.textContent) x.textContent = y.textContent; };
      t('k2Step', 'sStep'); t('k2Title', 'sTitle'); t('k2Hint', 'sHint'); t('k2Auto', 'auto'); t('k2Hold', 'hold'); t('k2Skip', 'skip');
      const sr = $('sRead'), s = sr ? sr.textContent.replace(/\s+/g, ' ').trim() : '', q = s.match(/^([\d.]+)\s*\/?\s*(.*)$/), nu = $('k2Num'), de = $('k2Den'), bg = $('k2Big');
      if (nu) { nu.textContent = q ? q[1] : s; de.textContent = q ? '/ ' + q[2].replace(/^\//, '').trim() : ''; }
      if (bg) bg.innerHTML = q ? `${q[1]}<small>/ ${esc(q[2].replace(/^\//, '').trim())}</small>` : esc(s);
      const me = $('k2Meter'), mi = $('meter'); if (me && mi) { me.firstElementChild.style.transform = getComputedStyle(mi.firstElementChild).transform; me.lastElementChild.style.display = mi.children[1].hidden ? 'none' : ''; } };
    f();
  }

  /* ---------- 电脑 · 自由调 ---------- */
  function deskFree({ sel = 'svermouth' } = {}) {
    const g = geo(), m = root(), ml = parts(), i = DATA.ING[sel], cat = i.cat, list = ids(cat), tot = Object.values(ml).reduce((a, b) => a + b, 0), st = $('fStat'), b = st.querySelector('b'), sp = st.querySelector('p span');
    const top = Math.round(rocksRim(g.base, false)), base = Math.round(g.base), W = g.W, colL = Math.max(248, Math.min(340, Math.round(W * .236))), colR = Math.max(228, Math.min(300, Math.round(W * .208)));
    const cell = id => `<div class="k-g${id === sel ? ' on' : ''}">${TH[id] ? th(id, 72, 34) : `<i style="position:absolute;left:30px;top:22px;width:12px;height:50px;border-radius:2px;background:${DATA.ING[id].color || '#ccc'}"></i>`}<i class="k-ft"></i><span class="k-nm">${nm2(id)}</span></div>`;
    const shelfTop = base - 396;
    m.innerHTML = `
<div class="k-col" style="left:64px;top:108px;width:${colL}px">
  <div class="mk-title"><b style="font-size:30px;line-height:1.3">${esc(b ? b.textContent : '选一瓶，按住倒')}</b><p style="font-size:15px;margin-top:8px">${esc(i.zh)}${i.abv ? `，${i.abv} 度` : ''}。家里没有的话：${esc(i.sub || '')}</p></div>
</div>
<div class="k-col" style="left:64px;top:${shelfTop}px;width:${colL}px;height:396px;display:flex;gap:16px;overflow:hidden">
  <div class="k-vcat" style="width:96px;flex:none">${CAT.map(c => `<span class="${c === cat ? 'on' : ''}"><em>${c}</em></span>`).join('')}</div>
  <div class="k-g3" style="align-content:start">${list.slice(0, 12).map(cell).join('')}</div>
</div>
<div class="k-col" style="right:64px;top:${top}px;width:${colR}px;height:${base - top}px;display:flex;flex-direction:column">
  <div class="k-big" style="font-size:56px">${ml[sel] || 0}<small style="font:400 16px/1 var(--body);margin-left:10px;color:var(--soft)">ml　${esc(i.zh)}</small></div>
  <p class="mk-soft" style="font-size:13px;margin:10px 0 6px">杯里共 ${tot} ml${sp ? '，' + esc(sp.textContent) : ''}</p>
  ${Object.entries(ml).slice(0, 3).map(([q, v]) => `<div class="k-in${q === sel ? ' on' : ''}"><span>${esc(zh(q))}</span><em>${v}</em></div>`).join('')}
  <div style="flex:1"></div>
  <div class="k-t3"><span>换杯</span><span>撤回</span><span>倒掉</span><span>加冰</span><span>搅</span><span>摇</span></div>
  <div style="display:flex;align-items:center;gap:28px;margin-top:10px"><span class="main" style="display:flex;align-items:center;min-height:54px;padding:0 36px">按住倒</span><span class="mk-sub">调好了</span></div>
  <p class="mk-mute" style="font-size:13px;margin:8px 0 0">按住画面或空格键也行</p>
</div>`;
    return { geo: g, bandTop: top, base, colL, colR, gapL: Math.round(g.L - 64 - colL), gapR: Math.round(W - 64 - colR - g.R) };
  }

  /* ---------- 电脑 · 按配方 ---------- */
  function deskGuide({ list, cur = 2 } = {}) {
    const g = geo(), m = root(), W = g.W, top = Math.round(rocksRim(g.base, false)), base = Math.round(g.base), colL = Math.max(248, Math.min(340, Math.round(W * .236))), colR = Math.max(228, Math.min(300, Math.round(W * .208)));
    const li = (x, i) => `<div class="k-li${i === cur ? ' on' : i < cur ? ' done' : ''}"><span>${esc(x.id ? zh(x.id) : x.zh)}</span><em>${esc(x.q || '')}</em></div>`;
    m.innerHTML = `
<div class="k-col" style="left:64px;top:108px;width:${colL}px">
  <div class="mk-acc" style="font-size:15px;margin-bottom:8px" id="k2Step"></div>
  <div class="mk-serif" style="font-size:44px;line-height:1.25;margin-left:-.03em" id="k2Title"></div>
  <p class="mk-soft" style="font-size:16px;line-height:1.7;margin:10px 0 0" id="k2Hint"></p>
</div>
<div class="k-col" style="left:64px;top:${base - list.length * 44}px;width:${colL}px">${list.map(li).join('')}</div>
<div class="k-col" style="right:64px;top:${top}px;width:${colR}px;height:${base - top}px;display:flex;flex-direction:column">
  <div class="k-big" id="k2Big"></div>
  <div class="k-meter" id="k2Meter" style="position:relative;margin-top:20px"><i></i><u></u></div>
  <div style="flex:1"></div>
  <div style="display:flex;align-items:center;gap:28px"><span class="main down" style="display:flex;align-items:center;min-height:54px;padding:0 36px" id="k2Hold"></span><span class="mk-sub" id="k2Auto"></span><span class="mk-sub" id="k2Skip"></span></div>
  <p class="mk-mute" style="font-size:13px;margin:8px 0 0">按住画面或空格键也行，回车跳过</p>
</div>`;
    const n = $('note'), d = document.createElement('div'); d.className = 'mk-note'; d.innerHTML = n.innerHTML; d.style.cssText = `position:absolute;right:${Math.round(g.W - g.L - 6)}px;bottom:${Math.round(g.H - g.rim + 14)}px`; m.appendChild(d);
    live(); return { geo: g, bandTop: top, base, gapL: Math.round(g.L - 64 - colL), gapR: Math.round(W - 64 - colR - g.R) };
  }

  /* ---------- 酒瓶的路径：从换瓶到停稳，每帧记一次瓶身最左、最下的位置 ---------- */
  function track(ms = 1400) {
    return new Promise(done => { const out = [], t0 = performance.now(), k = innerWidth / E.gl.drawingBufferWidth; const f = () => { const t = (E.tools || []).find(x => x.bot); if (t) { const M = t.at, d = BOT.DEF[t.bot], P = []; for (const q of d.body) { const r = Math.max(q[1], q[2] ?? q[1]); for (let a = 0; a < 8; a++) { const x = Math.cos(a * Math.PI / 4) * r, z = Math.sin(a * Math.PI / 4) * r, y = q[0], p = E.project([M[0] * x + M[4] * y + M[8] * z + M[12], M[1] * x + M[5] * y + M[9] * z + M[13], M[2] * x + M[6] * y + M[10] * z + M[14]]); P.push([p[0] * k, p[1] * k]); } }
          out.push([Math.round(performance.now() - t0), Math.round(Math.min(...P.map(p => p[0]))), Math.round(Math.max(...P.map(p => p[0]))), Math.round(Math.min(...P.map(p => p[1]))), Math.round(Math.max(...P.map(p => p[1])))]); } else out.push([Math.round(performance.now() - t0), null]);
        performance.now() - t0 < ms ? requestAnimationFrame(f) : done(out); }; f(); });
  }
  /* ---------- 量尺寸：酒瓶（分段凸包，只算瓶身）压不压到推荐稿的几块地方 ---------- */
  function measure(tag) {
    const g = geo(), k = K(), px = innerWidth / E.gl.drawingBufferWidth, t = (E.tools || []).find(x => x.bot), W = g.W, H = g.H, wide = !(W < 560 || W / H < 1.2), hb = head();
    const o = { tag, W, H, wide, glass: g.glass, rim: Math.round(g.rim), base: Math.round(g.base), L: Math.round(g.L), R: Math.round(g.R), head: hb };
    let poly = null;
    if (t) { const M = t.at, d = BOT.DEF[t.bot], R = d.body.map(q => { const r = Math.max(q[1], q[2] ?? q[1]), P = []; for (let a = 0; a < 16; a++) { const x = Math.cos(a * Math.PI / 8) * r, zz = Math.sin(a * Math.PI / 8) * r, y = q[0], p = E.project([M[0] * x + M[4] * y + M[8] * zz + M[12], M[1] * x + M[5] * y + M[9] * zz + M[13], M[2] * x + M[6] * y + M[10] * zz + M[14]]); P.push([p[0] * px, p[1] * px]); } return P; });
      poly = []; for (let i = 0; i + 1 < R.length; i++) poly.push(MK.hull(R[i].concat(R[i + 1]))); const A = poly.flat();
      Object.assign(o, { bot: t.bot, botL: Math.round(Math.min(...A.map(p => p[0]))), botTop: Math.round(Math.min(...A.map(p => p[1]))), botLow: Math.round(Math.max(...A.map(p => p[1]))) }); }
    const hit = (x0, y0, x1, y1) => { if (!poly) return null; let b = null; for (const q of poly) { const c = MK.clipBox(q, x0, y0, x1, y1); if (c) b = b ? [Math.min(b[0], c[0]), Math.min(b[1], c[1]), Math.max(b[2], c[2]), Math.max(b[3], c[3])] : c; } return b; };
    const snd = [...document.querySelectorAll('#bar header button')].map(b => b.getBoundingClientRect()).filter(r => r.width && r.left > W / 2)[0];
    if (!wide) { const barTop = H - k.barFree, railBot = barTop - 8, railTop = Math.round(rocksRim(g.base, true)), tr = Math.round(W / 2 - 12);
      Object.assign(o, { rail: k.rail, railTop, railBot, barTop, titleRight: tr, titleBottom: k.tTop + k.tH, rimBelowTitle: o.rim - (k.tTop + k.tH), gapL: o.L - k.rail, gapR: W - k.rail - o.R,
        hitTitle: hit(20, k.tTop, tr, k.tTop + k.tH), hitRailR: hit(W - k.rail, railTop, W + 400, railBot), hitRailL: hit(0, railTop, k.rail, railBot), hitBar: hit(0, barTop, W, H), hitSound: snd ? hit(snd.left, snd.top, snd.right, snd.bottom) : null }); }
    else { const bandTop = Math.round(rocksRim(g.base, false)), colL = Math.max(248, Math.min(340, Math.round(W * .236))), colR = Math.max(228, Math.min(300, Math.round(W * .208)));
      Object.assign(o, { colL, colR, bandTop, gapL: o.L - 64 - colL, gapR: W - 64 - colR - o.R, hitColR: hit(W - 64 - colR, bandTop, W - 64, o.base), hitColL: hit(64, 108, 64 + colL, o.base), hitSound: snd ? hit(snd.left, snd.top, snd.right, snd.bottom) : null }); }
    return o;
  }
  return { stage, phoneFree, phoneSheet, phoneGuide, deskFree, deskGuide, track, measure, rocksRim, K };
})();

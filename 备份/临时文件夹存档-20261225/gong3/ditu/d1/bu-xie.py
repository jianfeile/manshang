import json, os
H = os.path.dirname(os.path.abspath(__file__)) + '/'; L = []
def p(f, a, b, w): L.append(dict(file=f, old=a, new=b, why=w))
# ---------- he.mjs：底图吃 base.json，细格子、山影一起装过去 ----------
p('he.mjs', "const ver = [...J(list) + J(regions)",
  "/* 真底图：资料文件夹里有 base.json 就用它；fine-<国家>.json 是放大以后换上的细岸线、小河小湖；hill.json 和它点名的图照搬 */\nconst raw = f => existsSync(`${IN}/${f}`) ? readFileSync(`${IN}/${f}`, 'utf8') : '', BASE = raw('base.json') ? 'HONG.geo(\"base\",' + raw('base.json') + ');\\n' : raw('base.js'), fine = readdirSync(IN).map(f => /^fine-([a-z]{2})\\.json$/.exec(f)).filter(m => m && cc.includes(m[1])).map(m => m[1]).sort(), HILL = rd('hill.json', null);\nconst ver = [...BASE + J(HILL) + fine.map(c => raw(`fine-${c}.json`)).join('') + J(list) + J(regions)",
  '底图改吃 base.json；版本号把底图、细格子、山影也算进去，换了底图浏览器才不会拿旧的')
p('he.mjs', "has: { geo: Object.keys(deep), text: text.length, rtext: Object.keys(rt).length > 0, hill: rd('hill.json', null) }",
  "has: { geo: Object.keys(deep), fine, text: text.length, rtext: Object.keys(rt).length > 0, hill: HILL }", 'has 里多一项 fine：哪些国家有细格子')
p('he.mjs', "readFileSync(`${IN}/base.js`, 'utf8') + 'HONG.geo(\"world\",'", "BASE + 'HONG.geo(\"world\",'", 'base.js 前半截换成真底图')
p('he.mjs', "const kb = f => (readFileSync(`${OUT}/${f}`).length / 1024).toFixed(0);",
  "for (const c of fine) writeFileSync(`${OUT}/geo/fine-${c}.js`, `HONG.geo(\"fine-${c}\",` + raw(`fine-${c}.json`) + ');\\n'); if (HILL) for (const h of HILL) { const f = h.f || h; writeFileSync(`${OUT}/geo/${f}`, readFileSync(`${IN}/${f}`)); }\nconst kb = f => (readFileSync(`${OUT}/${f}`).length / 1024).toFixed(0);",
  '把细格子写成 geo/fine-<国家>.js，山影图拷过去')
p('he.mjs', "import { readFileSync, writeFileSync, existsSync, mkdirSync, rmSync } from 'fs';", "import { readFileSync, writeFileSync, existsSync, mkdirSync, rmSync, readdirSync } from 'fs';", '要列出有哪些 fine-*.json')
# ---------- hong.js：按国家载细格子 ----------
p('hong.js', "const geo = cc => D.has.geo.includes(cc) ? grab(`geo/${cc}.js`).catch(() => { }) : Promise.resolve(),",
  "const fine = cc => (D.has.fine || []).includes(cc) ? grab(`geo/fine-${cc}.js`).catch(() => { }) : Promise.resolve(), geo = cc => { /* 细的岸线、小河小湖自己慢慢来，不耽误产区形状 */ fine(cc); return D.has.geo.includes(cc) ? grab(`geo/${cc}.js`).catch(() => { }) : Promise.resolve(); },",
  '进到一个国家，顺手去取它的细格子')
p('hong.js', "if (c.isConnected) m(); }); } spy();", "if (c.isConnected) m(); }); fine(w.cc).then(() => { if (c.isConnected) m(); }); } spy();", '酒卡里那张小地图：细岸线到了再画一遍')
# ---------- map.js：真岸线点多，水纹又要描六遍，屏幕上挨得太近的点不必都描 ----------
p('map.js', "function trace(c, g, lod, close, strokes) {\n    const { v, n, pen } = g,", "function trace(c, g, lod, close, strokes, gap = 0) {\n    /* gap：离上一个描过的点不到这么远（平方，像素）的先跳过 */ let lx = 0, ly = 0, lift = false; const { v, n, pen } = g,", 'trace 多收一个 gap')
p('map.js', "      if (strokes && (Z < 0 || pen[i] && i)) { if (skip) { c.lineTo(px, py); skip = false; } up = true; if (Z < 0) { pc = k; continue; } }\n",
  "      if (strokes) { /* 描线：抬着笔走过的点不落笔，真有一段要画才补 moveTo；两头都在窗外同一边的那截不画 */\n        if (Z < 0) { up = true; continue; } if (up || pen[i] || k & pc) { lift = true; up = false; } else { if (gap && i < n - 1 && !pen[i + 1] && (x - lx) * (x - lx) + (y - ly) * (y - ly) < gap) continue; if (lift) { c.moveTo(lx, ly); lift = false; } c.lineTo(x, y); }\n        lx = x; ly = y; pc = k; continue; }\n",
  '描线单走一条路：方格边上那些不画的点、窗外看不见的岸都不再送给画布（内陆国家快很多）')
p('map.js', "      if (skip) { c.lineTo(px, py); skip = false; } if (up) { c.moveTo(x, y); up = false; } else c.lineTo(x, y); pc = k;",
  "      if (gap && !up && !skip && i < n - 1 && !pen[i + 1] && (x - lx) * (x - lx) + (y - ly) * (y - ly) < gap) continue; lx = x; ly = y;\n      if (skip) { c.lineTo(px, py); skip = false; } if (up) { c.moveTo(x, y); up = false; } else c.lineTo(x, y); pc = k;", '填色：太近的点跳过，方格边上的角不跳')
p('map.js', "const T = tileList().filter(t => t.some(x => seen(x)));", "const T = []; for (const t of tileList()) for (const x of t) if (R * x.r > .7 && seen(x)) T.push(x); /* 看得见的岸，一帧只挑一次；小得不到一个点的岛不画 */", '看得见的圈一帧只挑一次，太小的岛不画')
p('map.js', "const coast = () => { c.beginPath(); for (const t of T) for (const x of t) if (seen(x)) trace(c, x, lod, false, true); };", "const coast = (gap, big) => { c.beginPath(); for (const x of T) if (R * x.r > big) trace(c, x, lod, false, true, gap); };", '水纹描得粗一点，岸线描得细')
p('map.js', "if (!opt.lite) { coast(); for", "if (!opt.lite) { c.lineJoin = 'bevel'; coast(25, 4); for", '水纹：五个像素一个点，拐角用斜接，很小的岛不带水纹（水纹要描六遍，是最费时间的一步）')
p('map.js', "c.beginPath(); for (const t of T) for (const x of t) if (seen(x)) { trace(c, x, lod, true); flip(c, x); }", "c.lineJoin = 'round'; c.beginPath(); for (const x of T) { trace(c, x, lod, true, false, .3); flip(c, x); }", '填色用同一份单子')
p('map.js', "    coast(); c.lineWidth = V.k < 8 ? .7 : 1;", "    coast(.5, 0); c.lineWidth = V.k < 8 ? .7 : 1;", '岸线：半像素一个点')
# ---------- map.js：放大用的山影，走到那一带才去取；走到边上慢慢淡掉 ----------
p('map.js', "function relief(url, box) { const t = { box, img: null, tex: null }; reliefs.push(t); if (gl) fetch(url)",
  "function relief(url, box) { const t = { url, box, img: null, tex: null }; reliefs.push(t); if (!box) reliefGet(t); } /* 放大用的那几块，等看到那一带再取 */\n  function reliefGet(t) { if (t.ask || !gl) return; t.ask = 1; const url = t.url; fetch(url)", '放大用的山影改成用到才下载，首页少下一兆')
p('map.js', "const [lo, la] = [V.lon, V.lat], d = reliefs.find(t => t.box && t.img && lo > t.box[0] && lo < t.box[2] && la > t.box[1] && la < t.box[3]), W = gv.width",
  "const [lo, la] = [V.lon, V.lat], at = V.k > 4 && reliefs.find(t => t.box && lo > t.box[0] && lo < t.box[2] && la > t.box[1] && la < t.box[3]), d = at && at.img ? at : null, rim = d ? clamp(min(lo - d.box[0], d.box[2] - lo, la - d.box[1], d.box[3] - la) / .5, 0, 1) : 0; if (at) reliefGet(at); const W = gv.width", '走到哪块才取哪块；快走出那块时淡掉，不会一下子变糊')
p('map.js', "d ? clamp((V.k - 5) / 6, 0, 1) : 0, .16", "d ? clamp((V.k - 5) / 6, 0, 1) * rim : 0, .16", '同上')
# ---------- map.js：两个国家的细格子里有同一条河、同一个湖，只收一次 ----------
p('map.js', "if (d.lakes) G.lakes.push(...lines(d.lakes, q));", "/* 隔壁国家的那份里也有的河和湖，只收一次，不然描两遍就深了 */ const fresh = s => !G.had.has(s) && G.had.add(s); if (d.lakes) G.lakes.push(...lines(d.lakes.filter(fresh), q));", '湖不重复收')
p('map.js', "if (d.rivers) G.rivers.push(...d.rivers.map(", "if (d.rivers) G.rivers.push(...d.rivers.filter(r => fresh(r[1])).map(", '河不重复收')
p('map.js', "const G = { sea: [],", "const G = { had: new Set(), sea: [],", '记着收过哪些河和湖')
p('map.js', "G.cities.push(...d.cities.map(([zh, lo, la, rank]) => ({ zh, c: vec(lo, la), rank })))", "G.cities.push(...d.cities.map(([zh, lo, la, rank, en, fr]) => ({ zh, en: en || zh, fr: fr || en || zh, c: vec(lo, la), rank })))", '城镇带上英文、法文名，留给外文页用；中文页照旧画 zh')
p('map.js', "if (V.R * x.r > 2 && seen(x)) trace(c, x, 2, true); c.fillStyle", "if (V.R * x.r > 2 && seen(x)) trace(c, x, 2, true, false, .5); c.fillStyle", '湖也跳过太近的点')
p('map.js', "    if (V.k > 9) for (const [lv, wd, a] of", "    const flow = () => { if (V.k > 9) for (const [lv, wd, a] of", '河挪到产区颜色上面画（左岸右岸、河谷产区才认得出来），这是前一半')
p('map.js', "&& seen(x)) trace(c, x, lod, false, true); c.lineWidth = wd; c.strokeStyle = `rgba(58,78,92,${a})`; c.stroke(); }", "&& seen(x)) trace(c, x, lod, false, true, .5); c.lineWidth = wd; c.strokeStyle = `rgba(58,78,92,${a})`; c.stroke(); } };", '后一半；顺手跳过太近的点')
p('map.js', "    regions(c, lod); c.restore();", "    regions(c, lod); flow(); c.restore();", '先铺产区颜色，再描河')
json.dump(L, open(H + 'bu.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print(len(L))

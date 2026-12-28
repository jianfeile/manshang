from ti import sub
sub('hong.js',[
 ("k = k.map(x => zhc.test(x) && x.length > 1 && !WS.some","k = k.map(x => zhc.test(x) && x.length > 2 && !WS.some"),
 ("else { const h = WS.filter(w => k.every(x => has(w, x) || like(w, x))); if (h.length) { o.l = h; o.loose = true; } } }",
  "else { const h = WS.filter(w => k.every(x => has(w, x) || like(w, x))); if (h.length) { o.l = h; o.loose = true; } else if (k.length > 2) { /* 照着酒标整行打的：哪款对上的字最多（越少见的字越算数） */ const T = k.map(x => { const m = WS.filter(w => has(w, x)); return [new Set(m), m.length ? Math.log(WS.length / m.length) + .1 : 0]; }), S = WS.map(w => [T.reduce((a, t) => a + (t[0].has(w) ? t[1] : 0), 0), w]), top = Math.max(...S.map(x => x[0])), all$ = T.reduce((a, t) => a + (t[1] || 4), 0); if (top > all$ * .5) { o.l = S.filter(x => x[0] > top - .01).map(x => x[1]); o.part = true; } } } }"),
 ("hw = o.loose ?","hw = o.part ? '没有样样都对上的，最像的是这些' : o.loose ?"),
 ("${ASK.loose ? '没有正好对上的，差一点的有 '","${ASK.loose || ASK.part ? '没有正好对上的，差一点的有 '"),
 ("[/气泡|带气/, 't:qi']]","[/气泡|带气/, 't:qi'], [/贵的|高档|高端|名庄|顶级|好酒/, 'c:tier/名庄']]"),
 ("ks = far ? [...new Set(WORD.filter(x => x[0].test(raw)).map(x => x[1]))].slice(0, 2) : []","ks = far ? [...new Set(WORD.filter(x => x[0].test(raw) && !(/怕|不|别|少/.test(raw) && x[1][1] === ':')).map(x => x[1]))].slice(0, 2) : []"),
 ("const t = k.startsWith('t:') && TASTE[k.slice(2)], [z, f] = t || KIT[k]; return row(t ? `data-t=\"${k.slice(2)}\"` : `data-kit=\"${k}\"`,","const v = k.slice(2), t = k[1] === ':' && (k[0] === 't' ? TASTE[v] : [gradeOf(v), w => graded(w, v)]), [z, f] = t || KIT[k]; return row(t ? `data-${k[0]}=\"${v}\"` : `data-kit=\"${k}\"`,"),
 ("if (d.t) return only({ t: d.t, q: '' });","if (d.t) return only({ t: d.t, q: '' }); if (d.c) return only({ c: d.c, q: '' });"),
 ("ks[0].startsWith('t:') ? { t: ks[0].slice(2), q: '' }","ks[0][1] === ':' ? { [ks[0][0]]: ks[0].slice(2), q: '' }"),
])
sub('zl.py',[("        if w['id'] in MING: w['fm'] = MING[w['id']]","        if w['id'] in MING: w['fm'] = MING[w['id']]\n        w['aka'] = [*(w.get('aka') or []), *[x for x in AKAW.get(w['id'], []) if x not in (w.get('aka') or [])]]"),
 ("# 酒款\n","""# 酒款
AKAW = {'w-fourteen-hands-hot-to-trot': ['十四掌', '14 Hands'], 'w-lafite': ['大拉', '82 拉菲'], 'w-carruades': ['拉菲珍宝'], 'w-leoville-las-cases': ['拉斯卡斯'], 'w-ducru-beaucaillou': ['杜克宝嘉龙'], 'w-talbot': ['大宝庄'], 'w-lynch-bages': ['林卓贝斯'], 'w-cos-destournel': ['爱诗图'], 'w-ao-yun': ['敖云红'], 'w-almaviva': ['智利酒王'], 'w-penfolds-grange': ['Grange', '葛兰许']}  # 平时口头上的叫法
"""),
])

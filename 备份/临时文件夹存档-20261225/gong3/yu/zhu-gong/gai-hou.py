# -*- coding: utf-8 -*-
"""主站收尾那几处：在 zuo.sh 跑完以后、对着 src/js 改。python3 gai-hou.py（只能跑一次；重跑 zuo.sh 以后再跑）"""
import os
Y=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def gai(f, L):
    p=f'{Y}/src/js/{f}'; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print(f,len(L),'处')
gai('yu.js',[
 ("""const one = v => { const n = typeof v === 'number' ? v : parseFloat(String(v).replace(/<[^>]*>/g, '').replace(/[\\s\\u00a0\\u202f](?=\\d{3})/g, '').replace(',', fr ? '.' : '')); return fr ? Math.abs(n) < 2 : n === 1; };""",
  """const FEN = { '¼': .25, '½': .5, '¾': .75, '⅓': 1 / 3, '⅔': 2 / 3, '⅛': .125 }, one = v => { if (typeof v === 'number') return fr ? Math.abs(v) < 2 : v === 1; const s = String(v).replace(/<[^>]*>/g, ''), q = s.match(/[¼½¾⅓⅔⅛]/); let n = parseFloat(s.replace(/[\\s\\u00a0\\u202f](?=\\d{3})/g, '').replace(',', fr ? '.' : '')); if (q) n = (n || 0) + FEN[q[0]]; return fr ? Math.abs(n) < 2 : q ? n <= 1 : n === 1; };"""),
 ("""month: 'long', ...(k ? { day: 'numeric' } : {}), ...o }); };""",
  """month: 'long', ...(k ? { day: 'numeric' } : {}), ...o }).replace(/^1 (?=\\p{L})/u, fr ? '1er ' : '1 '); };"""),
])
gai('about.js',[
 ("return [cups(v / u.ml), esc(u.zh)]" if False else "l.map(u => [cups(v / u.ml), esc(u.zh)])","l.map(u => [cups(v / u.ml), u.zh])"),
 ("const told = (t, w) => t.includes(w) || !Z && !!WD[w] && t.toLowerCase().includes(WD[w].toLowerCase());",
  "/* 外文要整个词对上：法文 lait 不能认成 allaitement 里那一截 */ const word = (t, w) => new RegExp(`(?:^|[^\\\\p{L}])${w.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&')}(?:e?s|x)?(?!\\\\p{L})`, 'iu').test(t), told = (t, w) => t.includes(w) || !Z && !!WD[w] && WD[w].split('|').some(x => word(t, x));"),
])
gai('about.js',[('role="status">${left(g.id, o.left ?? 1, U)}</p>','role="status">${esc(left(g.id, o.left ?? 1, U))}</p>')])
gai('app.js',[
 ("`${t}${COMMA}${h}`; $('hold')","`${t}${Z ? COMMA : STOP}${h}`; $('hold')"),
 ("txt = isB(s.g) || spray(s.i) ? T`${s.k}<small>/ ${s.n} 下</small>¦大号读数，甩了几下、共几下`","txt = !Z && spray(s.i) ? T`${s.k}<small>/ ${s.n} 下</small>¦大号读数，喷了几下、共几下` : isB(s.g) || spray(s.i) ? T`${s.k}<small>/ ${s.n} 下</small>¦大号读数，甩了几下、共几下`"),
 ("<ol>${stepText(d).map(x => `<li>${esc(x)}</li>`).join('')}</ol>","<ol>${stepText(d).map(x => `<li>${esc(Z ? x : full_(x))}</li>`).join('')}</ol>"),
 ("[T('英文¦导出表格的表头，写着外文名的一列')]: d.en,","...(Z ? { [T('英文¦导出表格的表头，写着外文名的一列')]: d.en } : {}),"),
])

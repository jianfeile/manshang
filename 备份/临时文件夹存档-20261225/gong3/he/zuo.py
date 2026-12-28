import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../..'))
"""把红酒页装配到 bot/dev/out/<名>/ 。引擎文件从 jie 那份拷来，只在副本上改几处；原来的文件不动。
   用法：python3 zuo.py [名，默认 hong] [数据文件夹，默认 data]"""
import os, shutil, sys, re
ROOT = _BAO; HERE = os.path.dirname(os.path.abspath(__file__)); NAME = sys.argv[1] if len(sys.argv) > 1 else 'hong'; DATA = sys.argv[2] if len(sys.argv) > 2 else 'data'
FROM = f'{HERE}/公用'; OUT = f'{ROOT}/bot/dev/out/{NAME}'
assert re.fullmatch(r'hong[a-z0-9-]*', NAME)
for d in ('js', 'css', 'data', 'geo'): os.makedirs(f'{OUT}/{d}', exist_ok=True)
rd = lambda p: open(p, encoding='utf-8').read()
def wr(p, s):
    if os.path.exists(p) and rd(p) == s: return
    open(p, 'w', encoding='utf-8').write(s)
def patch(name, reps):
    s = rd(f'{FROM}/{name}')
    for a, b in reps: assert s.count(a) == 1, (name, s.count(a), a[:90]); s = s.replace(a, b)
    wr(f'{OUT}/js/{name}', s)
for n in ('liquid.js', 'shaders.js', 'engine.js', 'audio.js'): wr(f'{OUT}/js/{n}', rd(f'{FROM}/{n}'))
# 两只红酒杯，照附录 A3 的尺寸，不进那个缩放的循环
patch('glass.js', [("  const chaikin = (p, n) => {", """  /* 两只红酒杯：尺寸就是真杯子的，不再缩放 */
  RAW.bordeaux = { zh: '波尔多杯', stem: 9.6, outer: [...foot(9.6, 4.0), [.6, 9.5], [1.9, 10.1], [3.6, 11.4], [4.6, 13.4], [4.75, 15.4], [4.45, 18.2], [3.75, 20.6], [3.3, 22.5]], inner: [[0, 9.85], [1.0, 9.92], [2.1, 10.4], [3.52, 11.55], [4.5, 13.4], [4.66, 15.4], [4.37, 18.2], [3.68, 20.6], [3.23, 22.5]], ribs: [0, 0, 0, 0] };
  RAW.burgundy = { zh: '勃艮第杯', stem: 9.4, outer: [...foot(9.4, 4.2), [.6, 9.3], [2.1, 9.85], [4.1, 11.1], [5.2, 13.0], [5.4, 14.8], [5.0, 17.2], [4.1, 19.6], [3.55, 21.4]], inner: [[0, 9.65], [1.1, 9.72], [2.3, 10.15], [4.02, 11.25], [5.1, 13.0], [5.31, 14.8], [4.92, 17.2], [4.03, 19.6], [3.48, 21.4]], ribs: [0, 0, 0, 0] };
  const chaikin = (p, n) => {""")])
# 酒瓶：改了年份要重印酒标；柜子大，留着的瓶子多一点
patch('bottle.js', [
  ("LIVE.set(id, L); if (LIVE.size > 56) free(LIVE.keys().next().value); return L;", "LIVE.set(id, L); while (LIVE.size > (BOT.max || 56)) free(LIVE.keys().next().value); return L;"),
  ("  const SHEET = []; let wake", "  /* 酒标上的字变了（换年份、字体载到了）：把画好的扔掉，下次用到再画 */\n  function refresh(id) { for (const [k, L] of LIVE) if (!id || k === id) { if (art && L.tex) for (const q in L.tex) K.gl().deleteTexture(L.tex[q].t); if (art) { L.tex = null; L.hi = 0; } } }\n  const SHEET = []; let wake"),
  ("return { add, alias, has, draw, size, fillAt,", "return { add, alias, has, draw, size, refresh, fillAt,"),
])
# 柜子：能空格子；一排几格由这里说了算，好让主程序照着排
patch('wall.js', [
  ("    if (!narrow) cols = Math.min(cols, Math.max(opt.tall ? 6 : 4, n)); const cw", "    const cw"),
  ("Math.max(Math.ceil(n / cols), narrow ? 2 : 1)", "Math.max(Math.ceil(n / cols), 1)"),
  ("    items.forEach((it, i) => { const X =", "    items.forEach((it, i) => { if (it.blank) return; const X ="),
  ("if (!it) { d[o] = .35 * (1 - .5 * k); d[o + 1] = d[o + 3] = 0; continue; }", "if (!it || it.blank) { d[o] = .35 * (1 - .5 * k); d[o + 1] = d[o + 3] = 0; continue; }"),
  ("  /* 层板上的字：", "  /* 现在这个宽度，一排放得下几格 */\n  function cols() { const W = O.W(), narrow = W < 560, gut = narrow ? 0 : Math.max(24, parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--g')) || 24), full = Math.min(W - gut * 2, 1500), room = full - (narrow ? 7 : 11) * 2; return Math.max(2, Math.round(room / (narrow ? 93 : 130))); }\n  /* 层板上的字："),
  ("window.WALL = { init, set, touch, layout,", "window.WALL = { init, set, touch, layout, cols,"),
])
for n in ('tag.js', 'zhen.js', 'jiu.js', 'map.js', 'hong.js'): wr(f'{OUT}/js/{n}', rd(f'{HERE}/{n}'))
wr(f'{OUT}/css/hong.css', rd(f'{HERE}/hong.css')); ver = re.search(r'"ver":\s*"?([\w.-]+)', rd(f'{HERE}/{DATA}/data/list.js')); assert ver, 'list.js 里没有版本号'; page = rd(f'{HERE}/index.html'); assert page.count('"data/list.js"') == 1; wr(f'{OUT}/index.html', page.replace('"data/list.js"', f'"data/list.js?v={ver[1]}"'))
for d in ('data', 'geo'):
    src = f'{HERE}/{DATA}/{d}'
    if not os.path.isdir(src): continue
    keep = set(os.listdir(src))
    for f in os.listdir(f'{OUT}/{d}'):
        if f not in keep and not f.startswith('.'): os.remove(f'{OUT}/{d}/{f}')
    for f in keep:
        if not f.startswith('.'): shutil.copyfile(f'{src}/{f}', f'{OUT}/{d}/{f}')
print('装好了', OUT, sum(os.path.getsize(os.path.join(a, f)) for a, _, b in os.walk(OUT) for f in b) // 1024, 'KB')

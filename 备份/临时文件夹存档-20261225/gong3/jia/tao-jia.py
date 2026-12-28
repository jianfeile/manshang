import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../..'))
"""把 BC 省价目表核出来的改动套进 内容/nei：价 61 条、跟着变的句子 183 处、能补的 7 条。
   python3 tao-jia.py 试 | 写      （写之前会另备一份 nei-改价前/）"""
import json, glob, os, shutil, sys, re
S = _CAO; N = S + '/hong/内容/nei'; J = S + '/gong3/jia'; GO = sys.argv[1] == '写'
he = json.load(open(J + '/bc-he.json')); bu = json.load(open(J + '/bc-bu.json'))
F = {}; where = {}
for f in sorted(glob.glob(N + '/w-*.json')):
    F[f] = json.load(open(f))
    for x in F[f]: assert x['id'] not in where, x['id']; where[x['id']] = (f, x)
bad = []; done = dict(价=0, 句=0, 补=0); touched = set()
def leaf(x, path):
    """'text.money[0]'、'fact[2][0]'、'now' → (装它的东西, 钥匙)"""
    ks = [int(a) if a else b for a, b in re.findall(r'\[(\d+)\]|([^.\[\]]+)', path)]; o = x
    for k in ks[:-1]: o = o[k]
    return o, ks[-1]
# ① 价：按旧条目的内容找，不认位置
for r in he['要改']:
    f, x = where[r['id']]; old, new = r['旧'], r['新']; hit = 0
    if x.get('now') == old: x['now'] = dict(new) if new else None; hit += 1
    else:
        for i, p in enumerate(x.get('ps') or []):
            if p == old: x['ps'][i] = dict(new); hit += 1; break
    if hit != 1: bad.append(('价', r['id'], r['在哪儿'], old))
    else: done['价'] += 1; touched.add(r['id'])
# ② 句子：整句换；位置挪了就在这一款里找同一句
def walk(o):
    if isinstance(o, dict):
        for k, v in o.items():
            if isinstance(v, str): yield o, k, v
            else: yield from walk(v)
    elif isinstance(o, list):
        for i, v in enumerate(o):
            if isinstance(v, str): yield o, i, v
            else: yield from walk(v)
for r in he['自己这页的文字'] + he['别的酒那页的文字']:
    f, x = where[r['id']]; ok = 0
    try:
        o, k = leaf(x, r['在哪儿'])
        if o[k] == r['旧']: o[k] = r['新']; ok = 1
    except Exception: pass
    if not ok:
        L = [(o, k) for o, k, v in walk(x) if v == r['旧']]
        if len(L) == 1: L[0][0][L[0][1]] = r['新']; ok = 1
    if ok: done['句'] += 1; touched.add(r['id'])
    else: bad.append(('句', r['id'], r['在哪儿'], r['旧'][:60]))
# ③ 补：把握高的才补；大瓶的、跟现有那条说的是一回事的不补
for r in bu['放进ps的']:
    if r['id'] in ('w-jp-chenet', 'w-don-melchor', 'w-casanova-di-neri-tenuta-nuova', 'w-chandon-briailles-pernand'): continue
    f, x = where[r['id']]; ps = x.setdefault('ps', []) or []; x['ps'] = ps
    if len(ps) >= 4 or any(p.get('s') == r['条目']['s'] for p in ps): bad.append(('补', r['id'], len(ps))); continue
    e = dict(r['条目']); 
    if not r.get('v') and not e.get('k'): e['k'] = '没标年份'
    ps.append(e); done['补'] += 1; touched.add(r['id'])
print(done, '动了', len(touched), '款'); [print('  没套上', b) for b in bad]
if GO:
    B = S + '/hong/内容/nei-改价前'
    if not os.path.exists(B): shutil.copytree(N, B)
    for f, L in F.items():
        s = open(f, encoding='utf-8').read(); ind = 1 if s.startswith('[\n') else None
        open(f, 'w', encoding='utf-8').write(json.dumps(L, ensure_ascii=False, indent=ind) if ind else json.dumps(L, ensure_ascii=False))
    json.dump(sorted(touched), open(J + '/动过的.json', 'w'), ensure_ascii=False); print('写好了')

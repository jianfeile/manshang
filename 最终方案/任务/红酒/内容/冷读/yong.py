"""冷读的人交的改法：gai-<份>.json ＝ [{id,key,old,new,why}]。先验：python3 yong.py [份…]；写进 nei/：python3 yong.py 写 [份…]（原件拷到 nei-冷读前/）
key 是 text 里的字段名（one what money now get nose mouth end cmp land serve story food alt label myth）；old 必须是那个字段里原样的一段、只出现一次；new 是换上的字，可以是空串（删掉）。"""
import json, glob, os, re, sys, shutil
H = os.path.dirname(os.path.abspath(__file__)); C = H + '/../../'; go = '写' in sys.argv; only = [a for a in sys.argv[1:] if a.isdigit()]
F = {}; at = {}
for f in sorted(glob.glob(C + 'nei/w-*.json')):
    F[f] = json.load(open(f, encoding='utf-8'))
    for i, w in enumerate(F[f]): at[w['id']] = (f, i)
def walk(x, a, b, c):
    if isinstance(x, str): c[0] += x.count(a); return x.replace(a, b) if b is not None else x
    if isinstance(x, list): return [walk(y, a, b, c) for y in x]
    if isinstance(x, dict): return {k: walk(v, a, b, c) for k, v in x.items()}
    return x
num = lambda s: set(re.findall(r'\d+(?:\.\d+)?', s)); bad = 0; ok = 0; dirty = set()
for g in sorted(glob.glob(H + '/gai-*.json')):
    n = re.search(r'gai-(\d+)', g).group(1)
    if only and n not in only: continue
    for e in json.load(open(g, encoding='utf-8')):
        if e['id'] not in at: print('!! 没有这款', n, e['id']); bad += 1; continue
        f, i = at[e['id']]; t = F[f][i]['text']; k = e['key']
        if k not in t: print('!! 没有这个字段', n, e['id'], k); bad += 1; continue
        c = [0]; walk(t[k], e['old'], None, c)
        if c[0] != 1: print(f"!! 原文出现 {c[0]} 次", n, e['id'], k, e['old'][:50]); bad += 1; continue
        more = num(e['new']) - num(json.dumps(t, ensure_ascii=False)) - num(json.dumps(F[f][i], ensure_ascii=False))
        if more: print('?? 新冒出来的数', n, e['id'], k, more, e['new'][:60])
        ok += 1
        if go: t[k] = walk(t[k], e['old'], e['new'], [0]); dirty.add(f)
        if go and isinstance(t[k], list): t[k] = [x for x in t[k] if x != '']
if go:
    os.makedirs(C + 'nei-冷读前', exist_ok=True)
    for f in dirty:
        b = C + 'nei-冷读前/' + os.path.basename(f)
        if not os.path.exists(b): shutil.copy(f, b)
        json.dump(F[f], open(f, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('能用', ok, '条，不能用', bad, '条', '写了 %d 个文件' % len(dirty) if go else '')

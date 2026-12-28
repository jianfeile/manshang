"""把补价那五份（gong/jia-N/gai.json）并进 nei/w-*.json。先看：python3 bing-jia.py；写：python3 bing-jia.py 写 [N…]。写之前把原件拷到 nei-补价前/"""
import json, glob, os, sys, shutil
C = os.path.dirname(os.path.abspath(__file__)) + '/'; go = '写' in sys.argv; only = [a for a in sys.argv[1:] if a.isdigit()]
F = {}; at = {}
for f in sorted(glob.glob(C + 'nei/w-*.json')):
    F[f] = json.load(open(f, encoding='utf-8'))
    for i, w in enumerate(F[f]): at[w['id']] = (f, i)
dirty = set()
for g in sorted(glob.glob(C + 'gong/jia-*/gai.json')):
    n = g.split('jia-')[1].split('/')[0]
    if only and n not in only: continue
    L = json.load(open(g, encoding='utf-8')); print('##', n, len(L), '款')
    for w in L:
        f, i = at[w['id']]; o = F[f][i]; ch = [k for k in set(o) | set(w) if o.get(k) != w.get(k) and k not in ('text', 'fact')]; ct = [k for k in set(o['text']) | set(w['text']) if o['text'].get(k) != w['text'].get(k)]
        p = w.get('now') or {}; print(f"{w['zh'][:16]}｜{p.get('p')} {p.get('c','')} {p.get('v','')} {p.get('ml','')}｜{p.get('s','')}｜{p.get('k','')}｜改了 {' '.join(sorted(ch))} / {' '.join(sorted(ct))}｜{(p.get('u') or '')[:70]}")
        if go: F[f][i] = w; dirty.add(f)
if go:
    os.makedirs(C + 'nei-补价前', exist_ok=True)
    for f in dirty:
        b = C + 'nei-补价前/' + os.path.basename(f)
        if not os.path.exists(b): shutil.copy(f, b)
        json.dump(F[f], open(f, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('写了', len(dirty), '个文件')

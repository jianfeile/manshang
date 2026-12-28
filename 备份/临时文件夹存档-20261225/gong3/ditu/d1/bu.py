import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
"""给自己这份副本打补丁：每处原文在文件里正好出现一次。python3 bu.py [检查]：检查＝只对着 S/hong-src 数一遍。补丁都写在 bu.json"""
import json, sys, os
H = os.path.dirname(os.path.abspath(__file__)) + '/'; SRC = (_CAO + '/hong-src/')
L = json.load(open(H + 'bu.json', encoding='utf-8')); T = {}
for i, p in enumerate(L):
    f = p['file']; s = T.get(f) or open(SRC + f, encoding='utf-8').read()
    n = s.count(p['old']); assert n == 1, (i, f, n, p['old'][:90]); assert open(SRC + f, encoding='utf-8').read().count(p['old']) == 1, (i, '原文对不上')
    T[f] = s.replace(p['old'], p['new'])
if sys.argv[1:] != ['检查']:
    for f, s in T.items(): open(H + f, 'w', encoding='utf-8').write(s)
print(len(L), '处', {f: sum(1 for p in L if p['file'] == f) for f in T}, '对得上' if sys.argv[1:] == ['检查'] else '打好了')

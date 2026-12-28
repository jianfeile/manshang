import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
for i in M:
    x=ids[i]
    yrs=collections.defaultdict(set)
    for r in rows(i): yrs[r['b']].add(r['v'])
    print(i[2:],'|',x['name'],'|',x['zh'],'|',x['cls'],'|',','.join(x['gr'][:3]),'|| ',' ;; '.join(b for b in M[i]))

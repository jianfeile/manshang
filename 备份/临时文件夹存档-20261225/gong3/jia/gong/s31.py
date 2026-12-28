import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
import re
print('non-red rows whose name (no vintage) also exists in red class')
for r in sorted(R,key=lambda r:r['n']):
    if not r['red'] and r['b'] in B: print('  ',show(r),'|',r['k'],'|| red rows:',[(q['v'],q['p'],q['sku'],q['a']) for q in B[r['b']]][:6])
# 所有类别的名单
c=collections.Counter(r['k'] for r in R); print([k for k in c if 'Wine' in k])
# Beaucastel 白
for r in R:
    if re.search('BEAUCASTEL|MEURSAULT|ECCENTRIC|STINA|MARTINS LANE|NARAMATA RANCH|AILE D',r['n']): print(show(r),'|',r['k'],r['sw'])

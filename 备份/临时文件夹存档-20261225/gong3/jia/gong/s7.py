import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from bc import *
import collections
R=load()
red=[r for r in R if 'Red Wine' in r['k']]
# trailing two-digit numbers
c=collections.Counter()
L=[]
for r in red:
    if year(r['n']): continue
    m=re.search(r"(?:^|\s|')(\d{1,4})\s*$",r['n'])
    if m: L.append((m.group(1),len(r['n']),r['n'],r['l'],r['q'],r['p'],r['sku']))
print(len(L))
for x in sorted(L,key=lambda x:(len(x[0]),x[0])): print(x)

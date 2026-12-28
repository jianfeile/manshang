import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from bc import *
import collections
R=load()
red=[r for r in R if 'Red Wine' in r['k']]
d=collections.defaultdict(list)
for r in red: d[(r['n'],r['l'],r['q'])].append(r)
n=0;same=0;diff=0;trunc=0;noyear=0;ex=[]
for k,v in d.items():
    if len(v)>1:
        n+=1
        ps={r['p'] for r in v}
        hasy=bool(year(k[0]))
        if len(ps)==1: same+=1
        else:
            diff+=1; ex.append((k,[(r['p'],r['a'],r['sku']) for r in v]))
print('groups with same name/size',n,'rows',sum(len(v) for v in d.values() if len(v)>1),'same price',same,'diff price',diff)
for e in ex: print(e)

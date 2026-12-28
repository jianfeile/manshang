import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from bc import *
import collections
R=load()
red=[r for r in R if 'Red Wine' in r['k']]
g=collections.defaultdict(list)
for r in red:
    b,v,cut=split(r); r['b'],r['v'],r['cut']=b,v,cut
    g[(r['c'],b)].append(r)
print(len(g))
by=collections.defaultdict(list)
for (c,b),L in g.items():
    ys=sorted({(r['v'] or 0) for r in L})
    sz=sorted({(r['l'],r['q']) for r in L if (r['l'],r['q'])!=(0.75,1)})
    def f(y): return '--' if y==0 else str(y)[2:] if y>=2000 else str(y)
    by[c].append(f"{b} |{','.join(f(y) for y in ys)}"+(' |'+','.join(f'{a:g}L'+(f'x{q}' if q>1 else '') for a,q in sz) if sz else ''))
out=(_CAO + '/gong3/jia/gong/')
tot=0
for c in sorted(by,key=lambda c:-len(by[c])):
    t='\n'.join(sorted(by[c])); tot+=len(t)
    open(out+'red-'+c.replace(' ','_')+'.txt','w').write(t+'\n'); print(c,len(by[c]),len(t))
print(tot)

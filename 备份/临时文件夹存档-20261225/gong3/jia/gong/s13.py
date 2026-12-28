import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
ok=[];bad=[]
for x in W:
    for box,i,p in ours.entries(x):
        if not ours.isbc(p): continue
        rs=rows(x['id']); size=p.get('ml',750)
        S=[r for r in rs if ml(r)==size and r['q']==1]
        Y=[r for r in S if r['v']==p.get('v')]
        H=[r for r in Y if abs(r['p']-p['p'])<0.005]
        t=(x['id'],box,i,p['p'],p.get('v'),p.get('ml'),p.get('k'))
        if H: ok.append((t,H,Y))
        else: bad.append((t,Y,S,rs))
print('entries ok',len(ok),'not ok',len(bad))
for t,Y,S,rs in bad:
    print('##',t)
    for r in sorted(rs,key=lambda r:(r['l'],r['v'] or 0)): print('     ',bc.__name__ and show(r))
print('--- ok but same vintage & size has other prices too')
for t,H,Y in ok:
    if len({r['p'] for r in Y})>1: print(t,[ (r['p'],r['sku'],r['a']) for r in Y])

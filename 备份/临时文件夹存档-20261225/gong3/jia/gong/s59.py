import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
from huan import HUAN
out=[]
for x in W:
    E=[(b,k,p) for b,k,p in ours.entries(x) if ours.isbc(p)]
    if not E: continue
    bs=[]
    for b,k,p in E:
        key=(x['id'][2:],b,k)
        if key in HUAN: r=bysku[str(HUAN[key][0])]
        else:
            S=[r for r in rows(x['id']) if ml(r)==p.get('ml',750) and r['q']==1 and r['v']==p.get('v') and abs(r['p']-p['p'])<.005]
            if not S and x['id']=='w-stoneleigh-pinot-noir': S=[bysku['610857']]
            r=S[0]
        if r['b'] not in bs: bs.append(r['b'])
    out.append(f"{x['id'][2:]} | {x['name']} | "+' // '.join(bs))
open((_CAO + '/gong3/jia/gong/dui383.txt'),'w').write('\n'.join(out))
print(len(out))

import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
# 名字里带 APOTHIC 的所有行、带 CAYMUS 的行；以及 k 有备注的 BC 价
for r in R:
    if 'APOTHIC' in r['n']: print(show(r),r['k'])
print()
for x in W:
    for box,i,p in ours.entries(x):
        if ours.isbc(p) and (p.get('k') or p.get('ml')): print(x['id'],x['name'],'|',box,i,p['p'],p.get('v'),p.get('ml'),p.get('k'),'| rows:',[show(r) for r in rows(x['id'])][:8])

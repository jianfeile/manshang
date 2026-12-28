import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
U='https://catalogue.data.gov.bc.ca/dataset/bc-liquor-store-product-price-list-historical-prices'
n=0
for x in W:
    E=ours.entries(x)
    for box,i,p in E:
        if not ours.isbc(p): continue
        S=[r for r in rows(x['id']) if ml(r)==p.get('ml',750) and r['q']==1 and r['v']==p.get('v') and abs(r['p']-p['p'])<.005]
        if not S:
            n+=1; q={k:v for k,v in p.items() if k not in('c','d','s','u','tx')}
            assert p['c']=='CAD' and p['d']=='2026-09' and p['u']==U and p['tx']==0
            print(n,x['id'][2:],f'{box}[{i}]' if box=='ps' else 'now',q,'| vin',x.get('vin'),'pctv',x.get('pctv'),'| 别的BC条目',[(b,j,z['p'],z.get('v'),z.get('ml')) for b,j,z in E if ours.isbc(z) and z is not p],'| ps共',len(x.get('ps') or []))
print(collections.Counter(tuple(sorted(p.keys())) for x in W for b,i,p in ours.entries(x) if ours.isbc(p)))
print([ (x['id'],p['k'],p.get('v'),p['p']) for x in W for b,i,p in ours.entries(x) if ours.isbc(p) and p.get('k')])

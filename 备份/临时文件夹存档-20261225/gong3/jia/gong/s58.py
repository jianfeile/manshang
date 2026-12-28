import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
from huan import HUAN
for (i,box,k),S in HUAN.items():
    x=ids['w-'+i]; e=x['now'] if box=='now' else x['ps'][k]; assert ours.isbc(e)
    main=bysku[str(S[0])]; allr=rows('w-'+i)
    assert main in allr, i
    same=[r for r in allr if ml(r)==750 and r['q']==1 and r['v']==main['v'] and r['sku'] not in map(str,S)]
    print(i,box,k,'|旧',e['p'],e.get('v'),'|',' ## '.join(show(bysku[str(s)])+f" L{bysku[str(s)]['i']}" for s in S),'| 我们',x['abv'],'| 同年份还有',[show(r) for r in same])
print(len(HUAN), len({k[0] for k in HUAN}))

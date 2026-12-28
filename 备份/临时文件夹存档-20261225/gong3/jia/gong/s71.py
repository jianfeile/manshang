import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
# 四种错专门再查一遍；外加拿别处的价比一比，倍数离谱的列出来
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
from huan import HUAN
import re,statistics as st
FX={'EUR':1.536,'GBP':1.77,'USD':1.38,'CNY':1.536/7.14,'CAD':1,'AUD':.915,'HKD':1.38/7.8,'JPY':.0088,'CHF':1.65,'NZD':.8}
cur=collections.Counter(p['c'] for x in W for _,_,p in ours.entries(x)); print(cur)
out=[]
for x in W:
    E=ours.entries(x); bc=[(b,k,p) for b,k,p in E if ours.isbc(p)]; ot=[p for _,_,p in E if not ours.isbc(p) and p['c'] in FX and p.get('ml',750)==750]
    if not bc or not ot: continue
    m=st.median(p['p']*FX[p['c']] for p in ot)
    for b,k,p in bc:
        q=bysku[str(HUAN[(x['id'][2:],b,k)][0])]['p'] if (x['id'][2:],b,k) in HUAN else p['p']
        q=q*750/p.get('ml',750); out.append((q/m,x['id'][2:],x['name'],b,k,q,p.get('v'),[(o['p'],o['c'],o.get('v'),o['s'][:14]) for o in ot]))
out.sort()
print(len(out),'中位',round(st.median(o[0] for o in out),2))
print('低'); [print(round(o[0],2),*o[1:]) for o in out if o[0]<.8]
print('高'); [print(round(o[0],2),*o[1:]) for o in out if o[0]>2.1]

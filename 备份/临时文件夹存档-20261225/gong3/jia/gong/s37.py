import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
import re
def rng(a):
    if a is None or a=='': return None
    n=[float(z) for z in re.findall(r'\d+(?:\.\d+)?',str(a))]
    return (min(n),max(n)) if n else None
def diff(a,rg):
    if a is None or rg is None: return None
    lo,hi=rg
    if a<lo: return round(a-lo,2)
    if a>hi: return round(a-hi,2)
    return 0.0
if __name__=='__main__':
    print('abv 类型',collections.Counter(type(x.get('abv')).__name__ for x in W)); print([x['id'] for x in W if rng(x.get('abv')) is None][:20])
    n=0; big=[]
    for i in M:
        x=ids[i]; rg=rng(x.get('abv'))
        used=[]  # 我们用着价的行
        for b,k,p in ours.entries(x):
            if ours.isbc(p):
                used+= [r for r in rows(i) if r['v']==p.get('v') and ml(r)==p.get('ml',750) and r['q']==1]
        us={r['sku'] for r in used}
        ds=[(r,diff(r['a'],rg)) for r in rows(i)]
        hit=[(r,d) for r,d in ds if d is not None and abs(d)>=1-1e-9]
        if hit:
            n+=1
            print('##',i[2:],x['zh'],'| 我们',x.get('abv'),'| 酒款年份',x.get('vin'))
            for r,d in sorted(hit,key=lambda t:(t[0]['v'] or 0)):
                same=[q for q in rows(i) if q['v']==r['v'] and q['sku']!=r['sku'] and ml(q)==ml(r)]
                print('     ',f"{d:+g}",r['v'],f"{r['a']:g}",r['sku'],'用着' if r['sku'] in us else '','| 同年份别的行',[(q['a'],q['sku']) for q in same],'|',r['n'],f"{r['l']:g}L")
    print(n)

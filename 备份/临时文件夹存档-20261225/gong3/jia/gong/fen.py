import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
# 酒精度差 1 度以上的行，分三堆
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
from s37 import rng,diff
from huan import HUAN
def used(i):
    x=ids[i]; S=set()
    for b,k,p in ours.entries(x):
        if not ours.isbc(p): continue
        key=(i[2:],b,k)
        if key in HUAN: S|={str(s) for s in HUAN[key]}
        else: S|={r['sku'] for r in rows(i) if ml(r)==p.get('ml',750) and r['q']==1 and abs(r['p']-p['p'])<.005 and (r['v']==p.get('v') or (i=='w-stoneleigh-pinot-noir'))}
    return S
def dui(i):
    x=ids[i]; rg=rng(x['abv']); U=used(i); o=[]
    for r in rows(i):
        d=diff(r['a'],rg)
        if d is None or abs(d)<1-1e-9: continue
        same=[q for q in rows(i) if q['v']==r['v'] and q['sku']!=r['sku'] and ml(q)==ml(r)]
        b=x['reg'].startswith('fr-bordeaux')
        if b and (r['a']==13.0 or (r['a']==12.5 and r['v']==2020)): g='占位'
        elif r['v'] is None or r['v']==x.get('vin'): g='要查'
        else: g='别的年份'
        o.append((g,r,d,same,r['sku'] in U))
    return o
D={i:dui(i) for i in M}; D={i:o for i,o in D.items() if o}
if __name__=='__main__':
    c=collections.Counter(); cw=collections.defaultdict(set)
    for i,o in D.items():
        for g,r,d,s,u in o: c[g]+=1; cw[g].add(i)
    print(c,{g:len(v) for g,v in cw.items()},'酒',len(D))
    for g in ('要查','别的年份'):
        print('=====',g)
        for i,o in D.items():
            l=[t for t in o if t[0]==g]
            if l:
                print(i[2:],ids[i]['zh'],'我们',ids[i]['abv'],'vin',ids[i].get('vin'),'|',' ; '.join(f"{r['v']} {r['a']:g}%({d:+g}) {r['sku']}{'*' if u else ''}{'/'+format(r['l'],'g')+'L' if ml(r)!=750 else ''}"+(f" 同年份{sorted({q['a'] for q in s})}" if s else '') for _,r,d,s,u in l))

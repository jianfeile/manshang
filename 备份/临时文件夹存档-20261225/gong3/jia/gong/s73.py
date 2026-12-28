import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys,json,re,collections
sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
from s70 import nz
from s72 import U,G
# 反过来：我们名字里有、表上没有的词
print('=== 我们有、表上没有'); n=0
for i in sorted(U):
    x=ids[i]; O2=[t for t in nz(x['name']).split() if t not in G and not t.isdigit() and len(t)>1]
    for b in sorted({bysku[s]['b'] for s in U[i]}):
        T=set(nz(b).split()); J=''.join(nz(b).split()); m=[t for t in O2 if t not in T and t not in J]
        if m: n+=1; print(i[2:],'|',x['name'],'|',b,'| 缺',' '.join(m))
print(n)
# 产区对不对得上
AP=['ST EMILION','ST ESTEPHE','ST JULIEN','PAUILLAC','MARGAUX','POMEROL','PESSAC LEOGNAN','HAUT MEDOC','MEDOC','LISTRAC','MOULIS','FRONSAC','LALANDE','SAUTERNES','GRAVES','BAROLO','BARBARESCO','BRUNELLO','CHIANTI CLASSICO','BOLGHERI','RIOJA','RIBERA','PRIORAT']
print('=== 产区'); c=collections.defaultdict(collections.Counter)
for i in U:
    for s in U[i]:
        n_=bysku[s]['n']; a=next((a for a in AP if n_.startswith(a)),None)
        if a: c[a][ids[i]['reg']]+=1
for a in AP: print(a,dict(c[a]))

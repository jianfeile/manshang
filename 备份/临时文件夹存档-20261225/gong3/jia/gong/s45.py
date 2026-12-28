import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
import re
src=open((_CAO + '/gong3/jia/gong/s24.py')).read()
ns={}; exec(src.split('T=[')[0].split('from core import *')[1],globals()); 
exec('T=['+src.split('T=[',1)[1].split('\nbad=[]')[0],globals())
good=set()
for h,rx,v,m,p in T:
    if p is None: continue
    S=[r for r in R if re.search(rx,r['b']) and (v is None or r['v']==v) and ml(r)==m and r['q']==1 and abs(r['p']-p)<.005]
    if S: good.add((h,p))
badT={(h,p) for h,rx,v,m,p in T if p is not None}-good
s22=open((_CAO + '/gong3/jia/gong/s22.py')).read()
exec(s22.split("allp=")[0].split("from core import *")[1],globals())
own_old={(x['id'],p['p']) for x in W for b,i,p in ours.entries(x) if ours.isbc(p)}
out=collections.defaultdict(list)
for x in W:
    P={round(r['p'],2) for r in rows(x['id'])}
    for box in ('text','fact'):
        for path,s in strs(x.get(box),box):
            if s.startswith('http'): continue
            if not re.search('加元|加币|CAD',s): continue
            for n,pos in cad(s):
                if n is None: out[(x['id'][2:],path,s)].append('None'); continue
                if round(n,2) in P or (x['id'][2:],n) in good or n==1.536: continue
                tag='自己的旧价' if (x['id'],n) in own_old else ('别款旧价' if (x['id'][2:],n) in badT else '?')
                out[(x['id'][2:],path,s)].append(f'{n:g}{tag}')
k=0
for (i,path,s),v in out.items():
    if all(('自己的旧价' in z or '别款旧价' in z) for z in v): continue
    k+=1; print(i,'|',path,'|',v,'|',s[:330])
print(k)

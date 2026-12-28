import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
import re
def strs(o,path=''):
    if isinstance(o,str): yield path,o
    elif isinstance(o,list):
        for i,v in enumerate(o): yield from strs(v,f'{path}[{i}]')
    elif isinstance(o,dict):
        for k,v in o.items(): yield from strs(v,f'{path}.{k}' if path else k)
bad=[]
for x in W:
    for box,i,p in ours.entries(x):
        if not ours.isbc(p): continue
        S=[r for r in rows(x['id']) if ml(r)==p.get('ml',750) and r['q']==1 and r['v']==p.get('v') and abs(r['p']-p['p'])<.005]
        if not S: bad.append((x['id'],box,i,p))
seen=[]
for w,box,i,p in bad:
    x=ids[w]
    if w in seen: continue
    seen.append(w)
    print('##',w[2:],x['zh'],'vin',x.get('vin'),x['_f'])
    for b,k,q in ours.entries(x): print('   ',b,k,{a:c for a,c in q.items() if a not in('u','s','d')},'BC' if ours.isbc(q) else q.get('s'))
    olds=[q['p'] for ww,bb,ii,q in bad if ww==w]
    for path,s in strs({'text':x.get('text'),'fact':x.get('fact')}):
        if s.startswith('http'): continue
        if any(re.search(r'(?<![\d.])'+re.escape(format(o,'g'))+r'(?![\d.])',s) for o in olds) or ('加元' in s): print('       ',path,'|',s)
print(len(bad),len(seen))

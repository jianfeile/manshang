import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
import re,difflib
claimed={b:i for i in M for b in M[i]}
SM=set('CHATEAU CH DOMAINE DOM DE DU DES LA LE LES D L ET AND THE OF RED ROUGE RG'.split())
def tk(b): return [t for t in re.findall(r"[A-Z0-9]+",b) if t not in SM]
base=collections.defaultdict(list)
for r in red: base[r['b']].append(r)
un=[b for b in base if b not in claimed]
df=collections.Counter(t for b in base for t in set(tk(b)))
import math
def w(t): return math.log(len(base)/df[t])
out=[]
for b in un:
    s=set(tk(b))
    best=[]
    for c,i in claimed.items():
        t=set(tk(c)); inter=s&t
        if not inter: continue
        # 权重相似：共同词的权重 / 较短一方的权重
        wi=sum(w(q) for q in inter); a=sum(w(q) for q in s); d=sum(w(q) for q in t)
        sim=wi/min(a,d); jac=wi/(a+d-wi)
        fz=difflib.SequenceMatcher(None,re.sub(r'[^A-Z]','',b),re.sub(r'[^A-Z]','',c)).ratio()
        best.append((max(sim*0.9,jac,fz),jac,fz,c,i))
    best.sort(reverse=True)
    for sc,jac,fz,c,i in best[:2]:
        if jac>=0.45 or fz>=0.82 or sc>=0.86: out.append((i,b,c,round(jac,2),round(fz,2)))
out.sort()
for i,b,c,j,f in out: print(f"{i[2:]} | {b} | <> {c} | {j} {f} | {','.join(sorted({str(r['v'] or '') for r in base[b]}))} | {','.join(sorted({format(r['l'],'g') for r in base[b]}))}")
print(len(out),len(un))

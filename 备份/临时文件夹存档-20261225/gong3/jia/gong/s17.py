import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
import unicodedata,re,math
def norm(s):
    s=unicodedata.normalize('NFKD',s); s=''.join(c for c in s if not unicodedata.combining(c)).upper()
    s=s.replace('Œ','OE').replace('ß'.upper(),'SS').replace('Ø','O').replace('Đ','D').replace('Ł','L')
    s=re.sub(r"[’'`´]",'',s)
    return re.findall(r'[A-Z0-9]+',s)
STOP=set('DE LA LE LES DU DES D L ET THE AND OF DI DEL DELLA DELLE DEI E Y EL LOS LAS DA DO DOS A AU AUX EN IN'.split())
df=collections.Counter()
for r in R:
    r['t']=set(norm(r['n'])); df.update(r['t'])
N=len(R)
def idf(t): return math.log(N/(df[t])) if df.get(t) else 0
out=[]
for x in W:
    if x['id'] in M: continue
    T=[t for t in set(norm(x['name'])+norm(x.get('mk') or x.get('maker') or '')) if t not in STOP and len(t)>1]
    cand=collections.defaultdict(float); why=collections.defaultdict(list)
    for r in R:
        s=0;w=[]
        for t in T:
            if t in r['t']: s+=idf(t); w.append(t)
        if s>0:
            k=(r['b'],r['k'][:14]); 
            if s>cand[k]: cand[k]=s; why[k]=w
    tot=sum(math.log(N/max(1,df.get(t,1))) for t in T) or 1
    best=sorted(cand.items(),key=lambda kv:-kv[1])[:4]
    best=[(k,s) for k,s in best if s>=6.5 and s/tot>=0.30]
    if best: out.append((x['id'],ours.state(x),x['name'],round(tot,1),[(k[0],k[1],round(s,1)) for k,s in best]))
for o in out:
    print(o[1],o[0][2:],'|',o[2],'|',o[3]); 
    for b in o[4]: print('      ',b[2],b[0],'['+b[1]+']')
print(len(out))

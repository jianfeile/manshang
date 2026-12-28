import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
from s61 import get
from wen import ZI,BIE
from huan import HUAN
ln=lambda s: len([c for c in s if not c.isspace()])
LIM={'one':(14,36),'what':(30,95),'money':(20,85),'now':(25,95),'get':(8,42),'cmp':(15,62),'alt':(1,26),'label':(1,44)}
allp={round(r['p'],2) for r in R}
bad=0
def mk(t):
    global bad
    i,p,fs,sk=t
    x=ids.get('w-'+i)
    if x is None: print('!! 没这款',i); bad+=1; return None
    try: s=get(x,p)
    except Exception as e: print('!! 没这段',i,p,repr(e)); bad+=1; return None
    n=s
    for a,b in fs:
        c=s.count(a)
        if c!=1: print('!! 原文出现',c,'次',i,p,'「',a,'」|',s); bad+=1; return None
        if n.count(a)!=1: print('!! 换的时候撞了',i,p,a); bad+=1; return None
        n=n.replace(a,b)
    for k in sk:
        if str(k) not in bysku: print('!! 没这个 SKU',i,p,k); bad+=1
    m=re.match(r'text\.(\w+)',p)
    if m and m[1] in LIM:
        lo,hi=LIM[m[1]]
        if not lo<=ln(n)<=hi: print('!! 长度',ln(n),'不在',lo,hi,i,p,n); bad+=1
    return s,n
import re
if __name__=='__main__':
    which=sys.argv[1]
    for t in (ZI if which=='z' else BIE):
        r=mk(t)
        if r:
            s,n=r
            print(f"{t[0]} {t[1]} [{ln(n)}]\n   旧 {s}\n   新 {n}\n   据 "+' ## '.join(show(bysku[str(k)]) for k in t[3]))
    print('毛病',bad, 'ZI',len(ZI),'BIE',len(BIE))

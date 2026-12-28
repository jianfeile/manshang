import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
# 没收的名字里，有没有其实是我们收了的酒（拼法不一样）：跟已认领的名字比相似度，再跟我们的英文名比
import sys,re,collections,difflib
sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
from tj import mis,own
from s70 import nz,GEN
L={}
for r in mis: L.setdefault(r['b'],r)
O=list(own)
def k(s): return ' '.join(sorted(t for t in nz(s).split()))
KO={o:k(o) for o in O}
out=[]
for b,r in L.items():
    kb=k(b); best=sorted(((difflib.SequenceMatcher(None,kb,v,autojunk=False).ratio(),o) for o,v in KO.items()),reverse=True)[:1][0]
    out.append((best[0],b,best[1],own[best[1]],r['sku'],r['p']))
out.sort(reverse=True)
if __name__=='__main__':
    for o in out:
        if o[0]>=.80: print(round(o[0],2),'|',o[1],o[4],f'{o[5]:g}','|',o[2],'→',o[3][2:])

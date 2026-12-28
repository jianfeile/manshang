import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
from kw import KW
import re
N=[x for x in W if not x.get('now')]
def hits(a): return [r for r in R if re.search(KW[a],r['n'])]
if __name__=='__main__':
    print(len(N),len(KW),set(x['id'][2:] for x in N)-set(KW),set(KW)-set(x['id'][2:] for x in N))
    z=[]
    for x in N:
        k=KW[x['id'][2:]]; H=hits(x['id'][2:]); rr=[r for r in H if r['red']]
        if not H: z.append(x['id'][2:]); continue
        print('##',x['id'][2:],x['zh'],'|',x['name'],'| 词',k,'| 命中',len(H),'红',len(rr))
        for r in (rr or H)[:9]: print('    ',r['n'],f"{r['l']:g}L",f"{r['p']:g}",r['sku'],r['c'][:3],'' if r['red'] else r['k'])
    print('没命中',len(z),z)

import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from bc import *; from ours import *; from map import M
import collections
R=load.__globals__  # noqa
import bc, ours
R=bc.load(); W=ours.load(); ids={x['id']:x for x in W}
red=[r for r in R if 'Red Wine' in r['k']]
B=collections.defaultdict(list)
for r in red: r['b'],r['v'],r['cut']=split(r); B[r['b']].append(r)
print('ids in map',len(M),'bad id',[i for i in M if i not in ids])
miss=[(i,b) for i,L in M.items() for b in L if b not in B]
print('names not in the list:',miss)
inv=collections.defaultdict(list)
for i,L in M.items():
    for b in L: inv[b].append(i)
print('one name to two wines:',{b:i for b,i in inv.items() if len(i)>1})
bcids={x['id'] for x in W if any(isbc(p) for _,_,p in entries(x))}
print('BC-priced wines not in map:',sorted(bcids-set(M)))
print('in map, no BC price now:',sorted((i,state(ids[i])) for i in set(M)-bcids))
print('rows covered',sum(len(B[b]) for b in inv))

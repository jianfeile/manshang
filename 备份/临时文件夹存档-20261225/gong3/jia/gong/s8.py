import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from bc import *
import collections
R=load()
rp=[r for r in R if 'REPACK' in r['n']]
print('repack rows',len(rp))
red=[r for r in R if 'Red Wine' in r['k']]
for r in rp:
    if 'Red Wine' in r['k']:
        base=re.sub(r'^\(REPACK\)\s*','',r['n'])
        same=[s for s in red if s is not r and s['n'][:40]==base[:40]]
        print(r['n'],r['l'],r['q'],r['p'],r['sku'],'|| twins:',[(s['n'],s['p'],s['l'],s['sku']) for s in same][:4])
# prefix words
print(collections.Counter(re.match(r'^\(?[A-Z]+\)?',r['n']).group(0) if re.match(r'^\(',r['n']) else '' for r in red).most_common(10))
# exact dup names
d=collections.defaultdict(list)
for r in red: d[(r['n'],r['l'],r['q'])].append((r['sku'],r['p'],r['a'],r['upc']))
print('dup names',sum(1 for v in d.values() if len(v)>1))
for k,v in list(d.items()):
    if len(v)>1: print(k,v)

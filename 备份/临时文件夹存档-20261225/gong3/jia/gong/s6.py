import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from bc import *
import collections
R=load()
red=[r for r in R if 'Red Wine' in r['k']]
print('red rows',len(red))
print('litres',collections.Counter(r['l'] for r in red).most_common())
print('units',collections.Counter(r['q'] for r in red).most_common())
print('q>1:',[(r['n'],r['l'],r['q'],r['p']) for r in red if r['q']>1])
print('maxlen',max(len(r['n']) for r in R), collections.Counter(len(r['n']) for r in red).most_common(5), sorted(collections.Counter(len(r['n']) for r in red).items())[-8:])
print('name len>=58'); 
for r in red:
    if len(r['n'])>=59: print('  ',len(r['n']),repr(r['n']),r['sku'])
one=[r for r in red if r['q']==1 and r['l']==0.75]
print('one bottle 750',len(one))
print('years none',sum(1 for r in one if not year(r['n'])),'one',sum(1 for r in one if len(year(r['n']))==1),'multi',[r['n'] for r in one if len(year(r['n']))>1])
print(collections.Counter(r['c'] for r in one).most_common())
print('alcohol none',sum(1 for r in red if r['a'] is None), sorted(set(r['a'] for r in red if r['a'] is not None)))

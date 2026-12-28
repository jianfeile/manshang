import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
import re
print('red rows',len(red),collections.Counter(r['c'] for r in red).most_common(14))
print('red with full year in name',sum(1 for r in red if bc.YR.search(r['n'])))
print('non-1-bottle red',sum(1 for r in red if r['q']!=1))
def g(rx,only=None):
    print('---',rx)
    for r in R:
        if re.search(rx,r['n']): print('   ',show(r),'|',r['k'],'| line',r['i'])
g('CLINET'); g('BOYD'); g('GUADO|BRUCIATO'); g('CHATEAU LAFLEUR|LAFLEUR'); g('MUSAR'); g('APOTHIC'); g('DON MELCHOR'); g('ANGELIQUE DE MONBOUSQUET|MONBOUSQUET')

import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
import re
def f(rx,**k):
    for r in R:
        if re.search(rx,r['n']): print('   ',show(r),'|',r['k'],'| line',r['i'])
print('## mondavi vint'); f(r'VINT|WOODBRIDGE|MONDAVI')
print('## ferriere'); f(r'FERRIERE')
print('## cantenac brown'); f(r'CANTENAC BROWN')
print('## marquis de terme'); f(r'MARQUIS DE TERME')
print('## belgrave'); f(r'BELGRAVE')
print('## kirwan'); f(r'KIRWAN')
print('## canon'); f(r'CHATEAU CANON')
print('## eglise clinet'); f(r'EGLISE CLINET')
print('## frontera'); f(r'FRONTERA')
print('## cedre'); f(r'CEDRE')
print('## busso prunotto'); f(r'PRUNOTTO')
print('## anything with pack words in the red class, 750ml q=1')
for r in red:
    if ml(r)==750 and r['q']==1 and re.search(r'YEAR OF|GIFT|PACK\b|CASE|CAISSE|MAGNUM|1\.5|\b3L|\bOWC\b|MIXED|ASSORT|COFFRET|COLLECTION|TRIO|DUO|SET\b|BOX|WOODEN|VERTICAL|BOTTLE',r['n']): print('   ',show(r),'|',r['c'],'| line',r['i'], '| 对到', [i for i in M if r['b'] in M[i]])
print('## q>1 rows in matched set')
for i in M:
    for r in rows(i):
        if r['q']!=1: print('   ',i,show(r))

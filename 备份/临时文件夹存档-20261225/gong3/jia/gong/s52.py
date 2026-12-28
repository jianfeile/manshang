import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
from kw import KW
import re
NN=[x['id'][2:] for x in W if not x.get('now')]
print('no-price',len(NN),'no keyword yet',[i for i in NN if i not in KW],'extra',[i for i in KW if i not in NN])
tot=0
for i in NN:
    rx=re.compile(KW.get(i,'^$')); H=[r for r in R if rx.search(r['n'])]
    if H:
        tot+=1
        print('##',i,ids['w-'+i]['zh'],'|',ids['w-'+i]['name'],'|',ids['w-'+i].get('maker'))
        for r in H[:14]: print('      ',show(r),'|',r['k'],'| line',r['i'])
        if len(H)>14: print('       ...',len(H))
print('with some hit',tot)

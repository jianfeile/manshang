import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
for i in 'boyd-cantenac clinet apothic-red whitehaven-pinot-noir stoneleigh-pinot-noir garzon-balasto muga-reserva riscal-reserva prunotto-barolo black-hills-nota-bene mission-hill-oculus col-dorcia-brunello camensac beaucastel altair-sideral san-pedro-1865-carmenere'.split():
    x=ids['w-'+i]
    print('==',i,'vin',x.get('vin'),'y0-y1',x.get('y0'),x.get('y1'),'abv',x.get('abv'))
    for box,k,p in ours.entries(x): print('   ',box,k,{a:b for a,b in p.items() if a not in('u','d')})
    for r in sorted(rows(x['id']),key=lambda r:(r['l'],r['v'] or 0)): print('        ',show(r))

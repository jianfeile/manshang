import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
for i in 'casanova-di-neri-tenuta-nuova chandon-briailles-pernand condello-predappio don-melchor durfort-vivens faiveley-nuits-porets jp-chenet le-pin rivera-il-falcone delas-saint-esprit'.split():
    x=ids['w-'+i]
    print('==',i,'|',x['name'],'| vin',x.get('vin'),'y',x.get('y0'),x.get('y1'),'abv',x.get('abv'),'ps',len(x.get('ps') or []))
    for box,k,p in ours.entries(x): print('   ',box,k,{a:b for a,b in p.items() if a not in('u',)})
    for r in sorted(rows(x['id']),key=lambda r:(r['l'],r['v'] or 0)): print('        ',show(r),'line',r['i'],r['k'])
    for f in x.get('fact') or []:
        s=json.dumps(f,ensure_ascii=False)
        if 'BC' in s or 'bc.ca' in s or '加元' in s: print('      FACT',s[:300])

import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
L='marchese-antinori-riserva borsao-garnacha capcanes-mas-donis chapoutier-roussillon-villages bonterra-estate-cabernet fontanafredda-barolo trapiche-oak-cask-malbec gerard-bertrand-cote-des-roses drouhin-cote-de-beaune-villages lagrange-saint-julien saint-verny-privilege tedeschi-amarone hahn-pinot rosemount-diamond-shiraz beausejour-duffau bv-georges-de-latour jp-chenet rolet-arbois-trousseau duboeuf-nouveau mcguigan-black-label-shiraz jacobs-creek delas-saint-esprit'.split()
for i in L:
    x=ids['w-'+i]
    print('=====',i,'|',x['name'],'|',x['maker'],'| abv',x.get('abv'),'| vin',x.get('vin'))
    print('  now',{k:v for k,v in (x.get('now') or {}).items() if k!='u'})
    for p in x.get('ps') or []: print('   ps',{k:v for k,v in p.items() if k!='u'})
    print('  what:',' '.join(x['text'].get('what') or [])[:420])
    print('  money:',' '.join(x['text'].get('money') or [])[:300])
    f=x.get('fact') or []
    for q in (f if isinstance(f,list) else [f]):
        s=json.dumps(q,ensure_ascii=False)
        if 'BC' in s or 'data.gov.bc' in s: print('  FACT',s[:500])

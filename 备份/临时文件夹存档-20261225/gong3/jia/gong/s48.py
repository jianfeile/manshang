import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
import re
def strs(o,path=''):
    if isinstance(o,str): yield path,o
    elif isinstance(o,list):
        for i,v in enumerate(o): yield from strs(v,f'{path}[{i}]')
    elif isinstance(o,dict):
        for k,v in o.items(): yield from strs(v,f'{path}.{k}' if path else k)
for k in '''campo-viejo-tempranillo la-rioja-alta-904 kir-yianni-kali-riza louis-latour-bourgogne bouchard-aine-bourgogne jadot-clos-des-ursules la-fiole-du-pape masi-campofiorin villa-antinori-rosso santa-carolina-winemakers-cabernet catena-alta-malbec bousquet-malbec george-wyndham-bin-555 taylors-estate-cabernet castillo-de-molina-cabernet gabbiano-chianti-classico yering-station salentein matetic-eq chapoutier-roussillon-villages rolet-arbois-trousseau santa-rita-120-cabernet carmen-gran-reserva-cabernet spier-signature-merlot zuccardi-concreto courcel-pommard-rugiens canon eglise-clinet belgrave kirwan marquis-de-terme ferriere mondavi-napa-cabernet viu-manent terrunyo-carmenere luis-pato-baga'''.split():
    x=ids['w-'+k]
    print('##',k,'|',x['zh'],'| BC:',[(b,p['p'],p.get('v')) for b,_,p in ours.entries(x) if ours.isbc(p)])
    for p,s in strs({'text':x['text'],'fact':x['fact']}):
        if s.startswith('http') or '.src' in p: continue
        if re.search(r'加元|BC|加拿大',s): print('    ',p,'|',s)

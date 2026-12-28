import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
from s61 import get
P='''casillero-carmenere text.money[0] fact[2][0]
leyda-reserva-pinot-noir text.one text.money[0] text.money[1] text.alt[0][1] fact[0][0]
san-pedro-1865-carmenere text.money[0] fact[0][0]
nicolas-catena-zapata text.money[0] fact[1][0] fact[5][0]
alamos-malbec text.money[0] text.alt[0][1] fact[0][0]
luigi-bosca-malbec text.money[0] text.money[1] fact[1][0]
garzon-balasto text.money[0] text.get fact[1][0]
gato-negro-cabernet text.money[0] fact[0][0]
babich-marlborough-pinot-noir text.money[0] fact[0][0]
stoneleigh-pinot-noir text.money[0] fact[0][0]
dona-paula text.money[0] fact[0][0]
altair-sideral text.money[0] text.alt[0][1] fact[0][0]
grao-vasco-dao text.money[0] text.money[1] fact[0][0]
pascual-toso-estate-malbec text.money[0] fact[0][0]
elsa-bianchi-malbec text.money[0] text.alt[0][1] fact[0][0]
mission-hill-oculus text.money[0] text.money[1] text.alt[0][1] fact[0][0]
black-hills-nota-bene text.one text.money[0] text.get text.alt[0][1] fact[0][0]
campo-viejo-tempranillo text.money[0] fact[1][0]
la-rioja-alta-904 fact[7][0]
kir-yianni-kali-riza text.money[0] text.alt[0][1] fact[0][0]
louis-latour-bourgogne text.money[0] fact[0][0]
bouchard-aine-bourgogne fact[3][0]
jadot-clos-des-ursules text.cmp fact[1][0] fact[5][0]
la-fiole-du-pape fact[2][0]
masi-campofiorin fact[2][0]
villa-antinori-rosso text.label[4][1] fact[2][0]
santa-carolina-winemakers-cabernet text.money[1] fact[5][0]
catena-alta-malbec fact[5][0]
bousquet-malbec text.money[1] fact[0][0]
george-wyndham-bin-555 text.money[0] fact[1][0]
taylors-estate-cabernet text.money[0] fact[4][0]
castillo-de-molina-cabernet text.money[0] fact[4][0]
gabbiano-chianti-classico text.money[0] fact[1][0]
yering-station-yarra-valley-pinot-noir text.money[0] fact[1][0]
salentein-reserve-malbec fact[3][0]
matetic-eq-pinot-noir text.money[0] fact[4][0]
chapoutier-roussillon-villages text.money[0] fact[1][0]
rolet-arbois-trousseau fact[0][0]
santa-rita-120-cabernet text.money[0] fact[0][0]
carmen-gran-reserva-cabernet text.money[0] fact[0][0]
spier-signature-merlot text.money[0] fact[0][0]
zuccardi-concreto text.money[0] fact[1][0]
courcel-pommard-rugiens text.money[0] fact[1][0]
canon text.money[1] fact[6][0]
eglise-clinet text.get fact[4][0]
belgrave text.get fact[0][0]
kirwan text.get fact[5][0]
marquis-de-terme text.get fact[0][0]
ferriere text.money[1] fact[5][0]
mondavi-napa-cabernet fact[1][0]
luis-pato-baga text.money[0]
viu-manent-gran-reserva-malbec text.alt[2][1]
terrunyo-carmenere text.alt[1][1]
cantenac-brown text.money[0]'''
import difflib
for l in P.splitlines():
    a=l.split(); i='w-'+a[0]
    if i not in ids:
        c=[k for k in ids if a[0].split('-')[0] in k]; print('!! 没有',i,c[:12]); continue
    x=ids[i]; print('##',a[0],x['zh'],'vin',x.get('vin'))
    for p in a[1:]:
        try: print('  ',p,'|',get(x,p))
        except Exception as e: print('  ',p,'!!',type(e).__name__)

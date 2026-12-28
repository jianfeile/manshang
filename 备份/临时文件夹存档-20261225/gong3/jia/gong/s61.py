import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
P='''mouton-cadet fact[2][0]
jadot-bourgogne fact[1][0]
yellow-tail-shiraz fact[3][0]
casillero-cabernet fact[2][0]
montes-alpha-cabernet fact[1][0]
the-wolftrap text.money[0] fact[1][0]
the-chocolate-block text.money[1] fact[1][0]
olivier text.money[0] fact[2][0]
gloria fact[2][0]
pey-la-tour text.money[0] fact[0][0]
cvne-imperial fact[2][0]
boutari-naoussa text.money[0] fact[0][0]
louis-bernard-cotes-du-rhone text.money[1] fact[4][0]
jamet-cote-rotie text.money[1] fact[4][0]
la-vieille-ferme text.money[0] fact[3][0]
cedre-cahors text.money[0] fact[1][0]
allegrini-amarone text.money[0] fact[2][0]
nipozzano-riserva text.money[0] fact[2][0]
rocca-delle-macie-chianti-classico text.money[0] fact[4][0]
altesino-rosso-di-montalcino text.money[0] fact[0][0]
boscarelli-vino-nobile text.money[0] fact[4][0]
cono-sur-bicicleta-pinot-noir fact[1][0]
trivento-reserve-malbec text.money[1] fact[1][0]
zuccardi-serie-a-malbec text.money[0] fact[2][0]
bolla-valpolicella text.money[0] fact[0][0]
whitehaven-pinot-noir text.money[0] fact[1][0]
mollydooker-boxer fact[4][0]
yellow-tail-merlot fact[4][0]
lindemans-bin-45 text.money[0] fact[1][0]
penfolds-128 fact[3][0]
periquita text.money[0] fact[1][0]
drouhin-clos-des-mouches text.money[0] fact[1][0] fact[7][0]
beaucastel text.money[0] fact[1][0]
riscal-reserva fact[8][0]
catena-argentino text.money[0] fact[1][0]
boyd-cantenac text.money[0] text.get fact[0][0]
camensac text.money[0] text.get fact[0][0]
siran text.money[1] fact[1][0]
clinet fact[5][0]
muga-reserva text.get fact[2][0]
prunotto-barolo text.money[0] text.money[1] fact[1][0]
castello-di-ama text.money[0] fact[0][0] fact[2][0]'''
def get(o,path):
    import re
    for m in re.finditer(r'([A-Za-z_]+)|\[(\d+)\]',path):
        o=o[m[1]] if m[1] else o[int(m[2])]
    return o
if __name__=='__main__':
    for l in P.splitlines():
        a=l.split(); x=ids['w-'+a[0]]; print('##',a[0],x['zh'],'vin',x.get('vin'),'pct',x.get('pct'))
        for p in a[1:]: print('  ',p,'|',get(x,p))

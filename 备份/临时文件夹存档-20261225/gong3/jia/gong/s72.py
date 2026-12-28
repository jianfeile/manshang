import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
# 用着的每一行：名字里有没有我们这边没有的词（副牌、别的系列会露出来）
import sys,json,re,collections
sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
from s70 import nz
O=(_CAO + '/gong3/jia/')
he=json.load(open(O+'bc-he.json',encoding='utf8'))
U=collections.defaultdict(set)
for d in he['对得上的']: U[d['id']]|=set(d['SKU'])
for g in he['要改']: U[g['id']]|={q['SKU'] for q in g['依据']}
G=set('''CHATEAU CHATAEU CH DOMAINE DOM DOMAINES DE DU DES D LA LE LES L ET AND THE OF DI DEL DELLA DELLE DEI DA DO DOS EL LOS LAS EN ROUGE RED ROSSO TINTO RG REPACK
CABERNET SAUVIGNON MERLOT PINOT NOIR SYRAH SHIRAZ MALBEC GRENACHE GARNACHA TEMPRANILLO SANGIOVESE NEBBIOLO BARBERA ZINFANDEL CARMENERE FRANC NERO PRIMITIVO CORVINA MOURVEDRE TANNAT CINSAULT CARIGNAN PETIT VERDOT PINOTAGE GAMAY
ST SAINT EMILION ESTEPHE JULIEN PAUILLAC MARGAUX POMEROL PESSAC LEOGNAN HAUT MEDOC BORDEAUX SUPERIEUR FRONSAC LISTRAC MOULIS GRAVES LALANDE CASTILLON FRANCS COTES COTE BLAYE BOURG
CHIANTI CLASSICO BAROLO BARBARESCO BRUNELLO MONTALCINO TOSCANA BOLGHERI SUPERIORE RIOJA RIBERA DUERO PRIORAT RESERVA RISERVA GRAN CRIANZA MENDOZA BAROSSA VALLEY NAPA SONOMA CALIFORNIA RHONE BEAUNE NUITS GEORGES CHATEAUNEUF PAPE HERMITAGE CROZES GIGONDAS VACQUEYRAS BOURGOGNE GRAND CRU 1ER VOSNE ROMANEE GEVREY CHAMBERTIN AMARONE VALPOLICELLA SICILIA TERRE SICILIANE PUGLIA DOURO DAO ALENTEJO MARLBOROUGH CENTRAL OTAGO COLCHAGUA MAIPO MAULE COUNTY WINERY WINES ESTATE VINEYARDS VINEYARD BODEGA BODEGAS CELLARS'''.split())
n=0
for i in sorted(U):
    x=ids[i]; O2=set(nz(' '.join([x['name'],x['maker'],' '.join(str(a) for a in x.get('aka') or [])])).split())
    for b in sorted({bysku[s]['b'] for s in U[i]}):
        e=[t for t in nz(b).split() if t not in G and t not in O2 and not t.isdigit() and len(t)>1]
        if e: n+=1; print(i[2:],'|',x['name'],'|',b,'| 多',' '.join(e))
print(n)

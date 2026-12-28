import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
from tj import own
import re,unicodedata
def fold(s): return re.sub(r'[^A-Z0-9 ]',' ',unicodedata.normalize('NFKD',s.replace('’',"'").replace('œ','oe').replace('ß','ss').replace('ø','o')).encode('ascii','ignore').decode().upper().replace("'",' '))
un=[r for r in red if r['b'] not in own]
tok=collections.defaultdict(set)
for k,r in enumerate(un):
    for t in set(fold(r['b']).split()): tok[t].add(k)
STOP=set('CHATEAU DOMAINE DOMAINES CLOS VINA VINAS BODEGA BODEGAS CASTELLO TENUTA TENUTE CANTINA CANTINE FATTORIA PODERE AZIENDA AGRICOLA ESTATE ESTATES WINERY WINES WINE VINEYARD VINEYARDS CELLARS CELLAR FAMILY FRERES FILS PERE MAISON SAINT SAN SANTA SANT CASA VIEUX GRAND GRANDE ROUGE RED PINOT NOIR CABERNET SAUVIGNON MERLOT SYRAH SHIRAZ MALBEC RESERVE RESERVA RISERVA CRU CLASSICO CHIANTI BAROLO BRUNELLO MONTALCINO BOURGOGNE COTES COTE RHONE VALLEY HILLS CREEK RIVER ROSSO TOSCANA CARMENERE TEMPRANILLO GARNACHA MONTE VILLA QUINTA BLACK WHITE PROPRIETARY BLEND SELECTION OLD VINE VINES MOUNT MOUNTAIN SPRING NAPA SONOMA BLANC NOIRE LOUIS JEAN PIERRE PAUL MICHEL HENRI ROBERT MARIE CHARLES GEORGES JACQUES PHILIPPE MARQUES CASTILLO CONDE BARON COMTE NUITS BEAUNE VILLAGES'.split())
n=0
for x in W:
    if x['id'] in M: continue
    T=set(fold(x['name']+' '+(x.get('maker') or '')).split())-STOP
    T={t for t in T if len(t)>=4 and 0<len(tok.get(t,()))<=14}
    if not T: continue
    sc=collections.Counter()
    for t in T:
        for k in tok[t]: sc[k]+=1
    best=max(sc.values()); need=2 if len(T)>=3 else 1
    H=[k for k,v in sc.items() if v>=max(need,best)]
    if not H: continue
    n+=1; print('##',x['id'][2:],'|',x['name'],'|',sorted(T))
    for k in sorted(H,key=lambda k:un[k]['b'])[:7]: print('      ',show(un[k]))
print(n)

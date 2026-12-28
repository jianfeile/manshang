import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
import re
claimed={b for i in M for b in M[i]}
STOP=set('''CHATEAU CH DOMAINE DOM DE DU DES LA LE LES D L ET AND THE OF RED WINE ROUGE RG GRAND CRU CLASSE 1ER ST SAINT EMILION JULIEN ESTEPHE PAUILLAC MARGAUX POMEROL PESSAC LEOGNAN HAUT MEDOC MOULIS LISTRAC GRAVES BORDEAUX SUPERIEUR
CABERNET SAUVIGNON MERLOT SHIRAZ SYRAH PINOT NOIR MALBEC CARMENERE SANGIOVESE TEMPRANILLO GARNACHA GRENACHE ZINFANDEL RESERVE RESERVA RISERVA GRAN CRIANZA CLASSICO CHIANTI BAROLO BARBARESCO BRUNELLO DI MONTALCINO ROSSO TOSCANA AMARONE DELLA VALPOLICELLA
RIOJA NAPA VALLEY VINEYARD VINEYARDS ESTATE CELLARS WINERY WINES BODEGAS BODEGA VINA TENUTA CASTELLO FATTORIA PODERE CANTINA MENDOZA MAIPO COLCHAGUA BAROSSA COONAWARRA MARLBOROUGH CENTRAL OTAGO CALIFORNIA SONOMA COUNTY RIBERA DEL DUERO RHONE COTES COTE CROZES HERMITAGE CHATEAUNEUF PAPE GIGONDAS BOURGOGNE BEAUNE NUITS
BLEND ORGANIC VEGAN SINGLE OLD VINE VINES UCO ALTO BIN SUPERIORE DOC DOCG AOC IGT NEW ZEALAND AUSTRALIA CHILE ARGENTINA ITALY FRANCE SPAIN PORTUGAL FAMILY DOLCETTO BARBERA ALBA ASTI NEBBIOLO LANGHE BIANCO'''.split())
def tk(b): return [t for t in re.findall(r"[A-Z0-9]+",b) if t not in STOP and len(t)>1]
base=collections.defaultdict(list)
for r in red: base[r['b']].append(r)
un={b:set(tk(b)) for b in base if b not in claimed}
for i in M:
    x=ids[i]; T=set()
    # 我们这款认下的名字里的特征词；要求全部特征词里至少命中一个“少见的词”
    for b in M[i]: T|=set(tk(b))
    freq=collections.Counter()
    hit=[]
    for b,s in un.items():
        c=T&s
        if not c: continue
        rare=[t for t in c if sum(1 for z in un.values() if t in z)<=14]
        if rare: hit.append((b,rare))
    if hit:
        print('##',i[2:],x['zh'],'|认下:',' ;; '.join(M[i]))
        for b,rare in sorted(hit): print('      ',b,'|',','.join(rare),'|',','.join(sorted({str(r['v'] or '') for r in base[b]})),'|',','.join(sorted({f"{r['l']:g}" for r in base[b]})))

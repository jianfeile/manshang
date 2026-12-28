import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
# 再撒一遍网：我们没有 BC 价的款 × 价目表里没人认领的名字，按少见的词打分
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
from tj import mis
from why import *
import re,unicodedata,math
def nz(s): return re.sub(r'[^A-Z0-9 ]+',' ',unicodedata.normalize('NFKD',s.replace('œ','oe').replace('ß','ss')).encode('ascii','ignore').decode().upper())
GEN=set('''CHATEAU DOMAINE DOM DE DU DES LA LE LES L D ET AND THE OF DI DEL DELLA DELLE DEI DA DO DOS IL I E Y EL LOS LAS EN AU AUX SUR A ROUGE RED ROSSO TINTO NOIR WINE WINES WINERY VINEYARD VINEYARDS ESTATE ESTATES BODEGA BODEGAS CANTINA CANTINE TENUTA TENUTE CASTELLO CASA VINA VINHO QUINTA CAVE CAVES CUVEE GRAND CRU 1ER PREMIER RESERVE RESERVA RISERVA GRAN SELECTION SELECCION CABERNET SAUVIGNON MERLOT PINOT SYRAH SHIRAZ MALBEC GRENACHE GARNACHA TEMPRANILLO SANGIOVESE NEBBIOLO BARBERA ZINFANDEL CARMENERE FRANC BLEND ORGANIC BIO DOC DOCG AOC IGT IGP CLASSICO SUPERIORE SUPERIEUR VIEILLES VIGNES OLD VINES VALLEY NAPA SONOMA CALIFORNIA BORDEAUX BOURGOGNE ST SAINT SAN SANTA PAUILLAC MARGAUX POMEROL EMILION JULIEN ESTEPHE PESSAC LEOGNAN MEDOC HAUT CHIANTI BAROLO BARBARESCO BRUNELLO MONTALCINO TOSCANA RIOJA RIBERA DUERO MENDOZA BAROSSA COTE COTES RHONE NUITS BEAUNE GEORGES CHIANTI AMARONE VALPOLICELLA REPACK FILS PERE FRERES MAISON'''.split())
def tk(s): return {t for t in nz(s).split() if len(t)>2 and t not in GEN and not re.fullmatch(r'\d+',t)}
L=collections.defaultdict(list)
for r in mis: L[r['b']].append(r)
O=[x for x in W if not any(ours.isbc(p) for _,_,p in ours.entries(x))]
T={b:tk(b) for b in L}; U={x['id']:tk(x['name']) for x in O}
df=collections.Counter(t for s in T.values() for t in s)+collections.Counter(t for s in U.values() for t in s)
known={(a,str(s)) for a,(t,S) in WHY.items() for s in S}|{(a,str(s)) for a,S,t in BUSHI for s in S}|{(a,str(s)) for a,s,t in NABUZHUN}
P=[]
for x in O:
    for b,s in T.items():
        c=U[x['id']]&s
        if not c: continue
        w=sum(1/math.log(2+df[t]) for t in c); m=len(c)/max(1,min(len(U[x['id']]),len(s)))
        P.append((round(w*m,2),x['id'][2:],x['name'],b,sorted(c),L[b][0]['sku'],L[b][0]['p']))
P.sort(key=lambda t:-t[0])
if __name__=='__main__':
    lo,hi=float(sys.argv[1]),float(sys.argv[2])
    Q=[p for p in P if lo<=p[0]<hi]; print(len(O),len(P),len(Q))
    for p in Q: print(p[0],'#' if (p[1],p[5]) in known else ' ',p[1],'|',p[2],'|',p[3],'|',' '.join(p[4]),p[5],f'{p[6]:g}')

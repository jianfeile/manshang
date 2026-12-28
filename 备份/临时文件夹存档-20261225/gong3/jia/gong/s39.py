import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
import re
AP=re.compile(r"^(PAUILLAC|MARGAUX|ST\.? JULIEN|ST ESTEPHE|POMEROL|ST\.? EMILION|PESSAC.LEOGNAN|HAUT.MEDOC|MEDOC|MOULIS|LISTRAC|BORDEAUX|FRONSAC|CANON FRONSAC|LALANDE DE POMEROL|COTES DE (BORDEAUX|CASTILLON|BOURG|FRANCS)|CASTILLON|GRAVES|FRANCS|BLAYE|MONTAGNE)|^(CHATEAU|CHATEAUX|LE PETIT MOUTON|CHEVAL BLANC|VIEUX CHATEAU|DOMAINE DE CHEVALIER|RESERVE DE LA COMTESSE|CLOS L'EGLISE|LES PENSEES)")
bx=[r for r in red if r['c']=='FRANCE' and AP.search(r['b'])]
print('波尔多行',len(bx))
t=collections.defaultdict(collections.Counter)
for r in bx: t[r['v']][r['a']]+=1
for v in sorted(t,key=lambda z:z or 0): print(v,sum(t[v].values()),dict(sorted(t[v].items(),key=lambda z:-z[1])[:8]))
print('全部 13.0:',sum(1 for r in bx if r['a']==13),'/',len(bx))
# 对照：波尔多以外的法国红、意大利红 13.0 占比
for nm,s in (('法国其他',[r for r in red if r['c']=='FRANCE' and not AP.search(r['b'])]),('意大利',[r for r in red if r['c']=='ITALY']),('美国',[r for r in red if 'UNITED' in r['c']]),('西班牙',[r for r in red if r['c']=='SPAIN'])):
    print(nm,len(s),'13.0 占',round(sum(1 for r in s if r['a']==13)/len(s),3),'12.5 占',round(sum(1 for r in s if r['a']==12.5)/len(s),3))
# 同款同年份多个货号
g=collections.defaultdict(list)
for r in bx:
    if r['v']: g[(r['b'],r['v'],r['l'])].append(r)
m=[k for k in g if len(g[k])>1]
mix=[k for k in m if len({r['a'] for r in g[k]})>1]
one=[k for k in mix if 13.0 in {r['a'] for r in g[k]}]
ge=[k for k in one if max(r['a'] for r in g[k])>=14]
print('同款同年同瓶多货号',len(m),'度数不一致',len(mix),'其中一边是13.0',len(one),'另一边>=14',len(ge))
# 2020 的 12.5
g20=[k for k in mix if k[1]==2020 and 12.5 in {r['a'] for r in g[k]}]
print('2020 里 12.5 与别的并存',len(g20),[ (k[0][-30:],sorted({r['a'] for r in g[k]})) for k in g20][:12])
v20=[r for r in bx if r['v']==2020 and r['a']==12.5]; print(len(v20),'行 2020=12.5; sku',sorted(int(r['sku']) for r in v20))
print('2020=12.5 的里头也有别的货号写>=14 的',[ (k[0],sorted({r['a'] for r in g[k]})) for k in g20 if max(r['a'] for r in g[k])>=14])

import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
import re
d=json.load(open((_CAO + '/hong/内容/gong/bu4/p-bx05/bc.json'),encoding='utf8'))
rec=d['result']['records']; print('api rows',len(rec))
A=collections.Counter((r['PRODUCT_LONG_NAME'].strip(),float(r['PRODUCT_LITRES_PER_CONTAINER']),float(r['PRODUCT_PRICE'])) for r in rec)
pat=re.compile('ROTEBOEUF|CARDINALE|SOUTARD|TROTANOY|CLINET|NENIN|PETIT VILLAGE|PETIT-VILLAGE|BEAUREGARD|HOSANNA|LATOUR A POMEROL')
C=collections.Counter((r['n'].strip(),r['l'],r['p']) for r in red if pat.search(r['n'].upper()))
print('csv rows for same query',sum(C.values()))
print('only in api:',list((A-C).items()))
print('only in csv:',list((C-A).items()))

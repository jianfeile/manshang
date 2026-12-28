import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
import re
def g(*ws):
    print('---',ws)
    for r in R:
        if all(re.search(w,r['n']) for w in ws): print('   ',show(r),'|',r['c'],'|',r['k'],'| line',r['i'])
g('ANTINORI'); g('BORSAO'); g('CAPCANES'); g('BILA HAUT'); g('BONTERRA'); g('FONTANAFREDDA'); g('TRAPICHE'); g('GERARD BERTRAND','ROSES'); g('DROUHIN','COTE DE'); g('LAGRANGE')
g('PRIVILEGE'); g("AUVERGNE"); g('TEDESCHI'); g('HAHN'); g('ROSEMOUNT'); g('BEAUSEJOUR|BEAUSEHOUR'); g('BEAULIEU'); g('CHENET'); g('ROLET'); g('NOUVEAU'); g('DUBOEUF'); g('MCGUIGAN'); g("JACOB'S CREEK"); g('DELAS'); g('NEPRICA'); g('TORMARESCA'); g('OVERTURE')

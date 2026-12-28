import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
N=[x for x in W if not x.get('now')]
print(len(N))
for x in N: print(x['id'][2:],'|',x['name'],'|',x['zh'],'|',x['reg'],'|',len(x.get('ps') or []))

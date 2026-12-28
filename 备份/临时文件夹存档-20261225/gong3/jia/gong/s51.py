import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
NN=[x for x in W if not x.get('now')]
print(len(NN))
for x in NN: print(x['id'][2:],'|',x['zh'],'|',x.get('en') or x.get('orig') or x.get('fr') or '', '|', x.get('r') or x.get('reg') or '', '| vin',x.get('vin'),'| aka',x.get('aka'))
print({k for x in W[:50] for k in x})

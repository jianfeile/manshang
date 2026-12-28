import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
import re
for rx in ['EPENOTS','890|904|RIOJA ALTA','FREMIERS','CAVALIERE|GABBIANO','CASTELLO DI AMA','SANTA CAROLINA','LOS CARDOS|DONA PAULA','WAKEFIELD','DON DAVID','BOUSQUET','MCGUIGAN','LA FIOLE','BICICLETA']:
    print('---',rx)
    for r in R:
        if re.search(rx,r['n']): print('   ',show(r),'|',r['k'],r['i'])

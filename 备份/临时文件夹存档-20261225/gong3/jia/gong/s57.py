import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
from tj import own
import re
exec(open((_CAO + '/gong3/jia/gong/s56.py')).read().split('n=0')[0].split('from tj import own')[1])
n=0
for x in W:
    if x['id'] in M: continue
    mk=set(fold(x.get('maker') or x['name']).split())-STOP
    mk={t for t in mk if len(t)>=3 and t not in {'AND','THE','DEL','DES','LES','DI','DE','LA','LE','DU','VON','WEINGUT','SOCIETA','CAVE','COMPANY','GROUP','BROTHERS','SONS','FAMILIA','FAMILLE','GRUPO','VINI','VINHOS','CAVES','ADEGA','HERDADE','SCEA','EARL','SARL','INC','LTD'}}
    if not mk: continue
    H=[k for k,r in enumerate(un) if mk<=set(fold(r['b']).split())]
    if not H: continue
    n+=1; print('##',x['id'][2:],'|',x['name'],'|',sorted(mk))
    for k in sorted(H,key=lambda k:un[k]['b'])[:9]: print('      ',show(un[k]))
print(n)

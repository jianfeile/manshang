import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
import glob,re
for f in glob.glob((_CAO + '/hong/**/酒单.txt'),recursive=True):
    t=open(f,encoding='utf8').read(); L=[l for l in t.split('\n') if l.strip()]
    found={i for i in ids if re.search(r'(?<![\w-])'+re.escape(i)+r'(?![\w-])',t) or re.search(r'(?<![\w-])'+re.escape(i[2:])+r'(?![\w-])',t)}
    print(f,len(L),'ids in nei but not in list:',sorted(set(ids)-found))
print('wines',len(W),'no now',sum(1 for x in W if not x.get('now')))

import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
import re
exec(open((_CAO + '/gong3/jia/gong/s22.py')).read().split("allp=")[0].split("from core import *")[1])
prices=collections.defaultdict(list)
for r in R: prices[round(r['p'],2)].append(r)
n=0
for x in W:
    P={round(r['p'],2) for r in rows(x['id'])}
    for box in ('text','fact'):
        for path,s in strs(x.get(box),box):
            if s.startswith('http'): continue
            if not re.search('加元|BC|加拿大',s): continue
            for m in re.finditer(r'(?<![\d.])(\d[\d,]*\.\d{1,2})(?![\d.])',s):
                v=float(m.group(1).replace(',','')); tail=s[m.end():m.end()+6]; head=s[max(0,m.start()-12):m.start()]
                if re.match(r'\s*(加元|加币|欧|镑|英镑|美元|元|度|升|公顷|港|新|澳|倍|%|米|瓶|卢|兰特|个|克)',tail): continue
                if round(v,2) in P: continue
                n+=1; print(x['id'][2:],path,v,'|',s[max(0,m.start()-60):m.end()+25].replace('\n',' '))
print(n)

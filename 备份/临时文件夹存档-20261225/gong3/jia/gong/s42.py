import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
import re
def strs(o,path=''):
    if isinstance(o,str): yield path,o
    elif isinstance(o,list):
        for i,v in enumerate(o): yield from strs(v,f'{path}[{i}]')
    elif isinstance(o,dict):
        for k,v in o.items(): yield from strs(v,f'{path}.{k}' if path else k)
print('=== 正文里说 BC/加拿大店里有哪些年份（没写价的句子）')
n=0
for i in M:
    x=ids[i]; Y={r['v'] for r in rows(i)}
    for path,s in strs({'text':x['text']}):
        if s.startswith('http') or not re.search('BC|加拿大',s): continue
        for sen in re.split(r'[。；]',s):
            if not re.search('BC|加拿大',sen): continue
            ys=[int(y) for y in re.findall(r'(?<!\d)(19[4-9]\d|20[0-2]\d)(?!\d)',sen)]
            miss=[y for y in ys if y not in Y]
            if '加元' in sen and not miss: continue
            if not ys and '加元' in sen: continue
            n+=1; print(('XX ' if miss else 'ok '),i[2:],path,'|',sen,'| 提到',ys,'表里',sorted(y for y in Y if y),'缺' if miss else '',miss)
print(n)

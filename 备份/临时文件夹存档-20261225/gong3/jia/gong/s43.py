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
# 年份和价成对核：同一小句里“2020、2019 年份各 225.99 加元”
tot=0;bad=0
for i in M:
    x=ids[i]; rs=rows(i)
    for path,s in strs({'text':x['text'],'fact':x['fact']}):
        if s.startswith('http') or '加元' not in s: continue
        for sen in re.split(r'[。；]',s):
            # 一句里依次扫：年份组 -> 价
            last=[]
            for m in re.finditer(r'((?:(?:19[4-9]\d|20[0-2]\d)(?:、|和|到|，)?\s*)+)\s*(?:年份|年的|年)|(\d[\d,]*(?:\.\d+)?)\s*(?=加元|，|、|；|$|到|的|。)',sen):
                if m.group(1): last=[int(y) for y in re.findall(r'\d{4}',m.group(1))]
                elif m.group(2) and last:
                    p=float(m.group(2).replace(',',''))
                    if p<8 or p in(13,14,13.5,14.5,12.5) : continue
                    any_p=[r for r in rs if abs(r['p']-p)<.005]
                    if not any_p: continue   # 不是这款的价，前面已经核过
                    tot+=1
                    ok=[y for y in last if any(r['v']==y and abs(r['p']-p)<.005 for r in rs)]
                    if len(ok)<len(last):
                        bad+=1; print(i[2:],path,'|',sen,'|',last,p,'表里这价的年份',sorted({(r['v'] or 0,r['l']) for r in any_p}))
print(tot,bad)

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
for rx in ['BOURGOGNE PINOT NOIR - LOUIS LATOUR','PURPLE ANGEL','FOLLY','CHATEAU CANON 2','EGLISE CLINET','CHATEAU BELGRAVE','ROBERT MONDAVI','PRUNOTTO','SERRE NUOVE','CHATEAU PETIT VILLAGE','CHATEAU TROTANOY']:
    print('---',rx)
    for r in sorted((r for r in R if re.search(rx,r['n'])),key=lambda r:(r['b'],r['v'] or 0)): print('   ',show(r),'|',r['k'],'行',r['i'])
for i in ['w-canon','w-eglise-clinet','w-belgrave','w-drouhin-bourgogne','w-montes-alpha-m','w-mondavi-napa-cabernet','w-louis-latour-bourgogne']:
    x=ids[i]; print('##',i,x['zh'],'vin',x.get('vin'))
    for b,k,q in ours.entries(x): print('    ',b,k,{a:c for a,c in q.items() if a not in('u','d')})
    for p,s in strs({'text':x['text'],'fact':x['fact']}):
        if s.startswith('http'): continue
        if re.search('加拿大|BC|加元',s): print('        ',p,'|',s)
print('=== 说有几个年份的')
for x in W:
    for p,s in strs({'text':x['text']}):
        if re.search('加拿大|BC',s) and re.search('[两三四五六七八九十几]个年份',s): print(x['id'][2:],p,'|',s,'| 表里',sorted({r['v'] for r in rows(x['id']) if r['v']}))

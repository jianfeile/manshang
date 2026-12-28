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
num=re.compile(r'\d[\d,]*(?:\.\d+)?')
def cad(s):
    # 取“加元/加币/CAD”前面的数，也取用顿号、到、和 连着的数
    out=[]
    for m in re.finditer(r'(?:加元|加币|CAD)',s):
        seg=s[:m.start()]
        t=re.search(r'((?:\d[\d,]*(?:\.\d+)?\s*(?:、|到|至|和|–|-|~|，|或)\s*)*\d[\d,]*(?:\.\d+)?)\s*(?:多|上下|左右|出头|来)?\s*$',seg)
        if t:
            for n in num.findall(t.group(1)): out.append((float(n.replace(',','').rstrip('.')),m.start()))
        else: out.append((None,m.start()))
    return out
allp=collections.defaultdict(list)
for r in R: allp[round(r['p'],2)].append(r)
tot=0;good=0;bad=[]
for x in W:
    P={round(r['p'],2) for r in rows(x['id'])}
    for box in ('text','fact','now','ps'):
        o=x.get(box)
        if box in('now','ps'): continue
        for path,s in strs(o,box):
            if '加元' not in s and '加币' not in s and 'CAD' not in s: continue
            for n,pos in cad(s):
                tot+=1
                if n is not None and round(n,2) in P: good+=1
                else: bad.append((x['id'],path,n,s))
print('CAD numbers in text/fact',tot,'match rows of that wine',good,'others',len(bad))
seen=set()
for i,path,n,s in bad:
    hint=[r['n']+' '+r['sku'] for r in allp.get(round(n,2),[])] if n is not None else []
    # 提示：同价且名字里有这款酒某个词的行
    toks=set(re.findall(r'[A-Z]{4,}',re.sub(r"[^A-Za-z ]",' ',__import__('unicodedata').normalize('NFKD',ids[i]['name']+' '+(ids[i].get('maker') or ''))).upper()))-{'CHATEAU','DOMAINE','CABERNET','SAUVIGNON','ROUGE','GRAND','CRU','PINOT','NOIR','RESERVE','RESERVA'}
    h=[z for z in hint if any(t in z for t in toks)][:3]
    print(f"{i[2:]} | {path} | {n} | {s[:260]} || hint {h}")

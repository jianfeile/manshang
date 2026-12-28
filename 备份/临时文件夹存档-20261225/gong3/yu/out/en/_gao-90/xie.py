import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../../../..'))
import json,sys,os
# xie.py <批名> <旧.90备份或-> <删名单或-> <补丁文本...>：后头的盖前头的，合成 bu/<批名>.90.json，只留真改了的（旧备份里的照留）
W=(_CAO + '/gong3/yu/out/en/_gao-90/')
O=(_CAO + '/gong3/yu/out/en/bu/')
b,old,shan=sys.argv[1:4]; fs=sys.argv[4:]
base=json.load(open(W+old)) if old!='-' else {}
q=json.load(open(W+'qian-'+b+'.json'))
s=json.load(open((_CAO + '/gong3/yu/zi/')+b+'.json'))
new={}
for f in fs:
    for l in open(W+f):
        l=l.rstrip('\n')
        if not l.strip(): continue
        k,t=l.split('\t'); assert k in s,k
        new[k]=t
if shan!='-':
    for k in open(W+shan).read().split(): new.pop(k,None)
new={k:t for k,t in new.items() if t!=q.get(k)}
d={**base,**new}
json.dump({k:d[k] for k in s if k in d},open(O+b+'.90.json','w'),ensure_ascii=False,indent=1)
print(b,'写进补丁',len(d),'；我改的',len(new))

import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import json,glob,os,hashlib
J=(_CAO + '/gong3/jia/gong')
D=(_CAO + '/hong/内容/nei')
a={os.path.basename(p):p for p in glob.glob(J+'/kuai2/w-*.json')}
b={os.path.basename(p):p for p in glob.glob(D+'/w-*.json')}
print('snapshot files',len(a),'live files',len(b),'only snap',sorted(set(a)-set(b))[:5],'only live',sorted(set(b)-set(a))[:5])
diff=[n for n in a if n in b and open(a[n],'rb').read()!=open(b[n],'rb').read()]
print('changed files',diff)
def items(p):
    o=json.load(open(p,encoding='utf8'))
    if isinstance(o,dict):
        for k in ('list','wines','items','w'):
            if k in o and isinstance(o[k],list): return o[k]
        return list(o.values()) if all(isinstance(v,dict) and 'id' in v for v in o.values()) else [o]
    return o
for n in diff:
    A={x['id']:x for x in items(a[n])}; B={x['id']:x for x in items(b[n])}
    for i in sorted(set(A)|set(B)):
        if A.get(i)!=B.get(i):
            ks=[k for k in set(A.get(i,{}))|set(B.get(i,{})) if A.get(i,{}).get(k)!=B.get(i,{}).get(k)]
            print('  ',i,ks)
m=max(os.path.getmtime(p) for p in b.values()); import time; print('last live change',time.strftime('%H:%M:%S',time.localtime(m)))

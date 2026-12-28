import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import json,glob,os,collections,sys
N=(_CAO + '/hong/内容/nei'); K=(_CAO + '/gong3/jia/gong/kuai')
def ld(d):
    o={}
    for f in sorted(glob.glob(d+'/w-*.json')):
        for x in json.load(open(f,encoding='utf8')): o[x['id']]=(os.path.basename(f),x)
    return o
a=ld(K); b=ld(N)
print(len(a),len(b),set(a)^set(b))
c=collections.Counter(); per=collections.defaultdict(list)
for i in sorted(set(a)&set(b)):
    x,y=a[i][1],b[i][1]
    if x==y: continue
    ks=[k for k in sorted(set(x)|set(y)) if x.get(k)!=y.get(k)]
    for k in ks: c[k]+=1
    per[i]=ks
print(len(per),'wines changed',c)
for i,ks in per.items():
    print('##',i,b[i][0],ks)
    for k in ks:
        if k in('now','ps','vin','abv','name','zh','cls','gr','maker'):
            print('    ',k,'旧',json.dumps(a[i][1].get(k),ensure_ascii=False)[:700]); print('    ',k,'新',json.dumps(b[i][1].get(k),ensure_ascii=False)[:700])

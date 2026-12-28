import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import json,glob,os,collections
J=(_CAO + '/gong3/jia/gong/kuai')
W=[]
for f in sorted(glob.glob(J+'/w-*.json')):
    for x in json.load(open(f,encoding='utf8')):
        x['_f']=os.path.basename(f); W.append(x)
BC='加拿大 BC 省专卖'
isbc=lambda p:(p.get('s') or '')==BC
u='catalogue.data.gov.bc.ca'
n=0
for x in W:
    fs=[a[0] for a in x['fact'] if len(a)>1 and u in (a[1] or '')]
    if fs:
        n+=1
        print(x['id'],'|',x['name'],'|',' // '.join(fs)[:300])
print(n)

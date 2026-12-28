import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import json,glob,os
K=(_CAO + '/gong3/jia/gong/kuai2')
BC='加拿大 BC 省专卖'
def load():
    W=[]
    for f in sorted(glob.glob(K+'/w-*.json')):
        for x in json.load(open(f,encoding='utf8')):
            x['_f']=os.path.basename(f); W.append(x)
    return W
def isbc(p): return (p or {}).get('s')==BC
def entries(x):
    o=[]
    if x.get('now'): o.append(('now',0,x['now']))
    for i,p in enumerate(x.get('ps') or []): o.append(('ps',i,p))
    return o
def state(x):
    if not x.get('now'): return 'N'
    if any(isbc(p) for _,_,p in entries(x)): return 'B'
    return 'O'

import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import json,glob,os,collections
J=(_CAO + '/gong3/jia/gong/kuai')
W=[]
for f in sorted(glob.glob(J+'/w-*.json')):
    for x in json.load(open(f,encoding='utf8')):
        x['_f']=os.path.basename(f); W.append(x)
BC='加拿大 BC 省专卖'
isbc=lambda p:(p.get('s') or '')==BC
bn=[x for x in W if x.get('now') and isbc(x['now'])]
bp=[x for x in W if any(isbc(p) for p in x.get('ps') or [])]
print('now BC',len(bn),'ps BC wines',len(bp),'union',len({x['id'] for x in bn}|{x['id'] for x in bp}))
print('total BC entries', len(bn)+sum(isbc(p) for x in W for p in x.get('ps') or []))
print('both', [x['id'] for x in bn if any(isbc(p) for p in x.get('ps') or [])][:50])
m=[ (x['id'],sum(isbc(p) for p in x['ps'])) for x in bp if sum(isbc(p) for p in x['ps'])>1]; print('multi',m)
# all other places mention BC url
u='catalogue.data.gov.bc.ca'
oth=[(x['id'],p.get('s')) for x in W for p in ([x['now']] if x.get('now') else [])+(x.get('ps') or []) if u in (p.get('u') or '') and not isbc(p)]
print('url bc but other name',oth)
oth=[(x['id'],p.get('s'),p.get('u')) for x in W for p in ([x['now']] if x.get('now') else [])+(x.get('ps') or []) if isbc(p) and u not in (p.get('u') or '')]
print('bc name but other url',oth)
# fact mention
fm=[x['id'] for x in W if any(u in (a[1] if len(a)>1 else '') for a in x['fact'])]
bcset={x['id'] for x in bn}|{x['id'] for x in bp}
print('fact mention BC url',len(fm),'without price', len([i for i in fm if i not in bcset]), [i for i in fm if i not in bcset])
print(collections.Counter(p.get('c') for x in W for p in ([x['now']] if x.get('now') else [])+(x.get('ps') or []) if isbc(p)))
print(collections.Counter(p.get('tx') for x in W for p in ([x['now']] if x.get('now') else [])+(x.get('ps') or []) if isbc(p)))
print(collections.Counter(p.get('d') for x in W for p in ([x['now']] if x.get('now') else [])+(x.get('ps') or []) if isbc(p)))
print(collections.Counter(p.get('ml') for x in W for p in ([x['now']] if x.get('now') else [])+(x.get('ps') or []) if isbc(p)))
print(collections.Counter(p.get('k') for x in W for p in ([x['now']] if x.get('now') else [])+(x.get('ps') or []) if isbc(p)))
print(collections.Counter(len(x.get('ps') or []) for x in W))

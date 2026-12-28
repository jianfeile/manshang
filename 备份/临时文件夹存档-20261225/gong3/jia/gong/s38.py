import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
from s37 import rng,diff
for i in M:
    x=ids[i]; rg=rng(x.get('abv')); us=set()
    for b,k,p in ours.entries(x):
        if ours.isbc(p): us|={r['sku'] for r in rows(i) if r['v']==p.get('v') and ml(r)==p.get('ml',750) and r['q']==1}
    hit=[(r,diff(r['a'],rg)) for r in rows(i)]; hit=[(r,d) for r,d in hit if d is not None and abs(d)>=1-1e-9]
    if not hit: continue
    alla=collections.Counter((r['v'],r['a']) for r in rows(i))
    vin=x.get('vin')
    cur=[r for r in rows(i) if r['v']==vin or r['v'] is None]
    print(f"{i[2:]} | {x['zh']} | 我们 {x.get('abv')} | vin {vin} | 差1度的行 {len(hit)}/{len(rows(i))}，其中13.0的 {sum(1 for r,d in hit if r['a']==13)} | 用着的行差1度 {[(r['v'],r['a'],r['sku']) for r,d in hit if r['sku'] in us]} | 非13.0的 {[(r['v'],r['a'],r['sku'],format(r['l'],'g')) for r,d in hit if r['a']!=13]} | 同年份/无年份行 {[(r['v'],r['a'],r['sku']) for r in cur]}")

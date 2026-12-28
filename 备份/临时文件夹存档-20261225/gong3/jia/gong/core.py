import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
import bc, ours, collections, json
from map import M
R=bc.load(); W=ours.load(); ids={x['id']:x for x in W}
for r in R: r['b'],r['v'],r['cut']=bc.split(r); r['red']='Red Wine' in r['k']
red=[r for r in R if r['red']]
B=collections.defaultdict(list)
for r in red: B[r['b']].append(r)
bysku={r['sku']:r for r in R}
def rows(i): return [r for b in M.get(i,[]) for r in B[b]]
def ml(r): return int(round(r['l']*1000))
def show(r): return f"{r['n']} | {r['l']:g}Lx{r['q']} | {r['p']:g} | {r['a']:g}% | {r['sku']}"

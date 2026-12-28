import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../../..'))
import json,sys
S=_CAO
R=json.load(open(S+'/hong-src/zl/regions.json'))
by={r['id']:r for r in R}
kids={}
for r in R: kids.setdefault(r['parent'],[]).append(r)
def go(r,d):
    print('  '*d+f"{r['id']} | {r['zh']} | {r['name']} | {'/'.join(r['aka'])} | {r['lon']},{r['lat']} km{r['km']} | {r['rank']}"+(' DOT' if r.get('dot') else '')+(f" fit{r['fit']}" if r.get('fit') else ''))
    for k in kids.get(r['id'],[]): go(k,d+1)
for cc in sys.argv[1:]: go(by[cc],0)

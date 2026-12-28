import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../../..'))
import csv,sys
R={r['PDOid']:r for r in csv.DictReader(open((_CAO + '/xia/pdoid/PDO_EU_id.csv'),encoding='utf-8-sig',errors='replace'))}
k=list(next(iter(R.values())).keys()); print(k)
for i in sys.argv[1:]:
    r=R[i]; m=r[k[-1]] if len(r[k[-1]] or '')>30 else r[k[-2]]
    for f in k:
        if f.lower().startswith('munic'): m=r[f]
    print(i,len(m.split('/')),m[:6000]); print()

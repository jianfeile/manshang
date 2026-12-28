import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../../..'))
import csv,collections,sys
S=_CAO
rows=list(csv.DictReader(open(S+'/xia/pdoid/PDO_EU_id.csv',encoding='utf-8-sig')))
c=collections.Counter(r['Country'] for r in rows); print(c)
for cc in sys.argv[1:]:
    for r in rows:
        if r['Country']==cc:
            m=r['Municip_nam'].split('/')
            print(r['PDOid'],'|',r['PDOnam'],'|',len(m),'|',r['Category_of_wine_product'][:60],'|','/'.join(m)[:110])

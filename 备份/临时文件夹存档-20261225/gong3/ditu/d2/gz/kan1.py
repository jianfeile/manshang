import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../../..'))
import sqlite3,csv,collections
S=_CAO
c=sqlite3.connect('file:'+S+'/xia/pdo/EU_PDO.gpkg?mode=ro&immutable=1',uri=True)
for r in c.execute("select name,type,sql from sqlite_master where type in ('table','view') limit 40"): print(r)
print(c.execute("select count(*) from EU_PDO").fetchone())
print([d[1:3] for d in c.execute("pragma table_info(EU_PDO)")])
for r in c.execute("select * from gpkg_contents"): print(r)
for r in c.execute("select * from gpkg_geometry_columns"): print(r)
for r in c.execute("select srs_name,srs_id,organization,definition from gpkg_spatial_ref_sys"): print(r)
n=0
for r in c.execute("select PDOid,length(Shape),hex(substr(Shape,1,64)) from EU_PDO limit 5"): print(r)
rows=list(csv.reader(open(S+'/xia/pdoid/PDO_EU_id.csv',encoding='utf-8-sig')))
print(len(rows)); print(rows[0]); print([x[:200] for x in rows[1]]); print([x[:200] for x in rows[2]])

import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
"""把下载来的几份地图资料读成自己用的小文件（只读原件）：python3 -I du.py
   tmp/land50.json land10.json：[{o:外圈, h:[洞]}]；rivers.json：[{s:源, n:名, r:级, c:类, p:[线…]}]；lakes.json；places.json"""
import json, os
S = _CAO; T = S + '/gong3/ditu/d1/tmp'
rd = lambda p: json.load(open(S + '/xia/' + p, encoding='utf-8'))['features']
R = lambda r: [[round(a[0], 6), round(a[1], 6)] for a in r]
def wr(f, o): s = json.dumps(o, ensure_ascii=False, separators=(',', ':')); open(f'{T}/{f}', 'w', encoding='utf-8').write(s); print(f, len(s) // 1024, 'KB')
def polys(g): return [] if not g else [g['coordinates']] if g['type'] == 'Polygon' else list(g['coordinates'])
for src, out in (('ne50/ne_50m_land.geojson', 'land50.json'), ('ne10a/ne_10m_land.geojson', 'land10.json')):
    wr(out, [dict(o=R(p[0]), h=[R(x) for x in p[1:]]) for f in rd(src) for p in polys(f['geometry'])])
L = []
for s, src in (('w', 'ne10c/ne_10m_rivers_lake_centerlines.geojson'), ('e', 'ne10d/ne_10m_rivers_europe.geojson')):
    for f in rd(src):
        g, p = f['geometry'], f['properties']
        if not g: continue
        L.append(dict(s=s, n=p.get('name') or p.get('name_en') or '', alt=p.get('name_alt') or '', en=p.get('name_en') or '', lb=p.get('label') or '', num=p.get('rivernum'), r=p.get('scalerank'), c=p.get('featurecla'), z=p.get('min_zoom'), p=[R(x) for x in ([g['coordinates']] if g['type'] == 'LineString' else g['coordinates'])]))
wr('rivers.json', L)
wr('lakes.json', [dict(n=f['properties'].get('name') or '', r=f['properties'].get('scalerank'), c=f['properties'].get('featurecla'), z=f['properties'].get('min_zoom'), p=[R(x) for q in polys(f['geometry']) for x in q]) for f in rd('ne10e/ne_10m_lakes.geojson') if f['geometry']])
wr('places.json', [dict(n=p['name'], a=p.get('nameascii') or '', alt=p.get('namealt') or '', par=p.get('namepar') or '', co=p.get('adm0name') or '', iso=p.get('iso_a2') or '', st=p.get('adm1name') or '', lo=round(p['longitude'], 5), la=round(p['latitude'], 5), g=[round(f['geometry']['coordinates'][0], 5), round(f['geometry']['coordinates'][1], 5)], pop=p.get('pop_max') or 0, cap=p.get('adm0cap') or 0, sr=p.get('scalerank')) for f in rd('ne10f/ne_10m_populated_places_simple.geojson') for p in (f['properties'],)])

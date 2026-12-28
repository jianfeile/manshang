import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../../..'))
import json,sys
S=_CAO
d=json.load(open(S+'/xia/ne10g/ne_10m_admin_1_states_provinces.geojson'))
print(len(d['features']), sorted(d['features'][0]['properties'].keys())[:90])
for f in d['features']:
    p=f['properties']
    if p.get('iso_a2') in sys.argv[1:] or p.get('adm0_a3') in sys.argv[1:]:
        g=f['geometry']; cs=[c for poly in (g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]) for c in poly[0]]
        print(p.get('iso_3166_2'),'|',p.get('name'),'|',p.get('region'),'|',p.get('type_en'),'|',round(min(c[0] for c in cs),2),round(min(c[1] for c in cs),2),round(max(c[0] for c in cs),2),round(max(c[1] for c in cs),2),len(cs))

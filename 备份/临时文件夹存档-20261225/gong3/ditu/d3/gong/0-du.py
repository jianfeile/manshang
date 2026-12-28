import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../../..'))
"""把下载来的地图资料挑出要用的，换成整数坐标（1e-5 度，约 1 米），存成自己用的小份。只读 xia/，只写 gong/。用法：python3 -I 0-du.py"""
import json, os
S = (_CAO + '/xia/'); O = os.path.dirname(os.path.abspath(__file__)) + '/'; Q = 1e5
def rings(g):
    if not g: return []
    t, c = g['type'], g['coordinates']
    if t == 'Polygon': return c
    if t == 'MultiPolygon': return [r for p in c for r in p]
    if t == 'GeometryCollection': return [r for x in g['geometries'] for r in rings(x)]
    return []
def flat(r):
    o = []; a = None
    for p in r:
        b = (round(p[0] * Q), round(p[1] * Q))
        if b != a: o.extend(b); a = b
    if len(o) >= 4 and o[0] == o[-2] and o[1] == o[-1]: o = o[:-2]
    return o
def pack(g): return [f for f in (flat(r) for r in rings(g)) if len(f) >= 6]
def W(f, o): s = json.dumps(o, ensure_ascii=False, separators=(',', ':')); open(O + f, 'w', encoding='utf-8').write(s); print(f, len(s) // 1024, 'KB')
rd = lambda f: json.load(open(S + f, encoding='utf-8'))['features']
W('ava.json', [dict(id=f['properties']['ava_id'], name=f['properties']['name'].strip(), st=f['properties']['state'], within=f['properties']['within'], contains=f['properties']['contains'], county=f['properties']['county'], end=f['properties']['valid_end'], rm=f['properties']['removed'], g=pack(f['geometry'])) for f in rd('ava/avas.geojson')])
W('augi.json', [dict(name=f['properties']['GI_NAME'], st=f['properties']['STATE'], g=pack(f['geometry'])) for f in rd('augi/au_gi_region.geojson')])
C = 'USA AUS CHN TWN CHL ARG ZAF NZL CAN GEO MDA JPN BRA MEX URY CHE TUR MKD SRB MNE UKR ALB RUS ARM GBR BOL DZA BIH AZE IND THA TUN PER VNM IDN EGY ETH LBN MAR KOS'.split()
W('ne1.json', [dict(a3=p['adm0_a3'], name=p['name'], en=p['name_en'], zh=p['name_zh'], iso=p['iso_3166_2'], type=p['type_en'], note=p['note'], gu=p['geonunit'], g=pack(f['geometry'])) for f in rd('ne10g/ne_10m_admin_1_states_provinces.geojson') for p in [f['properties']] if p['adm0_a3'] in C and not (p['adm0_a3'] == 'RUS' and p['name'] not in ('Krasnodar', 'Rostov', 'Dagestan', "Stavropol'", 'Volgograd', 'Adygey'))])
W('land.json', [r for f in rd('ne10a/ne_10m_land.geojson') for r in pack(f['geometry'])])
W('lakes.json', [dict(name=f['properties'].get('name'), rank=f['properties'].get('scalerank'), cls=f['properties'].get('featurecla'), g=pack(f['geometry'])) for f in rd('ne10e/ne_10m_lakes.geojson')])
W('ne0.json', [dict(a3=p.get('ADM0_A3'), name=p.get('NAME'), zh=p.get('NAME_ZH'), g=pack(f['geometry'])) for f in rd('ne10b/ne_10m_admin_0_countries_chn.geojson') for p in [f['properties']]])

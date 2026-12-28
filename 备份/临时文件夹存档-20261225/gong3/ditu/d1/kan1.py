import json,sys
S=sys.argv[1]
def load(p): return json.load(open(S+'/xia/'+p,encoding='utf-8'))
for p in ('ne50/ne_50m_land.geojson','ne10a/ne_10m_land.geojson'):
    d=load(p); n=0; rings=0; polys=0
    for f in d['features']:
        g=f['geometry']; P=[g['coordinates']] if g['type']=='Polygon' else g['coordinates']
        for q in P:
            polys+=1
            for r in q: rings+=1; n+=len(r)
    print(p,len(d['features']),'polys',polys,'rings',rings,'pts',n, d['features'][0]['properties'], {f['geometry']['type'] for f in d['features']})
for p in ('ne10c/ne_10m_rivers_lake_centerlines.geojson','ne10d/ne_10m_rivers_europe.geojson','ne10e/ne_10m_lakes.geojson','ne10f/ne_10m_populated_places_simple.geojson','ne10g/ne_10m_admin_1_states_provinces.geojson','ne10b/ne_10m_admin_0_countries_chn.geojson'):
    d=load(p); print(p,len(d['features'])); print(json.dumps(d['features'][5]['properties'],ensure_ascii=False)[:1500]); 
    from collections import Counter
    if 'river' in p:
        n=Counter(); k=Counter()
        for f in d['features']:
            g=f['geometry']
            if not g: continue
            L=[g['coordinates']] if g['type']=='LineString' else g['coordinates']
            n[f['properties'].get('scalerank')]+=sum(len(x) for x in L); k[(f['properties'].get('featurecla'))]+=1
        print(sorted(n.items(),key=lambda a:a[0] if a[0] is not None else -1),k)
    if 'lakes' in p:
        n=Counter()
        for f in d['features']:
            g=f['geometry']
            if not g: continue
            P=[g['coordinates']] if g['type']=='Polygon' else g['coordinates']
            n[f['properties'].get('scalerank')]+=sum(len(r) for q in P for r in q)
        print(sorted(n.items(),key=lambda a:a[0] if a[0] is not None else -1))

import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../../..'))
"""把 Natural Earth 里欧洲这一窗的岸线、希腊几个大区挑出来，存成自己好读的一份（经纬度）"""
import json
S=_CAO; W=(-32.5,26.5,37.5,62.5)
def clip(p,W):
    for k,v,s in ((0,W[0],1),(0,W[2],-1),(1,W[1],1),(1,W[3],-1)):
        o=[]; n=len(p)
        for i in range(n):
            a=p[i-1]; b=p[i]; ia=(a[k]-v)*s>=0; ib=(b[k]-v)*s>=0
            if ia!=ib:
                t=(v-a[k])/(b[k]-a[k]); o.append([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])
            if ib: o.append(b)
        p=o
        if not p: break
    return p
def area(p): return sum(p[i-1][0]*p[i][1]-p[i][0]*p[i-1][1] for i in range(len(p)))/2
def load(fn,ok=lambda p:True,key=None):
    d=json.load(open(fn)); out={}
    for f in d['features']:
        if not ok(f['properties']): continue
        g=f['geometry']; k=f['properties'].get(key) if key else 'x'
        for poly in (g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]):
            for j,r in enumerate(poly):
                xs=[c[0] for c in r]; ys=[c[1] for c in r]
                if max(xs)<W[0] or min(xs)>W[2] or max(ys)<W[1] or min(ys)>W[3]: continue
                p=[[c[0],c[1]] for c in r]
                if p[0]==p[-1]: p.pop()
                if min(xs)<W[0] or max(xs)>W[2] or min(ys)<W[1] or max(ys)>W[3]: p=clip(p,W)
                if len(p)<3: continue
                if (area(p)>0)!=(j==0): p.reverse()
                out.setdefault(k,[]).append([[round(a,6),round(b,6)] for a,b in p])
    return out
land=load(S+'/xia/ne10a/ne_10m_land.geojson')['x']; json.dump(land,open(S+'/gong3/ditu/d2/gz/ne-land.json','w'),separators=(',',':'))
adm=load(S+'/xia/ne10g/ne_10m_admin_1_states_provinces.geojson',lambda p:p.get('iso_a2')=='GR','iso_3166_2'); json.dump(adm,open(S+'/gong3/ditu/d2/gz/ne-gr.json','w'),separators=(',',':'))
print(len(land),'圈',sum(map(len,land)),'点'); print({k:len(v) for k,v in adm.items()})
d=json.load(open(S+'/xia/ne10d/ne_10m_rivers_europe.geojson')); 
R={}
for fn in ('ne10c/ne_10m_rivers_lake_centerlines','ne10d/ne_10m_rivers_europe'):
    for f in json.load(open(S+'/xia/'+fn+'.geojson'))['features']:
        n=f['properties'].get('name'); g=f['geometry']
        if not g or not n: continue
        for l in (g['coordinates'] if g['type']=='MultiLineString' else [g['coordinates']]):
            if any(W[0]<c[0]<W[2] and W[1]<c[1]<W[3] for c in l): R.setdefault(n,[]).append([[round(c[0],4),round(c[1],4)] for c in l])
json.dump(R,open(S+'/gong3/ditu/d2/gz/ne-he.json','w'),separators=(',',':')); print(len(R),'条河', [n for n in R if n in('Ebro','Douro','Duero','Tejo','Tajo','Gironde','Garonne','Dordogne','Rhône','Loire','Tanaro','Rhein','Rhine')])

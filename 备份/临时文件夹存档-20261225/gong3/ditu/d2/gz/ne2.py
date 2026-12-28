import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../../..'))
"""省一级：西班牙、意大利、英国几个郡的界，存成 {代码:{n:名,r:大区,g:[圈]}}"""
import json,sys
sys.path.insert(0,(_CAO + '/gong3/ditu/d2/gz'))
S=_CAO
def area(p): return sum(p[i-1][0]*p[i][1]-p[i][0]*p[i-1][1] for i in range(len(p)))/2
o={}
for f in json.load(open(S+'/xia/ne10g/ne_10m_admin_1_states_provinces.geojson'))['features']:
    p=f['properties']
    if p.get('iso_a2') not in('ES','IT','GB','GR','PT'): continue
    if p['iso_a2']=='GB' and p['name'] not in('Kent','Medway','East Sussex','West Sussex','Brighton and Hove','Essex','Thurrock','Southend-on-Sea'): continue
    g=f['geometry']; L=[]
    for poly in (g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]):
        for j,r in enumerate(poly):
            q=[[round(c[0],6),round(c[1],6)] for c in r]
            if q[0]==q[-1]: q.pop()
            if (area(q)>0)!=(j==0): q.reverse()
            L.append(q)
    k=p['iso_3166_2']
    while k in o: k+='x'
    o[k]={'n':p['name'],'r':p.get('region'),'g':L}
json.dump(o,open(S+'/gong3/ditu/d2/gz/ne-sheng.json','w'),separators=(',',':'),ensure_ascii=False)
R={}
for k,v in o.items(): R.setdefault((k[:2],v['r']),[]).append(k+' '+v['n'])
for k in sorted(R,key=str): print(k,len(R[k]),R[k][:12])

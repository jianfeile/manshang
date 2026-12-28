import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
"""把一块地方的原始资料画出来看：python3 hua.py 输出 西,南,东,北 宽 [层…]  层：l10 l50 r k(lakes)"""
import sys, json, math
sys.path.append('/Users/me/Library/Python/3.13/lib/python/site-packages')
from PIL import Image, ImageDraw
T=(_CAO + '/gong3/ditu/d1/tmp/'); rd=lambda f: json.load(open(T+f,encoding='utf-8'))
out,box,W,layers=sys.argv[1],[float(x) for x in sys.argv[2].split(',')],int(sys.argv[3]),sys.argv[4:]
kx=math.cos(math.radians((box[1]+box[3])/2)); k=W/((box[2]-box[0])*kx); H=round((box[3]-box[1])*k); P=lambda a:((a[0]-box[0])*kx*k,(box[3]-a[1])*k)
im=Image.new('RGB',(W,H),(225,230,226)); d=ImageDraw.Draw(im)
hit=lambda r: min(p[0] for p in r)<box[2] and max(p[0] for p in r)>box[0] and min(p[1] for p in r)<box[3] and max(p[1] for p in r)>box[1]
for f,c in (('land10.json',(251,251,250)),):
    if 'l10' in layers:
        for g in rd(f):
            if not hit(g['o']): continue
            d.polygon([P(a) for a in g['o']],fill=c,outline=(60,60,60))
            for h in g['h']: d.polygon([P(a) for a in h],fill=(225,230,226),outline=(60,60,60))
if 'l50' in layers:
    for g in rd('land50.json'):
        if hit(g['o']): d.line([P(a) for a in g['o']],fill=(210,60,40),width=1)
if 'k' in layers:
    for g in rd('lakes.json'):
        for r in g['p']:
            if hit(r): d.polygon([P(a) for a in r],fill=(200,215,225),outline=(90,110,130))
if 'r' in layers:
    for g in rd('rivers.json'):
        for r in g['p']:
            if hit(r):
                d.line([P(a) for a in r],fill=(50,90,160) if g['s']=='w' else (40,150,110),width=2)
                q=[a for a in r if box[0]<a[0]<box[2] and box[1]<a[1]<box[3]]
                if q: m=q[len(q)//2]; d.text(P(m),(g['n'] or '?').encode('ascii','replace').decode()+' '+str(g['r'])+g['s'],fill=(150,20,20))
im.save(out,quality=90); print(im.size)

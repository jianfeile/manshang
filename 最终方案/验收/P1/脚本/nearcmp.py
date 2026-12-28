# 逐对比拿近看的图：new 对 old。用法：python3 nearcmp.py [d|m]
import sys
from PIL import Image,ImageChops
m='-m' if (sys.argv[1:] or ['d'])[0]=='m' else ''; D='bot/dev/out/'; ids='svermouth bianco dvermouth oloroso px marsala port cocchi quinq kijoshu yuzusake prosecco champagne montenegro beet'.split()
for i in ids:
    o=[]
    for v in '0udr':
        a=Image.open(f'{D}p1-near-{i}-{v}{m}.jpg').convert('RGB'); b=Image.open(f'{D}p1-nearold-{i}-{v}{m}.jpg').convert('RGB')
        g=ImageChops.difference(a,b); r,gg,bb=g.split(); x=ImageChops.lighter(ImageChops.lighter(r,gg),bb); h=x.histogram(); mx=max(k for k in range(256) if h[k]); o.append(f'{v}: >8 {sum(h[9:]):4d}，>24 {sum(h[25:]):3d}，最大 {mx:3d}，框 {x.point(lambda q:255 if q>24 else 0).getbbox()}')
    print(f'{i:10s}','　'.join(o))

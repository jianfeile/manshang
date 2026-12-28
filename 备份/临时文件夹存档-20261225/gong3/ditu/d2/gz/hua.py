"""把一堆圈画成图给自己看。用法：python3 -I hua.py 图.json 出.png"""
import json,sys
from PIL import Image,ImageDraw,ImageFont
d=json.load(open(sys.argv[1])); W=d.get('w',1400); b=d['box']; k=W/(b[2]-b[0]); H=max(200,int((b[3]-b[1])*k)); SS=2
if H>d.get('hmax',1500): k*=d.get('hmax',1500)/H; W=int((b[2]-b[0])*k); H=int((b[3]-b[1])*k)
im=Image.new('RGB',(W*SS,H*SS),'#e9ebe8'); f=ImageFont.truetype('/System/Library/Fonts/STHeiti Medium.ttc',13*SS)
P=lambda x,y:((x-b[0])*k*SS,(b[3]-y)*k*SS)
for it in d['items']:
    if it.get('fill'):
        m=Image.new('L',im.size,0); dm=ImageDraw.Draw(m)
        for r in sorted(it['rings'],key=lambda r:-abs(sum(r[i-2]*r[i+1]-r[i]*r[i-1] for i in range(0,len(r),2)))):
            a=sum(r[i-2]*r[i+1]-r[i]*r[i-1] for i in range(0,len(r),2)); dm.polygon([P(r[i],r[i+1]) for i in range(0,len(r),2)],fill=0 if a<0 else int(255*it.get('a',.5)))
        im.paste(Image.new('RGB',im.size,it['fill']),(0,0),m)
    if it.get('stroke'):
        dr=ImageDraw.Draw(im)
        for r in it['rings']:
            q=[P(r[i],r[i+1]) for i in range(0,len(r),2)]
            if not it.get('open'): q.append(q[0])
            dr.line(q,fill=it['stroke'],width=int(it.get('lw',1)*SS))
dr=ImageDraw.Draw(im)
for t in d.get('text',[]):
    x,y=P(t[0],t[1]); dr.ellipse([x-3*SS,y-3*SS,x+3*SS,y+3*SS],fill=t[3] if len(t)>3 else '#7a202c'); dr.text((x+5*SS,y-8*SS),t[2],font=f,fill='#111',stroke_width=2*SS,stroke_fill='#fff')
im.resize((W,H),Image.LANCZOS).save(sys.argv[2])

# 用法：python3 grid.py 输出.jpg 列数 宽 x0,y0,x1,y1 图=标注 …
import sys
from PIL import Image, ImageDraw, ImageFont
out,cols,w,box,*items=sys.argv[1:]; cols=int(cols); w=int(w); b=tuple(map(int,box.split(','))) if box!='-' else None
try: f=ImageFont.truetype('/System/Library/Fonts/PingFang.ttc',22)
except Exception: f=ImageFont.truetype('/System/Library/Fonts/STHeiti Medium.ttc',22)
T=[]
for it in items:
    p,_,t=it.partition('='); im=Image.open(p).convert('RGB'); im=im.crop(b) if b else im; h=round(im.height*w/im.width); im=im.resize((w,h),Image.LANCZOS); c=Image.new('RGB',(w,h+30),'white'); c.paste(im,(0,30)); ImageDraw.Draw(c).text((4,2),t or p,fill='black',font=f); T.append(c)
H=max(c.height for c in T); rows=(len(T)+cols-1)//cols; o=Image.new('RGB',(cols*(w+8),rows*(H+8)),'#888')
for i,c in enumerate(T): o.paste(c,((i%cols)*(w+8)+4,(i//cols)*(H+8)+4))
o.save(out,quality=92); print(out,o.size)

"""把几张自己画的图拼成一张看。用法：python3 pin.py 出.png 列数 单张宽 图…"""
import sys
from PIL import Image,ImageDraw
o,n,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); L=[Image.open(f) for f in sys.argv[4:]]; h=max(int(i.height*min(w/i.width,w/i.height)) for i in L)
R=(len(L)+n-1)//n; im=Image.new('RGB',(n*w,R*h),'#888')
for k,i in enumerate(L):
    s=min(w/i.width,h/i.height); j=i.resize((int(i.width*s),int(i.height*s)),Image.LANCZOS); im.paste(j,((k%n)*w,(k//n)*h)); ImageDraw.Draw(im).text(((k%n)*w+6,(k//n)*h+4),sys.argv[4+k][2:-4],fill='#c00')
im.save(o)

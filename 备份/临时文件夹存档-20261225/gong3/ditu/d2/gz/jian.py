"""把页面截图里地图那一条剪出来，几张拼一起看。用法：python3 jian.py 出.jpg 列数 图…"""
import sys
from PIL import Image
o,n=sys.argv[1],int(sys.argv[2]); L=[]
for f in sys.argv[3:]:
    i=Image.open(f).convert('RGB'); s=i.width/1280 if i.width>=1280 else 1
    L.append(i.crop((0,int(84*s),int(845*s),int(570*s))) if i.width>=1280 else i.crop((0,0,i.width,int(i.height*.62))))
w=max(i.width for i in L); h=max(i.height for i in L); R=(len(L)+n-1)//n; im=Image.new('RGB',(n*w+(n-1)*6,R*h+(R-1)*6),'#333')
for k,i in enumerate(L): im.paste(i,((k%n)*(w+6),(k//n)*(h+6)))
im.save(o,quality=90)

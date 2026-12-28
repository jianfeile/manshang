"""把几张图拼成一张好看：python3 -I pin.py 输出 列数 缩放 图…"""
import sys
from PIL import Image
out,cols,k=sys.argv[1],int(sys.argv[2]),float(sys.argv[3]); I=[Image.open(f).convert('RGB') for f in sys.argv[4:]]
I=[i.resize((round(i.width*k),round(i.height*k)),Image.LANCZOS) for i in I]; w=max(i.width for i in I)+6; h=max(i.height for i in I)+6
rows=(len(I)+cols-1)//cols; O=Image.new('RGB',(w*cols,h*rows),(255,255,255))
for n,i in enumerate(I): O.paste(i,(n%cols*w,n//cols*h))
O.save(out,quality=88); print(O.size)

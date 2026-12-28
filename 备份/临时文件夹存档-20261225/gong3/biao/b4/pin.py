import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
# 把几张截图里的瓶子裁下来拼成一张：pin.py 出图 前缀 张数 [x0 y0 x1 y1]
import sys
from PIL import Image
out,pre,n=sys.argv[1],sys.argv[2],int(sys.argv[3]); b=tuple(map(int,sys.argv[4:8])) if len(sys.argv)>7 else (215,200,460,1085)
O=(_BAO + '/bot/dev/out/')
ims=[Image.open(f'{O}{pre}-{i+1}.jpg').convert('RGB').crop(b) for i in range(n)]
w,h=ims[0].size; W=Image.new('RGB',(w*n,h),(255,255,255))
for i,m in enumerate(ims): W.paste(m,(i*w,0))
W.save(out,quality=92); print(W.size)

# 重数：接手时的 177 张回归截图里，哪些是改瓶口以后重拍的，和接手时比差多少
import os,glob
from PIL import Image, ImageChops
A='最终方案/验收/P0/回归截图-接手时/'; B='bot/dev/out/'
fs=sorted(os.path.basename(f) for f in glob.glob(A+'fa-t-*.jpg')); cut=os.path.getmtime('bot/js/b/wn.js')
old=[];same=[];small=[];big=[];miss=[]
for f in fs:
    p=B+f
    if not os.path.exists(p): miss.append(f); continue
    if os.path.getmtime(p)<cut: old.append(f); continue
    a=Image.open(A+f).convert('RGB'); b=Image.open(p).convert('RGB')
    if a.size!=b.size: big.append((f,'尺寸变了')); continue
    d=ImageChops.difference(a,b).convert('L'); m=d.getextrema()[1]
    if m==0: same.append(f)
    else:
        h=d.histogram(); n=sum(h[25:])
        (big if n else small).append((f,n))
print('一共',len(fs),'缺',len(miss),'没重拍的旧图',len(old),'重拍的',len(same)+len(small)+len(big),'一个像素不差',len(same),'只有灰度差不超过 24 的',len(small),'有差别的',len(big))
print('旧图开头：',sorted(set(x.split('-')[2][:5] for x in old)))
print('差别最少的几张',sorted(big,key=lambda x:x[1] if isinstance(x[1],int) else 1e9)[:4]); print([x for x in big if 'svermouth' in x[0]])

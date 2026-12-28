import glob, os, time
from PIL import Image, ImageChops
A='最终方案/验收/P0/回归截图-接手时/'; B='bot/dev/out/'
t0=time.mktime(time.strptime('2026-12-23 21:56:19','%Y-%m-%d %H:%M:%S'))
z=nz=rz=rnz=0; small=0; tiny=[]
for p in sorted(glob.glob(A+'*.jpg')):
    n=os.path.basename(p); a,b=Image.open(p).convert('RGB'),Image.open(B+n).convert('RGB')
    g=ImageChops.difference(a,b).convert('L'); h=g.histogram(); k=sum(h[25:]); re=os.path.getmtime(B+n)>t0
    if k: nz+=1; rnz+=re
    else: z+=1; rz+=re
    if k and k<10: tiny.append((n,k))
print('按附录G的量法（灰度差>24）: 0 的',z,'(其中重拍过的',rz,') 不为0的',nz,'(其中重拍过的',rnz,')'); print('不到10个像素的',tiny)

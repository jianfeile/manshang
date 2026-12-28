import glob, os, time
from PIL import Image, ImageChops
A='最终方案/验收/P0/回归截图-接手时/'; B='bot/dev/out/'
t0=time.mktime(time.strptime('2026-12-23 21:56:19','%Y-%m-%d %H:%M:%S'))
fa=sorted(os.path.basename(p) for p in glob.glob(A+'*.jpg')); fb=sorted(os.path.basename(p) for p in glob.glob(B+'fa-t-*.jpg'))
print('存档',len(fa),'现在',len(fb),'只在存档',sorted(set(fa)-set(fb)),'只在现在',sorted(set(fb)-set(fa)))
rows=[]
for n in fa:
    if not os.path.exists(B+n): continue
    m=os.path.getmtime(B+n); shot=m>t0
    a,b=Image.open(A+n).convert('RGB'),Image.open(B+n).convert('RGB')
    if a.size!=b.size: rows.append((n,shot,m,-1,-1,1,0,False)); print('尺寸不同',n); continue
    r,g,bb=ImageChops.difference(a,b).split(); mx=ImageChops.lighter(ImageChops.lighter(r,g),bb); h=mx.histogram()
    tot=sum(h); rows.append((n,shot,m,tot-h[0],sum(h[25:]),tot,max(i for i,v in enumerate(h) if v), open(A+n,'rb').read()==open(B+n,'rb').read()))
R=[r for r in rows if r[1]]; N=[r for r in rows if not r[1]]
print('改后重拍过的',len(R),'没重拍的',len(N))
print('没重拍的里逐字节一样的',sum(1 for r in N if r[-1])); print('没重拍的名单',[r[0] for r in N])
print('重拍的里 一个像素都不差的',sum(1 for r in R if r[3]==0),' 有差的',sum(1 for r in R if r[3]))
print('全部里 一个像素都不差的',sum(1 for r in rows if r[3]==0),' 有差的',sum(1 for r in rows if r[3]))
print('全部里 差大于24的为0的',sum(1 for r in rows if r[4]==0),' 不为0的',sum(1 for r in rows if r[4]))
print()
for r in sorted(R,key=lambda r:-(r[4]/r[5])):
    if r[3]: print(f"{r[0]:46s} {time.strftime('%H:%M:%S',time.localtime(r[2]))}  >24: {r[4]:7d} {r[4]/r[5]*100:6.3f}%  >0: {r[3]:7d}  最大 {r[6]}")

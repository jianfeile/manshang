import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys, zipfile, io, time
sys.path.append('/Users/me/Library/Python/3.13/lib/python/site-packages')
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
t=time.time()
z=zipfile.ZipFile((_CAO + '/xia/sr/SR_HR.zip')); print(z.read('SR_HR.tfw').decode()); print(z.read('SR_HR.prj').decode())
b=io.BytesIO(z.read('SR_HR.tif')); im=Image.open(b); print(im.size,im.mode,im.info.keys(),im.tag_v2.get(259),im.tag_v2.get(262),im.tag_v2.get(273) and len(im.tag_v2.get(273))); im.load(); print(time.time()-t)
h=im.histogram(); tot=sum(h); top=sorted(range(256),key=lambda i:-h[i])[:12]; print([(i,round(h[i]/tot,4)) for i in top], 'min',min(i for i in range(256) if h[i]),'max',max(i for i in range(256) if h[i]))
def at(lo,la,n=20):
    x=int((lo+180)*60); y=int((90-la)*60); c=im.crop((x-n,y-n,x+n,y+n)); hh=c.histogram(); s=sum(hh); m=sum(i*v for i,v in enumerate(hh))/s; md=max(range(256),key=lambda i:hh[i]); return round(m,1),md,min(i for i in range(256) if hh[i]),max(i for i in range(256) if hh[i])
for n,lo,la in (('大西洋',-30,40),('太平洋',-150,10),('荷兰',5.8,52.6),('潘帕斯',-61,-35),('法国北',2.2,48.2),('波尔多',-0.6,44.8),('西西伯利亚',72,60),('撒哈拉平',5,30),('亚马孙',-60,-3),('华北平原',115.5,36),('匈牙利平原',20.5,47),('澳中',140,-28),('堪萨斯',-98,38),('阿尔卑斯',7.5,45.9),('安第斯',-70,-33),('贺兰山',105.9,38.6),('地中海',6,40),('里海',51,42),('地中海边',4.5,43.4)): print(n,at(lo,la))

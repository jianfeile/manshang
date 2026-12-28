import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../../../../备份/临时文件夹存档-20261225'))
from PIL import Image, ImageChops, ImageFilter
D=(_BAO + '/bot/dev/out/')
def load(n): return Image.open(D+n).convert('RGB')
def res(a,b,box,t=8):
    g=ImageChops.difference(a.crop(box),b.crop(box)); r,gg,bb=g.split(); x=ImageChops.lighter(ImageChops.lighter(r,gg),bb); h=x.histogram(); return sum(h[t+1:]), max(k for k in range(256) if h[k]), sum(k*h[k] for k in range(256))
def sharp(im,box):
    # 清晰度：和自己糊一遍的差的总和
    c=im.crop(box); g=ImageChops.difference(c,c.filter(ImageFilter.GaussianBlur(1))); return sum(sum(k*v for k,v in enumerate(ch.histogram())) for ch in g.split())
box=(410,90,590,310); full=(0,0,1440,900)
n0=load('p1-near-beet-0.jpg'); print('图尺寸',n0.size)
for i,v in [('beet','0'),('beet','u'),('beet','d'),('beet','r'),('prosecco','0'),('montenegro','0'),('svermouth','0'),('champagne','0')]:
    n=load(f'p1-near-{i}-{v}.jpg'); o=load(f'p1-nearold-{i}-{v}.jpg')
    out=[]
    for name,(src,dst) in {'新图平移去对旧图':(n,o),'旧图平移去对新图':(o,n)}.items():
        best=None
        for rs,rn in ((Image.BILINEAR,'双线性'),(Image.BICUBIC,'双三次')):
            for dx in [x/10 for x in range(-10,11)]:
                for dy in [y/10 for y in range(-10,11)]:
                    s=src.transform(src.size,Image.AFFINE,(1,0,dx,0,1,dy),resample=rs); q=res(s,dst,box)
                    if best is None or q[2]<best[0][2]: best=(q,dx,dy,rn)
        out.append(f'{name} >8 {best[0][0]} 最大 {best[0][1]} 总差 {best[0][2]} (dx {best[1]} dy {best[2]} {best[3]})')
    bl=min(((res(n.filter(ImageFilter.GaussianBlur(s/20)),o,box),s/20) for s in range(0,21)),key=lambda q:q[0][2])
    print(i,v,'原样',res(n,o,box),'清晰度 新',sharp(n,box),'旧',sharp(o,box)); print('   ',' | '.join(out)); print('    新图只糊一点去对旧图',bl)

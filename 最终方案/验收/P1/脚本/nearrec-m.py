import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../../../备份/临时文件夹存档-20261225'))
# 手机尺寸的拿近看：量改前改后差多少，写进 p1.2-拿近看.txt 末尾
import json
from PIL import Image, ImageChops
D='bot/dev/out/'; ids='svermouth bianco dvermouth oloroso px marsala port cocchi quinq kijoshu yuzusake prosecco champagne montenegro beet'.split()
S=(_CAO + '/jobs/'); 
for v in ('new','old'):
    o=json.load(open(f'{S}near-{v}-m.out.json',encoding='utf8')); print(v,'日志',len(o['logs']),'步',len(o['out']))
def d(a,b,box):
    g=ImageChops.difference(a.crop(box),b.crop(box)); r,gg,bb=g.split(); h=ImageChops.lighter(ImageChops.lighter(r,gg),bb).histogram(); return sum(h[9:]),sum(h[25:]),max(k for k in range(256) if h[k])
L=[]
for i in ids:
    o=[]
    for v,t in zip('0udr',['正对','抬到头','压到头','转过去']):
        a=Image.open(f'{D}p1-near-{i}-{v}-m.jpg').convert('RGB'); b=Image.open(f'{D}p1-nearold-{i}-{v}-m.jpg').convert('RGB'); w,h=a.size; box=(int(w*.30),int(h*.02),int(w*.70),int(h*.30))
        x=d(a,b,box); o.append(f'{t} {x[0]}/{x[1]}/{x[2]}')
    L.append(f'{i:10s} '+'｜'.join(o))
print('每格：差大于 8 的像素 / 差大于 24 的像素 / 最大差（瓶子上半截那一块，312×473 个像素）'); print('\n'.join(L)); open(S+'nearrec-m.txt','w',encoding='utf8').write('\n'.join(L))

import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../../../备份/临时文件夹存档-20261225'))
import json, re, subprocess
from PIL import Image, ImageChops
D='bot/dev/out/'; ids='svermouth bianco dvermouth oloroso px marsala port cocchi quinq kijoshu yuzusake prosecco champagne montenegro beet'.split()
J=(_CAO + '/jobs/near-new-d.out.json')
n={}
for x in json.load(open(J,encoding='utf8'))['out']:
    if isinstance(x,dict) and isinstance(x.get('ev'),str) and x['ev'].startswith('{'): o=json.loads(x['ev']); n[o['id']]=o['n']
at={v:k for k,v in n.items()}
def d(a,b,box):
    g=ImageChops.difference(a.crop(box),b.crop(box)); r,gg,bb=g.split(); h=ImageChops.lighter(ImageChops.lighter(r,gg),bb).histogram(); return f'{sum(h[9:])}/{max(k for k in range(256) if h[k])}'
L=[]
for i in ids:
    l='改过' if n[i]-1 in at else '没改'; r='改过' if n[i]+1 in at else '没改'; o=[]
    for v,t in zip('0udr',['正对','抬到头','压到头','转过去']):
        a=Image.open(f'{D}p1-near-{i}-{v}.jpg').convert('RGB'); b=Image.open(f'{D}p1-nearold-{i}-{v}.jpg').convert('RGB')
        o.append(f'{t} 口 {d(a,b,(410,90,590,310))} 左 {d(a,b,(0,60,215,780))} 右 {d(a,b,(785,60,990,780))}')
    L.append(f'{i:10s} 左邻{l} 右邻{r}　'+'｜'.join(o))
print('\n'.join(L))
P='最终方案/验收/P1/p1.2-拿近看.txt'
open(P,'w',encoding='utf8').write('''酒柜里拿近看 15 瓶：改前改后对照（1440×900，真实网页，2026-12-23 22:28–22:33）

做法：打开酒柜，对准那一瓶按 Shift+回车（等于按住不放），拍四张：正对、镜头抬到头、镜头压到头、转过去 1.6 弧度。改前那一套是在页面内存里换回旧瓶形再拍，没有动文件。改前改后各 60 张，页面日志都是 0。
看图：p1-near-对照-a.jpg 到 -e.jpg（每瓶四个姿势，左改前、右改后，放大两倍），15 瓶都看过，盖、接缝、颈套、颈标、瓶肩、液面都看不出差别。

数像素（JPEG，三个颜色里取最大的差，数差大于 8 的像素，写法是 个数/最大差）：“口”是瓶口那一块（x410–590，y90–310）；“左”“右”是两边邻格露出来的部分。葡萄酒那一排是挨着的，邻格有的也是这次改过的瓶，每行开头标了。
怎么读：
· 9 瓶（甜味美思、两瓶雪莉、马沙拉、波特、可奇、红奎宁酒、贵酿酒、柚子酒）和香槟，四个姿势瓶口那一块都是 0 个。
· 白味美思、干味美思、普罗塞克、蒙特内格罗有零星差别（最多 196 个，最大差 45），甜菜汁有两张差两千多个（最大差 54）。甜菜汁和蒙特内格罗两边的邻格都没改过，一样在抖，甜菜汁那两张连柜子的棱线、番茄汁、荔枝罐都有同样的细线：是两次开页镜头停的位置差了零点几个像素。放大看图，这几瓶的盖和接缝也没有露出玻璃。

'''+'\n'.join(L)+'''

没看的：手机上拿近看没有单独拍；真手机没试。
''')

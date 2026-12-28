import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../../../备份/临时文件夹存档-20261225'))
import sys; from PIL import Image
# pin.py 出图 高 图…
o,h=sys.argv[1],int(sys.argv[2]); d=(_BAO + '/bot/dev/out/')
ims=[Image.open(d+f).convert('RGB') for f in sys.argv[3:]]; ims=[i.resize((round(i.width*h/i.height),h),Image.LANCZOS) for i in ims]
c=Image.new('RGB',(sum(i.width for i in ims)+10*(len(ims)-1),h),(120,120,120)); x=0
for i in ims: c.paste(i,(x,0)); x+=i.width+10
c.save(d+o,quality=88); print(c.size)

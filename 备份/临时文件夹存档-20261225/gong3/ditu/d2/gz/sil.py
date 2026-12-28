import json
from PIL import Image, ImageDraw, ImageFont
import os
H=os.path.dirname(os.path.abspath(__file__))+'/'
L=json.load(open(H+'sil.json')); n=12; c=130; R=(len(L)+n-1)//n; im=Image.new('RGB',(n*c,R*(c+18)),'#fff'); d=ImageDraw.Draw(im)
F=None
for f in ['/System/Library/Fonts/Hiragino Sans GB.ttc','/System/Library/Fonts/PingFang.ttc','/System/Library/Fonts/STHeiti Light.ttc']:
    try: F=ImageFont.truetype(f,11); break
    except Exception: pass
for k,o in enumerate(L):
    x,y=(k%n)*c+8,(k//n)*(c+18)+4
    for p in o['p']: d.polygon([(x+a*114/999,y+b*114/999) for a,b in p],fill='#b98a86',outline='#5a1f28')
    d.text((x,y+116),o['k'].split(' ')[1][:10],fill='#333',font=F)
im.save(H+'sil.png')

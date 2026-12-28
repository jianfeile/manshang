"""把底图的岸线画成图，看有没有写错的点。用法：python3 kan-an.py 输出.jpg 左 下 右 上 [宽]"""
import sys; sys.dont_write_bytecode = True
from PIL import Image, ImageDraw, ImageFont; import math
from ditu import LAND, LAKES, RIVERS, CITIES
o, a, b, c, d = sys.argv[1], *map(float, sys.argv[2:6]); W = int(sys.argv[6]) if len(sys.argv) > 6 else 1000; kx = math.cos(math.radians((b + d) / 2)); s = W / ((c - a) * kx); H = int((d - b) * s); q = lambda p: ((p[0] - a) * kx * s, (d - p[1]) * s)
im = Image.new('RGB', (W, H), '#eef0ee'); D = ImageDraw.Draw(im)
for k, p in LAND.items():
    if k != 'antarctica': D.polygon([q(x) for x in p], fill='#e6dcc4', outline='#444')
for p in LAKES: D.polygon([q(x) for x in p], fill='#dfe7ea', outline='#667')
for r, p in RIVERS: D.line([q(x) for x in p], fill='#7d95a5')
f = ImageFont.truetype('/System/Library/Fonts/Hiragino Sans GB.ttc', 13)
for n, x, y, r in CITIES: X, Y = q((x, y)); D.ellipse((X - 2, Y - 2, X + 2, Y + 2), fill='#a33'); D.text((X + 4, Y - 7), n, font=f, fill='#a33')
im.save(o, quality=88)

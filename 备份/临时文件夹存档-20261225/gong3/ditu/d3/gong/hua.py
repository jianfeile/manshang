"""把一张草图画出来自己看。用法：python3 -I hua.py kan.json 输出.png ；kan.json = { box:[西,南,东,北](度), w, layers:[{ g:[圈…](1e-5 度), fill, line, lw, name, at:[x,y] }] }"""
import json, sys, math
from PIL import Image, ImageDraw, ImageFont
K = json.load(open(sys.argv[1])); x0, y0, x1, y1 = K['box']; W = K.get('w', 900); kx = math.cos(math.radians((y0 + y1) / 2)); k = W / ((x1 - x0) * kx); H = int((y1 - y0) * k); im = Image.new('RGB', (W, H), '#e4e8ea'); d = ImageDraw.Draw(im, 'RGBA'); F = ImageFont.truetype('/System/Library/Fonts/Hiragino Sans GB.ttc', K.get('fs', 13))
P = lambda r: [((r[i] / 1e5 - x0) * kx * k, (y1 - r[i + 1] / 1e5) * k) for i in range(0, len(r), 2)]
for L in K['layers']:
    g = [P(r) for r in L.get('g', [])]
    if L.get('fill'):
        m = Image.new('1', (W, H), 0); 
        for p in g:
            t = Image.new('1', (W, H), 0); ImageDraw.Draw(t).polygon(p, fill=1); from PIL import ImageChops; m = ImageChops.logical_xor(m, t)
        c = L['fill']; col = Image.new('RGB', (W, H), c[:7]); a = int(c[7:9] or 'ff', 16); im.paste(col, (0, 0), m.convert('L').point(lambda v: a if v else 0)); d = ImageDraw.Draw(im, 'RGBA')
    if L.get('line'):
        for p in g: d.line(p + p[:1], fill=L['line'], width=L.get('lw', 1))
for L in K['layers']:
    if L.get('name') and L.get('at'):
        x, y = (L['at'][0] - x0) * kx * k, (y1 - L['at'][1]) * k; d.ellipse((x - 2, y - 2, x + 2, y + 2), fill='#000'); d.text((x + 4, y - 7), L['name'], font=F, fill='#111', stroke_width=2, stroke_fill='#fff')
im.save(sys.argv[2])

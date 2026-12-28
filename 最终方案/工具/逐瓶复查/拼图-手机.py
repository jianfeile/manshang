#!/usr/bin/env python3
"""拼给手机看的对照图：1080 宽，每一样一块，名字和说明在上面（字大），图在下面排成一行。
用法：python3 拼图-手机.py 说明.json 输出.jpg
说明：{"title": "…", "sub": "…", "rows": [{"name": "…", "note": "…", "cells": [[图路径, "图下的字", [裁左,上,右,下] 可省, 1 表示“改后”、标成红字 可省], …]}, …]}"""
import json, os, re, sys
from PIL import Image, ImageDraw, ImageFont
S = json.load(open(sys.argv[1], encoding='utf8')); OUT = sys.argv[2]; F = '/System/Library/Fonts/Hiragino Sans GB.ttc'
f = lambda s, b=0: ImageFont.truetype(F, s, index=2 if b else 0)
W, PAD, GAP, BG, INK, DIM, RED = 1080, 36, 12, (251, 251, 249), (30, 28, 26), (105, 101, 95), (150, 56, 28)
def wrap(d, t, font, w):
    o = []
    for para in t.split('\n'):
        cur = ''
        for ch in re.findall(r"[A-Za-z0-9&'.-]+|.", para):      # 英文单词、数字不拆开
            if d.textlength(cur + ch, font=font) > w and ch not in '，。、；：）”': o.append(cur); cur = ch.lstrip()
            else: cur += ch
        o.append(cur)
    return o
im = Image.new('RGB', (W, 20000), BG); d = ImageDraw.Draw(im); y = 34
for l in wrap(d, S.get('title', ''), f(46, 1), W - 2 * PAD): d.text((PAD, y), l, font=f(46, 1), fill=INK); y += 62
for l in wrap(d, S['sub'], f(28), W - 2 * PAD) if S.get('sub') else []: d.text((PAD, y), l, font=f(28), fill=DIM); y += 40
for r in S['rows']:
    y += 18; d.line([(PAD, y), (W - PAD, y)], fill=(216, 212, 204), width=2); y += 22
    d.text((PAD, y), r['name'], font=f(38, 1), fill=INK); y += 54
    for l in wrap(d, r['note'], f(28), W - 2 * PAD) if r.get('note') else []: d.text((PAD, y), l, font=f(28), fill=DIM); y += 40
    y += 8; n = len(r['cells']); cw = (W - 2 * PAD - GAP * (n - 1)) // n; H = 0
    for i, c in enumerate(r['cells']):
        g = Image.open(c[0]).convert('RGB')
        if len(c) > 2 and c[2]: g = g.crop(tuple(c[2]))
        g = g.resize((cw, round(g.height * cw / g.width)), Image.LANCZOS); x = PAD + i * (cw + GAP); im.paste(g, (x, y + 38)); H = max(H, g.height); d.text((x + 2, y), c[1], font=f(26, 1), fill=RED if len(c) > 3 and c[3] else DIM)
    y += H + 38 + 14
im = im.crop((0, 0, W, y + 20)); os.makedirs(os.path.dirname(os.path.abspath(OUT)), exist_ok=True); im.save(OUT, quality=90); print(OUT, im.size)

#!/usr/bin/env python3
"""拼带中文标注的对照图。用法：python3 sheet.py 说明.json 输出.jpg
说明：{"title": "...", "sub": "...", "cols": ["盖着", ...], "w": 每格宽, "rows": [{"name": "...", "note": "...", "cells": [[图路径, "图下的字", [裁左,上,右,下] 可省], ...]}]}"""
import json, sys, os
from PIL import Image, ImageDraw, ImageFont
S = json.load(open(sys.argv[1], encoding='utf8')); OUT = sys.argv[2]; F = '/System/Library/Fonts/Hiragino Sans GB.ttc'
f = lambda s, b=0: ImageFont.truetype(F, s, index=2 if b else 0)
W = S.get('w', 420); PAD = 28; LEFT = S.get('left', 250); BG = (251, 251, 249); INK = (30, 28, 26); DIM = (120, 116, 110); RED = (150, 56, 28)
def wrap(d, t, font, w):
    o = []
    for para in t.split('\n'):
        cur = ''
        for ch in para:
            if d.textlength(cur + ch, font=font) > w: o.append(cur); cur = ch
            else: cur += ch
        o.append(cur)
    return o
rows = []; tmp = ImageDraw.Draw(Image.new('RGB', (10, 10)))
for r in S['rows']:
    ims = []
    for c in r['cells']:
        im = Image.open(c[0]).convert('RGB') if c and c[0] else None
        if im is not None and len(c) > 2 and c[2]: im = im.crop(tuple(c[2]))
        if im is not None: im = im.resize((W, round(im.height * W / im.width)), Image.LANCZOS)
        ims.append((im, c[1] if c and len(c) > 1 else ''))
    h = max(i.height for i, _ in ims if i is not None); rows.append((r, ims, h + (34 if any(t for _, t in ims) else 0)))
n = max(len(r['cells']) for r in S['rows']); TW = PAD + LEFT + n * (W + 14) + PAD - 14; head = 40 + (44 if S.get('title') else 0) + (30 * len(wrap(tmp, S['sub'], f(20), TW - 2 * PAD)) if S.get('sub') else 0) + (40 if S.get('cols') else 0)
TH = head + sum(h + 26 for _, _, h in rows) + PAD; im = Image.new('RGB', (TW, TH), BG); d = ImageDraw.Draw(im); y = 28
if S.get('title'): d.text((PAD, y), S['title'], font=f(32, 1), fill=INK); y += 48
if S.get('sub'):
    for l in wrap(d, S['sub'], f(20), TW - 2 * PAD): d.text((PAD, y), l, font=f(20), fill=DIM); y += 30
if S.get('cols'):
    y += 6
    for i, c in enumerate(S['cols']): d.text((PAD + LEFT + i * (W + 14) + 4, y), c, font=f(22, 1), fill=RED)
    y += 34
for r, ims, h in rows:
    d.line([(PAD, y), (TW - PAD, y)], fill=(222, 219, 212)); y += 12; ty = y + 6
    for l in wrap(d, r['name'], f(26, 1), LEFT - 20): d.text((PAD, ty), l, font=f(26, 1), fill=INK); ty += 36
    for l in wrap(d, r.get('note', ''), f(19), LEFT - 24): d.text((PAD, ty), l, font=f(19), fill=DIM); ty += 28
    for i, (g, t) in enumerate(ims):
        x = PAD + LEFT + i * (W + 14)
        if g is not None: im.paste(g, (x, y))
        if t: d.text((x + 4, y + (g.height if g is not None else 0) + 6), t, font=f(18), fill=DIM)
    y += h + 14
os.makedirs(os.path.dirname(os.path.abspath(OUT)), exist_ok=True); im.save(OUT, quality=90); print(OUT, im.size)

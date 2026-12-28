#!/usr/bin/env python3
"""把 jobs/tk-*.out（酒瓶进场、换瓶时每一帧的外框）汇成表。
用法：python3 最终方案/示意图/源/汇总酒瓶路径.py
每条路径是一串 [毫秒, 最左, 最右, 最上, 最下]（屏幕像素，瓶身各圈的外接框，比真实轮廓略大）。
看三件事：① 起点酒瓶在哪（是不是已经在屏幕里面，在的话就是凭空出现）；② 路上外框压不压到推荐稿右边那条带/右栏；③ 停下来以后在哪。"""
import json, glob, os, re
here = os.path.dirname(os.path.abspath(__file__))
GL = {'rocks': '古典杯', 'collins': '高球杯', 'balloon': '葡萄酒杯', 'coupe': '碟形杯', 'martini': '马天尼杯', 'flute': '香槟杯'}
BOT = ['伏特加', '龙舌兰', '摩卡壶']

def inter(f, r):
    x0, x1, y0, y1 = max(f[1], r[0]), min(f[2], r[2]), max(f[3], r[1]), min(f[4], r[3])
    return (x1 - x0, y1 - y0) if x1 > x0 and y1 > y0 else None

for path in sorted(glob.glob(os.path.join(here, 'jobs', 'tk-*.out'))):
    name = os.path.basename(path)[3:-4]
    try: d = json.load(open(path))
    except Exception: print(f'## {name}：读不了（还没跑完？）\n'); continue
    ev = [o['ev'] for o in d.get('out', []) if isinstance(o, dict) and isinstance(o.get('ev'), str)]
    info = next((json.loads(v) for v in ev if v.startswith('{') and '"railTop"' in v), None)
    if not info: print(f'## {name}：没有版式信息\n'); continue
    W, H, phone = info['W'], info['H'], name[0] == 'p'
    if phone: rect = (W - info['rail'], info['railTop'], W, H - info['barFree'] - 8); what = '右带'
    else:
        colR = max(228, min(300, round(W * .208))); rect = (W - 64 - colR, info['railTop'], W - 64, round(info['geo']['base'])); what = '右栏'
    print(f'## {name}（{W}×{H}）  {what}矩形 x{rect[0]}–{rect[2]} y{rect[1]}–{rect[3]}')
    print('| 场合 | 起点外框（左–右 / 上–下） | 起点在屏幕里露出多宽 | 路上压到' + what + '（帧数 / 最深 宽×高 / 时间段） | 停稳后外框 |')
    print('|---|---|---|---|---|')
    glass, bi, first = None, 0, True
    for v in ev:
        if v.startswith('{') and '"glass"' in v and '"railTop"' not in v and '"rail"' not in v:
            glass = json.loads(v)['glass']; bi = 0; continue
        if not v.startswith('[['): continue
        tr = [f for f in json.loads(v) if f[1] is not None]
        if not tr: continue
        # 换瓶那一下，第一帧可能还是上一瓶的位置；取头 8 帧里最靠右的那一帧当起点
        f0, fl = max(tr[:8], key=lambda f: f[1]), tr[-1]
        hits = [(f[0], inter(f, rect)) for f in tr]; hits = [(t, h) for t, h in hits if h]
        deep = max(hits, key=lambda x: x[1][0] * x[1][1])[1] if hits else None
        shown = max(0, min(W, f0[2]) - max(0, f0[1])) if f0[1] < W and f0[4] > 0 and f0[3] < H else 0
        label = '进吧台（古典杯，金酒）' if first else f'{GL.get(glass, glass)} · 换成{BOT[bi % 3]}'
        hit = f'{len(hits)} 帧 / {deep[0]}×{deep[1]} / {hits[0][0]}–{hits[-1][0]} ms' if hits else '不压'
        print(f'| {label} | {f0[1]}–{f0[2]} / {f0[3]}–{f0[4]} | {shown} | {hit} | {fl[1]}–{fl[2]} / {fl[3]}–{fl[4]} |')
        if first: first = False
        else: bi += 1
    print()

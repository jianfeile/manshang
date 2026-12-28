#!/usr/bin/env python3
"""把 jobs/msa-*.out（按推荐稿的尺寸量：六种杯 × 三瓶 × 待命/按住倒）汇成表。
用法：python3 最终方案/示意图/源/汇总推荐稿量尺寸.py
量的是 kit2.js 里 MK2.measure() 的结果：酒瓶瓶身（分段凸包，不含把手和盖）压不压到推荐稿的几块地方。
手机：左上字块、左带、右带、底栏、“声音”按钮；电脑：左栏、右栏、“声音”按钮。"""
import json, glob, os
here = os.path.dirname(os.path.abspath(__file__))
GL = {'rocks': '古典杯', 'collins': '高球杯', 'balloon': '葡萄酒杯', 'coupe': '碟形杯', 'martini': '马天尼杯', 'flute': '香槟杯'}
BT = {'gin': '金酒', 'espresso': '摩卡壶', 'tequila': '龙舌兰'}
ORDER = ['p360x640', 'p375x667', 'p390x664', 'p390x844', 'p430x932', 't768x1024', 'l844x390', 'd1024x768', 'd1280x720', 'd1440x900', 'd1920x1080']
box = lambda b: f'{b[2]-b[0]}×{b[3]-b[1]} @x{b[0]}–{b[2]} y{b[1]}–{b[3]}' if b else '—'

for name in ORDER:
    path = os.path.join(here, 'jobs', f'msa-{name}.out')
    if not os.path.exists(path): continue
    try: d = json.load(open(path))
    except Exception: print(f'## {name}：读不了（还没跑完？）\n'); continue
    rows = [json.loads(o['ev']) for o in d.get('out', []) if isinstance(o, dict) and isinstance(o.get('ev'), str) and o['ev'].startswith('{"tag"')]
    if not rows: print(f'## {name}：没有数据\n'); continue
    r0 = rows[0]; wide = r0['wide']
    print(f"## {name}（{r0['W']}×{r0['H']}，{'电脑排法' if wide else '手机排法'}，{len(rows)} 条，页面报错 {len(d.get('logs') or [])} 条）")
    seen = {}
    for r in rows: seen.setdefault(r['glass'], r)
    if not wide:
        print(f"带宽 {r0['rail']}，两带 y{r0['railTop']}–{r0['railBot']}（高 {r0['railBot']-r0['railTop']}），底栏顶 y{r0['barTop']}，字块 x20–{r0['titleRight']} y58–{r0['titleBottom']}，顶栏底 y{r0['head']}")
        print('| 杯 | 杯口线 | 杯底线 | 杯宽 | 杯壁到左带 / 右带 | 杯口线 − 字块底 |'); print('|---|---|---|---|---|---|')
        for g, r in seen.items(): print(f"| {GL[g]} | {r['rim']} | {r['base']} | {r['R']-r['L']} | {r['gapL']} / {r['gapR']} | {r['rimBelowTitle']} |")
        keys = [('hitTitle', '字块'), ('hitRailR', '右带'), ('hitRailL', '左带'), ('hitBar', '底栏'), ('hitSound', '声音按钮')]
    else:
        print(f"左栏宽 {r0['colL']}，右栏宽 {r0['colR']}，右栏 y{r0['bandTop']}–{r0['base']}（高 {r0['base']-r0['bandTop']}），顶栏底 y{r0['head']}")
        print('| 杯 | 杯口线 | 杯底线 | 杯宽 | 杯壁到左栏 / 右栏 |'); print('|---|---|---|---|---|')
        for g, r in seen.items(): print(f"| {GL[g]} | {r['rim']} | {r['base']} | {r['R']-r['L']} | {r['gapL']} / {r['gapR']} |")
        keys = [('hitColL', '左栏'), ('hitColR', '右栏'), ('hitSound', '声音按钮')]
    print(); print('| 杯 | 瓶 | 状态 | 瓶身 最左 / 最上 / 最下 | ' + ' | '.join(k[1] for k in keys) + ' |'); print('|---|---|---|---|' + '---|' * len(keys))
    n = {k[0]: 0 for k in keys}
    for r in rows:
        hs = [r.get(k[0]) for k in keys]
        for k, h in zip(keys, hs):
            if h: n[k[0]] += 1
        if any(hs): print(f"| {GL[r['glass']]} | {BT.get(r.get('bot'), r.get('bot'))} | {'待命' if r['tag']=='idle' else '按住倒'} | {r.get('botL')} / {r.get('botTop')} / {r.get('botLow')} | " + ' | '.join(box(h) for h in hs) + ' |')
    print('合计压到：' + '，'.join(f'{k[1]} {n[k[0]]} 条' for k in keys) + f'（共 {len(rows)} 条；没列出来的都不压）\n')

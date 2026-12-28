#!/usr/bin/env python3
"""乳清糖液、可乐糖浆原来用一个小函数 lab(…) 搭，并函数瓶.mjs 认不了。先照 lab 的写法原样展开成两条普通的 A(…)，样子一点不变，后面再换。
用法：python3 展开蓝盖瓶.py <瓶型 sy2.js 的副本>      只改给它的这一份。"""
import re, sys
f = sys.argv[1]; t = open(f, encoding='utf8').read()
FILL = {'whey': '13.4', 'colasy': '12.6'}
for id in ('whey', 'colasy'):
    m = re.search(r"  lab\('" + id + r"', '([^']+)', '([^']+)', '([^']+)', \{ liquid: ('#\w+'), look: ('\w+'), (?:fill: 12\.6, )?labels: \[(\{.*?\})\] \}\);\n", t); assert m, id
    zh, short, en, liq, look, lab = m.groups()
    new = (f"  A('{id}', {{ zh: '{zh}', short: '{short}', en: '{en}',\n    body: DURAN, glass: '#f2f7f6', wall: .26, foot: .7, heel: 1.1, fill: {FILL[id]}, liquid: {liq}, look: {look},\n"
           f"    labels: [{lab}, {{ art: 'sy2-scale', y0: 2.2, y1: 10.2, w: 3.8, th: 62, mat: 'print', back: null }}],\n"
           "    parts: [{ body: [[14.95, 2.1], [15.15, 2.5, , , .1], [15.5, 2.5, , , .1], [15.6, 2.12]], base: false, mat: 'plastic', col: '#2a66c4' }],\n"
           "    cap: [screw(15.72, 18.3, 2.74, '#2a66c4', { n: 40 })] });\n")
    t = t[:m.start()] + new + t[m.end():]
open(f, 'w', encoding='utf8').write(t); print('展开了：whey colasy')

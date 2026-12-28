#!/usr/bin/env python3
"""糖浆第一批并进 sy2.js 的副本以后，把没人再用的旧零件删掉：旧姜块 gin（每次打开网站白算 0.24 秒）、旧椰片 coco、斑斓瓶里的旧叶子 pan。
用法：python3 去旧零件.py <瓶型 sy2.js 的副本>      只改给它的这一份；还有别处在用就停下来，不删。"""
import re, sys
f = sys.argv[1]; s = open(f, encoding='utf8').read()
def used(n, t): return len(re.findall(r"(?<![\w.$'-])" + n + r"(?![\w$'-])", t))
def close(t, i):
    n = 0
    for k in range(i, len(t)):
        if t[k] in '([{': n += 1
        elif t[k] in ')]}':
            n -= 1
            if not n: return k + 1
    sys.exit('括号没配上')
for name, start, names in (('旧姜块', '  const gin = geo(); {', ['gin']), ('旧椰片', '  const coco = geo(), cr = rnd(31); {', ['coco', 'cr']), ('旧斑斓叶', '  const blade = k =>', ['blade', 'sq', 'pan'])):
    if s.count(start) != 1: sys.exit(f'{name}：开头对不上（{s.count(start)} 次）')
    a = s.index(start); b = close(s, s.index('{', a)) if name != '旧斑斓叶' else s.index(';\n', close(s, s.index('inner(', a) + 5)) + 1
    e = s.index('\n', b) + 1; rest = s[:a] + s[e:]
    bad = [n for n in names if used(n, rest)]
    if bad: sys.exit(f'{name}：别处还在用 {bad}，没删')
    if s[b:e].strip() not in ('', ';'): sys.exit(f'{name}：后面还跟着别的：{s[b:e][:80]}')
    s = rest; print('删了', name)
open(f, 'w', encoding='utf8').write(s)

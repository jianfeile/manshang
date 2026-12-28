"""改源代码用的小工具：ti.sub(文件, [(原文, 新文), …])，每处原文必须正好出现一次"""
import sys
def sub(p, reps):
    s = open(p, encoding='utf-8').read(); bad = [(s.count(a), a[:120]) for a, b in reps if s.count(a) != 1]
    # 逐条替换（后面的可能依赖前面的），先整体查一遍给个提示
    for a, b in reps:
        n = s.count(a); assert n == 1, (p, n, a[:140]); s = s.replace(a, b)
    open(p, 'w', encoding='utf-8').write(s); print(p, len(s))

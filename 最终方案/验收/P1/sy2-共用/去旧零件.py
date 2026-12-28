#!/usr/bin/env python3
"""糖浆三批都并进 sy2.js 的副本以后，把没人再用的旧零件、旧小函数一条条删掉。只删最外面一层、整个文件里再没有别处用到的 const；删到没有可删的为止。
用法：python3 去旧零件.py <瓶型 sy2.js 的副本>      只改给它的这一份。"""
import re, sys
f = sys.argv[1]; s = open(f, encoding='utf8').read(); n0 = len(s)
def skip(t, i):
    c = t[i]
    if t.startswith('//', i): e = t.find('\n', i); return len(t) if e < 0 else e
    if t.startswith('/*', i): return t.index('*/', i) + 2
    if c in '\'"':
        k = i + 1
        while t[k] != c: k += 2 if t[k] == '\\' else 1
        return k + 1
    if c == '`':
        k = i + 1
        while t[k] != '`': k += 2 if t[k] == '\\' else 1
        return k + 1
    return i
def close(t, i):
    n = 0; k = i
    while k < len(t):
        j = skip(t, k)
        if j != k: k = j; continue
        if t[k] in '([{': n += 1
        elif t[k] in ')]}':
            n -= 1
            if not n: return k + 1
        k += 1
    sys.exit('括号没配上')
def used(n, t): return re.search(r"(?<![\w$'-])(?<!(?<!\.\.)\.)" + re.escape(n) + r"(?![\w$'-])", t)
def strip_comments(t):
    o = []; k = 0
    while k < len(t):
        j = skip(t, k)
        if j != k:
            if not t.startswith(('//', '/*'), k): o.append(t[k:j])
            k = j; continue
        o.append(t[k]); k += 1
    return ''.join(o)
def stmts(t):
    """最外面一层（(() => { … })() 里面）的语句：(开头, 结尾)。const 到分号为止；单独的 { … } 块、别的语句也各算一条"""
    i = t.index('(() => {') + 8; end = close(t, i - 1) - 1; o = []; k = i
    while k < end:
        while k < end and t[k] in ' \t\n;': k += 1
        j = skip(t, k) if k < end else k
        if j != k: k = j; continue
        if k >= end: break
        a = k
        if t[k] == '{': k = close(t, k); o.append((a, k)); continue
        while k < end and t[k] != ';':
            j = skip(t, k)
            if j != k: k = j; continue
            k = close(t, k) if t[k] in '([{' else k + 1
        k += 1; o.append((a, k))
    return o
def parts(d):
    """const 后面按最外层逗号拆开，返回 [(名字们, 原文)]"""
    o = []; k = a = 0
    while k <= len(d):
        if k == len(d) or d[k] == ',':
            seg = d[a:k]; m = re.match(r'\s*(?:\{([^{}]*)\}|([\w$]+))\s*=', seg)
            if not m: sys.exit('看不懂这一段：' + seg[:80])
            o.append(([x.split(':')[-1].strip() for x in m.group(1).split(',')] if m.group(1) is not None else [m.group(2)], seg, m.group(1) is not None)); a = k + 1; k += 1; continue
        j = skip(d, k)
        if j != k: k = j; continue
        k = close(d, k) if d[k] in '([{' else k + 1
    return o
gone = []
for _ in range(60):
    hit = False
    for (a, z) in stmts(s):
        t = s[a:z]
        if not t.startswith('const '): continue
        body = t[6:].rstrip().rstrip(';'); P = parts(body); keep = []; drop = []
        # 后面紧跟着的 { … } 块是给前面这几个 const 填东西的：名字只在自己这条和这个块里出现，就算没人用
        q = z
        while q < len(s) and s[q] in ' \t': q += 1
        blk = (q, close(s, q)) if q < len(s) and s[q] == '{' else None
        rest = strip_comments(s[:a]) + '\n' + strip_comments(s[z:] if not blk else s[blk[1]:]); inblk = strip_comments(s[blk[0]:blk[1]]) if blk else ''
        whole = not blk
        for i, (ns, seg, des) in enumerate(P):
            others = ' '.join(p[1] for k2, p in enumerate(P) if k2 != i)
            if blk: ok = all(not used(n, rest) for n in ns)
            else: ok = all(not used(n, rest) and not used(n, others) for n in ns) if not des else False
            (drop if ok else keep).append((ns, seg, des))
        if blk:
            if keep: continue                       # 块里填的东西还有人用，整段留着
            e = blk[1]
        elif not drop: 
            # 解构出来的几个名字里，没人用的那几个可以不留（只动 const { … } = 开头的）
            continue
        else: e = z
        # 行首的缩进和行尾的换行一起去掉（整条删的时候）
        if not keep:
            b = a
            while b > 0 and s[b - 1] in ' \t': b -= 1
            while e < len(s) and s[e] in ' \t;': e += 1
            if e < len(s) and s[e] == '\n' and (b == 0 or s[b - 1] == '\n'): e += 1
            else: b = a
            s = s[:b] + s[e:]
        else: s = s[:a] + 'const ' + ','.join(p[1] for p in keep).lstrip() + ';' + s[z:]
        gone += [n for p in drop for n in p[0]]; hit = True; break
    if not hit: break
# 只剩说明、后面空着的小标题不用管；连着两行空行收成一行
s = re.sub(r'\n{3,}', '\n\n', s)
open(f, 'w', encoding='utf8').write(s); print('删了没人用的：', ' '.join(gone) or '没有', f'；{n0} → {len(s)} 字')

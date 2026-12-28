import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
# -*- coding: utf-8 -*-
"""红酒页主程序改成三种话的：python3 gai.py [--yuan <源头文件夹>] [--chu <写到哪个文件夹>]
   源头 S/hong-src/hong.js（跟 di/ 里存的底本不一样就先报差在哪几行）→ 把自己起名叫 T 的变量改名 → 照 gai1.py、gai2.py 一条条替换 → 写到 ../src/hong/hong.js
   源头改过以后（比如地图、酒标合进来）照样能套：python3 gai.py --yuan ../../he --chu ../src/hong
     替换一小段的，原文找不到就报；整行换掉的，源头那一行跟底本不一样就报，不会悄悄冲掉新改的（gai-he.py 里是照 gong3/he 那份写好的几行，对得上就用它）"""
import os, subprocess, sys, difflib, hashlib, importlib.util
HERE = os.path.dirname(os.path.abspath(__file__)); Y = os.path.dirname(HERE); SRC = os.path.join(os.path.dirname(os.path.dirname(Y)), 'hong-src')
av = sys.argv[1:]; opt = lambda k, d: os.path.abspath(av[av.index(k) + 1]) if k in av else d
SRC, OUT = opt('--yuan', SRC), opt('--chu', f'{Y}/src/hong'); os.makedirs(OUT, exist_ok=True)
rd = lambda p: open(p, encoding='utf-8').read()
a, b = rd(f'{HERE}/di/hong.js'), rd(f'{SRC}/hong.js')
if a != b:
    print('源头 hong.js 跟底本不一样了，这几行变了（改完核对一遍，再把新的拷进 di/）：')
    for t in difflib.unified_diff(a.split('\n'), b.split('\n'), lineterm='', n=0): print(t[:260])
tmp = os.environ.get('TMPDIR', '/tmp') + '/hong-gai.js'
def ming(src):
    subprocess.run(['node', '--expose-internals', f'{Y}/zhu-gong/gai-ming.cjs', src, tmp, *'Wt long Ks parts X X X X X X X X X X X'.split()], check=True); return rd(tmp).split('\n')
base = set(ming(f'{HERE}/di/hong.js')); orig = ming(f'{SRC}/hong.js'); cur = orig[:]; after = {}; bad = 0
def load(f): sp = importlib.util.spec_from_file_location(f.replace('-', '_'), f'{HERE}/{f}.py'); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m
HE = load('gai-he').H; md5 = lambda x: hashlib.md5(x.encode()).hexdigest()
def at(k):
    l = [i for i, x in enumerate(orig) if x.startswith(k)] or [i for i, x in enumerate(orig) if k in x]
    if len(l) != 1: print('找不准这一行', len(l), k[:90]); return None
    return l[0]
for f in ('gai1', 'gai2'):
    sp = importlib.util.spec_from_file_location(f, f'{HERE}/{f}.py'); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
    for p in m.P:
        i = at(p[1])
        if i is None: bad += 1; continue
        if p[0] == 'S':
            n = cur[i].count(p[2])
            if n != 1: print('原文出现', n, '次：第', i + 1, '行', p[2][:120]); bad += 1; continue
            cur[i] = cur[i].replace(p[2], p[3])
        elif p[0] == 'L':
            if orig[i] in base: cur[i] = p[2].strip('\n')
            else:
                h = next((x[2] for x in HE if x[0] == p[1] and x[1] == md5(orig[i])), None)
                if h: cur[i] = h.strip('\n'); print('用了 gai-he.py 里的那一行：', p[1][:60])
                else: print('这一行要整行换，可源头里它跟底本不一样了，照新的改一遍写进 gai-he.py：第', i + 1, '行', p[1][:80], 'md5', md5(orig[i])); bad += 1
        else: after.setdefault(i, []).append(p[2].strip('\n'))
if bad: sys.exit(f'{bad} 处没改成')
out = []
for i, x in enumerate(cur): out.append(x); out += after.get(i, [])
o = f'{OUT}/hong.js'; open(o, 'w', encoding='utf-8').write('\n'.join(out)); subprocess.run(['node', '--check', o], check=True); print('写好了', o, len('\n'.join(out)))

# ---- 另外几个文件
sp = importlib.util.spec_from_file_location('gai3', f'{HERE}/gai3.py'); g3 = importlib.util.module_from_spec(sp); sp.loader.exec_module(g3)
YC = (_BAO + '/bot/dev/out/yc/hong')
for name, l in g3.F.items():
    s = rd(f'{YC}/js/wall.js' if name == 'wall.js' and not os.path.exists(f'{SRC}/wall.js') else f'{SRC}/{name}')
    for a, b in l:
        if isinstance(a, list): a = next((x for x in a if s.count(x) == 1), a[0])   # 原文有两种写法的，哪种对得上用哪种
        n = s.count(a)
        if n != 1: sys.exit(f'{name} 原文出现 {n} 次：{a[:120]}')
        s = s.replace(a, b)
    o = f'{OUT}/{name}'; open(o, 'w', encoding='utf-8').write(s); print('写好了', o, len(s))
    if name.endswith('.js'): subprocess.run(['node', '--check', o], check=True)

def ping(css):
    """yu.css 里“:root:not(:lang(zh)){ 一堆规则 }”是套着写的（好读），老一点的浏览器不认套着的写法，这里摊平：每个选择器前头都补上 :root:not(:lang(zh))"""
    HEAD = ':root:not(:lang(zh))'
    def cut(sel):
        out, d, t = [], 0, ''
        for c in sel:
            if c in '([': d += 1
            if c in ')]': d -= 1
            if c == ',' and not d: out.append(t); t = ''
            else: t += c
        return out + [t]
    def end(t, i):
        d = 0
        while i < len(t):
            if t[i] == '{': d += 1
            elif t[i] == '}':
                d -= 1
                if not d: return i
            i += 1
        raise SystemExit('样式里大括号对不上')
    def flat(body):
        o, i = '', 0
        while i < len(body):
            if body[i].isspace(): o += body[i]; i += 1; continue
            if body.startswith('/*', i): j = body.index('*/', i) + 2; o += body[i:j]; i = j; continue
            j = body.index('{', i); k = end(body, j); sel = body[i:j].strip()
            if sel.startswith('@'): o += f'{sel}{{{flat(body[j + 1:k])}}}'
            else: o += ','.join(f'{HEAD} {x.strip()}' for x in cut(sel)) + body[j:k + 1]
            i = k + 1
        return o
    out, i = '', 0; MARK = HEAD + '{\n  /*套*/'
    while True:
        j = css.find(MARK, i)
        if j < 0: return out + css[i:]
        b = css.index('{', j); k = end(css, b); out += css[i:j] + flat(css[b + 1:k].replace('/*套*/', '').strip('\n')).rstrip() + '\n'; i = k + 1
s = rd(f'{SRC}/hong.css').rstrip('\n') + ping(rd(f'{HERE}/yu.css')).rstrip('\n') + '\n'; open(f'{OUT}/hong.css', 'w', encoding='utf-8').write(s); print('写好了 hong.css', len(s))

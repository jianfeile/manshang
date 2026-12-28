# -*- coding: utf-8 -*-
"""项目主人只点头一部分的时候用（任务卡 P9.6 乙）：把开发会话给主站打的补丁，套到网站现在的代码上。
   他那几份补丁是照“样样都有”的副本写的，有一处对不上就整份不写。这里一条条试：
     对得上的，改；对不上的先放着，等别的改完再试一遍；写法不同的，换成旁边 网站上另写的.py 里那一条；
     最后还对不上的分两堆：网站上根本没有那句话的（没点头的那几样里的），跳过；网站上有那句话、却对不上的，列出来，要人看，退出码 1。
   用法（在交接包根目录跑），看文件名后缀认是哪一种：
     python3 最终方案/任务/P9-改法/只点头一部分/套补丁.py <补丁文件夹> <改过名、套过字的 app.js> <写到哪.js>
     python3 最终方案/任务/P9-改法/只点头一部分/套补丁.py <补丁文件夹> <网站现在的 index.html>  <写到哪.html>
     python3 最终方案/任务/P9-改法/只点头一部分/套补丁.py <补丁文件夹> <网站现在的 style.css>   <写到哪.css>
   <补丁文件夹> 是放 gai-app-1.py …、gai-hou.py、gai-html.py、gai-css.py 的那一个（归档以后是 任务/三种语言/改法/主站）。只写 <写到哪> 那一份。"""
import glob, io, os, re, subprocess, sys
KIND = os.path.splitext(sys.argv[2])[1] if len(sys.argv) == 4 else ''
if KIND not in ('.js', '.html', '.css') or not glob.glob(f'{sys.argv[1]}/gai-*.py'): print(__doc__); sys.exit(2)
GAI, BASE, OUT = sys.argv[1:]; HERE = os.path.dirname(os.path.abspath(__file__)); rd = lambda f: io.open(f, encoding='utf8').read(); s = base = rd(BASE); P = []
if KIND == '.css':   # 样式只在末尾加两节，没有对不对得上的事：让那份脚本读我们给的、写到我们要的地方
    if '.yu3{' in base: print('这份样式已经加过了，要拿没加过的来'); sys.exit(2)
    class Jia:
        @staticmethod
        def open(f, m='r', **k): return io.open(OUT if 'w' in m else BASE, m, encoding='utf8')
    src = rd(f'{GAI}/gai-css.py').replace('import io\n', ''); exec(compile(src, 'gai-css.py', 'exec'), {'io': Jia, 'print': lambda *a: None, '__file__': f'{GAI}/gai-css.py'}); t = rd(OUT)
    if not t.startswith(base.rstrip('\n')) or t.count('{') != t.count('}'): print('样式不对：前头被改了，或者括号不成对'); sys.exit(1)
    print(f'样式：末尾加了 {len(t) - len(base)} 个字，前头一个字没动。'); sys.exit(0)
def shou(f):   # 不跑它，只把里头一条条 rep(原文, 新文, 次数) 收下来：去掉开头读文件、结尾写文件
    src = rd(f); L = src[src.index('def rep('):].split('\n'); j = 1
    while j < len(L) and (L[j].startswith((' ', '\t')) or not L[j].strip()): j += 1
    body = '\n'.join(L[j:]); k = [x for x in (body.find('\nif bad'), body.find('\nio.open(')) if x >= 0]; name = os.path.basename(f)[:-3]; n = [0]
    def rep(a, b, times=1, tihuan=''): n[0] += 1; P.append([f'{name} 第 {n[0]} 处', a, b, times, tihuan])
    exec(compile(body[:min(k)] if k else body, f, 'exec'), {'rep': rep, 'io': io, 'sys': sys})
if KIND == '.html': shou(f'{GAI}/gai-html.py')
else:
    for f in sorted(glob.glob(f'{GAI}/gai-app-*.py')): shou(f)
    hou = f'{GAI}/gai-hou.py'   # 收尾那一份的写法是 gai('app.js', [(原文, 新文), …])，只收 app.js 的
    if os.path.exists(hou):
        src = rd(hou); k = [0]
        def gai(f, L):
            for a, b in L if f == 'app.js' else []: k[0] += 1; P.append([f'gai-hou 第 {k[0]} 处', a, b, 1, ''])
        exec(compile(src[src.index('\ngai('):], hou, 'exec'), {'gai': gai})
other = len(P)
if KIND == '.js': shou(f'{HERE}/网站上另写的.py')
ours = P[other:]; theirs = P[:other]
def yi_bian(L):
    global s; left = []
    for p in L:
        if s.count(p[1]) == p[3]: s = s.replace(p[1], p[2])
        else: left.append(p)
    return left
left = yi_bian(theirs); mine = yi_bian(ours); n = len(left) + 1
while len(left) < n: n = len(left); left = yi_bian(left)
lost = len(left)
# 原文里有哪句话、哪个名字是网站上根本没有的，就是没点头的那几样里的
HAN = r'[\u4e00-\u9fff]'; TXT = r"T`([^`]*)`|T\('([^']*)'\)" if KIND == '.js' else r'>([^<>]+)<|\sid="([^"]+)"'
words = lambda a: {w for x in re.findall(TXT, a) for w in x if w.strip() and (KIND == '.html' or re.search(HAN, w))}; ids = lambda a: {w for w in re.findall(r'[A-Za-z_$][\w$]{3,}', a)}; has = ids(base)
gone = lambda a: any(w not in base for w in words(a)) or any(w not in has for w in ids(a))
used = [p for p in ours if p not in mine]; left = [p for p in left if not any(u[4] and u[4] in p[1] for u in used)]; look = [p for p in left if not gone(p[1])]; skip = [p for p in left if gone(p[1])]
# 没有“点开看介绍”的，换酒名、原料名那一段没人带，另载一份 huan.js（旁边那份，要拷进 js/）
extra = ''; m = '<script src="js/masters.js"></script>\n'
if KIND == '.html' and 'js/about.js' not in s and 'js/huan.js' not in s:
    if s.count(m) != 1: print('没找到 js/masters.js 那一行，js/huan.js 没地方放'); sys.exit(1)
    s = s.replace(m, m + '<script src="js/huan.js"></script>\n'); extra = '加了一行载 js/huan.js：把旁边那份 huan.js 拷进 js/。'
io.open(OUT, 'w', encoding='utf8').write(s); err = ''
if KIND == '.js': r = subprocess.run(['node', '--check', OUT], capture_output=True, text=True); err = r.stderr.strip().split('\n')[0] if r.returncode else ''
print(f'开发会话的 {len(theirs)} 处：照原样改了 {len(theirs) - lost} 处，换成另写的 {lost - len(left)} 处，网站上没有那句话、跳过 {len(skip)} 处，要人看 {len(look)} 处。{extra}')
for p in skip: print('  跳过', p[0], '｜', ' '.join(p[1].split())[:90])
for p in look: print('  要看', p[0], f'｜找到 {s.count(p[1])} 次，该是 {p[3]} 次｜', ' '.join(p[1].split())[:160])
if KIND == '.js': print('语法不过：' + err if err else '语法过')
sys.exit(1 if look or err else 0)

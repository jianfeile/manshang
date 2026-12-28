import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../../../备份/临时文件夹存档-20261225'))
"""把红酒页并进链接那份（bot/dev/out/yc）：首页导航加“红酒”，整个红酒页放进 yc/hong/，再列出这次要传的文件。
   用法：python3 lian.py [红酒页副本名，默认 hong]；传完跑 python3 lian.py 记 ，把这次传的记下来"""
import os, sys, json, shutil, hashlib
ROOT = _BAO; OUT = ROOT + '/bot/dev/out/'; YC = OUT + 'yc/'; HERE = os.path.dirname(os.path.abspath(__file__)) + '/'; REC = HERE + 'yc-传过的.json'
rd = lambda p: open(p, encoding='utf-8').read(); sha = lambda p: hashlib.sha256(open(p, 'rb').read()).hexdigest()
def files():
    o = {}
    for a, d, b in os.walk(YC):
        d[:] = [x for x in d if not x.startswith('.')]
        for f in b:
            if not f.startswith('.'): p = os.path.join(a, f); o[os.path.relpath(p, YC)] = sha(p)
    return o
if not os.path.exists(REC): json.dump(files(), open(REC, 'w'), indent=0); print('头一回：把现在 yc 里的当成已经传过的', len(files()))
if sys.argv[1:] == ['记']: json.dump(files(), open(REC, 'w'), indent=0); print('记下了', len(files())); sys.exit()
NAME = sys.argv[1] if len(sys.argv) > 1 else 'hong'
JIE = OUT + 'jie/'                                                                         # 调酒那部分照 jie/ 拷一遍；酒标不动，试用的两页不带；红酒那几处改动下面会再套上
for a_, d_, b_ in os.walk(JIE):
    d_[:] = [x for x in d_ if not x.startswith('.') and x != 'labels']
    for f in b_:
        if f.startswith('.') or f in ('calm.html', 'no3d.html'): continue
        p = os.path.join(a_, f); r = os.path.relpath(p, JIE); q = YC + r; os.makedirs(os.path.dirname(q), exist_ok=True)
        if not os.path.exists(q) or sha(q) != sha(p): shutil.copyfile(p, q)
JIAN = ('满上是一个可以上手的鸡尾酒调酒台，外加一整块红酒。左右滑动挑一杯酒，按住画面倒酒，松手就停，还能加冰、搅拌、摇壶、放装饰，最后看每样原料差了几毫升。35 款经典酒，加上十位世界级调酒师的 63 款作品，一格一杯摆在立体的格子柜里。'
        '酒柜里的 145 样原料照市面上的瓶子做成 3D，能拿近了转着看，有几样点开有详细介绍。也能自由调、保存和分享自己的配方。'
        '红酒单独一块：转转地球，从国家一路放大到村子，看哪儿出什么酒；一千二百多款红酒，点开有现在多少钱、能不能喝、什么味道、怎么喝、配什么菜，能按葡萄、价钱、口味筛。画面是白底的实时 3D。类似：鸡尾酒模拟器、电子酒单、红酒产区地图。')
s = rd(YC + 'index.html')
if 'goWine' not in s:
    a = '<button id="goCab" type="button"><span class="xl">我的</span>酒柜</button>\n'; assert s.count(a) == 1; s = s.replace(a, a + '        <a id="goWine" href="hong/index.html">红酒</a>\n')
    a = '<meta name="claude:search" content="'; assert s.count(a) == 1; i = s.index(a) + len(a); s = s[:i] + JIAN + s[s.index('"', i):]
    open(YC + 'index.html', 'w', encoding='utf-8').write(s)
s = rd(YC + 'index.html')
if "'#hong'" not in s:  # 网址后面加 #hong 直接进红酒
    a = '<link rel="icon" href="data:,">\n'; assert s.count(a) == 1; s = s.replace(a, a + "<script>if (location.hash === '#hong') location.replace('hong/index.html');</script>\n")
    open(YC + 'index.html', 'w', encoding='utf-8').write(s)
c = rd(YC + 'css/style.css')
if 'nav a' not in c:
    a = 'nav button,.snd,#bBack{'; assert c.count(a) == 1; c = c.replace(a, 'nav a{display:inline-flex;align-items:center;text-decoration:none}nav button,nav a,.snd,#bBack{') + '\n#hero .logo{flex:none;white-space:nowrap}@media(max-width:379px){#hero nav{gap:12px}}@media(max-width:339px){#hero nav{gap:7px}#hero header{gap:8px}}\n'
    open(YC + 'css/style.css', 'w', encoding='utf-8').write(c)
src = OUT + NAME + '/'; dst = YC + 'hong/'; keep = set()
for a, d, b in os.walk(src):
    d[:] = [x for x in d if not x.startswith('.')]
    for f in b:
        if f.startswith(('.', '_')): continue
        p = os.path.join(a, f); r = os.path.relpath(p, src); keep.add(r); q = dst + r; os.makedirs(os.path.dirname(q), exist_ok=True)
        if not os.path.exists(q) or sha(q) != sha(p): shutil.copyfile(p, q)
for a, d, b in os.walk(dst):
    for f in b:
        r = os.path.relpath(os.path.join(a, f), dst)
        if not f.startswith('.') and r not in keep: os.remove(os.path.join(a, f)); print('去掉', r)
now, was = files(), json.load(open(REC)); ch = [f for f in now if was.get(f) != now[f]]; gone = [f for f in was if f not in now]
json.dump({'files': [{'as': f, 'path': YC + f} for f in sorted(ch)], 'remove': gone}, open(HERE + 'yc-要传.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('要传', len(ch), '个，', sum(os.path.getsize(YC + f) for f in ch) // 1024, 'KB；要删', gone, '；一共', len(now), '个', sum(os.path.getsize(YC + f) for f in now) // 1024, 'KB')
m = rd(YC + 'index.html'); i = m.index('claude:search" content="') + 24; print('介绍字数', m.index('"', i) - i)

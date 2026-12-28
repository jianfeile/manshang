import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
"""三种语言的总装：python3 zhuang.py [副本名，默认 yu] [--jia]
   1. 照链接那份（yc/）拷一份副本；2. 盖上改过的主站代码（src/js、src/css、src/index.html）、红酒页代码（src/hong）；3. 主站柜子加“外文名折两行”；
   4. 红酒城市名补上英文、法文；5. shu.mjs 把译文装成数据和字典；6. ye.mjs 照中文页生成 fr.html、en.html（主站、红酒各两张）。
   只写 bot/dev/out/<副本名>/ ，别的不动。译文还没齐的时候加 --jia，用假字顶上。"""
import os, sys, re, json, shutil, subprocess
ROOT = _BAO; G = os.path.dirname(os.path.abspath(__file__)); Y = os.path.dirname(G); a = [x for x in sys.argv[1:] if not x.startswith('--')]; JIA = ['--jia'] if '--jia' in sys.argv else []
NAME = a[0] if a else 'yu'; assert re.fullmatch(r'yu[a-z0-9-]*', NAME); OUT = f'{ROOT}/bot/dev/out/{NAME}'; YC = f'{ROOT}/bot/dev/out/yc2'  # yc2：链接上现在那份（真地图、新价、照真标画的酒标都在里头）
rd = lambda p: open(p, encoding='utf-8').read()
def wr(p, s): os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w', encoding='utf-8').write(s)
run = lambda *c: subprocess.run(c, check=True)
if os.path.isdir(OUT): shutil.rmtree(OUT)
shutil.copytree(YC, OUT, symlinks=True)
for f in sorted(os.listdir(f'{Y}/src/js')):
    if f.endswith('.js'): shutil.copyfile(f'{Y}/src/js/{f}', f'{OUT}/js/{f}')
for f in ('index.html', 'css/style.css'):
    if os.path.exists(f'{Y}/src/{f}'): shutil.copyfile(f'{Y}/src/{f}', f'{OUT}/{f}')
    else: print('主站还没有', f, '，先用原来的')
run('python3', f'{G}/wall-yu.py', f'{OUT}/js/wall.js')
H = f'{OUT}/hong'
for f in sorted(os.listdir(f'{Y}/src/hong')):
    if f.endswith('.js'): shutil.copyfile(f'{Y}/src/hong/{f}', f'{H}/js/{f}')
    elif f.endswith('.css'): shutil.copyfile(f'{Y}/src/hong/{f}', f'{H}/css/{f}')
ver = re.search(r'"ver":\s*"?([\w.-]+)', rd(f'{H}/data/list.js'))[1]; page = rd(f'{Y}/src/hong/index.html'); assert page.count('"data/list.js"') == 1; wr(f'{H}/index.html', page.replace('"data/list.js"', f'"data/list.js?v={ver}"'))
# 城市名：base.js 里每个城市后面补上英文、法文
cf = f'{Y}/src/yu/hong-cheng.json'
if os.path.exists(cf):
    C = json.load(open(cf, encoding='utf-8')); b = rd(f'{H}/geo/base.js'); m = re.search(r'"cities":(\[\[.*?\]\])', b); lack = []
    if m:
        L = json.loads(m[1])
        for c in L:
            if len(c) > 4: continue
            if c[0] in C: c += C[c[0]]
            else: lack.append(c[0])
        wr(f'{H}/geo/base.js', b[:m.start(1)] + json.dumps(L, ensure_ascii=False, separators=(',', ':')) + b[m.end(1):]); print('城市', len(L), '个；没有外文名的', len(lack), lack[:12])
    else: print('base.js 里没找到城市')
for l in ('fr', 'en'): run('node', f'{G}/shu-xin.mjs', l, OUT, *JIA)
for l in ('fr', 'en'):
    D = [f'{Y}/out/{l}/{n}.json' for n in ('zhu-biao', 'zhu-shu', 'zhu-ui-1', 'zhu-ui-2', 'zhu-ui-3', 'zhu-ui', 'bu-1315', 'bu-1400') if os.path.exists(f'{Y}/out/{l}/{n}.json')]
    run('node', f'{G}/ye.mjs', f'{OUT}/index.html', l, f'{OUT}/{l}.html', *D, *JIA)
    D = [f'{Y}/out/{l}/{n}.json' for n in ('hong-ci', 'hong-ci-bu', 'hong-ui', 'hong-ui-he') if os.path.exists(f'{Y}/out/{l}/{n}.json')]
    run('node', f'{G}/ye.mjs', f'{H}/index.html', l, f'{H}/{l}.html', *D, *JIA)
    v = re.search(r'"ver":\s*"?([\w.-]+)', rd(f'{H}/data/{l}/list.js'))[1]; pg = rd(f'{H}/{l}.html'); pg, n = re.subn(r'(data/%s/list\.js)\?v=[\w.-]+' % l, r'\1?v=' + v, pg); assert n == 1, n; wr(f'{H}/{l}.html', pg)   # 外文那份用自己的版本号
print('装好了', OUT, sum(os.path.getsize(os.path.join(p, f)) for p, _, b in os.walk(OUT) for f in b) // 1024, 'KB')

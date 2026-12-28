import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
# 把三种语言这一摊归档到 最终方案/任务/三种语言/ 。随时能跑，跑几次都行；归档里多出来的旧文件会删掉（说明.md 除外）。
#   代码/ 改好的源码；工具/ 套字、抽句子、查译文、总装、逐屏爬；改法/ 主站和红酒页那两套补丁（底子变了能重跑）；中文/ 要翻的句子；译文/ 两种语言（并好的那份）；规矩/ 四份说明
import os, shutil, filecmp
S = (_CAO + '/gong3/'); Y = S + 'yu/'; T = (_BAO + '/最终方案/任务/三种语言/'); n = 0; want = set()
def put(a, b):
    global n
    want.add(b); os.makedirs(os.path.dirname(b), exist_ok=True)
    if os.path.exists(b) and filecmp.cmp(a, b, shallow=False): return
    shutil.copyfile(a, b); n += 1
def tree(a, b, ok=lambda f: True):
    for r, ds, fs in os.walk(a):
        ds[:] = [d for d in ds if d[0] not in '._' and d not in ('bu', 'shi', '__pycache__', 'di')]
        for f in fs:
            if f[0] not in '._' and ok(f): put(os.path.join(r, f), b + os.path.relpath(os.path.join(r, f), a))
tree(Y + 'src', T + '代码/'); tree(Y + 'gongju', T + '工具/', lambda f: f.endswith(('.mjs', '.cjs', '.py', '.json')) and f not in ('ye1.mjs', 'chou-chang.mjs', 'chou-hong.mjs'))
for g, t in (('zhu-gong', '主站'), ('hong-gong', '红酒')): tree(Y + g, T + f'改法/{t}/', lambda f: f.endswith(('.py', '.cjs', '.mjs', '.sh', '.css')) or f.startswith('ask'))
tree(Y + 'zi', T + '中文/'); tree(Y + 'out', T + '译文/', lambda f: f.endswith('.json') and f != '缺.json')
for f in ('包字规矩.md', '译法.md', '翻的规矩.md'): put(Y + f, T + '规矩/' + f)
put(S + '法国英国的规矩.md', T + '规矩/法国英国的规矩.md'); gone = 0
for r, ds, fs in os.walk(T, topdown=False):
    for f in fs:
        p = os.path.join(r, f)
        if p not in want and p != T + '说明.md': os.remove(p); gone += 1
    if r != T and not os.listdir(r): os.rmdir(r)
print('写了', n, '个，清掉旧的', gone, '个；一共', len(want), '个，', sum(os.path.getsize(p) for p in want) // 1024, 'KB')

import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
# 把红酒这一块（页面源代码、写好的内容、摸底资料）归档到 最终方案/任务/红酒/ 。随时能跑，跑几次都行；归档里多出来的旧文件会删掉（只管 页面/ 和 内容/ 两个文件夹）。
import os, re, shutil, filecmp
S = (_CAO + '/'); T = (_BAO + '/最终方案/任务/红酒/')
n = 0; want = set()
def put(a, b):
    global n
    want.add(b); os.makedirs(os.path.dirname(b), exist_ok=True)
    if os.path.exists(b) and filecmp.cmp(a, b, shallow=False): return
    shutil.copyfile(a, b); n += 1
# 页面：正经要用的脚本和页面，一次性的改法脚本（g1、h1、i1…）、试验步骤（t*.json）、中间产物都不收
YE = 'index.html hong.css hong.js map.js jiu.js tag.js zl.py he.mjs zuo.py lian.py ti.py shu.mjs geolib.py gn.mjs ditu.mjs sou.mjs tu.mjs quan.mjs mian.mjs luan.mjs shi.mjs biao.mjs kan.mjs tong-ji.mjs pu.mjs yc-传过的.json'.split()
for f in YE: put(S + 'hong-src/' + f, T + '页面/' + f)
for f in sorted(os.listdir(S + 'hong-src/shou')):
    if not f.startswith(('.', '_')) and os.path.isfile(S + 'hong-src/shou/' + f): put(S + 'hong-src/shou/' + f, T + '页面/shou/' + f)
for f in sorted(os.listdir(S + 'hong-src/zl')): put(S + 'hong-src/zl/' + f, T + '页面/zl/' + f)
# 内容：现在用着的，不收改之前的备份和各人的草稿（gong/、nei-…前/）
NO = re.compile(r'^(yan-1\.mjs|酒单-0\.json|fen-pi\.py|年份-(改|补|旧).*|类型-(旧|老).*|产区-老\.json|葡萄-老\.json|dui\.json)$')
for f in sorted(os.listdir(S + 'hong/内容')):
    p = S + 'hong/内容/' + f
    if os.path.isfile(p) and not f.startswith(('.', '_')) and not NO.match(f): put(p, T + '内容/' + f)
for d in ('nei', 'pi'):
    for f in sorted(os.listdir(S + 'hong/内容/' + d)):
        if f.endswith('.json') and not f.startswith(('.', '_')): put(S + 'hong/内容/' + d + '/' + f, T + '内容/' + d + '/' + f)
for f in ('chu.py', 'yong.py'): put(S + 'hong/内容/gong/leng/' + f, T + '内容/冷读/' + f)
for f in sorted(os.listdir(S + 'hong/')):
    p = S + 'hong/' + f
    if os.path.isfile(p) and f[0] not in '._' and f.endswith(('.md', '.json', '.js')): put(p, T + '摸底/' + f)
put(S + 'hong-src/说明.md', T + '说明.md'); gone = 0
for top in ('页面', '内容'):
    for r, ds, fs in os.walk(T + top, topdown=False):
        for f in fs:
            if os.path.join(r, f) not in want: os.remove(os.path.join(r, f)); gone += 1
        if not os.listdir(r): os.rmdir(r)
print('写了', n, '个，清掉旧的', gone, '个；一共', sum(len(fs) for _, _, fs in os.walk(T)), '个')

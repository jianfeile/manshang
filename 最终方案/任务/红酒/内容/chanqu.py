# 把两位产区名录的草稿（或成品）合成一张：id、上级、中文、外文、坐标……  草稿：05-工作/d_*.py、06-工作/d_*.txt；成品：05/06 的 JSON
import json, os, re, sys, glob, importlib.util
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def load():
    out = {}
    M = f'{H}/摸底' if os.path.isdir(f'{H}/摸底') else H  # 归档里那两份名录放在 摸底/，干活的时候就在上一层
    j5, j6 = f'{M}/05-产区-欧洲.json', f'{M}/06-产区-新世界.json'
    if os.path.exists(j5):
        for r in json.load(open(j5, encoding='utf-8')): out[r['id']] = r
    else:
        D = f'{H}/05-工作'; sys.path.insert(0, D); import lib
        for f in sorted(glob.glob(f'{D}/d_*.py')):
            try: exec(compile(open(f, encoding='utf-8').read(), f, 'exec'), {'__name__': 'x'})
            except Exception as e: print('读不了', os.path.basename(f), e)
        for r in lib.OUT: out[r['id']] = r
    if os.path.exists(j6):
        for r in json.load(open(j6, encoding='utf-8')): out[r['id']] = r
    else:
        up = ''
        for f in sorted(glob.glob(f'{H}/06-工作/d_*.txt')):
            for l in open(f, encoding='utf-8'):
                l = l.rstrip('\n')
                if not l or l[0] == '#': continue
                if l[0] == '@': up = l[1:].strip(); continue
                p = l.split('|')
                if len(p) < 10: continue
                a = [float(x) for x in p[6].split(',')]
                out[p[0]] = dict(id=p[0], parent=up, zh=p[1], zhAlt=[x for x in p[2].split(',') if x], name=p[4], rank=p[5], lat=a[0], lon=a[1], km=float(p[7]), reds=[x for x in p[8].split('/') if x], red={'R': '主要做红', 'B': '红白都做', 'L': '红的少'}.get(p[9], ''), style=p[10], known=p[11] if len(p) > 11 else '')
    return out
if __name__ == '__main__':
    o = load(); json.dump(list(o.values()), open(f'{H}/内容/产区.json', 'w', encoding='utf-8'), ensure_ascii=False)
    def path(i):
        s = []
        while i and i in o: s.insert(0, o[i]['zh']); i = o[i]['parent']
        return ' > '.join(s)
    with open(f'{H}/内容/产区表.txt', 'w', encoding='utf-8') as f:
        for i, r in o.items(): f.write(f"{i} | {path(i)} | {r['name']}\n")
    import collections
    print(len(o), collections.Counter(i.split('-')[0] for i in o).most_common()); bad = [i for i, r in o.items() if r['parent'] and r['parent'] not in o]; print('上级不在', bad[:20])
    print(collections.Counter(g for r in o.values() for g in r['reds']).most_common(400))

"""收进来的文字统一理一遍：中文和外文、数字之间空一格，半角标点换全角，多余的空格去掉"""
import re
CJ = r'\u4e00-\u9fff'
def zi(s):
    if not isinstance(s, str) or s.startswith('http'): return s
    s = re.sub(rf'([{CJ}])([A-Za-z0-9])', r'\1 \2', s); s = re.sub(rf'([A-Za-z0-9%°éèêëàâäôöûüùîïçñáíóúãõÀ-ÿ])([{CJ}])', r'\1 \2', s)
    s = re.sub(rf'(?<=[{CJ}]),(?=[{CJ} ])', '，', s); s = re.sub(rf'(?<=[{CJ}]);(?=[{CJ} ])', '；', s); s = re.sub(rf'(?<=[{CJ}]):(?=[{CJ} ])', '：', s)
    s = re.sub(r' *([，。；：、！？（）《》“”‘’…]) *', r'\1', s); s = re.sub(r'  +', ' ', s); return s.strip()
def deep(o): return zi(o) if isinstance(o, str) else [deep(x) for x in o] if isinstance(o, list) else {k: deep(v) for k, v in o.items()} if isinstance(o, dict) else o
KEEP = {'id', 'name', 'maker', 'tag', 'lcls', 'reg', 'type', 'shape', 'look', 'tier', 'abv', 'fact', 'gr', 'rk'}
def clean(w):
    o = {k: (v if k in KEEP else deep(v)) for k, v in w.items()}
    t = o.get('text') or {}
    if t.get('alt'): t['alt'] = [[w['text']['alt'][i][0], x[1]] for i, x in enumerate(t['alt'])]
    if t.get('src'): t['src'] = [[x[0], w['text']['src'][i][1]] for i, x in enumerate(t['src'])]
    if t.get('label'): t['label'] = [[w['text']['label'][i][0], x[1]] for i, x in enumerate(t['label'])]
    return o

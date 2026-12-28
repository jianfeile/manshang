"""看图用：真产区＋63 款假酒（真酒来了以后不用它）"""
import json, shutil, os
H = os.path.dirname(os.path.abspath(__file__)) + '/'; shutil.rmtree(H + 'zl-mix', ignore_errors=True); shutil.copytree(H + 'zl', H + 'zl-mix'); rd = lambda f: json.load(open(H + f, encoding='utf-8'))
M = {'es-ribera': 'es-cyl-ribera', 'us-california-napa-oakville': 'us-napa-oakville', 'us-california-napa-stags-leap': 'us-napa-stagsleap', 'au-south': 'au-barossa', 'cl-maipo-alto': 'cl-maipo-puentealto', 'au-southeast': 'au-riverina', 'us-california': 'us-ca', 'us-california-napa': 'us-napa', 'cn-hebei-huailai': 'cn-huailai', 'cn-ningxia': 'cn-helan', 'cn-shandong-penglai': 'cn-penglai'}
W = rd('zl-shi/wines.json')
for w in W: w['reg'] = M.get(w['reg'], w['reg'])
json.dump(W, open(H + 'zl-mix/wines.json', 'w', encoding='utf-8'), ensure_ascii=False)
for f in ('types', 'serve', 'vint'): shutil.copy(H + f'zl-shi/{f}.json', H + f'zl-mix/{f}.json')
json.dump({**rd('zl-shi/grapes.json'), **rd('zl/grapes.json')}, open(H + 'zl-mix/grapes.json', 'w', encoding='utf-8'), ensure_ascii=False)

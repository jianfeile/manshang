import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
"""试页面用的资料夹 zl-shi/：酒款还是那 63 款假的，产区换成摸底写好的真名录"""
import json, sys, importlib, os
sys.dont_write_bytecode = True
S = (_CAO + '/'); O = S + 'hong-src/zl-shi/'; os.makedirs(O, exist_ok=True)
H = json.loads(open(S + 'hong-src/shi/data/list.js', encoding='utf-8').read()[len('window.HONG='):].rstrip().rstrip(';'))
REAL = json.load(open(S + 'hong-src/shou/regions.shi.json', encoding='utf-8')); real = {r['id'] for r in REAL}
sys.path[:0] = [S + 'hong/05-工作']; import lib
for f in ('d_fr1', 'd_fr2', 'd_fr3', 'd_fr4', 'd_it1', 'd_it2'): importlib.import_module(f)
D = {d['id']: d for d in lib.OUT}
M = {'fr-bordeaux-medoc-pauillac': 'fr-bordeaux-pauillac', 'fr-bordeaux-medoc-margaux': 'fr-bordeaux-margaux', 'fr-bordeaux-medoc-saint-julien': 'fr-bordeaux-saint-julien', 'fr-bordeaux-medoc-saint-estephe': 'fr-bordeaux-saint-estephe', 'fr-bordeaux-saint-emilion': 'fr-bordeaux-saint-emilion-gc', 'it-toscana-chianti-classico': 'it-toscana-cc', 'it-toscana-montalcino': 'it-toscana-brunello', 'it-piemonte-barbaresco': 'it-piemonte-barbaresco'}
fit = {r['id']: r['fit'] for r in H['regions'] if r.get('fit')}
R = [dict(id=r['id'], parent=r['parent'], zh=r['zh'], aka=D[r['id']]['zhAlt'], name=r['name'], lon=r['lon'], lat=r['lat'], km=r['km'], rank=r['rank'], one=D[r['id']]['style'], known=D[r['id']]['known'], **({'fit': fit[r['id']]} if r['id'] in fit else {})) for r in REAL]
R += [dict(id=r['id'], parent=r['parent'], zh=r['zh'], name=r['name'], lon=r['lon'], lat=r['lat'], km=r['km'], **({'fit': r['fit']} if r.get('fit') else {})) for r in H['regions'] if r['id'][:2] not in ('fr', 'it')]
T = {}
exec(open(S + 'hong-src/shi/data/t-fr.js', encoding='utf-8').read().replace('HONG.say(', 'T.update(').rstrip().rstrip(';'))
for w in H['wines']:
    w['reg'] = M.get(w['reg'], w['reg'])
    if w['reg'] not in real and w['reg'][:2] in ('fr', 'it'): print('没有', w['reg'])
    if w['id'] in T: w['text'] = T[w['id']]
W = lambda f, o: open(O + f, 'w', encoding='utf-8').write(json.dumps(o, ensure_ascii=False))
W('regions.json', R); W('wines.json', H['wines']); W('grapes.json', H['grapes']); W('types.json', H['types']); W('serve.json', H['serve']); W('vint.json', H['vint']); W('rate.json', dict(day='2026-12-24', CNY=7.1433, USD=1.0695, GBP=.83718, CAD=1.5362, AUD=1.6412, SEK=11.238, NOK=10.664, HKD=8.3825))
sys.path[:0] = [S + 'hong-src/shou', S + 'hong-src']; J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':')); open(O + 'base.js', 'w', encoding='utf-8').write('HONG.geo("base",' + J(importlib.import_module('zuo-geo').base()) + ');\n')
import shutil; shutil.copy(S + 'hong-src/shou/land.json', O + 'land.json'); print(len(R), len(H['wines']))

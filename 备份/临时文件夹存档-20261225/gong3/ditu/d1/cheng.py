"""城镇：cheng.txt（手写的名单）＋ ne_10m_populated_places_simple（tmp/places.json）核坐标 → cities.json"""
import json, os, math, unicodedata, collections
H = os.path.dirname(os.path.abspath(__file__)) + '/'; P = json.load(open(H + 'tmp/places.json')); R = json.load(open(H + 'zl/regions.json')); R = R if isinstance(R, list) else list(R.values())
def norm(s): return ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if c.isalnum())
def km(a, b, c, d): return math.hypot((a - c) * math.cos(math.radians((b + d) / 2)), b - d) * 111.2
O, bad, hand, far = [], [], [], []
for ln in open(H + 'cheng.txt', encoding='utf-8'):
    ln = ln.strip()
    if not ln or ln[0] == '#': continue
    f = (ln.split('|') + ['', '', ''])[:7]; zh, lv, lo, la, en, fr, ne = f; lo, la = float(lo), float(la); fr = fr or en
    if ne != '-':
        k = norm(ne or en); C = [(km(lo, la, *p['g']), p) for p in P if abs(p['g'][1] - la) < .6 and abs(p['g'][0] - lo) < .8 and (k in (norm(p['n']), norm(p['a'])) or k in [norm(x) for x in p['alt'].split('|')])]
        if C:
            d, p = min(C, key=lambda x: x[0]); g = p['g']
            if d > 9: far.append(f'{zh} 手写({lo},{la}) 资料({g[0]:.3f},{g[1]:.3f}) 差{d:.0f}km {p["n"]}/{p["co"]}')
            lo, la = g
        else: bad.append(f'{zh}/{en}：资料里 {[(p["n"], p["co"], [round(x, 2) for x in p["g"]]) for p in P if km(lo, la, *p["g"]) < 25][:4]}')
    else:
        hand.append(zh); C = [p for p in P if norm(en) in (norm(p['n']), norm(p['a'])) and km(lo, la, *p['g']) < 60]
        if C: far.append(f'其实资料里有 {zh} {C[0]["n"]} {C[0]["g"]} 手写({lo},{la})')
    O.append([zh, round(lo, 3), round(la, 3), int(lv), en, fr])
print(len(O), '个，级别', collections.Counter(o[3] for o in O), '；手填坐标', len(hand)); print('没找到：', *bad, sep='\n  '); print('差得远的：', *far, sep='\n  ')
dup = [z for z, n in collections.Counter(o[0] for o in O).items() if n > 1]; print('重名', dup)
RN = collections.defaultdict(list); [RN[r['zh']].append(r) for r in R]
print('跟 150 公里内的产区同名：', [f"{o[0]}={r['id']} {km(o[1], o[2], r['lon'], r['lat']):.0f}km" for o in O for r in RN.get(o[0], []) if km(o[1], o[2], r['lon'], r['lat']) < 150])
O.sort(key=lambda o: o[3]); json.dump(O, open(H + 'cities.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

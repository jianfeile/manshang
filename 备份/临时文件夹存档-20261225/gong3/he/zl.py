"""把查来的资料合成 zl/（he.mjs 吃的那几份）。用法：python3 zl.py [输出文件夹，默认 zl]
产区：05、06 两份名录（没定稿就吃草稿）；葡萄、类型、分级：内容/ 里三张小表；酒款：内容/nei/w-*.json；年份：09；区域细说：内容/nei/r-*.json"""
import json, sys, os, glob, re, importlib
sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'; UP = os.path.dirname(HERE[:-1]) + '/'; C = UP + ('内容/' if os.path.isdir(UP + '内容') else 'hong/内容/'); O = HERE + (sys.argv[1] if len(sys.argv) > 1 else 'zl') + '/'; # 两种摆法都认：归档里 页面/ 挨着 内容/，干活的时候 hong-src/ 挨着 hong/内容/
os.makedirs(O, exist_ok=True); sys.path.insert(0, C)
bad = []; rd = lambda f, d=None: json.load(open(f, encoding='utf-8')) if os.path.exists(f) else d
W = lambda f, o: open(O + f, 'w', encoding='utf-8').write(json.dumps(o, ensure_ascii=False))
# 产区。智利那三条（海岸带、两山之间、安第斯带）是酒标上的第二种分法，不是地方，不进地图
DROP = {'cl-costa', 'cl-entre', 'cl-andes'}
# 归属吵得凶的先不放：克里米亚怎么挂，等项目主人定
HOLD = ('ua-crimea', 'il-golan')
# 归属有争议的地方只点一个点，不涂颜色
DOT = ('il', 'jo')
# 价、度数、口味都查不到的，先不放
DROPW = {'w-luoshan-618'}
# 产区名录里写错、写旧了的一两句，核过以后在这儿盖掉。日本三处的名次：日文维基“日本のワイン”，2023 年山梨 4278、北海道 3638、长野 2767 千升
GAIR = {'fr-bourgogne-givry': {'known': '八成上下是红的。'}, 'fr-languedoc-larzac': {'known': '向来只做红的，这些年朗格多克名声涨得很快的一块。'}, 'jp-nagano': {'known': '日本产量排第三的地方，桔梗原的梅洛有名。'}, 'jp-hokkaido': {'known': '产量排在山梨后面，全国第二。余市的黑皮诺如今很抢手。'}}
GAIR.update({'us-sb-santamaria': {'known': '加州出名的黑皮诺产地。'}, 'cl-cachapoal': {'known': '佳美娜出名；和科尔查瓜合称拉佩尔谷。'}, 'au-adelaidehills': {'known': '黑皮诺出名，离城二十来分钟。'}, 'it-friuli-collio': {'known': '白葡萄酒出名，红的是配角。'}, 'au-beechworth': {'known': '小酒庄为主，霞多丽出名。'}, 'ro-oltenia': {'one': '做红酒出名，黑果味足，酒身厚，软。'}, 'il-galilee': {'one': '地势高、风凉、土不存水，赤霞珠果味足、酸也够。'}, 'fr-bourgogne-musigny': {'one': '香气细，力气藏在里头，丰满，味道留得久，能放十五到三十年。'}, 'fr-bourgogne-la-romanee': {'one': '松露、果干、甘草香，浓，味道留得久，保存得好能放几十年。'}, 'nz-hb-bridgepa': {'one': '老河道冲出来的砾石地，排水好，西拉香、涩味软，香料味留得久；梅洛圆润。'}, 'us-willamette-dundee': {'one': '红色火山土，黑皮诺果味纯净、酸度明亮，味道深却不重，匀称。'}, 'ge-racha-khvanchkara': {'one': '半甜，树莓、覆盆子味，丝绒一样软，酸压得住甜。'}, 'cn-beijing': {'known': '周末就能逛的酒庄，房山、延庆、密云都有。'}})
# 有远岛的国家，按本土定画面；其余由 he.mjs 按几个大区自己算
FIT = {'es': [-3.2, 40.1, 10.6, 8.6], 'pt': [-7.95, 39.6, 3.2, 5.8], 'us': [-97.5, 38.2, 47, 25]}
import chanqu; P = chanqu.load(); G = {**rd(C + '葡萄.json'), **rd(C + '葡萄-补.json', {})}; N = {}
for k, g in G.items():
    for n in [g['zh'], *g.get('aka', [])]: N.setdefault(n, k)
gid = lambda n: N.get(n) or N.get(re.sub(r'（.*?）', '', n)) or N.get(n.replace(' ', ''))
R = []; miss = {}
for r in P.values():
    if r['id'] in DROP or r['id'].startswith(HOLD): continue
    if r['parent'] in DROP: r['parent'] = 'cl'
    g = []
    for x in r.get('reds') or []:
        i = gid(x)
        if not i: miss[x] = miss.get(x, 0) + 1
        elif i not in g: g.append(i)
    o = dict(id=r['id'], parent=r['parent'] or '', zh=r['zh'], aka=r.get('zhAlt') or [], name=r['name'], lon=r['lon'], lat=r['lat'], km=r['km'], rank=r.get('rank') or '', one=r.get('style') or '', known=r.get('known') or '', gr=g)
    if r['id'].split('-')[0] in DOT and r['parent']: o['dot'] = 1
    if r['id'] in FIT: o['fit'] = FIT[r['id']]
    R.append(o)
if miss: bad.append('葡萄表里没有：' + '、'.join(f'{k}×{v}' for k, v in sorted(miss.items(), key=lambda a: -a[1])))
RT = {}
import buzi, mai
# 只收写完又核完的（hao.py 认出来的）；ALL=1 全收，自己试的时候用
HAO = None if os.environ.get('ALL') else set(rd(C + 'hao.json', [])); ok = lambda f: HAO is None or re.sub(r'^w-', '', os.path.basename(f)[:-5]) in HAO
for f in sorted(filter(ok, glob.glob(C + 'nei/r-*.json'))):
    try: L = rd(f)
    except Exception as e: bad.append(f'{os.path.basename(f)} 读不出来 {e}'); continue
    for x in L: RT[x['id']] = x
for o in R:
    x = RT.get(o['id'])
    if not x: continue
    x = buzi.clean({k: v for k, v in x.items() if k != 'fact'}); o['text'] = [list(a) for a in x['say']] + ([['出处', [[a] if mai.shop(u) else [a, u] for a, u in x['src']]]] if x.get('src') else [])
    for k in ('one', 'known'):
        if x.get(k): o[k] = x[k]
for o in R: o.update(GAIR.get(o['id'], {}))
VIL = {'gevrey': 'chambertin clos-de-beze chapelle-chambertin charmes-chambertin mazoyeres-chambertin griotte-chambertin latricieres-chambertin mazis-chambertin ruchottes-chambertin', 'morey': 'clos-de-la-roche clos-saint-denis clos-des-lambrays clos-de-tart', 'chambolle': 'musigny bonnes-mares', 'vougeot': 'clos-de-vougeot', 'vosne': 'echezeaux grands-echezeaux richebourg romanee-saint-vivant la-romanee romanee-conti la-tache la-grande-rue'}
INV = {'fr-bourgogne-' + k: 'fr-bourgogne-' + v for v, l in VIL.items() for k in l.split()}  # 名园放到它在的那个村底下
for r in R:
    if r['id'] in INV: r['parent'] = INV[r['id']]
    if r['id'] == 'fr-bourgogne-la-tache': r['zh'] = '拉塔希'; r['aka'] = [*r['aka'], '踏雪园', '踏雪']
import math
SAME = {}
for r in R: SAME.setdefault((r['parent'], r['lon'], r['lat']), []).append(r)
for l in SAME.values():  # 同一级里两个地方坐标一模一样的，各往边上错开一点，点得到、看得清
    if len(l) > 1:
        for i, r in enumerate(l):
            a = math.pi * 2 * i / len(l) + .6; k = max(1.2, min(r['km'], 40) * .35); r['lat'] = round(r['lat'] + k * math.sin(a) / 111, 4); r['lon'] = round(r['lon'] + k * math.cos(a) / 111 / max(.2, math.cos(math.radians(r['lat']))), 4)
W('regions.json', R)
# 酒款
AKAW = {'w-fourteen-hands-hot-to-trot': ['十四掌', '14 Hands'], 'w-lafite': ['大拉'], 'w-carruades': ['拉菲珍宝'], 'w-leoville-las-cases': ['拉斯卡斯'], 'w-ducru-beaucaillou': ['杜克宝嘉龙'], 'w-talbot': ['大宝庄'], 'w-lynch-bages': ['林卓贝斯'], 'w-cos-destournel': ['爱诗图'], 'w-ao-yun': ['敖云红'], 'w-penfolds-grange': ['Grange', '葛兰许']}  # 平时口头上的叫法
AKAM = {'Chapoutier': ['夏伯帝', '沙普提耶'], 'Errázuriz': ['埃拉苏里斯', '伊拉苏里兹'], 'Ornellaia': ['欧尼拉亚', '欧尼拉雅'], 'Tenuta Luce': ['露鹊'], 'Castel': ['卡思黛乐', '卡斯特']}  # 整个酒庄的别的译名，按酒标上的庄名配
G['fetneagra' if 'fetneagra' in G else next((k for k, g in G.items() if g['name'] == 'Fetească Neagră'), '')].setdefault('aka', []).extend(['黑公主', '黑少女'])
ws = []; seen = set(); MING = {x: i for i, x in enumerate(rd(C + '名气.json', []))}  # 国内喝酒的人先想到哪瓶，我们自己排的，只管柜子上谁先摆
for f in sorted(filter(ok, glob.glob(C + 'nei/w-*.json'))):
    try: L = rd(f)
    except Exception as e: bad.append(f'{os.path.basename(f)} 读不出来 {e}'); continue
    for w in L:
        if w['id'] in DROPW: continue
        if w['id'] in seen: bad.append('重了 ' + w['id']); continue
        seen.add(w['id']); w = buzi.clean(w); w['gr'] = [gid(x) or bad.append(f"{w['id']} 葡萄 {x} 没有") for x in w.get('gr') or []]
        if None in w['gr']: k = [i for i, x in enumerate(w['gr']) if x]; w['pct'] = [w['pct'][i] for i in k] if w.get('pct') else None; w['gr'] = [w['gr'][i] for i in k]
        if len(w.get('win') or []) == 2: a, b = w['win']; w['win'] = [a, int(a + (b - a) * .25 + .5), int(a + (b - a) * .7 + .5), b]
        if mai.gu(w) and w.get('text'): w['text']['gu'] = mai.gu(w)
        if mai.ag(w): w['ag'] = 1
        for p in [w.get('now') or {}, *(w.get('ps') or [])]:
            if 'Farr' in (p.get('s') or '') and '英国保税' in (p.get('k') or '') and '折单瓶' not in p['k'] and w['id'] not in ('w-romanee-conti', 'w-drc-la-tache', 'w-verite-la-joie'): p['k'] += '，整箱折单瓶'
        mai.strip(w); w.pop('fact', None); w.pop('seq', None); ws.append(w)
        if w['id'] in MING: w['fm'] = MING[w['id']]
        if w.get('sweet') and (str(w.get('type')).startswith('sweet') or w['id'] == 'w-cesari-recioto'): w['sweet'] = 2
        if w.get('type') == 'fizz': w['fizz'] = 1  # 带气泡的。上一行的 2＝真甜的，1＝带一点甜头（一升 7 克糖上下，或者正文说了带甜）
        w['aka'] = [*(w.get('aka') or []), *[x for x in [*AKAW.get(w['id'], []), *(AKAM.get(w.get('maker')) or next((v for k, v in AKAM.items() if k in (w.get('maker') or '') and k != 'Castel'), []))] if x not in (w.get('aka') or [])]]
W('wines.json', ws); W('grapes.json', {k: {x: g[x] for x in ('zh', 'name', 'aka') if g.get(x)} for k, g in G.items()})
def nian():
    """年份表：2000 年以后的，加上补的老年份（核完才放一个 年份-老.ok）；写着“早喝”的那几年带第三个数 1，适饮往前挪"""
    V = rd(C + '年份.json', {}); ok = os.path.exists(C + '年份-老.ok'); old = rd(C + '年份-老.json', {}) if ok else {}; zao = rd(C + '年份-早喝.json', {}) if ok else {}
    for k, v in old.items():
        if k in V and 'y' in V[k]:
            for y, a in v.get('y', {}).items(): V[k]['y'].setdefault(y, a)
    for k, v in V.items():
        for y, a in v.get('y', {}).items():
            if (y in zao.get(k, {})) if ok else re.search('早喝|早早喝|早熟|早就熟|早点喝|趁早|酒轻|喝得早|早就能喝', a[1]): v['y'][y] = [a[0], a[1], 1]
    return V
T = rd(C + '类型.json'); W('types.json', {k: t['win'] for k, t in T.items()}); W('serve.json', {k: {x: t[x] for x in ('c', 'air', 'glass', 'keep', 'dep') if t.get(x)} for k, t in T.items()})
W('ranks.json', rd(C + '分级.json')); W('rate.json', dict(day='2026-12-24', CNY=7.1433, USD=1.0695, GBP=.83718, CAD=1.5362, AUD=1.6412, SEK=11.238, NOK=10.664, HKD=8.3825, CHF=.9249, NZD=1.9855, ZAR=18.9841, JPY=173.21, DKK=7.4748, HUF=365.58, CZK=24.493, RON=5.3489, TRY=55.1905, ILS=3.5323, BRL=6.0418, MXN=21.322, ARS=1744.71, UYU=44.21, CLP=1084.88, PEN=3.736, SGD=1.3894, GEL=2.764, AMD=382.6, THB=36.37, RSD=117.7, BAM=1.956, MDL=20.0813)); W('vint.json', nian()); ZJ = rd(C + '真假.json', None) if os.path.exists(C + '真假.ok') else dict(wines={}, all=None)
for f in [ZJ.get('all'), *ZJ['wines'].values()]:
    if f and f.get('src'): f['src'] = [[a[0]] if len(a) > 1 and mai.shop(a[1]) else a for a in f['src']]
W('zhenjia.json', ZJ)
sys.path[:0] = [HERE + 'shou', HERE[:-1]]; J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
if not os.path.exists(O + 'base.js') or os.path.getmtime(O + 'base.js') < max(os.path.getmtime(HERE + 'shou/' + f) for f in ('zuo-geo.py', 'ditu.py', 'xi.py')): open(O + 'base.js', 'w', encoding='utf-8').write('HONG.geo("base",' + J(importlib.import_module('zuo-geo').base()) + ');\n')
import shutil; shutil.copy(HERE + 'shou/land.json', O + 'land.json')
print(f'{len(R)} 个地方，{len(ws)} 款'); print('\n'.join(bad))

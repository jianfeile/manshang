"""把 09 那份（口味、适饮、年份）和产区名录里的葡萄名，合进三张小表：葡萄.json、类型.json、年份.json。先跑 zuo-biao.py（老底子），再跑这个"""
import json, os, re, sys
sys.dont_write_bytecode = True; C = os.path.dirname(os.path.abspath(__file__)) + '/'; S = C + '../'; rd = lambda f: json.load(open(f, encoding='utf-8')); wr = lambda f, o: open(C + f, 'w', encoding='utf-8').write(json.dumps(o, ensure_ascii=False, indent=0))
A = rd(S + '09-适饮和年份.json'); GR = {g['id']: g for g in A['groups']}
T = {}
for t in A['types']:
    c = t.get('serveC') or GR[t['g']]['serveC']; T[t['id']] = dict(zh=t['zh'], win=[t['from'], t['bestFrom'], t['bestTo'], t['to']], c=f'{c[0]}–{c[1]}', air=t.get('decant') or GR[t['g']]['decant'], glass=GR[t['g']]['glass'], keep=t.get('openDays') or GR[t['g']]['openDays'], g=t['g'])
wr('类型.json', T); V = {v['place']: dict(zh=v['zh'].split('（')[0], y={int(y): [x['s'], x['t']] for y, x in v['years'].items() if x.get('s') and x.get('t') and not x['t'].startswith('没查到')}) for v in A['vintages']}
for v in A['vintages']:
    for c in v['covers']:
        if c not in V: V[c] = {'as': v['place']}
# 换人重核、补天气的结果盖上去：年份-改-*.json（改错的）、年份-补-*.json（补天气的），后面的盖前面的
import glob
gai = 0
for f in sorted(glob.glob(C + '年份-补-*.json')) + sorted(glob.glob(C + '年份-改-*.json')):
    for r, ys in rd(f).items():
        assert r in V and 'y' in V[r], (f, r)
        for y, o in ys.items():
            assert 1 <= o['s'] <= 5 and 4 <= len(o['t']) <= 30, (f, r, y, o)
            V[r]['y'][int(y)] = [o['s'], o['t'].strip().rstrip('。')]; gai += 1
        V[r]['y'] = dict(sorted(V[r]['y'].items()))
print('年份盖上去', gai, '处')
wr('年份.json', V)
# 葡萄：09 的写法为正名，老表里别的叫法放进 aka；产区名录里的叫法对得上的不动，对不上的照外文补
OLD = rd(C + '葡萄.json') if not os.path.exists(C + '葡萄-老.json') else rd(C + '葡萄-老.json')
if not os.path.exists(C + '葡萄-老.json'): wr('葡萄-老.json', OLD)
N = {g['id']: g for g in rd(S + '09-品种.json')}; norm = lambda s: re.sub(r'[^a-z]', '', (s or '').lower()); byname = {norm(g['name']): k for k, g in N.items()}; O = {}; to = {}
for k, g in N.items(): O[k] = dict(zh=g['zh'], name=g['name'], aka=[a for a in g.get('zhAlt') or [] if a != g['zh']])
for k, g in OLD.items():
    j = k if k in O else byname.get(norm(g['name']))
    if j is None: O[k] = dict(zh=g['zh'], name=g['name'], aka=g.get('aka') or []); j = k
    else: O[j]['aka'] += [a for a in [g['zh'], *(g.get('aka') or [])] if a != O[j]['zh'] and a not in O[j]['aka']]
    to[k] = j
# 名录里才有的本地小品种
XIAO = """廷蒂亚=Tintilla 黑维哈列戈=Vijariego_Negro 黑巴博索=Baboso_Negro 黑巴贝萨卡=Băbească_Neagră 诺瓦克=Novac 德勒格沙尼黑=Negru_de_Drăgășani 早熟梅尔尼克=Melnik_55 内戈斯卡=Negoska 克拉萨托=Krasato 斯塔夫罗托=Stavroto 黑梅森尼科拉=Black_Messenikola 弗拉希科=Vlachiko 穆赫塔罗=Mouhtaro 黑月桂=Mavrodaphne 黑科林斯=Black_Corinth 科茨法里=Kotsifali 黑玛弗罗=Mavro 黑斯塔努希纳=Stanušina_Crna 黑塔米扬卡=Crna_Tamjanika 克拉托希亚=Kratošija 布拉蒂娜=Blatina 卡尔梅特=Kallmet 弗洛什=Vlosh 德尔内库沙=Drnekuša 黑扎梅托夫卡=Žametovka 敖德萨黑=Odesa_Black 克拉斯诺斯托普=Krasnostop 黑齐姆良=Tsimlyansky_Cherny 亚历山德鲁利=Aleksandrouli 奥贾莱西=Ojaleshi 塔夫克维里=Tavkveri 沙夫卡皮托=Shavkapito 奥茨哈努里萨佩雷=Otskhanuri_Sapere 穆朱列图利=Mujuretuli 乌萨赫洛乌里=Usakhelouri 哈赫塔纳克=Haghtanak 马德拉萨=Madrasa 昆特拉=Kuntra 卡拉拉赫纳=Karalahna 恰尔卡拉斯=Çalkarası 乌尔拉卡拉斯=Urla_Karası 阿吉卡拉=Acıkara 格莱乌扎=Ġellewża 克里奥拉=Criolla 维斯乔克尼亚=Vischoqueña 清见=Kiyomi 山幸=Yamasachi 清舞=Kiyomai 卡迪纳尔=Cardinal 阿方斯-拉瓦利=Alphonse_Lavallée"""
import unicodedata
for x in XIAO.split():
    z, n = x.split('='); n = n.replace('_', ' '); k = re.sub(r'[^a-z0-9]+', '-', unicodedata.normalize('NFD', n.replace('ı', 'i').replace('ż', 'z')).encode('ascii', 'ignore').decode().lower()).strip('-')
    if k in O: O[k]['aka'].append(z)
    elif z not in {g['zh'] for g in O.values()}: O[k] = dict(zh=z, name=n, aka=[])
# 一个中文名只能归一种葡萄
own = {}
for k, g in O.items(): own.setdefault(g['zh'], k)
for k, g in O.items(): g['aka'] = [a for a in dict.fromkeys(g['aka']) if own.setdefault(a, k) == k]
json.dump(O, open(C + '葡萄.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
miss = {}
for f in ('05-产区-欧洲.json', '06-产区-新世界.json'):
    d = rd(S + f); d = d if isinstance(d, list) else d.get('regions') or d.get('list')
    for r in d:
        for x in r.get('reds') or []:
            if x not in own and re.sub(r'（.*?）', '', x) not in own: miss.setdefault(x, []).append(r['id'])
print(len(T), '种类型；年份', len(A['vintages']), '处；葡萄', len(O), '种；老 id 换了', {k: v for k, v in to.items() if k != v}); print('名录里对不上的', {k: v[:3] for k, v in miss.items()})
dz = [(k, OLD[k]['zh'], O[to[k]]['zh']) for k in OLD if OLD[k]['zh'] != O[to[k]]['zh']]; print('正名变了', dz)

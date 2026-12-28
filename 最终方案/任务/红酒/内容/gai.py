"""核完以后统一改的小地方：对年数、换细分类、“巴黎的酒行”改“法国的酒行”、红魔鬼瓶盖。只改 hao.json 里核完的几批；改过的再跑一遍不会重复改。python3 gai.py"""
import json, re, os, shutil, sys
C = os.path.dirname(os.path.abspath(__file__)) + '/'; rd = lambda f: json.load(open(C + f, encoding='utf-8')); HAO = rd('hao.json'); SW = rd('换类.json'); os.makedirs(C + 'nei-改前', exist_ok=True)
G = [l.split('｜') for l in '''
w-clos-mogador｜2027 年起才好开，2029 到 2035 年正好，能撑到 2038 年｜2028 年起才好开，2032 到 2038 年正好，能撑到 2042 年
w-montrose｜2022 年份还早，2028 年起能开，2034 年以后才舒展｜2022 年份还早，这一档要放十来年才好开，二十年往后才舒展
w-petit-mouton｜2022 年份刚过能喝的线，又热又干的一年，味道浓，提前一小时倒出来。放到 2029 年以后更顺。再久意思不大，2041 年前喝掉。｜它比一般的副牌耐放：伦敦酒商 Berry Bros 给 2016 年份写的是 2028 年才开始喝。2022 年份又热又干，味道浓，更不用急。非要现在开，提前两个小时倒出来。
w-clarence-de-haut-brion｜副牌不用等太久，2023 年份眼下就能开，2029 到 2035 年之间更顺，2039 年前喝完。要今晚就喝，2015、2016 年份火候刚好，同一家店价钱差不多。｜一级庄的副牌也耐放，2023 年份还早，眼下开，得提前一两个小时倒出来。要今晚就喝，挑 2015、2016 年份，已经放了十来年，同一家店价钱差不多。
w-pavie｜2029 年才算能喝，2034 到 2050 年最像样｜2028 年才算能喝，2037 到 2051 年最像样
w-ausone｜2034 年起再开，2040 年往后才舒展｜2032 年起再开，2045 年往后才舒展
w-la-conseillante｜卖它的酒行让人等到 2031 年，2037 年以后更顺口｜卖它的酒行让人等到 2031 年，放到二十岁往后更顺口
w-vieux-chateau-certan｜2030 年起能喝，2036 年往后才顺口｜2028 年起能喝，2040 年往后才顺口
w-leroy-musigny｜2029 到 2044 年才到火候｜2032 到 2044 年才到火候
w-drc-richebourg｜从 2023 年起，能一直喝到 2036 年｜从 2025 年起，能一直喝到 2036 年
w-faiveley-clos-des-cortons｜2036 到 2051 年是它的好日子｜2039 到 2051 年是它的好日子
w-louis-latour-corton-grancey｜2036 年以后更圆｜2039 年以后更圆
w-giacomo-conterno-monfortino｜2019 年份今年刚进能喝的门槛，还硬着。2032 到 2045 年才是它的好日子｜2019 年份还没到能喝的门槛，硬着呢。2035 到 2044 年才是它的好日子
w-giacosa-barbaresco-asili｜拿 2020 年份说，今年刚到能喝的时候，涩味还紧。2031 到 2044 年最好｜拿 2020 年份说，2027 年才到能喝的时候，眼下涩味还紧。2035 到 2044 年最好
w-travaglini-gattinara｜不急就等到 2028 年以后｜不急就等到 2031 年以后
w-solaia｜2033 到 2045 年最好｜2036 到 2045 年最好
w-masseto｜2033 到 2045 年最好｜2036 到 2045 年最好
w-luce｜2033 年往后十来年是好时候｜2036 年往后十来年是好时候
w-fontodi-flaccianello｜2031 年到 2044 年才是它的好时候｜2034 年到 2044 年才是它的好时候
w-montevertine-pergole-torte｜2033 年到 2045 年正好｜2036 年到 2045 年正好
w-vinedo-chadwick｜2027 到 2033 年正当时｜2029 到 2033 年正当时
w-vik｜2028 到 2034 年正当时｜2030 到 2034 年正当时
w-joseph-phelps-insignia｜得到 2028 年才算能喝，2032 年往后才舒展｜得到 2029 年才算能喝，2035 年往后才舒展
w-shafer-hillside-select｜2030 年起才好入口，2035 年往后更顺｜2031 年起才好入口，2039 年往后更顺
w-quintessa｜得等到 2030 年才算能喝，2035 年往后更顺｜得等到 2031 年才算能喝，2039 年往后更顺
w-inglenook-rubicon｜2028 年起能喝，2033 年往后才放松｜2029 年起能喝，2037 年往后才放松
w-bv-georges-de-latour｜2030 年起才算能喝，2035 到 2047 年舒服｜2031 年起才算能喝，2039 到 2047 年舒服
w-chateau-montelena-cabernet｜2028 年以后开，2032 到 2042 年最顺｜2029 年以后开，2035 到 2042 年最顺
'''.strip().split('\n')]
if os.path.exists(C + 'gai-2.txt'): G += [l.rstrip('\n').split('｜') for l in open(C + 'gai-2.txt', encoding='utf-8') if l.strip() and not l.startswith('#')]
by = {}
for i, a, b in G: by.setdefault(i, []).append((a, b))
PA = re.compile(r'巴黎(?=的酒行|那家|卖 |标 |同年份|同一年份|同一家|有家酒行|有十几个|酒行|的 La Cav)'); left = []; n = {'年数': 0, '换类': 0, '巴黎': 0, '瓶盖': 0}
def walk(o, f): return f(o) if isinstance(o, str) else [walk(x, f) for x in o] if isinstance(o, list) else {k: (v if k in ('u', 'fact', 'src', 'name', 'maker') else walk(v, f)) for k, v in o.items()} if isinstance(o, dict) else o
for b in HAO:
    if not os.path.exists(C + f'nei/w-{b}.json'): continue
    p = C + f'nei/w-{b}.json'; old = open(p, encoding='utf-8').read(); D = json.loads(old)
    for j, w in enumerate(D):
        t = json.dumps(w['text'], ensure_ascii=False)
        for a, c in by.pop(w['id'], []):
            if c in t: continue
            if t.count(a) != 1: left.append(f"{w['id']}：原文没找到（{t.count(a)}）{a[:24]}"); continue
            t = t.replace(a, c); n['年数'] += 1
        w['text'] = json.loads(t)
        if SW.get(w['id']) and w['type'] != SW[w['id']]: w['type'] = SW[w['id']]; n['换类'] += 1
        def f(s):
            q = PA.sub('法国', s); q = re.sub(r'在巴黎(?=卖 )', '在法国', q); q = q.replace('法国酒行', '法国的酒行'); n['巴黎'] += q != s; return q
        w['text'] = {**walk({k: v for k, v in w['text'].items() if k != 'src'}, f), 'src': w['text'].get('src', [])}
        if w['id'].startswith('w-casillero-') and not w.get('screw'): w['screw'] = 1; n['瓶盖'] += 1  # 只查到赤霞珠那款是螺旋盖，同一个系列按它画
        D[j] = w
    new = json.dumps(D, ensure_ascii=False, indent=1)
    if json.loads(old) != D:
        if not os.path.exists(C + f'nei-改前/w-{b}.json'): shutil.copy(p, C + f'nei-改前/w-{b}.json')
        open(p, 'w', encoding='utf-8').write(new)
print('改了', n); print('没对上', left); print('还没核完、先没改的', [i for i in by])

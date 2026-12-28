"""造一份六百款的假名录，专门试快慢和长短：python3 da.py 600 → zl-da/"""
import json, os, random, shutil, sys
S = os.path.dirname(os.path.abspath(__file__)) + '/'; n = int(sys.argv[1]) if len(sys.argv) > 1 else 600; os.makedirs(S + 'zl-da', exist_ok=True)
for f in os.listdir(S + 'zl-mix'): shutil.copy(S + 'zl-mix/' + f, S + 'zl-da/' + f)
W = json.load(open(S + 'zl-mix/wines.json', encoding='utf-8')); R = json.load(open(S + 'zl-mix/regions.json', encoding='utf-8')); T = json.load(open(S + 'hong/内容/nei/w-03.json' if 0 else os.path.dirname(S[:-1]) + '/hong/内容/nei/w-03.json', encoding='utf-8'))[0]['text']
random.seed(7); par = {r['parent'] for r in R}; leaf = [r['id'] for r in R if r['id'] not in par]; big = [x for x in leaf if x.split('-')[0] in ('fr', 'it', 'es', 'us', 'cl', 'ar', 'au', 'cn', 'pt', 'za', 'nz', 'de')]; o = []
ids = {w['id'] for w in W}
for i in range(n):
    w = json.loads(json.dumps(W[i % len(W)])); 
    if i >= len(W): w['id'] += f'-{i}'; w['zh'] += str(i); w['short'] = w['short'][:4] + str(i); w['reg'] = random.choice(big if random.random() < .9 else leaf)
    t = json.loads(json.dumps(T)); t['alt'] = [[a, b] for a, b in t['alt'] if a in ids]; w['text'] = t; o.append(w)
json.dump(o, open(S + 'zl-da/wines.json', 'w', encoding='utf-8'), ensure_ascii=False); print(len(o))

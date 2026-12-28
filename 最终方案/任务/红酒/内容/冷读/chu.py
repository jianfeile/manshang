"""把新写的一批导成给人读的纯文字，分成几份。python3 chu.py <份数> <批名前缀,…>"""
import json, glob, os, re, sys
C = os.path.dirname(os.path.abspath(__file__)) + '/../../'; N = int(sys.argv[1]); P = sys.argv[2].split(',')
Z = {}; new = []
for f in sorted(glob.glob(C + 'nei/w-*.json')):
    b = os.path.basename(f)[2:-5]
    for w in json.load(open(f, encoding='utf-8')):
        Z[w['id']] = w['zh']
        if any(b.startswith(p) for p in P): new.append((b, w))
LV = ['轻重', '涩', '酸', '酒劲']
def j(x): return x if isinstance(x, str) else '\n  '.join(x or [])
k = -(-len(new) // N)
for i in range(N):
    out = []
    for b, w in new[i * k:(i + 1) * k]:
        t = w['text']; n = w.get('now') or {}
        L = [f"### {w['id']}｜{w['zh']}｜{w['name']}｜{w['maker']}｜{w['reg']} {w.get('cls') or ''}｜{w['tier']}｜年份 {w.get('vin') or '不标'}",
             '〔数〕' + '　'.join(f'{a}{v}' for a, v in zip(LV, w['lev'])) + '　闻着：' + '、'.join(w['kw']) + (f"　现价 {n.get('p')} {n.get('c')} {n.get('v') or ''} {n.get('s')} {n.get('k') or ''}" if n else '　没查到现价')]
        for key, zh in (('one', '一句话'), ('what', '是什么'), ('money', '价钱'), ('now', '现在能不能喝'), ('get', '好不好买'), ('nose', '闻'), ('mouth', '喝'), ('end', '咽下去'), ('cmp', '跟熟的比'), ('land', '产地'), ('serve', '怎么喝'), ('gu', ''), ('story', '来历')):
            if key != 'gu' and t.get(key): L.append(f'{key}（{zh}）：' + j(t[key]))
        L.append('food（配菜）：' + '；'.join('——'.join(x) for x in t.get('food') or []))
        L.append('alt（差不多的）：' + '；'.join(f"{Z.get(x[0], x[0])}——{x[1]}" for x in t.get('alt') or []))
        L.append('label（酒标）：' + '；'.join('——'.join(x) for x in t.get('label') or []))
        if t.get('myth'): L.append('myth（常听说的）：' + '；'.join('——'.join(x) for x in t['myth']))
        if w.get('fake') or t.get('fake'): L.append('fake（真假）：' + json.dumps((t.get('fake') or w.get('fake'))['tips'], ensure_ascii=False))
        out.append('\n'.join(L))
    p = os.path.dirname(os.path.abspath(__file__)) + f'/du-{i + 1}.txt'; open(p, 'w', encoding='utf-8').write('\n\n'.join(out)); print(p, len(new[i * k:(i + 1) * k]), '款', len('\n\n'.join(out)), '字')

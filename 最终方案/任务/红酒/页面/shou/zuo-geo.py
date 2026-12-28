"""把手画的底图压成 geo/base.js 里 HONG.geo("base",…) 那一段。用法：python3 shou/zuo-geo.py <输出文件>"""
import sys, os, json, math
H = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [H, os.path.dirname(H)]
from ditu import LAND, LAKES, RIVERS, CITIES
from geolib import enc, weight

def smooth(p, closed, step=.35, dense=0):
    """穿过每个点的圆滑线（向心 Catmull-Rom）。拐得很急的地方（海角、河口）照样留着尖"""
    n = len(p); out = []
    if n < 3: return p
    at = (lambda i: p[i % n]) if closed else (lambda i: p[max(0, min(n - 1, i))])
    for i in range(n if closed else n - 1):
        a, b, c, d = at(i - 1), at(i), at(i + 1), at(i + 2)
        L = math.hypot((c[0] - b[0]) * math.cos(math.radians((b[1] + c[1]) / 2)), c[1] - b[1])
        k = max(1, min(8, math.ceil(L / (dense if dense and near(b) and near(c) else step)))); out.append(b)
        if k == 1: continue
        t = [0]
        for u, v in ((a, b), (b, c), (c, d)): t.append(t[-1] + max(1e-4, math.hypot(u[0] - v[0], u[1] - v[1])) ** .5)
        def mix(P, Q, t0, t1, x): w = (x - t0) / (t1 - t0); return (P[0] + (Q[0] - P[0]) * w, P[1] + (Q[1] - P[1]) * w)
        for j in range(1, k):
            x = t[1] + (t[2] - t[1]) * j / k
            A1, A2, A3 = mix(a, b, t[0], t[1], x), mix(b, c, t[1], t[2], x), mix(c, d, t[2], t[3], x)
            B1, B2 = mix(A1, A2, t[0], t[2], x), mix(A2, A3, t[1], t[3], x); q = mix(B1, B2, t[1], t[2], x)
            s = (b[0] + (c[0] - b[0]) * j / k, b[1] + (c[1] - b[1]) * j / k); out.append((s[0] + (q[0] - s[0]) * .8, s[1] + (q[1] - s[1]) * .8))
    if not closed: out.append(p[-1])
    return out

def _rnd(a, b, k):
    h = math.sin(a[0] * 127.1 + a[1] * 311.7 + b[0] * 269.5 + b[1] * 183.3 + k * 74.7) * 43758.5453; return h - math.floor(h) - .5

NEAR = [(-10, 35, 20, 51.5), (20, 34, 45, 46.5), (-125, 32, -116.5, 49.5), (-80, 40, -61, 47), (-74, -46, -69.5, -28), (16.5, -35.5, 27, -31), (113, -36.5, 119.5, -28), (134, -39.5, 153.5, -26), (143, -44, 149, -40), (166, -47.5, 179, -34), (117, 36, 123, 41), (138, 33, 146, 45)]
near = lambda p: any(a <= p[0] <= c and b <= p[1] <= d for a, b, c, d in NEAR)
def wig(p, closed, amp=.09, fine=.03, deep=5):
    """岸线和河是一段段直的，放大了发呆：产酒的地方附近，每段中间再弯几下。只是好看，不加新的事实。返回 (点, 哪些是后加的)"""
    n = len(p); out, add = [], []
    def mid(a, b, d):
        L = math.hypot((b[0] - a[0]) * math.cos(math.radians((a[1] + b[1]) / 2)), b[1] - a[1])
        if L < fine or d >= deep: return
        s = _rnd(a, b, d) * 2 * amp * min(L, .22 if deep > 1 else .9); c = math.cos(math.radians((a[1] + b[1]) / 2)); nx, ny = -(b[1] - a[1]) / L, (b[0] - a[0]) * c / L; m = ((a[0] + b[0]) / 2 + nx * s / c, (a[1] + b[1]) / 2 + ny * s)
        mid(a, m, d + 1); out.append(m); add.append(1); mid(m, b, d + 1)
    for i in range(n if closed else n - 1):
        a, b = p[i], p[(i + 1) % n]; out.append(a); add.append(0)
        if near(a) and near(b): mid(a, b, 0)
    if not closed: out.append(p[-1]); add.append(0)
    return out, add

def lv(p, closed):
    w = weight(p + p[:1] if closed else p, closed); return [0 if x >= .12 else 1 if x >= .02 else 2 for x in w[:len(p)]]

def shore(p):
    """一圈岸线：先在长的一段中间弯一弯，再抹圆，再添细的弯。返回 (点, 哪些是后加的细弯)"""
    a, _ = wig(p, True, .13, .16, 1); b = smooth(a, True, .35, .1); return wig(b, True)

def base(q=1000):
    land = {}; L = []
    for k, p in LAND.items():
        s, ad = shore(p); l = [max(x, 2 * y) for x, y in zip(lv(s, True), ad)]; land[k] = [enc(s + s[:1], q, None, l + [l[0]])]
        t = [[round(a, 4), round(b, 4)] for (a, b), x in zip(s, l) if x < 2 or not near((a, b))]; L.append(dict(k=k, box=[min(a[0] for a in t), min(a[1] for a in t), max(a[0] for a in t), max(a[1] for a in t)], p=t))
    json.dump(L, open(H + '/land.json', 'w'), separators=(',', ':'))
    riv = []
    for r, p in RIVERS: s, ad = wig(smooth(wig(p, False, .16, .3, 1)[0], False, .2, .1), False, .16, .035); riv.append([r, enc(s, q, None, [max(x, 2 * y) for x, y in zip(lv(s, False), ad)])])
    lakes = [enc(s + s[:1], q) for s in (smooth(p, True, .3, .08) for p in LAKES)]
    return dict(q=q, land=land, lakes=lakes, rivers=riv, borders=[], cities=[[a, b, c, d] for a, b, c, d in CITIES])

if __name__ == '__main__':
    s = 'HONG.geo("base",' + json.dumps(base(), ensure_ascii=False, separators=(',', ':')) + ');\n'; open(sys.argv[1], 'w', encoding='utf-8').write(s); print(len(s) // 1024, 'KB')

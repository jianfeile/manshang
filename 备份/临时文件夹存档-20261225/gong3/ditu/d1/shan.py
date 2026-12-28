import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
"""山影：从 SR_HR 大图（只在内存里拆）切出全世界一张、放大用的几块。python3 -I shan.py [只试 名,名]
   平地原来是 204–206，对到 199（0.78）；背阴的压轻一点，向阳的到 214 封顶（再亮网页上也看不出来）"""
import sys, zipfile, io, json, os, math, time
sys.path.append('/Users/me/Library/Python/3.13/lib/python/site-packages')
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
S = _CAO; O = S + '/gong3/ditu/out/'; only = sys.argv[1].split(',') if len(sys.argv) > 1 else None
# 名：(西, 南, 东, 北, 最多多少 KB)
BOX = {
    'eu': (-12, 33.5, 32, 53, 380),        # 欧洲
    'uw': (-125.5, 31, -114, 50.8, 230),   # 美国西岸，连加拿大奥卡纳根
    'an': (-75.5, -43, -63.5, -21.5, 230), # 智利、阿根廷
    'za': (17, -35.3, 28, -28, 110),       # 南非西南
    'au': (134, -44, 153.8, -27, 230),     # 澳大利亚东南连塔斯马尼亚
    'wa': (114, -35.8, 120.5, -30.5, 40),  # 西澳西南
    'nz': (166, -47.8, 179, -34, 190),     # 新西兰
    'cn': (98.5, 33.5, 123.5, 43, 300),    # 中国北方：河西走廊、宁夏到山东
    'ca': (31, 30.5, 50, 44.5, 300),       # 高加索到黎巴嫩
    'xj': (80, 40, 96.5, 46, 130),         # 新疆天山
    'yn': (97.5, 25, 105, 32, 90),         # 云南、川西
}
SRC = 205
def lut(amp, k, up=.55, top=214):
    t = []
    for v in range(256):
        d = v - SRC
        t.append(round(max(0, min(255, 199 - amp * (1 - math.exp(d / k)) if d < 0 else min(top, 199 + max(0, d - 1) * up)))))
    return t
FINE, WORLD = lut(112, 120), lut(150, 105, .8, 216)
def pack(im, kb, q0=86):
    """压到不超过 kb：从高往低试质量"""
    lo, hi, best = 8, q0, None
    while lo <= hi:
        q = (lo + hi) // 2; b = io.BytesIO(); im.save(b, 'WEBP', quality=q, method=6, exact=True)
        if b.tell() <= kb * 1024: best = (q, b.getvalue()); lo = q + 1
        else: hi = q - 1
    return best
def flat(data):
    g = Image.open(io.BytesIO(data)).convert('RGB').getchannel('R'); h = g.histogram(); m = max(range(256), key=lambda i: h[i]); return g, m, min(i for i in range(256) if h[i]), max(i for i in range(256) if h[i])
if __name__ == '__main__':
    t = time.time(); z = zipfile.ZipFile(S + '/xia/sr/SR_HR.zip'); im = Image.open(io.BytesIO(z.read('SR_HR.tif'))); im.load(); print('读进来', round(time.time() - t, 1), '秒'); L = []; tot = 0
    if not only or 'w' in only:
        w = im.resize((4096, 2048), Image.LANCZOS).point(WORLD); q, b = pack(w, 545); open(O + 'hill-w.webp', 'wb').write(b); _, m, a, c = flat(b); print('hill-w.webp', len(b) // 1024, 'KB 质量', q, '平地', m, '最暗', a, '最亮', c); tot += len(b)
    L.append('hill-w.webp')
    for k, (x0, y0, x1, y1, kb) in BOX.items():
        f = f'hill-{k}.webp'
        if not only or k in only:
            c = im.crop((round((x0 + 180) * 60), round((90 - y1) * 60), round((x1 + 180) * 60), round((90 - y0) * 60))).point(FINE); q, b = pack(c, kb); open(O + f, 'wb').write(b); _, m, a, e = flat(b); print(f, c.size, len(b) // 1024, 'KB 质量', q, '平地', m, '最暗', a, '最亮', e); tot += len(b)
        L.append(dict(f=f, box=[x0, y0, x1, y1]))
    json.dump(L, open(O + 'hill.json', 'w'), separators=(',', ':')); print('一共', sum(os.path.getsize(O + f) for f in os.listdir(O) if f.startswith('hill-')) // 1024, 'KB，', round(time.time() - t, 1), '秒')

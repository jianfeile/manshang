"""地图资料的几样小工具：简化、按格子切、压成短字串。map.js 里的 line() 照着这里的写法拆。"""
import math

AB = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_'


def _v(n):
    s = []
    while True:
        c = n & 31
        n >>= 5
        if n:
            s.append(AB[c | 32])
        else:
            s.append(AB[c])
            return ''.join(s)


def _z(n):
    return n * 2 if n >= 0 else -n * 2 - 1


def enc(pts, q, pen=None, lod=None):
    """pts: [(经, 纬)…]；pen[i]=1 表示走到第 i 个点的那一段不描边；lod[i] 0/1/2 多近才用"""
    out = []
    x = y = 0
    last = None
    for i, (lo, la) in enumerate(pts):
        X, Y = round(lo * q), round(la * q)
        f = (1 if pen and pen[i] else 0) | ((lod[i] if lod else 0) << 1)
        if last == (X, Y) and i < len(pts) - 1 and not f:
            continue
        out.append(_v(_z(X - x) * 8 + f) + _v(_z(Y - y)))
        x, y = X, Y
        last = (X, Y)
    return ''.join(out)


def dec(s, q):
    i = x = y = 0
    out = []

    def nx():
        nonlocal i
        v, m = 0, 1
        while True:
            c = AB.index(s[i])
            i += 1
            v += (c & 31) * m
            m *= 32
            if not c & 32:
                return v
    while i < len(s):
        a = nx()
        f = a % 8
        z = (a - f) // 8
        x += -(z + 1) // 2 if z % 2 else z // 2
        z = nx()
        y += -(z + 1) // 2 if z % 2 else z // 2
        out.append((x / q, y / q, f))
    return out


def weight(pts, closed=False, kx=None):
    """每个点有多要紧（道格拉斯-普克：去掉它，线最多歪多少度）。返回和 pts 一样长的数组，两头是无穷大"""
    n = len(pts)
    w = [0.0] * n
    if n < 3:
        return [math.inf] * n
    if kx is None:
        kx = math.cos(math.radians(sum(p[1] for p in pts) / n))
    P = [(p[0] * kx, p[1]) for p in pts]
    w[0] = w[-1] = math.inf
    st = []
    if closed:
        # 圈：先找离起点最远的点，一分为二
        k = max(range(1, n - 1), key=lambda i: (P[i][0] - P[0][0]) ** 2 + (P[i][1] - P[0][1]) ** 2)
        w[k] = math.inf
        st = [(0, k, math.inf), (k, n - 1, math.inf)]
    else:
        st = [(0, n - 1, math.inf)]
    while st:
        a, b, cap = st.pop()
        if b - a < 2:
            continue
        ax, ay = P[a]
        bx, by = P[b]
        dx, dy = bx - ax, by - ay
        L = dx * dx + dy * dy
        best, bi = -1.0, -1
        for i in range(a + 1, b):
            px, py = P[i]
            if L:
                t = ((px - ax) * dx + (py - ay) * dy) / L
                t = 0 if t < 0 else 1 if t > 1 else t
                ex, ey = px - ax - t * dx, py - ay - t * dy
            else:
                ex, ey = px - ax, py - ay
            d = ex * ex + ey * ey
            if d > best:
                best, bi = d, i
        d = min(math.sqrt(best), cap)
        w[bi] = d
        st.append((a, bi, d))
        st.append((bi, b, d))
    return w


def thin(pts, tol, closed=False, pen=None, keep=None, levels=None):
    """简化到 tol 度。levels=(粗, 中)：给每个留下的点标上多近才用。pen 不为空时，两种线交界的点一定留"""
    w = weight(pts, closed)
    n = len(pts)
    if pen:
        for i in range(n):
            if pen[i] != pen[(i + 1) % n]:
                w[i] = math.inf
    if keep:
        for i in keep:
            w[i] = math.inf
    P, F, L = [], [], []
    for i in range(n):
        if w[i] >= tol:
            P.append(pts[i])
            F.append(pen[i] if pen else 0)
            L.append(0 if not levels or w[i] >= levels[0] else 1 if w[i] >= levels[1] else 2)
    return P, F, L


def clip_box(ring, x0, y0, x1, y1, pen=None):
    """一圈闭合的线切到一个方格里（Sutherland-Hodgman）。切出来的新边标成不描边。返回 (pts, pen)，空的返回 ([], [])"""
    pts = list(ring)
    if pts and pts[0] == pts[-1]:
        pts = pts[:-1]
    pn = list(pen[:len(pts)]) if pen else [0] * len(pts)

    def cut(P, F, inside, cross):
        O, G = [], []
        n = len(P)
        if not n:
            return O, G
        for i in range(n):
            a, b, f = P[i - 1], P[i], F[i]
            ia, ib = inside(a), inside(b)
            if ib:
                if not ia:
                    c = cross(a, b)
                    O.append(c)
                    G.append(1)   # 从上一个出去的点沿着格子边走到这里
                O.append(b)
                G.append(f if ia or True else f)
            elif ia:
                O.append(cross(a, b))
                G.append(f)
        return O, G
    ix = lambda X: (lambda a, b: (X, a[1] + (b[1] - a[1]) * (X - a[0]) / (b[0] - a[0])))
    iy = lambda Y: (lambda a, b: (a[0] + (b[0] - a[0]) * (Y - a[1]) / (b[1] - a[1]), Y))
    pts, pn = cut(pts, pn, lambda p: p[0] >= x0, ix(x0))
    pts, pn = cut(pts, pn, lambda p: p[0] <= x1, ix(x1))
    pts, pn = cut(pts, pn, lambda p: p[1] >= y0, iy(y0))
    pts, pn = cut(pts, pn, lambda p: p[1] <= y1, iy(y1))
    # 两头都贴着同一条格子边的，也是切出来的边
    e = 1e-9
    n = len(pts)
    for i in range(n):
        a, b = pts[i - 1], pts[i]
        for X in (x0, x1):
            if abs(a[0] - X) < e and abs(b[0] - X) < e:
                pn[i] = 1
        for Y in (y0, y1):
            if abs(a[1] - Y) < e and abs(b[1] - Y) < e:
                pn[i] = 1
    if n < 3:
        return [], []
    return pts, pn


def area(r):
    s = 0
    for i in range(len(r)):
        a, b = r[i - 1], r[i]
        s += a[0] * b[1] - b[0] * a[1]
    return s / 2


def in_ring(p, r):
    x, y = p
    odd = False
    for i in range(len(r)):
        a, b = r[i - 1], r[i]
        if (a[1] > y) != (b[1] > y) and x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]:
            odd = not odd
    return odd


def rings_of(geom):
    """GeoJSON 的面 -> [圈…]，不分内外圈（填色用奇偶规则）"""
    if not geom:
        return []
    t, c = geom['type'], geom['coordinates']
    if t == 'Polygon':
        return [r for r in c]
    if t == 'MultiPolygon':
        return [r for p in c for r in p]
    if t == 'GeometryCollection':
        return [r for g in geom['geometries'] for r in rings_of(g)]
    return []


def lines_of(geom):
    if not geom:
        return []
    t, c = geom['type'], geom['coordinates']
    return [c] if t == 'LineString' else list(c) if t == 'MultiLineString' else []

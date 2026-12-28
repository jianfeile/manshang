"""柜子上的名字：外文长，一行放不下就照词折成两行。给主站和红酒页的 wall.js 都打上（中文页一笔不变）。
   python3 wall-yu.py <wall.js> [<出>]    打过的不再打"""
import sys
A = """  /* 层板上的字：排成和柜子一样的一张图，正好一个像素对一个像素 */"""
A2 = """  /* 外文名字长：一行放不下，就照词折成两行；两行还放不下再缩字，缩到底还不行就截掉末尾 */
  const lines = (x, s, w, F, z0) => {
    const W = t => x.measureText(t).width, set = z => { x.font = `400 ${z}px ${F}`; }, a = s.split(' '); for (const z of [z0, z0 - 1, z0 - 2]) { set(z); if (W(s) <= w) return [[s], z]; }
    for (let z = z0 - 2; z >= 10.5; z -= .5) { set(z); let b = null; for (let i = 1; i < a.length; i++) { const l = a.slice(0, i).join(' '), r = a.slice(i).join(' '), m = Math.max(W(l), W(r)); if (m <= w && (!b || m < b[0])) b = [m, l, r]; } if (b) return [[b[1], b[2]], z]; }
    let i = a.length; while (i > 1 && W(a.slice(0, i).join(' ')) > w) i--; const l = a.slice(0, i).join(' '); let r = a.slice(i).join(' '); if (r && W(r) > w) { while (r.length > 2 && W(r + '…') > w) r = r.slice(0, -1); r = r.replace(/[\\s,–-]+$/, '') + '…'; } return [r ? [l, r] : [l], 10.5];
  };
  /* 层板上的字：排成和柜子一样的一张图，正好一个像素对一个像素 */"""
B = "let z = wide ? 17 : opt.tall ? 14 : 15.5; do { x.font = `400 ${z}px ${F}`; z -= .5; } while (x.measureText(it.name).width > L.cw - 10 && z > 9);"
B2 = "let z = wide ? 17 : opt.tall ? 14 : 15.5; x.fillStyle = it.off ? '#6f6f6b' : '#1b1b1a'; if (window.YU && !YU.zh) { const [n, zz] = lines(x, it.name, L.cw - 8, F, z + 1), two = n.length > 1; n.forEach((s, k) => x.fillText(s, X, Y + (two ? (wide ? 16.5 : 15.5) + k * (zz * .96 + 1) : wide ? 21.5 : 20))); if (it.sub) { x.font = `400 ${wide ? 12 : 11}px ${B}`; x.fillStyle = it.hot ? '#9c4122' : '#6f6f6b'; x.fillText(it.sub, X, Y + (two ? wide ? 44 : 41 : wide ? 38.5 : 36), L.cw - 6); } return; } do { x.font = `400 ${z}px ${F}`; z -= .5; } while (x.measureText(it.name).width > L.cw - 10 && z > 9);"
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
if 'const lines = (x, s, w, F, z0)' in s: print('打过了', p)
else:
    for a, b in ((A, A2), (B, B2)): assert s.count(a) == 1, (s.count(a), a[:60]); s = s.replace(a, b)
    open(sys.argv[2] if len(sys.argv) > 2 else p, 'w', encoding='utf-8').write(s); print('打好了')

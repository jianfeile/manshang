import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../../..'))
"""要协调者改的几行。都是“在原文前头或后头加东西”，原文留着，跟别人的改动不撞。python3 bu.py → bu.json，并把它打进我这份副本"""
import json,sys
S=_CAO
P=[]
def add(f,old,new,why): P.append(dict(file=S+'/hong-src/'+f,old=old,new=new,why=why))
H='he.mjs'
a="const land = JSON.parse(readFileSync(`${IN}/land.json`)), g = build("
add(H,a,"""/* 欧洲产区的真边界。zhen-eu.json：{ 产区id: { g:[圈…], g0:[大区才有：看整个地球时用的粗的一份…], src, km, c:[经, 纬] } }，盖掉编的；g 写 ["=上级id"] 就是跟上级一个轮廓。没有真边界的小地块照旧编，落在外头的先按 zhen-eu-nuo.json 挪进来 */
const EU = rd('zhen-eu.json', {}), NUO = rd('zhen-eu-nuo.json', {}); for (const r of R) if (NUO[r.id]) Object.assign(r, NUO[r.id]);
"""+a,"读进 zhen-eu.json 和 zhen-eu-nuo.json（放在 zl/ 里；没有这两个文件就照旧）。编小地块之前先把 4 个落在真边界外头的点挪进来")
a="const used = new Set(); for (const w of list)"
add(H,a,"""for (const r of R) { const z = EU[r.id]; if (z) { g.shapes[r.id] = z.g; [r.lon, r.lat] = z.c; r.km = z.km; } }
"""+a,"有真边界的盖掉编的，名字的位置、大小跟着换；没有的照旧")
a="/* 国家没写该看多大的，就按它几个大区的范围算 */"
add(H,a,"""/* 大区：粗的放 base.js，细的放国家那份里，走进去再换上 */ for (const id in EU) if (EU[id].g0 && top[id]) { (deep[id.split('-')[0]] ||= {})[id] = EU[id].g; top[id] = EU[id].g0; }
"""+a,"大区的细轮廓要是都放 base.js，会多出两百多 KB；粗的一份 42 KB")
a="const two = n => { n = Math.max(0, Math.min(999, Math.round(n))); return AB[n >> 6] + AB[n & 63]; };"
add(H,a,a+""" /* 一圈点只留 n 个：一次去掉一个最不要紧的角 */ const jian = (p, n) => { const q = p.slice(), s = (a, b, c) => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])), w = q.map((v, i) => s(q[i ? i - 1 : q.length - 1], v, q[(i + 1) % q.length])); while (q.length > n) { let k = 0; for (let i = 1; i < w.length; i++) if (w[i] < w[k]) k = i; const f = w[k], m = q.length - 1; q.splice(k, 1); w.splice(k, 1); for (const j of [(k + m - 1) % m, k % m]) w[j] = Math.max(f, s(q[(j + m - 1) % m], q[j], q[(j + 1) % m])); } return q; };
/* 酒标上的小图案照真边界重画：最大的三块，每块三十个点 */ const hua = g => { if (g[0][0] === '=') return hua(EU[g[0].slice(1)].g); const D = g.map(s => dec(s).slice(0, -1)), kx = Math.cos(D[0][0][1] * Math.PI / 180), P = D.map(p => { const q = p.map(([a, b]) => [a * kx, -b]); let a = 0; q.forEach((v, i) => { const u = q[i ? i - 1 : q.length - 1]; a += u[0] * v[1] - v[0] * u[1]; }); return { q, a }; }).sort((a, b) => Math.abs(b.a) - Math.abs(a.a)), L = P.filter(o => o.a / P[0].a > .22).slice(0, 3).map(o => jian(o.q, 30)), all = L.flat(), x0 = Math.min(...all.map(p => p[0])), y0 = Math.min(...all.map(p => p[1])), k = 999 / Math.max(Math.max(...all.map(p => p[0])) - x0, Math.max(...all.map(p => p[1])) - y0); return L.map(q => q.map(([a, b]) => two((a - x0) * k) + two((b - y0) * k)).join('')); }; for (const id in EU) if (used.has(id)) sil[id] = hua(EU[id].g);
""","酒标上的小图案（sil）也换成真边界的样子")
a="const st = Math.max(1, Math.ceil(o.q.length / 16)); return o.q.filter((_, i) => i % st === 0).map("
add(H,a,"return jian(o.q, 18).map(","国家的小图案原来是隔几个点抽一个，真边界的点疏密不匀，会抽得乱七八糟，改成先去掉最不要紧的角")
a="if (d.shapes) MAP.shapes(d); }; D.say"
add('hong.js',a,"if (d.shapes) { /* 国家那份里有大区的细轮廓：先到了就别让 base.js 里粗的再盖回去 */ const fine = D.fine ||= new Set(); for (const i in d.shapes) if (k !== 'world') fine.add(i); else if (fine.has(i)) delete d.shapes[i]; MAP.shapes(d); } }; D.say","base.js 和 geo/<国家>.js 一起取，谁先到不一定；不加这句，细的先到时会被粗的盖掉")
json.dump(P,open(S+'/gong3/ditu/d2/gz/bu.json','w'),ensure_ascii=False,indent=1)
def patch(t,f,ps=P):
    for p in ps:
        if p['file'].endswith('/'+f):
            assert t.count(p['old'])==1,(f,t.count(p['old']),p['old'][:60]); t=t.replace(p['old'],p['new'])
    return t
if __name__=='__main__':
    D=S+'/gong3/ditu/d2/'
    open(D+'he.mjs','w').write(patch(open(S+'/hong-src/he.mjs').read(),'he.mjs'))
    print('打好了',len(P),'处')

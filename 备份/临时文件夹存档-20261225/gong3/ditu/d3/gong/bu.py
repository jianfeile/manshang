import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../../..'))
# 从我副本里的 he.mjs 抽出补丁，对着现在的 hong-src 原文核一遍，存成 bu.json
import json
S=(_CAO + '/'); mine=open(S+'gong3/ditu/d3/he.mjs').read(); src=open(S+'hong-src/he.mjs').read(); hong=open(S+'hong-src/hong.js').read()
a='const used = new Set(); for (const w of list)'; i=mine.index('/* 真边界：zhen-ou.json'); j=mine.index(a); A=mine[i:j]+a
b="if (r.level === 2) top[r.id] = s; else (deep[r.id.split('-')[0]] ||= {})[r.id] = s;"; k=mine.index('const two_ ='); B=mine[k:mine.index('\n',k)]; assert B.endswith(' }'),B[-40:]; B=B[:-2]
f='地图是手画的示意图，产区画的是大概范围，不是法定边界。'
F='地图的岸线、河、湖取自 Natural Earth；美国、澳大利亚和欧洲的法定产区照公开的边界画（澳大利亚那份出自 Wine Australia，<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>），边角都简化过。别处没有公开的产区边界，有的拿整个省、州来代，有的画的是大概范围，不是法定边界。'
P=[dict(file='he.mjs',old=a,new=A,why=''),dict(file='he.mjs',old=b,new=B,why=''),dict(file='hong.js',old=f,new=F,why='')]
for p in P:
    t=src if p['file']=='he.mjs' else hong; assert t.count(p['old'])==1,(p['file'],t.count(p['old']))
json.dump(P,open(S+'gong3/ditu/d3/gong/bu.json','w'),ensure_ascii=False); q=src.replace(a,A).replace(b,B); print('跟我副本里的 he.mjs 一样吗', q==mine, len(A), len(B)); open(S+'gong3/ditu/d3/gong/he-shi.mjs','w').write(q)
d1=open(S+'gong3/ditu/d1/he.mjs').read(); print('d1 那份里两处原文各出现几次', d1.count(a), d1.count(b), d1.count(f)); h1=open(S+'gong3/ditu/d1/hong.js').read(); print('d1 的 hong.js 里那句话', h1.count(f))

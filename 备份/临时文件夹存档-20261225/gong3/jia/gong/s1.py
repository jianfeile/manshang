import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import json,glob,os,collections
S=_CAO
fs=sorted(glob.glob(S+'/hong/内容/nei/*.json'))
c=collections.Counter()
for f in fs:
    b=os.path.basename(f)
    d=json.load(open(f,encoding='utf8'))
    t=type(d).__name__
    n=len(d)
    c[b.split('-')[0]]+=1
    if b.split('-')[0]!='w' or c['w']<4:
        print(b,t,n, (list(d.keys())[:8] if t=='dict' else [x.get('id') for x in d][:12]))
print(c)

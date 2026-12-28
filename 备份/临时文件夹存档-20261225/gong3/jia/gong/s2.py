import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import json,glob,os,collections
S=_CAO
W=[]
for f in sorted(glob.glob(S+'/hong/内容/nei/w-*.json')):
    d=json.load(open(f,encoding='utf8'))
    for x in d:
        x['_f']=os.path.basename(f); W.append(x)
print('wines',len(W),'unique',len(set(x['id'] for x in W)))
c=collections.Counter()
now_empty=[];bcnow=[];bcps=[];keys=collections.Counter()
srcs=collections.Counter()
for x in W:
    n=x.get('now')
    if not n: now_empty.append(x)
    else:
        for k in n: keys['now.'+k]+=1
        srcs[('now',n.get('s'))]+=1
        if 'BC' in (n.get('s') or ''): bcnow.append(x)
    for p in x.get('ps') or []:
        for k in p: keys['ps.'+k]+=1
        srcs[('ps',p.get('s'))]+=1
        if 'BC' in (p.get('s') or ''): bcps.append(x)
print('now empty',len(now_empty),'bc in now',len(bcnow),'bc in ps',len(bcps),'union',len(set(x['id'] for x in bcnow)|set(x['id'] for x in bcps)))
print(keys)
allk=collections.Counter(k for x in W for k in x)
print(allk)
bcs=collections.Counter()
for (w,s),n in srcs.items():
    if s and ('BC' in s or 'B.C' in s or '卑诗' in s or '加拿大' in s): bcs[(w,s)]=n
print(bcs)
# currency
print(collections.Counter((x['now'].get('c') if x.get('now') else None) for x in W))
print([type(x.get('now')).__name__ for x in now_empty][:5], [x.get('now') for x in now_empty][:5])
print(json.dumps(W[0],ensure_ascii=False,indent=1)[:6000])

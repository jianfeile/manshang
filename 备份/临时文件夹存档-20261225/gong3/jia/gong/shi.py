import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
# 把建议改的全套上去，写到自己的临时夹，再拿他们的检查脚本前后各跑一遍。原文件只读
import json,glob,os,re,subprocess,collections,sys
O=(_CAO + '/gong3/jia/'); N=(_CAO + '/hong/内容/')
T=O+'gong/shi/'; os.makedirs(T,exist_ok=True)
for f in glob.glob(T+'*'): os.remove(f)
he=json.load(open(O+'bc-he.json',encoding='utf8')); bu=json.load(open(O+'bc-bu.json',encoding='utf8'))
G=collections.defaultdict(list); Z=collections.defaultdict(list); P=collections.defaultdict(list)
for g in he['要改']: G[g['id']].append(g)
for w in he['自己这页的文字']+he['别的酒那页的文字']: Z[w['id']].append(w)
for b in bu['放进ps的']: P[b['id']].append(b['条目'])
def setp(o,p,v):
    K=[int(k) if k.isdigit() else k for k in re.findall(r'[^.\[\]]+',p)]
    for k in K[:-1]: o=o[k]
    o[K[-1]]=v
def run(f):
    r=subprocess.run(['node',N+'yan.mjs',f],capture_output=True,text=True); return (r.stdout+r.stderr).strip().split('\n')
cnt=0; diff=0; tot=0
for f in sorted(glob.glob(N+'nei/w-*.json')):
    D=json.load(open(f,encoding='utf8')); ch=False
    for x in D:
        for g in G.get(x['id'],[]):
            if g['在哪儿']=='now': assert x['now']==g['旧']; x['now']=g['新']
            else: k=int(g['在哪儿'][3:-1]); assert x['ps'][k]==g['旧']; x['ps'][k]=g['新']
            ch=True; cnt+=1
        for w in Z.get(x['id'],[]): setp(x,w['在哪儿'],w['新']); ch=True; cnt+=1
        for e in P.get(x['id'],[]):
            if len(x.get('ps') or [])<4: x.setdefault('ps',[]).append(e); ch=True; cnt+=1
    if not ch: continue
    t=T+os.path.basename(f); json.dump(D,open(t,'w',encoding='utf8'),ensure_ascii=False); tot+=1
    a,b=run(f),run(t); A,B=collections.Counter(a),collections.Counter(b)
    x1,x2=list((B-A).elements()),list((A-B).elements())
    if x1 or x2: diff+=1; print('##',os.path.basename(f)); [print('   新出现',s) for s in x1]; [print('   没了',s) for s in x2]
print('套上去',cnt,'处，文件',tot,'，检查结果有变化的',diff)

import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
# 整棵树抄一份，套上全部建议，用他们的检查脚本把 130 个文件前后各跑一遍（只写自己的临时夹）
import json,glob,os,re,subprocess,collections,shutil
O=(_CAO + '/gong3/jia/'); S=(_CAO + '/'); N=S+'hong/内容/'
T=O+'gong/shu/'; shutil.rmtree(T,ignore_errors=True)
for w in ('qian','hou'):
    H=T+w+'/hong/内容/'; os.makedirs(H+'nei'); os.makedirs(T+w+'/hong-src/zl'); shutil.copy(S+'hong-src/zl/vint.json',T+w+'/hong-src/zl/')
    for f in ('yan.mjs','产区.json','葡萄.json','类型.json','分级.json','酒单.txt'): shutil.copy(N+f,H)
    for f in glob.glob(N+'nei/*.json'): shutil.copy(f,H+'nei/')
he=json.load(open(O+'bc-he.json',encoding='utf8')); bu=json.load(open(O+'bc-bu.json',encoding='utf8'))
G=collections.defaultdict(list); Z=collections.defaultdict(list); P=collections.defaultdict(list)
for g in he['要改']: G[g['id']].append(g)
for w in he['自己这页的文字']+he['别的酒那页的文字']: Z[w['id']].append(w)
for b in bu['放进ps的']: P[b['id']].append(b['条目'])
def loc(o,p):
    K=[int(k) if k.isdigit() else k for k in re.findall(r'[^.\[\]]+',p)]
    for k in K[:-1]: o=o[k]
    return o,K[-1]
cnt=collections.Counter()
for f in sorted(glob.glob(T+'hou/hong/内容/nei/w-*.json')):
    D=json.load(open(f,encoding='utf8'))
    for x in D:
        for g in G.get(x['id'],[]):
            o,k=loc(x,g['在哪儿']); assert o[k]==g['旧']; o[k]=g['新']; cnt['价']+=1
        for w in Z.get(x['id'],[]):
            o,k=loc(x,w['在哪儿']); assert o[k]==w['旧']; o[k]=w['新']; cnt['文']+=1
        for e in P.get(x['id'],[]):
            if len(x.get('ps') or [])<4: x.setdefault('ps',[]).append(e); cnt['补']+=1
    json.dump(D,open(f,'w',encoding='utf8'),ensure_ascii=False)
print(dict(cnt))
def run(w,b):
    H=T+w+'/hong/内容/'; r=subprocess.run(['node',H+'yan.mjs',H+'nei/'+b],capture_output=True,text=True); return r.returncode,(r.stdout+r.stderr).strip().split('\n')
bad=0; rc=collections.Counter()
for f in sorted(glob.glob(T+'hou/hong/内容/nei/w-*.json')):
    b=os.path.basename(f); (c1,a),(c2,z)=run('qian',b),run('hou',b); rc[(c1,c2)]+=1
    A,B=collections.Counter(a),collections.Counter(z); n,m=list((B-A).elements()),list((A-B).elements())
    if n or m: bad+=1; print('##',b); [print('   新出现',s) for s in n]; [print('   没了',s) for s in m]
print('退出码（前，后）',dict(rc),'有变化的文件',bad)

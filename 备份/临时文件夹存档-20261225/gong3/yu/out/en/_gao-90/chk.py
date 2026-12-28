import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../../../..'))
import json,sys,re
# chk.py <批名> <上限> <补丁文本...>：按查错工具的同一条算法（汉字数×4.6）加上限，列出超长的
W=(_CAO + '/gong3/yu/out/en/_gao-90/')
b=sys.argv[1]; mx=int(sys.argv[2]); fs=sys.argv[3:]
s=json.load(open((_CAO + '/gong3/yu/zi/')+b+'.json')); o=json.load(open(W+'qian-'+b+'.json'))
NO=re.compile(r"\b(the best|iconic|legendary|must-try|must-have|stunning|perfect(?:ly)?|amazing|exquisite|world-class|nestled|boasts?|elevate|treat yourself|indulge|hidden gem|testament|delve|unparalleled)\b",re.I)
n=0; seen={}
for f in fs:
    for l in open(W+f):
        l=l.rstrip('\n')
        if not l.strip(): continue
        p=l.split('\t')
        if len(p)!=2: print('BAD LINE',l); continue
        k,t=p; n+=1
        if k in seen: print('dup',k)
        seen[k]=t
        if k not in s: print('??',k); continue
        z=s[k]['zh'] if isinstance(s[k],dict) else s[k]
        h=len(re.findall(r'[\u3400-\u9fff]',z)); lim=min(mx,int(h*4.6)) if h>12 else mx
        if len(t)>lim: print(f'{len(t)}>{lim}',k,'|',z,'|',t)
        if k in o and t==o[k]: print('same',k)
        if '"' in t or "'" in t: print('straight quote',k,t)
        if NO.search(t): print('NO',k,t)
print(n,'lines')

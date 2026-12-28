# usage: python3 fen.py <batch>  -> sorts the checker's findings
import json,re,sys,subprocess,collections
b=sys.argv[1]
val=lambda v: v['zh'] if isinstance(v,dict) else v
z={k:val(v) for k,v in json.load(open(f'zi/{b}.json')).items()}
e=json.load(open(f'out/en/{b}.json'))
han=re.compile(r'[\u4e00-\u9fff]')
out=subprocess.run(['node','gongju/yan.mjs','en',f'zi/{b}.json',f'out/en/{b}.json','2000'],capture_output=True,text=True).stdout
kinds=collections.Counter(); rows=[]
for l in out.split('\n'):
    p=l.split('\t')
    if len(p)>=2:
        kinds[re.sub(r'[（(].*','',p[0])]+=1; rows.append(p)
print(kinds)
for p in rows:
    if not p[0].startswith('太长'): print('OTHER',p[0],'|',p[1],'|',z.get(p[1]),'|',e.get(p[1])); 
over=[]
for p in rows:
    if p[0].startswith('太长'):
        k=p[1]; zh=z[k]; h=len(han.findall(zh)); lat=len(re.findall(r'[A-Za-z0-9é.,]',zh))
        n=len(e[k]); lim=4.6*h+1.25*lat
        over.append((n-lim,n,round(lim),k))
over.sort(reverse=True)
r=[o for o in over if o[0]>0]
print('really long',len(r),'of',len(over))
for o in r: print(round(o[0]),o[1],o[2],o[3],'|',z[o[3]],'|',e[o[3]])

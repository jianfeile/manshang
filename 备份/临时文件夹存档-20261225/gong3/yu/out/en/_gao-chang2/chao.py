# usage: python3 chao.py <batch> [id,id]  -> every line the checker calls too long: over-by, key, Chinese, English
import json,re,sys
b=sys.argv[1]; ids=sys.argv[2].split(',') if len(sys.argv)>2 else None
val=lambda v: v['zh'] if isinstance(v,dict) else v
z={k:val(v) for k,v in json.load(open(f'zi/{b}.json')).items()}
e=json.load(open(f'out/en/{b}.json'))
han=re.compile(r'[\u4e00-\u9fff]')
n=0
for k,zh in z.items():
    if ids and k.split('.')[0] not in ids: continue
    h=len(han.findall(zh)); L=len(e.get(k,''))
    if h>12 and L>4.6*h:
        n+=1; print(f"[{L}->{int(4.6*h)}] {k}\n   {zh}\n   {e[k]}")
print(n)

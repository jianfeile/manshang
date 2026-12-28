# usage: python3 zha.py word word ...  -> how other finished English batches rendered a Chinese word
import json,glob,sys
val=lambda v: v['zh'] if isinstance(v,dict) and 'zh' in v else v
pairs=[]
for f in sorted(glob.glob('zi/*.json')):
    b=f.split('/')[-1][:-5]
    try: z=json.load(open(f)); e=json.load(open(f'out/en/{b}.json'))
    except Exception: continue
    if isinstance(z,list): z={x.get('k'):x.get('zh') for x in z if isinstance(x,dict)}
    for k,v in z.items():
        v=val(v)
        if isinstance(v,str) and isinstance(e.get(k),str): pairs.append((b,k,v,e[k]))
for w in sys.argv[1:]:
    print('==',w); c=0
    for b,k,v,t in pairs:
        if w in v and b!='hong-chang-2' and not b.startswith('hong-quchang'):
            print('  ',b,k,'|',v[:70],'|',t[:170]); c+=1
            if c>=4: break

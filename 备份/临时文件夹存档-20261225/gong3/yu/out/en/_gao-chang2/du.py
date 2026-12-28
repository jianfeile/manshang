# usage: python3 du.py <batch> <id,id..>  -> English only, for reading through
import json,sys
b,ids=sys.argv[1],sys.argv[2].split(',')
e=json.load(open(f'out/en/{b}.json'))
for i in ids:
    print('#####',i)
    for k,v in e.items():
        if k.startswith(i+'.'): print(k[len(i)+1:],'|',v)

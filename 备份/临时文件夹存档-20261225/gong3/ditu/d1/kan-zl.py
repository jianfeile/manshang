import json,sys
R=json.load(open(sys.argv[1]))
print(len(R)); 
from collections import Counter
print(R[0]); 
c=[r for r in R if not r['parent']]
print(len(c)); 
for r in c: print(r['id'],r['zh'],r['lon'],r['lat'],r['km'], sum(1 for x in R if x['id'].split('-')[0]==r['id']))

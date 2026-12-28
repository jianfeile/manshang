import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from ours import *
import collections
W=load()
by=collections.defaultdict(list)
for x in W: by[x['reg'].split('-')[0]].append(x)
out=(_CAO + '/gong3/jia/gong/')
for c in sorted(by,key=lambda c:-len(by[c])):
    L=by[c]
    import re,unicodedata
    def norm(s): 
        s=unicodedata.normalize('NFKD',s); return re.sub(r'[^a-z0-9]+',' ',''.join(ch for ch in s if not unicodedata.combining(ch)).lower()).strip()
    t=[]
    for x in sorted(L,key=lambda x:(x['reg'],norm(x['maker']))):
        nm=x['name']; mk=x['maker']
        mt=[w for w in norm(mk).split() if len(w)>2]; nt=norm(nm)
        show='' if all(w in nt.split() for w in mt) else ' <'+mk+'>'
        t.append(f"{state(x)} {x['id'][2:]} | {nm}{show}")
    s='\n'.join(t)
    open(out+'our-'+c+'.txt','w').write(s+'\n')
    print(c,len(L),len(s))

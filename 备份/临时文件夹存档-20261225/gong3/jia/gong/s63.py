import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
from s61 import get
from huan import HUAN
import re
for a,ps in (('yering-station',['text.money[0]','fact[1][0]']),('salentein',['fact[3][0]']),('matetic-eq',['text.money[0]','fact[4][0]'])):
    for p in ps: print(a,p,'|',get(ids['w-'+a],p))
ch={'w-'+k[0] for k in HUAN}
def price(i):
    x=ids.get(i)
    if not x: return None
    o=[]
    for b,k,p in ours.entries(x):
        if ours.isbc(p):
            key=(i[2:],b,k); 
            if key in HUAN: r=bysku[str(HUAN[key][0])]; o.append(f"{p['p']}→{r['p']}({r['v']})")
            else: o.append(f"{p['p']}({p.get('v')})")
    n=x.get('now'); 
    return (f"now {n['p']}{n['c']}" if n else 'now 无')+' BC '+','.join(o)
print('--- 样子',json.dumps(ids['w-alamos-malbec']['text'].get('alt'),ensure_ascii=False)[:300])
for x in W:
    for k,al in enumerate((x['text'].get('alt') or [])):
        ref=al[0]; note=' '.join(str(z) for z in al[1:])
        if re.search(r'价|贵|便宜|省|加元|欧|元|钱|块',note) and (x['id'] in ch or ref in ch):
            print(x['id'][2:],f'alt[{k}]',ref,'|',note,'|| 本瓶',price(x['id']),'|| 那瓶',price(ref) if str(ref).startswith('w-') else '')

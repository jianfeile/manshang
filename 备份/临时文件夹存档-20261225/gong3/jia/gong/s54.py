import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
def g(i,*ps):
    x=ids['w-'+i]
    for p in ps:
        o={'text':x['text'],'fact':x['fact']}
        import re
        for t in re.findall(r'[a-z0-9]+',p): o=o[int(t)] if t.isdigit() else o.get(t)
        print(i,p,'|',o)
g('boyd-cantenac','text.get'); g('muga-reserva','text.get','text.money'); g('cantenac-brown','text.money','text.get','fact')
g('clinet','text.money','text.get','fact[5]'); g('riscal-reserva','text.money','text.get'); g('garzon-balasto','text.get','text.now')
g('prunotto-barolo','text.get','text.now'); g('casillero-cabernet','text.alt','text.money'); g('montes-alpha-cabernet','text.alt','text.money'); g('montes-family-reserve','text.alt','text.money')
g('george-wyndham-bin-555','fact'); g('gato-negro-cabernet','text.get'); g('ferriere','text.money'); g('luis-pato-baga','text.alt')
for i in ('casillero-cabernet','montes-alpha-cabernet','montes-family-reserve','clinet','gloria','cantenac-brown','garzon-balasto'):
    x=ids['w-'+i]; print(i,x.get('vin'),[(b,p['p'],p['c'],p.get('v'),p.get('k'),p['s']) for b,_,p in ours.entries(x)])

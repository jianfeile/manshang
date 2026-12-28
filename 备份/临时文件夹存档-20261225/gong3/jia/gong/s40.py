import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
import re
def strs(o,path=''):
    if isinstance(o,str): yield path,o
    elif isinstance(o,list):
        for i,v in enumerate(o): yield from strs(v,f'{path}[{i}]')
    elif isinstance(o,dict):
        for k,v in o.items(): yield from strs(v,f'{path}.{k}' if path else k)
L='''grand-puy-lacoste leoville-las-cases jaboulet-la-chapelle wente-southern-hills-cabernet columbia-crest-grand-estates-cabernet sangre-de-toro petalos-del-bierzo nineteen-crimes-cabernet lindemans-bin-45 periquita boutari-naoussa col-dorcia-brunello
pedesclaux carbonnieux levangile canon phelan-segur haut-bages-liberal issan lascombes gloria dauphine-fronsac beauregard-pomerol clinet prunotto-barolo ornellaia banfi-brunello isole-olena-cepparello masseto luce foradori-teroldego rodney-strong-sonoma-cabernet garzon-balasto guigal-la-landonne ausone malartic-lagraviere latour-martillac vieux-chateau-certan angelus rauzan-segla la-mission-haut-brion ducru-beaucaillou'''.split()
for k in L:
    x=ids['w-'+k]
    f=[(p,s) for p,s in strs(x.get('fact'),'fact') if not s.startswith('http') and re.search(r'酒精|度(?!过|假|量|日|外)|abv|%|ABV',s) ]
    print('##',k,'我们',x.get('abv'),'vin',x.get('vin'))
    for p,s in f[:8]: print('     ',p,s[:260])

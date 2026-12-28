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
ch=set()
for x in W:
    for box,i,p in ours.entries(x):
        if not ours.isbc(p): continue
        S=[r for r in rows(x['id']) if ml(r)==p.get('ml',750) and r['q']==1 and r['v']==p.get('v') and abs(r['p']-p['p'])<.005]
        if not S: ch.add(x['id'])
# 每款变了价的酒，几个中文叫法
names={}
for i in ch:
    x=ids[i]; s={x['short'],x['zh'],x['zh'].replace(' ','')}|set(x.get('aka') or [])
    parts=[t for t in re.split(r'[ ·]',x['zh']) if len(t)>=3]
    names[i]={t for t in s|set(parts) if len(t)>=2}
extra={'w-castello-di-ama':['阿玛'],'w-montes-alpha-cabernet':['欧法'],'w-casillero-cabernet':['红魔鬼'],'w-casillero-carmenere':['红魔鬼'],'w-cono-sur-bicicleta-pinot-noir':['柯诺苏'],'w-san-pedro-1865-carmenere':['1865'],'w-alamos-malbec':['阿拉莫斯'],'w-catena-argentino':['阿根廷马尔贝克','阿根廷'],'w-babich-marlborough-pinot-noir':['百祺'],'w-whitehaven-pinot-noir':['怀特黑文'],'w-stoneleigh-pinot-noir':['石伦'],'w-mission-hill-oculus':['奥酷乐'],'w-black-hills-nota-bene':['诺塔贝内'],'w-boutari-naoussa':['布塔利','纳乌萨'],'w-periquita':['小鹦鹉'],'w-grao-vasco-dao':['格朗瓦斯科'],'w-leyda-reserva-pinot-noir':['蕾妲'],'w-zuccardi-serie-a-malbec':['A 系列'],'w-trivento-reserve-malbec':['风之语'],'w-gloria':['歌丽雅'],'w-siran':['西航'],'w-dona-paula':['宝拉'],'w-luigi-bosca-malbec':['博斯卡'],'w-pascual-toso-estate-malbec':['托索'],'w-elsa-bianchi-malbec':['比安奇'],'w-the-wolftrap':['捕狼器'],'w-the-chocolate-block':['巧克力板'],'w-nicolas-catena-zapata':['尼古拉斯'],'w-jadot-bourgogne':['亚都'],'w-altesino-rosso-di-montalcino':['阿特西诺'],'w-allegrini-amarone':['阿莱格里尼'],'w-bolla-valpolicella':['宝娜'],'w-gato-negro-cabernet':['黑猫'],'w-la-vieille-ferme':['老农庄'],'w-yellow-tail-shiraz':['黄尾'],'w-yellow-tail-merlot':['黄尾'],'w-lindemans-bin-45':['利达民'],'w-penfolds-128':['128'],'w-pey-la-tour':['佩拉图'],'w-camensac':['卡门萨克'],'w-olivier':['奥莉薇'],'w-boyd-cantenac':['贝卡塔纳'],'w-clinet':['克里奈'],'w-cvne-imperial':['帝国'],'w-muga-reserva':['慕佳'],'w-mouton-cadet':['嘉棣'],'w-prunotto-barolo':['普鲁诺托'],'w-nipozzano-riserva':['尼波扎诺'],'w-rocca-delle-macie-chianti-classico':['玛奇堡'],'w-altair-sideral':['星辰'],'w-garzon-balasto':['巴拉斯托'],'w-cedre-cahors':['雪松城堡','雪松'],'w-jamet-cote-rotie':['雅梅'],'w-louis-bernard-cotes-du-rhone':['路易贝尔纳'],'w-boscarelli-vino-nobile':['博斯卡雷利'],'w-mollydooker-boxer':['拳击手','左撇子'],'w-drouhin-clos-des-mouches':['Clos des Mouches'],'w-beaucastel':['博卡斯特尔'],'w-riscal-reserva':['瑞格尔']}
for i,e in extra.items():
    if i in names: names[i]|=set(e)
GEN=set('赤霞珠 黑皮诺 马尔贝克 佳美娜 梅洛 西拉 巴罗洛 雪松 珍藏 经典基安蒂 红混酿 阿玛罗尼 罗第丘 教皇新堡 桑娇维塞 蒙塔奇诺红 勃艮第黑皮诺 瓦坡里切拉 珍酿 马尔堡 自行车 庄园 罗讷河谷红 亚都 纳乌萨2 蒙特布查诺贵族酒 特级珍藏 128 阿根廷 红 杜奥红 欧法2 卡奥尔 伯恩一级园'.split())
n=0
cmpw=re.compile(r'便宜|贵|同价|一个价|差不多|一倍|几倍|加元|两倍|三倍|价')
for x in W:
    for path,s in strs(x['text'],'text'):
        if s.startswith('http') or path.startswith('text.src'): continue
        for i in ch:
            if i==x['id']: continue
            hit=[t for t in names[i] if t in s and t not in GEN]
            if hit and cmpw.search(s) and re.search('BC|加拿大|加元|那儿|价目',s):
                n+=1; print(x['id'][2:],'|',path,'|',s,'| 提到',i[2:],hit)
print(n)
print('--- alt 里拿来比价的')
for x in W:
    for k,a in enumerate(x['text'].get('alt') or []):
        if a[0] in ch and re.search('加元|便宜|贵|价|钱',a[1]): print(x['id'][2:],f'text.alt[{k}]',a, '| 本款BC', [(b,p['p'],p.get('v')) for b,_,p in ours.entries(x) if ours.isbc(p)][:3])

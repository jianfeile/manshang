import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
# 做四份成品。python3 -I zuo.py
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
from huan import HUAN
from wen import ZI,BIE
from s61 import get
from s65 import mk
from tj import one,real,got,mis,own,CN,NOTRED,ICE
from fen import D,used
from why import WHY,BUSHI,NABUZHUN,ZHU,CUNYI
from kw import KW
from s67 import hits,N
import glob,os,re
OUT=(_CAO + '/gong3/jia/')
NEI=(_CAO + '/hong/内容/nei/')
URL='https://catalogue.data.gov.bc.ca/dataset/bc-liquor-store-product-price-list-historical-prices'
live={}
for f in sorted(glob.glob(NEI+'w-*.json')):
    for x in json.load(open(f,encoding='utf8')): live[x['id']]=x; x['_f']=os.path.basename(f)
num=lambda v: int(v) if float(v)==int(v) else v
def row(s,extra=False):
    r=bysku[str(s)]
    return {'SKU':r['sku'],'PRODUCT_LONG_NAME':r['n'],'升':num(r['l']),'几瓶':r['q'],'酒精度':num(r['a']) if r['a'] is not None else None,'价':num(r['p']),'国家':CN.get(r['c'],r['c']),'第几行':r['i']}
def jia(p,v=None,ml_=None,k=None):
    o={'p':num(p),'c':'CAD'}
    if v: o['v']=v
    o.update(d='2026-09',s='加拿大 BC 省专卖',u=URL,tx=0)
    if ml_ and ml_!=750: o['ml']=ml_
    if k: o['k']=k
    return o
# ---------- ① 核 ----------
gai=[]; dui=[]; kinds=collections.Counter()
ent=[(x,b,k,p) for x in W for b,k,p in ours.entries(x) if ours.isbc(p)]
for x,b,k,p in ent:
    i=x['id'][2:]; key=(i,b,k); L=live[x['id']]
    lp=L['now'] if b=='now' else L['ps'][k]
    assert lp==p,(key,'活文件里不一样了')
    where='now' if b=='now' else f'ps[{k}]'
    if key in HUAN:
        S=HUAN[key]; r=bysku[str(S[0])]; assert ml(r)==p.get('ml',750) and r['q']==1 and r['red']
        n=dict(p); n['p']=num(r['p'])
        if i in ('boyd-cantenac','clinet'): kind='没有这个年份的行'; n['v']=r['v']
        elif abs(r['p']-p['p'])>.004: kind='价'
        else: kind='年份'
        note=''
        if kind=='年份': n['v']=r['v']
        if i=='whitehaven-pinot-noir': note='品名里写着 2018，我们一直只在备注里说，照旧不写 v'
        elif i=='black-hills-nota-bene':
            n.pop('v'); n['k']='价目上写着 2023'
            note='价没变，品名里的年份现在是 2023。这一页的葡萄比例、上市价、正文讲的都是 2022，所以只去掉 v、加备注，vin 留 2022（石伦黑皮诺那条就是这么写的）。要把 v 和 vin 都改成 2023 也行，那整页要重查'
        elif i=='boyd-cantenac': note='价目表里这家只有 2018、2022、2023，各 110，没有 2021，也没有 120 这个价。换成 2023 那行；不想换就删掉这一条'
        elif i=='clinet': note='价目表里这家只有 2018、2020、2022、2023，没有 2021。换成 2022 那行；不想换就删掉这一条（2020 是 220、2023 是 200）'
        elif i=='garzon-balasto': note='价没变，品名里写着 2020，补上年份'
        elif kind=='年份': note='价没变，品名里的年份换了'
        elif 'v' not in p and r['v']: note='品名里写着 %d'%r['v']
        elif p.get('v')!=r['v'] and i!='whitehaven-pinot-noir': raise SystemExit(('年份没交代',key))
        kinds[kind]+=1
        g={'id':x['id'],'酒':x['zh'],'原名':x['name'],'在哪儿':where,'错在':kind,'旧':p,'新':n,'依据':[row(s) for s in S],'vin':x.get('vin')}
        if note: g['说明']=note
        assert not (b=='now' and n.get('v') and n['v']!=x.get('vin')),key
        gai.append(g)
    else:
        S=[r for r in rows(x['id']) if ml(r)==p.get('ml',750) and r['q']==1 and r['red'] and abs(r['p']-p['p'])<.005 and r['v']==p.get('v')]
        if i=='stoneleigh-pinot-noir': S=[bysku['610857']]; assert S[0]['p']==p['p'] and '2018' in p['k']
        assert S,('没对上',key,p)
        d={'id':x['id'],'在哪儿':where,'p':p['p']}
        if p.get('v'): d['v']=p['v']
        if p.get('ml'): d['ml']=p['ml']
        d['SKU']=[r['sku'] for r in S]; d['PRODUCT_LONG_NAME']=S[0]['n']
        dui.append(d)
def wenzi(T):
    o=[]
    for t in T:
        s,n=mk(t); x=live['w-'+t[0]]; assert get(x,t[1])==s,(t[0],t[1])
        o.append({'id':'w-'+t[0],'酒':x['zh'],'在哪儿':t[1],'旧':s,'新':n,'依据':[f"{bysku[str(k)]['n']}｜{bysku[str(k)]['l']:g} 升｜{bysku[str(k)]['p']:g} 加元｜SKU {k}" for k in t[3]]})
    return o
zi,bie=wenzi(ZI),wenzi(BIE)
cun=[]
for a,t in CUNYI:
    x=ids['w-'+a]
    for b,k,p in ours.entries(x):
        if ours.isbc(p): cun.append({'id':x['id'],'酒':x['zh'],'原名':x['name'],'在哪儿':'now' if b=='now' else f'ps[{k}]','现在写的':p,'价目表':[row(r['sku']) for r in rows(x['id'])],'疑点':t})
tab=[]
for c in CN:
    A=[r for r in real if r['c']==c]; G=[r for r in A if r['b'] in own]; Q=[r for r in A if r['b'] not in own]
    f=lambda rs: len({r['b'] for r in rs})
    tab.append({'国家':CN[c],'一共几行':len(A),'收了几行':len(G),'没收几行':len(Q),'去掉年份算几种':f(A),'收了几种':f(G),'对应我们几款':len({own[r['b']] for r in G}),'没收几种':f(Q)})
tab.sort(key=lambda t:-t['一共几行'])
he={'说明':[
 '价目表：BC 省政府公开的酒类零售价，2026 年 9 月，加元，不含税，Open Government Licence – British Columbia。文件 '+os.path.basename(__import__('bc').P)+'。',
 '“要改”：每条带着完整的旧条目和新条目。位置可能会挪，替换时按旧条目的内容找，别只按 ps[几]。',
 '“依据”第一行是主行，后面是同一款、同一年份的别的 SKU。“第几行”从表头算 1。',
 '“自己这页的文字”：价改了，这一页里提到这个价的句子也得跟着改。“别的酒那页的文字”：别的页面拿 BC 的价来比，那些数也旧了。都给了整句的旧和新。',
 '旧价多半来自省里的查询接口，那边存的是更早的一版：有几行（比如克里奈 2021）只在旧版里有，几款 2023 年份只在新表里有。这是推的，没法证实。',
 '“对得上的”按价、年份、瓶子大小、一瓶装四样逐条比过；酒名是人眼对的。石伦黑皮诺品名里写着 2018，我们写在备注里，算对得上。',
 '“对得上但有疑点”是上面两堆里的，另外拎出来说，不重复计数。'],
 '数':{'我们的红酒':len(W),'写了BC价的酒':len({x['id'] for x,_,_,_ in ent}),'BC价条目':len(ent),'对得上的':len(dui),'要改的':len(gai),'要改的涉及几款':len({g['id'] for g in gai}),'其中价不对':kinds['价'],'其中只有年份不对':kinds['年份'],'其中没有这个年份的行':kinds['没有这个年份的行'],'要改的在now里':sum(g['在哪儿']=='now' for g in gai),'自己这页要改的句子':len(zi),'别的酒那页要改的句子':len(bie)},
 '四种错专门查过':{
  '1.5升当750毫升':'441 条逐条比过升数，没有错的。写了 ml 的 8 条（1.5 升 5 条、1 升 2 条、375 毫升 1 条）也都跟原行一样',
  '整箱当一瓶':'表上红酒 4200 行，19 行是三瓶、六瓶、九瓶一卖的，我们一行都没用到',
  '副牌当正牌':'用着的每一行，名字跟我们的英文名逐词比过，多出来的词都是产区、公司名和拼写，没有副牌。我们自己收的六款副牌（拉菲珍宝、小拉图、小木桐、玛歌红亭、侯伯王副牌、爱士图尔副牌）只认自己的行；La Chapelle de la Mission、Alter Ego、Petit Cheval、Le Serre Nuove、Massetino 这些没收的，都没混进来',
  '同名不同酒':'没有用错的。差点混的：力关有圣朱利安和波美侯两家；大德园隔壁的朗贝雷园，表上那瓶是 Taupenot-Merme 家的；Batailley 和 Haut-Batailley；Ferrande 和 de Ferrand；两个 Liger-Belair'},
 '要改':gai,'自己这页的文字':zi,'别的酒那页的文字':bie,'对得上但有疑点':cun,'对得上的':dui,
 '价目表里的红酒按国家':{'口径':'归在红酒类、0.75 升、一瓶装；去掉 5 行归错类的白葡萄酒。同一款不同年份、不同 SKU 各算一行；“几种”是把年份和 (REPACK) 去掉以后的名字数，同一座庄写法不同的没有合并','一共':{'行':len(real),'收了':len(got),'没收':len(mis),'种':sum(t['去掉年份算几种'] for t in tab),'收了种':sum(t['收了几种'] for t in tab),'对应我们几款':len({own[r['b']] for r in got}),'没收种':sum(t['没收几种'] for t in tab)},'表':tab}}
# ---------- ② 补 ----------
def bu(i,s,ba,shuo,where='ps',k=None,v='row'):
    x=live['w-'+i]; r=bysku[str(s)]; vv=r['v'] if v=='row' else v
    o={'id':x['id'],'酒':x['zh'],'原名':x['name'],'p':num(r['p']),'v':r['v'],'ml':ml(r),'原行名字':r['n'],'SKU':r['sku'],'把握':ba,'放哪儿':where,'条目':jia(r['p'],vv,ml(r),k),'依据':row(s),'现在ps几条':len(x.get('ps') or []),'说明':shuo}
    return o
wu=[bu('delas-saint-esprit',915470,'高','同一款，可年份是 2017，老了。这条现在已经在 ps[0] 里了（价、年份都对得上）。想让现价那格不空，就把它挪到 now、不写 v、备注“价目上写着 2017”，vin 留 2024；不想拿老年份充数，就照旧空着',where='now（已在 ps[0]）',k='价目上写着 2017',v=None)]
fang=[
 bu('durfort-vivens',450706,'高','表上把庄名拼成 DUFORT，少个 R；价、产区都对。表上另有 1982 年份 2000 加元（304553）'),
 bu('le-pin',258553,'高','同一款，2023 年份'),
 bu('faiveley-nuits-porets',488828,'高','名字顶到 60 个字被截断，只剩 DOMAINE FAIV；条形码 3351001 开头，跟表上别的法维莱酒一样。没标年份'),
 bu('rivera-il-falcone',883348,'高','没标年份'),
 bu('condello-predappio',7664,'高','2022 年份，度数 13.5 跟我们写的一样'),
 bu('don-melchor',350143,'高','没标年份。ps 已经满 4 条；里头温哥华 Marquis 那条含税 259.89，正好是这行加 15% 税，两条说的是一回事，放不放都行，要放就替掉它',k='没标年份'),
 bu('chandon-briailles-pernand',317625,'中','酒对得上，可表上有三行、三个价，都没标年份：105.99（59103）、109.99（489410）、135.99（317625）。条形码挨着的号看，135.99 这行多半是 2020 前后的，另两行更老。这是推的。要放就放这行，备注写明没标年份',k='没标年份'),
 bu('casanova-di-neri-tenuta-nuova',648964,'中','酒对得上，价拿不准是哪一年的：没标年份，比欧洲 2020、2021 年份（108、121 欧）都贵一截，尾数 .97 又像清货价。要放就备注没标年份',k='没标年份'),
 bu('jp-chenet',125173,'高，但是 3 升装','表上只有 3 升的，没有 750 毫升的。跟我们那几条单瓶价没法比，用处不大'),
]
nabu=[{'id':'w-'+a,'酒':live['w-'+a]['zh'],'原名':live['w-'+a]['name'],'p':num(bysku[str(s)]['p']),'v':bysku[str(s)]['v'],'ml':ml(bysku[str(s)]),'原行名字':bysku[str(s)]['n'],'SKU':str(s),'把握':'低，没有配','说明':t} for a,s,t in NABUZHUN]
bushi=[{'id':'w-'+a,'酒':live['w-'+a]['zh'],'原名':live['w-'+a]['name'],'像的行':[row(s) for s in S],'为什么不是':t} for a,S,t in BUSHI]
tong=[]
_new={(g['id'],g['在哪儿']):g['新'] for g in gai}
for x in W:
    E=[('now' if b=='now' else f'ps[{k}]',p) for b,k,p in ours.entries(x) if ours.isbc(p)]
    if not E: continue
    E=[(w_,_new.get((x['id'],w_),p)) for w_,p in E]; V=x.get('vin')
    S=[r for r in rows(x['id']) if r['q']==1 and r['red'] and ml(r)==750 and r['v'] and r['v']==V]
    if not S or V in {p.get('v') for _,p in E}: continue
    assert len({r['p'] for r in S})==1,x['id']
    tong.append({'id':x['id'],'酒':x['zh'],'vin':V,'现在写的':[{'在哪儿':w_,'p':p['p'],'v':p.get('v')} for w_,p in E],'同年份的价':num(S[0]['p']),'原行名字':S[0]['n'],'SKU':[r['sku'] for r in S],'条目':jia(S[0]['p'],V)})
sou=[]
for x in N:
    a=x['id'][2:]; H=hits(a); o={'id':x['id'],'酒':x['zh'],'原名':x['name'],'搜的词':KW[a],'全表命中几行':len(H)}
    if a=='delas-saint-esprit': o['结果']='找到了，见“没现价的”'
    elif not H: o['结果']='一行都没有'
    else: o['结果']='不是：'+WHY[a][0]; o['最像的行']=[f"{bysku[str(s)]['n']}｜{bysku[str(s)]['p']:g} 加元｜SKU {s}" for s in WHY[a][1]]
    sou.append(o)
bud={'说明':[
 '“条目”是照 规格-2 的写法拼好的，可以直接放进去。价目没写年份的，条目里也不写 v。',
 '“没现价的”只找到一款。别的 136 款在全表 8570 行里按酒庄名、酒名搜过，搜了什么词、撞上什么、为什么不是，都在“搜过的”里。',
 '“拿不准的”没有配价，要用得先找别处核实。',
 '“年份能换得更贴的”是顺手看到的，不算错：我们写的 BC 价是别的年份，表上其实有跟 vin 同一年份的行。想换就换，换了的话这一页提到 BC 价的句子也得跟着改，那些句子我没替你写。'],
 '数':{'没现价的':len(N),'年份能换得更贴的':len(tong),'找到的':len(wu),'有现价但不是BC的、能对上的':len(fang),'拿不准没配的':len(nabu),'看着像其实不是的':len(bushi)},
 '没现价的':wu,'放进ps的':fang,'拿不准的':nabu,'看着像其实不是的':bushi,'年份能换得更贴的':tong,'搜过的':sou}
# ---------- 度数 ----------
du={'要查':[],'别的年份':[],'多半是占位':[]}; nm={'占位':'多半是占位','要查':'要查','别的年份':'别的年份'}; cnt=collections.Counter()
for i,o in D.items():
    x=live[i]; assert x['abv']==ids[i]['abv']
    for g in ('要查','别的年份','占位'):
        l=[t for t in o if t[0]==g]
        if not l: continue
        z={'id':i,'酒':x['zh'],'原名':x['name'],'我们写的':x['abv'],'我们的年份':x.get('vin'),'价目表':[]}
        if g!='占位' and i[2:] in ZHU and not (g=='别的年份' and i[2:] in ('jaboulet-la-chapelle','grand-puy-lacoste')): z['说明']=ZHU[i[2:]]
        for _,r,d,same,u in sorted(l,key=lambda t:(t[1]['v'] or 0,t[1]['l'],t[1]['sku'])):
            q={'v':r['v'],'酒精度':num(r['a']),'差':num(d),'SKU':r['sku'],'PRODUCT_LONG_NAME':r['n']}
            if ml(r)!=750: q['ml']=ml(r)
            if u: q['我们用着这行的价']=True
            if same: q['同年份别的行写']=sorted({num(t['a']) for t in same})
            z['价目表'].append(q); cnt[nm[g]]+=1
        du[nm[g]].append(z)
order=['jaboulet-la-chapelle','leoville-las-cases','nineteen-crimes-cabernet','lindemans-bin-45','grand-puy-lacoste']
du['要查'].sort(key=lambda z:order.index(z['id'][2:]) if z['id'][2:] in order else 9)
dushu={'说明':[
 '价目表里能对上的 392 款，逐行比酒精度。我们写的是范围的，超出范围 1 度以上才算。',
 '这张表的度数靠不住：波尔多红酒约 2108 行，1681 行一律写 13，2020 年份另有 56 行写 12.5。波尔多里同一款、同一年份、同样大小、分了几个 SKU 的有 490 组，155 组自己就对不上，其中 154 组有一边写着 13。所以只当线索，别拿它当出处（哪儿查.md 也这么说）。',
 '“要查”：同一年份，或价目没标年份。“别的年份”：价目写的年份跟我们写的不是一年，差出来可能是真的。“多半是占位”：波尔多写 13，或 2020 年份写 12.5 的。',
 '另有一条不算差：罗德尼斯壮（w-rodney-strong-sonoma-cabernet）排在“别的年份”里，可我们自己的出处就没坐实，一起查。'],
 '数':{'酒':len(D),**{k+'几款':len(v) for k,v in du.items()},**{k+'几行':cnt[k] for k in du}},**du}
# ---------- 名录 ----------
KM={'304434':'礼盒装','392046':'加香料的奇纳托，17 度','5561':'甜的，康科德葡萄','16618':'甜的低度酒','369226':'低度','383938':'低度','642445':'低度','392845':'甜的','851691':'半甜','674333':'半甜'}
KM.update({k:v for k,v in ICE.items()})
KM2={str(s):'可能就是我们收的'+ids['w-'+a]['zh']+'，没把握' for a,s,t in NABUZHUN}
KM2.update({'363598':'多半是波美侯那家 Lagrange，不是圣朱利安的力关','385388':'酒精度写 10，不像真的','385396':'酒精度写 10，不像真的','385391':'酒精度写 10，不像真的'})
ml_=[]
rank={t['国家']:n for n,t in enumerate(tab)}
for r in sorted(mis,key=lambda r:(rank[CN[r['c']]],r['b'],r['v'] or 0,r['sku'])):
    o={'n':r['n'],'c':CN[r['c']],'p':num(r['p']),'l':num(r['l']),'a':num(r['a']) if r['a'] is not None else None,'sku':r['sku']}
    if r['v']: o['v']=r['v']
    if r['b']!=r['n']: o['m']=r['b']
    k=KM.get(r['sku']) or KM2.get(r['sku'])
    z=re.search(r'\b(\d\d/\d\d)$',r['n'].strip())
    if z: k='名字末尾写着 %s，年份说不准'%z[1]
    if r['cut']: k='年份被截断，只剩 '+r['cut']
    if k: o['k']=k
    ml_.append(o)
def w(name,o,lines=False):
    p=OUT+name
    d=lambda z: json.dumps(z,ensure_ascii=False,separators=(',',':'))
    L=lambda l: '[\n'+',\n'.join(d(z) for z in l)+'\n]' if l else '[]'
    def V(v,deep=0):
        if isinstance(v,list): return L(v)
        if isinstance(v,dict) and not deep and any(isinstance(z,(list,dict)) for z in v.values()): return '{\n'+',\n'.join(d(k)+':'+V(z,1) for k,z in v.items())+'\n}'
        return d(v)
    t=(L(o) if lines else '{\n'+',\n'.join(d(k)+':'+V(v) for k,v in o.items())+'\n}')+'\n'
    open(p,'w',encoding='utf8').write(t); print(name,os.path.getsize(p),'字节')
if __name__=='__main__':
    w('bc-he.json',he); w('bc-bu.json',bud); w('bc-dushu.json',dushu); w('bc-minglu.json',ml_,True)
    print(json.dumps(he['数'],ensure_ascii=False)); print(json.dumps(bud['数'],ensure_ascii=False)); print(json.dumps(dushu['数'],ensure_ascii=False)); print('名录',len(ml_)); print(json.dumps(he['价目表里的红酒按国家']['一共'],ensure_ascii=False))

import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
import re
NOTRED={'327797':'白','376231':'白','442970':'白','447894':'白','157722':'白'}   # 归在红酒里、其实是白的（750 毫升）
ICE={'275806':'冰酒'}
CN={'FRANCE':'法国','ITALY':'意大利','CANADA':'加拿大','UNITED STATES OF AMERICA':'美国','AUSTRALIA':'澳大利亚','CHILE':'智利','SPAIN':'西班牙','ARGENTINA':'阿根廷','PORTUGAL':'葡萄牙','SOUTH AFRICA':'南非','NEW ZEALAND':'新西兰','ISRAEL':'以色列','CHINA':'中国','GEORGIA':'格鲁吉亚','GERMANY':'德国','GREECE':'希腊','URUGUAY':'乌拉圭','CROATIA':'克罗地亚','MOROCCO':'摩洛哥','ROMANIA':'罗马尼亚','LEBANON':'黎巴嫩','MONTENEGRO':'黑山'}
own={}                                    # base -> 我们的 id
for i,bs in M.items():
    for b in bs: own[b]=i
one=[r for r in red if ml(r)==750 and r['q']==1]
real=[r for r in one if r['sku'] not in NOTRED]
got=[r for r in real if r['b'] in own]; mis=[r for r in real if r['b'] not in own]
if __name__=='__main__':
    print('红酒类',len(red),'0.75L',len([r for r in red if ml(r)==750]),'一瓶750',len(one),'去掉归错的',len(real),'收了的行',len(got),'没收的行',len(mis))
    ourw={own[r['b']] for r in got}; print('我们的酒里在价目表上有750一瓶装的',len(ourw),'映射总数',len(M),'只有别的瓶子大小的',sorted(set(M)-ourw))
    def nm(rs): return len({(r['c'],r['b']) for r in rs})
    tab=[]
    for c in CN:
        A=[r for r in real if r['c']==c]; G=[r for r in A if r['b'] in own]; N=[r for r in A if r['b'] not in own]
        tab.append((CN[c],len(A),len(G),len(N),nm(A),nm(G),len({own[r['b']] for r in G}),nm(N)))
    tab.sort(key=lambda t:-t[1])
    print('国家 | 行:全 收 没收 | 名字:全 收 (我们几款) 没收')
    for t in tab: print(t)
    print('合计',[sum(t[k] for t in tab) for k in range(1,8)], '不在表里的国家',{r['c'] for r in red}-set(CN))
    print('--- 小国家的行')
    for r in real:
        if r['c'] in ('ISRAEL','CHINA','GEORGIA','GERMANY','GREECE','URUGUAY','CROATIA','MOROCCO','ROMANIA','LEBANON','MONTENEGRO','NEW ZEALAND'): print('  ',CN[r['c']],show(r),'|',own.get(r['b'],'没收'))
    # 国家跟我们收的产区对不对
    PF={'fr':'FRANCE','it':'ITALY','ca':'CANADA','us':'UNITED STATES OF AMERICA','au':'AUSTRALIA','cl':'CHILE','es':'SPAIN','ar':'ARGENTINA','pt':'PORTUGAL','za':'SOUTH AFRICA','nz':'NEW ZEALAND','il':'ISRAEL','cn':'CHINA','ge':'GEORGIA','de':'GERMANY','gr':'GREECE','uy':'URUGUAY','hr':'CROATIA','ma':'MOROCCO','ro':'ROMANIA','lb':'LEBANON','me':'MONTENEGRO'}
    for i in M:
        cs={r['c'] for r in rows(i)}; pf=ids[i]['reg'].split('-')[0]
        if cs!={PF.get(pf)}: print('国家对不上',i,ids[i]['reg'],cs,[show(r) for r in rows(i)][:3])

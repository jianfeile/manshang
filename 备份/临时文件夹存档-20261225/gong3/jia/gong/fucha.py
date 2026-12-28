import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
# 独立复查：不用前面写的任何模块，直接拿原始 CSV、活的 nei 和四份成品对
import csv,json,glob,re,collections
S=(_CAO + '/')
OUT=S+'gong3/jia/'
rows={}; n=1
with open(S+'xia/bc/bc_liquor_store_product_price_list_september_2026.csv',encoding='utf-8-sig',newline='') as f:
    rd=csv.DictReader(f); cols=rd.fieldnames
    skucol=[c for c in cols if 'SKU' in c.upper()][0]
    for r in rd:
        n+=1; r['_i']=rd.line_num; rows[r[skucol].strip()]=r
print('CSV 行',len(rows),'列',cols)
CL={}
for f in glob.glob(S+'hong/内容/nei/w-*.json'):
    for x in json.load(open(f,encoding='utf8')): CL[x['id']]=x
print('活的 nei 款数',len(CL))
F=float
def fine(r): return F(r['PRODUCT_LITRES_PER_CONTAINER']),int(F(r['PRD_CONTAINER_PER_SELL_UNIT'])),F(r['PRODUCT_PRICE']),F(r['PRODUCT_ALCOHOL_PERCENT'] or 0)
bad=[]
def chk(c,*m):
    if not c: bad.append(m)
def crow(q,tag):
    r=rows.get(q['SKU']); chk(r,tag,'SKU 不在',q['SKU'])
    if not r: return None
    l,u,p,a=fine(r)
    chk(r['PRODUCT_LONG_NAME'].strip()==q['PRODUCT_LONG_NAME'].strip(),tag,'名字不同',r['PRODUCT_LONG_NAME'],q['PRODUCT_LONG_NAME'])
    chk(abs(l-q['升'])<1e-9 and u==q['几瓶'] and abs(p-q['价'])<1e-9 and abs(a-(q['酒精度'] or 0))<1e-9,tag,'数不同',q,(l,u,p,a))
    chk(r['_i']==q['第几行'],tag,'行号不同',r['_i'],q['第几行'])
    return r
YR=re.compile(r'(?<!\d)(19[5-9]\d|20[0-2]\d)(?!\d)')
def years(nm): return [int(y) for y in YR.findall(nm)]
he=json.load(open(OUT+'bc-he.json',encoding='utf8')); bu=json.load(open(OUT+'bc-bu.json',encoding='utf8')); du=json.load(open(OUT+'bc-dushu.json',encoding='utf8')); ming=json.load(open(OUT+'bc-minglu.json',encoding='utf8'))
def at(x,where):
    if where=='now': return x['now']
    m=re.fullmatch(r'ps\[(\d+)\]',where); return x['ps'][int(m[1])]
def path(o,p):
    for k in re.findall(r'[^.\[\]]+',p): o=o[int(k)] if isinstance(o,list) else o[k]
    return o
# 要改
seen=set()
for g in he['要改']:
    t=('改',g['id'],g['在哪儿']); chk(t not in seen,t,'重复'); seen.add(t)
    x=CL[g['id']]; chk(at(x,g['在哪儿'])==g['旧'],t,'旧条目跟活文件不同'); chk(g['旧']!=g['新'],t,'新旧一样')
    chk(set(g['新'])<= {'p','c','v','d','s','u','tx','ml','k'},t,'多出字段',g['新'])
    r0=None
    for q in g['依据']:
        r=crow(q,t); r0=r0 or r
        chk(r['ITEM_CLASS_NAME']!='' and q['几瓶']==1,t,'不是单瓶')
        chk(round(q['升']*1000)==g['新'].get('ml',750),t,'瓶子大小',q['升'],g['新'])
        chk(abs(q['价']-g['新']['p'])<1e-9,t,'价不是这行的',q['价'],g['新']['p'])
    y=years(r0['PRODUCT_LONG_NAME']); v=g['新'].get('v')
    if v: chk(v in y or str(v)[2:]==r0['PRODUCT_LONG_NAME'].strip()[-2:],t,'年份不在名字里',v,r0['PRODUCT_LONG_NAME'])
    elif y: chk(str(y[-1]) in g['新'].get('k',''),t,'名字里有年份、条目没说',r0['PRODUCT_LONG_NAME'],g['新'])
    if g['在哪儿']=='now' and v: chk(v==x.get('vin'),t,'now.v 跟 vin 不同')
# 对得上的
for d in he['对得上的']:
    t=('对',d['id'],d['在哪儿']); chk(t[1:] not in {s[1:] for s in seen if s[0]=='改'},t,'两边都有')
    e=at(CL[d['id']],d['在哪儿']); chk(e['p']==d['p'] and e.get('v')==d.get('v') and e.get('ml')==d.get('ml'),t,'跟活文件不同',e)
    for s in d['SKU']:
        r=rows[s]; l,u,p,a=fine(r)
        chk(u==1 and abs(p-d['p'])<1e-9 and round(l*1000)==d.get('ml',750),t,'跟原行不同',r['PRODUCT_LONG_NAME'],l,u,p)
        y=years(r['PRODUCT_LONG_NAME'])
        if d.get('v'): chk(d['v'] in y or re.search(r"(?<!\d)%s$"%str(d['v'])[2:],r['PRODUCT_LONG_NAME'].strip()),t,'年份',d['v'],r['PRODUCT_LONG_NAME'])
        elif y: chk(str(y[-1]) in e.get('k',''),t,'名字里有年份、条目没说',r['PRODUCT_LONG_NAME'],e)
allbc=[(i,w) for i,x in CL.items() for w,p in ([('now',x.get('now'))]+[(f'ps[{k}]',p) for k,p in enumerate(x.get('ps') or [])]) if p and 'BC' in p['s'] and '加拿大' in p['s']]
have={(g['id'],g['在哪儿']) for g in he['要改']}|{(d['id'],d['在哪儿']) for d in he['对得上的']}
chk(set(allbc)==have,'覆盖','漏',set(allbc)-have,'多',have-set(allbc))
print('BC 条目',len(allbc),'覆盖',len(have))
# 文字
num=re.compile(r'\d+(?:\.\d+)?')
def words(L,name):
    for w in L:
        t=(name,w['id'],w['在哪儿']); chk(path(CL[w['id']],w['在哪儿'])==w['旧'],t,'旧句跟活文件不同'); chk(w['旧']!=w['新'],t,'没变')
        ps=set()
        for b in w['依据']:
            m=re.search(r'SKU (\d+)$',b); r=rows[m[1]]; l,u,p,a=fine(r); ps.add(p); chk(r['PRODUCT_LONG_NAME'].strip() in b and u==1,t,'依据',b)
        o,nn=num.findall(w['旧']),num.findall(w['新'])
        new=[z for z in nn if z not in o]
        for z in new:
            ok=any(abs(F(z)-p)<.006 or abs(F(z)-round(p))<.006 or abs(F(z)-int(p))<.006 for p in ps) or (len(z)==4 and any(z in b or z[2:] in b for b in w['依据']))
            if not ok: print('  人看',t,z,'|',w['新'],'|',w['依据'])
words(he['自己这页的文字'],'自己'); words(he['别的酒那页的文字'],'别的')
pp=[(w['id'],w['在哪儿']) for w in he['自己这页的文字']+he['别的酒那页的文字']]; chk(len(pp)==len(set(pp)),'同一处写了两遍',[k for k,c in collections.Counter(pp).items() if c>1])
for c in he['对得上但有疑点']:
    chk(at(CL[c['id']],c['在哪儿'])==c['现在写的'],'疑点',c['id'])
    for q in c['价目表']: crow(q,('疑点',c['id']))
# 补
for part in ('没现价的','放进ps的'):
    for b in bu[part]:
        t=(part,b['id']); r=crow(b['依据'],t); l,u,p,a=fine(r); e=b['条目']
        chk(u==1 and abs(p-b['p'])<1e-9 and abs(p-e['p'])<1e-9 and round(l*1000)==b['ml']==e.get('ml',750),t,'数',b)
        chk(b['原行名字'].strip()==r['PRODUCT_LONG_NAME'].strip() and b['SKU']==b['依据']['SKU'],t,'名')
        y=years(r['PRODUCT_LONG_NAME']); chk((b['v'] in y) if b['v'] else not y,t,'年份',b['v'],y)
        chk('Red' in r['ITEM_CLASS_NAME'] or 'Red' in json.dumps(r),t,'不是红的')
        x=CL[b['id']]; chk(('now' not in x or not x['now']) if part=='没现价的' else bool(x.get('now')),t,'有没有现价'); chk(len(x.get('ps') or [])==b['现在ps几条'],t,'ps 条数')
        print('  ',part,b['id'],b['原名'],'|',r['PRODUCT_LONG_NAME'],p,l,u,'|',b['把握'],'| ps',b['现在ps几条'])
for b in bu['拿不准的']:
    r=rows[b['SKU']]; l,u,p,a=fine(r); chk(r['PRODUCT_LONG_NAME'].strip()==b['原行名字'].strip() and p==b['p'] and round(l*1000)==b['ml'] and u==1,'拿不准',b['id'])
for b in bu['看着像其实不是的']:
    for q in b['像的行']: crow(q,('不是',b['id']))
none=[i for i,x in CL.items() if not x.get('now')]; chk(set(none)=={s['id'] for s in bu['搜过的']},'搜过的没盖全'); print('没现价',len(none))
# 度数
for g in ('要查','别的年份','多半是占位'):
    for z in du[g]:
        chk(CL[z['id']]['abv']==z['我们写的'] and CL[z['id']].get('vin')==z['我们的年份'],'度数',z['id'])
        nn=[F(q) for q in num.findall(str(z['我们写的']))]
        for q in z['价目表']:
            r=rows[q['SKU']]; l,u,p,a=fine(r); d=a-max(nn) if a>max(nn) else a-min(nn) if a<min(nn) else 0
            chk(a==q['酒精度'] and r['PRODUCT_LONG_NAME']==q['PRODUCT_LONG_NAME'] and abs(abs(d)-abs(q['差']))<1e-6 and abs(d)>=1-1e-9,'度数',z['id'],q,d)
# 名录
ours=set()
for m in ming:
    r=rows[m['sku']]; l,u,p,a=fine(r)
    chk(m['n']==r['PRODUCT_LONG_NAME'].strip() or m['n']==r['PRODUCT_LONG_NAME'],'名录名字',m)
    chk(l==.75==m['l'] and u==1 and p==m['p'] and a==(m['a'] or 0),'名录数',m,(l,u,p,a))
    y=years(m['n']);
    if 'v' in m: chk(m['v'] in y or str(m['v'])[2:] in m['n'],'名录年份',m)
    elif y: print('  名录：名字里像有年份没拆',m)
sk=[m['sku'] for m in ming]; chk(len(sk)==len(set(sk)),'名录重复')
usedsku={s for d in he['对得上的'] for s in d['SKU']}|{q['SKU'] for g in he['要改'] for q in g['依据']}|{b['SKU'] for b in bu['放进ps的']}
print('名录里又被我们用着的',set(sk)&usedsku)
print('毛病',len(bad)); [print('  ',b) for b in bad[:40]]

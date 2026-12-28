import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import csv,re,unicodedata
P=(_CAO + '/xia/bc/bc_liquor_store_product_price_list_september_2026.csv')
def load():
    R=[]
    t=open(P,encoding='utf-8-sig',newline='').read()
    for i,r in enumerate(csv.DictReader(t.splitlines())):
        d=dict(n=r['PRODUCT_LONG_NAME'],l=float(r['PRODUCT_LITRES_PER_CONTAINER'] or 0),q=int(float(r['PRD_CONTAINER_PER_SELL_UNIT'] or 0)),
            a=(float(r['PRODUCT_ALCOHOL_PERCENT']) if r['PRODUCT_ALCOHOL_PERCENT'] not in ('','NA') else None),
            p=float(r['PRODUCT_PRICE'] or 0),c=r['PRODUCT_COUNTRY_ORIGIN_NAME'],k=r['ITEM_CLASS_NAME'],sub=r['ITEM_SUBCATEGORY_NAME'],cat=r['ITEM_CATEGORY_NAME'],
            sku=r['PRODUCT_SKU_NO'],upc=r['PRODUCT_BASE_UPC_NO'],sw=r['SWEETNESS_CODE'],i=i+2)
        R.append(d)
    return R
YR=re.compile(r'(?<![\d.])(19[4-9]\d|20[0-2]\d)(?![\d.])')
def year(n):
    m=YR.findall(n)
    return m
# ---- 名字拆开：去掉 (REPACK)，拆年份 ----
# 手工认定的两位数年份（名字顶到 60 个字被截、或明写两位）的 SKU -> 年份；其余末尾数字是酒名的一部分
Y2={'250654':2009,'570556':2009,'676510':2010,'843607':2010,'144270':2013,'690750':2015,'23540':2016,'47957':2016,'367037':2017,'606624':2017,'480120':2017,'660217':2017,
 '95451':2018,'421347':2018,'881979':2018,'226944':2018,'461707':2018,'319991':2018,'173258':2018,'131078':2019,'140830':2019,
 '25145':2021,'410324':2021,'512517':2021,'319046':2022,'38246':2022,'495595':2022,'24455':2024}
# 末尾被截断、只剩半个年份的（年份认不出）
YCUT={'120986':'2','332922':'2','251066':'20','439573':'20','76185':'20','337238':'20','144136':'20','165636':'20','352740':'20','76935':'20','82175':'201','196306':'201','651679':'201','555862':'202'}
def split(r):
    n=re.sub(r'^\W*REPACK\W*\s*','',r['n']).strip()
    v=None; cut=None
    m=YR.findall(n)
    if m:
        v=int(m[-1]); b=YR.sub(' ',n)
    elif r['sku'] in Y2:
        v=Y2[r['sku']]; b=re.sub(r"\s*'?\d\d\s*$",'',n)
    elif r['sku'] in YCUT:
        cut=YCUT[r['sku']]; b=re.sub(r"\s*\d{1,3}\s*$",'',n)
    else: b=n
    b=re.sub(r'\(\s*\)','',b); b=re.sub(r'\s+',' ',b).strip(' -')
    return b,v,cut

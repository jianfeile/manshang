import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import csv,collections
P=(_CAO + '/xia/bc/bc_liquor_store_product_price_list_september_2026.csv')
raw=open(P,'rb').read()
print(raw[:4], b'\r\n' in raw, )
for enc in ('utf-8-sig','cp1252','latin-1'):
    try:
        t=raw.decode(enc); print('ok',enc); break
    except Exception as e: print(enc,e)
R=list(csv.DictReader(t.splitlines()))
print(len(R), R[0].keys())
print(collections.Counter(r['ITEM_CATEGORY_NAME'] for r in R))
c=collections.Counter((r['ITEM_SUBCATEGORY_NAME'],r['ITEM_CLASS_NAME']) for r in R if r['ITEM_CATEGORY_NAME']=='Wine')
for k,v in sorted(c.items()): print(v,k)
print('dup sku', len(R)-len(set(r['PRODUCT_SKU_NO'] for r in R)))
nonascii=[r['PRODUCT_LONG_NAME'] for r in R if any(ord(ch)>127 for ch in r['PRODUCT_LONG_NAME'])]
print('nonascii',len(nonascii),nonascii[:20])

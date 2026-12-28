import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../../..'))
import sys
from PIL import Image
pre, out, ids = sys.argv[1], sys.argv[2], sys.argv[3].split(','); R=(_BAO + '/bot/dev/out/'); box=(0,84,772,530) if '1180' in pre else (0,56,386,492)
if len(sys.argv)>4: box=tuple(map(int,sys.argv[4].split(',')))
L=[Image.open(f'{R}{pre}-{i}.jpg').crop(box) for i in ids]; w,h=L[0].size; n=2 if w>500 else 4; m=Image.new('RGB',(w*n+8*(n-1),(h+8)*((len(L)+n-1)//n)),'#333')
for i,x in enumerate(L): m.paste(x,((i%n)*(w+8),(i//n)*(h+8)))
m.save(out,quality=88)

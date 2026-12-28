import sys
from PIL import Image
src,dst,x,y,w,h,k=sys.argv[1:8]; x,y,w,h=[int(v) for v in (x,y,w,h)]
im=Image.open(src).crop((x,y,x+w,y+h)); k=float(k); im.resize((int(w*k),int(h*k)),Image.LANCZOS).save(dst,quality=92)

import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../../../..'))
# 改稿子：python3 gai.py <改的.txt>   每行 钥匙|新译文，自己找到在哪一份里换掉
import re,sys,glob
fs=sorted(glob.glob((_CAO + '/gong3/yu/out/en/_gao-jiu/[123]-*.txt'))); T={f:open(f,encoding='utf8').read() for f in fs}; n=0
for line in open(sys.argv[1],encoding='utf8'):
    line=line.rstrip('\n')
    if not line.strip() or line.startswith('#'): continue
    k=line.split('|',1)[0]; hit=0
    for f in fs:
        t,c=re.subn('(?m)^'+re.escape(k)+r'\|.*$',lambda m:line,T[f])
        if c: T[f]=t; hit+=c
    n+=hit
    if hit!=1: print('没对上',k,hit)
for f in fs: open(f,'w',encoding='utf8').write(T[f])
print('改了',n)

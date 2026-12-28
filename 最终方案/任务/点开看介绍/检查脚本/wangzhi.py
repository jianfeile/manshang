# 正文里每个出处网址，都要在“资料”里出现过（也就是查资料的人真打开过）。跑法：python3 检查脚本/wangzhi.py
import re,glob,os
H=os.path.dirname(os.path.abspath(__file__))+'/../'
j=''.join(open(f).read() for f in glob.glob(H+'资料/*.txt'))
norm=lambda u:re.sub(r'^https?://(www\.)?','',u).rstrip('/')
has=lambda u:norm(u) in j.replace('www.','')
bad=0; n=0
for f in sorted(glob.glob(H+'about/*.js')):
    for name,u in re.findall(r"\['([^']+)', '(https?://[^']+)'\]",open(f).read()):
        n+=1
        if not has(u): bad+=1; print(os.path.basename(f),name,u)
print(f'一共 {n} 条，资料里没有的 {bad} 条')

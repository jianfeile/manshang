import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
# 不写数字、但在比价钱的话：把价改了的 58 款酒的中文名关键词，到全部文字里找（alt 已单独看过）
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
from huan import HUAN
import re
KEY='''木桐嘉棣|路易亚都|杜鲁安|博卡斯特尔|瑞格尔|黄尾|红魔鬼|欧法|阿根廷马尔贝克|捕狼器|巧克力板|贝卡塔纳|卡门萨克|西航|奥莉薇|克里奈|歌丽雅|佩拉图|帝国|慕佳|布塔利|路易贝尔纳|雅梅|老农庄|雪松|普鲁诺托|阿莱格里尼|尼波扎诺|阿玛|玛奇堡|阿特西诺|博斯卡雷利|柯诺苏|蕾妲|1865|尼古拉斯|阿拉莫斯|风之语|路易吉|朱卡迪|A 系列|巴拉斯托|黑猫|宝娜|百祺|怀特黑文|石伦|左撇子|拳击手|宝拉|星辰|利达民|Bin 45|Bin 128|格朗瓦斯科|小鹦鹉|帕斯夸尔|比安奇|艾尔莎|奥酷乐|诺塔贝内|黑山'''
def strs(o,p=''):
    if isinstance(o,str): yield p,o
    elif isinstance(o,dict):
        for k,v in o.items():
            if k!='_f': yield from strs(v,p+('.' if p else '')+k)
    elif isinstance(o,list):
        for i,v in enumerate(o): yield from strs(v,f'{p}[{i}]')
n=0
for x in W:
    for p,s in strs(x):
        if s.startswith('http') or p.startswith('text.alt') or p in('zh','name','maker','id'): continue
        if re.search(KEY,s) and re.search(r'价|贵|便宜|省钱|划算|块钱|加元',s) and not re.search(r'加元',s):
            n+=1; print(x['id'][2:],p,'|',s)
print(n)

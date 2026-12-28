# P3.2 先写进了网站、“点开看介绍”还没写进去的时候，介绍页的装配脚本有三处会对不上，zuo.py 会停在“点一下”那一句。
# 这个脚本把那三处换成 P3.2 以后的写法，再把 P3.2 要给介绍页改的三处一起带上。2026-12-25 方案会话写的，在草稿目录里两种先后都装配过：出来的 app.js 一字不差。
# 先跑过 P2-改法/介绍页跟着改.py 和 点开看介绍/补格式/补格式.py，再跑这个。介绍页要是比 P3.2 先写进网站，就用不着它（改.mjs 自己认得）。
# 用法（在交接包根目录跑）：
#   python3 最终方案/任务/P3-改法/介绍页跟着改.py --试          只看对不对得上，不改文件
#   python3 最终方案/任务/P3-改法/介绍页跟着改.py               改 最终方案/任务/点开看介绍/ 里的 zuo.py、app-kpage.js
#   python3 最终方案/任务/P3-改法/介绍页跟着改.py <目录>        改别处的一份拷贝
# 每处原文必须正好出现一次；有一处对不上，就一个文件都不写。
import os, sys
root = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '点开看介绍'))
a = [x for x in sys.argv[1:] if x != '--试']
D, dry = (a[0] if a else root), '--试' in sys.argv
E = [
    # 点一下格子：看介绍，除非把小开关拨回去
    ('zuo.py', '''("tab === 'B' ? flip(b.dataset.id, b) : peekAt(+b.dataset.n); };","tab === 'B' && tapOwn ? flip(b.dataset.id, b) : peekAt(+b.dataset.n); };"),''',
               '''("c.tap === 'flip' ? flip(b.dataset.id, b) : peekAt(+b.dataset.n); };","c.tap === 'flip' && tapOwn ? flip(b.dataset.id, b) : peekAt(+b.dataset.n); };"),'''),
    # 按 Shift + 回车
    ('zuo.py', '''("if (b && e.key === 'Enter' && e.shiftKey && tab === 'B' && !dead) { e.preventDefault(); peekAt(+b.dataset.n); }","if (b && e.key === 'Enter' && e.shiftKey && tab === 'B' && !dead) {''',
               '''("if (b && e.key === 'Enter' && e.shiftKey && col(tab).hold && !dead) { e.preventDefault(); peekAt(+b.dataset.n); }","if (b && e.key === 'Enter' && e.shiftKey && col(tab).hold && !dead) {'''),
    # 换页签那一句：补格式以后本来就什么都没改，不用再找它
    ('zuo.py', '''("$('for' + k).hidden = v !== k; } list();","$('for' + k).hidden = v !== k; } list();"),\n''', ''),
    # 新栏目的格子自带卡片，不当原料看
    ('zuo.py', "pk.classList.toggle('long', !!it.g);", "pk.classList.toggle('long', !!(it.card ? d.more : it.g));"),
    ('app-kpage.js', "sipOff(); dotOff(); const g = it.g, stay =", "sipOff(); dotOff(); const g = it.card ? null : it.g, stay ="),
    ('app-kpage.js', "if (!g) { $('kMore').innerHTML = ''; return; }", "if (!g) { $('kMore').innerHTML = it.card && it.card().more || ''; kRoll.scrollTop = 0; return; }"),
]
S, bad = {}, 0
for f, o, n in E:
    if f not in S: S[f] = open(os.path.join(D, f), encoding='utf-8').read()
    c = S[f].count(o)
    if c != 1:
        bad += 1; print(f'{f}：{"已经改过了" if n and S[f].count(n) == 1 else f"原文出现 {c} 次"}　{o[:70].strip()}'); continue
    S[f] = S[f].replace(o, n)
if bad: print('有对不上的，一个文件都没写（先跑过 P2-改法/介绍页跟着改.py 和 补格式.py 没有？）'); sys.exit(1)
if not dry:
    for f, s in S.items(): open(os.path.join(D, f), 'w', encoding='utf-8').write(s)
print(f'{len(E)} 处都对上了' + ('（只试，没写）' if dry else '，写好了 ' + '、'.join(S)))

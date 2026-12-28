# P2.18 写进网站以后，“点开看介绍”的装配脚本要跟着改这几处，不然 zuo.py 会停在“家里有”那一句。
# 顺手并进去两条：B6（在触控板上捏，放大得了页面）、I1（苹果手机按住瓶子会选中字、冒出“拷贝”）。2026-12-25 方案会话写的，在副本里装配、跑过。
# 用法（在交接包根目录跑）：
#   python3 最终方案/任务/P2-改法/介绍页跟着改.py --试          只看对不对得上，不改文件
#   python3 最终方案/任务/P2-改法/介绍页跟着改.py               改 最终方案/任务/点开看介绍/ 里的三个文件
#   python3 最终方案/任务/P2-改法/介绍页跟着改.py <目录>        改别处的一份拷贝
# 每处原文必须正好出现一次；有一处对不上，就一个文件都不写。
import os, sys
root = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '点开看介绍'))
a = [x for x in sys.argv[1:] if x != '--试']
D, dry = (a[0] if a else root), '--试' in sys.argv
SAVE = "{ const o = new Set(arr('own')); own.has(id) ? o.add(id) : o.delete(id); store.set('own', [...o]); }"
E = [
    # C5 两个标签页同时点“家里有”，不再互相盖掉。网站里那句换了写法，这里的原文跟着换
    ('zuo.py', """("own.has(id) ? own.delete(id) : own.add(id); store.set('own', [...own]); SND.unlock();","ownFlip(id); SND.unlock();"),""",
               """("own.has(id) ? own.delete(id) : own.add(id); """ + SAVE + """ SND.unlock();","ownFlip(id); SND.unlock();"),"""),
    ('app-kpage.js', "own.has(id) ? own.delete(id) : own.add(id); store.set('own', [...own]); kOwn(id); }",
                     "own.has(id) ? own.delete(id) : own.add(id); " + SAVE + " kOwn(id); }"),
    # B6 触控板上捏一下（浏览器当成“按着 Ctrl 滚轮”），不拦它
    ('zuo.py', "if (e.target.closest('#kInfo')) return; e.preventDefault(); if (kLong() && !e.ctrlKey) kRoll",
               "if (e.ctrlKey || e.target.closest('#kInfo')) return; e.preventDefault(); if (kLong()) kRoll"),
    # I1 按住打开介绍的时候，手指还没松，先不让选字；一松手就能选
    ('zuo.py', "buzz(12); tapOwn ? peekAt(+b.dataset.n) : flip(b.dataset.id, b); };\"),",
               "buzz(12); if (!tapOwn) return flip(b.dataset.id, b); pk.classList.add('press'); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => pk.classList.remove('press'), { once: true }); peekAt(+b.dataset.n); };\"),"),
    ('about.css', ".kEn{display:flex;align-items:baseline;gap:2px 18px;flex-wrap:wrap;justify-content:inherit}",
                  "#pk.press{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}\n.kEn{display:flex;align-items:baseline;gap:2px 18px;flex-wrap:wrap;justify-content:inherit}"),
]
S, bad = {}, 0
for f, o, n in E:
    if f not in S: S[f] = open(os.path.join(D, f), encoding='utf-8').read()
    c = S[f].count(o)
    if c != 1:
        bad += 1; print(f'{f}：{"已经改过了" if S[f].count(n) == 1 else f"原文出现 {c} 次"}　{o[:60]}'); continue
    S[f] = S[f].replace(o, n)
if bad: print('有对不上的，一个文件都没写'); sys.exit(1)
if not dry:
    for f, s in S.items(): open(os.path.join(D, f), 'w', encoding='utf-8').write(s)
print(f'{len(E)} 处都对上了' + ('（只试，没写）' if dry else '，写好了 ' + '、'.join(S)))

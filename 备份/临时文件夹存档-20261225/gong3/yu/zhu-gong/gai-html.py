import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
# yc 的 index.html → src/index.html：字都不动，加 data-y（外文整段换）、换语言的开关、页脚一行、yu.js
import sys, io
Y = (_CAO + '/gong3/yu/')
s = io.open((_BAO + '/bot/dev/out/yc/index.html'), encoding='utf8').read()
bad = 0
def rep(a, b, n=1):
    global s, bad
    c = s.count(a)
    if c != n:
        print('!! 出现 %d 次，该是 %d 次：%s' % (c, n, a[:150])); bad += 1; return
    s = s.replace(a, b)

# 上次选的是法文、英文，就直接过去。这一小段只留在中文页（data-zh，ye.mjs 认得）
rep('<meta charset="utf-8">\n', '''<meta charset="utf-8">
<script data-zh>try{var l=localStorage.getItem("ms.lang");if(l=="fr"||l=="en")location.replace(l+".html"+location.search+location.hash)}catch(e){}</script>
''')

# 页头：外文宽屏用长的，窄屏用短的
two = lambda a, b, n: f'<span class=xl>{a}</span><span class=xs>{b}</span>¦页头的按钮：宽屏用头一个，手机上用第二个，第二个{n}个字母以内'
rep('<button id="goMas" type="button">大师</button>', f'<button id="goMas" type="button" data-y="{two("大师", "大师", "八")}">大师</button>')
rep('<button id="goFree" type="button">自由调</button>', f'<button id="goFree" type="button" data-y="{two("自由调", "自由调", "六")}">自由调</button>')
rep('<button id="goCab" type="button"><span class="xl">我的</span>酒柜</button>', f'<button id="goCab" type="button" data-y="{two("我的酒柜", "酒柜", "五")}"><span class="xl">我的</span>酒柜</button>')
rep('<a id="goWine" href="hong/index.html">红酒</a>', f'<a id="goWine" href="hong/index.html" data-y="{two("红酒", "红酒", "五")}">红酒</a>')

# 声音：外文写整个（Sound on / Sound off），手机上换成小喇叭
rep('<span>声音</span><i class="w">开</i><i class="x">关</i>', '<span>声音</span><i class="w" data-y="开¦声音按钮，写整个：声音开着">开</i><i class="x" data-y="关¦声音按钮，写整个：声音关了">关</i>', 2)

# 换语言
rep('''<i class="x" data-y="关¦声音按钮，写整个：声音关了">关</i></button></div>
    </header>
    <p id="hTitle"><span id="hDay">今晚</span>，<br>调一杯。</p>''', '''<i class="x" data-y="关¦声音按钮，写整个：声音关了">关</i></button><div class="yu"><a data-yu="zh" href="index.html" hreflang="zh-CN" lang="zh-CN" title="中文" aria-current="true">中</a><a data-yu="fr" href="fr.html" hreflang="fr" lang="fr" title="Français">FR</a><a data-yu="en" href="en.html" hreflang="en" lang="en" title="English">EN</a><select aria-label="换语言" autocomplete="off"><option value="zh" lang="zh-CN" selected>中文</option><option value="fr" lang="fr">Français</option><option value="en" lang="en">English</option></select></div></div>
    </header>
    <p id="hTitle" data-y="今晚，<br>调一杯。¦首页大标题，两行，天黑以后用这句"><span id="hDay">今晚</span>，<br>调一杯。</p>''')

# 我的酒柜那排，跟 app.js 里用同一条钥匙
rep('<span>点一下</span><button type="button" data-t="0" aria-pressed="true">看介绍</button><button type="button" data-t="1" aria-pressed="false">记成家里有</button>', '<span data-y="点一下¦后头跟着两个选项：看介绍、记成家里有">点一下</span><button type="button" data-t="0" aria-pressed="true" data-y="看介绍¦选项，跟在“点一下”后头">看介绍</button><button type="button" data-t="1" aria-pressed="false" data-y="记成家里有¦选项，跟在“点一下”后头">记成家里有</button>')
rep('''      <p>未成年人请勿饮酒。喝了酒别开车。</p>
''', '''      <p>未成年人请勿饮酒。喝了酒别开车。</p>
      <p class="yu3"><a data-yu="zh" href="index.html" hreflang="zh-CN" lang="zh-CN" aria-current="true">中文</a><a data-yu="fr" href="fr.html" hreflang="fr" lang="fr">Français</a><a data-yu="en" href="en.html" hreflang="en" lang="en">English</a></p>
''')

# 自由调
rep('<button id="fAll" class="sub" type="button">全部</button>', '<button id="fAll" class="sub" type="button" data-y="全部¦筛选，一个也不挑">全部</button>')
t = lambda k, n='八': f'{k}¦自由调里的小按钮，{n}个字母以内'
rep('<button data-t="ice" type="button">加冰</button><button data-t="stir" type="button" aria-label="搅一搅">搅</button><button data-t="shake" type="button" aria-label="摇一摇">摇</button><button data-t="glass" type="button">换杯</button><button data-t="undo" type="button">撤回</button><button data-t="clear" type="button">倒掉</button>',
    f'<button data-t="ice" type="button" data-y="{t("加冰")}">加冰</button><button data-t="stir" type="button" aria-label="搅一搅" data-y="{t("搅")}">搅</button><button data-t="shake" type="button" aria-label="摇一摇" data-y="{t("摇")}">摇</button><button data-t="glass" type="button" data-y="{t("换杯")}">换杯</button><button data-t="undo" type="button">撤回</button><button data-t="clear" type="button" data-y="{t("倒掉")}">倒掉</button>')
rep('<button id="kSay" class="sub" type="button" hidden>听听怎么念</button>', '<button id="kSay" class="sub" type="button" hidden data-y="听听怎么念¦按钮，念一遍外文原名">听听怎么念</button>')

# 字典由 ye.mjs 插在 yu.js 后面，要排在 about.js、app.js 前头
rep('<script src="js/glass.js"></script>', '<script src="js/yu.js"></script>\n<script src="js/glass.js"></script>')

if bad: sys.exit(1)
io.open(Y + 'src/index.html', 'w', encoding='utf8').write(s)
print('ok', len(s))

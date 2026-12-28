# “点开看介绍”铺开以前先补的格式。2026-12-25 方案会话照复查结果写的，在副本里试过。为什么要补，看旁边的《铺开之前先补.md》。
# 先跑过 最终方案/任务/P2-改法/介绍页跟着改.py，再跑这个（两个脚本改的地方不重叠，先后反了也行）。
# 用法（在交接包根目录跑）：
#   python3 最终方案/任务/点开看介绍/补格式/补格式.py --试       只看对不对得上，不改文件
#   python3 最终方案/任务/点开看介绍/补格式/补格式.py            改上一层的 about.js、app-kpage.js、about.css、zuo.py 和两样正文，再放进一张小表 about/00-biao.js
#   python3 最终方案/任务/点开看介绍/补格式/补格式.py <目录>     改别处的一份拷贝
# 每处原文必须正好出现一次；有一处对不上，就一个文件都不写。
import os, shutil, sys
HERE = os.path.dirname(os.path.abspath(__file__)); A = [x for x in sys.argv[1:] if x != '--试']; D, dry = (A[0] if A else os.path.dirname(HERE)), '--试' in sys.argv
E = [
# ---------- about.js ----------
# 小表
('about.js', "const add = (id, d) => { T[id] = d; }, has = id => !!T[id],", """const X = {}, table = t => Object.assign(X, t); /* 过敏忌口、脂肪、盐这些短的，见 about/00-biao.js */
  const add = (id, d) => { T[id] = d; }, has = id => !!T[id],"""),
# 数字：能少画几条线，能写脂肪和盐
('about.js', "const cup = g.cat === '苦精' ? 1 :", "const x0 = X[g.id] || {}, hide = x0.hide || '', cup = x0.cup ? x0.cup : g.cat === '苦精' ? 1 :"),
('about.js', "kc = al * 7 + su * 4 + cup * g.acid / 100 * 3,", "fat = cup * (x0.fat || 0) / 100, salt = cup * (x0.salt || 0) / 100, kc = al * 7 + su * 4 + cup * g.acid / 100 * 3 + fat * 9,"),
('about.js', "方糖）` : ''}`); if (kc >= 5 && !me)", "方糖）` : ''}`); if (fat >= .5) bit.push(`脂肪 ${n1(fat)} 克`); if (salt >= .05) bit.push(`盐 ${n1(salt)} 克`); if (kc >= 5 && !me)"),
('about.js', "return `<ul class=\"nums\">${F.filter(x => !me || x[1] === 'abv')", "const L = F.filter(x => !hide.includes(x[0]) && (!me || x[1] === 'abv')); if (!L.length) return bit.length ? `<p class=\"numt\">倒 ${cup} 毫升，里面有${bit.join('、')}。</p>` : '';\n    return `<ul class=\"nums\">${L"),
# 四条线都不画的（盐水、酱油、橄榄油、冰水），页脚不再说“甜和酸是参考数”
('about.js', "${g.cat === '自己加的' || g.fresh ? '' : `甜和酸是参考数", "${g.cat === '自己加的' || g.fresh || (X[g.id] || {}).hide === '酒精甜酸苦' ? '' : `甜和酸是参考数"),
# 沉浮：能自己写一句
('about.js', "const fallSay = g => { const d = g.density;", "const fallSay = g => { if (X[g.id] && X[g.id].fall) return X[g.id].fall; const d = g.density;"),
# 过敏、忌口：每个词一句短的（放最上面，没有就不放）、一句长的（放“喝之前”）
('about.js', "  const lackSay = n =>", """  /* 过敏、忌口。[最上面那句，“喝之前”那句]；最上面那句空着的，只在“喝之前”里说。⚠ 这几句要各找一处官方的出处，核过再用 */
  const FOOD = ['杏仁', '核桃', '荞麦', '芹菜', '鱼', '大豆', '小麦', '大麦', '芥末', '奶'], AVOID = { /* 小麦、大麦都算麸质 */
    生鸡蛋: ['这是生鸡蛋，怀孕的、小孩、老人别吃生的。', '对鸡蛋过敏的别碰。怀孕的、小孩、老人、身子弱的别吃生鸡蛋，要用就买杀过菌的蛋液。'],
    奎宁: ['里面有奎宁，怀孕的别喝。', '对奎宁过敏的别喝。心律不齐的、在吃抗凝血药的，先问医生。'],
    西柚: ['在吃药的先问医生，西柚会影响一些药。', '西柚会影响一些药，像有些降脂药、降压药。在吃药的，先问医生。'],
    蜂蜜: ['一岁以下的孩子不能吃蜂蜜。', '一岁以下的孩子不能吃蜂蜜，一点也不行。'],
    亚硫酸盐: ['', '葡萄酒里多半有亚硫酸盐。有哮喘的、对它过敏的，先问医生。'],
    咖啡因: ['', '里面有咖啡因。怀孕的、喂奶的少喝，睡不好的晚上别喝。'],
  };
  const food = l => l.length ? `里面有${l.join('、')}，对${l.length > 1 ? '哪样' : '它'}过敏${l.length > 1 ? '都' : '的'}别碰。` : '', wary = g => (X[g.id] || {}).avoid || [];
  const top = (g, d) => { const l = wary(g), said = d.flag || ''; return [said, food(l.filter(w => FOOD.includes(w))), ...l.map(w => said.includes(w) ? '' : (AVOID[w] || [''])[0])].filter(Boolean).join(''); };
  const low = (g, d) => { const l = wary(g), said = [d.flag, d.care].flat().join(''), a = l.map(w => said.includes(w) ? '' : (AVOID[w] || [])[1] || '').filter(Boolean), f = l.filter(w => FOOD.includes(w) && !said.includes(w)); return (f.length ? `<p>${food(f)}</p>` : '') + a.map(t => `<p>${t}</p>`).join('') + (!X[g.id] && !g.fresh && g.cat !== '自己加的' ? '<p>里面有没有容易过敏的东西，我们还没查，用之前看一眼瓶子上的配料表。</p>' : ''); };

  const lackSay = n =>"""),
# 七章：“当心”自己一章，紧跟“用法”
('about.js', "六章：味道、用法、替换、挑选、存放、来历。", "七章：味道、用法、当心、替换、挑选、存放、来历。"),
('about.js', "['用法', 'he tiao chen'], ['替换', 'huan fen zi'], ['挑选', 'xuan'], ['存放', 'cun'], ['来历', 'zuo lai myth leng xin']]", "['用法', 'he tiao chen'], ['当心', 'xin'], ['替换', 'huan fen zi'], ['挑选', 'xuan'], ['存放', 'cun'], ['来历', 'zuo lai myth leng']]"),
# 喝法那几行：一杯就超过 15 克的、没有酒精的原料兑了酒的，当场标出来
('about.js', "ways(d.drink.map(([a, b, v]) => [a, b, v && !flat ? true : '']), 's')", "ways(d.drink.map(([a, b, v]) => { const n = v ? grams(v.items) : 0; return [a, b, v && !flat ? true : '', '', n > 15.5 ? '一杯就超过 15 克酒精' : n >= 1 && g.abv < .5 ? '有酒' : '']; }), 's')"),
# 有酒精的提醒：只看度数，没写介绍的也有；没酒精的，说清调成酒就有了
('about.js', "(d.care ? ps(d.care) : '') + (g.abv >= .5 && has(g.id) ? '<p>有酒精。没成年的、怀孕的、准备怀孕的别喝，喝了别开车。吃头孢、甲硝唑、安眠药的，一口也别碰，头孢停了药还要再等七天以上。吃别的药，先问医生。</p><p>《中国居民膳食指南》说，成年人一天喝进去的酒精别超过 15 克，也就是一罐啤酒多一点。' + daily(g, d) + '</p>' : '')",
 "(d.care ? ps(d.care) : '') + low(g, d) + (g.abv >= .5 ? `<p>有酒精。${WHO}</p><p>《中国居民膳食指南》说，成年人真要喝，一天的酒精也别超过 15 克，也就是一罐啤酒多一点。${daily(g, d)}</p>` : U.length || (d.drink || []).some(x => x[2] && grams(x[2].items) >= 1) ? `<p>它自己没有酒精，兑成酒就有了。${WHO}</p>` : '')"),
('about.js', "  const lackSay = n =>", "  const WHO = '没成年的、怀孕的、准备怀孕的、在喂奶的、有慢性病的，都别喝，喝了别开车。吃头孢、甲硝唑、安眠药的，一口也别碰，头孢停了药还要再等七天以上。吃别的药，先问医生。';\n\n  const lackSay = n =>"),
# 红字提醒挪到名字的正下面、一句话介绍的上面（交给 app 去放）。合上的折叠屏只有 540 高，放在介绍下面照样看不见；高不到 600 的屏幕上，再挪到外文名的前面
('about.js', "return { one: d.one || '',", "return { one: d.one || '', warn: top(g, d),"),
('about.js', "${d.flag ? `<p class=\"flag\">${esc(d.flag)}</p>` : ''}", ""),
('about.js', "window.ABOUT = { add, has,", "window.ABOUT = { add, table, X, AVOID: [...FOOD, ...Object.keys(AVOID)], has,"),
# ---------- app-kpage.js ----------
('app-kpage.js', "g ? $('kAka').after($('kBy')) : $('kLine').before($('kBy'));", "g ? $('kAka').after($('kBy')) : $('kLine').before($('kBy')); g ? $('kLine').before($('kFacts')) : $('kAka').after($('kFacts'));"),
('app-kpage.js', "$('kFacts').textContent = ''; $('kSay').hidden = !P.say;", "$('kFacts').textContent = P.warn; $('kSay').hidden = !P.say;"),
# ---------- about.css ----------
('about.css', "#pk.long #kFacts:empty{display:none}", "#pk.long #kFacts{margin-top:6px;font-size:15px;font-weight:500;line-height:1.6;color:var(--acc)}#pk.long #kFacts:empty{display:none}#pk.long #kFacts:not(:empty)~#kMine{color:var(--soft)}@media(max-height:600px){#pk.long .txt{display:flex;flex-direction:column}#pk.long .txt>:not(#kName){order:2}#pk.long .txt>#kFacts{order:1}}"),
('about.css', ".flag{margin-top:8px;color:var(--acc)}", ""),
# 小标题从六个变七个：窄手机上两边收一点，360 宽还一行放得下
('about.css', ".jump{position:sticky;top:0;z-index:2;display:flex;gap:0;overflow-x:auto;scrollbar-width:none;margin:22px calc(var(--r)*-1) 0 calc(var(--l)*-1);padding:0 calc(var(--r) - 10px) 0 calc(var(--l) - 10px);", ".jump{--p:clamp(6px,calc((100vw - 270px)/12),10px);position:sticky;top:0;z-index:2;display:flex;gap:0;overflow-x:auto;scrollbar-width:none;margin:22px calc(var(--r)*-1) 0 calc(var(--l)*-1);padding:0 calc(var(--r) - var(--p)) 0 calc(var(--l) - var(--p));"),
('about.css', ".jump button{flex:none;min-height:46px;padding:0 10px;", ".jump button{flex:none;min-height:46px;padding:0 var(--p);"),
# 横着、字在右边一栏的时候也一样
('about.css', "padding-left:calc(clamp(26px,3.6vw,60px) - clamp(6px,1vw,10px));padding-right:0}#pk.long .jump button{padding:0 clamp(6px,1vw,10px);", "--p:clamp(3px,calc(1.25vw - 4.3px),10px);padding-left:calc(clamp(26px,3.6vw,60px) - var(--p));padding-right:0}#pk.long .jump button{padding:0 var(--p);"),
# ---------- 字体：点开哪一样补哪一样，不一次全补 ----------
('zuo.py', "$('for' + k).hidden = v !== k; } list(); if (v === 'B') kFont(ABOUT.serif());", "$('for' + k).hidden = v !== k; } list();"),
# ---------- 三处写错的事实里的两处（还有一处就是上面那段“有酒精”） ----------
('about/02-tequila.js', "'写了 100% 的，也还能加一点点焦糖色、甘油、糖浆，不到 1%，酒标上不用写。'", "'写着 Silver、Blanco 的，墨西哥的标准规定什么都不许加。进过桶的和金的，就算写了 100%，也还能加一点点焦糖色、甘油、糖浆，不超过 1%。'"),
('about/02-tequila.js', "['英文维基百科', 'https://en.wikipedia.org/wiki/Tequila']", "['墨西哥的龙舌兰标准（英文版）', 'https://www.crt.org.mx/wp-content/uploads/2024/01/NOM-006-SCFI-2012%20-%20INGLES.pdf'], ['英文维基百科', 'https://en.wikipedia.org/wiki/Tequila']"),
('about/07-lime.js', "美国酒类网站 VinePair 请调酒师用“得其利”来试，现挤的", "美国酒类网站 VinePair 让一位调酒师拿同样的方子做“得其利”来比，现挤的"),
('about/07-lime.js', "['VinePair', 'https://vinepair.com/cocktail-college/techniques-acid-adjusting']", "['VinePair 比青柠汁', 'https://vinepair.com/articles/best-version-of-lime-juice-for-cocktails'], ['VinePair 讲酸味', 'https://vinepair.com/cocktail-college/techniques-acid-adjusting']"),
]
if __name__ == '__main__':
    F, bad = {}, 0
    for f, o, n in E:
        p = os.path.join(D, f)
        if p not in F: F[p] = open(p, encoding='utf-8').read()
        c = F[p].count(o)
        if c != 1: bad += 1; print(f'{f}：原文出现 {c} 次　{o[:80]}'); continue
        F[p] = F[p].replace(o, n)
    if bad: print('有对不上的，一个文件都没写'); sys.exit(1)
    if not dry:
        for p, s in F.items(): open(p, 'w', encoding='utf-8').write(s)
        shutil.copy(os.path.join(HERE, '00-biao.js'), os.path.join(D, 'about', '00-biao.js'))
    print(f'{len(E)} 处都对上了' + ('（只试，没写）' if dry else '，写好了'))

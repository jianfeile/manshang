"""地图换真数据、酒标照真标画以后，gai2.py 里页脚和“出处”那两行跟着换。打过的不再打。（改红酒代码的人交回来以后跑一次，再跑 gai.py）"""
import os
P = os.path.dirname(os.path.abspath(__file__)) + '/gai2.py'; s = open(P, encoding='utf-8').read(); L = s.split('\n')
SRC = r"""L("  const src = (w, X) =>", r'''  const src = (w, X) => { const l = X.src || []; return `<p class="fine">${l.length ? `${T('出处')}${COL}${l.map(([a, u]) => u ? link(u, a) : esc(a)).join(GAP)}<br>` : ''}${TAG.Z[w.id] ? T('酒标是照真标的样子重新画的，图案简化过，签名、瓶号是示意，以实物为准。') : D.sil[w.reg] ? T`酒标是我们自己排的，不是真标，上面的图案是${esc(R.get(w.reg).zh)}的轮廓，画个大概。真瓶子长什么样，看酒庄官网。¦0 是产区名` : T('酒标是我们自己排的，不是真标。真瓶子长什么样，看酒庄官网。')}</p>`; };''')"""
i = [k for k, x in enumerate(L) if x.startswith('L("  const src = (w, X) =>"')]; assert len(i) == 1; L[i[0]] = SRC
j = [k for k, x in enumerate(L) if x.startswith("L(\"  $('foot').innerHTML = ")]; assert len(j) == 1; f = L[j[0]]
if 'Natural Earth' not in f:
    a = "T('地图是手画的示意图，产区画的是大概范围，不是法定边界。价钱都写着"; b = "T('地图的岸线、河、湖照公开资料画。美国、澳大利亚和欧洲的法定产区照公开的边界画，边角简化过；欧洲的是按村镇拼的，比真正种葡萄的地方大。特级园、单一园这样的小地块，还有别处查不到公开边界的产区，拿整个省、州代，或者画个大概。价钱都写着"; assert f.count(a) == 1; f = f.replace(a, b)
    a = "T`资料出处：加拿大 BC 省的价目 ${"; b = "T`地图出处：${'Made with Natural Earth'}；澳大利亚的产区 ${'This map utilizes Wine Geographical Indications of Australia by Wine Australia, used under <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener noreferrer\">CC BY 4.0</a>'}；欧洲的产区边界来自一份公开的研究（${'<a href=\"https://www.nature.com/articles/s41597-022-01513-0\" target=\"_blank\" rel=\"noopener noreferrer\">Scientific Data, 2022</a>'}）；美国的来自 ${'UC Davis'} 整理的边界。¦0、1 是照抄的英文出处，2 是论文名，3 是学校名`, T`资料出处：加拿大 BC 省的价目 ${"; assert f.count(a) == 1; f = f.replace(a, b); L[j[0]] = f
open(P, 'w', encoding='utf-8').write('\n'.join(L)); print('gai2.py 改好了')

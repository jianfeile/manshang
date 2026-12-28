"""两件事：
1. 卖酒的、比价的、拍卖的、进口商的网站，页面上只写名字，不放链接（方案会话 12-25 定的边界，《05》第 11 项定下来以前都这样）。酒庄官网、产区协会、维基、报刊可以放。
2. 哪些酒的味道是照“这类酒一般的样子”写的：gu=2 整段都是，gu=1 有几样是。写稿的人在 fact 里都记了，这里认出来，页面上当场说明。"""
import re, json
from urllib.parse import urlparse
MAI = set('''lacaveduchateau.com vinello.eu wiki.smzdm.com smzdm.com post.smzdm.com pinpai.smzdm.com m.smzdm.com maigoo.com m.maigoo.com e.leclerc bernabei.it farrvintners.com abcfws.com trolley.co.uk
nywines.co.uk vinissimus.fr vinissimus.com vinissimus.co.uk lyndhurstwine.com secretbottleshop.co.uk jcfinewines.au vino.com petitceller.com gall.nl xtrawine.com item.rakuten.co.jp rakuten.co.jp chateaunet.com supermarktcheck.de
raschvin.com liquorama.com brookshires.com thewinesociety.com 12bouteilles.com callmewine.com brottedirect.com jd.com item.jd.com mall.jd.com search.suning.com suning.com product.suning.com bbr.com wine.sothebys.com sothebys.com
vinmonopolet.no coldstorage.com.sg muchomaswine.com lafiole.com caves-carriere.fr primalwine.com mysa.wine vinotheque-bordeaux.com heinemann-shop.com waltermartdelivery.com.ph firstleaf.com famelounge-ps.com wineanthology.com
slurp.co.uk louisdressner.com kobrandwineandspirits.com skurnik.com m.wine-world.com wine-world.com bordoverview.com tmall.com taobao.com dangdang.com jiuxian.com 1919.cn yesmywine.com hedonism.co.uk leaandsandeman.co.uk
lavinia.com cavesa.ch vin-malin.fr comptoirdesmillesimes.com lepetitballon.com vins-etonnants.com cave-spirituelle.com tannico.it bodeboca.com decantalo.com garrafeiranacional.com portugalvineyards.com houseofwine.gr
bortarsasag.hu danmurphys.com.au vintagecellars.com.au blackmarket.co.nz finewinedelivery.co.nz totalwine.com wine.com klwines.com vivino.com wine-searcher.com millesima.fr idealwine.com nicolas.com auchan.fr carrefour.fr
tesco.com waitrose.com majestic.co.uk sainsburys.co.uk ocado.com asda.com morrisons.com amazon.com amazon.cn amazon.fr amazon.co.uk amazon.de rewe.de edeka.de
jumbo.com.ar vinosdeorigen.cl denner.ch gute-weine.de chambersstwines.com europeancellars.com quintessentialwines.com 15bodegas.com orderport.net valswine.ch koelner-weinkeller.de cloudwine.com.au elmundodelvino.cl theyountroom.com'''.split())
GOV = {'catalogue.data.gov.bc.ca'}   # 省政府公开的价目表，不卖东西，按许可还得注明出处
host = lambda u: re.sub(r'^www\.', '', urlparse(u or '').netloc.lower())
def shop(u):
    h = host(u)
    if not h or h in GOV: return False
    return any(h == m or h.endswith('.' + m) for m in MAI) or bool(re.match(r'(shop|webshop|wineshop|store|tienda|boutique|eshop|wineclub|winkel|mall|buy)\.', h)) or bool(re.search(r'/(shop|store|boutique|tienda|buy|cart|checkout|collections/[^/]+/products|products?/[^/]+/buy)(/|$)', urlparse(u).path.lower()))
REL = {'bordoverview.com': 'Bordoverview 的价目', 'worldoffinewine.com': '《World of Fine Wine》杂志', 'top100.winespectator.com': '《葡萄酒观察家》杂志', 'johnschreiner.blogspot.com': '酒评人施赖纳的博客'}
def strip(w):
    T = w.get('text') or {}; used = set()
    for box in (w, T):
        for p in ([box.get('now')] if isinstance(box.get('now'), dict) else []) + (box.get('ps') or []):
            if p.get('u') and host(p['u']) not in GOV: used.add(p['u']); p.pop('u')
        r = box.get('rel')
        if isinstance(r, dict) and r.get('u'):
            h = host(r['u']); r['s'] = REL.get(h) or r.get('s') or ''
            if shop(r['u']): r.pop('u')
    T['src'] = [[a, u] if not (shop(u) or u in used) else [a] for a, u in (T.get('src') or [])]
    return w
# —— 味道的出处
WHO = re.compile(r'^味道(?:[、]|(?:没查到|没找到|没有单款|没有这|按|照))'); CUT = re.compile(r'[。；;，：]')
SAME = re.compile(r'同类|一般的?样子|一般情况|一般说法|通行的说法|估的|估计?的|按.{2,14}写|照.{2,14}写'); TASTE = re.compile(r'味|口感|香|涩|酸|轻重|厚|收尾|尾巴|颜色|莓|樱桃|李子')
NOT = {'w-concha-y-toro-reserva-cabernet', 'w-pegasus-bay-pinot-noir', 'w-caro'}
def gu(w):
    if w['id'] in NOT: return 0
    best = 0
    for x in w.get('fact') or []:
        for seg in re.split(r'[。；;]', x if isinstance(x, str) else x[0]):
            c = [s.strip() for s in re.split(r'[，：]', seg) if s.strip()]
            for i, s in enumerate(c):
                if WHO.match(s) and not re.search(r'\d{4} 年份写', s):
                    pre = c[i - 1] if i else ''
                    part = pre and ('、' in pre or pre.startswith('除了')) and not re.search(r'没有|没找到|没查到|估的', pre)
                    best = max(best, 1 if part else 2)
            if TASTE.search(seg) and re.search(r'同类|一般的?样子|一般情况|一般说法|通行的说法', seg) or re.search(r'(涩|酸|轻重|味道?|口味|收尾)[^，。]{0,16}(估的|推的)', seg): best = max(best, 1)
    return best

# 做三张小表：葡萄（中文名 → id）、适饮类型、官方分级
import json, os
H = os.path.dirname(os.path.abspath(__file__))
G = '''cabernet-sauvignon|赤霞珠|解百纳苏维翁|Cabernet Sauvignon
merlot|梅洛|美乐,梅鹿辄|Merlot
cabernet-franc|品丽珠||Cabernet Franc
petit-verdot|小维多|味而多|Petit Verdot
malbec|马尔贝克|马贝克|Malbec
carmenere|佳美娜|佳美纳|Carménère
cabernet-gernischt|蛇龙珠||Cabernet Gernischt
pinot-noir|黑皮诺|黑比诺,早黑皮诺,黑品乐|Pinot Noir
syrah|西拉|设拉子,穗乐仙|Syrah / Shiraz
grenache|歌海娜|卡诺娜（歌海娜）,加尔纳恰|Grenache
cannonau|卡诺娜||Cannonau|grenache
mourvedre|慕合怀特|慕韦度,玛塔罗|Mourvèdre
monastrell|莫纳斯特雷尔||Monastrell|mourvedre
carignan|佳丽酿|佳利酿,卡利涅纳,马士罗|Carignan / Mazuelo
cinsault|神索||Cinsault
gamay|佳美||Gamay
tempranillo|丹魄|罗丽红（丹魄）,阿拉贡内斯（丹魄）,添普兰尼诺|Tempranillo
tinta-roriz|罗丽红|阿拉贡内斯|Tinta Roriz / Aragonez|tempranillo
graciano|格拉西亚诺|格拉西亚|Graciano
mencia|门西亚|珍拿（门西亚）,珍拿|Mencía / Jaen
bobal|博巴尔||Bobal
trepat|特雷帕特||Trepat
prieto-picudo|普列多皮库多||Prieto Picudo
manto-negro|曼托内格罗||Manto Negro
callet|卡耶特||Callet
listan-negro|黑丽诗丹||Listán Negro
negramoll|黑莫乐||Negramoll
caino|卡伊尼奥||Caíño
souson|索松|维毫|Sousón / Vinhão
brancellao|布兰塞亚奥||Brancellao
sangiovese|桑娇维塞|涅露秋（桑娇维塞）|Sangiovese
nielluccio|涅露秋||Nielluccio|sangiovese
nebbiolo|内比奥罗|内比奥洛|Nebbiolo
barbera|巴贝拉||Barbera
dolcetto|多姿桃||Dolcetto
corvina|科维纳||Corvina
corvinone|科维诺尼||Corvinone
rondinella|罗蒂内拉||Rondinella
molinara|莫利纳拉||Molinara
oseleta|奥塞莱塔||Oseleta
montepulciano|蒙特布查诺|蒙特普齐亚诺|Montepulciano
aglianico|艾格尼科|阿利亚尼考|Aglianico
primitivo|普里米蒂沃|普利米蒂沃|Primitivo|zinfandel
zinfandel|仙粉黛|增芳德|Zinfandel
negroamaro|黑曼罗|黑阿玛诺|Negroamaro
nero-d-avola|黑达沃拉|黑珍珠|Nero d'Avola
nero-di-troia|黑特洛伊||Nero di Troia
nerello-mascalese|马斯卡斯奈莱洛|奈莱洛马斯卡莱塞|Nerello Mascalese
nerello-cappuccio|奈莱洛卡普乔||Nerello Cappuccio
frappato|弗莱帕托||Frappato
perricone|佩里科内||Perricone
gaglioppo|佳琉璞||Gaglioppo
sagrantino|萨格兰蒂诺||Sagrantino
lagrein|勒格瑞||Lagrein
teroldego|特洛迪歌||Teroldego
refosco|莱弗斯科|特朗（莱弗斯科）|Refosco
raboso|拉波索||Raboso
schiava|司棋亚娃|托林格|Schiava / Vernatsch / Trollinger
marzemino|玛泽米诺||Marzemino
lambrusco|蓝布鲁斯科|萨拉米诺蓝布鲁斯科,索尔巴拉蓝布鲁斯科,格拉斯帕罗萨蓝布鲁斯科|Lambrusco
ancellotta|安切洛塔||Ancellotta
piedirosso|皮耶迪罗索||Piedirosso
cesanese|切萨内赛||Cesanese
canaiolo|卡内奥罗||Canaiolo
colorino|科罗里诺||Colorino
ciliegiolo|希列格罗||Ciliegiolo
tintilia|廷蒂利亚|汀迪利亚|Tintilia
monica|莫妮卡||Monica
bovale|博瓦莱||Bovale
magliocco|马廖科||Magliocco
malvasia-nera|黑玛尔维萨||Malvasia Nera
susumaniello|苏苏玛涅洛||Susumaniello
freisa|弗雷伊萨||Freisa
grignolino|格丽尼奥里诺||Grignolino
ruche|鲁凯||Ruchè
pelaverga|小佩拉维加||Pelaverga Piccolo
vespolina|维斯琳娜||Vespolina
croatina|科罗帝纳||Croatina
uva-rara|乌瓦拉拉||Uva Rara
schioppettino|斯奇派蒂诺||Schioppettino
pignolo|皮诺洛||Pignolo
tazzelenghe|塔泽冷格||Tazzelenghe
rossese|罗塞斯||Rossese
lacrima|拉奎马||Lacrima
aleatico|阿利蒂科||Aleatico
brachetto|布拉凯多||Brachetto
touriga-nacional|国家杜丽佳|国产多瑞加,本土杜丽佳|Touriga Nacional
touriga-franca|法国杜丽佳|多瑞加弗兰卡|Touriga Franca
tinta-barroca|巴罗卡红|巴罗卡|Tinta Barroca
tinta-cao|红犬||Tinto Cão
trincadeira|特林加岱拉||Trincadeira
castelao|卡斯特劳||Castelão
alfrocheiro|阿弗莱格||Alfrocheiro
baga|巴加||Baga
ramisco|拉米斯科||Ramisco
alicante-bouschet|紫北塞|阿利坎特布歇|Alicante Bouschet
tannat|丹娜||Tannat
negrette|内格瑞特|聂格列特|Négrette
fer-servadou|费尔莎伐多||Fer Servadou
duras|杜拉斯||Duras
prunelart|普鲁内拉||Prunelart
abouriou|阿布修||Abouriou
mondeuse|蒙德斯||Mondeuse
poulsard|普萨||Poulsard
trousseau|特鲁索|巴斯塔多,梅伦萨奥|Trousseau / Bastardo
pinot-meunier|莫尼耶皮诺||Pinot Meunier
pineau-d-aunis|黑诗南||Pineau d'Aunis
grolleau|果若||Grolleau
cesar|恺撒||César
counoise|古诺瓦兹||Counoise
vaccarese|瓦卡瑞斯||Vaccarèse
sciaccarellu|司棋卡雷洛||Sciaccarellu
braquet|布拉凯||Braquet
folle-noire|黑福尔||Folle Noire
marselan|马瑟兰||Marselan
caladoc|卡拉多克||Caladoc
blaufrankisch|蓝佛朗克|莱姆贝格（蓝佛朗克）,卡法兰克斯|Blaufränkisch / Kékfrankos
zweigelt|茨威格||Zweigelt
st-laurent|圣罗兰||Sankt Laurent
blauer-portugieser|葡萄牙人||Blauer Portugieser
dornfelder|丹菲特||Dornfelder
domina|多米娜||Domina
regent|雷根特||Regent
kadarka|卡达卡||Kadarka
gamaret|佳玛蕾||Gamaret
garanoir|佳拉诺瓦||Garanoir
cornalin|科尔纳琳||Cornalin
humagne-rouge|胡玛尼||Humagne Rouge
andre|安德烈||André
saperavi|萨别拉维|晚红蜜|Saperavi
xinomavro|黑喜诺|希诺玛洛,黑诺玛若|Xinomavro
agiorgitiko|圣乔治|阿吉提可|Agiorgitiko
mandilaria|曼迪拉里亚||Mandilaria
limnio|林妮奥||Limnio
plavac-mali|小兰珍|普拉瓦茨马里|Plavac Mali
babic|巴比奇||Babić
teran|特朗||Teran|refosco
vranac|威尔娜|弗拉纳茨|Vranac
prokupac|普罗库帕茨||Prokupac
mavrud|马弗露|马夫鲁德|Mavrud
melnik|梅尔尼克||Broad-Leaved Melnik
feteasca-neagra|黑姑娘|黑菲特斯卡|Fetească Neagră
okuzgozu|奥古斯阁主|厄库兹古祖|Öküzgözü
bogazkere|宝佳斯科|博阿兹凯雷|Boğazkere
kalecik-karasi|卡莱吉克卡拉斯||Kalecik Karası
areni|阿列尼||Areni Noir
maratheftiko|玛拉思迪克||Maratheftiko
pinotage|皮诺塔吉||Pinotage
petite-sirah|小西拉|杜瑞夫|Petite Sirah / Durif
bonarda|伯纳达||Bonarda
pais|派斯|黑克里奥拉|País / Criolla Chica
norton|诺顿||Norton
chambourcin|香宝馨||Chambourcin
foch|福煦||Maréchal Foch
baco-noir|黑巴科||Baco Noir
frontenac|弗隆特纳克||Frontenac
ruby-cabernet|宝石解百纳||Ruby Cabernet
muscat-hamburg|玫瑰香||Muscat Hamburg
rose-honey|玫瑰蜜||Rose Honey
shan|山葡萄|双红,双优,公酿一号|Vitis amurensis
beibinghong|北冰红||Bei Bing Hong
beihong|北红||Bei Hong
beimei|北玫||Bei Mei
mao|毛葡萄||Vitis heyneana
ci|刺葡萄||Vitis davidii
meili|媚丽||Meili
bailey-a|贝利A麝香|贝利 A 麝香|Muscat Bailey A
black-queen|黑后||Black Queen
yama|山葡萄（日本）||Yama Sauvignon
sumoll|苏莫尔||Sumoll
juan-garcia|胡安加西亚||Juan García
rufete|鲁菲特||Rufete
loureiro-tinto|洛雷罗||Loureiro Tinto
carrasquin|卡拉斯金||Carrasquín
albarin-negro|阿尔瓦林||Albarín Negro
hondarribi-beltza|巴斯克黑|巴斯克黑（Hondarribi Beltza）|Hondarribi Beltza
petit-rouge|小胭脂红||Petit Rouge
fumin|弗明||Fumin
moscato-di-scanzo|斯坎佐麝香||Moscato di Scanzo
tai-rosso|红塔伊||Tai Rosso|grenache
vernaccia-nera|黑维奈西卡||Vernaccia Nera
greco-nero|黑格雷科||Greco Nero
nocera|诺切拉||Nocera
borracal|博拉萨尔||Borraçal
espadeiro|埃斯帕代罗||Espadeiro
moreto|莫雷托||Moreto
saborinho|萨博里尼奥||Saborinho
de-chaunac|德索纳克||De Chaunac
faguoye|法国野||French Wild'''
g = {}
for l in G.split('\n'):
    p = l.split('|'); o = {'zh': p[1], 'name': p[3]}
    if p[2]: o['aka'] = p[2].split(',')
    if len(p) > 4 and p[4]: o['as'] = p[4]
    assert p[0] not in g, p[0]; g[p[0]] = o
names = {}
for k, o in g.items():
    for n in [o['zh'], *o.get('aka', [])]:
        assert n not in names, (n, k, names.get(n)); names[n] = k
json.dump(g, open(f'{H}/葡萄.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
T = '''bdx-top|波尔多顶尖名庄（一级庄那一档）|8,15,40,60|17–18|提前三四个小时倒出来；过了三十年的只把渣滤掉，别醒太久|两三天
bdx-gcc|波尔多列级庄|5,10,25,35|17–18|提前两三个小时倒出来|两三天
bdx-2|名庄副牌|4,7,15,20|17–18|提前一个多小时倒出来|两三天
bdx-cru|中级庄、村级波尔多|3,5,12,16|16–18|提前一个小时倒出来|两三天
bdx-basic|普通波尔多|1,2,5,8|16–17|倒进杯里晃一晃就行|两三天
burg-gc|勃艮第特级园|6,12,25,35|15–17|年轻的提前一个小时开瓶；老的现开现喝|一两天
burg-1er|勃艮第一级园|4,8,16,22|15–17|开瓶放半个小时，别大醒|一两天
burg-vil|勃艮第村级|2,4,9,13|14–16|开瓶放一刻钟|一两天
burg-basic|勃艮第大区级|1,2,5,8|14–16|不用醒|一两天
beaujolais|博若莱、博若莱村庄|0,1,3,4|12–14|不用醒，喝前冰箱里放半个小时|一两天
beaujolais-cru|博若莱特级村|1,3,7,12|14–16|开瓶放半个小时|两天
beaujolais-nouveau|博若莱新酒|0,0,0,1|11–13|不用醒，冰一冰喝|一两天
rhone-n-top|北罗讷名家（罗第丘、埃米塔日、科尔纳斯）|4,8,20,28|16–18|提前两三个小时倒出来|两三天
rhone-n|北罗讷别的村|2,4,9,13|15–17|提前半个到一个小时开瓶|两三天
cdp|教皇新堡|3,7,18,25|16–17|提前一两个小时倒出来|两三天
rhone-s|南罗讷各村|2,4,10,15|16–17|提前一个小时倒出来|两三天
cdr|罗讷河谷丘|1,1,4,6|15–17|倒进杯里晃一晃就行|两三天
midi|朗格多克、鲁西永、普罗旺斯|1,2,6,9|15–17|提前半个小时开瓶|两三天
midi-top|南法名家、邦多勒|4,7,16,22|16–18|提前两个小时倒出来|两三天
sw|马迪朗、卡奥尔|3,6,14,20|16–18|提前两个小时倒出来|三天
loire|卢瓦尔品丽珠|1,3,8,12|14–16|提前半个小时开瓶|两天
light|清淡型（汝拉、萨瓦、意大利北边这类）|0,1,4,6|13–15|不用醒|一两天
barolo|巴罗洛|5,10,25,35|16–18|提前两三个小时倒出来|两三天
barbaresco|巴巴莱斯科|4,8,18,25|16–18|提前两个小时倒出来|两三天
nebbiolo|别的内比奥罗|1,3,8,12|15–17|提前一个小时倒出来|两三天
barbera|巴贝拉、多姿桃|1,2,5,8|15–16|开瓶放一刻钟|两天
brunello|布鲁内洛|5,10,22,30|17–19|提前两三个小时倒出来|两三天
supertuscan-top|超级托斯卡纳名家|5,10,25,35|17–18|提前两三个小时倒出来|两三天
supertuscan|别的超级托斯卡纳|2,4,10,15|16–18|提前一个小时倒出来|两三天
chianti-ris|经典基安蒂珍藏、特选|3,6,14,20|16–18|提前一个小时倒出来|两三天
chianti-cl|经典基安蒂、贵族酒|2,3,8,12|16–17|提前半个小时开瓶|两天
chianti|普通基安蒂|0,1,4,6|14–16|不用醒|两天
amarone|阿玛罗尼|5,10,20,30|17–18|提前两三个小时倒出来|三四天
ripasso|里帕索|2,3,7,10|16–18|提前半个小时开瓶|三天
valpolicella|普通瓦坡里切拉|0,1,3,5|13–15|不用醒|两天
it-south-top|南意耐放的（图拉斯、艾格尼科、埃特纳）|4,8,16,22|16–18|提前两个小时倒出来|两三天
it-south|南意熟果型|0,1,4,7|15–17|不用醒|两三天
it-mid|意大利别处中等的|1,3,7,11|15–17|提前半个小时开瓶|两三天
rioja-crianza|里奥哈陈酿|3,4,8,11|15–17|提前半个小时开瓶|两三天
rioja-reserva|里奥哈珍藏|4,6,14,20|16–18|提前半个到一个小时开瓶|两三天
rioja-gr|里奥哈特级珍藏|7,10,25,35|16–18|老的现开现喝，滤掉渣就行|一两天
ribera|杜埃罗河岸|3,5,12,18|16–18|提前一个小时倒出来|两三天
ribera-top|杜埃罗名家|7,12,30,40|17–18|提前两三个小时倒出来|两三天
priorat|普里奥拉托|4,7,16,22|16–18|提前两个小时倒出来|三天
es-basic|西班牙平价|0,1,4,6|14–16|不用醒|两三天
douro|杜罗、葡萄牙中等的|2,4,11,16|16–18|提前一个小时倒出来|两三天
douro-top|葡萄牙名家|5,10,22,30|16–18|提前两个小时倒出来|两三天
pt-basic|葡萄牙平价|0,1,4,7|15–17|不用醒|两三天
spatburgunder|德国黑皮诺|2,4,9,13|14–16|开瓶放一刻钟|一两天
central|奥地利、匈牙利、东欧|1,3,8,12|14–16|提前半个小时开瓶|两天
greece|希腊耐放的|3,6,14,20|16–18|提前一个小时倒出来|两三天
georgia|格鲁吉亚、高加索|1,3,9,14|16–18|提前一个小时倒出来|三天
levant|黎巴嫩、以色列、土耳其|3,6,15,22|16–18|提前一个小时倒出来|两三天
napa-top|纳帕名家|5,10,25,35|17–18|提前两三个小时倒出来|三天
napa|纳帕、索诺玛赤霞珠|3,5,14,20|17–18|提前一个小时倒出来|三天
us-mid|加州中等的、仙粉黛|1,2,6,10|16–17|开瓶放半个小时|三天
us-pinot|美国黑皮诺|1,3,9,13|14–16|开瓶放一刻钟|一两天
washington|华盛顿州|2,4,12,17|16–18|提前一个小时倒出来|三天
chile-top|智利名家|4,8,18,25|17–18|提前两个小时倒出来|三天
chile-mid|智利中等的|2,3,8,12|16–18|提前半个小时开瓶|三天
ar-top|阿根廷名家|4,7,16,22|17–18|提前一两个小时倒出来|三天
ar-mid|阿根廷中等的|1,3,8,11|16–18|提前半个小时开瓶|三天
grange|葛兰许这一档|8,15,40,50|17–18|提前三四个小时倒出来|三天
shiraz-top|澳大利亚西拉、赤霞珠名家|5,10,22,32|16–18|提前两个小时倒出来|三天
shiraz|澳大利亚中等的|2,4,11,16|16–18|提前半个小时开瓶|三天
nz|新西兰黑皮诺|1,3,8,12|14–16|开瓶放一刻钟|一两天
nz-bdx|新西兰霍克斯湾|2,4,11,16|16–17|提前半个小时开瓶|两三天
za-top|南非名家|4,8,18,25|16–18|提前一两个小时倒出来|两三天
za|南非中等的|1,3,8,12|16–17|提前半个小时开瓶|两三天
tannat|乌拉圭丹娜|2,4,10,15|16–18|提前一个小时倒出来|三天
cn-top|中国名家|3,5,12,16|16–18|提前一个小时倒出来|两三天
cn-mid|中国中等的|2,3,7,10|16–18|提前半个小时开瓶|两三天
plain|平价日常（不管哪国）|0,1,3,4|15–17|不用醒|两三天
fizz|带气泡的红|0,0,1,2|8–12|不用醒，冰透了喝|当天喝完
sweet|带甜的红|1,3,10,20|14–16|不用醒|一个星期'''
t = {}
for l in T.split('\n'):
    p = l.split('|'); t[p[0]] = {'zh': p[1], 'win': [int(x) for x in p[2].split(',')], 'c': p[3], 'air': p[4], 'keep': p[5]}
json.dump(t, open(f'{H}/类型.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
R = [
 {'id': '1855', 'zh': '1855 列级庄', 'lv': ['一级', '二级', '三级', '四级', '五级']},
 {'id': 'stem', 'zh': '圣埃美隆列级', 'lv': ['一级 A', '一级', '列级']},
 {'id': 'graves', 'zh': '格拉夫列级', 'lv': ['列级']},
 {'id': 'cb', 'zh': '中级庄', 'lv': ['特等', '优等', '中级庄']},
 {'id': 'burg', 'zh': '勃艮第', 'lv': ['特级园', '一级园', '村级', '大区级']},
 {'id': 'bojo', 'zh': '博若莱', 'lv': ['特级村', '村庄级', '大区级']},
 {'id': 'docg', 'zh': '意大利 DOCG', 'lv': ['DOCG']},
 {'id': 'rioja', 'zh': '里奥哈年头', 'lv': ['特级珍藏', '珍藏', '陈酿', '年轻酒']},
 {'id': 'vp', 'zh': '西班牙单一庄园', 'lv': ['VP']},
 {'id': 'langton', 'zh': '兰顿分级（澳大利亚，2023 年版）', 'lv': ['第一档', '第二档']},
 {'id': 'nx', 'zh': '宁夏列级酒庄', 'lv': ['一级', '二级', '三级', '四级', '五级']},
]
json.dump(R, open(f'{H}/分级.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(len(g), '种葡萄', len(names), '个叫法；', len(t), '种适饮类型')
p = f'{H}/产区.json'
if os.path.exists(p):
    miss = {}
    for r in json.load(open(p, encoding='utf-8')):
        for x in r['reds']:
            if x not in names: miss[x] = miss.get(x, 0) + 1
    print('产区里还对不上的：', miss)

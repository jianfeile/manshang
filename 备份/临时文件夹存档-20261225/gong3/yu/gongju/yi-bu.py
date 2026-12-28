# -*- coding: utf-8 -*-
"""红酒页小词表第二批（zi/hong-ci-bu.json 252 条）的法文、英文，一行一条：序号|法文|英文。跑一次写出 out/<语言>/hong-ci-bu.json"""
import json, os
Y = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
D15 = 'Passé quinze ans, laissez la bouteille debout une nuit, versez doucement pour garder le dépôt au fond, et ne l’aérez pas trop.'
E15 = 'Past fifteen years, stand the bottle up overnight, pour slowly to leave the sediment behind, and don’t give it long in the air.'
T = r'''
0|Bordeaux rive gauche|Bordeaux Left Bank
1|Bordeaux rive droite|Bordeaux Right Bank
2|Bourgogne rouge|Red Burgundy
3|Rouges de Loire|Loire reds
4|Languedoc et Roussillon|Languedoc and Roussillon
5|Chianti Classico et reste de la Toscane|Chianti Classico and the rest of Tuscany
6|Bolgheri et la côte|Bolgheri and the coast
7|Valpolicella et Amarone|Valpolicella and Amarone
8|Taurasi et Campanie|Taurasi and Campania
9|Napa et Sonoma|Napa and Sonoma
10|Pinot noir de l’Oregon|Oregon Pinot Noir
11|Centre du Chili|Central Chile
12|Barossa et McLaren Vale|Barossa and McLaren Vale
13|Shiraz du Victoria|Victoria Shiraz
14|Côte de l’Afrique du Sud|Coastal South Africa
15|Ningxia, au pied du Helan|Ningxia, eastern foot of Helan
16|Provence et Bandol|Provence and Bandol
17|Reste de la Californie|Rest of California
18|Carafez-le deux heures avant. Sans carafe, servez-le dans de grands verres.|Decant it two hours ahead. No decanter? Use big glasses.
19|prix avant remise|price before discount
20|en promotion, sous-région non précisée|on offer, sub-region not given
21|Versez, faites tourner le verre, attendez un quart d’heure.|Pour, swirl, give it fifteen minutes.
22|Aérez-le une à deux heures avant.|Let it breathe for an hour or two first.
23|Servez-le dans de grands verres et laissez-le une heure.|Pour it into big glasses and leave it an hour.
24|Bouteille debout une nuit, puis versez doucement, sans trop aérer.|Stand the bottle up overnight, pour slowly, and don’t give it long in the air.
25|Il y a du dépôt.|There’s sediment.
26|JD.com, d’après un coffret de deux à 1~178~yuans (un 2022, un 2021)|JD.com, from a gift box of two at 1,178~yuan (one 2022, one 2021)
27|JD.com, d’après un lot de six à 808~yuans|JD.com, from a six-pack at 808~yuan
28|JD.com, coffret d’une bouteille (vu sur Smzdm)|JD.com, single-bottle gift box (seen on Smzdm)
29|JD.com, d’après six bouteilles de Helan Hong 1200 à 718~yuans avec coupon|JD.com, from six bottles of Helan Hong 1200 at 718~yuan with a coupon
30|ancien prix, 2022|old price, 2022
31|JD.com, une autre annonce (vu sur Smzdm)|JD.com, another listing (seen on Smzdm)
32|Prix public (cité par Decanter China)|Retail price (reported by Decanter China)
33|prix cité dans un article, alors épuisé|price from an article, sold out at the time
34|Maigoo, d’après un lot de six à 977~yuans|Maigoo, from a six-pack at 977~yuan
35|JD.com, boutique Xiaopi, d’après un lot de six à 4~368~yuans|JD.com, Xiaopi store, from a six-pack at 4,368~yuan
36|Une autre boutique en ligne (vu sur Maigoo)|Another online shop (seen on Maigoo)
37|Boutique officielle, d’après un lot de six à 468~yuans (vu sur Maigoo)|Official store, from a six-pack at 468~yuan (seen on Maigoo)
38|prix cité dans un article|price from an article
39|JD.com, boutique officielle (cité par Decanter China)|JD.com, official store (reported by Decanter China)
40|prix cité dans un article, sans dire si c’est la réserve|price from an article, not clear if it’s the reserve
41|Laissez-le une heure environ dans de grands verres.|Leave it in big glasses for about an hour.
42|Maigoo, d’après un lot de six à 540~yuans|Maigoo, from a six-pack at 540~yuan
43|Le 2018, carafez-le une heure avant. Le 2021 est encore serré~: comptez deux heures.|Decant the 2018 an hour ahead. The 2021 is still tight, so give it two.
44|JD.com, d’après un lot de six à 988~yuans|JD.com, from a six-pack at 988~yuan
45|JD.com, d’après un coffret de deux à 399~yuans|JD.com, from a gift box of two at 399~yuan
46|JD.com, d’après un coffret de deux à 1~378~yuans|JD.com, from a gift box of two at 1,378~yuan
47|JD.com, d’après un lot de six à 4~218~yuans|JD.com, from a six-pack at 4,218~yuan
48|Taobao, en coffret (vu sur Smzdm)|Taobao, gift box (seen on Smzdm)
49|prix de 2023|2023 price
50|prix de 2021|2021 price
51|Ouvrez et servez dans de grands verres, sans longue aération.|Open it, pour into big glasses and drink. No long decanting.
52|Tmall, sélection maison (vu sur Smzdm)|Tmall Select (seen on Smzdm)
53|prix cité en 2020|price reported in 2020
54|ancien prix, 2021|old price, 2021
55|Versez dans un grand verre, faites tourner, c’est prêt.|Pour into a big glass, give it a swirl and it’s ready.
56|JD.com, d’après un lot de six à 235~yuans|JD.com, from a six-pack at 235~yuan
57|Pinduoduo (vu sur Smzdm)|Pinduoduo (seen on Smzdm)
58|Pas besoin d’aérer~: une demi-heure au frigo, puis servez.|No need to decant. Half an hour in the fridge, then pour.
59|prix de départ affiché|starting price on the page
60|Pas besoin de carafe~: quelques tours dans le verre et il s’ouvre.|No decanter needed. A few swirls in the glass and it opens up.
61|Vu sur Smzdm («~Dongfang Chuanqi~»)|Seen on Smzdm (“Dongfang Chuanqi”)
62|d’après une caisse, coupon déduit|from a case price, coupon applied
63|Carafez-le une demi-heure avant.|Decant it half an hour ahead.
64|sans coffret|no gift box
65|Boutique officielle Loulan, d’après un coffret cuir de deux à 1~338~yuans (vu sur Maigoo)|Loulan official store, from a leather box of two at 1,338~yuan (seen on Maigoo)
66|Boutique officielle Changyu (vu sur Maigoo)|Changyu official store (seen on Maigoo)
67|JD.com, d’après un lot de six à 529~yuans|JD.com, from a six-pack at 529~yuan
68|JD.com, d’après un lot de six à 535~yuans|JD.com, from a six-pack at 535~yuan
69|JD.com, d’après un lot de six en promotion à 498~yuans|JD.com, from a six-pack on offer at 498~yuan
70|en promotion, à l’unité|on offer, single bottle
71|Boutique officielle Torres (vu sur Maigoo)|Torres official store (seen on Maigoo)
72|vendu en Chine sous le nom «~Chi Teng~»|sold in China as “Chi Teng”
73|d’après une caisse de 12|from a case of 12
74|Une demi-heure en carafe ou dans de grands verres.|Half an hour in a decanter or in big glasses.
75|Le domaine conseille de le carafer.|The winery suggests decanting it first.
76|Versez dans un grand verre, faites tourner, attendez quelques minutes.|Pour into a big glass, swirl, wait a few minutes.
77|2 bouteilles restantes|2 bottles left
78|Un site espagnol conseille de le carafer une heure avant. Une vieille bouteille, autour de 2000~: debout une demi-journée, puis versez doucement pour garder le dépôt au fond.|A Spanish online shop says to decant it an hour ahead. An old bottle, from around 2000, should stand upright for half a day; then pour slowly to leave the sediment behind.
79|sous douane, d’après le prix d’une caisse|in bond, from a case price
80|Selección Especial|Selección Especial
81|version AI135|the AI135 version
82|Crianza, d’après le prix d’une caisse|Crianza, from a case price
83|d’après un achat de deux, offre expirée|from a two-item deal, now expired
84|Boutique en ligne de Georges Duboeuf|Georges Duboeuf online shop
85|Ouvrez-le une heure avant.|Open it an hour ahead.
86|prix membre|members’ price
87|Le domaine conseille de le carafer au moins 1~heure avant.|The winery suggests at least 1~hour in a decanter.
88|JD.com, vente directe (vu sur Smzdm)|JD.com, sold by JD (seen on Smzdm)
89|première commande, remises déduites|first-order and subsidy discounts applied
90|Tarif relevé par Bordoverview|Bordoverview price list
91|en primeur, pas encore en bouteille|en primeur, not bottled yet
92|appelé Carnuntum Rot sur le site du domaine|called Carnuntum Rot on the winery’s site
93|Waitrose (supermarché britannique)|Waitrose (UK supermarket)
94|Asda (supermarché britannique)|Asda (UK supermarket)
95|Sainsbury’s (supermarché britannique)|Sainsbury’s (UK supermarket)
96|en promotion, affiché épuisé|on offer, marked sold out
97|en promotion, prix de départ|on offer, starting price
98|vieille bouteille gardée au domaine|old bottle kept back by the winery
99|Prix conseillé Penfolds (cité par une revue de vin)|Penfolds recommended price (reported by a wine magazine)
100|prix conseillé en zone euro|recommended price, eurozone
101|prix conseillé au Royaume-Uni|recommended price, UK
102|en primeur, pas encore livré|en primeur, not delivered yet
103|Jeune, ouvrez-le trois heures avant. @D|Young, open it three hours ahead. @E
104|offre de Noël|Christmas offer
105|Vinothèque de Bordeaux (caviste bordelais)|Vinothèque de Bordeaux (wine shop in Bordeaux)
106|en primeur|en primeur
107|Jeune, débouchez-le trois heures avant. @D|Young, pull the cork three hours ahead. @E
108|Carafez-le une à deux heures avant.|Decant it an hour or two ahead.
109|Après 2015~: deux heures en carafe. De 1982 à 2015~: débouchez deux heures avant, sans carafer. Plus vieux~: ouvrez et servez.|After 2015, two hours in a decanter. From 1982 to 2015, pull the cork two hours ahead and leave it in the bottle. Older than that, open and drink.
110|Moins de dix ans~: au moins une heure en carafe. Plus vieux~: ouvrez et servez, sans le transvaser.|Under ten years old, at least an hour in a decanter. Older bottles, open and drink; don’t pour them back and forth.
111|Cave Ruthène (caviste français)|Cave Ruthène (French wine shop)
112|Laforêt, demi-bouteille, vendue par 6 au minimum|Laforêt, half bottle, minimum order 6
113|sous douane, magnum|in bond, magnum
114|cuvée Près le Cellier|the Près le Cellier bottling
115|prix de départ sur le site officiel|starting price on the official site
116|sous douane|in bond
117|cuvée moins chère du même domaine|a lower-priced bottling from the same winery
118|Carafez-le une à deux heures avant.|Decant it an hour or two ahead.
119|Ouvrez-le trois heures avant, qu’il respire.|Open it three hours ahead and let it breathe.
120|Prix public conseillé Penfolds (cité par The World of Fine Wine)|Penfolds recommended retail price (reported by The World of Fine Wine)
121|prix conseillé|recommended price
122|coffret|gift box
123|magnum|magnum
124|Servez-le dans de grands verres une demi-heure avant.|Pour it into big glasses half an hour ahead.
125|prix avant remise, épuisé|full price, sold out
126|Heinemann (boutiques d’aéroport allemandes, en ligne)|Heinemann (German airport shops, online)
127|à retirer à l’aéroport|collect at the airport
128|121 les deux|121 for two
129|Le bouchon en verre referme bien. Au frigo, à finir sous deux jours.|The glass stopper seals tight again. Keep it in the fridge and finish within two days.
130|Pas de longue aération~: versez et attendez un peu, que l’alcool se dissipe.|No long decanting. Pour it and wait a little, so the alcohol blows off.
131|J.J. Buckley (négociant américain)|J.J. Buckley (US wine merchant)
132|vieux millésime|old vintage
133|cuvée Première Vendange, même domaine|Première Vendange, same winery
134|Monoprix (supermarché français, prix envoyé par un internaute)|Monoprix (French supermarket, price uploaded by a user)
135|Le domaine conseille de le déboucher 3~heures avant.|The winery suggests pulling the cork 3~hours ahead.
136|Le supermarché conseille de le passer d’abord en carafe.|The supermarket suggests decanting it first.
137|Carafez-le une à deux heures avant.|Decant it an hour or two ahead.
138|prix du millésime 2017|price for the 2017 vintage
139|prix remisé|discounted price
140|Jeune, il lui faut quelques heures d’air, dit le marchand. @D|The shop says a young bottle wants a few hours of air. @E
141|Le caviste conseille de l’ouvrir 3~heures avant, ou de le carafer.|The wine shop says to open it 3~hours ahead, or decant it.
142|ancienne version, étiquetée Ventoux|older version, labelled Ventoux
143|Sans soufre ajouté~: à finir le jour même. S’il en reste, rebouchez, mettez au frigo, et ne dépassez pas le lendemain.|No added sulphur, so finish it the day you open it. Cork any leftovers, keep them in the fridge and don’t go past the next day.
144|Carafez-le une heure avant~; un site marchand dit la même chose.|Decant it an hour ahead; an online shop says the same.
145|Passé dix ans, il y a du dépôt~: bouteille debout un jour avant de servir.|Past ten years there’s sediment. Stand it up for a day before pouring.
146|cuvée Pierres Rouges, même domaine|Pierres Rouges, same winery
147|Non filtré~: du dépôt après quelques années, versez doucement.|Unfiltered, so expect sediment after a few years. Pour gently.
148|Un peu plus d’une heure en carafe.|A bit over an hour in a decanter.
149|Non filtré, il peut y avoir du dépôt~: laissez la dernière gorgée au fond.|Unfiltered. There may be sediment, so leave the last mouthful in the bottle.
150|Non filtré, avec du dépôt~: bouteille debout un jour, puis versez doucement.|Unfiltered, with sediment. Stand it up for a day, then pour slowly.
151|Carafez-le un peu plus d’une heure avant.|Decant it a bit over an hour ahead.
152|d’après une caisse de 6|from a case of 6
153|cuvée réserve, affichée épuisée|reserve bottling, marked sold out
154|Ouvrez-le une demi-heure avant.|Open it half an hour ahead.
155|Carafez-le deux heures avant.|Decant it two hours ahead.
156|Jeune, carafez-le l’après-midi pour le soir. @D|Young, decant it in the afternoon for the evening. @E
157|en promotion, en rupture|on offer, out of stock
158|version Salento|Salento version
159|version bio|organic version
160|Manduria Riserva|Manduria Riserva
161|cuvée La Vitalità, momentanément indisponible|La Vitalità bottling, out of stock for now
162|vendu sous le nom «~Dimonios~»|sold with “Dimonios” in the name
163|ancien prix, 2020|old price, 2020
164|prix remisé, épuisé|discounted price, sold out
165|JD.com, boutique officielle Rawson’s Retreat (vu sur Maigoo)|JD.com, Rawson’s Retreat official store (seen on Maigoo)
166|Revue The World of Fine Wine|The World of Fine Wine magazine
167|La méthode du domaine~: versez-en un peu pour que le vin descende à mi-goulot, refermez bien, secouez fort 5~secondes tête en bas, ouvrez pour laisser sortir le gaz, et recommencez une fois.|The winery’s own method: pour off a little so the wine sits halfway down the neck, close it tight, shake hard upside down for 5~seconds, open to let the gas out, then do it once more.
168|Prix conseillé Penfolds (zone euro)|Penfolds recommended price (eurozone)
169|d’après un lot de deux|from a two-bottle price
170|édition spéciale Legacy|Legacy special edition
171|Jeune, carafez-le le matin pour le dîner. Un vieux millésime, laissez la bouteille debout une nuit, puis versez doucement pour garder le dépôt au fond.|Young, decant it in the morning for dinner. With an old vintage, stand the bottle up overnight, then pour slowly to leave the sediment behind.
172|Une heure en carafe.|An hour in a decanter.
173|Il y a du dépôt. Mettez la bouteille debout la veille au soir, et arrêtez de verser quand il reste un centimètre.|There’s sediment. Stand the bottle up the night before and stop pouring with a centimetre left.
174|vendu sous le nom «~Château Rouge~»|listed as “Château Rouge”
175|étiquette en édition spéciale|special-edition label
176|prix remisé, momentanément indisponible|discounted price, out of stock for now
177|The Liquor Barn (caviste américain)|The Liquor Barn (US liquor store)
178|Jeune, une heure en carafe. @D|Young, an hour in a decanter. @E
179|Pas besoin d’aérer~: passez-le un moment au frigo avant de servir.|No need to decant. Give it a spell in the fridge first.
180|Pas besoin d’aérer~: ouvrez et versez.|No need to decant. Open and pour.
181|Rebouchez, mettez au frigo, à finir en quelques jours.|Cork it, keep it in the fridge, finish within a few days.
182|Wine Anthology (caviste américain)|Wine Anthology (US wine shop)
183|Bird Rock Fine Wine (caviste américain)|Bird Rock Fine Wine (US wine shop)
184|Revue Wine Spectator|Wine Spectator magazine
185|une autre fetească neagră du même domaine|another Fetească Neagră from the same winery
186|Vinello (caviste en ligne allemand), autre annonce du même nom|Vinello (German online wine shop), another listing with the same name
187|BGWM (caviste en ligne britannique)|BGWM (UK online wine shop)
188|d’après une caisse de 6|from a case of 6
189|Vinello (caviste en ligne allemand), 56,88~€ les 6|Vinello (German online wine shop), €56.88 for 6
190|cubi de 3~litres|3-litre box
191|prix cité en juillet 2026|price reported in July 2026
192|Prix au restaurant (cité par Haber Gazetesi, Turquie)|Restaurant price (reported by Haber Gazetesi, Turkey)
193|prix au restaurant|restaurant price
194|Asda, Royaume-Uni (vu sur le comparateur Trolley)|Asda, UK (seen on price-comparison site Trolley)
195|Savers, Royaume-Uni (vu sur le comparateur Trolley)|Savers, UK (seen on price-comparison site Trolley)
196|cuvée de base|standard bottling
197|ancienne étiquette, mention Livermore Valley|old label, says Livermore Valley
198|4 petites bouteilles, en promotion|4 small bottles, on offer
199|Un peu plus d’une demi-heure en carafe.|A bit over half an hour in a decanter.
200|en promotion, vendu sous l’ancien nom Araujo|on offer, listed under the old name Araujo
201|Ouvrez-le un peu plus d’une demi-heure avant.|Open it a bit over half an hour ahead.
202|prix de départ sur le site officiel, tous millésimes confondus|starting price on the official site, not split by vintage
203|sous douane au Royaume-Uni, d’après une caisse de 12|UK in-bond price, from a case of 12
204|en primeur, sous douane au Royaume-Uni, d’après une caisse|UK in-bond en primeur price, from a case price
205|d’après une caisse en promotion|from a case on offer
206|ni millésime ni région précisés|no vintage or region given
207|demi-bouteille, sous douane au Royaume-Uni, d’après une caisse|half bottle, UK in-bond price, from a case price
208|en boîte métal|in a tin
209|Site du domaine (Afrique du Sud)|Winery website (South Africa)
210|Une demi-heure à deux heures en carafe, d’après le domaine.|Half an hour to two hours in a decanter, says the winery.
211|le rouge classique de la gamme|the classic red of the range
212|d’après une caisse en promotion|from a case on offer
213|Cold Storage (supermarché de Singapour)|Cold Storage (Singapore supermarket)
214|bouteille d’un litre|one-litre bottle
215|Iceland (supermarché britannique)|Iceland (UK supermarket)
216|Vu sur Trolley (supermarché britannique)|Seen on Trolley (UK supermarket)
217|petite bouteille|small bottle
218|Pas besoin d’aérer~: un peu plus d’une heure au frigo, et servez.|No need to decant. A bit over an hour in the fridge, then drink.
219|Boutique Jacob’s Creek (vu sur Maigoo)|Jacob’s Creek store (seen on Maigoo)
220|Prix conseillé Penfolds (Royaume-Uni)|Penfolds recommended price (UK)
221|Smzdm (boutique non précisée)|Smzdm (shop not named)
222|prix de départ, non daté|starting price, undated
223|Carafez-le un peu plus d’une heure avant.|Decant it a bit over an hour ahead.
224|JD.com, prix membre (vu sur Smzdm)|JD.com, members’ price (seen on Smzdm)
225|d’après une caisse au prix membre|from a case at members’ price
226|Carafez-le deux heures avant.|Decant it two hours ahead.
227|Une heure en carafe avant de servir.|An hour in a decanter before serving.
228|Blog du critique John Schreiner|Wine critic John Schreiner’s blog
229|Une à deux heures en carafe.|An hour or two in a decanter.
230|magnum, en promotion|magnum, on offer
231|Une heure environ en carafe.|About an hour in a decanter.
232|ancienne promotion|old offer price
233|Une heure en carafe.|An hour in a decanter.
234|Ouvrez-le un quart d’heure avant.|Open it fifteen minutes ahead.
235|d’après le prix d’une caisse, non daté|from a case price, undated
236|Pas besoin d’aérer, dit le domaine~: ouvrez et servez.|No need to decant, says the winery. Open and drink.
237|Vintage Wine Cellars (caviste américain)|Vintage Wine Cellars (US wine shop)
238|Marquis Wine Cellars (caviste de Vancouver)|Marquis Wine Cellars (Vancouver wine shop)
239|taxes comprises|tax included
240|Carafez-le une heure et demie à deux heures avant. Sans carafe, servez-le dans de grands verres.|Decant it an hour and a half to two hours ahead. No decanter? Use big glasses.
241|JD.com, d’après un lot de six à 129~yuans|JD.com, from a six-pack at 129~yuan
242|prix le plus bas|lowest price
243|JD.com, d’après un lot de six à 258~yuans|JD.com, from a six-pack at 258~yuan
244|Boutique Changyu Afip (vu sur Maigoo)|Changyu Afip store (seen on Maigoo)
245|prix de départ, en coffret|starting price, gift box
246|Maigoo, une autre annonce|Maigoo, another listing
247|millésime au hasard|vintage not guaranteed
248|Maigoo, d’après un lot de six à 213~yuans|Maigoo, from a six-pack at 213~yuan
249|Une heure en carafe. Sans carafe, servez-le dans de grands verres.|An hour in a decanter. No decanter? Use big glasses.
250|Ouvrez-le l’après-midi, servez-le au dîner.|Open it in the afternoon, pour it at dinner.
251|prix de précommande, affiché épuisé|pre-order price, marked sold out
'''
ks = list(json.load(open(Y + 'zi/hong-ci-bu.json', encoding='utf-8'))); F, E = {}, {}
for l in T.strip().split('\n'):
    i, f, e = l.split('|'); F[ks[int(i)]] = f.replace('@D', D15); E[ks[int(i)]] = e.replace('@E', E15)
assert len(F) == len(ks) == 252, (len(F), len(ks))
for l, d in (('fr', F), ('en', E)): json.dump({k: d[k] for k in ks}, open(f'{Y}out/{l}/hong-ci-bu.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
for i in (0, 26, 72, 103, 167, 211, 251): print(ks[i], '→', F[ks[i]][:90], '/', E[ks[i]][:90])

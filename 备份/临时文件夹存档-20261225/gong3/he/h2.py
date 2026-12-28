from ti import sub
sub('hong.js',[
 # 相邻两个字母打反了只算错一处
 ("const near = (a, b, m) => { if (Math.abs(a.length - b.length) > m) return false; let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; } return p[b.length] <= m; }",
  "const near = (a, b, m) => { if (Math.abs(a.length - b.length) > m) return false; let o = [], p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) { q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) q[j] = Math.min(q[j], o[j - 2] + 1); } o = p; p = q; } return p[b.length] <= m; }"),
 ("纳娜那,","纳娜讷,"),
 ("  /* 酒标上谁都有的话，搜的时候当没看见 */","""  /* 打拼音的 */
  const PY = Object.fromEntries('lafei拉菲,latu拉图,mutong木桐,mage玛歌,houbowang侯伯王,baitusi柏图斯,petusi柏图斯,ouxiu欧颂,ousong欧颂,baima白马,jinzhong金钟,longchuan龙船,kangdi康帝,luomannikangdi罗曼尼康帝,benfu奔富,huangwei黄尾,huangweidaishu黄尾袋鼠,jiekasi杰卡斯,zhangyu张裕,changcheng长城,wangchao王朝,weilong威龙,tonghua通化,maotai茅台,jiebaina解百纳,jiabeilan加贝兰,yinsegaodi银色高地,xige西鸽,yuge玉鸽,longyu龙谕,aoyun敖云,longdai瓏岱,niya尼雅,tiansai天塞,moguzhuang摩高,mogao莫高,ganlu干露,hongmogui红魔鬼,mengtesi蒙特斯,huolinghun活灵魂,zuopinyihao作品一号,xiaoying啸鹰,xiaolafei小拉菲,taolesi桃乐丝,jiaya嘉雅,xikaya西施佳雅,falanxi法国,faguo法国,yidali意大利,xibanya西班牙,putaoya葡萄牙,deguo德国,aodaliya澳大利亚,xinxilan新西兰,meiguo美国,zhili智利,agenting阿根廷,nanfei南非,zhongguo中国,boerduo波尔多,bogendi勃艮第,luohe罗讷河谷,bolialei波亚克,boyake波亚克,ningxia宁夏,helanshan贺兰山,shandong山东,yantai烟台,penglai蓬莱,xinjiang新疆,yunnan云南,hebei河北,huailai怀来,napa纳帕,jiazhou加州,liaoha里奥哈,liaohua里奥哈,baluoluo巴罗洛,jiandi基安蒂,chixiazhu赤霞珠,meiluo梅洛,xila西拉,heipinuo黑皮诺,pinlizhu品丽珠,shelongzhu蛇龙珠,maselan马瑟兰,jiameinuo佳美娜,jiameina佳美娜,maerbeike马尔贝克,gehaina歌海娜,danpo丹魄,neibiaoluo内比奥罗,xiangbin香槟'.split(',').map(x => [x.match(/^[a-z]+/)[0], x.replace(/^[a-z]+/, '')]));
  /* 酒标上谁都有的话，搜的时候当没看见 */"""),
 ("let k = cutT(t.replace(NOISE, ' ')); if (!k.length) k = cutT(t);","let k = cutT(t.replace(NOISE, ' ')).map(x => PY[x] && !WS.some(w => w.hay.includes(x)) ? PY[x] : x); /* 有的词带个尾巴：法国的、玛歌村 */ k = k.map(x => zhc.test(x) && x.length > 1 && !WS.some(w => has(w, x)) && /(?:的|款|酒|村|镇|产区|牌子?)$/.test(x) ? x.replace(/(?:的|款|酒|村|镇|产区|牌子?)$/, '') : x);"),
 ("if (z.includes(c)) return true;","if (z.includes(c)) return (w.cx = k, true);"),
 ("return m === 4 && zhc.test(q) && w.nm.some(x => zhc.test(x) && can(x).startsWith(c)) ? 1.5 : m; };","return m === 4 && zhc.test(q) ? w.nm.some(x => zhc.test(x) && can(x).startsWith(c)) ? 1.5 : w.nm.some(x => zhc.test(x) && can(x).includes(c)) ? 2.5 : m : m; };"),
 ("const places = o => { const q = sq(o.k.join('')), c = can(q),","const places = o => { const q = sq(o.k.join('')).replace(/^(..+)(?:产区|地区|法定)$/, '$1'), c = can(q),"),
 ("x.c.some(t => t === c || t.length > 2 && near(t, c, 1)) ? 3 : 9","x.c.some(t => t === c) ? 2 : x.c.some(t => t.length > 2 && near(t, c, 1)) ? 3 : 9"),
 ("[/送礼|送人|送长辈|送领导|送爸|送妈|过节|拜年|礼品|礼盒/, 'song']","[/送礼|^送|送给|送人|过节|拜年|礼品|礼盒|礼物|请客|宴客/, 'song']"),
 ("[/国内|京东|天猫|淘宝/, 'guo']]","[/国内|京东|天猫|淘宝/, 'guo'], [/甜/, 't:tian'], [/酸/, 't:suan'], [/浓|厚重|饱满/, 't:hou'], [/清爽|轻|淡/, 't:qing'], [/气泡|带气/, 't:qi']]"),
 ("WHITE = /白葡萄酒|干白|白酒|冰酒|冰白|起泡酒|气泡酒|香槟酒|桃红|粉红|甜白|贵腐|雷司令|霞多丽|长相思|white wine|vin blanc|champagne|ice ?wine|prosecco/","WHITE = /白葡萄酒|干白|白酒|冰酒|冰白|起泡|气泡酒|香槟|桃红|粉红|甜白|贵腐|雷司令|霞多丽|长相思|灰皮诺|琼瑶浆|滴金|伊甘|莫斯卡托|普罗塞克|white wine|vin blanc|champagne|ice ?wine|prosecco|riesling|chardonnay|sauvignon blanc|yquem|moscato/"),
 ("if (white || (d || ks.length) && (o.loose || o.drop.length)) { o.l = []; o.more = []; }","if (white && !(rs[0] && rs[0][0] === 0) || (d || ks.length) && (o.loose || o.drop.length)) { o.l = []; o.more = []; }"),
 ("return { s, o, rs, gs, d, ks, white }","return { s, o, rs: white ? rs.filter(x => !x[0]) : rs, gs: white ? [] : gs, d, ks: white ? [] : ks, white }"),
 ("o.none ? '再加上酒名或者产区，比如“拉菲 2010”。'","o.none ? `${o.y ? '' : `这里 ${WS.length} 款都是红酒。`}再加上酒名或者产区，比如“拉菲 2010”。`"),
 ("...ks.map(k => row(`data-kit=\"${k}\"`, (KIT[k][2] ? '配' : '') + KIT[k][0], '点了就只摆这些', `${WS.filter(KIT[k][1]).length} 款`))","...ks.map(k => { const t = k.startsWith('t:') && TASTE[k.slice(2)], [z, f] = t || KIT[k]; return row(t ? `data-t=\"${k.slice(2)}\"` : `data-kit=\"${k}\"`, (!t && KIT[k][2] ? '配' : '') + z, '点了就只摆这些', `${WS.filter(f).length} 款`); })"),
 ("if (d.kit) return only(","if (d.t) return only({ t: d.t, q: '' }); if (d.kit) return only("),
 ("return only(ks.length ? { k: ks[0], q: '' } : { f: d[0], q: '' });","return only(d ? { f: d[0], q: '' } : ks[0].startsWith('t:') ? { t: ks[0].slice(2), q: '' } : { k: ks[0], q: '' });"),
])

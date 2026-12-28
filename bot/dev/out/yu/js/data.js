/* 原料与酒单。毫升数以 IBA（国际调酒师协会）官网为准；src 不是 iba 的另有出处。
   约 = IBA 只写“少许 / 加满 / 几滴”，这里给的是常用量。 */
(() => {
  /* id: [中文, 英文, 分类, 酒精度%, 糖g/100ml, 酸g/100ml, 苦0-5, 密度, 5cm厚背光颜色, 质地, 气泡, 家里可以换成] */
  const R = {
    gin: ['金酒', 'Gin', '基酒', 40, 0, 0, .5, .948, '#fbfdfc', 'clear', 0, '伏特加泡几颗压碎的杜松子'],
    vodka: ['伏特加', 'Vodka', '基酒', 40, 0, 0, 0, .948, '#fcfdfd', 'clear', 0, '味道清淡的白朗姆'],
    citron: ['柠檬伏特加', 'Vodka citron', '基酒', 40, 0, 0, .2, .948, '#fbfcf4', 'clear', 0, '伏特加加一条柠檬皮'],
    rum: ['白朗姆', 'White rum', '基酒', 40, 0, 0, 0, .948, '#fcfbf2', 'clear', 0, '卡莎萨或伏特加'],
    darkrum: ['黑朗姆', 'Dark rum', '基酒', 40, .5, 0, .8, .945, '#7a3410', 'tinted', 0, '陈年朗姆加一点红糖水'],
    amberrum: ['琥珀朗姆', 'Amber rum', '基酒', 40, .3, 0, .5, .946, '#d08a32', 'tinted', 0, '白朗姆加一点黑朗姆'],
    cachaca: ['卡莎萨', 'Cachaça', '基酒', 40, 0, 0, .2, .948, '#fbfaf0', 'clear', 0, '白朗姆'],
    tequila: ['龙舌兰', 'Tequila', '基酒', 40, 0, 0, .5, .948, '#fbfaf0', 'clear', 0, '梅斯卡尔，会多出烟熏味'],
    bourbon: ['波本威士忌', 'Bourbon', '基酒', 43, 0, 0, .8, .942, '#d27a22', 'tinted', 0, '黑麦威士忌'],
    rye: ['黑麦威士忌', 'Rye whiskey', '基酒', 43, 0, 0, 1, .942, '#cc7420', 'tinted', 0, '波本威士忌'],
    scotch: ['苏格兰威士忌', 'Blended Scotch', '基酒', 40, 0, 0, .8, .945, '#dc9a40', 'tinted', 0, '不带烟熏味的威士忌'],
    islay: ['艾雷岛威士忌', 'Islay single malt', '基酒', 43, 0, 0, 1.2, .942, '#e0a850', 'tinted', 0, '任何重泥煤威士忌'],
    cognac: ['干邑白兰地', 'Cognac', '基酒', 40, .5, 0, .6, .947, '#cf7a24', 'tinted', 0, '其他白兰地'],
    campari: ['金巴利', 'Campari', '利口酒', 25, 24, 0, 5, 1.066, '#d4101c', 'tinted', 0, '阿佩罗，没那么苦，酒劲不到一半'],
    aperol: ['阿佩罗', 'Aperol', '利口酒', 11, 23.4, 0, 2.5, 1.075, '#f5500f', 'tinted', 0, '金巴利兑一半橙汁'],
    svermouth: ['甜味美思', 'Sweet vermouth', '葡萄酒和清酒', 15, 14.5, .45, 2, 1.038, '#8e2c16', 'tinted', 0, '波特酒加两甩苦精'],
    dvermouth: ['干味美思', 'Dry vermouth', '葡萄酒和清酒', 18, 3, .5, 1.2, .99, '#f6eec0', 'tinted', 0, '干型雪莉或干白'],
    triple: ['橙皮酒', 'Triple sec', '利口酒', 38, 25, 0, .5, 1.05, '#fcfbf4', 'clear', 0, '别的橙皮利口酒'],
    curacao: ['蓝橙酒', 'Blue curaçao', '利口酒', 21, 24.6, 0, .5, 1.07, '#0f6fdc', 'tinted', 0, '橙皮酒加一滴蓝色食用色素'],
    kahlua: ['咖啡利口酒', 'Coffee liqueur', '利口酒', 16, 39, .2, 2, 1.13, '#2c130a', 'tinted', 0, '浓咖啡加红糖和朗姆'],
    maraschino: ['黑樱桃酒', 'Maraschino', '利口酒', 32, 35, 0, .4, 1.09, '#fbfaf6', 'clear', 0, '樱桃白兰地'],
    chartreuse: ['绿查特酒', 'Green Chartreuse', '利口酒', 55, 25, 0, 2, 1.01, '#c8dc4e', 'tinted', 0, '法国蒿草酒 Génépy，酒劲小一些'],
    violette: ['紫罗兰酒', 'Crème de violette', '利口酒', 20, 30, 0, .3, 1.1, '#6a3fb4', 'tinted', 0, '接骨木花酒，颜色会变淡'],
    mure: ['黑莓酒', 'Crème de mûre', '利口酒', 15, 40, .4, .5, 1.14, '#6e0f3a', 'tinted', 0, '黑加仑利口酒'],
    bitters: ['苦精', 'Angostura bitters', '苦精', 44.7, 4, 0, 5, .955, '#7a2408', 'tinted', 0, '别的芳香苦精，或橙味苦精'],
    prosecco: ['普罗塞克', 'Prosecco', '气泡', 11, 1.4, .6, .2, .995, '#f8edb8', 'tinted', 1, '任何干型起泡酒'],
    champagne: ['香槟', 'Champagne', '气泡', 12, .9, .7, .3, .993, '#f8e8ae', 'tinted', 1, '卡瓦或其他干型起泡酒'],
    soda: ['苏打水', 'Soda water', '气泡', 0, 0, 0, 0, .999, '#fbfdfd', 'clear', 1, '无糖气泡水'],
    tonic: ['汤力水', 'Tonic water', '气泡', 0, 8, .4, 2.5, 1.03, '#f8fcfd', 'clear', 1, '气泡水加糖浆和柠檬汁，没有苦味'],
    gingerbeer: ['姜汁啤酒', 'Ginger beer', '气泡', 0, 9, .4, .5, 1.034, '#f2e6b4', 'cloudy', 1, '干姜水加鲜姜汁'],
    gingerale: ['干姜水', 'Ginger ale', '气泡', 0, 9, .3, .2, 1.034, '#f4d896', 'tinted', 1, '雪碧加一点鲜姜汁'],
    cola: ['可乐', 'Cola', '气泡', 0, 10.6, .06, 1, 1.039, '#4a1a08', 'tinted', 1, '姜汁汽水，味道会不一样'],
    sprite: ['柠檬汽水', 'Lemon-lime soda', '气泡', 0, 10, .25, 0, 1.037, '#fbfdf8', 'clear', 1, '气泡水加糖浆和柠檬汁'],
    gfsoda: ['西柚汽水', 'Grapefruit soda', '气泡', 0, 9, .3, 1, 1.035, '#fbb8a4', 'tinted', 1, '西柚汁兑气泡水'],
    lime: ['青柠汁', 'Lime juice', '果汁', 0, 1.7, 6, .7, 1.035, '#dfe8a6', 'cloudy', 0, '柠檬汁'],
    lemon: ['柠檬汁', 'Lemon juice', '果汁', 0, 2.5, 6, .4, 1.035, '#f6eda8', 'cloudy', 0, '青柠汁'],
    oj: ['橙汁', 'Orange juice', '果汁', 0, 8.8, .8, .3, 1.045, '#ffa51c', 'juice', 0, '橘子汁'],
    cranberry: ['蔓越莓汁', 'Cranberry juice', '果汁', 0, 9.4, .7, 1, 1.04, '#c8183a', 'tinted', 0, '石榴汁兑一点柠檬汁'],
    pineapple: ['菠萝汁', 'Pineapple juice', '果汁', 0, 10.4, .8, 0, 1.05, '#f8dc58', 'juice', 0, '芒果汁兑一点柠檬汁'],
    grapefruit: ['西柚汁', 'Grapefruit juice', '果汁', 0, 7, 1.3, 1.6, 1.04, '#f8a078', 'juice', 0, '橙汁兑柠檬汁'],
    syrup: ['糖浆', 'Simple syrup', '糖浆', 0, 61.5, 0, 0, 1.23, '#fcfbf4', 'clear', 0, '白糖和热水 1:1 搅化'],
    honey: ['蜂蜜糖浆', 'Honey syrup', '糖浆', 0, 55, 0, 0, 1.2, '#eaa832', 'tinted', 0, '蜂蜜兑等量热水'],
    grenadine: ['红石榴糖浆', 'Grenadine', '糖浆', 0, 80, .4, 0, 1.3, '#c0081c', 'tinted', 0, '石榴汁和白糖 1:1 小火化开'],
    raspberry: ['覆盆子糖浆', 'Raspberry syrup', '糖浆', 0, 60, .5, 0, 1.24, '#d21846', 'tinted', 0, '覆盆子果酱兑热水过滤'],
    orgeat: ['杏仁糖浆', 'Orgeat', '糖浆', 0, 60, 0, 0, 1.23, '#f4ead2', 'cloudy', 0, '甜杏仁露加糖'],
    espresso: ['浓缩咖啡', 'Espresso', '其他', 0, 0, .4, 4, 1.02, '#24100a', 'tinted', 0, '很浓的速溶咖啡'],
    coconut: ['椰浆', 'Coconut cream', '其他', 0, 14, .1, 0, 1.03, '#fffaf0', 'opaque', 0, '椰奶加一点糖'],
    cream: ['淡奶油', 'Cream', '其他', 0, 3, .1, 0, .99, '#fff6e2', 'opaque', 0, '全脂牛奶，会稀一些'],
    egg: ['蛋清', 'Egg white', '其他', 0, .7, 0, 0, 1.035, '#f8f2dc', 'cloudy', 0, '可以不放，或用罐装鹰嘴豆水'],
  };
  const ING = {};
  for (const id in R) { const [zh, en, cat, abv, sugar, acid, bitter, density, color, look, fizz, sub] = R[id]; ING[id] = { id, zh, en, cat, abv, sugar, acid, bitter, density, color, look: look === 'juice' ? 'opaque' : look, juice: look === 'juice', fizz, sub }; }

  /* 香味只用这些词，方便筛选 */
  const TASTES = ['酸', '甜', '苦', '烈', '清爽', '果香', '草本', '辛香', '花香', '咖啡', '奶香', '气泡'];
  const BASES = { gin: '金酒', vodka: '伏特加', rum: '朗姆', tequila: '龙舌兰', whiskey: '威士忌', brandy: '白兰地', wine: '起泡酒', liqueur: '利口酒', none: '无酒精' };

  /* items: [原料, ml, 标记]  标记：top=滤进杯子以后再加，float=最后单独倒（轻的浮着，重的沉底），dash=几甩苦精，pre=先放杯底
     muddle: [模型, 名称, 用量]；base 可以写好几种，空格隔开 */
  const D = [
    ['negroni', '尼格罗尼', 'Negroni', 'gin', 'rocks', 'build', 3, [['gin', 30], ['campari', 30], ['svermouth', 30]], ['orange'], '苦 甜 草本 烈', '三样东西一比一比一，苦和甜谁也不让谁'],
    ['tequila-sunrise', '龙舌兰日出', 'Tequila Sunrise', 'tequila', 'collins', 'build', 4, [['tequila', 45], ['oj', 90], ['grenadine', 15, 'float']], ['orange', 'cherry'], '甜 果香 清爽', '红石榴糖浆沉到杯底，天就亮了', { nostir: 1 }],
    ['mojito', '莫吉托', 'Mojito', 'rum', 'collins', 'muddle', 4, [['syrup', 10, 'pre', '约'], ['lime', 20, 'pre'], ['rum', 45], ['soda', 100, '', '约']], ['lime', 'mint'], '清爽 酸 甜 气泡 草本', '先压薄荷，再倒朗姆，气泡把香气顶上来', { muddle: ['mint', '薄荷', '6 枝'] }],
    ['espresso-martini', '咖啡马天尼', 'Espresso Martini', 'vodka', 'martini', 'shake', 0, [['vodka', 50], ['kahlua', 30], ['syrup', 10], ['espresso', 30, '', '约']], ['beans'], '咖啡 甜 苦 烈', '摇得够狠，才有那层奶油一样的沫', { foam: [20, '#c8904f'] }],
    ['aperol-spritz', '阿佩罗气泡', 'Aperol Spritz', 'wine', 'balloon', 'build', 3, [['prosecco', 90], ['aperol', 60], ['soda', 30, '', '约']], ['orangeIn'], '气泡 苦 甜 清爽 果香', '威尼斯人的下班铃，橙色里带一点点苦'],
    ['blue-lagoon', '蓝色潟湖', 'Blue Lagoon', 'vodka', 'collins', 'build', 4, [['vodka', 40], ['curacao', 30], ['lime', 20], ['sprite', 75]], ['orange', 'cherry'], '酸 甜 气泡 果香 清爽', '看着像泳池，喝着像橙子汽水', { src: "Difford's Guide" }],
    ['margarita', '玛格丽特', 'Margarita', 'tequila', 'coupe', 'shake', 0, [['tequila', 50], ['triple', 20], ['lime', 15]], ['lime'], '酸 烈 清爽 果香', '先碰到盐，再碰到酸，最后是龙舌兰', { rim: '盐' }],
    ['whiskey-sour', '威士忌酸', 'Whiskey Sour', 'whiskey', 'coupe', 'shake', 0, [['bourbon', 45], ['lemon', 25], ['syrup', 20], ['egg', 5, '', '约']], ['peelO', 'cherry'], '酸 甜 烈', '酸甜平衡的入门课，蛋清负责那层云', { foam: [16, '#fbf0d8'] }],
    ['cosmopolitan', '大都会', 'Cosmopolitan', 'vodka', 'martini', 'shake', 0, [['citron', 40], ['triple', 15], ['lime', 15], ['cranberry', 30]], ['peelL'], '酸 甜 果香', '粉得理直气壮，其实酸得很清醒'],
    ['old-fashioned', '古典', 'Old Fashioned', 'whiskey', 'rocks', 'build', 1, [['syrup', 5, 'pre', '约'], ['bitters', 2, 'dash', '约'], ['bourbon', 45]], ['peelO', 'cherry'], '烈 甜 辛香', '威士忌只加糖和苦精，越简单越藏不住', { big: 1 }],
    ['gin-tonic', '金汤力', 'Gin & Tonic', 'gin', 'balloon', 'build', 4, [['gin', 50], ['tonic', 120]], ['limeIn'], '气泡 苦 清爽 草本', '只有两样东西，所以冰一定要多', { src: "Difford's Guide" }],
    ['daiquiri', '得其利', 'Daiquiri', 'rum', 'coupe', 'shake', 0, [['rum', 60], ['lime', 20], ['syrup', 10, '', '约']], [], '酸 清爽 甜', '调酒师互相试手艺，点的多半是它'],
    ['dry-martini', '干马天尼', 'Dry Martini', 'gin', 'martini', 'stir', 0, [['gin', 60], ['dvermouth', 10]], ['olive'], '烈 草本', '几乎全是金酒，冷和稳就是全部技巧'],
    ['pina-colada', '椰林飘香', 'Piña Colada', 'rum', 'balloon', 'blend', 0, [['rum', 50], ['coconut', 30], ['pineapple', 50]], ['pineapple', 'cherry'], '甜 奶香 果香', '菠萝和椰子打成冰沙，不用请假也能度假', { frozen: 40 }],
    ['cuba-libre', '自由古巴', 'Cuba Libre', 'rum', 'collins', 'build', 4, [['lime', 10], ['rum', 50], ['cola', 120]], ['lime'], '甜 气泡 清爽', '朗姆可乐挤了青柠，就有了正式名字'],
    ['last-word', '临别一语', 'Last Word', 'gin', 'coupe', 'shake', 0, [['gin', 22.5], ['chartreuse', 22.5], ['maraschino', 22.5], ['lime', 22.5]], ['cherryIn'], '草本 酸 甜 烈', '四样等量，草药香能聊到打烊'],
    ['paloma', '帕洛玛', 'Paloma', 'tequila', 'collins', 'build', 4, [['tequila', 50], ['lime', 5], ['gfsoda', 100]], ['lime'], '果香 气泡 清爽 酸 苦', '西柚汽水兑龙舌兰，微苦、解渴、停不下来', { salt: 1 }],
    ['manhattan', '曼哈顿', 'Manhattan', 'whiskey', 'martini', 'stir', 0, [['rye', 50], ['svermouth', 20], ['bitters', 1, 'dash', '约']], ['cherryIn'], '烈 甜 辛香 草本', '黑麦的辛和味美思的甜，搅到刚好'],
    ['mai-tai', '迈泰', 'Mai Tai', 'rum', 'rocks', 'shake', 3, [['amberrum', 30], ['darkrum', 30], ['triple', 15], ['orgeat', 15], ['lime', 30], ['syrup', 7.5]], ['pineapple', 'mint'], '酸 甜 果香 烈', '两种朗姆打底，杏仁香藏在后面'],
    ['aviation', '飞行', 'Aviation', 'gin', 'coupe', 'shake', 0, [['gin', 45], ['maraschino', 15], ['lemon', 15], ['violette', 5]], ['cherryIn'], '花香 酸 烈', '紫罗兰只要五毫升，多了就像香皂'],
    ['dark-n-stormy', '月黑风高', "Dark 'n' Stormy", 'rum', 'collins', 'build', 4, [['gingerbeer', 100], ['darkrum', 60, 'float']], ['lime'], '辛香 气泡 甜 清爽', '黑朗姆浮在姜汁啤酒上，像要下雨', { nostir: 1 }],
    ['clover-club', '三叶草俱乐部', 'Clover Club', 'gin', 'coupe', 'shake', 0, [['gin', 45], ['raspberry', 15], ['lemon', 15], ['egg', 5, '', '约']], ['raspberry'], '酸 甜 果香 花香', '覆盆子和蛋清，粉色的一朵云', { foam: [15, '#fbe2e0'] }],
    ['french-75', '法兰西七五', 'French 75', 'gin wine', 'flute', 'shake', 0, [['gin', 30], ['lemon', 15], ['syrup', 15], ['champagne', 60, 'top']], ['peelL'], '气泡 酸 清爽 草本', '名字来自一门炮，喝起来像柠檬香槟'],
    ['boulevardier', '花花公子', 'Boulevardier', 'whiskey', 'coupe', 'stir', 0, [['bourbon', 45], ['campari', 30], ['svermouth', 30]], ['peelO'], '苦 甜 烈 草本', '把尼格罗尼的金酒换成威士忌'],
    ['bramble', '荆棘', 'Bramble', 'gin', 'rocks', 'shake', 20, [['gin', 50], ['lemon', 25], ['syrup', 12.5], ['mure', 15, 'float']], ['blackberry', 'lemon'], '酸 甜 果香 清爽', '黑莓酒从碎冰里渗下去，越喝越甜', { crushed: 1, nostir: 1 }],
    ['long-island', '长岛冰茶', 'Long Island Iced Tea', 'vodka gin rum tequila', 'collins', 'build', 4, [['vodka', 15], ['tequila', 15], ['rum', 15], ['gin', 15], ['triple', 15], ['lemon', 25], ['syrup', 30], ['cola', 60, '', '约']], ['lemon'], '甜 酸 气泡 烈', '一口茶都没有，五种酒倒是都到齐了'],
    ['sidecar', '边车', 'Sidecar', 'brandy', 'coupe', 'shake', 0, [['cognac', 50], ['triple', 20], ['lemon', 20]], ['peelO'], '酸 果香 烈 甜', '干邑版的玛格丽特，暖一点'],
    ['caipirinha', '凯匹林纳', 'Caipirinha', 'rum', 'rocks', 'muddle', 18, [['syrup', 25, 'pre', '约'], ['cachaca', 60]], ['limeIn'], '酸 甜 清爽 烈', '青柠连皮带肉压出油，巴西的国民味道', { crushed: 1, muddle: ['limes', '青柠', '1 个，切角'] }],
    ['mimosa', '含羞草', 'Mimosa', 'wine', 'flute', 'build', 0, [['oj', 75], ['prosecco', 75]], ['peelO'], '果香 气泡 甜 清爽', '早午餐唯一不会被说的那杯酒'],
    ['penicillin', '盘尼西林', 'Penicillin', 'whiskey', 'rocks', 'shake', 1, [['scotch', 60], ['lemon', 22.5], ['honey', 22.5], ['islay', 7.5, 'float']], ['ginger'], '辛香 酸 甜 烈', '先闻到烟熏，再尝到姜和蜂蜜', { big: 1, muddle: ['ginger', '生姜', '2–3 片'] }],
    ['white-lady', '白色丽人', 'White Lady', 'gin', 'coupe', 'shake', 0, [['gin', 40], ['triple', 30], ['lemon', 20]], ['peelL'], '酸 果香 清爽', '柠檬酸得明亮，橙香在后面接着'],
    ['black-russian', '黑俄罗斯', 'Black Russian', 'vodka', 'rocks', 'build', 3, [['vodka', 50], ['kahlua', 20]], [], '咖啡 烈 甜', '加了酒劲的冰甜咖啡，两样就够'],
    ['americano', '美国佬', 'Americano', 'liqueur', 'rocks', 'build', 3, [['campari', 30], ['svermouth', 30], ['soda', 30, '', '约']], ['orange'], '苦 甜 气泡 清爽 草本', '尼格罗尼的前身，还没加金酒那会儿'],
    ['john-collins', '约翰柯林斯', 'John Collins', 'gin', 'collins', 'build', 4, [['gin', 45], ['lemon', 30], ['syrup', 15], ['soda', 60]], ['lemon', 'cherry'], '酸 甜 气泡 清爽', '加了金酒的气泡柠檬水'],
    ['sea-breeze', '海风', 'Sea Breeze', 'vodka', 'collins', 'build', 4, [['vodka', 40], ['cranberry', 120], ['grapefruit', 30]], ['lime', 'cherry'], '果香 清爽 酸 苦', '蔓越莓加西柚，几乎喝不出酒味'],
    ['shirley-temple', '秀兰邓波儿', 'Shirley Temple', 'none', 'collins', 'build', 4, [['lemon', 10], ['gingerale', 165], ['grenadine', 7.5, 'float']], ['lemon', 'cherry'], '甜 气泡 清爽', '零酒精，开车来的朋友点这个', { nostir: 1, src: "Difford's Guide" }],
  ];
  const DRINKS = D.map(([id, zh, en, base, glass, how, ice, items, garn, taste, line, x = {}], n) => ({ id, zh, en, base, glass, how, ice, items: items.map(([g, ml, tag = '', about]) => ({ id: g, ml, tag, about: !!about })), garn, taste: taste.split(' '), line, n, src: x.src || 'IBA', ...x, src: x.src || 'IBA' }));
  const GARN = {
    orange: '橙片', orangeIn: '橙片', blood: '血橙片', lime: '青柠片', limeIn: '青柠片', lemon: '柠檬片', grapefruit: '西柚片', pineapple: '菠萝片', cherry: '樱桃', cherryIn: '樱桃', olive: '青橄榄', beans: '三颗咖啡豆', mint: '薄荷枝', peelO: '橙皮', peelL: '柠檬皮', raspberry: '覆盆子', blackberry: '黑莓', ginger: '糖渍姜',
  };
  const HOW = { build: '直接在杯里调', stir: '搅拌后滤冰', shake: '摇匀后滤冰', muddle: '先捣压再调', blend: '加冰打成冰沙' };
  /* 搜索时也认的别名：前面是酒，后面是原料 */
  const ALIAS = {
    'dry-martini': '马提尼 马丁尼', 'espresso-martini': '马提尼 马丁尼', negroni: '内格罗尼', mojito: '莫希托 莫西多', margarita: '玛格丽塔', daiquiri: '代基里 黛绮莉', 'pina-colada': '凤梨可乐达', 'old-fashioned': '老式 古典鸡尾酒', penicillin: '青霉素', 'aperol-spritz': '阿佩罗橙光', 'tequila-sunrise': '特基拉日出',
    gin: '琴酒 杜松子酒', rum: '朗姆酒 兰姆', darkrum: '朗姆酒 兰姆', amberrum: '朗姆酒 兰姆', tequila: '特基拉', triple: '君度', kahlua: '甘露', dvermouth: '苦艾 威末', svermouth: '苦艾 威末', coconut: '椰子 椰奶', gingerbeer: '生姜', gingerale: '生姜', pineapple: '凤梨', sprite: '雪碧', lime: '莱姆', cream: '奶油', egg: '鸡蛋', espresso: '咖啡', soda: '气泡水', limes: '莱姆', ginger: '鲜姜 姜片',
  };
  /* 要捣的鲜货，酒柜里也能勾 */
  const FRESH = { mint: '薄荷', ginger: '生姜' };
  window.DATA = { ING, DRINKS, TASTES, BASES, GARN, HOW, ALIAS, FRESH, CATS: ['基酒', '利口酒', '葡萄酒和清酒', '苦精', '果汁', '糖浆', '气泡', '其他'] };
})();

/* 过敏、忌口的小表，一样一行。网站一打开就载，所以只放短的，长的写在各自的介绍里。
   avoid：里面有哪几样，词只能用 about.js 里 AVOID 那张表认得的；查过、确实没有的，写空的 []。没有这一行 = 还没查，页面上会照实说。
   fat、salt：每 100 毫升里有多少克；cup：一份按多少毫升算；hide：数字那几条线里不画哪几条；fall：沉还是浮，自己写一句。
   ⚠ 2026-12-25 只照名字、网站里的配方和做法初筛过，没有一样查过外面的资料。写介绍的时候逐样核，核过的把行尾的“没核”去掉。 */
ABOUT.table({
  /* 坚果、荞麦、芹菜、鱼 */
  orgeat: { avoid: ['杏仁'] }, falernum: { avoid: ['杏仁'] }, walnut: { avoid: ['核桃'] }, buckw: { avoid: ['荞麦'] }, cbitters: { avoid: ['芹菜'] },                // 没核
  bloodymix: { avoid: ['鱼', '大豆', '小麦', '大麦', '芥末'] }, soy: { avoid: ['大豆', '小麦'], hide: '酒精甜酸苦' }, lager: { avoid: ['大麦'] },                             // 没核；伍斯特酱里有鳀鱼。盐多少要查
  /* 奶、蛋 */
  cream: { avoid: ['奶'], fall: '里面有油，比水轻。贴着勺背慢慢倒，能浮在最上面，“爱尔兰咖啡”就是这么来的。' }, whey: { avoid: ['奶'] }, buttergin: { avoid: ['奶'] },   // 没核；脂肪多少要查
  egg: { avoid: ['生鸡蛋'] }, wholeegg: { avoid: ['生鸡蛋'] },                                                                                                       // 没核
  /* 葡萄酒一类：多半有亚硫酸盐；后两样还有奎宁 */
  svermouth: { avoid: ['亚硫酸盐'] }, dvermouth: { avoid: ['亚硫酸盐'] }, bianco: { avoid: ['亚硫酸盐'] }, fino: { avoid: ['亚硫酸盐'] }, oloroso: { avoid: ['亚硫酸盐'] }, px: { avoid: ['亚硫酸盐'] }, marsala: { avoid: ['亚硫酸盐'] }, port: { avoid: ['亚硫酸盐'] }, prosecco: { avoid: ['亚硫酸盐'] }, champagne: { avoid: ['亚硫酸盐'] }, cocchi: { avoid: ['亚硫酸盐', '奎宁'] }, quinq: { avoid: ['亚硫酸盐', '奎宁'] },   // 没核；甜味美思有一处店家的配料表列了金鸡纳树皮，要查
  /* 奎宁、西柚、咖啡因、蜂蜜 */
  tonic: { avoid: ['奎宁'] }, grapefruit: { avoid: ['西柚'] }, gfsoda: { avoid: ['西柚'] }, gbitters: { avoid: ['西柚'] }, marmalade: { avoid: ['西柚'] },              // 没核；橙皮果酱多半用苦橙，和西柚是一路的，要查
  espresso: { avoid: ['咖啡因'] }, kahlua: { avoid: ['咖啡因'] }, cola: { avoid: ['咖啡因'] }, colasy: { avoid: ['咖啡因'] }, matcha: { avoid: ['咖啡因'] },             // 没核
  honey: { avoid: ['蜂蜜'] }, rawhoney: { avoid: ['蜂蜜'] }, lavhoney: { avoid: ['蜂蜜'] },                                                                            // 没核
  /* 不是喝的，四条线不画 */
  oliveoil: { avoid: [], fat: 91, hide: '酒精甜酸苦', cup: 5, fall: '油浮在水上，怎么搅都会自己分开。' }, saline: { avoid: [], hide: '酒精甜酸苦' }, water: { avoid: [], hide: '酒精甜酸苦' },   // 没核
  /* 样子里写过介绍、查过资料的几样 */
  campari: { avoid: [] }, tequila: { avoid: [] }, chartreuse: { avoid: [] }, bitters: { avoid: [] }, lime: { avoid: [] }, grenadine: { avoid: [] },
});

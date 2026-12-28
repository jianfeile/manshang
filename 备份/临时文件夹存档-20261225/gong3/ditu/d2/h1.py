from ti import sub
import re
s=open('hong.js',encoding='utf-8').read()
i=s.index("const now0 = w => (w.st0 ??="); j=s.index(", kits = () => F.k ?",i)
s=s[:i]+r"""/* 默认说哪一年：跟摆出来的那个价是同一年 */
  const dv = w => { const p = best(w); return !w.nv && p && p.v >= 1980 && p.v <= YEAR ? p.v : w.vin; }, now0 = w => F.mine && cellar.get(w.id) ? (state(w, cellar.get(w.id)) || {}).k || '-' : (w.st0 ??= (state(w, dv(w)) || {}).k || '-'), two = w => (w.fd2 ??= (w.fd || '').split('|').slice(0, 2).join('|')), one1 = w => (w.fd || '').split('|')[0];
  const KIT = { ruan: ['怕酸怕涩的', w => w.lev[1] <= 2.7 && w.lev[2] <= 3.4], song: ['送人拿得出手（300 元起）', w => cost(w) >= 300 && ['名庄', '代表'].includes(w.tier)], ri: ['一百来块天天喝', w => best(w) && cost(w) <= 150], kai: ['今晚就能开', w => now0(w) === 'hao'], fang: ['买了放着', w => { const q = win(w, dv(w)); return q && q.d - YEAR >= 15; }], guo: ['国内有标价的', w => (best(w) || {}).c === 'CNY'],
    niu: ['牛排羊排', w => !w.sweet && /牛排|羊排|牛柳|牛仔骨|羊腿|牛肋|牛小排|战斧|烤全羊/.test(two(w)), 1], dun: ['红烧炖肉', w => !w.sweet && /炖|红烧|焖|卤|酱[牛大肘排骨]|肘|东坡|扣肉|牛腩|牛尾|煨|羊蝎|泡馍|手抓/.test(one1(w)), 1], cai: ['家常小炒', w => !w.sweet && w.lev[1] <= 3.2 && /番茄|青椒|回锅|宫保|鱼香|肉丝|炒|煲仔|叉烧|茄子|豆腐|土豆|可乐|里脊|香菇/.test(two(w)), 1], ji: ['鸡鸭', w => !w.sweet && /鸡|鸭|鹅|鸽/.test(two(w)), 1], huo: ['烧烤火锅', w => /火锅|烧烤|烤串|肉串|五花|铁板|孜然|香锅|烤羊|烤鸡翅/.test(two(w)), 1], yu: ['鱼虾', w => /鱼(?!香)|虾|海参|蟹|贝|三文|鳝|鱿/.test(w.fd || ''), 1], tang: ['甜点和奶酪', w => /奶酪|芝士|巧克力|蛋糕|甜点|布丁|山楂/.test(w.fd || ''), 1] }"""+s[j:]
open('hong.js','w',encoding='utf-8').write(s)
sub('hong.js',[
 ("(!F.s || now0(w) === F.s || F.s === 'yes' && ['ke', 'hao', 'zhua'].includes(w.st0))","(!F.s || (x => x === F.s || F.s === 'yes' && ['ke', 'hao', 'zhua'].includes(x))(now0(w)))"),
 ("TABS = [['k', '替我挑', () => F.k && kits().map(k => KIT[k][0].replace(/（.*/, '')).join('＋')]","kn = g => kits().filter(k => !KIT[k][2] === !g).map(k => KIT[k][0].replace(/（.*/, '')).join('＋'), TABS = [['k', '替我挑', () => kn(0)], ['d', '配什么菜', () => (x => x && '配' + x)([kn(1), F.f].filter(Boolean).join('＋'))]"),
 ("if (open === 'k') { h = Object.keys(KIT).map(kitB).join(''); say = '能一起点两三样，比如“配牛排和炖肉”加“怕酸怕涩的”。'; }","if (open === 'k') { h = Object.keys(KIT).filter(k => !KIT[k][2]).map(kitB).join(''); say = '能一起点两三样，比如“怕酸怕涩的”加“今晚就能开”。'; } if (open === 'd') { h = Object.keys(KIT).filter(k => KIT[k][2]).map(kitB).join('') + (F.f ? b(F.f, F.f, true, cnt(() => {}), 'f') : ''); say = '想配某一道菜，在最上面搜菜名就行，比如“红烧肉”。'; }"),
 ("[['k', '替我挑'], ['p', '按价钱'], ['t', '按口味'], ['s', '现在能喝的']]","[['k', '替我挑'], ['p', '按价钱'], ['t', '按口味'], ['d', '配菜'], ['s', '现在能喝']]"),
 ("cur$ = EU() ? 'CNY' : 'EUR'; store.set('cur', cur$);","cur$ = EU() ? 'CNY' : 'EUR'; store.set('cur', cur$); for (const w of WS) w.st0 = undefined;"),
 ("picked = !!y; vy = y || cur.vin;","picked = !!y; vy = y || dv(cur);"),
 ("if (cur && cur !== x.w) stamp(cur, cur.vin);","if (cur && cur !== x.w) stamp(cur, dv(cur));"),
 ("() => { cupOff(); if (cur) stamp(cur, cur.vin);","() => { cupOff(); if (cur) stamp(cur, dv(cur));"),
 ("[/牛排|炖|红烧|牛腩|羊/, 'rou'], [/火锅|烧烤|烤串|撸串/, 'huo'], [/家常|下饭/, 'cai']","[/牛排|羊排|牛柳|战斧/, 'niu'], [/炖|红烧|卤|牛腩|羊肉|牛肉/, 'dun'], [/火锅|烧烤|烤串|撸串/, 'huo'], [/家常|下饭|炒菜|小炒/, 'cai'], [/鸡|鸭|鹅/, 'ji'], [/鱼|虾|海鲜|蟹/, 'yu'], [/甜点|蛋糕|巧克力|奶酪/, 'tang']"),
 ("row(`data-kit=\"${k}\"`, KIT[k][0],","row(`data-kit=\"${k}\"`, (KIT[k][2] ? '配' : '') + KIT[k][0],"),
])
sub('hong.css',[
 ("html.pk :is(header,#map,#here,#sift,#cnt,#more,footer){opacity:0}","html.pk :is(header,#map,#here,#sift,#opts,#cnt,#none,#more,footer){opacity:0}"),
 ("padding:var(--t) 62px 0 calc(var(--l) - 10px);-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 78px),transparent calc(100% - 52px));mask-image:linear-gradient(90deg,#000 calc(100% - 78px),transparent calc(100% - 52px));background:var(--paper);","padding:var(--t) 0 0 calc(var(--l) - 10px);background:var(--paper);"),
 (".jump::-webkit-scrollbar{display:none}",".jump::-webkit-scrollbar{display:none}.jump::after{content:\"\";position:sticky;right:0;flex:none;width:84px;margin-left:-8px;background:linear-gradient(90deg,transparent,var(--paper) 40%);pointer-events:none}"),
 ("#kMore>.jump{max-width:none;margin-right:0;padding-right:62px}","#kMore>.jump{max-width:none;margin-right:0}"),
 ("#cnt{background:var(--paper);padding:10px var(--r) 4px var(--l);font-size:14px;line-height:1.7;color:var(--mute)}#cnt .pth{display:block}","#cnt{display:flex;flex-wrap:wrap;align-items:center;gap:0 18px;background:var(--paper);padding:8px var(--r) 4px var(--l);font-size:14px;line-height:1.7;color:var(--mute)}#cnt .pth{flex:1 0 100%}"),
 ("#cnt button{margin-left:16px;min-height:36px;","#cnt button{min-height:36px;"),
 ("#cnt .pth button{margin:0!important}",""),
])

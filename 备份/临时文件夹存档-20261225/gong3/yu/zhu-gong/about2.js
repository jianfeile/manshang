/* 点开一样原料看到的详细介绍。
   文字资料在 js/about/*.js，一样一条，都有出处；数字、沉浮、换了差多少、用在哪几杯，从 DATA 现算，不另写。 */
(() => {
  const D = window.DATA, ING = D.ING, TX = {}, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const X = {}, table = t => Object.assign(X, t); /* 过敏忌口、脂肪、盐这些短的，见 about/00-biao.js */
  const add = (id, d) => { TX[id] = d; }, has = id => !!TX[id], n1 = v => String(+(+v).toFixed(1)), all = Object.values(ING);

  /* ---------- 四个数：拿人人喝过的东西比 ---------- */
  const CN = ['', T('一'), T('两'), T('三'), T('四'), T('五'), T('六'), T('七'), T('八'), T('九'), T('十')], half = (x, u) => { const v = Math.max(1, Math.round(x * 2)), n = v >> 1, h = v & 1; return n > 10 ? `${n}${u}` : n ? `${CN[n]}${u}${h ? T('半') : ''}` : T`半${u}`; }; /* 一块半、两倍半 */
  const cola = r => { const k = Math.floor(r + .15), m = r - k; return m < .15 ? T`糖是可乐的${CN[k]}倍` : m < .4 ? T`糖是可乐的${CN[k]}倍多` : m < .65 ? T`糖是可乐的${CN[k]}倍半` : T`糖差不多是可乐的${CN[k + 1]}倍`; };
  const sayAbv = (v, g) => v < .5 ? T('没有酒精') : g && g.cat === '苦精' && v >= 35 && v < 46 ? T('度数赶得上烈酒，比 52 度的白酒低一点') : v < 4 ? T('比啤酒还淡') : v < 9 ? T('跟啤酒差不多') : v < 15 ? T('跟葡萄酒差不多') : v < 23 ? T('比葡萄酒烈一些') : v < 35 ? T`大约是葡萄酒的${half(v / 13, T('倍'))}` : v < 46 ? T('烈酒，比 52 度的白酒淡一点') : v < 56 ? T('跟 52 度的白酒差不多') : T('比 52 度的白酒还烈');
  const saySug = (v, g) => v < .3 ? T('几乎没有糖') : v < 4.5 ? g && g.acid > 2 ? T('几乎不甜') : T('带一点点甜') : v < 8.5 ? T('没有可乐甜') : v < 12.5 ? T('跟可乐差不多甜') : v < 19 ? T('比可乐还甜') : cola(v / 10.6);
  const sayAcid = (v, g) => v < .08 ? T('不酸') : v < .35 ? T('有一点点酸') : v < .85 ? T`跟葡萄酒${g && g.id === 'oj' ? '' : T('、橙汁')}差不多` : v < 2 ? T('比橙汁酸') : T('很酸，跟柠檬一个级别');
  const sayBit = v => v < .15 ? T('不苦') : v < .7 ? T('几乎不苦') : v < 1.6 ? T('有一点苦') : v < 2.6 ? T('能尝出苦') : v < 4 ? T('明显的苦') : T('最苦的一档');
  /* 每条线上的小刻度，是酒柜里另外那些原料的位置 */
  const F = [[T('酒精'), 'abv', v => v / 70, sayAbv, T('度'), .5], [T('甜'), 'sugar', v => Math.sqrt(v / 85), saySug, T('克'), .3], [T('酸'), 'acid', v => Math.sqrt(v / 6.2), sayAcid, T('克'), .08], [T('苦'), 'bitter', v => v / 5, sayBit, '/5', 0]], box = v => Math.max(0, Math.min(1, v)), TK = {};
  const ticks = (f, k) => TK[f] || (TK[f] = `<svg viewBox="0 0 1000 6" preserveAspectRatio="none" aria-hidden="true"><path d="${[...new Set(all.map(g => Math.round(box(k(g[f])) * 498) * 2 + 1))].map(x => `M${x} 0V6`).join('')}"/></svg>`);
  const val = (g, [, f, , , u, e]) => g[f] < e ? '0' : `${n1(g[f])}<small>${u}</small>`;
  function nums(g) {
    const x0 = X[g.id] || {}, hide = x0.hide || '', cup = x0.cup ? x0.cup : g.cat === '苦精' ? 1 : [T('气泡'), T('果汁')].includes(g.cat) ? 100 : g.cat === '葡萄酒和清酒' ? 100 : 30, al = cup * g.abv / 100 * .789, su = cup * g.sugar / 100, fat = cup * (x0.fat || 0) / 100, salt = cup * (x0.salt || 0) / 100, kc = al * 7 + su * 4 + cup * g.acid / 100 * 3 + fat * 9, bit = [], me = g.cat === '自己加的';
    const can = al / 13; if (al >= .5) bit.push(T`酒精 ${n1(al)} 克${can < .2 ? '' : T`（差不多${can < .4 ? T('三分之一罐') : can < .65 ? T('半罐') : can < .9 ? T('大半罐') : half(can, T('罐'))}啤酒）`}`); if (su >= .5) bit.push(T`糖 ${n1(su)} 克${su >= 3 ? T`（差不多${half(su / 4.5, T('块'))}方糖）` : ''}`); if (fat >= .5) bit.push(T`脂肪 ${n1(fat)} 克`); if (salt >= .05) bit.push(T`盐 ${n1(salt)} 克`); if (kc >= 5 && !me) bit.push(T`热量 ${Math.round(kc / 5) * 5} 大卡`);
    const L = F.filter(x => !hide.includes(x[0]) && (!me || x[1] === 'abv')); if (!L.length) return bit.length ? `<p class="numt">${T`倒 ${cup} 毫升，里面有${bit.join(T('、'))}。`}</p>` : '';
    return `<ul class="nums">${L.map(x => `<li><b>${x[0]}</b>${ticks(x[1], x[2])}<i style="--k:${box(x[2](g[x[1]])).toFixed(3)}"></i><em>${val(g, x)}</em><span>${x[3](g[x[1]], g)}</span></li>`).join('')}</ul><p class="numt">${T`${me ? T('你加的时候只填了度数，甜、酸、苦就不写了。') : T('甜和酸的克数，都按 100 毫升算。')}线上的小刻度，是别的原料排在哪儿。${g.cat === '糖浆' && g.id !== 'syrup' && Math.abs(g.sugar / ING.syrup.sugar - 1) > .08 ? T`拿它代替白糖浆要${g.sugar > ING.syrup.sugar ? T('少') : T('多')}放点，它 1 勺${g.sugar > ING.syrup.sugar ? '' : T('只')}顶 ${n1(g.sugar / ING.syrup.sugar)} 勺。` : ''}${bit.length && cup > 1 ? T`倒 ${cup} 毫升，里面有${bit.join(T('、'))}。` : ''}`}</p>`;
  }
  /* 两样放一起比：黑的是这一样，红的是另一样 */
  const versus = (g, h) => `<div class="vs"><p><i></i>${esc(g.zh)}<i class="h"></i>${esc(h.zh)}</p>${F.filter(x => g[x[1]] >= x[5] && g[x[1]] > 0 || h[x[1]] >= x[5] && h[x[1]] > 0).map(x => `<div><b>${x[0]}</b><u><i style="--k:${box(x[2](g[x[1]])).toFixed(3)}"></i><i class="h" style="--k:${box(x[2](h[x[1]])).toFixed(3)}"></i></u><span>${T`${n1(g[x[1]])} <small>和</small> ${n1(h[x[1]])}`}</span></div>`).join('')}</div>`;

  /* ---------- 沉还是浮 ---------- */
  const LADDER = [[.948, T('伏特加')], [.998, T('水')], [1.045, T('橙汁')], [1.13, T('咖啡利口酒')], [1.23, T('糖浆')], [1.3, T('红石榴糖浆')]];
  const fallSay = g => { if (X[g.id] && X[g.id].fall) return X[g.id].fall; const d = g.density; return d < .985 ? g.cat === '苦精' ? T('比水轻，甩进去先浮在上面，搅一搅才匀。') : T('比水轻。贴着勺背慢慢倒，能浮在最上面。') : d < 1.012 ? T('跟水差不多重，倒进去就混开了，叠不出层。') : d < 1.06 ? g.abv >= .5 ? T('比水重一点。想分层，就先倒它，轻的后倒。') : T('比水重一点，倒进去先往下走，一搅就匀了。') : d < 1.15 ? T('比水重不少，倒进去先往下走。想分层，就先倒它。') : g.id === 'grenadine' ? T('很重，倒进去直接沉到杯底。“龙舌兰日出”底下红、上头黄，就是这么来的。') : T('很重，倒进去直接沉到杯底。'); };
  function fall(g) {
    const lo = .92, hi = 1.34, x = v => Math.min(100, Math.max(0, (v - lo) / (hi - lo) * 100)).toFixed(1), p = +x(g.density), q = p < 25 ? p * 2 : p > 75 ? p * 2 - 100 : 50, near = LADDER.filter(([v, n]) => n !== g.zh && Math.abs(v - g.density) > .012);
    return `<div class="ladder" role="img" aria-label="${T`${esc(g.zh)}一毫升重 ${n1(g.density * 1000) / 1000} 克`}"><u></u>${near.map(([v, n]) => `<s style="left:${x(v)}%"><q>${n}</q></s>`).join('')}<b style="left:${p}%"><q style="transform:translateX(-${q}%)">${esc(g.zh)}</q></b><small>${T`轻，往上浮</small><small>重，往下沉`}</small></div><p>${fallSay(g)}</p>`;
  }

  /* ---------- 没有它怎么办：资料里没写的，从那句话里认出是哪几样 ---------- */
  const NAMES = all.map(g => [g.zh, g.id]).sort((a, b) => b[0].length - a[0].length), GRADE = ['', T('最接近'), T('也能顶'), T('换了就是另一杯')];
  function alts(g, d) { if (d.alt) return d.alt; const s = g.sub || '', x = NAMES.find(([zh, id]) => id !== g.id && s.startsWith(zh)); return x && !/^(加|兑|和|泡|煮)/.test(s.slice(x[0].length)) ? [[x[1], 0, '']] : []; }

  /* ---------- 听它怎么念 ---------- */
  const voice = lang => { try { const odd = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Eddy|Flo|Fred|Good News|Grandma|Grandpa|Jester|Junior|Kathy|Organ|Ralph|Reed|Rocko|Sandy|Shelley|Superstar|Trinoids|Whisper|Wobble|Zarvox)\b/, all = speechSynthesis.getVoices(), at = l => l.find(x => x.lang.replace('_', '-') === lang) || l.find(x => x.lang.slice(0, 2) === lang.slice(0, 2)); return at(all.filter(x => /^(Samantha|Alice|Paulina|Thomas)\b/.test(x.name))) || at(all.filter(x => !odd.test(x.name))) || at(all); } catch { return null; } };
  const can = lang => { try { return typeof SpeechSynthesisUtterance === 'function' && (!speechSynthesis.getVoices().length || !!voice(lang)); } catch { return false; } };
  function say(id) { const d = TX[id]; if (!d || !d.say) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(d.say[1]); u.lang = d.say[0]; const v = voice(d.say[0]); if (v) u.voice = v; u.rate = .8; speechSynthesis.speak(u); } catch { } }

  /* ---------- 开了几天 ---------- */
  const DAY = 864e5, day0 = t => new Date(t).setHours(0, 0, 0, 0), since = at => Math.max(0, Math.round((day0(Date.now()) - day0(at)) / DAY)), opened = (d, at) => { if (!d.days || !(at > 1e12)) return ''; const n = since(at), left = d.days - n, e = new Date(at + d.days * DAY), y = e.getFullYear() - new Date().getFullYear(), day = T`${y > 0 ? y === 1 ? T('明年 ') : T`${e.getFullYear()} 年 ` : ''}${e.getMonth() + 1} 月 ${e.getDate()} 日`; return T`${n ? T`开了 ${n} 天` : T('今天开的')}，${left > 0 ? T`最好在${y > 0 ? '' : ' '}${day}以前${d.solidUse || T('喝完')}` : T('早过了最好喝的时候，倒出来闻一闻再用')}。`; };

  /* ---------- 瓶里还剩多少，够调几杯 ---------- */
  const count = (v, U) => { const a = U.filter(u => u.ml > 0 && v >= u.ml), l = a.slice(0, 1).concat(a.filter(u => u.ml < a[0].ml * .9).slice(0, 1)), cups = x => x < 100 ? Math.floor(x) : Math.floor(x / 10) * 10; return l.length ? T`够调 ${l.map(u => T`${cups(v / u.ml)} 杯“${esc(u.zh)}”`).join(T('，或者 '))}` : ''; };
  const left = (id, k, U) => { const ml = TX[id].ml, v = ml * k, c = count(v, U); return k > .995 ? T`一瓶按 ${ml} 毫升算${c ? T`，${c}` : ''}。` : k < .012 ? T('见底了。') : T`大约还有 ${v < 95 ? Math.round(v / 5) * 5 || 5 : Math.round(v / 10) * 10} 毫升${c ? T`，${c}` : T('，不够调一杯了')}。`; };

  /* 你家这一瓶：开了几天，还剩多少 */
  const mine = (id, at, k) => { const o = []; if (at > 1e12) { const n = since(at); o.push(n ? T`开了 ${n} 天` : T('今天开的')); } if (k < .995) o.push(k > .85 ? T('差不多还是满的') : k > .6 ? T('还剩一大半') : k > .4 ? T('还剩一半') : k > .15 ? T('还剩一小半') : k > .012 ? T('快见底了') : T('用完了')); return o.length ? T`你家这瓶，${o.join(T('，'))}` : ''; };

  /* ---------- 把它从一杯酒里拿掉，这杯差多少（a 原来，b 拿掉以后，都是照配方算的） ---------- */
  function without(g, d, a, b) {
    const R = [[T('烈'), a.abv, b.abv, v => v / 45, T(' 度')], [T('甜'), a.sugar, b.sugar, v => Math.sqrt(v / 40), T(' 克')], [T('酸'), a.acid, b.acid, v => Math.sqrt(v / 3), T(' 克')], [T('苦'), a.bitter, b.bitter, v => v / 5, '']].filter(x => Math.max(x[1], x[2]) >= .1), less = (x, y) => x > 0 ? 1 - y / x : 0, L = [];
    if (a.g > 1 && less(a.g, b.g) > .4) L.push(T('酒劲')); if (a.sugar > 1 && less(a.sugar, b.sugar) > .4) L.push(T('甜')); if (a.acid > .1 && less(a.acid, b.acid) > .4) L.push(T('酸')); if (a.bitter - b.bitter > .35) L.push(T('苦'));
    const up = b.abv > a.abv * 1.3 && b.abv - a.abv > 3 ? T`少了它冲淡，酒从 ${n1(a.abv)} 度变成 ${n1(b.abv)} 度。` : '';
    return `<div class="vs"><p><i></i>${T`原来`}<i class="h"></i>${T`拿掉${esc(g.zh)}`}</p>${R.map(x => `<div><b>${x[0]}</b><u><i style="--k:${box(x[3](x[1])).toFixed(3)}"></i><i class="h" style="--k:${box(x[3](x[2])).toFixed(3)}"></i></u><span>${T`${n1(x[1])} <small>变</small> ${n1(x[2])}`}</span></div>`).join('')}</div><p>${L.length ? T`“${esc(d.zh)}”里的${L.join(T('、'))}，主要靠它。` : up ? '' : T('光看数字，几乎没变。它管的是香味，得喝到嘴里才知道少了什么。')}${up}</p>`;
  }

  /* 换成另一样，这杯差多少 */
  function swapped(g, h, d, a, b) {
    const R = [[T('烈'), a.abv, b.abv, v => v / 45], [T('甜'), a.sugar, b.sugar, v => Math.sqrt(v / 40)], [T('酸'), a.acid, b.acid, v => Math.sqrt(v / 3)], [T('苦'), a.bitter, b.bitter, v => v / 5]].filter(x => Math.max(x[1], x[2]) >= .1), up = [], down = [], same = [], big = { 烈: 1.5, 甜: 1.5, 酸: .12, 苦: .3 };
    for (const [n, x, y] of R) (Math.abs(y - x) < big[n] || Math.abs(y - x) < Math.max(x, y) * .1 ? same : y > x ? up : down).push(n);
    const t = [up.length && T`更${up.join(T('、更'))}`, down.length && T`没那么${down.join(T('、没那么'))}`].filter(Boolean).join(T('，'));
    return `<div class="vs"><p><i></i>${T`原来`}<i class="h"></i>${T`换成${esc(h.zh)}`}</p>${R.map(x => `<div><b>${x[0]}</b><u><i style="--k:${box(x[3](x[1])).toFixed(3)}"></i><i class="h" style="--k:${box(x[3](x[2])).toFixed(3)}"></i></u><span>${T`${n1(x[1])} <small>变</small> ${n1(x[2])}`}</span></div>`).join('')}</div><p>${t ? T`这杯${t}${same.length ? T`。${same.join(T('、'))}差不多` : ''}。` : T('光看数字差不多，差在香味。')}</p>`;
  }

  /* 一天别超过 15 克酒精，换成这一样是多少毫升；上面写的哪几种喝法，一杯就超了 */
  const grams = l => l.reduce((s, [id, ml]) => s + ml * (ING[id] ? ING[id].abv : 0) / 100 * .789, 0);
  function daily(g, d) {
    if (g.cat === '苦精') return ''; const ml = Math.floor(15 / (g.abv / 100 * .789) / 5 + .1) * 5, o = (d.drink || []).filter(x => x[2] && grams(x[2].items) > 15.5).map(x => `“${esc(x[0])}”`);
    return T`换成它，大约 ${ml} 毫升${o.length ? T`，上面写的${o.join('')}，${o.length > 1 ? T('哪种都是') : ''}一杯就超了` : ''}。`;
  }

  /* ---------- 接着看谁：一样苦（甜、酸）的，老跟它一起的，颜色像又没有酒的 ---------- */
  const lab = h => { const [r, g, b] = [1, 3, 5].map(i => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); }), f = t => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116, x = f((.4124 * r + .3576 * g + .1805 * b) / .9505), y = f(.2126 * r + .7152 * g + .0722 * b), z = f((.0193 * r + .1192 * g + .9505 * b) / 1.089); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
  function kin(g, pal, skip) {
    const o = [], used = new Set([g.id, ...skip]), put = (id, t) => { if (id && !used.has(id)) { used.add(id); o.push([id, t]); } }; if (g.fresh) return o;
    const N = { bitter: v => v / 5, acid: v => Math.sqrt(v / 6.2), sugar: v => Math.sqrt(v / 85) }, [t, zh] = [['bitter', T('苦')], ['acid', T('酸')], ['sugar', T('甜')]].map(x => [...x, N[x[0]](g[x[0]])]).sort((a, b) => b[2] - a[2])[0], me = N[t](g[t]);
    if (me >= .45) { const l = all.filter(x => x.cat !== '苦精' && side(x.id) && !used.has(x.id) && Math.abs(N[t](x[t]) - me) < .09).sort((a, b) => Math.abs(b.abv - g.abv) - Math.abs(a.abv - g.abv)), x = l[0]; if (x) { const d = x.abv - g.abv; put(x.id, T`一样${zh}${d > 6 ? g.abv < .5 ? T('，有酒精') : T('，更烈') : d < -6 ? x.abv < .5 ? T('，没有酒') : T('，没那么烈') : ''}`); } }
    if (pal && pal[1] > 1) put(pal[0], T`${pal[2]} 杯里有 ${pal[1]} 杯一起用`);
    if (g.abv >= .5) { const c = lab(g.color), l = all.filter(x => x.abv < .5 && side(x.id) && !used.has(x.id)).map(x => [x, Math.hypot(...lab(x.color).map((v, i) => v - c[i]))]).sort((a, b) => a[1] - b[1])[0]; if (l && l[1] < 14 && Math.hypot(c[1], c[2]) > 25) put(l[0].id, T('颜色像，没有酒')); }
    return o;
  }

  /* 过敏、忌口。[最上面那句，“喝之前”那句]；最上面那句空着的，只在“喝之前”里说。⚠ 这几句要各找一处官方的出处，核过再用 */
  const FOOD = [T('杏仁'), T('核桃'), T('荞麦'), T('芹菜'), T('鱼'), T('大豆'), T('小麦'), T('大麦'), T('芥末'), T('奶')], AVOID = { /* 小麦、大麦都算麸质 */
    生鸡蛋: [T('这是生鸡蛋，怀孕的、小孩、老人别吃生的。'), T('对鸡蛋过敏的别碰。怀孕的、小孩、老人、身子弱的别吃生鸡蛋，要用就买杀过菌的蛋液。')],
    奎宁: [T('里面有奎宁，怀孕的别喝。'), T('对奎宁过敏的别喝。心律不齐的、在吃抗凝血药的，先问医生。')],
    西柚: [T('在吃药的先问医生，西柚会影响一些药。'), T('西柚会影响一些药，像有些降脂药、降压药。在吃药的，先问医生。')],
    蜂蜜: [T('一岁以下的孩子不能吃蜂蜜。'), T('一岁以下的孩子不能吃蜂蜜，一点也不行。')],
    亚硫酸盐: ['', T('葡萄酒里多半有亚硫酸盐。有哮喘的、对它过敏的，先问医生。')],
    咖啡因: ['', T('里面有咖啡因。怀孕的、喂奶的少喝，睡不好的晚上别喝。')],
  };
  const food = l => l.length ? T`里面有${l.join(T('、'))}，对${l.length > 1 ? T('哪样') : T('它')}过敏${l.length > 1 ? T('都') : T('的')}别碰。` : '', wary = g => (X[g.id] || {}).avoid || [];
  const top = (g, d) => { const l = wary(g), said = d.flag || ''; return [said, food(l.filter(w => FOOD.includes(w))), ...l.map(w => said.includes(w) ? '' : (AVOID[w] || [''])[0])].filter(Boolean).join(''); };
  const low = (g, d) => { const l = wary(g), said = [d.flag, d.care].flat().join(''), a = l.map(w => said.includes(w) ? '' : (AVOID[w] || [])[1] || '').filter(Boolean), f = l.filter(w => FOOD.includes(w) && !said.includes(w)); return (f.length ? `<p>${food(f)}</p>` : '') + a.map(t => `<p>${t}</p>`).join('') + (!X[g.id] && !g.fresh && g.cat !== '自己加的' ? `<p>${T`里面有没有容易过敏的东西，我们还没查，用之前看一眼瓶子上的配料表。`}</p>` : ''); };

  const WHO = T('没成年的、怀孕的、准备怀孕的、在喂奶的、有慢性病的，都别喝，喝了别开车。吃头孢、甲硝唑、安眠药的，一口也别碰，头孢停了药还要再等七天以上。吃别的药，先问医生。');

  const lackSay = n => n < 0 ? '' : n ? T`家里还差 ${n} 样` : T('家里料齐了');

  /* ---------- 拼成一页。七章：味道、用法、当心、替换、挑选、存放、来历。先后照人最常问的来 ---------- */
  const CH = [[T('味道'), 'wei'], [T('用法'), 'he tiao chen'], [T('当心'), 'xin'], [T('替换'), 'huan fen zi'], [T('挑选'), 'xuan'], [T('存放'), 'cun'], [T('来历'), 'zuo lai myth leng']], ORDER = CH.flatMap(c => c[1].split(' '));
  const ps = x => (Array.isArray(x) ? x : [x]).map(p => `<p>${esc(p)}</p>`).join(''), side = id => ING[id] && window.BOT && BOT.has(id); let flat = false; /* flat：画不出 3D 的浏览器，只看字 */
  const ways = (l, k) => `<dl class="ways">${l.map(([a, b, c, extra, mark], i) => `<dt>${c ? `<button type="button" data-${flat && k === 'v' ? 'g' : k}="${esc(c === true ? i : c)}"${flat ? '' : ' aria-pressed="false"'}>${esc(a)}</button>` : `<span>${esc(a)}</span>`}${mark ? `<small>${mark}</small>` : ''}</dt><dd>${esc(b)}${extra || ''}</dd>`).join('')}</dl>`;
  function page(g, o) {
    flat = !!o.flat;
    const d = TX[g.id] || {}, S = [], sec = (k, name, html) => { if (html) S.push([k, name, html]); }, tip = t => `<p class="numt">${t}</p>`, U = o.used, rows = l => `<ul class="uses">${l.join('')}</ul>`;
    sec('wei', T('什么味道'), d.taste && `<dl class="sip">${[[T('闻'), d.taste[0]], [T('喝'), d.taste[1]], [T('咽下去'), d.taste[2]]].filter(x => x[1]).map(([a, b]) => `<dt>${a}</dt><dd>${esc(b)}</dd>`).join('')}</dl>${d.who ? ps(d.who) : ''}`);
    sec('he', d.heName || T('怎么喝'), d.drink && (d.drink.some(x => x[2]) ? tip((flat ? '' : T('带下划线的，点哪杯，瓶子旁边就换成哪杯。')) + (d.drink.some(x => /毫升/.test(x[1])) ? T('没有量杯，就用喝白酒的一两杯，倒满大约 50 毫升；一汤勺大约 15 毫升。') : '')) : '') + ways(d.drink.map(([a, b, v]) => { const n = v ? grams(v.items) : 0; return [a, b, v && !flat ? true : '', '', n > 15.5 ? T('一杯就超过 15 克酒精') : n >= 1 && g.abv < .5 ? T('有酒') : '']; }), 's'));
    sec('tiao', T('拿它调什么'), (d.bar ? ps(d.bar) : '') + (U.length ? rows(U.map((u, i) => `<li${i > 4 ? ' hidden' : ''}><button type="button" data-${flat ? 'd' : 'c'}="${esc(u.id)}"${flat ? '' : ' aria-pressed="false"'}><b>${esc(u.zh)}</b>${u.say ? `<small>${esc(u.say)}</small>` : ''}<small class="lk">${lackSay(u.lack)}</small></button><span>${esc(u.amt)}</span><button type="button" class="sub" data-d="${esc(u.id)}" aria-label="${T`${esc(u.zh)}的配方`}">${T`配方`}</button></li>`)) + (U.length > 5 ? `<button type="button" class="sub" data-all="1">${T`全部 ${U.length} 杯`}</button>` : '') : '') + (U.length && side(g.id) && !flat ? `<div class="out"><p id="kOutWho"></p><button type="button" class="sub" data-x="1" aria-pressed="false">${T`把${esc(g.zh)}拿掉，看看差多少`}</button><div role="status"></div></div>` : '') + (d.trap ? `<p class="trap"><b>${T`容易出错的地方</b>${esc(d.trap)}`}</p>` : ''));
    sec('chen', T('倒进水里，沉还是浮'), !g.fresh && g.cat !== '自己加的' && fall(g) + (flat ? '' : `<button type="button" class="sub" data-w="1">${T`再往水里倒一次`}</button>`));
    const A = alts(g, d); sec('huan', T('没有它怎么办'), (d.swap ? ps(d.swap) : !d.alt && g.sub ? `<p>${esc(g.sub.replace(/[。]?$/, T('。')))}</p>` : '') + (A.length ? ways(A.map(([id, k, t]) => ING[id] ? [ING[id].zh, t || '', side(id) ? id : '', versus(g, ING[id]) + (o.top && o.top.ml && side(g.id) && !flat ? `<div class="out"><button type="button" class="sub" data-sw="${id}" data-dr="${esc(o.top.id)}" data-in="${esc(o.top.zh)}" aria-pressed="false">${T`换到${esc(o.top.zh)}里看看`}</button><div role="status"></div></div>` : ''), GRADE[k]] : [id, t, '', '', GRADE[k]]), 'v') : '') + (A.some(x => x[1] && x[1] < 3 && !/放|倒/.test(x[2])) ? tip(T('没写放多少的，先倒一样多，尝一口再加减。')) : ''));
    sec('fen', T('别搞混'), d.mixup && ways(d.mixup.map(([id, t]) => ING[id] ? [ING[id].zh, t, side(id) ? id : ''] : [id, t, '']), 'v'));
    sec('zi', d.diy && d.diy[0], d.diy && `<ol class="made">${d.diy[1].map(x => `<li>${esc(x)}</li>`).join('')}</ol>${d.diy[2] ? tip(esc(d.diy[2])) : ''}`);
    sec('xuan', d.pickName || T('怎么挑'), d.pick && ps(d.pick));
    const op = o.opened > 1e12 ? o.opened : 0, keep = d.keep, kn = d.keepName || [T('没开'), T('开了'), T('坏了')]; sec('cun', d.cunName || T('开了能放多久'), keep && `<dl class="sip">${kn.map((n, i) => [n, keep[i]]).filter(x => x[1]).map(([a, b]) => `<dt>${a}</dt><dd>${esc(b)}</dd>`).join('')}</dl>${d.days ? `<p class="tipp" id="kOpen">${op && (o.left ?? 1) > .012 ? esc(opened(d, op)) : ''}</p><button type="button" class="sub" data-o="1">${op ? T('记错了，去掉') : T('今天开的，帮我记着')}</button>` : ''}${d.ml && side(g.id) && !BOT.DEF[g.id].solid ? `<div class="left"><label for="kLeft">${T`瓶里还剩多少`}</label><input id="kLeft" type="range" min="0" max="100" value="${Math.round((o.left ?? 1) * 100)}" style="--v:${Math.round((o.left ?? 1) * 100)}%"><p id="kLeftSay" class="tipp" role="status">${left(g.id, o.left ?? 1, U)}</p></div>` : ''}`);
    sec('zuo', T('怎么做的'), d.made && `<ol class="made">${d.made.map(x => `<li>${esc(x)}</li>`).join('')}</ol>${d.within ? `<dl class="sip in">${d.within.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>` : ''}`);
    sec('lai', T('从哪来'), d.from && `<p class="where">${esc(d.from[0])}${d.from[1] ? `<span>${esc(d.from[1])}</span>` : ''}</p>${ps(d.story || [])}`);
    sec('leng', T('顺便一说'), d.trivia && ps(d.trivia));
    sec('myth', T('别信这句'), d.myth && d.myth.map(([a, b]) => `<dl class="sip myth"><dt>${T`常听说`}</dt><dd>${esc(a)}</dd><dt>${T`其实`}</dt><dd>${esc(b)}</dd></dl>`).join(''));
    sec('xin', d.careName || T('喝之前'), (d.care ? ps(d.care) : '') + low(g, d) + (g.abv >= .5 ? `<p>${T`有酒精。${WHO}`}</p><p>${T`《中国居民膳食指南》说，成年人真要喝，一天的酒精也别超过 15 克，也就是一罐啤酒多一点。${daily(g, d)}`}</p>` : U.length || (d.drink || []).some(x => x[2] && grams(x[2].items) >= 1) ? `<p>${T`它自己没有酒精，兑成酒就有了。${WHO}`}</p>` : ''));
    S.sort((a, b) => ORDER.indexOf(a[0]) - ORDER.indexOf(b[0])); const K = kin(g, o.pal, A.map(x => x[0]));
    const src = `<p class="fine">${d.src ? T`资料来自 ${d.src.map(([a, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(a)}</a>`).join(T('、'))}${d.on ? T`，${esc(d.on)}核对` : ''}。` : ''}${g.cat === '自己加的' || g.fresh || (X[g.id] || {}).hide === '酒精甜酸苦' ? '' : T`甜和酸是参考数，你手里那${o.brand ? T('瓶') : T('份')}会差一点；苦是我们自己打的分，最高 5 分。`}${o.brand ? T('瓶子是照着真瓶的样子做的，不是厂家的图。') : ''}</p>`;
    return { one: d.one || '', warn: top(g, d), aka: [d.aka && T`也叫${d.aka}。`, d.like && T`${d.like}。`].filter(Boolean).join(''), say: d.say && can(d.say[0]) ? d.say : null, html: `${d.key ? `<p class="keys">${d.key.map(k => `<span>${esc(k)}</span>`).join('')}</p>` : ''}${g.fresh ? '' : nums(g)}<nav class="jump" aria-label="${T`跳到`}">${CH.map(([n, ks]) => [n, ks, S.find(s => ks.split(' ').includes(s[0]))]).filter(x => x[2]).map(([n, ks, s]) => `<button type="button" data-j="${s[0]}" data-ks="${ks}">${n}</button>`).join('')}</nav>${S.map(([k, n, h]) => `<section data-k="${k}"><h3>${esc(n)}</h3>${h}</section>`).join('')}${K.length ? `<section data-k="jie"><h3>${T`接着看`}</h3>${rows(K.map(([id, t]) => `<li><button type="button" data-g="${id}"><b>${esc(ING[id].zh)}</b></button><span>${t}</span></li>`))}</section>` : ''}${src}` };
  }
  /* 页面上用宋体写的那些字，拿去把网页字体里缺的补上 */
  const serif = () => Object.values(TX).map(d => [d.one, d.key, d.drink && d.drink.map(x => x[0]), d.from && d.from[0], d.within && d.within.map(x => x[0]), d.keepName, d.heName, d.pickName, d.careName, d.cunName, d.diy && d.diy[0], d.dots && d.dots.map(x => x[2]), [d.alt, d.mixup].map(l => l && l.map(x => ING[x[0]] ? '' : x[0]))].flat(3).join('')).join('') + T('闻喝咽下去没开了坏别信这句常听说其实怎么用从哪来顺便一说接着看搞混能放多久有它办倒进水里沉还是浮瓶里还剩多少容易出错的地方拿它调什么味道挑之前') + CH.map(c => c[0]).join('');
  window.ABOUT = { add, table, X, AVOID: [...FOOD, ...Object.keys(AVOID)], has, page, serif, say, opened, left, mine, without, swapped, lack: lackSay, TX };
})();

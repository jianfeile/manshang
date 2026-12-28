/* 生成示意图的出图任务（/ui 接口用的 JSON），写到 jobs/。
   用法：node 最终方案/示意图/源/build.mjs   然后 bash 最终方案/示意图/源/出图.sh
   这些任务只在浏览器内存里改界面，不写网站文件；图片存到 bot/dev/out/，再由 出图.sh 拷回 示意图/。 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const here = fileURLToPath(new URL('.', import.meta.url)), kit = readFileSync(here + 'kit.js', 'utf8');
mkdirSync(here + 'jobs', { recursive: true });
const KIT = { ev: `(()=>{${kit};return 1})()` };
const call = s => ({ ev: `(()=>JSON.stringify(${s}))()` });
const js = s => ({ ev: `(()=>{${s};return 1})()` });
const click = sel => js(`document.querySelector(${JSON.stringify(sel)}).click()`);
const ready = { until: "typeof E!=='undefined'&&E.cups&&E.cups.length>0&&E.ready!==false", ms: 15000 };
const pour = (xy, ms = 1500) => [{ down: xy }, { wait: ms }, { up: 1 }, { wait: 500 }];
const pick = (cat, id) => js(`document.querySelector('#fCat [data-c="${cat}"]').click();document.querySelector('#shelf [data-i=${id}]').click()`);
const step = n => ({ until: `document.getElementById('sStep').textContent.includes('第 ${n} 步')`, ms: 12000 });

/* 自由调：三块冰，金酒、金巴利各倒一点，手里换成甜味美思 */
/* 示意图画的是做完以后的样子：甜味美思的瓶口按瓶盖修复方案补上（只改内存，数值见附录 F） */
const FIX = js("const d=BOT.DEF.svermouth;BOT.add('svermouth',{...d,_s:undefined,body:d.body.slice(0,-1).concat([[29.0,1.44],[29.2,1.5,,,.1],[29.45,1.5,,,.1],[29.6,1.3,,,.1],[30.0,1.3,,,.05],[30.1,1.38,,,.05],[30.2,1.3,,,.05],[30.6,1.3,,,.05],[30.7,1.38,,,.05],[30.8,1.3,,,.05],[31.45,1.3]])})");
const free = xy => [ready, FIX, { wait: 900 }, js("const b=document.querySelector('.tools [data-t=ice]');b.click();b.click();b.click()"), { wait: 1200 }, ...pour(xy), pick('利口酒', 'campari'), { wait: 900 }, ...pour(xy), pick('葡萄酒和清酒', 'svermouth'), { wait: 1200 }];
/* 按配方（尼格罗尼）：冰和金酒让“替我来”做完，停在“倒金巴利” */
const guide = [ready, { wait: 900 }, click('#auto'), step(2), { wait: 600 }, click('#auto'), step(3), { wait: 900 }];
const LIST = "[{zh:'冰',q:'3 块'},{id:'gin',q:'30'},{id:'campari',q:'30'},{id:'svermouth',q:'30'},{zh:'橙皮',q:''}]";

const M = [195, 300], D = [960, 250];
const jobs = {
  'm-free': { url: '/index.html#free', mobile: true, steps: [...free(M), KIT, call('MK.stage({phone:true,reserve:90})'), { wait: 1700 }, call("MK.phoneFree({sel:'svermouth'})"), { wait: 400 }, { shot: 'mk-m-free.jpg' }] },
  'm-free-pour': { url: '/index.html#free', mobile: true, steps: [...free(M), KIT, call('MK.stage({phone:true,reserve:90})'), { wait: 1700 }, { down: M }, { wait: 900 }, call("MK.phoneFree({sel:'svermouth',dim:true})"), { wait: 200 }, { shot: 'mk-m-free-pour.jpg' }, { up: 1 }] },
  'm-shelf': { url: '/index.html#free', mobile: true, steps: [...free(M), KIT, call('MK.stage({phone:true,reserve:90})'), { wait: 1700 }, call("MK.phoneSheet({sel:'svermouth',cat:'基酒'})"), { wait: 500 }, { shot: 'mk-m-shelf.jpg' }] },
  'm-guide': { url: '/index.html#mix-negroni', mobile: true, steps: [...guide, KIT, call('MK.stage({phone:true,reserve:90,hideMark:true})'), { wait: 1700 }, call(`MK.phoneGuide({list:${LIST},cur:2})`), { wait: 300 }, { down: M }, { wait: 1050 }, { shot: 'mk-m-guide.jpg' }, { up: 1 }] },
  'd-free': { url: '/index.html#free', steps: [...free(D), KIT, call('MK.stage({phone:false})'), { wait: 1900 }, call("MK.deskFree({sel:'svermouth'})"), { wait: 400 }, { shot: 'mk-d-free.jpg' }] },
  'd-guide': { url: '/index.html#mix-negroni', steps: [...guide, KIT, call('MK.stage({phone:false,hideNote:true})'), { wait: 1900 }, call(`MK.deskGuide({list:${LIST},cur:2})`), { wait: 300 }, { down: [720, 300] }, { wait: 1050 }, { shot: 'mk-d-guide.jpg' }, { up: 1 }] },
};
/* 小图拼图：每张 4 瓶，同一个取景高度（36 厘米），纯白底 */
const TH = { t1: ['gin,vodka,citron,rum', 's1,bs1'], t2: ['darkrum,amberrum,cachaca,tequila', 'bs1,bs2'], t3: ['bourbon,rye,scotch,islay', 's1,bs2'], t4: ['cognac,aquavit,mezcal,repo', 'bs1,bs2'], t5: ['triple,campari,svermouth,soda', 's1,wn,sf'], t6: ['lime,lemon,syrup,bitters', 'jc,sy1,bs2'] };
for (const [k, [ids, files]] of Object.entries(TH)) jobs['th-' + k] = { url: `/dev/index.html?ids=${ids}&files=${files}&blind=1&hv=36`, w: 480, h: 300, dpr: 2, steps: [{ until: "document.body.classList.contains('ready')||!!document.getElementById('fail')", ms: 20000 }, js('E.theme={ground:[1,1,1],disc:[1,1,1]};E.render();E.gl.finish()'), { shot: `mk-th-${k}.jpg` }] };
/* 量尺寸：各种屏幕 × 六种杯子 × 三瓶（默认的金酒、屏上最胖的浓缩咖啡壶、矮胖的龙舌兰），待命和按住倒各量一次。
   窄屏量两遍：ms- 是杯口上方那段从 54 像素起（现在的算法）；ms2- 是让到左上标题块下面（从 160 像素起） */
const VP = { p360x640: [360, 640], p375x667: [375, 667], p390x664: [390, 664], p390x844: [390, 844], p430x932: [430, 932], t768x1024: [768, 1024], l844x390: [844, 390], d1024x768: [1024, 768], d1280x720: [1280, 720], d1440x900: [1440, 900], d1920x1080: [1920, 1080] };
const BOTS = [['基酒', 'gin'], ['其他', 'espresso'], ['基酒', 'tequila']];
for (const [k, [w, h]] of Object.entries(VP)) {
  const narrow = w < 560 || w / h < 1.2, mob = k[0] !== 'd', xy = [Math.round(w / 2), Math.round(h * .3)], col = w >= 1200 ? '{}' : h < 481 ? '{colL:190,colR:190,colH:196}' : '{colL:235,colR:235,colH:318}';
  for (const lift of narrow ? [0, 106] : [0]) {
    const st = [ready, { wait: 700 }, KIT, call(`MK.stage({phone:${narrow},reserve:90,lift:${lift}})`), { wait: 1600 }];
    for (let gi = 0; gi < 6; gi++) { for (const [cat, id] of BOTS) st.push(pick(cat, id), { wait: 650 }, call(`MK.measure('idle',${col})`), { down: xy }, { wait: 750 }, call(`MK.measure('pour',${col})`), { up: 1 }, js("document.querySelector('.tools [data-t=clear]').click()"), { wait: 250 }); st.push(click('.tools [data-t=glass]'), { wait: 900 }); }
    jobs[(lift ? 'ms2-' : 'ms-') + k] = { url: '/index.html#free', mobile: mob, w, h, dpr: mob ? 2 : 1, timeout: 240000, steps: st };
  }
}
/* ---------- 推荐稿（三位评委合成）：kit2.js ---------- */
const kit2 = readFileSync(here + 'kit2.js', 'utf8'), KIT2 = { ev: `(()=>{${kit2};return 1})()` };
const A = (name, o) => { jobs['a-' + name] = o; };
A('m-free', { url: '/index.html#free', mobile: true, steps: [...free(M), KIT, KIT2, call('MK2.stage({phone:true})'), { wait: 1700 }, call("MK2.phoneFree({sel:'svermouth'})"), { wait: 400 }, { shot: 'mk-a-m-free.jpg' }] });
A('m-free-pour', { url: '/index.html#free', mobile: true, steps: [...free(M), KIT, KIT2, call('MK2.stage({phone:true})'), { wait: 1700 }, { down: M }, { wait: 900 }, call("MK2.phoneFree({sel:'svermouth',hold:true})"), { wait: 200 }, { shot: 'mk-a-m-free-pour.jpg' }, { up: 1 }] });
A('m-shelf', { url: '/index.html#free', mobile: true, steps: [...free(M), KIT, KIT2, call('MK2.stage({phone:true})'), { wait: 1700 }, call("MK2.phoneSheet({sel:'svermouth',cat:'基酒'})"), { wait: 500 }, { shot: 'mk-a-m-shelf.jpg' }] });
A('m-guide', { url: '/index.html#mix-negroni', mobile: true, steps: [...guide, KIT, KIT2, call('MK2.stage({phone:true,guide:true})'), { wait: 1700 }, call('MK2.phoneGuide()'), { wait: 300 }, { down: M }, { wait: 1050 }, { shot: 'mk-a-m-guide.jpg' }, { up: 1 }] });
A('m-free-360', { url: '/index.html#free', mobile: true, w: 360, h: 640, steps: [...free([180, 200]), KIT, KIT2, call('MK2.stage({phone:true})'), { wait: 1700 }, call("MK2.phoneFree({sel:'svermouth'})"), { wait: 400 }, { shot: 'mk-a-m-free-360.jpg' }] });
A('d-free', { url: '/index.html#free', steps: [...free(D), pick('基酒', 'gin'), { wait: 900 }, KIT, KIT2, call('MK2.stage({phone:false})'), { wait: 1900 }, call("MK2.deskFree({sel:'gin'})"), { wait: 400 }, { shot: 'mk-a-d-free.jpg' }] });
A('d-guide', { url: '/index.html#mix-negroni', steps: [...guide, KIT, KIT2, call('MK2.stage({phone:false,hideNote:true})'), { wait: 1900 }, call(`MK2.deskGuide({list:${LIST},cur:2})`), { wait: 300 }, { down: [720, 300] }, { wait: 1050 }, { shot: 'mk-a-d-guide.jpg' }, { up: 1 }] });
/* 推荐稿的量尺寸：同样六种杯 × 三瓶 × 待命和按住倒，矩形换成推荐稿的字块、两条带、底栏、电脑两栏 */
for (const [k, [w, h]] of Object.entries(VP)) {
  const narrow = w < 560 || w / h < 1.2, mob = k[0] !== 'd', xy = [Math.round(w / 2), Math.round(h * .3)];
  const st = [ready, { wait: 700 }, KIT, KIT2, call(`MK2.stage({phone:${narrow}})`), { wait: 1600 }];
  for (let gi = 0; gi < 6; gi++) { for (const [cat, id] of BOTS) st.push(pick(cat, id), { wait: 650 }, call("MK2.measure('idle')"), { down: xy }, { wait: 750 }, call("MK2.measure('pour')"), { up: 1 }, js("document.querySelector('.tools [data-t=clear]').click()"), { wait: 250 }); st.push(click('.tools [data-t=glass]'), { wait: 900 }); }
  jobs['msa-' + k] = { url: '/index.html#free', mobile: mob, w, h, dpr: mob ? 2 : 1, timeout: 240000, steps: st };
}
/* 酒瓶的路径：进吧台那一下、换瓶那一下，每帧记瓶身的外框，看它从哪出现、扫不扫过右边的栏 */
const trk = { ev: 'MK2.track(1700).then(JSON.stringify)' };
const reenter = [js("location.hash=''"), { wait: 1200 }, js("location.hash='#free'"), { wait: 30 }];
for (const [k, [w, h]] of Object.entries({ p360x640: [360, 640], p390x664: [390, 664], p390x844: [390, 844], d1280x720: [1280, 720], d1440x900: [1440, 900], d1920x1080: [1920, 1080] })) {
  const mob = k[0] === 'p', st = [ready, { wait: 700 }, KIT, KIT2, call(`MK2.stage({phone:${mob}})`), { wait: 1600 }, call('Object.assign(MK2.K(),{geo:MK.geo(),railTop:Math.round(MK2.rocksRim(MK.geo().base,' + mob + '))})'), ...reenter, trk, { wait: 400 }];
  for (let gi = 0; gi < 6; gi++) st.push(call('MK.geo()'), pick('基酒', 'vodka'), trk, pick('基酒', 'tequila'), trk, pick('其他', 'espresso'), trk, pick('基酒', 'gin'), { wait: 900 }, click('.tools [data-t=glass]'), { wait: 900 });
  jobs['tk-' + k] = { url: '/index.html#free', mobile: mob, w, h, dpr: mob ? 2 : 1, timeout: 240000, steps: st };
}
for (const [k, j] of Object.entries(jobs)) writeFileSync(`${here}jobs/${k}.json`, JSON.stringify(j));
console.log('写好', Object.keys(jobs).length, '个任务：', Object.keys(jobs).join(' '));

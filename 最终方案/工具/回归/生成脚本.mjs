#!/usr/bin/env node
/* 生成本目录下全部回归脚本。改了网站以后要调整检查项，就改这个文件再运行：
     node 生成脚本.mjs
   吧台换成新排法（P2）以后也要重新生成一次：搅拌画圈的位置跟着换。
   它只写 .json（不联网、不碰网站文件）。每个 .json 是一份可以直接 POST 给渲染服务 /ui 的任务：
     d-*.json  电脑 1440×900    m-*.json  手机 390×844 dpr2    s-*.json  手机 360×640 dpr2
     v-<宽>x<高>.json  取景数字：16 种屏幕各一份，只读 E.view 和杯子位置，不点不拖（配 比取景.mjs 用）
   约定：
   1. 每个检查是一步 ev，返回 {t:检查名, ok:真假, v:看到的值}；只记录不判对错的返回 {t, v}。
      名字带【基线】的是“内容钉子”（98 杯、145 样……），故意改了内容就到下面「基线」里改数字。
   2. 每份任务开头把浏览器里 ms.* 的存储备份并清空，结尾还原（无头浏览器是大家共用的）。
   3. 截图一律 fa-t-<脚本名>-<序号>.jpg，存在 bot/dev/out/，每次重跑覆盖同名文件。
   4. 写死的坐标都在下面「视口」里，来源是脚本自己量的杯子位置（见各脚本里“杯子位置”那一步）。 */
import { writeFileSync, readFileSync, readdirSync, unlinkSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const DIR = dirname(fileURLToPath(import.meta.url));
const GOLD = JSON.parse(readFileSync(join(DIR, '基线-分享码.json'), 'utf8'));

/* ───────── 基线：现在网站的内容数字。内容有意变了就改这里 ───────── */
const B = {
  酒数: 98, 大师数: 10, 大师酒数: 63, 原料数: 145, 鲜货: ['薄荷', '生姜', '罗勒', '黄瓜', '鲜覆盆子'],
  搜金巴利: ['尼格罗尼', '花花公子', '美国佬', '蚊子', '巫毒小子'],
  苦: 17, 苦加金酒: ['尼格罗尼', '金汤力', '柚香尼格罗尼', '三个 G', '早餐马天尼'],
  大师各几杯: { antinori: 6, berg: 6, caporale: 8, gokan: 4, perrone: 6, lyan: 5, lorincz: 9, soto: 6, ross: 8, calabrese: 5 },
  酒柜各类几格: { 全部: 150, 基酒: 31, 利口酒: 30, 葡萄酒和清酒: 12, 苦精: 5, 果汁: 14, 糖浆: 24, 气泡: 12, 其他: 22 },
  尼格罗尼步骤: ['ice:serve:3', 'pour:serve:gin:30', 'pour:serve:campari:30', 'pour:serve:svermouth:30', 'stir:serve', 'garnish:serve'],
  玛格丽特步骤: ['rim:serve', 'pour:work:tequila:50', 'pour:work:triple:20', 'pour:work:lime:15', 'ice:work:4', 'shake:work', 'strain:serve', 'garnish:serve'],
  回归甲: GOLD.自写配方样例,
};

/* ───────── 视口和写死的坐标 ───────── */
const VP = {
  d: { 名: '电脑 1440×900', mobile: false, w: 1440, h: 900, dpr: 1, pt: [1000, 450], fpt: [1000, 450], stir: [952, 594, 80], shake: [1000, 520, 150], sy: 450, back: [40, 450], pk: [380, 450] },
  m: { 名: '手机 390×844', mobile: true, w: 390, h: 844, dpr: 2, pt: [195, 300], fpt: [195, 300], stir: [195, 435, 60], shake: [195, 400, 110], sy: 380, back: [195, 30], pk: [120, 300] },
  s: { 名: '手机 360×640', mobile: true, w: 360, h: 640, dpr: 2, pt: [180, 250], fpt: [180, 200], stir: [180, 273, 45], shake: [180, 260, 80], sy: 220, back: [180, 20], pk: [120, 200] },
};
/* 按配方这一屏是新排法（P2）还是老排法：看 bot/js/app.js 里 layNow 那一行，手机从 P2.6 起是新的，电脑从 P2.7 起。
   要自己指定，命令前加 MS_LAY=新 或 MS_LAY=老。只有画圈的圆心靠它：杯子在新排法里挪了地方。别的检查两种排法都认 */
const LAY = (() => { let t = ''; try { t = (/const layNow = .*/.exec(readFileSync(join(DIR, '../../../bot/js/app.js'), 'utf8')) || [''])[0]; } catch { } const f = process.env.MS_LAY; return { m: f ? f === '新' : /'p'/.test(t) && !/'free'/.test(t), d: f ? f === '新' : /'d'/.test(t) }; })();
if (LAY.d) VP.d.stir = [720, 594, 80];
if (LAY.m) { VP.m.stir = [195, 524, 60]; VP.s.stir = [180, 353, 45]; }
/* pt   吧台里“按住画面”的落点（引导模式）   fpt  自由调里的落点（360×640 时画面中心被面板盖住，所以单列）
   stir 搅拌画圈的圆心和半径                 shake 摇壶的起点和上下幅度
   sy   首页滑卡片的高度                     back 配方单背景上的一点          pk  拿近看时拖瓶子的起点（照 cdp/bt3.mjs） */

/* ───────── 页面里的小工具：每次整页加载后注入一次，之后各步用 T.xxx ───────── */
const LIB = `const T=window.T={};
T.q=s=>document.querySelector(s);T.qa=s=>[...document.querySelectorAll(s)];
T.tx=s=>{const e=T.q(s);return e?e.textContent.trim():null};
T.sleep=ms=>new Promise(r=>setTimeout(r,ms));
T.ls=k=>JSON.parse(localStorage.getItem('ms.'+k)||'null');
T.vp=()=>[innerWidth,innerHeight,devicePixelRatio];
T.ov=()=>document.documentElement.scrollWidth-innerWidth;
T.r=s=>{const e=T.q(s);if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.left),Math.round(b.top),Math.round(b.width),Math.round(b.height)]};
T.box=s=>{const e=T.q(s);if(!e||e.hidden)return null;const b=e.getBoundingClientRect();return b.width>1&&b.height>1?[Math.round(b.left),Math.round(b.top),Math.round(b.right),Math.round(b.bottom)]:null};
T.tag=h=>h?h.tagName.toLowerCase()+(h.id?'#'+h.id:'')+(typeof h.className==='string'&&h.className?'.'+h.className.split(' ')[0]:''):'空';
T.see=s=>{const e=T.q(s);if(!e)return '没有这个元素';const b=e.getBoundingClientRect();if(b.width<2||b.height<2)return '大小是 0';const x=b.left+b.width/2,y=b.top+b.height/2;if(x<0||y<0||x>innerWidth||y>innerHeight)return '在屏幕外 '+Math.round(x)+','+Math.round(y);const h=document.elementFromPoint(x,y);return h&&(h===e||e.contains(h))?true:'被挡住：'+T.tag(h)};
T.at=(x,y)=>{const h=document.elementFromPoint(x,y);return h?(h.id||T.tag(h)):null};
T.into=s=>{const e=T.q(s);if(!e)return null;e.scrollIntoView({block:'center',inline:'center',behavior:'instant'});return T.r(s)};
T.set=(s,v)=>{const e=T.q(s);e.value=v;e.dispatchEvent(new InputEvent('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));return e.value};
T.names=()=>T.qa('#grid .card h3').map(h=>h.textContent);
T.on=s=>{const e=T.q(s);return !!e&&e.classList.contains('on')};
T.tools=()=>E.tools.map(t=>t.bot?'真瓶:'+t.bot+(t.open?'/去盖':'/带盖'):t.m);
T.small=root=>T.qa(root+' button').map(b=>[b,b.getBoundingClientRect()]).filter(([b,r])=>r.width>2&&r.height>2&&(r.width<44||r.height<44)).map(([b,r])=>[(b.id||b.dataset.t||b.textContent.trim()).slice(0,12),Math.round(r.width),Math.round(r.height)]).slice(0,30);
T.S=()=>({步:T.tx('#sStep'),标题:T.tx('#sTitle'),提示:T.tx('#sHint'),读数:T.tx('#sRead'),主按钮:T.tx('#hold'),代劳:T.q('#auto').hidden?null:T.tx('#auto'),跳过:T.tx('#skip'),小贴士:T.on('#note')?T.tx('#note span'):null,类型:APP.cur&&APP.cur.t,原料:APP.cur&&APP.cur.g&&APP.cur.g.id||null,已倒:APP.cur?+(APP.cur.done||0).toFixed(1):null,进度:APP.cur?+(APP.cur.k||0).toFixed(2):null,浮条:T.on('#toast')?T.tx('#toast'):null,手里:T.tools(),刻度:T.on('#mark')?T.tx('#mark b'):null,到线:T.q('#mark').classList.contains('hit')});
T.F=()=>({说明:T.tx('#fStat'),毫升:+APP.serve.liq.vol.toFixed(1),成分:Object.fromEntries(Object.entries(APP.serve.liq.parts).map(([k,v])=>[k,+v.toFixed(1)])),冰:APP.serve.ice.length,杯:APP.serve.g.id,选中:(T.q('#shelf [aria-selected=true]')||{}).textContent||null,分类:(T.q('#fCat [aria-selected=true]')||{}).textContent||null,浮条:T.on('#toast')?T.tx('#toast'):null,手里:T.tools(),转:+APP.serve.liq.swirl.toFixed(2),晃:+APP.serve.liq.agit.toFixed(2)});
T.R=()=>({出现:!T.q('#result').hidden,标题:T.tx('#result h2'),大字:T.tx('#result .big b'),评语:T.tx('#result .big p'),各样:T.qa('#result .bars div').map(d=>d.textContent),度数:T.qa('#result > p').map(p=>p.textContent),按钮:T.qa('#result button').map(b=>(b.id||'同类')+':'+b.textContent),最好成绩:T.ls('best'),倒酒记录:APP.log.map(l=>[l.s.g.id,+l.ml.toFixed(1),l.s.byAuto?'代劳':'自己'])});
T.cup=()=>{const v=APP.cur&&APP.cur.on==='work'?APP.work:APP.serve,k=innerWidth/E.gl.drawingBufferWidth,p=(x,y)=>{const q=E.project([x,y,0]);return [Math.round(q[0]*k),Math.round(q[1]*k)]},rim=p(v.pos[0],v.g.H),base=p(v.pos[0],v.g.yb);return {杯:v.g.id,x:rim[0],杯口:rim[1],液面:p(v.pos[0],v.liq.level)[1],杯底:base[1],左:p(v.pos[0]-v.g.rim,v.g.H)[0],右:p(v.pos[0]+v.g.rim,v.g.H)[0],毫升:+v.liq.vol.toFixed(1),冰:v.ice.length}};
T.parts=s=>document.documentElement.dataset.lay&&(s==='#free'||s==='#panel')?['#fStat','#fCat','#fShelf','.tools','#fB','#fRead','#fIn','#fTip','#sTop','#sRead','#pB','#sList','#sTip','#motion'].filter(x=>T.q(x)&&T.q(x).getClientRects().length&&getComputedStyle(T.q(x)).opacity>.05).map(T.box):[T.box(s)];
T.clear=(c,s)=>{const p=T.parts(s);return p.length>0&&p.every(b=>!b||c.右<=b[0]||c.左>=b[2]||c.杯底<=b[1]||c.杯口>=b[3])};
T.inCup=(c,x,y)=>x>c.左&&x<c.右&&y>c.杯口-20&&y<c.杯底;
T.steps=id=>APP.stepsOf(APP.find(id)).map(s=>s.t+':'+s.on+(s.g&&s.g.id?':'+s.g.id:'')+(s.ml?':'+s.ml:'')+(s.n?':'+s.n:''));
T.stub=()=>{window.__clip=null;window.__share=null;navigator.clipboard.writeText=t=>{window.__clip=t;return Promise.resolve()};if(navigator.share)navigator.share=o=>{window.__share=o;return Promise.resolve()};return {有分享面板接口:!!navigator.share}};
return 'T 已注入'`;

/* ───────── 拼步骤的小函数 ───────── */
const J = JSON.stringify;
const W = ms => ({ wait: ms });
const U = (cond, ms = 8000, 名 = '') => ({ until: cond, ms, 名: 名 || cond });
const ck = (t, v, ok) => ({ ev: `let v,ok=false;try{v=(${v});ok=!!(${ok})}catch(e){return {t:${J(t)},ok:false,v:v===undefined?null:v,出错:String(e&&e.message||e)}}return {t:${J(t)},ok,v}` });
const eq = (t, v, want) => ({ ev: `let v,w=${J(want)};try{v=(${v})}catch(e){return {t:${J(t)},ok:false,v:null,出错:String(e&&e.message||e)}}const ok=JSON.stringify(v)===JSON.stringify(w);return ok?{t:${J(t)},ok,v}:{t:${J(t)},ok,v,应为:w}` });
const rec = (t, v) => ({ ev: `let v;try{v=(${v})}catch(e){v='出错：'+String(e&&e.message||e)}return {t:${J(t)},v}` });
/* 已知问题：不算不过，但每次都量一遍；“好了”变成 true 说明这条现在没问题了 */
const kn = (t, v, ok) => ({ ev: `let v,好了=false;try{v=(${v});好了=!!(${ok})}catch(e){v='出错：'+String(e&&e.message||e)}return {t:${J('已知问题：' + t)},v,好了}` });
const run = code => ({ ev: /^\s*(return|const|let|for|while|await)\b/.test(code) ? code : 'const _=0;' + code });   // /ui 的 ev 只有以这几个词开头才当成多条语句
const TAP = (sel, 名, o = {}) => [o.into ? [run(`return T.into(${J(sel)})`), W(o.wait || 350)] : [], ck('点得到：' + (名 || sel), `T.see(${J(sel)})`, 'v===true'), { tap: sel }];
const ON = (pt, id = 'stage') => ck('落点 ' + pt.join(',') + ' 在 #' + id + ' 上', `T.at(${pt[0]},${pt[1]})`, `v===${J(id)}`);
const BAR = `APP.mode==='bar'&&!!APP.cur`, HOME = `APP.mode==='home'`, LISTUP = `T.q('#list').getBoundingClientRect().top<innerHeight*.35`;
const PAD = n => String(n).padStart(2, '0');
let GON = 0, CUR = '';
const GO = hash => [{ goto: '/index.html?k=' + (++GON) + hash }, run(LIB)];
const SHOT = n => ({ shot: `fa-t-${CUR}-${n}.jpg` });
const circle = ([cx, cy, r], turns, gap = 30) => { const a = []; for (let i = 1; i <= 12 * turns; i++) { const t = i / 12 * 2 * Math.PI; a.push({ move: [Math.round(cx + r * Math.cos(t)), Math.round(cy + r * Math.sin(t))] }, W(gap)); } return a; };
const PRE = `const K=Object.keys(localStorage).filter(k=>k.startsWith('ms.'));if(!localStorage.getItem('rg.bak'))localStorage.setItem('rg.bak',JSON.stringify(Object.fromEntries(K.map(k=>[k,localStorage.getItem(k)]))));K.forEach(k=>localStorage.removeItem(k));return {t:'开工前：备份并清空本站存储',v:K}`;
const POST = `const b=localStorage.getItem('rg.bak');Object.keys(localStorage).filter(k=>k.startsWith('ms.')).forEach(k=>localStorage.removeItem(k));if(b){const o=JSON.parse(b);for(const k in o)localStorage.setItem(k,o[k]);localStorage.removeItem('rg.bak')}return {t:'收工：存储已还原',ok:true,v:b?JSON.parse(b):'没有备份（本来就是空的）'}`;

/* ══════════ 1 首页 ══════════ */
function home(p, v) {
  const D = v === 'd', sy = p.sy;
  const cur = (n, 名) => ck(名, `[T.tx('#pNow'),T.tx('#iName'),DATA.DRINKS[${n - 1}].zh]`, `v[0]===${J(PAD(n))}&&v[1]===v[2]`);
  const sheetOpen = 名 => ck(名, `{开:T.q('#dlg').open,标题:T.tx('#dBody h2'),当前:T.tx('#iName')}`, `v.开&&v.标题===v.当前`);
  const sheetShut = 名 => ck(名, `T.q('#dlg').open`, `v===false`);
  return [
    GO(''), W(1800),
    rec('环境', `{ua:navigator.userAgent,视口:T.vp(),粗指针:matchMedia('(pointer:coarse)').matches,画布:[E.gl.drawingBufferWidth,E.gl.drawingBufferHeight],显卡:(()=>{const g=E.gl,x=g.getExtension('WEBGL_debug_renderer_info');return x?g.getParameter(x.UNMASKED_RENDERER_WEBGL):''})()}`),
    eq('【基线】首屏是第 1 杯尼格罗尼，共 98 杯', `[T.tx('#iName'),T.tx('#iEn'),T.tx('#pNow'),T.tx('#pAll')]`, ['尼格罗尼', 'Negroni', '01', String(B.酒数)]),
    ck('首屏卡片和数据对得上', `{名:T.tx('#iName'),一句话:T.tx('#iLine'),口味度数:T.tx('#iFacts'),全部:T.tx('#iAll'),卡片条:T.q('#strip').children.length,酒数:DATA.DRINKS.length,标题:document.title}`, `v.名===DATA.DRINKS[0].zh&&v.一句话.length>4&&v.全部==='全部 '+v.酒数+' 杯'&&v.卡片条===v.酒数&&v.口味度数.includes('1/'+v.酒数)`),
    ck('三维画面起来了（不是报错页）', `{杯子:E.cups.length,ready:document.body.classList.contains('ready'),fail:!!T.q('#fail')}`, `v.杯子>=1&&v.ready&&!v.fail`),
    ck('没有横向滚动', `T.ov()`, `v<=0`),
    ck('首屏该点的都点得到（没被挡、没出屏）', `Object.fromEntries(${J(D ? ['#goList', '#goMas', '#goFree', '#goCab', '.snd', '#iGo', '#iRec', '#iAll', '#next'] : ['#goMas', '#goFree', '#goCab', '.snd', '#iGo', '#iRec', '#iAll'])}.map(s=>[s,T.see(s)]))`, `Object.values(v).every(x=>x===true)`),
    D ? eq('在第 1 杯时“上一杯”是灰的', `T.q('#prev').disabled`, true)
      : rec('现状：手机竖屏上翻页按钮和顶栏“酒单”是藏起来的（靠滑动和“全部 N 杯”）', `{翻页条:T.r('#pos'),顶栏酒单:T.r('#goList')}`),
    rec('不到 44 像素的按钮', `T.small('#home')`),
    SHOT('1'),
    D ? [
      TAP('#next', '下一杯'), W(800), cur(2, '点“下一杯”到第 2 杯'),
      TAP('#next', '下一杯'), W(800), cur(3, '再点到第 3 杯'),
      TAP('#prev', '上一杯'), W(800), cur(2, '点“上一杯”回第 2 杯'),
      { tap: [Math.round(p.w * .62), sy] }, W(800), cur(3, '点画面右半边=下一杯'),
      { tap: [Math.round(p.w * .15), sy] }, W(800), cur(2, '点画面左边=上一杯'),
      { drag: [700, sy, 380, sy, 200] }, W(1100), cur(3, '鼠标按住往左拖=下一杯'),
      ck('拖进度条跳到第 50 杯（合成 input 事件）', `(T.set('#pBar',50),await T.sleep(700),[T.tx('#pNow'),T.tx('#iName'),DATA.DRINKS[49].zh])`, `v[0]==='50'&&v[1]===v[2]`),
      run(`return T.set('#pBar',1)`), W(700), cur(1, '进度条拖回第 1 杯'),
    ] : [
      { drag: [p.w - 90, sy, 80, sy, 220] }, W(1000), cur(2, '往左滑到第 2 杯'),
      { drag: [80, sy, p.w - 90, sy, 220] }, W(1000), cur(1, '往右滑回第 1 杯'),
      { tap: [p.w - 20, sy] }, W(1000), cur(2, '点右边缘=下一杯'),
      { tap: [20, sy] }, W(1000), cur(1, '点左边缘=上一杯'),
    ],
    /* 配方单 */
    TAP('#iRec', '看配方'), W(700),
    ck('“看配方”弹出配方单', `{开:T.q('#dlg').open,标题:T.tx('#dBody h2'),当前:T.tx('#iName'),行:T.qa('#dBody tbody tr').map(r=>r.textContent),步骤:T.qa('#dBody ol li').length,按钮:T.qa('#dBody .btns button').map(b=>b.id+':'+b.textContent),小字:T.tx('#dBody .fine'),位置:T.r('#dlg')}`, `v.开&&v.标题===v.当前&&v.行.length>=2&&v.步骤>=1&&v.按钮.some(b=>b.startsWith('dGo:'))&&v.按钮.some(b=>b.startsWith('dCopy:'))&&/含酒精约 [0-9.]+ 克/.test(v.小字)`),
    ck('【基线】尼格罗尼的配方行：金酒、金巴利、甜味美思各 30 ml，装饰橙片', `T.qa('#dBody tbody tr').map(r=>r.textContent)`, `v.length===4&&v[0].startsWith('金酒')&&v[0].endsWith('30 ml')&&v[1].startsWith('金巴利')&&v[1].endsWith('30 ml')&&v[2].startsWith('甜味美思')&&v[2].endsWith('30 ml')&&v[3]==='装饰橙片'`),
    SHOT('recipe'),
    TAP('#dBody [data-u="oz"]', '单位 oz'), W(300),
    ck('点 oz 换单位并记住', `{行:T.qa('#dBody tbody tr').map(r=>r.textContent),存:T.ls('unit')}`, `v.行[0].includes('oz')&&v.存==='oz'`),
    TAP('#dBody [data-u="ml"]', '单位 ml'), W(300),
    ck('点 ml 换回来', `{行:T.qa('#dBody tbody tr').map(r=>r.textContent),存:T.ls('unit')}`, `v.行[0].includes('ml')&&v.存==='ml'`),
    TAP('#dX', '关闭'), W(500), sheetShut('点 × 关掉配方单'),
    TAP('#iRec', '看配方'), W(600), sheetOpen('再打开'),
    rec('配方单背景那一点上是什么', `T.at(${p.back[0]},${p.back[1]})`),
    { tap: p.back }, W(500), sheetShut('点背景关掉配方单'),
    D ? [TAP('#iRec', '看配方'), W(600), sheetOpen('再打开'), { key: ['Escape', 'Escape', 27, 40] }, W(500), sheetShut('按 Esc 关掉配方单')] : [],
    /* 进吧台再回来 */
    TAP('#iGo', '上手调'), U(BAR, 8000, '进吧台'), W(600),
    ck('点“上手调”进这杯的吧台', `{地址:location.hash,台上:T.tx('#bName'),标题:document.title,第一步:T.tx('#sTitle')}`, `v.地址==='#mix-negroni'&&v.台上==='尼格罗尼'&&!!v.第一步`),
    TAP('#bBack', '返回'), U(HOME, 5000, '回首页'), W(800),
    ck('返回后回到首页原来那杯', `{地址:location.hash,名:T.tx('#iName'),第几:T.tx('#pNow'),标题:document.title}`, `v.地址===''&&v.名==='尼格罗尼'&&v.第几==='01'&&v.标题==='满上调酒台'`),
    D ? [{ tap: [Math.round(p.w * .40), sy] }, U(BAR, 8000, '点画面中间进吧台'), W(400), eq('点画面中间=上手调这杯', `location.hash`, '#mix-negroni'), TAP('#bBack', '返回'), U(HOME, 5000, '回首页'), W(800)]
      : [{ tap: [Math.round(p.w / 2), sy] }, U(BAR, 8000, '点杯子进吧台'), W(400), eq('点杯子=上手调这杯', `location.hash`, '#mix-negroni'), TAP('#bBack', '返回'), U(HOME, 5000, '回首页'), W(800)],
    /* 顶栏 */
    TAP('.snd', '声音开关'), W(300), ck('点声音开关：关掉并记住（只验开关状态，声音本身没法测）', `{按下:T.q('.snd').getAttribute('aria-pressed'),存:T.ls('snd'),字:T.tx('.snd')}`, `v.按下==='false'&&v.存===false`),
    TAP('.snd', '声音开关'), W(300), ck('再点：打开', `{按下:T.q('.snd').getAttribute('aria-pressed'),存:T.ls('snd')}`, `v.按下==='true'&&v.存===true`),
    TAP('#goFree', '顶栏“自由调”'), U(`${BAR}&&APP.cur.t==='free'`, 8000, '进自由调'), W(400),
    ck('顶栏“自由调”进自由调', `{地址:location.hash,台上:T.tx('#bName')}`, `v.地址==='#free'&&v.台上==='自由调'`),
    TAP('#bBack', '返回'), U(HOME, 5000, '回首页'), W(800),
    TAP('#goMas', '顶栏“大师”'), U(LISTUP, 5000, '滚到酒单区'), W(700),
    eq('顶栏“大师”滚到大师页签', `T.q('#tabM').getAttribute('aria-pressed')`, 'true'),
    run(`scrollTo(0,0);return 1`), W(700),
    TAP('#goCab', '顶栏“我的酒柜”'), U(LISTUP, 5000, '滚到酒单区'), W(700),
    eq('顶栏“我的酒柜”滚到酒柜页签', `T.q('#tabB').getAttribute('aria-pressed')`, 'true'),
    run(`scrollTo(0,0);return 1`), W(700),
    TAP('#iAll', '全部 N 杯'), U(LISTUP, 5000, '滚到酒单区'), W(700),
    eq('“全部 N 杯”滚到酒单页签', `T.q('#tabA').getAttribute('aria-pressed')`, 'true'),
  ];
}

/* ══════════ 2 酒单页签 ══════════ */
function list(p, v) {
  const D = v === 'd', C1 = '#grid li:nth-child(1) .card';
  const openPeek = [run(`return T.into(${J(C1)})`), W(900), TAP(C1, '第 1 格'), W(1200)];
  return [
    GO(''), W(900),
    D ? TAP('#goList', '顶栏“酒单”') : TAP('#iAll', '全部 N 杯'), U(LISTUP, 5000, '滚到酒单区'), W(1200),
    ck('酒单页签：格子数和数据一致', `{页签:T.q('#tabA').getAttribute('aria-pressed'),格子:T.qa('#grid .card').length,墙上:WALL.items.length,酒数:DATA.DRINKS.length,计数:T.tx('#lCount')}`, `v.页签==='true'&&v.格子===v.酒数&&v.墙上===v.酒数&&v.计数===v.酒数+' 杯，每一杯都能上手调'`),
    eq('【基线】酒单 98 格', `T.qa('#grid .card').length`, B.酒数),
    ck('口味、基酒筛选按钮齐全', `{口味:T.qa('#fTaste button').map(b=>b.textContent),基酒:T.qa('#fBase button').map(b=>b.textContent)}`, `JSON.stringify(v.口味)===JSON.stringify(DATA.TASTES)&&v.基酒.length===1+Object.keys(DATA.BASES).length&&v.基酒[0]==='我家能调的'`),
    ck('没有横向滚动', `T.ov()`, `v<=0`),
    rec('墙的排法', `{列:WALL.L.cols,行:WALL.L.rows,格宽:WALL.L.cw,格高:WALL.L.ch}`),
    rec('不到 44 像素的按钮', `T.small('#list')`),
    SHOT('1'),
    /* 搜索（直接给输入框赋值再发 input 事件；真输入法没法测） */
    run(`return T.into('#q')`), W(400),
    ck('搜“金巴利”：用到金巴利的都在', `(T.set('#q','金巴利'),{名单:T.names(),计数:T.tx('#lCount')})`, `v.名单.length>0&&v.计数===v.名单.length+' 杯，每一杯都能上手调'&&DATA.DRINKS.filter(d=>d.items.some(i=>i.id==='campari')).every(d=>v.名单.includes(d.zh))`),
    eq('【基线】搜“金巴利”是这 5 杯', `T.names()`, B.搜金巴利),
    W(900), SHOT('search'),
    ck('搜不到时给提示', `(T.set('#q','zzzz'),{几格:T.names().length,提示:T.q('#none').hidden?null:T.tx('#none'),计数:T.tx('#lCount')})`, `v.几格===0&&v.计数==='0 杯'&&!!v.提示&&v.提示.includes('没找到“zzzz”')`),
    ck('清空搜索回到全部', `(T.set('#q',''),T.names().length)`, `v===DATA.DRINKS.length`),
    /* 口味、基酒筛选：真点 */
    TAP('#fTaste [data-t="苦"]', '口味“苦”', { into: true }), W(500),
    ck('筛“苦”', `{按下:T.q('#fTaste [data-t="苦"]').getAttribute('aria-pressed'),名单:T.names().length,应有:DATA.DRINKS.filter(d=>d.taste.includes('苦')).length}`, `v.按下==='true'&&v.名单===v.应有`),
    eq('【基线】“苦”有 17 杯', `T.names().length`, B.苦),
    TAP('#fBase [data-b="gin"]', '基酒“金酒”', { into: true }), W(500),
    ck('再筛“金酒”', `{名单:T.names(),应有:DATA.DRINKS.filter(d=>d.taste.includes('苦')&&(d.base||'').split(' ').includes('gin')).map(d=>d.zh)}`, `JSON.stringify(v.名单)===JSON.stringify(v.应有)`),
    eq('【基线】“苦”+“金酒”是这 5 杯', `T.names()`, B.苦加金酒),
    W(700), SHOT('filter'),
    ck('筛选加搜索都不中时的提示', `(T.set('#q','zzzz'),{几格:T.names().length,提示:T.q('#none').hidden?null:T.tx('#none')})`, `v.几格===0&&!!v.提示&&v.提示.includes('没有同时符合的酒')`),
    run(`return T.set('#q','')`),
    TAP('#fBase [data-b="gin"]', '取消“金酒”', { into: true }), W(400),
    TAP('#fTaste [data-t="苦"]', '取消“苦”', { into: true }), W(500),
    eq('取消筛选回到全部', `T.names().length`, B.酒数),
    /* 点一格拿近看 */
    openPeek,
    ck('点一格=拿近看', `{开:T.q('#pk').open,第几:WALL.peek.i,名:T.tx('#kName'),格子名:T.tx('${C1} h3'),口味度数:T.tx('#kFacts'),主按钮:T.tx('#kGo'),次按钮:T.tx('#kRec'),上一个灰:T.q('#kPrev').disabled,根标记:document.documentElement.classList.contains('pk')}`, `v.开&&v.第几===0&&v.名===v.格子名&&v.主按钮==='上手调这杯'&&v.次按钮==='看配方'&&v.上一个灰&&v.根标记`),
    ck('拿近看的按钮都点得到', `Object.fromEntries(['#kX','#kGo','#kRec','#kNext'].map(s=>[s,T.see(s)]))`, `Object.values(v).every(x=>x===true)`),
    SHOT('peek'),
    TAP('#kNext', '下一杯'), W(800), ck('下一杯', `[WALL.peek.i,T.tx('#kName'),DATA.DRINKS[1].zh]`, `v[0]===1&&v[1]===v[2]`),
    TAP('#kPrev', '上一杯'), W(800), ck('上一杯', `[WALL.peek.i,T.tx('#kName'),DATA.DRINKS[0].zh]`, `v[0]===0&&v[1]===v[2]`),
    D ? [
      { key: ['ArrowRight', 'ArrowRight', 39, 40] }, W(800), ck('键盘右方向键=下一杯', `WALL.peek.i`, `v===1`),
      { key: ['ArrowLeft', 'ArrowLeft', 37, 40] }, W(800), ck('键盘左方向键=上一杯', `WALL.peek.i`, `v===0`),
    ] : [
      ON([p.w - 80, p.pk[1]], 'kStage'),
      { drag: [p.w - 80, p.pk[1], 70, p.pk[1], 200] }, W(900), ck('拿近看时往左滑=下一杯', `WALL.peek.i`, `v===1`),
      { drag: [70, p.pk[1], p.w - 80, p.pk[1], 200] }, W(900), ck('往右滑=上一杯', `WALL.peek.i`, `v===0`),
    ],
    TAP('#kRec', '看配方'), W(700),
    ck('拿近看时能开配方单', `{配方单:T.q('#dlg').open,标题:T.tx('#dBody h2'),拿近看还在:T.q('#pk').open}`, `v.配方单&&v.标题===DATA.DRINKS[0].zh&&v.拿近看还在`),
    TAP('#dX', '关配方单'), W(500),
    ck('关了配方单还停在拿近看', `{配方单:T.q('#dlg').open,拿近看:T.q('#pk').open}`, `!v.配方单&&v.拿近看`),
    TAP('#kX', '放回去'), W(800),
    ck('放回去：关掉并把焦点还给那一格', `{拿近看:T.q('#pk').open,根标记:document.documentElement.classList.contains('pk'),焦点:document.activeElement&&document.activeElement.dataset?document.activeElement.dataset.id:null}`, `!v.拿近看&&!v.根标记&&v.焦点==='negroni'`),
    D ? [openPeek, { key: ['Escape', 'Escape', 27, 40] }, W(800), eq('按 Esc 也能放回去', `T.q('#pk').open`, false)]
      : [openPeek, ON([Math.round(p.w / 2), p.pk[1] - 60], 'kStage'), { drag: [Math.round(p.w / 2), p.pk[1] - 60, Math.round(p.w / 2), p.pk[1] + 160, 200] }, W(900), eq('往下滑也能放回去', `T.q('#pk').open`, false)],
    /* 拿近看里直接上手 */
    openPeek, TAP('#kGo', '上手调这杯'), U(BAR, 8000, '进吧台'), W(600),
    ck('拿近看里点“上手调这杯”进吧台', `{地址:location.hash,台上:T.tx('#bName'),拿近看:T.q('#pk').open}`, `v.地址==='#mix-negroni'&&v.台上==='尼格罗尼'&&!v.拿近看`),
    TAP('#bBack', '返回'), U(HOME, 5000, '回首页'), W(900),
    ck('返回后还在酒单刚才的位置', `{模式:APP.mode,地址:location.hash,滚到:Math.round(scrollY)}`, `v.模式==='home'&&v.地址===''&&v.滚到>innerHeight*.5`),
  ];
}

/* ══════════ 3 大师页签 ══════════ */
function masters(p, v) {
  const C1 = '#grid li:nth-child(1) .card';
  return [
    GO(''), W(900),
    TAP('#goMas', '顶栏“大师”'), U(LISTUP, 5000, '滚到酒单区'), W(1200),
    ck('大师页签：格子数和数据一致', `{页签:T.q('#tabM').getAttribute('aria-pressed'),格子:T.qa('#grid .card').length,墙上:WALL.items.length,计数:T.tx('#lCount'),人:T.qa('#fWho button').map(b=>b.textContent),署名的酒:DATA.DRINKS.filter(d=>d.by).length,大师:Object.keys(DATA.MASTERS).length}`, `v.页签==='true'&&v.格子===v.署名的酒&&v.墙上===v.署名的酒&&v.计数===v.大师+' 位调酒师，'+v.署名的酒+' 杯，都能上手调'&&v.人.length===v.大师+1&&v.人[0]==='全部'`),
    eq('【基线】10 位大师、63 杯', `[Object.keys(DATA.MASTERS).length,T.qa('#grid .card').length]`, [B.大师数, B.大师酒数]),
    eq('【基线】每位大师几杯', `Object.fromEntries(Object.keys(DATA.MASTERS).map(k=>[k,DATA.DRINKS.filter(d=>d.by===k).length]))`, B.大师各几杯),
    SHOT('1'),
    run(`const out={},bad=[];for(const k of Object.keys(DATA.MASTERS)){T.q('#fWho [data-k="'+k+'"]').click();await T.sleep(80);const want=DATA.DRINKS.filter(d=>d.by===k).map(d=>d.zh),got=T.names();out[DATA.MASTERS[k].nick]=got.length;if(JSON.stringify(got)!==JSON.stringify(want)||T.tx('#lCount')!==want.length+' 杯'||WALL.items.length!==want.length||!T.tx('#mBio').includes(DATA.MASTERS[k].zh))bad.push(k)}T.q('#fWho [data-k=""]').click();await T.sleep(80);return {t:'逐个选大师（程序点）：格子数、名单、简介都和数据一致',ok:!bad.length,v:out,不对的:bad}`),
    TAP('#fWho [data-k="gokan"]', '后闲信吾', { into: true }), W(1200),
    ck('真点一位大师（后闲信吾）', `{按下:T.q('#fWho [data-k="gokan"]').getAttribute('aria-pressed'),名单:T.names(),应有:DATA.DRINKS.filter(d=>d.by==='gokan').map(d=>d.zh),计数:T.tx('#lCount'),简介:T.tx('#mBio').slice(0,40),外链:T.qa('#mBio a').map(a=>a.target+'|'+a.rel)}`, `v.按下==='true'&&JSON.stringify(v.名单)===JSON.stringify(v.应有)&&v.计数===v.应有.length+' 杯'&&v.简介.includes(DATA.MASTERS.gokan.zh)&&v.外链.every(x=>x==='_blank|noopener noreferrer')`),
    SHOT('gokan'),
    run(`return T.into(${J(C1)})`), W(900), TAP(C1, '第 1 格'), W(1200),
    ck('点一格=拿近看，带作者', `{开:T.q('#pk').open,名:T.tx('#kName'),格子名:T.tx('${C1} h3'),作者:T.q('#kBy').hidden?null:T.tx('#kBy')}`, `v.开&&v.名===v.格子名&&!!v.作者`),
    SHOT('peek'),
    TAP('#kX', '放回去'), W(800), eq('放回去', `T.q('#pk').open`, false),
    TAP('#fWho [data-k=""]', '全部', { into: true }), W(900),
    ck('点“全部”回到所有大师的酒', `T.names().length`, `v===DATA.DRINKS.filter(d=>d.by).length`),
    TAP('#tabA', '页签“酒单”', { into: true }), W(900),
    ck('切回酒单页签', `{页签:T.q('#tabA').getAttribute('aria-pressed'),格子:T.qa('#grid .card').length}`, `v.页签==='true'&&v.格子===DATA.DRINKS.length`),
  ];
}

/* ══════════ 4 我的酒柜页签（检查项照 cdp/bt3.mjs） ══════════ */
function cabinet(p, v) {
  const D = v === 'd', C7 = '#grid li:nth-child(7) .card', [x0, y0] = p.pk;
  const st = `{按下:T.q('${C7}').getAttribute('aria-pressed'),主按钮:T.tx('#kGo'),家里有:T.ls('own')}`;
  return [
    GO(''), W(900),
    TAP('#goCab', '顶栏“我的酒柜”'), U(LISTUP, 5000, '滚到酒单区'), W(1800),
    ck('酒柜页签：每样原料一格，每格都有真瓶子模型', `{页签:T.q('#tabB').getAttribute('aria-pressed'),格子:T.qa('#grid .card').length,原料:Object.keys(DATA.ING).length,鲜货:Object.keys(DATA.FRESH).length,有瓶子的格:T.qa('#grid .card').filter(c=>BOT.has(c.dataset.id)).length,没模型的原料:Object.keys(DATA.ING).filter(i=>!BOT.has(i)),计数:T.tx('#lCount'),去看:[T.tx('#bGo'),T.q('#bGo').disabled],清空藏着:T.q('#bClr').hidden}`, `v.页签==='true'&&v.格子===v.原料+v.鲜货&&v.有瓶子的格===v.原料&&!v.没模型的原料.length&&v.计数.includes('点一下你家里有的')&&v.去看[1]&&v.清空藏着`),
    eq('【基线】145 样原料 + 5 样鲜货 = 150 格', `[Object.keys(DATA.ING).length,Object.values(DATA.FRESH),T.qa('#grid .card').length]`, [B.原料数, B.鲜货, B.原料数 + B.鲜货.length]),
    ck('没有横向滚动', `T.ov()`, `v<=0`),
    rec('墙的排法', `{列:WALL.L.cols,行:WALL.L.rows,格宽:WALL.L.cw,格高:WALL.L.ch}`),
    W(1500), SHOT('1'),
    run(`const out={},bad=[];for(const b of T.qa('#fKind button').map(b=>b.dataset.k)){T.q('#fKind [data-k="'+b+'"]').click();await T.sleep(100);const n=T.qa('#grid .card').length,all=Object.keys(DATA.ING).length+Object.keys(DATA.FRESH).length,want=b?Object.values(DATA.ING).filter(g=>g.cat===b).length+(b==='其他'?Object.keys(DATA.FRESH).length:0):all;out[b||'全部']=n;if(n!==want||WALL.items.length!==want)bad.push(b||'全部')}T.q('#fKind [data-k=""]').click();await T.sleep(100);window.__kinds=out;return {t:'逐个点分类（程序点）：格子数和数据一致',ok:!bad.length,v:out,不对的:bad}`),
    eq('【基线】酒柜各类几格', `window.__kinds`, B.酒柜各类几格),
    /* bt3：按住=拿近看；拖动转瓶子；按钮=家里有；下一瓶；放回去；轻点=家里有 */
    run(`return T.into(${J(C7)})`), W(1600),
    rec('第 7 格是谁', `{id:T.q('${C7}').dataset.id,名:T.tx('${C7} h3'),位置:T.r('${C7}')}`),
    ck('点得到：第 7 格', `T.see(${J(C7)})`, 'v===true'),
    { down: C7 }, W(700), { up: 1 }, W(1400),
    ck('按住不放=拿近看，而且没被当成点了“家里有”', `{开:T.q('#pk').open,第几:WALL.peek.i,按下:T.q('${C7}').getAttribute('aria-pressed'),名:T.tx('#kName'),格子名:T.tx('${C7} h3'),外文名:T.tx('#kEn'),哪款:T.tx('#kBy'),替代:T.tx('#kLine'),度数用量:T.tx('#kFacts'),主按钮:T.tx('#kGo'),次按钮:T.q('#kRec').hidden?null:T.tx('#kRec'),家里有:T.ls('own')}`, `v.开&&v.第几===6&&v.按下==='false'&&v.名===v.格子名&&v.主按钮==='我家有这样'&&!(v.家里有||[]).length`),
    ck('拿近看的按钮都点得到', `Object.fromEntries(['#kX','#kGo','#kNext','#kPrev'].map(s=>[s,T.see(s)]))`, `Object.values(v).every(x=>x===true)`),
    SHOT('near1'),
    ON([x0, y0], 'kStage'),
    { drag: [x0, y0, x0 + 154, y0, 224] }, W(600),
    ck('拖动能转瓶子，没有跳到隔壁', `{转了:+WALL.items[6].an.toFixed(2),第几:WALL.peek.i}`, `Math.abs(v.转了)>1&&v.第几===6`),
    SHOT('near2'),
    TAP('#kGo', '我家有这样'), W(500), ck('拿近看里点按钮=家里有', st, `v.按下==='true'&&v.主按钮==='家里有了，点一下取消'&&v.家里有.length===1`),
    TAP('#kGo', '家里有了，点一下取消'), W(500), ck('再点=取消', st, `v.按下==='false'&&v.主按钮==='我家有这样'&&v.家里有.length===0`),
    TAP('#kNext', '下一瓶'), W(1100), ck('下一瓶', `[WALL.peek.i,T.tx('#kName'),T.tx('#grid li:nth-child(8) .card h3'),T.tx('#kBy'),T.tx('#kFacts')]`, `v[0]===7&&v[1]===v[2]`),
    SHOT('near3'),
    TAP('#kPrev', '上一瓶'), W(900), ck('上一瓶', `[WALL.peek.i,T.tx('#kName')]`, `v[0]===6`),
    D ? [{ key: ['ArrowRight', 'ArrowRight', 39, 40] }, W(900), ck('键盘右方向键=下一瓶', `WALL.peek.i`, `v===7`), { key: ['ArrowLeft', 'ArrowLeft', 37, 40] }, W(900), ck('键盘左方向键=上一瓶', `WALL.peek.i`, `v===6`)] : [],
    TAP('#kX', '放回去'), W(900), eq('放回去', `T.q('#pk').open`, false),
    D ? [] : [
      ck('点得到：第 7 格', `T.see(${J(C7)})`, 'v===true'), { down: C7 }, W(700), { up: 1 }, W(1300), eq('再按住拿近看', `T.q('#pk').open`, true),
      { drag: [Math.round(p.w / 2), y0 - 60, Math.round(p.w / 2), y0 + 160, 200] }, W(900), eq('拿近看时往下滑=放回去', `T.q('#pk').open`, false),
    ],
    TAP(C7, '第 7 格（轻点）'), W(700),
    ck('轻点一下=家里有（不会打开拿近看）', `{按下:T.q('${C7}').getAttribute('aria-pressed'),拿近看:T.q('#pk').open,格子小字:T.tx('${C7} .f'),家里有:T.ls('own'),计数:T.tx('#lCount'),去看:[T.tx('#bGo'),T.q('#bGo').disabled],清空藏着:T.q('#bClr').hidden}`, `v.按下==='true'&&!v.拿近看&&v.格子小字==='家里有'&&v.家里有.length===1&&v.计数.startsWith('家里有 1 样')&&!v.去看[1]&&!v.清空藏着`),
    W(900), SHOT('own'),
    D ? ck('键盘 Shift+回车=拿近看（合成按键事件）', `(T.q('${C7}').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',shiftKey:true,bubbles:true,cancelable:true})),await T.sleep(900),{开:T.q('#pk').open,第几:WALL.peek.i})`, `v.开&&v.第几===6`) : [],
    D ? [TAP('#kX', '放回去'), W(800)] : [],
    /* 再添三样，看“能调几杯” */
    ck('再点金酒、金巴利、甜味美思（程序点）：算得出能调几杯', `(['gin','campari','svermouth'].forEach(i=>T.q('#grid .card[data-id="'+i+'"]').click()),{家里有:T.ls('own'),计数:T.tx('#lCount'),去看:T.tx('#bGo')})`, `v.家里有.length===4&&/^家里有 4 样，现在能调 [0-9]+ 杯/.test(v.计数)&&/^看这 [0-9]+ 杯$/.test(v.去看)`),
    TAP('#bGo', '看这 N 杯', { into: true }), U(`T.q('#tabA').getAttribute('aria-pressed')==='true'`, 4000, '切到酒单页签'), W(1300),
    ck('“看这 N 杯”：酒单只留能调的和只差一样的', `{我家能调的:T.q('#fBase [data-o]').getAttribute('aria-pressed'),计数:T.tx('#lCount'),第一格:[T.tx('#grid li:nth-child(1) .card h3'),T.tx('#grid li:nth-child(1) .card .f')],格子:T.qa('#grid .card').length,建议:T.tx('#buy')}`, `v.我家能调的==='true'&&/^[0-9]+ 杯现在就能调，[0-9]+ 杯只差一样$/.test(v.计数)&&v.第一格[0]==='尼格罗尼'&&v.第一格[1].includes('现在能调')&&v.格子<DATA.DRINKS.length&&v.建议.startsWith('最值得添的：')`),
    SHOT('can'),
    /* 刷新后还记得 */
    GO(''), W(900),
    eq('整页刷新后“家里有”还在', `(T.ls('own')||[]).length`, 4),
    TAP('#goCab', '顶栏“我的酒柜”'), U(LISTUP, 5000, '滚到酒单区'), W(1500),
    ck('酒柜里亮着 4 格', `T.qa('#grid .card[aria-pressed=true]').map(c=>c.dataset.id).sort()`, `v.length===4&&v.includes('gin')&&v.includes('campari')&&v.includes('svermouth')`),
    TAP('#bClr', '清空', { into: true }), W(700),
    ck('点“清空”全部取消', `{家里有:T.ls('own'),亮着:T.qa('#grid .card[aria-pressed=true]').length,计数:T.tx('#lCount'),去看灰:T.q('#bGo').disabled}`, `v.家里有.length===0&&v.亮着===0&&v.计数.includes('点一下你家里有的')&&v.去看灰`),
  ];
}

/* ══════════ 5 尼格罗尼：自己一步步来 ══════════ */
const cupCheck = (名, box) => ck(名, `(c=>({杯子:c,面板:T.parts('${box}'),顶栏:T.box('#bar header')}))(T.cup())`, `T.clear(v.杯子,'${box}')&&v.杯子.杯口>0&&v.杯子.杯底<innerHeight&&v.杯子.左>=0&&v.杯子.右<=innerWidth`);
const pourOk = 目标 => ck('松手：正好', `T.S()`, `v.浮条==='正好'&&Math.abs(v.已倒-${目标})<=Math.max(1.5,${目标}*.06)&&v.跳过==='就这样'&&v.到线`);
const realBottle = (id, 名) => ck(`倒${名}：手里是真瓶子，盖子已拿掉，酒在往下流`, `T.S()`, `v.手里.length===1&&v.手里[0]==='真瓶:${id}/去盖'&&v.已倒>2&&v.原料==='${id}'`);
function negroni(p, v) {
  const pt = p.pt, st = p.stir;
  const head = (id, 名) => ck(`这一步是“倒${名}”`, `T.S()`, `v.标题==='倒${名}'&&v.读数==='0/ 30 ml'&&v.主按钮==='按住倒'&&v.代劳==='替我来'&&v.类型==='pour'&&v.原料==='${id}'`);
  return [
    GO('#mix-negroni'), U(BAR, 8000, '进吧台'), W(1300),
    eq('【基线】尼格罗尼的步骤', `T.steps('negroni')`, B.尼格罗尼步骤),
    ck('吧台开场', `{地址:location.hash,台上:T.tx('#bName'),进度格:T.q('#bProg').children.length,标题:document.title,引导面板:!T.q('#panel').hidden,自由调面板:!T.q('#free').hidden,成绩单:!T.q('#result').hidden}`, `v.地址==='#mix-negroni'&&v.台上==='尼格罗尼'&&v.进度格===APP.stepsOf(APP.find('negroni')).length&&v.引导面板&&!v.自由调面板&&!v.成绩单`),
    ck('第 1 步：加冰', `T.S()`, `v.步==='第 1 步，共 6 步'&&v.标题==='加冰'&&v.读数==='0/ 3'&&v.主按钮==='加一块'&&v.代劳==='全放好'&&v.跳过==='跳过'`),
    cupCheck('杯子没被面板挡住、没出屏', '#panel'),
    ck('吧台按钮都点得到', `Object.fromEntries(['#bBack','#hold','#auto','#skip'].map(s=>[s,T.see(s)]))`, `Object.values(v).every(x=>x===true)`),
    ck('没有横向滚动', `T.ov()`, `v<=0`),
    rec('不到 44 像素的按钮', `T.small('#bar')`),
    SHOT('1'),
    ON(pt),
    { tap: pt }, W(400), eq('点一下掉一块冰', `T.tx('#sRead')`, '1/ 3'),
    { tap: pt }, W(400), eq('第二块', `T.tx('#sRead')`, '2/ 3'),
    { tap: pt }, W(400), ck('第三块，杯里 3 块冰', `[T.tx('#sRead'),APP.serve.ice.length]`, `v[0]==='3/ 3'&&v[1]===3`),
    /* 金酒：先少倒一点松手，再接着倒到线 */
    U(`${BAR}&&APP.cur.t==='pour'&&APP.cur.g.id==='gin'`, 6000, '到“倒金酒”'), W(600),
    head('gin', '金酒'),
    { down: pt }, W(900), realBottle('gin', '金酒'), SHOT('pour-gin'),
    U(`APP.cur.done>=8`, 6000, '倒到 8 ml'), { up: 1 }, W(500),
    ck('没倒够就松手：停在这一步，可以接着倒', `T.S()`, `v.标题==='倒金酒'&&v.已倒>=8&&v.已倒<24&&v.跳过==='就这样'&&v.浮条!=='正好'`),
    { down: pt }, U(`APP.cur.done>=28.4`, 8000, '接着倒到线'), { up: 1 }, W(350), pourOk(30),
    /* 金巴利：故意倒多，倒回去重来 */
    U(`${BAR}&&APP.cur.t==='pour'&&APP.cur.g.id==='campari'`, 6000, '到“倒金巴利”'), W(600),
    head('campari', '金巴利'),
    { down: pt }, W(900), realBottle('campari', '金巴利'), SHOT('pour-campari'),
    U(`APP.cur.done>=36`, 9000, '故意倒到 36 ml'), { up: 1 }, W(450),
    ck('倒多了：提示多了几毫升，按钮变成“倒回去”', `T.S()`, `/^多了 [0-9.]+ ml$/.test(v.浮条||'')&&v.代劳==='倒回去'&&v.提示.startsWith('倒多了')&&v.标题==='倒金巴利'`),
    TAP('#auto', '倒回去'), W(700),
    ck('倒回去：这一步清零重来', `T.S()`, `v.标题==='倒金巴利'&&v.已倒===0&&v.代劳==='替我来'&&v.读数==='0/ 30 ml'`),
    { down: pt }, U(`APP.cur.done>=28.4`, 8000, '倒到线'), { up: 1 }, W(350), pourOk(30),
    /* 甜味美思 */
    U(`${BAR}&&APP.cur.t==='pour'&&APP.cur.g.id==='svermouth'`, 6000, '到“倒甜味美思”'), W(600),
    head('svermouth', '甜味美思'),
    { down: pt }, W(900), realBottle('svermouth', '甜味美思'), SHOT('pour-svermouth'),
    U(`APP.cur.done>=28.4`, 8000, '倒到线'), { up: 1 }, W(350), pourOk(30),
    /* 搅拌：在杯子上画圈 */
    U(`${BAR}&&APP.cur.t==='stir'`, 6000, '到“搅拌”'), W(700),
    ck('第 5 步：搅拌', `T.S()`, `v.标题==='搅拌'&&v.读数==='0%'&&v.主按钮==='按住搅'&&v.代劳==='替我来'`),
    ck('脚本里写死的画圈圆心还在杯子里', `(c=>({杯子:c,圆心:${J(st)}}))(T.cup())`, `T.inCup(v.杯子,${st[0]},${st[1]})`),
    ON([st[0] + st[2], st[1]]),
    { down: [st[0] + st[2], st[1]] }, W(60), circle(st, 1),
    ck('画一圈，进度涨了', `T.S()`, `v.进度>0.15&&v.类型==='stir'`), SHOT('stir'),
    circle(st, 3), { up: 1 }, W(300),
    U(`${BAR}&&APP.cur.t==='garnish'`, 8000, '搅够了，到“放装饰”'), W(600),
    ck('第 6 步：放橙片', `T.S()`, `v.标题==='放橙片'&&v.主按钮==='放上去'&&v.代劳===null`),
    { tap: pt }, U(`!T.q('#result').hidden`, 8000, '出成绩单'), W(1100),
    ck('成绩单：自己调的有分数，并记下最好成绩', `T.R()`, `v.出现&&v.标题==='尼格罗尼好了'&&/^[0-9]+$/.test(v.大字)&&v.各样.length===3&&v.倒酒记录.length===3&&v.倒酒记录.every(l=>l[2]==='自己'&&Math.abs(l[1]-30)<=1.8)&&v.最好成绩&&v.最好成绩.negroni===+v.大字&&v.按钮.some(b=>b.startsWith('rNext:接着试：'))&&v.按钮.some(b=>b==='rAgain:重调')`),
    rec('成绩单能不能滚', `(e=>({内容高:e.scrollHeight,可见高:e.clientHeight,溢出方式:getComputedStyle(e).overflowY,位置:T.r('#result')}))(T.q('#result'))`),
    kn('成绩单上的 6 个按钮不用滑就全都点得到', `Object.fromEntries(['#rNext','#rAgain','#rSend','#rPic','#rRec','#rHome'].map(s=>[s,T.see(s)]))`, `Object.values(v).every(x=>x===true)`),
    SHOT('result'),
    run(`return T.into('#rNext')`), W(450),
    ck('在成绩单里滑一下，两个主按钮点得到', `Object.fromEntries(['#rNext','#rAgain'].map(s=>[s,T.see(s)]))`, `Object.values(v).every(x=>x===true)`),
    run(`return T.into('#rHome')`), W(450),
    ck('成绩单滑到底，最下面一排都点得到', `Object.fromEntries(['#rSend','#rPic','#rRec','#rHome'].map(s=>[s,T.see(s)]))`, `Object.values(v).every(x=>x===true)`),
    SHOT('result-bottom'),
    TAP('#rHome', '回酒单'), U(HOME, 5000, '回首页'), W(900),
    ck('“回酒单”回到首页这一杯', `{模式:APP.mode,地址:location.hash,名:T.tx('#iName'),滚到:Math.round(scrollY)}`, `v.模式==='home'&&v.名==='尼格罗尼'`),
    kn('刚拿到的最好成绩马上写到酒单那一格上（现在要等酒单重画）', `T.tx('#grid li:nth-child(1) .card .f')`, `/最好 [0-9]+ 分/.test(v)`),
    run(`T.q('#tabM').click();T.q('#tabA').click();return 1`), W(400),
    ck('酒单重画（切一下页签）后，那一格写着最好成绩', `T.tx('#grid li:nth-child(1) .card .f')`, `/最好 [0-9]+ 分/.test(v)`),
  ];
}

/* ══════════ 5b 尼格罗尼：全程“替我来 / 全放好” ══════════ */
function negroniAuto(p, v) {
  const D = v === 'd';
  const autoStep = (cond, 名, 等 = 12000) => [rec('这一步：' + 名, `(s=>({步:s.步,标题:s.标题,提示:s.提示,读数:s.读数,主按钮:s.主按钮,代劳:s.代劳}))(T.S())`), TAP('#auto', '代劳按钮'), W(1300), rec('代劳中：' + 名, `(s=>({读数:s.读数,手里:s.手里,浮条:s.浮条}))(T.S())`), U(cond, 等, '下一步：' + 名 + ' 做完'), W(500)];
  return [
    GO('#mix-negroni'), U(BAR, 8000, '进吧台'), W(1200),
    autoStep(`${BAR}&&APP.cur.t==='pour'&&APP.cur.g.id==='gin'`, '加冰（全放好）'),
    eq('“全放好”放了 3 块冰', `APP.serve.ice.length`, 3),
    autoStep(`${BAR}&&APP.cur.g&&APP.cur.g.id==='campari'`, '倒金酒（替我来）'),
    autoStep(`${BAR}&&APP.cur.g&&APP.cur.g.id==='svermouth'`, '倒金巴利（替我来）'),
    autoStep(`${BAR}&&APP.cur.t==='stir'`, '倒甜味美思（替我来）'),
    ck('三样都由代劳倒到正好 30 ml', `APP.log.map(l=>[l.s.g.id,+l.ml.toFixed(1),l.s.byAuto?1:0])`, `v.length===3&&v.every(l=>l[2]===1&&Math.abs(l[1]-30)<=1.8)`),
    autoStep(`${BAR}&&APP.cur.t==='garnish'`, '搅拌（替我来）', 20000),
    rec('这一步：放装饰', `(s=>({步:s.步,标题:s.标题,提示:s.提示,主按钮:s.主按钮,代劳:s.代劳}))(T.S())`),
    TAP('#hold', '放上去'), U(`!T.q('#result').hidden`, 8000, '出成绩单'), W(1100),
    ck('成绩单：全程代劳显示“示范”，不记成绩', `T.R()`, `v.出现&&v.标题==='尼格罗尼好了'&&v.大字==='示范'&&v.各样.length===3&&v.各样.every(x=>x.includes('30 / 30 ml'))&&v.度数.some(x=>/酒精度约 [0-9]+ 度/.test(x))&&!v.最好成绩&&v.按钮.some(b=>b==='rAgain:自己倒一次')`),
    cupCheck('成品杯子没被成绩单挡住、没出屏', '#result'),
    kn('示范成绩单上的 5 个按钮不用滑就全都点得到', `Object.fromEntries(['#rAgain','#rSend','#rPic','#rRec','#rHome'].map(s=>[s,T.see(s)]))`, `Object.values(v).every(x=>x===true)`),
    SHOT('result'),
    TAP('#rRec', '看配方', { into: true }), W(700),
    ck('成绩单上“看配方”', `{开:T.q('#dlg').open,标题:T.tx('#dBody h2')}`, `v.开&&v.标题==='尼格罗尼'`),
    TAP('#dX', '关闭'), W(500),
    TAP('#rPic', '存成图片', { into: true }), U(`!!T.q('#dBody img')`, 8000, '海报画出来'), W(900),
    ck('“存成图片”生成 1080×1440 的海报（没有点下载）', `{开:T.q('#dlg').open,标题:T.tx('#dBody h2'),说明:T.tx('#dBody p'),图:(i=>i?[i.naturalWidth,i.naturalHeight,i.src.slice(0,22),i.alt]:null)(T.q('#dBody img')),下载按钮:T.tx('#pSave')}`, `v.开&&v.标题==='这一杯的海报'&&v.图&&v.图[0]===1080&&v.图[1]===1440&&v.图[2]==='data:image/jpeg;base64'&&v.说明===${J(D ? '右键图片可以另存。' : '长按图片，存到相册。')}&&${J(D ? ['下载图片'] : ['下载图片', '存到相册或分享'])}.includes(v.下载按钮)`),
    D ? [] : rec('现状：无头手机模拟里 navigator.platform 还是 MacIntel，海报按钮走的是哪条分支', `{按钮:T.tx('#pSave'),platform:navigator.platform,触点:navigator.maxTouchPoints}`),
    SHOT('poster'),
    TAP('#dX', '关闭'), W(500),
    D ? [] : [
      ck('把 UA 改成微信再出海报：没有下载按钮，只留长按（只是改 UA，不等于真微信）', `(Object.defineProperty(navigator,'userAgent',{get:()=>'Mozilla/5.0 (Linux; Android 14) Mobile MicroMessenger/8.0.50',configurable:true}),T.q('#rPic').click(),await T.sleep(1500),{标题:T.tx('#dBody h2'),下载按钮:T.tx('#pSave'),图:!!T.q('#dBody img')})`, `v.标题==='这一杯的海报'&&v.下载按钮===null&&v.图`),
      run(`delete navigator.userAgent;T.q('#dX').click();return navigator.userAgent.includes('MicroMessenger')?'UA 没还原':'UA 已还原'`), W(500),
    ],
    rec('把剪贴板和系统分享面板换成假的（不动真的）', `T.stub()`),
    TAP('#rSend', '发给朋友', { into: true }), W(900),
    D ? ck('“发给朋友”（电脑）：复制了带链接的文字', `{按钮:T.tx('#rSend'),复制的:window.__clip,码:APP.encode(APP.find('negroni'))}`, `v.按钮==='已复制，去粘贴'&&v.复制的.startsWith('尼格罗尼 Negroni')&&v.复制的.endsWith('上手调：'+location.origin+location.pathname+'#r-'+v.码)`)
      : ck('“发给朋友”（手机）：调起系统分享，带标题和带链接的文字', `{分享:window.__share,复制的:window.__clip,码:APP.encode(APP.find('negroni'))}`, `v.分享&&v.分享.title==='尼格罗尼'&&v.分享.text.endsWith('上手调：'+location.origin+location.pathname+'#r-'+v.码)&&v.复制的===null`),
    eq('【基线】尼格罗尼的分享码没变', `APP.encode(APP.find('negroni'))`, GOLD.内置酒分享码.negroni),
    TAP('#rAgain', '自己倒一次', { into: true }), W(1100),
    ck('“自己倒一次”回到第 1 步', `(s=>({步:s.步,标题:s.标题,成绩单:!T.q('#result').hidden,冰:APP.serve.ice.length,毫升:+APP.serve.liq.vol.toFixed(1)}))(T.S())`, `v.步==='第 1 步，共 6 步'&&v.标题==='加冰'&&!v.成绩单&&v.冰===0&&v.毫升===0`),
    TAP('#skip', '跳过'), W(600), ck('“跳过”到下一步', `T.S()`, `v.步==='第 2 步，共 6 步'&&v.标题==='倒金酒'`),
    TAP('#bBack', '返回'), U(HOME, 5000, '回首页'), W(700),
    eq('返回首页', `[APP.mode,location.hash]`, ['home', '']),
  ];
}

/* ══════════ 6 自由调 ══════════ */
function free(p, v) {
  const pt = p.fpt, tool = (t, 名) => TAP(t === 'undo' ? 'html:not([data-lay=p]) .tools [data-t="undo"],html[data-lay=p] #fUndo' : `.tools [data-t="${t}"]`, 名);   // 手机新排法里“撤回”在主行
  return [
    GO('#free'), U(`${BAR}&&APP.cur.t==='free'`, 8000, '进自由调'), W(1300),
    ck('自由调开场：8 个分类、6 个工具', `{地址:location.hash,台上:T.tx('#bName'),引导面板:!T.q('#panel').hidden,自由调面板:!T.q('#free').hidden,分类:T.qa('#fCat button').map(b=>b.dataset.c),工具:T.qa('.tools button').map(b=>b.dataset.t+':'+b.textContent).sort(),默认选中:T.F().选中,说明:T.tx('#fStat')}`, `v.地址==='#free'&&v.台上==='自由调'&&!v.引导面板&&v.自由调面板&&JSON.stringify(v.分类)===JSON.stringify(DATA.CATS)&&v.分类.length===8&&JSON.stringify(v.工具)===JSON.stringify(['clear:倒掉','glass:换杯','ice:加冰','shake:摇','stir:搅','undo:撤回'])&&v.默认选中==='金酒'&&v.说明.startsWith('选一瓶，按住倒')`),
    run(`const out={},bad=[];for(const c of DATA.CATS){T.q('#fCat [data-c="'+c+'"]').click();await T.sleep(60);const n=T.qa('#shelf button').length,want=Object.values(DATA.ING).filter(g=>g.cat===c).length;out[c]=n;if(n!==want)bad.push(c)}T.q('#fCat [data-c="基酒"]').click();await T.sleep(60);return {t:'逐个点分类（程序点）：架上瓶数和数据一致，合计 '+Object.values(out).reduce((a,b)=>a+b,0),ok:!bad.length&&Object.values(out).reduce((a,b)=>a+b,0)===Object.keys(DATA.ING).length,v:out,不对的:bad}`),
    cupCheck('杯子没被面板挡住、没出屏', '#free'),
    ck('自由调按钮都点得到', `Object.fromEntries(['#bBack','#fHold','#fDone','.tools [data-t="ice"]','.tools [data-t="clear"]','#fCat [data-c="基酒"]','#shelf [data-i="gin"]'].map(s=>[s,T.see(s)]))`, `Object.values(v).every(x=>x===true)`),
    ck('没有横向滚动', `T.ov()`, `v<=0`),
    rec('不到 44 像素的按钮', `T.small('#free')`),
    SHOT('1'),
    TAP('#fCat [data-c="利口酒"]', '分类“利口酒”', { into: true }), W(400),
    TAP('#shelf [data-i="campari"]', '金巴利', { into: true }), W(500),
    ck('选中金巴利', `T.F()`, `v.分类==='利口酒'&&v.选中==='金巴利'`),
    ON(pt),
    { down: pt }, W(1500),
    ck('按住画面倒：真瓶子、去了盖、杯里在涨', `T.F()`, `v.毫升>8&&v.成分.campari>8&&v.手里[0]==='真瓶:campari/去盖'`), SHOT('pour'),
    { up: 1 }, W(700),
    ck('松手就停，给出评语', `T.F()`, `v.毫升>10&&v.说明.includes('纯金巴利')`),
    TAP('#fCat [data-c="基酒"]', '分类“基酒”', { into: true }), W(400),
    TAP('#shelf [data-i="gin"]', '金酒', { into: true }), W(400),
    ck('点得到：按住倒', `T.see('#fHold')`, 'v===true'),
    { down: '#fHold' }, W(1500), { up: 1 }, W(700),
    ck('按住按钮倒金酒：两样都在杯里，评语认出像哪杯', `T.F()`, `v.成分.gin>8&&v.成分.campari>8&&v.说明.includes('尼格罗尼')`),
    tool('ice', '加冰'), W(600), tool('ice', '加冰'), W(600),
    eq('加冰两次，杯里 2 块', `APP.serve.ice.length`, 2),
    tool('stir', '搅'), W(350), ck('搅：酒在转', `T.F()`, `v.转>0.2`),
    W(1800),
    tool('shake', '摇'), W(350), ck('摇：酒在晃', `T.F()`, `v.晃>0.2`),
    W(1800),
    tool('glass', '换杯'), W(800),
    ck('换杯：换成下一种杯子，酒和冰都还在', `T.F()`, `v.杯==='collins'&&v.毫升>20&&v.冰===2&&v.浮条==='高球杯'`), SHOT('glass'),
    cupCheck('换杯后杯子没被面板挡住、没出屏', '#free'),
    tool('undo', '撤回'), W(600), ck('撤回：杯子换回来', `T.F()`, `v.杯==='rocks'&&v.毫升>20`),
    tool('clear', '倒掉'), W(600), ck('倒掉：杯子空了', `T.F()`, `v.毫升===0&&v.冰===0`),
    TAP('#fDone', '调好了'), W(500),
    ck('空杯点“调好了”：只提示，不开窗', `{浮条:T.on('#toast')?T.tx('#toast'):null,窗:T.q('#dlg').open}`, `v.浮条==='杯子还是空的'&&!v.窗`),
    tool('undo', '撤回'), W(600), ck('撤回：倒掉的酒回来了', `T.F()`, `v.毫升>20&&v.成分.gin>8&&v.成分.campari>8`),
    TAP('#fDone', '调好了'), W(800),
    ck('“调好了”：弹出起名的窗，配方按杯里的量填好', `{窗:T.q('#dlg').open,标题:T.tx('#dBody h2'),行:T.qa('#wIng .ing').map(r=>r.querySelector('select').value+':'+r.querySelector('input').value),杯:T.q('#wG').value,做法:T.q('#wH').value,冰:T.q('#wI').value,杯里:T.F().成分}`, `v.窗&&v.标题==='给这杯起个名字'&&v.行.length===2&&v.行.every(r=>Math.abs(+r.split(':')[1]-v.杯里[r.split(':')[0]])<=1)&&v.杯==='rocks'`),
    ck('自由调里放了 2 块冰，起名窗里“杯里的冰”也是两块', `T.q('#wI').selectedOptions[0].textContent`, `v==='两块'`),
    SHOT('name'),
    TAP('#wSave', '保存', { into: true }), W(500),
    ck('没写名字不让存', `{提示:T.tx('#wE'),窗:T.q('#dlg').open,标红:(T.q('#dBody [aria-invalid=true]')||{}).id||null}`, `v.提示==='还没写名字'&&v.窗&&v.标红==='wName'`),
    run(`T.set('#wName','回归测试');T.set('#wT','自动回归用，可删');return T.ls('draft')`),
    TAP('#wSave', '保存', { into: true }), U(`!T.q('#dlg').open&&${HOME}`, 6000, '存好回首页'), W(1500),
    ck('存好：回到首页就是这杯，酒单多了一杯', `{名:T.tx('#iName'),副名:T.tx('#iEn'),共:T.tx('#pAll'),我的:(T.ls('mine')||[]).map(m=>m.zh),地址:location.hash}`, `v.名==='回归测试'&&v.共===String(DATA.DRINKS.length+1)&&v.我的.length===1&&v.我的[0]==='回归测试'`),
    SHOT('saved'),
    TAP('#iGo', '上手调'), U(BAR, 8000, '自己的配方进吧台'), W(900),
    ck('自己的配方也能上手调', `(s=>({台上:T.tx('#bName'),步:s.步,标题:s.标题,地址:location.hash}))(T.S())`, `v.台上==='回归测试'&&v.地址.startsWith('#mix-')&&/^第 1 步，共 [0-9]+ 步$/.test(v.步)&&!!v.标题`),
    TAP('#bBack', '返回'), U(HOME, 5000, '回首页'), W(900),
    TAP('#iRec', '看配方'), W(700),
    ck('自己的配方单多了“改”和“删除”', `T.qa('#dBody .btns button').map(b=>b.id+':'+b.textContent)`, `v.some(b=>b.startsWith('dEdit:'))&&v.some(b=>b.startsWith('dDel:'))`),
    TAP('#dDel', '删除', { into: true }), W(500), eq('删除要点两下：第一下先问', `[T.tx('#dDel'),(T.ls('mine')||[]).length]`, ['确定删除？', 1]),
    TAP('#dDel', '确定删除？', { into: true }), W(900),
    ck('第二下才删：回到 98 杯', `{窗:T.q('#dlg').open,我的:T.ls('mine'),共:T.tx('#pAll'),名:T.tx('#iName')}`, `!v.窗&&v.我的.length===0&&v.共===String(DATA.DRINKS.length)`),
  ];
}

/* ══════════ 7 摇的酒：玛格丽特 ══════════ */
function margarita(p, v) {
  const D = v === 'd', pt = p.pt, [sx, sy, sa] = p.shake;
  const cycles = n => Array.from({ length: n }, () => [{ move: [sx, sy - sa] }, W(45), { move: [sx, sy + sa] }, W(45)]);
  const auto = (cond, 名) => [rec('这一步：' + 名, `(s=>({步:s.步,标题:s.标题,提示:s.提示,读数:s.读数,主按钮:s.主按钮,代劳:s.代劳,小贴士:s.小贴士}))(T.S())`), TAP('#auto', '代劳按钮'), U(cond, 14000, 名 + ' 做完'), W(500)];
  return [
    GO('#mix-margarita'), U(BAR, 8000, '进吧台'), W(1200),
    eq('【基线】玛格丽特的步骤', `T.steps('margarita')`, B.玛格丽特步骤),
    ck('第 1 步：蘸盐边', `T.S()`, `v.步==='第 1 步，共 8 步'&&v.标题==='蘸盐边'&&v.主按钮==='按住蘸'&&v.类型==='rim'`),
    cupCheck('杯子没被面板挡住、没出屏', '#panel'),
    SHOT('1'),
    ck('点得到：按住蘸', `T.see('#hold')`, 'v===true'),
    { down: '#hold' }, W(900), ck('按住按钮蘸盐边，进度在涨', `T.S()`, `v.进度>0.2&&v.类型==='rim'`), SHOT('rim'),
    U(`${BAR}&&APP.cur.t==='pour'`, 8000, '盐边蘸好'), { up: 1 }, W(800),
    ck('第 2 步：倒进摇壶（杯子先放一边）', `T.S()`, `v.标题==='倒龙舌兰'&&v.读数==='0/ 50 ml'&&v.提示.includes('摇壶')`),
    cupCheck('摇壶没被面板挡住、没出屏', '#panel'),
    ON(pt),
    { down: pt }, W(900), realBottle('tequila', '龙舌兰'), SHOT('pour-tequila'),
    U(`APP.cur.done>=47.4`, 9000, '倒到线'), { up: 1 }, W(350), pourOk(50),
    U(`${BAR}&&APP.cur.g&&APP.cur.g.id==='triple'`, 8000, '到“倒橙味利口酒”'), W(500),
    auto(`${BAR}&&APP.cur.g&&APP.cur.g.id==='lime'`, '倒第二样（替我来）'),
    auto(`${BAR}&&APP.cur.t==='ice'`, '倒青柠汁（替我来）'),
    auto(`${BAR}&&APP.cur.t==='shake'`, '往摇壶里加冰（全放好）'), W(600),
    ck('到“摇”这一步', `(s=>({...s,摇手机按钮:!T.q('#motion').hidden,壶里:[+APP.work.liq.vol.toFixed(1),APP.work.ice.length]}))(T.S())`, `v.标题==='摇'&&v.主按钮==='按住摇'&&v.读数==='0%'&&v.壶里[1]===4&&Math.abs(v.壶里[0]-85)<=4&&v.摇手机按钮===${!D}`),
    cupCheck('摇壶没被面板挡住、没出屏', '#panel'),
    SHOT('shake0'),
    D ? [] : [
      TAP('#motion', '摇手机'), W(250),
      ck('点“摇手机”后喂合成的晃动事件：进度在涨（合成事件，不等于真传感器）', `(await (async()=>{for(let i=0;i<24;i++){dispatchEvent(new DeviceMotionEvent('devicemotion',{accelerationIncludingGravity:{x:0,y:i%2?26:-26,z:0}}));await T.sleep(70)}})(),(s=>({进度:s.进度,读数:s.读数,类型:s.类型,按钮藏了:T.q('#motion').hidden}))(T.S()))`, `v.按钮藏了&&(v.进度>0.03||v.类型!=='shake')`),
      W(400),
    ],
    ON([sx, sy]),
    { down: [sx, sy] }, W(60), cycles(8),
    ck('抓住摇壶上下甩，进度在涨', `T.S()`, `v.类型!=='shake'||v.进度>0.08`), SHOT('shake1'),
    { up: 1 }, W(250),
    ck('点得到：按住摇', `T.see('#hold')`, 'v===true'),
    { down: '#hold' }, U(`${BAR}&&APP.cur.t==='strain'`, 15000, '按住按钮摇到好'), { up: 1 }, W(800),
    ck('到“滤进杯子”', `T.S()`, `v.标题==='滤进杯子'&&v.类型==='strain'`),
    { down: pt }, W(900), rec('滤酒中', `(s=>({读数:s.读数,手里:s.手里}))(T.S())`), SHOT('strain'),
    U(`${BAR}&&APP.cur.t==='garnish'`, 12000, '滤完'), { up: 1 }, W(700),
    ck('最后一步：放青柠片', `T.S()`, `v.标题==='放青柠片'&&v.主按钮==='放上去'`),
    TAP('#hold', '放上去'), U(`!T.q('#result').hidden`, 8000, '出成绩单'), W(1100),
    ck('成绩单', `T.R()`, `v.出现&&v.标题==='玛格丽特好了'&&v.各样.length===3&&v.倒酒记录.length===3&&v.度数.some(x=>/酒精度约 [0-9]+ 度/.test(x))`),
    cupCheck('成品杯子没被成绩单挡住、没出屏', '#result'),
    SHOT('result'),
  ];
}

/* ══════════ 8 分享码 ══════════ */
function share(p, v) {
  const D = v === 'd', G = B.回归甲, code = G.分享码, same = `(m=>m&&({zh:m.zh,line:m.line,glass:m.glass,how:m.how,ice:m.ice,crushed:m.crushed,big:m.big,garn:m.garn,items:m.items.map(i=>({id:i.id,ml:i.ml,tag:i.tag||''}))}))((T.ls('mine')||[])[0])`;
  const del = [TAP('#iRec', '看配方'), W(700), TAP('#dDel', '删除', { into: true }), W(500), TAP('#dDel', '确定删除？', { into: true }), W(900), ck('删掉这杯，回到 98 杯', `{我的:T.ls('mine'),共:T.tx('#pAll')}`, `v.我的.length===0&&v.共===String(DATA.DRINKS.length)`)];
  const toList = [run(`scrollTo(0,0);return 1`), W(500), TAP('#iAll', '全部 N 杯'), U(LISTUP, 5000, '滚到酒单区'), W(900)];
  return [
    GO(''), W(900), toList,
    /* 写一份自己的配方 */
    TAP('#write', '写一份配方', { into: true }), W(700),
    ck('“写一份配方”的窗', `{窗:T.q('#dlg').open,标题:T.tx('#dBody h2'),行:T.qa('#wIng .ing').map(r=>r.querySelector('select').value+':'+r.querySelector('input').value),杯:T.q('#wG').value,做法:T.q('#wH').value,冰:T.q('#wI').value}`, `v.窗&&v.标题==='写一份配方'&&v.行.length>=1`),
    SHOT('write'),
    run(`T.set('#wName','回归甲');T.set('#wT','自动回归用');T.set('#wG','rocks');T.set('#wH','stir');T.set('#wI','1');T.set('#wD','peelO');T.set('#wIng [data-m="0"]','40');return T.qa('#wIng .ing').map(r=>r.querySelector('select').value+':'+r.querySelector('input').value)`),
    TAP('#dX', '关闭'), W(500), TAP('#write', '写一份配方', { into: true }), W(700),
    ck('没存就关掉不丢：再打开，刚写的还在', `{名:T.q('#wName').value,杯:T.q('#wG').value,第一样:T.q('#wIng [data-m="0"]').value,草稿:!!T.ls('draft')}`, `v.名==='回归甲'&&v.杯==='rocks'&&v.第一样==='40'&&v.草稿`),
    TAP('#wAdd', '加一样', { into: true }), W(400),
    ck('“加一样”多一行', `T.qa('#wIng .ing').map(r=>r.querySelector('select').value+':'+r.querySelector('input').value)`, `v.length===4`),
    TAP('#wIng [data-x="3"]', '删掉第 4 行', { into: true }), W(400),
    eq('删掉一行，剩下三样', `T.qa('#wIng .ing').map(r=>r.querySelector('select').value+':'+r.querySelector('input').value)`, ['gin:40', 'lemon:20', 'syrup:15']),
    rec('写配方的窗：背景那一点上是什么', `T.at(${p.back[0]},${p.back[1]})`), { tap: p.back }, W(500), eq('写配方时点背景不会关窗（防误触）', `T.q('#dlg').open`, true),
    TAP('#wSave', '保存', { into: true }), U(`!T.q('#dlg').open`, 6000, '存好'), W(1500),
    ck('存好：酒单多一杯，筛选里多出“我的配方”', `{名:T.tx('#iName'),共:T.tx('#pAll'),我的:(T.ls('mine')||[]).length,筛选:T.qa('#fBase button').map(b=>b.textContent).slice(0,2)}`, `v.名==='回归甲'&&v.共===String(DATA.DRINKS.length+1)&&v.我的===1&&v.筛选[1]==='我的配方'`),
    eq('存下来的内容和写的一样', same, G.内容),
    /* 拿分享码 */
    run(`scrollTo(0,0);return 1`), W(600),
    TAP('#iRec', '看配方'), W(700),
    ck('自己配方的配方单', `{标题:T.tx('#dBody h2'),副名:T.tx('#dBody .en'),行:T.qa('#dBody tbody tr').map(r=>r.textContent),小字:T.tx('#dBody .fine'),按钮:T.qa('#dBody .btns button').map(b=>b.id+':'+b.textContent)}`, `v.标题==='回归甲'&&v.副名==='自己的配方'&&v.行.length===4&&v.小字.includes('只存在这台设备上')&&['dGo','dCopy','dEdit','dDel'].every(i=>v.按钮.some(b=>b.startsWith(i+':')))`),
    SHOT('mine'),
    rec('把剪贴板换成假的（不动真的）', `T.stub()`),
    TAP('#dCopy', '复制配方', { into: true }), W(700),
    ck('“复制配方”：文字最后是带分享码的链接，码和现算的一致', `{按钮:T.tx('#dCopy'),复制的:window.__clip,现算的码:APP.encode(APP.find(T.ls('mine')[0].id))}`, `v.按钮==='已复制，去粘贴'&&v.复制的.startsWith('回归甲')&&v.复制的.endsWith('上手调：'+location.origin+location.pathname+'#r-'+v.现算的码)`),
    eq('【基线】同一份配方的分享码和以前一样（原料、装饰的顺序没被动过）', `APP.encode(APP.find(T.ls('mine')[0].id))`, code),
    run(`window.__text=window.__clip;navigator.clipboard.writeText=()=>Promise.reject(new Error('假装没有剪贴板权限'));return 1`), W(2400),
    TAP('#dCopy', '复制配方', { into: true }), W(700),
    ck('复制不了时退一步：把整段文字摆出来让人长按复制', `{按钮:T.tx('#dCopy'),文字框:(a=>a?a.value:null)(T.q('#dBody textarea.cp'))}`, `v.按钮==='长按文字复制'&&v.文字框===window.__text`),
    SHOT('copy-fallback'),
    TAP('#dEdit', '改', { into: true }), W(700),
    ck('“改”：窗里是原来的内容', `{标题:T.tx('#dBody h2'),名:T.q('#wName').value,行:T.qa('#wIng .ing').map(r=>r.querySelector('select').value+':'+r.querySelector('input').value),杯:T.q('#wG').value,做法:T.q('#wH').value,冰:T.q('#wI').value,装饰:T.q('#wD').value}`, `v.标题==='改配方'&&v.名==='回归甲'&&JSON.stringify(v.行)===JSON.stringify(['gin:40','lemon:20','syrup:15'])&&v.杯==='rocks'&&v.做法==='stir'&&v.冰==='1'&&v.装饰==='peelO'`),
    TAP('#dX', '关闭'), W(500),
    del,
    /* 用链接读回来 */
    GO('#r-' + code), W(1500),
    ck('打开带分享码的链接：自动收进“我的配方”并弹出配方单', `{地址:location.hash,窗:T.q('#dlg').open,标题:T.tx('#dBody h2'),我的:(T.ls('mine')||[]).length,共:T.tx('#pAll'),名:T.tx('#iName')}`, `v.地址.startsWith('#my-')&&v.窗&&v.标题==='回归甲'&&v.我的===1&&v.共===String(DATA.DRINKS.length+1)&&v.名==='回归甲'`),
    eq('用链接读回来的内容和原来一模一样', same, G.内容),
    eq('读回来再算一次码，还是同一个', `APP.encode(APP.find(T.ls('mine')[0].id))`, code),
    SHOT('link'),
    TAP('#dX', '关闭'), W(500), del,
    /* 粘贴朋友的分享码 */
    toList,
    TAP('#wPaste', '粘贴朋友的分享码', { into: true }), W(700),
    ck('“粘贴朋友的分享码”的窗', `{窗:T.q('#dlg').open,标题:T.tx('#dBody h2'),有输入框:!!T.q('#pT'),有按钮:T.tx('#pGo')}`, `v.窗&&v.标题==='粘贴分享码'&&v.有输入框&&!!v.有按钮`),
    run(`T.q('#pT').value='乱写一气';return 1`), TAP('#pGo', '读取', { into: true }), W(500),
    ck('乱写的认不出来，给提示', `{提示:T.tx('#pE'),窗:T.q('#dlg').open,我的:(T.ls('mine')||[]).length}`, `v.提示.includes('没认出分享码')&&v.窗&&v.我的===0`),
    run(`T.q('#pT').value=${J('回归甲\n金酒 40 ml\n满上分享码：' + code)};return T.q('#pT').value.length`),
    SHOT('paste'),
    TAP('#pGo', '读取', { into: true }), W(1300),
    ck('贴“满上分享码：…”读得回来', `{窗:T.q('#dlg').open,标题:T.tx('#dBody h2'),我的:(T.ls('mine')||[]).length,共:T.tx('#pAll')}`, `v.标题==='回归甲'&&v.我的===1&&v.共===String(DATA.DRINKS.length+1)`),
    eq('粘贴读回来的内容和原来一模一样', same, G.内容),
    eq('再算一次码，还是同一个', `APP.encode(APP.find(T.ls('mine')[0].id))`, code),
    TAP('#dX', '关闭'), W(500),
    toList, TAP('#wPaste', '粘贴朋友的分享码', { into: true }), W(700),
    run(`T.q('#pT').value=${J('上手调：http://127.0.0.1:18790/index.html#r-' + code)};return 1`), TAP('#pGo', '读取', { into: true }), W(1300),
    ck('贴整条链接也读得回来；同一份不会存两遍', `{标题:T.tx('#dBody h2'),我的:(T.ls('mine')||[]).length,共:T.tx('#pAll')}`, `v.标题==='回归甲'&&v.我的===1`),
    TAP('#dX', '关闭'), W(500),
    run(`scrollTo(0,0);return 1`), W(500), del,
    /* 自己加原料，再存一份带这样原料的配方 */
    toList, TAP('#write', '写一份配方', { into: true }), W(700),
    TAP('#wNew', '列表里没有？自己加原料', { into: true }), W(400),
    run(`T.set('#wN','回归料');T.set('#wA','12');return 1`),
    TAP('#wOk', '加进列表', { into: true }), W(500),
    ck('自己加原料：进了原料行，也记在本机', `{行:T.qa('#wIng .ing').map(r=>r.querySelector('select').selectedOptions[0].textContent+':'+r.querySelector('input').value),存:(T.ls('ing')||[]).map(c=>c.zh+'/'+c.abv)}`, `v.行.length===4&&v.行[3]==='回归料:30'&&v.存.length===1&&v.存[0]==='回归料/12'`),
    run(`T.set('#wName','回归乙');T.set('#wIng [data-m="0"]','250');return 1`),
    TAP('#wSave', '存进酒单', { into: true }), W(600),
    ck('量太多杯子装不下：不让存，说清楚装得下多少', `{提示:T.tx('#wE'),窗:T.q('#dlg').open}`, `v.窗&&/只装得下约 [0-9]+ ml/.test(v.提示)`),
    run(`T.set('#wIng [data-m="0"]','45');T.set('#wG','collins');return 1`),
    TAP('#wSave', '存进酒单', { into: true }), U(`!T.q('#dlg').open`, 6000, '存好'), W(1400),
    ck('带自己原料的配方：分享码读回来，原料的名字和度数都还在', `(d=>{const c=APP.encode(d),x=APP.decode(c);return {名:d.zh,码长:c.length,读回:x&&{zh:x.zh,items:x.items.map(i=>[CUPS.ingOf(x,i.id).zh,i.ml]),own:x.own?Object.values(x.own).map(o=>[o.zh,o.abv]):null}}})(APP.find(T.ls('mine')[0].id))`, `v.名==='回归乙'&&v.读回&&v.读回.zh==='回归乙'&&v.读回.items.length===4&&v.读回.items[3][0]==='回归料'&&v.读回.own&&v.读回.own[0][0]==='回归料'&&v.读回.own[0][1]===12`),
    run(`scrollTo(0,0);return 1`), W(500), del,
    eq('配方删了，自己加的原料还留着', `(T.ls('ing')||[]).map(c=>c.zh)`, ['回归料']),
    /* 坏链接和别的地址 */
    GO('#r-abc'), W(1200),
    ck('分享链接残缺：提示不完整，给“粘贴分享码”的出路', `{地址:location.hash,窗:T.q('#dlg').open,标题:T.tx('#dBody h2'),按钮:T.tx('#bPaste'),我的:(T.ls('mine')||[]).length}`, `v.地址===''&&v.窗&&v.标题==='这个分享链接不完整'&&v.按钮==='粘贴分享码'&&v.我的===0`),
    SHOT('badlink'),
    GO('#r-' + GOLD.内置酒分享码.negroni), W(1500),
    rec('打开内置酒（尼格罗尼）的分享链接后的样子', `{地址:location.hash,窗:T.q('#dlg').open,标题:T.tx('#dBody h2'),我的:(T.ls('mine')||[]).map(m=>m.zh),共:T.tx('#pAll'),名:T.tx('#iName')}`),
    ck('内置酒的链接：直接打开那杯的配方单，不多存一份', `{窗:T.q('#dlg').open,标题:T.tx('#dBody h2'),我的:(T.ls('mine')||[]).length,共:T.tx('#pAll')}`, `v.窗&&v.标题==='尼格罗尼'&&v.我的===0&&v.共===String(DATA.DRINKS.length)`),
    GO('#margarita'), W(1300),
    ck('地址带酒名（#margarita）：首页直接翻到那杯', `{模式:APP.mode,名:T.tx('#iName'),第几:T.tx('#pNow')}`, `v.模式==='home'&&v.名==='玛格丽特'&&v.第几===${J(PAD(7))}`),
    GO('#mix-nonexistent'), W(1200),
    kn('地址是不存在的酒（#mix-xxx）时，留在首页并把地址里的 # 清掉', `location.hash`, `v===''`),
    eq('不存在的酒不会进吧台', `APP.mode`, 'home'),
  ];
}

/* ══════════ 8b 98 杯内置酒的分享码钉子（只在电脑上跑，纯计算） ══════════ */
function shareCodes() {
  return [
    GO(''), W(600),
    run(`const want=${J(GOLD.内置酒分享码)},ids=Object.keys(want),bad=ids.filter(i=>APP.find(i)&&APP.encode(APP.find(i))!==want[i]),miss=ids.filter(i=>!APP.find(i));return {t:'【基线】98 杯内置酒的分享码一个没变',ok:!bad.length&&!miss.length,v:{共:ids.length,变了的:bad,没了的:miss}}`),
    run(`const want=${J(GOLD.内置酒分享码)},bad=Object.keys(want).filter(i=>APP.decode(want[i])!==APP.find(i));return {t:'旧分享码都还能读回原来那杯',ok:!bad.length,v:{读不回的:bad}}`),
    ck('现在每一杯：编码再解码还是它自己', `DATA.DRINKS.filter(d=>APP.decode(APP.encode(d))!==d).map(d=>d.id)`, `v.length===0`),
    eq('【基线】原料表前 145 个的顺序没动（只许往后加）', `Object.keys(DATA.ING).slice(0,${GOLD.原料顺序.length})`, GOLD.原料顺序),
    eq('【基线】装饰表前 23 个的顺序没动（只许往后加）', `Object.keys(DATA.GARN).slice(0,${GOLD.装饰顺序.length})`, GOLD.装饰顺序),
    rec('现在的数量', `{酒:DATA.DRINKS.length,原料:Object.keys(DATA.ING).length,装饰:Object.keys(DATA.GARN).length,大师:Object.keys(DATA.MASTERS).length}`),
  ];
}

/* ══════════ 9 键盘（只在电脑上跑） ══════════ */
function keys(p) {
  const K = (k, code, vk, ms = 40) => ({ key: [k, code, vk, ms] }), act = `(document.activeElement.id||document.activeElement.tagName)`;
  const cur = (n, 名) => ck(名, `[T.tx('#pNow'),T.tx('#iName'),DATA.DRINKS[${n - 1}].zh]`, `v[0]===${J(PAD(n))}&&v[1]===v[2]`);
  return [
    GO(''), W(1500),
    K('ArrowRight', 'ArrowRight', 39), W(800), cur(2, '首页按右方向键=下一杯'),
    K('ArrowRight', 'ArrowRight', 39), W(800), cur(3, '再按=第 3 杯'),
    K('ArrowLeft', 'ArrowLeft', 37), W(800), cur(2, '按左方向键=上一杯'),
    TAP('#iRec', '看配方'), W(600), K('ArrowRight', 'ArrowRight', 39), W(600), cur(2, '开着配方单时方向键不翻页'),
    K('Escape', 'Escape', 27), W(500), eq('Esc 关配方单', `T.q('#dlg').open`, false),
    /* 从首页用键盘进吧台：焦点落在画面上，回车一路能跳 */
    K('ArrowLeft', 'ArrowLeft', 37), W(800), cur(1, '翻回第 1 杯'),
    run(`T.q('#strip').focus();return ${act}`),
    K('Enter', 'Enter', 13), U(BAR, 8000, '回车进吧台'), W(900),
    ck('焦点在卡片条上按回车=上手调这杯，进去后焦点在画面上', `{地址:location.hash,焦点:${act},标题:T.tx('#sTitle')}`, `v.地址==='#mix-negroni'&&v.焦点==='stage'&&v.标题==='加冰'`),
    K(' ', 'Space', 32, 60), W(450), eq('空格点一下=加一块冰', `T.tx('#sRead')`, '1/ 3'),
    K(' ', 'Space', 32, 900), U(`${BAR}&&APP.cur.t==='pour'`, 6000, '按住空格连着加完冰'), W(600),
    ck('按住空格连着掉冰，到“倒金酒”', `{标题:T.tx('#sTitle'),冰:APP.serve.ice.length,焦点:${act}}`, `v.标题==='倒金酒'&&v.冰===3`),
    K(' ', 'Space', 32, 1100), W(350),
    ck('按住空格=倒酒，松开就停（真按键 1.1 秒）', `T.S()`, `v.已倒>5&&v.已倒<24&&v.标题==='倒金酒'&&v.跳过==='就这样'`),
    run(`dispatchEvent(new KeyboardEvent('keydown',{key:' ',code:'Space',bubbles:true,cancelable:true}));return 1`),
    U(`APP.cur.done>=28.4`, 8000, '接着倒到线（合成按键，为了卡准松手时机）'),
    run(`dispatchEvent(new KeyboardEvent('keyup',{key:' ',code:'Space',bubbles:true,cancelable:true}));return 1`), W(350), pourOk(30),
    U(`${BAR}&&APP.cur.g&&APP.cur.g.id==='campari'`, 6000, '到“倒金巴利”'), W(500),
    rec('这时焦点在哪', act),
    K('Enter', 'Enter', 13), W(600), ck('焦点在画面上时回车=跳过这一步', `{标题:T.tx('#sTitle'),步:T.tx('#sStep'),焦点:${act}}`, `v.标题==='倒甜味美思'&&v.步==='第 4 步，共 6 步'`),
    K('Enter', 'Enter', 13), W(600), ck('再按回车到“搅拌”', `T.tx('#sTitle')`, `v==='搅拌'`),
    K(' ', 'Space', 32, 1000), W(300), ck('搅拌这一步按住空格也算数', `T.S()`, `v.类型!=='stir'||v.进度>0.1`),
    K('Escape', 'Escape', 27), U(HOME, 5000, 'Esc 回首页'), W(800),
    ck('吧台里按 Esc=离开，回到首页那一杯，焦点回到卡片条', `{地址:location.hash,名:T.tx('#iName'),焦点:${act}}`, `v.地址===''&&v.名==='尼格罗尼'&&v.焦点==='strip'`),
    /* 鼠标点进来再改用键盘：换步时焦点会跳到“按住倒”按钮上，这时回车没反应 */
    GO('#mix-negroni'), U(BAR, 8000, '直接打开吧台地址'), W(1000),
    K(' ', 'Space', 32, 900), U(`${BAR}&&APP.cur.t==='pour'`, 6000, '空格加完冰'), W(700),
    rec('直接打开地址后用键盘：换步后焦点在哪', act),
    K('Enter', 'Enter', 13), W(700),
    ck('焦点落在“按住倒”按钮上时，按回车也能跳过这一步（P2.9 修好的，原来跳不过）', `T.tx('#sTitle')`, `v!=='倒金酒'`),
    K(' ', 'Space', 32, 700), W(300), ck('这时空格照样能倒', `T.S()`, `v.已倒>3`),
    K('Escape', 'Escape', 27), U(HOME, 5000, 'Esc 回首页'), W(700),
    /* 自由调 */
    GO('#free'), U(`${BAR}&&APP.cur.t==='free'`, 8000, '进自由调'), W(1200),
    K(' ', 'Space', 32, 1000), W(500), ck('自由调里按住空格=倒酒', `T.F()`, `v.毫升>5&&v.成分.gin>5`),
    K('Enter', 'Enter', 13), W(500), ck('自由调里回车不做事（不会误开窗、不会离开）', `{窗:T.q('#dlg').open,模式:APP.mode}`, `!v.窗&&v.模式==='bar'`),
    ck('滚轮往下=倒酒（合成 wheel 事件）', `(await (async()=>{const a=APP.serve.liq.vol;for(let i=0;i<10;i++){T.q('#stage').dispatchEvent(new WheelEvent('wheel',{deltaY:100,clientX:innerWidth/2,clientY:innerHeight/2,bubbles:true,cancelable:true}));await T.sleep(80)}await T.sleep(300);window.__w=[+a.toFixed(1),+APP.serve.liq.vol.toFixed(1)]})(),window.__w)`, `v[1]>v[0]+3`),
    TAP('#fDone', '调好了'), W(700), K('Escape', 'Escape', 27), W(600),
    ck('开着窗时按 Esc 只关窗，不离开吧台', `{窗:T.q('#dlg').open,模式:APP.mode}`, `!v.窗&&v.模式==='bar'`),
    K('Escape', 'Escape', 27), U(HOME, 5000, 'Esc 回首页'), W(600),
    eq('再按 Esc 才离开', `[APP.mode,location.hash]`, ['home', '']),
  ];
}

/* ══════════ 10 帧率（无头浏览器下的数只能前后相对比） ══════════ */
function fps(p, v) {
  const D = v === 'd', lv = 名 => rec(名 + '：画质档位和画布', `{档位:APP.level,画布:[E.gl.drawingBufferWidth,E.gl.drawingBufferHeight],墙还在画:WALL.busy}`);
  const F = 名 => ({ fps: 2000, 名, 线: 25 });
  const SCR = `const t0=performance.now(),y0=scrollY;const f=t=>{const k=(t-t0)/2400;scrollTo(0,y0+900*(1-Math.cos(k*Math.PI*2))/2);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f);return {t:'开始程序滚动：2.4 秒里往下 900 像素再回来',v:Math.round(y0)}`;
  const REC = `const a=window.__ft=[];let l=performance.now();window.__on=1;const f=t=>{a.push(t-l);l=t;if(window.__on)requestAnimationFrame(f)};requestAnimationFrame(f);return 1`;
  const GET = 名 => run(`const a=window.__ft.slice(1).sort((x,y)=>x-y);window.__on=0;const r={n:a.length,p50:+a[a.length>>1].toFixed(1),p95:+a[a.length*.95|0].toFixed(1),max:+a.at(-1).toFixed(1)};return {t:${J(名)},ok:r.p50<=25,v:r}`);
  return [
    GO(''), W(2600),
    F('首页静止'), lv('首页'),
    TAP('#goCab', '顶栏“我的酒柜”'), U(LISTUP, 5000, '滚到酒单区'), W(2000), U(`!WALL.busy`, 20000, '酒柜的瓶子都画好'), W(600),
    F('酒柜静止'), lv('酒柜静止'),
    run(SCR), F('酒柜滚动（程序滚）'), lv('酒柜滚动后'), W(1500),
    run(SCR), F('酒柜滚动（程序滚，第二遍）'), lv('酒柜第二遍滚动后'), W(800),
    D ? [] : [
      run(REC), { drag: [Math.round(p.w / 2), Math.round(p.h * .78), Math.round(p.w / 2), Math.round(p.h * .22), 500] }, W(500), { drag: [Math.round(p.w / 2), Math.round(p.h * .78), Math.round(p.w / 2), Math.round(p.h * .22), 500] }, W(500), { drag: [Math.round(p.w / 2), Math.round(p.h * .3), Math.round(p.w / 2), Math.round(p.h * .8), 500] }, W(500),
      GET('酒柜真手势滑动三下：帧间隔中位数不超过 25 毫秒'), lv('酒柜手势滑动后'),
    ],
    GO('#free'), U(`${BAR}&&APP.cur.t==='free'`, 8000, '进自由调'), W(1800),
    F('吧台静止'), lv('吧台静止'),
    ON(p.fpt), { down: p.fpt }, W(350),
    F('吧台倒酒中'),
    ck('量的时候确实在倒', `{毫升:+APP.serve.liq.vol.toFixed(1),档位:APP.level,画布:[E.gl.drawingBufferWidth,E.gl.drawingBufferHeight]}`, `v.毫升>15`),
    { up: 1 }, W(500),
    GO('#mix-margarita'), U(BAR, 8000, '进玛格丽特'), W(900),
    ({ ev: `for(let i=0;i<6;i++){if(APP.cur.t==='shake')break;T.q(APP.cur.t==='rim'?'#skip':'#auto').click();const t0=performance.now(),t=APP.cur;while(APP.cur===t&&performance.now()-t0<12000)await T.sleep(100);await T.sleep(300)}return {t:'快进到“摇”这一步',ok:APP.cur.t==='shake',v:APP.cur.t}`, ms: 60000 }),
    W(600), { down: '#hold' }, W(300),
    F('吧台摇壶中（按住按钮摇）'),
    { up: 1 }, W(300),
  ];
}

/* ══════════ 11 全量冒烟（只在电脑上跑）：98 杯都进得了吧台，145 样在自由调里都拿得出真瓶子 ══════════ */
function smoke() {
  return [
    GO(''), W(1200),
    { ev: `const bad=[],n={};for(const d of DATA.DRINKS){location.hash='#mix-'+d.id;const t0=performance.now();let ok=false;while(performance.now()-t0<4000){if(APP.mode==='bar'&&APP.cur&&T.tx('#bName')===d.zh&&T.tx('#sTitle')){ok=true;break}await T.sleep(25)}const st=APP.stepsOf(d);n[st.length]=(n[st.length]||0)+1;if(!ok||!st.length||T.q('#bProg').children.length!==st.length)bad.push(d.id)}return {t:'98 杯逐个进吧台：都进得去，第一步有标题，进度格数和步骤数一致',ok:!bad.length,v:{共:DATA.DRINKS.length,步数分布:n},不对的:bad}`, ms: 110000 },
    run(`location.hash='';await T.sleep(600);return APP.mode`),
    GO('#free'), U(`${BAR}&&APP.cur.t==='free'`, 8000, '进自由调'), W(1000),
    { ev: `const bad=[];let n=0;for(const c of DATA.CATS){T.q('#fCat [data-c="'+c+'"]').click();await T.sleep(40);for(const b of T.qa('#shelf button')){b.click();await T.sleep(30);n++;const t=E.tools[0];if(!t||t.bot!==b.dataset.i)bad.push(b.dataset.i)}}return {t:'自由调里 145 样逐个选：手里拿的都是那一样的真瓶子',ok:!bad.length&&n===Object.keys(DATA.ING).length,v:{共:n},不对的:bad}`, ms: 60000 },
    ck('每一杯的每样原料都在原料表里（没有落到“默认苏打水”上）', `DATA.DRINKS.flatMap(d=>d.items.filter(i=>!DATA.ING[i.id]).map(i=>d.id+':'+i.id))`, `v.length===0`),
    ck('每一杯的装饰都在装饰表里', `DATA.DRINKS.flatMap(d=>d.garn.filter(g=>!DATA.GARN[g]).map(g=>d.id+':'+g))`, `v.length===0`),
    ck('每一杯的杯型都有模型', `DATA.DRINKS.filter(d=>!E.G[d.glass]).map(d=>d.id+':'+d.glass)`, `v.length===0`),
  ];
}

/* ══════════ 12 取景数字（16 种屏幕各一份）：吧台各状态下镜头停在哪（E.view 的 hv、cx、cy、mid）和杯子在屏幕上的位置 ══════════
   全程只用 ev（程序点“跳过”“换杯”），不依赖任何写死的坐标。每个状态等镜头停稳（隔 200 毫秒两次读数差不到 0.00001）才记。
   步骤名一律读页面上现在显示的（点一下、读一下），不按次数数：倒进摇壶/调酒杯的第一样用“替我来”真倒进去，别的都点“跳过”。
   原因：壶里是空的时候，“滤进杯子”这一步出现 0.7 秒后会自己结束（bot/js/app.js:199 末尾的 next(.7)），再点“跳过”就落到下一步上，看起来像多跳了一步。
   屏幕清单、哪些算手机，和 最终方案/工具/吧台验收.mjs 一致（宽不超过 820 或高不超过 480 算手机，dpr 2）。 */
const VIEWS = ['360x640', '375x667', '390x664', '390x844', '430x932', '768x1024', '844x390', '1024x768', '1280x720', '1440x900', '1920x1080',
  '300x600', '320x480', '360x520', '932x430', '900x700'];   // 这一行五种是退路屏幕，P2.1 动手前补的（附录 G 第 4.1 节）
const LIBV = `T.settle=async()=>{let a=null,n=0;for(;n<45;n++){const b=[E.view.hv,E.view.cx,E.view.cy,E.view.mid];if(a&&b.every((x,i)=>Math.abs(x-a[i])<1e-5))break;a=b;await T.sleep(200)}return n<45};
T.snap=async 名=>{const 稳了=await T.settle();let c=null;try{c=T.cup()}catch(e){}const bar=APP.mode==='bar',sel=!bar?'#info':!T.q('#result').hidden?'#result':APP.cur&&APP.cur.t==='free'?'#free':'#panel',f=x=>+x.toFixed(3);return {t:'取景：'+名,v:{hv:f(E.view.hv),cx:f(E.view.cx),cy:f(E.view.cy),mid:f(E.view.mid),杯:bar&&c?c.杯:null,杯口:bar&&c?c.杯口:null,杯底:bar&&c?c.杯底:null,左:bar&&c?c.左:null,右:bar&&c?c.右:null,面板:sel+' '+J2(T.box(sel)),稳了}}};
const J2=x=>JSON.stringify(x);window.J2=J2;
T.walk=async 名=>{const out=[];let fed=false;for(let g=0;g<18&&T.q('#result').hidden;g++){const c=APP.cur,r=await T.snap(名+' '+T.tx('#sStep').split('，')[0]+' '+c.t+':'+c.on);if(APP.cur!==c)r.v.注='记的时候这一步已经自己走掉了';out.push(r);const au=c.t==='pour'&&c.on==='work'&&!fed&&!T.q('#auto').hidden;if(au)fed=true;T.q(au?'#auto':'#skip').click();const t0=performance.now();while(APP.cur===c&&T.q('#result').hidden&&performance.now()-t0<15000)await T.sleep(60);await T.sleep(350)}await T.sleep(700);out.push(await T.snap(名+' 成绩卡'));out.push({t:名+'：'+out.length+' 个状态都等到镜头停稳才记的，而且走到了成绩卡',ok:out.every(o=>o.v.稳了&&!o.v.注)&&!T.q('#result').hidden,v:out.filter(o=>!o.v.稳了||o.v.注).map(o=>o.t)});return out};
return 'T 取景工具已注入'`;
function view() {
  const GOV = hash => [GO(hash), run(LIBV)];
  return [
    run(`localStorage.setItem('ms.peek','1');return '记成来过，首页不放开页小动作'`), GOV(''), W(1500),   // 不然偶尔把“首页 第 1 杯”记在开页小动作中间（附录 G 第 8 节第 1 条）
    rec('环境', `{视口:T.vp(),粗指针:matchMedia('(pointer:coarse)').matches,窄屏排法:innerWidth<560||innerWidth/innerHeight<1.2,画布:[E.gl.drawingBufferWidth,E.gl.drawingBufferHeight]}`),
    { ev: `const r=await T.snap('首页 第 1 杯');return [r,{t:'首页：镜头停稳了才记的',ok:r.v.稳了,v:r.v.稳了}]`, ms: 20000 },
    GOV('#free'), U(`${BAR}&&APP.cur.t==='free'`, 8000, '进自由调'), W(900),
    { ev: `const out=[],first=APP.serve.g.id;for(let i=0;i<9;i++){out.push(await T.snap('自由调 '+APP.serve.g.id));T.q('.tools [data-t="glass"]').click();await T.sleep(500);if(APP.serve.g.id===first)break}out.push({t:'自由调：'+out.length+' 种杯子都等到镜头停稳才记的',ok:out.every(o=>o.v.稳了),v:out.filter(o=>!o.v.稳了).map(o=>o.t)});return out`, ms: 60000 },
    GOV('#mix-negroni'), U(BAR, 8000, '进尼格罗尼'), W(900),
    { ev: `return await T.walk('尼格罗尼')`, ms: 90000 },
    GOV('#mix-dry-martini'), U(BAR, 8000, '进干马天尼'), W(900),
    { ev: `return await T.walk('干马天尼')`, ms: 100000 },
    GOV('#mix-margarita'), U(BAR, 8000, '进玛格丽特'), W(900),
    { ev: `return await T.walk('玛格丽特')`, ms: 110000 },
  ];
}

/* ───────── 写文件 ───────── */
const FLOWS = [
  ['home', home, 'dms', '首页：加载、翻卡片、配方单、进出吧台、顶栏'],
  ['list', list, 'dms', '酒单页签：搜索、筛选、拿近看'],
  ['masters', masters, 'dms', '大师页签：选人、格子数'],
  ['cabinet', cabinet, 'dms', '我的酒柜页签：家里有、拿近看、转瓶子'],
  ['mix-negroni', negroni, 'dms', '尼格罗尼：自己一步步调'],
  ['mix-negroni-auto', negroniAuto, 'dms', '尼格罗尼：全程替我来，成绩单上的按钮'],
  ['free', free, 'dms', '自由调'],
  ['shake-margarita', margarita, 'dms', '摇的酒：玛格丽特'],
  ['share', share, 'dms', '分享码：拿码、读回、比对'],
  ['share-codes', shareCodes, 'd', '分享码钉子：98 杯的码和原料顺序'],
  ['keys', keys, 'd', '键盘'],
  ['fps', fps, 'dms', '帧率'],
  ['smoke', smoke, 'd', '全量冒烟：98 杯、145 样'],
];
const only = process.argv.slice(2);
for (const f of readdirSync(DIR)) if (/^[dmsv]-[a-z0-9-]+\.json$/.test(f) && !only.length) unlinkSync(join(DIR, f));
let n = 0;
for (const [name, fn, vps, 说明] of FLOWS) for (const v of vps) {
  CUR = `${v}-${name}`; GON = 0; if (only.length && !only.some(o => CUR.startsWith(o))) continue;
  const p = VP[v], steps = [run(PRE), ...[fn(p, v)].flat(9).filter(Boolean), run(POST)];
  for (const s of steps) { if ('ev' in s && !/^\s*(return|const|let|for|while|await)\b/.test(s.ev)) throw Error(`${CUR}：这一步 ev 得以 const/let/return 开头，不然会被当成表达式：${s.ev.slice(0, 80)}`); if ('shot' in s && !/^[a-zA-Z0-9_-]+\.jpg$/.test(s.shot)) throw Error(`${CUR}：图片名不合规 ${s.shot}`); }
  writeFileSync(join(DIR, CUR + '.json'), JSON.stringify({ 说明: `${说明}（${p.名}）。由 生成脚本.mjs 生成，别手改。`, url: '/index.html?prep=1', mobile: p.mobile, w: p.w, h: p.h, dpr: p.dpr, timeout: 270000, steps }, null, 0) + '\n'); n++;
}
for (const s of VIEWS) {
  const [w, h] = s.split('x').map(Number), mobile = w <= 820 || h <= 480;
  CUR = 'v-' + s; GON = 0; if (only.length && !only.some(o => CUR.startsWith(o))) continue;
  const steps = [run(PRE), ...[view()].flat(9).filter(Boolean), run(POST)];
  for (const st of steps) if ('ev' in st && !/^\s*(return|const|let|for|while|await)\b/.test(st.ev)) throw Error(`${CUR}：这一步 ev 得以 const/let/return 开头：${st.ev.slice(0, 80)}`);
  writeFileSync(join(DIR, CUR + '.json'), JSON.stringify({ 说明: `取景数字（${mobile ? '手机' : '电脑'} ${w}×${h}）。由 生成脚本.mjs 生成，别手改。`, url: '/index.html?prep=1', mobile, w, h, dpr: mobile ? 2 : 1, timeout: 270000, steps }, null, 0) + '\n'); n++;
}
writeFileSync(join(DIR, 'z-restore.json'), JSON.stringify({ 说明: '收尾：万一中途有脚本断了，把备份的存储还原回去。跑一遍.sh 最后一定会跑它。', url: '/index.html?prep=1', mobile: false, w: 1440, h: 900, dpr: 1, timeout: 60000, steps: [run(`if(!localStorage.getItem('rg.bak'))return {t:'收工：没有留着的备份，什么都没动',ok:true,v:null};` + POST)] }) + '\n'); // 每份脚本自己已经还原过了，这里再跑时多半没有备份：不能照删，那会把别人存在里面的酒单清空
console.log(`写好 ${n} 个脚本 + z-restore.json，在 ${DIR}。画圈的位置：手机按${LAY.m ? '新' : '老'}排法，电脑按${LAY.d ? '新' : '老'}排法`);

#!/usr/bin/env node
/* 给一瓶出一套图。可以带上还没写进网站的改动（只在预览页的内存里换，不碰 bot/ 的源文件）。
   用法：node 最终方案/工具/逐瓶复查/出图.mjs <组> <id,id> [要哪几张…] [--瓶 b.js] [--标 art.js] [--光 换着色器.js] [--名 前缀]
     要哪几张：0 35 90 180（转到几度）、pour（去盖倾倒）、neck（盖着的瓶口近景）、open（去盖的瓶口近景）、lab（正标近景）、mini（缩到 60 点宽再放大）。不写就全出（mini 除外）
     b.js：只写要改的瓶子，像 (() => { const d = BOT.DEF['port']; BOT.add('port', { ...d, 要改的字段 }); })();
     art.js：只写要重画的图案，像 (() => { const A = ART; A.add('port-main', 宽, 高, (c, w, h) => { … }); })();
     换着色器.js：一个函数体，拿到 s（FS_BOT 原文），返回改过的。方瓶侧面不发黑的那份是同一文件夹里的 方瓶改法.js
     前缀：默认 p1-<组>；图存成 bot/dev/out/<前缀>-<id>-<哪张>.jpg
   例：node 最终方案/工具/逐瓶复查/出图.mjs jc lime 0 180 open --瓶 b.js --标 art.js --名 p1f */
import { ui, rd, defs, cams, args } from './公用.mjs';
const A = args(process.argv.slice(2)), [grp, idl, ...want] = A._; if (!grp || !idl) { console.error('用法见文件开头'); process.exit(2); }
const files = grp === 'bs1' ? 'bs1,s1' : grp, ov = rd(A['瓶']), art = rd(A['标']), sh = rd(A['光']), pre = A['名'] || 'p1-' + grp, D = defs({ extra: ov }), list = want.length ? want : ['0', '35', '90', '180', 'pour', 'neck', 'open', 'lab'];
const ev = ids => `return (async()=>{const a=${JSON.stringify(art)},b=${JSON.stringify(ov)},f=${JSON.stringify(sh)};let m='';if(f){const S0=SHADERS.FS_BOT,S1=(new Function('s',f))(S0);if(S1===S0)return '着色器一处都没换到';SHADERS.FS_BOT=S1;const v=E.view,t=E.tools,th=E.theme;E.setup(document.getElementById('c'));let n=0;while(!E.compiled()&&n++<400)await new Promise(r=>setTimeout(r,20));m='着色器换了 ';BOT.LIVE.clear();E.resize(innerWidth,innerHeight,devicePixelRatio);E.view=v;E.tools=t;E.theme=th;}if(a)(0,eval)(a);if(b)(0,eval)(b);if(a||b||f)for(const id of ${JSON.stringify(ids)})BOT.add(id,{...BOT.DEF[id],_s:undefined});for(let i=0;i<2;i++){E.render();E.gl.finish()}const e=E.gl.getError();return m+'好了'+(e?' GL错误 '+e:'')+(document.getElementById('fail')?' 页面报错 '+document.getElementById('fail').textContent.slice(0,300):'')})()`;
for (const id of idl.split(',')) { if (!D[id]) { console.log(id, '没有这瓶'); process.exitCode = 1; continue; } const c = cams(D[id]);
  for (const v of list) { let w = 760, h = 1200, q; const base = `ids=${id}&files=${files}`;
    if (v === 'pour') { w = 1000; h = 560; q = `${base}&open=1&tilt=110&hv=36&zoom=-5`; } else if (v === 'neck' || v === 'open') { w = h = 700; q = `${base}${v === 'open' ? '&open=1' : ''}&hv=9&y0=0&zoom=${c.neck}`; } else if (v === 'lab') { w = h = 760; q = `${base}&hv=${c.lab.hv}&y0=0&zoom=${c.lab.y}&blind=1`; } else if (v === 'mini') { w = 60; h = 95; q = `${base}&blind=1`; } else if (/^-?\d+$/.test(v)) q = `${base}&yaw=${v}`; else { console.log('不认识的图：' + v); process.exitCode = 1; continue; }
    const out = `${pre}-${id}-${v}.jpg`, r = await ui({ url: `/dev/index.html?${q}&v=${Date.now()}`, mobile: false, w, h, dpr: v === 'mini' ? 1 : 1, timeout: 100000, steps: [{ until: "document.body.classList.contains('ready')", ms: 30000 }, { wait: 200 }, { ev: ev([id]) }, { wait: 300 }, { shot: out }] });
    const bad = r.out.filter(x => x && x.error).map(x => x.error), said = r.out.filter(x => x && typeof x.ev === 'string').map(x => x.ev).join(' '); console.log(out, said, r.logs.length ? '日志 ' + JSON.stringify(r.logs).slice(0, 300) : '', bad.join(' ')); if (bad.length || r.logs.length || /报错|错误|没换到/.test(said)) process.exitCode = 1; } }

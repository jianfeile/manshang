#!/usr/bin/env node
// 方瓶转到侧面发黑：把《方瓶发黑-引擎改法.md》里的两处改动套进 bot/js/shaders.js 的 FS_BOT。
// 用法：node 方瓶发黑-套用脚本.mjs <交接包根目录（可以是副本）> [--write]     不带 --write 只检查，不写
// 2026-12-24 已经写进网站（11:10 写的是第二稿，12:04 换成第三稿，14:00 换成第四稿）。这里的新文是第四稿，和网站里一字不差；前三稿留在 方瓶发黑/第一稿、第二稿、第三稿。
// 项目主人点头之前不要加 --write。写之前会先把改前的 shaders.js 拷到 备份/P1-前-20261223/方瓶发黑/。
// 退回以后要再写进去：先把那个备份文件夹改个名字，不然会报“备份目录已经有了”，停下来不写。
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs'; import { join } from 'node:path'; import { execFileSync } from 'node:child_process';
const [root, w] = process.argv.slice(2); if (!root) throw Error('用法见文件开头');
const F = join(root, 'bot/js/shaders.js'), t0 = readFileSync(F, 'utf8');
const A = 'if(dot(od,od)<.01){ od=reflect(d,-ne); k=.80; }', B = 'vec3 bg=sceneB(w,od)*k+env(od)*.10;';
const A2 = A + `
  /* 有平面的瓶子：光在平面上全反射以后会再走一段、从另一面出去，看到的是亮背景，不是影棚两侧的挡板。多走的那一段里，只有真穿过酒的才吸光、发浑：瓶底的厚玻璃、酒面以上都不算；光碰到背面的酒标就停了，那里不算多走的一段；瓶底那一圈越往下吸得越少，不然深色的酒在瓶底勾出一圈硬边的红线 */
  float tir=0.; vec3 t2=vec3(1.); if(uSec.x>.5){ vec4 rq=pr(q.y); float dn=dot(d,ne); tir=rq.z*smoothstep(.40,.20,1.-ix*ix*(1.-dn*dn))*wet; if(tir>0.){ vec3 d2=reflect(d,-ne); vec2 sg=vec2(d2.x<0.?-1.:1.,d2.z<0.?-1.:1.),tt=max((sg*rq.xy-q.xz)/(d2.xz+sg*1e-4),0.);
    float u0=0.,u1=min(min(tt.x,tt.y),rm*2.); cl(ft-q.y,-d2.y,u0,u1); cl(dot(uLv.xyz,q)-uLv.w,dot(uLv.xyz,d2),u0,u1); t2=mix(vec3(1.),exp(-ex*max(0.,u1-u0)),tir*smoothstep(0.,1.,clamp(q.y/max(ft,1e-3),0.,1.))); } }`;
const B2 = 'vec3 bg=(mix(sceneB(w,od)*k,uGround*.80,tir)+env(od)*.10)*t2+uAb*(.50+.52*df)*(uSl.a/max(ex,vec3(1e-3)))*(1.-t2);';
const i = t0.indexOf('const FS_BOT = COMMON'), j = t0.indexOf('const VS_PART'); if (i < 0 || j < i) { console.log('找不到 FS_BOT 这一段，什么都没写'); process.exit(1); }
let s = t0.slice(i, j); const n = x => s.split(x).length - 1;
if (s.includes('float tir=0.')) { console.log('已经改过了，什么都没写'); process.exit(0); }
if (n(A) !== 1 || n(B) !== 1) { console.log('原文对不上：', n(A), n(B), '（应各 1 次），什么都没写'); process.exit(1); }
s = s.replace(A, () => A2).replace(B, () => B2);
if (w !== '--write') { console.log('两处都对得上，没有写（加 --write 才写）'); process.exit(0); }
const K = join(root, '备份/P1-前-20261223/方瓶发黑'); if (existsSync(K)) throw Error('备份目录已经有了：' + K);
mkdirSync(K, { recursive: true }); copyFileSync(F, join(K, 'shaders.js')); writeFileSync(F, t0.slice(0, i) + s + t0.slice(j)); execFileSync('node', ['--check', F], { stdio: 'inherit' });
console.log('写好了 bot/js/shaders.js，语法过；改前的在', join(K, 'shaders.js'));

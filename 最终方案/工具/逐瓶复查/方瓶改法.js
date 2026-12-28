if(s.includes("float tir=0.;")) return s; // 2026-12-24 起网站里已经有这一段（第四稿），不改两遍
const a="if(dot(od,od)<.01){ od=reflect(d,-ne); k=.80; }", b="vec3 bg=sceneB(w,od)*k+env(od)*.10;";
if(s.split(a).length!==2||s.split(b).length!==2) throw Error('原文对不上');
return s.replace(a, a+`
  /* 有平面的瓶子：光在平面上全反射以后会再走一段、从另一面出去，看到的是亮背景，不是影棚两侧的挡板。多走的那一段里，只有真穿过酒的才吸光、发浑：瓶底的厚玻璃、酒面以上都不算；光碰到背面的酒标就停了，那里不算多走的一段；瓶底那一圈越往下吸得越少，不然深色的酒在瓶底勾出一圈硬边的红线 */
  float tir=0.; vec3 t2=vec3(1.); if(uSec.x>.5){ vec4 rq=pr(q.y); float dn=dot(d,ne); tir=rq.z*smoothstep(.40,.20,1.-ix*ix*(1.-dn*dn))*wet; if(tir>0.){ vec3 d2=reflect(d,-ne); vec2 sg=vec2(d2.x<0.?-1.:1.,d2.z<0.?-1.:1.),tt=max((sg*rq.xy-q.xz)/(d2.xz+sg*1e-4),0.);
    float u0=0.,u1=min(min(tt.x,tt.y),rm*2.); cl(ft-q.y,-d2.y,u0,u1); cl(dot(uLv.xyz,q)-uLv.w,dot(uLv.xyz,d2),u0,u1); t2=mix(vec3(1.),exp(-ex*max(0.,u1-u0)),tir*smoothstep(0.,1.,clamp(q.y/max(ft,1e-3),0.,1.))); } }`)
 .replace(b, "vec3 bg=(mix(sceneB(w,od)*k,uGround*.80,tir)+env(od)*.10)*t2+uAb*(.50+.52*df)*(uSl.a/max(ex,vec3(1e-3)))*(1.-t2);");

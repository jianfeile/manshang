/* 着色器。背景是一个解析函数 scene()：无缝白棚加两侧的黑板。
   玻璃和酒液把折射后的光线直接代入它，所以杯沿的深线、杯底的亮斑都是算出来的，不是画上去的。 */
window.SHADERS = (() => {
  const COMMON = `#version 300 es
precision highp float; precision highp sampler3D;
uniform vec3 uCam,uGround,uDiscC; uniform float uD,uAx,uTime; uniform vec4 uVig; // uVig = 画面宽高、暗角强度
uniform vec4 uSh[5]; uniform vec3 uShC[5]; float gFlag=.035;
/* 无缝白台面：只有杯子的影子和酒透下来的一点颜色 */
vec3 tableC(vec2 h){
  vec3 c=uGround;
  for(int i=0;i<5;i++){ if(uSh[i].w<.01) continue;
    vec2 q=h-uSh[i].xy; float R=uSh[i].z,k0=dot(q,q)/(R*R); if(k0>40.) continue;
    float s=exp(-k0*1.15)*.55+exp(-k0*.22)*.16;
    vec2 e=(q-vec2(R*.35,R*1.9))/vec2(R*(1.05+.10*q.y/R),R*2.6); float l=smoothstep(1.15,.0,length(e));
    c*=1.-(.52*s+.05*l)*uSh[i].w;
    vec2 g=(q-vec2(R*.35+sin(q.y*.9)*.16,R*2.0))/vec2(R*(.55+.07*q.y/R),R*1.9); float k=smoothstep(1.,.0,length(g)); k*=k*(3.-2.*k);
    float w=.5+.5*sin(q.x*1.9+sin(q.y*.8)*1.9+1.2); c=mix(c,c*(uShC[i]*1.3+.12),k*(.16+.10*w*w)*uSh[i].w);
  }
  return c;
}
/* 影棚：正前方是白，偏到两侧就是黑板。玻璃边缘折射得最狠，自然勾出利落的深线。uAx = 镜头看这只杯子的方向 */
vec3 scene(vec3 o,vec3 d){
  float side=length(vec2(d.x+uAx*d.z,max(d.y,0.)*.6))/max(.02,-d.z), flag=mix(1.,gFlag,smoothstep(.50,1.35,side));
  if(d.y<-1e-4){ float t=-o.y/d.y; vec3 h=o+d*t; if(t>0.&&h.z>-uD&&h.z<max(60.,uCam.z)) return tableC(h.xz)*mix(1.,flag,.85); }
  return uGround*(d.z<-1e-3?flag:.05);
}
float boxl(vec2 p,vec2 c,vec2 s,float e){ vec2 q=abs(p-c)-s; return smoothstep(e,-e,max(q.x,q.y)); }
/* 棚灯：左侧大柔光箱、右侧窄条灯、顶灯 */
float env(vec3 d){
  float v=0.;
  if(d.x<-.02){ vec2 p=vec2(d.z,d.y)/-d.x; v+=1.5*boxl(p,vec2(.55,.25),vec2(.42,.85),.10)*(1.-.35*smoothstep(-.6,1.1,p.y)); }
  if(d.x>.02){ vec2 p=vec2(d.z,d.y)/d.x; v+=.95*boxl(p,vec2(.35,.15),vec2(.13,.95),.07); }
  if(d.y>.02){ vec2 p=d.xz/d.y; v+=.9*boxl(p,vec2(-.2,-1.1),vec2(1.3,.55),.35); }
  return v;
}
float vig(){ vec2 q=gl_FragCoord.xy/uVig.xy-vec2(.5,.58); return 1.-uVig.z*smoothstep(.22,.86,length(q*vec2(1.,.92))); }
vec4 outc(vec3 c,float a){ c=max(c,0.); c=c/(1.+max(max(c.r,max(c.g,c.b))-1.,0.)*.6); return vec4(pow(c,vec3(1./2.2))*a*vig(),a); }
`;
  const GLASSU = `
uniform vec2 uPos; uniform sampler2D uProf,uLiq; uniform sampler3D uNoise;
uniform float uH,uYb,uLevel,uRmax,uAgit,uSwirl,uFill; uniform vec2 uTilt; uniform vec4 uRip; uniform vec4 uRibs;
float Rin(float y){ return y<uYb?0.:texture(uProf,vec2(y/uH*(255./256.)+.5/256.,.5)).r; }
float Rout(float y){ return texture(uProf,vec2(clamp(y/uH,0.,1.)*(255./256.)+.5/256.,.5)).g; }
float dRout(float y){ return texture(uProf,vec2(clamp(y/uH,0.,1.)*(255./256.)+.5/256.,.5)).b; }
float surfY(vec2 q){ float r=length(q-uRip.xy); return uLevel+dot(uTilt,q)+uRip.z*sin(r*4.6-uRip.w)*exp(-r*1.4); }
`;
  const VS_QUAD = `#version 300 es
in vec2 aP; out vec2 vP; void main(){ vP=aP; gl_Position=vec4(aP,0.,1.); }`;
  const FS_BG = COMMON + `in vec2 vP; out vec4 o; uniform vec4 uLens; // aspect/f, 1/f, shift
void main(){ vec3 d=normalize(vec3((vP.x-uLens.z)*uLens.x,(vP.y-uLens.w)*uLens.y,-1.)); gFlag=1.; vec3 c=scene(uCam,d);
  float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5; o=outc(c,1.); o.rgb+=g*.006*uVig.w; }`;

  const VS_GLASS = `#version 300 es
precision highp float; in vec3 aP; in vec3 aN; uniform mat4 uVP; uniform vec2 uPos; uniform vec4 uRibs; out vec3 vW,vN;
void main(){ vec3 n=aN; vW=aP; vN=n; gl_Position=uVP*vec4(aP+vec3(uPos.x,0.,uPos.y),1.); }`;

  const VOLUME = `
float lu(vec3 q,out float h){
  float sy=surfY(q.xz), y=q.y; h=max(.02,sy-uYb);
  if(uAgit>.01){ vec3 w=q*vec3(.085,.05,.085)+vec3(uTime*.02,-uTime*.045,uTime*.013);
    float ang=uSwirl*(1.6-length(q.xz)*.18); w.xz=mat2(cos(ang),-sin(ang),sin(ang),cos(ang))*w.xz;
    float n=texture(uNoise,w).r-.5, n2=texture(uNoise,w*2.7+.31).r-.5; y+=(n*1.7+n2*.8)*min(uAgit,1.)*h*.95; }
  return clamp((y-uYb)/h,0.,1.)*(63./64.)+.5/64.;
}
void layer(vec3 q,out vec4 s,out vec3 a){ float h,u=lu(q,h); s=texture(uLiq,vec2(u,.125)); a=texture(uLiq,vec2(u,.375)).rgb; }
/* 一段光路的平均光学量：跨了好几层就用累积表相减，不会漏掉薄层 */
void span(vec3 q,float dy,out vec4 s,out vec3 a){
  float h,u=lu(q,h),w=abs(dy)/h*.5; s=texture(uLiq,vec2(u,.125)); a=texture(uLiq,vec2(u,.375)).rgb;
  float k=smoothstep(.6,1.5,w*63.); if(k<=0.) return;
  float u0=clamp(u-w,.5/64.,63.5/64.),u1=clamp(u+w,.5/64.,63.5/64.),n=max((u1-u0)*64.,1e-3);
  vec4 S=(texture(uLiq,vec2(u1,.625))-texture(uLiq,vec2(u0,.625)))/n; vec3 A=(texture(uLiq,vec2(u1,.875)).rgb-texture(uLiq,vec2(u0,.875)).rgb)/n;
  s=mix(s,max(S,0.),k); if(S.a>.004) a=mix(a,clamp(A/S.a,0.,1.5),k);
}
vec3 volume(vec3 p,vec3 d,float n,vec3 nrm,float qual){ gFlag=mix(.84,uYb>4.?.40:.10,smoothstep(1.36,1.49,n));
  float st=uRmax*2.3/12., t=.03, tp=0.; vec3 q;
  for(int i=0;i<12;i++){ t+=st; q=p+d*t; if(q.y<0.||q.y>uH||length(q.xz)>Rout(q.y)) break; tp=t; }
  float a=tp,b=t; for(int i=0;i<7;i++){ float m=(a+b)*.5; q=p+d*m; if(q.y<0.||q.y>uH||length(q.xz)>Rout(q.y)) b=m; else a=m; }
  t=a; q=p+d*t;
  vec3 T=vec3(1.),C=vec3(0.); float lit=.62+.30*max(0.,dot(nrm,normalize(vec3(-.6,.5,.62))))+.16;
  float r=max(length(q.xz),.01), dr=dRout(q.y);
  vec3 ne=normalize(vec3(q.x/r,-dr,q.z/r)); ne=normalize(mix(ne,vec3(0.,-1.,0.),smoothstep(.45,.0,q.y)));
  if(uFill>.5){ /* 先求出光线真正泡在酒里的那一段，再均分 */
    float a0=p.y>uLevel-.02?0.:max(0.,Rout(p.y)-Rin(p.y))/max(.3,-dot(d,nrm)), b0=t-(q.y>uYb?max(0.,Rout(q.y)-Rin(max(q.y,uYb+.8)))/max(.3,dot(d,ne))*smoothstep(uYb,uYb+.5,q.y):0.);
    if(d.y<-1e-3) b0=min(b0,(uYb-p.y)/d.y); else if(d.y>1e-3){ float up=(uLevel-p.y)/d.y; if(up<b0) b0=mix(up,b0,.5); a0=max(a0,(uYb-p.y)/d.y); }
    float dt=(b0-a0)/7.;
    if(dt>1e-4) for(int i=0;i<7;i++){ vec3 s=p+d*(a0+(float(i)+.5)*dt);
      vec4 k; vec3 al; span(s,d.y*dt,k,al); float hh=clamp((s.y-uYb)/max(.5,uLevel-uYb),0.,1.); float z=texture(uNoise,s*vec3(.075,.030,.075)+vec3(.1,0.,.3)).r*.6+texture(uNoise,s*vec3(.19,.07,.19)+.4).r*.4; k*=mix(1.9,.80,hh)*(1.+1.9*(z-.5)); vec3 e=k.rgb+k.a; vec3 tr=exp(-e*dt); C+=T*al*lit*(k.a/max(e,vec3(1e-3)))*(1.-tr); T*=tr; } }
  vec3 w=q+vec3(uPos.x,0.,uPos.y);
  vec3 od=refract(d,-ne,n); float k=1.;
  if(dot(od,od)<.01){ float cs=dot(d,ne); k=mix(1.,.86,smoothstep(0.,.30,n*n*(1.-cs*cs)-1.)); od=reflect(d,-ne); if(od.z>-.25) od=normalize(vec3(od.x,od.y,-max(.25,abs(od.z)))); } // 全反射后仍朝背景看，马天尼杯心不会出现灰斑
  vec3 bg=scene(w,od);
  return C+T*(bg*k+env(od)*.10);
}`;
  const FS_GLASS = COMMON + GLASSU + VOLUME + `
in vec3 vW,vN; out vec4 o; uniform float uBack,uFoot;
void main(){
  vec3 wp=vW+vec3(uPos.x,0.,uPos.y), rd=normalize(wp-uCam), n=normalize(vN);
  float ang=atan(vW.x,vW.z);
  if(uRibs.x>0.){ float m=smoothstep(uRibs.z,uRibs.z+.5,vW.y)*smoothstep(uRibs.w,uRibs.w-.5,vW.y);
    float s=sin(ang*uRibs.x)*uRibs.y*m; vec3 tg=vec3(cos(ang),0.,-sin(ang)); n=normalize(n+tg*s*1.6); }
  if(uBack>.5&&uBack<1.5) n=-n;
  float nv=clamp(-dot(rd,n),0.,1.), fr=.04+.96*pow(1.-nv,5.);
  float top=surfY(vW.xz); bool wet=uFill>.5&&vW.y<top&&vW.y>uYb+.02; bool solid=vW.y<uYb+.02;
  vec3 rf=reflect(rd,n); float e=env(rf);
  if(uBack>.5&&uBack<1.5){ if(wet||solid) discard;
    float ed=pow(1.-nv,3.); vec3 c=scene(wp,refract(rd,n,.8))*.93; o=outc(c,clamp(pow(1.-nv,5.)*.7,0.,.6)); return; }
  if(uBack>2.5){ float s=abs(sin(ang)); vec3 c=uGround*mix(.40,.97,smoothstep(-.35,.55,n.y))*(1.-.35*s*s); float hi=pow(clamp(dot(n,normalize(vec3(-.45,.8,.35))),0.,1.),10.)*.6+e*.25; o=outc(c+hi,.80); return; }
  if(uBack>1.5&&(wet||solid)){ float sp=wet?e*(fr*1.1+.075):0.; o=vec4(vec3(clamp(sp,0.,1.)),0.); return; }
  if(wet||solid){
    float ix=solid?1.5:1.345; if(uYb>4.) ix=mix(1.5,1.345,smoothstep(uYb-.45,uYb+.30,vW.y)); vec3 ri=refract(rd,n,1./ix);
    vec3 c=volume(vW,ri,ix,n,1.);
    if(solid){ c*=vec3(.955,.975,.965); }
    if(solid&&uYb>4.&&vW.y<uYb-.6){ float q=length(vW.xz); gFlag=.035;
      if(vW.y<.75&&q>.40){ /* 薄薄一片玻璃：看得穿，只有外沿一圈深线，靠近杯脚的地方映着棚里的黑板 */
        float u=q/uFoot; gFlag=1.; c=scene(wp-vec3(0.,wp.y,0.)+vec3(0.,.02,0.),vec3(0.,-1.,-.01))*.985; vec2 dr=vec2(sin(ang),cos(ang));
        float w1=texture(uNoise,vec3(dr*.33,u*.55+uH*.1)).r, w2=texture(uNoise,vec3(dr*.8,u*1.3+.4)).r, f=w1*.65+w2*.35;
        float in1=smoothstep(.16,.24,u)*smoothstep(.60,.34,u), in2=smoothstep(.62,.70,u)*smoothstep(.90,.80,u);
        c*=1.-in1*(.20+.62*smoothstep(.47,.60,f)); c*=1.-in2*(.05+.34*smoothstep(.50,.64,w1)); c+=.12*in1*smoothstep(.45,.30,f);
        float ew=.035+.02*w1; c*=1.-.80*smoothstep(1.-ew-.045,1.-ew,u)*(.62+.38*abs(dr.x)); c=mix(c,vec3(1.),.75*smoothstep(1.-ew*.5,1.,u));
        o=outc(c+e*.08,1.); return; }
      float x=clamp(1.-nv,0.,1.), sg=dot(n,vec3(1.,0.,0.)), y=texture(uNoise,vec3(sg*.4,vW.y*.05,.2)).r; c=vec3(.95,.96,.965)*(1.-(.62+.25*y)*smoothstep(.20,.50,x)*smoothstep(1.,.74,x))*(1.-.60*smoothstep(.84,1.,x)); c*=1.-.34*smoothstep(.10,.0,abs(sg+.18+.05*(y-.5)))*smoothstep(.3,.7,y); o=outc(c+e*.12,1.); return; }
    if(solid&&uYb<4.){ float ed=1.-nv; c=mix(c,uGround*vec3(.955,.975,.965)*mix(.90,.30,pow(ed,2.2)),smoothstep(.46,.26,vW.y)); c*=1.-.45*smoothstep(.13,.02,vW.y); }
    float ln=smoothstep(.10,.0,abs(vW.y-top))*(wet?1.:0.); c*=1.-.16*ln;
    c*=1.-.30*pow(1.-nv,4.);
    if(solid) c+=e*(fr*1.15+.035);
    float a=1.; if(wet) a=smoothstep(0.,fwidth(vW.y)*1.5+.001,top-vW.y);
    o=outc(c,a); return; }
  if(uBack<.5) discard;
  /* 空杯壁：越靠边越厚，折射越强 */
  float ed=1.-nv; vec3 c=scene(wp,normalize(rd-n*ed*ed*1.5));
  c*=1.-.35*pow(ed,4.);
  c*=1.-.86*smoothstep(.55,.86,ed); float a=clamp(pow(ed,2.5)*1.25+.02,0.,.97); float sp=e*(fr+.05);
  vec4 b=outc(c,a); o=b+vec4(vec3(clamp(sp,0.,1.)),0.)*(1.-.4*a);
}`;
  const VS_SURF = `#version 300 es
precision highp float; precision highp sampler3D; in vec3 aP; uniform mat4 uVP; ` + GLASSU + ` out vec3 vW; out float vR;
void main(){ float R=Rin(uLevel)-.015; vec2 q=aP.xz*R; float y=surfY(q); vW=vec3(q.x,y,q.y); vR=length(aP.xz); gl_Position=uVP*vec4(vW+vec3(uPos.x,0.,uPos.y),1.); }`;
  const FS_SURF = COMMON + GLASSU + VOLUME + `
in vec3 vW; in float vR; out vec4 o;
void main(){
  vec3 wp=vW+vec3(uPos.x,0.,uPos.y), rd=normalize(wp-uCam); float e=.05;
  float h0=surfY(vW.xz); vec3 n=normalize(vec3(h0-surfY(vW.xz+vec2(e,0.)),e,h0-surfY(vW.xz+vec2(0.,e))));
  float men=smoothstep(.90,1.,vR); n=normalize(n-vec3(vW.x,0.,vW.z)/max(.1,length(vW.xz))*men*.55);
  float nv=clamp(-dot(rd,n),0.,1.), fr=.02+.98*pow(1.-nv,5.);
  vec4 k; vec3 al; layer(vW-vec3(0.,.02,0.),k,al);
  vec3 c=volume(vW-vec3(0.,.01,0.),refract(rd,n,1./1.345),1.345,vec3(0.,1.,0.),1.);
  float foam=smoothstep(2.2,4.2,k.a);
  if(foam>.01){ float b=texture(uNoise,vec3(vW.xz*.32,.2)).r*.6+texture(uNoise,vec3(vW.xz*.9,.6)).r*.4; vec3 f=al*(.80+.34*b)*(1.-.18*men); c=mix(c,f,foam); fr*=1.-.85*foam; }
  c+=env(reflect(rd,n))*(fr*.55+.02)*(1.-.8*foam); c=mix(c,c*1.12+.03,men*.40);
  o=outc(c,smoothstep(1.004,.985,vR));
}`;
  /* 冰 */
  const VS_ICE = `#version 300 es
precision highp float; precision highp sampler3D; in vec3 aP; in vec3 aN; uniform mat4 uVP; uniform mat3 uRot; uniform vec3 uC; uniform float uS; uniform float uUnder; ` + GLASSU + `
out vec3 vW,vN,vL;
void main(){ vec3 p=uRot*(aP*uS)+uC; vN=uRot*aN; vL=aP;
  if(p.y<uH+.2){ p.y=max(p.y,uYb+.04); float m=max(.05,Rin(min(p.y,uH-.02))-.07),l=length(p.xz); if(l>m) p.xz*=m/l; } // 尖角贴着杯壁，不会戳出去
  if(uUnder>.5){ float R=max(.1,Rin(p.y)); float x=clamp(p.x/R,-1.,1.); p.x=R*(x*1.30-.30*x*x*x); }
  vW=p; gl_Position=uVP*vec4(p+vec3(uPos.x,0.,uPos.y),1.); }`;
  const ABS = `
vec3 frontT(vec3 p,vec3 rd,out vec3 C){ /* 从物体往镜头方向，穿过前面那段酒 */
  float R=Rin(p.y); vec2 d=-rd.xz; float b=dot(p.xz,d),c=dot(p.xz,p.xz)-R*R,a=dot(d,d); float t=(-b+sqrt(max(0.,b*b-a*c)))/a;
  vec4 k; vec3 al; layer(p-rd*t*.5,k,al); vec3 e=k.rgb+k.a, T=exp(-e*t); C=al*.95*(k.a/max(e,vec3(1e-3)))*(1.-T); return T; }`;
  const FS_ICE = COMMON + GLASSU + VOLUME + ABS + `
in vec3 vW,vN,vL; out vec4 o; uniform float uUnder,uSeed,uA; uniform float uS; uniform mat3 uRot;
float mid2(vec3 q){ q=abs(q); return max(min(q.x,q.y),min(max(q.x,q.y),q.z)); } // 第二大的分量：越接近 1 越靠近棱
void main(){
  float top=surfY(vW.xz); float inR=step(length(vW.xz),Rin(vW.y)+.3);
  if(uUnder>.5){ if(vW.y>top||uFill<.5) discard; } else if(uFill>.5&&vW.y<top&&inR>.5) discard;
  vec3 wp=vW+vec3(uPos.x,0.,uPos.y), rd=normalize(wp-uCam), n=normalize(vN);
  vec3 ns=texture(uNoise,vL*.23+uSeed).rgb-.5; n=normalize(n+ns*.22);
  float nv=clamp(-dot(rd,n),0.,1.), fr=.03+.97*pow(1.-nv,4.);
  float cr=texture(uNoise,vL*.42+uSeed*1.7).r, core=smoothstep(1.05,.1,length(vL))*smoothstep(.42,.72,cr);
  float ridge=smoothstep(.80,.97,mid2(vL));
  if(uUnder>1.5){ vec4 k; vec3 al; layer(vW+rd*uS*nv,k,al); float ch=uS*1.0*nv*(.75+.5*cr); vec3 g=exp(min(k.rgb*ch,vec3(1.5,1.8,2.3)))-1.; g*=exp(-k.a*3.5); o=vec4(g,0.); return; }
  /* 折进去，走到背面，再折出来 */
  vec3 r1=refract(rd,n,uUnder>.5?1./1.10:1./1.31), rl=r1*uRot; vec3 tt=(sign(rl)-vL)/(rl+sign(rl)*1e-4); float t=max(0.,min(tt.x,min(tt.y,tt.z))); vec3 q=vL+rl*t, aq=abs(q);
  float back=smoothstep(.78,.96,mid2(q)); vec3 fn=aq.x>aq.y&&aq.x>aq.z?vec3(sign(q.x),0.,0.):aq.y>aq.z?vec3(0.,sign(q.y),0.):vec3(0.,0.,sign(q.z)); fn=uRot*fn;
  float ck=texture(uNoise,mix(vL,q,.55)*.62+uSeed*2.3).r, vein=smoothstep(.030,.0,abs(ck-.5))*smoothstep(.40,.62,cr), frost=smoothstep(.50,.80,texture(uNoise,mix(vL,q,.4)*vec3(.9,.35,.9)+uSeed).r);
  if(uUnder>.5){
    vec3 C; vec3 T=frontT(vW,rd,C); float e=env(reflect(rd,n));
    vec3 c=vec3(.62+.25*n.y+.35*cr+.25*ridge-.18*back)*T+C; float a=clamp(.05+.55*pow(1.-nv,2.4)+.40*core+.26*ridge+.16*back+.20*vein,0.,.78)*clamp(dot(T,vec3(.55))+.16,0.,1.);
    o=outc(c+(T*.7+.3)*e*.30*(1.-nv*.6),a*uA); return; }
  gFlag=.62; vec3 n2=normalize(-fn+ns*.30); vec3 r2=refract(r1,n2,1.31); float tir=0.; if(dot(r2,r2)<.01){ r2=reflect(r1,n2); tir=1.; } if(r2.z>-.25) r2=normalize(vec3(r2.xy,-max(.25,abs(r2.z))));
  vec3 c=scene(wp+r1*uS*t,r2)*vec3(.90,.925,.945); c*=mix(1.,.90+.10*r2.y,tir);
  c*=.80+.20*smoothstep(-.7,.9,dot(n,normalize(vec3(-.5,.75,.4))));
  c*=1.-.34*back; c*=1.-.30*smoothstep(.66,.90,mid2(vL))*(1.-ridge); c=mix(c,vec3(.97,.98,.99),ridge*.62); c=mix(c,vec3(.95,.965,.98),clamp(core*.38+frost*.22,0.,.6)); c*=1.-.30*vein;
  c+=env(reflect(rd,n))*(fr*.8+.05);
  o=outc(c,uA);
}`;
  /* 装饰、樱桃、吧勺等不透明物体 */
  const VS_OBJ = `#version 300 es
precision highp float; precision highp sampler3D; in vec3 aP; in vec3 aN; in vec2 aT; uniform mat4 uVP,uM; uniform float uUnder; ` + GLASSU + `
out vec3 vW,vN; out vec2 vT;
void main(){ vec4 p=uM*vec4(aP,1.); vN=mat3(uM)*aN; vT=aT;
  if(uUnder>.5){ float R=max(.1,Rin(p.y)); float x=p.x/R; if(abs(x)<1.) p.x=R*(x*1.30-.30*x*x*x); }
  vW=p.xyz; gl_Position=uVP*vec4(p.xyz+vec3(uPos.x,0.,uPos.y),1.); }`;
  const FS_OBJ = COMMON + GLASSU + VOLUME + ABS + `
in vec3 vW,vN; in vec2 vT; out vec4 o; uniform float uUnder,uUseTex,uSpec,uMetal,uTrans,uA,uVial; uniform vec3 uCol,uPith,uAxisY; uniform sampler2D uTex;
void main(){
  float top=surfY(vW.xz); bool in_=uFill>.5&&vW.y<top&&vW.y>uYb&&length(vW.xz)<Rin(vW.y);
  if(uUnder>.5){ if(!in_) discard; } else if(in_) discard;
  vec4 t=uUseTex>.5?texture(uTex,vT):vec4(1.); float cov=clamp((t.a-.5)/max(fwidth(t.a),1e-3)+.5,0.,1.); if(uUseTex>.5?cov<.35:false) discard; if(uUseTex<.5) cov=1.; vec3 al=pow(t.rgb/max(t.a,.01),vec3(2.2))*uCol; if(uPith.x>0.&&!gl_FrontFacing) al=uPith;
  vec3 wp=vW+vec3(uPos.x,0.,uPos.y), rd=normalize(wp-uCam), n=normalize(vN); if(dot(rd,n)>0.) n=-n;
  float nv=clamp(-dot(rd,n),0.,1.); vec3 L=normalize(vec3(-.6,.62,.5));
  if(uVial>.5){ /* 玻璃瓶：uTrans = 多透，uSpec = 多浑（果汁、奶） */
    float x=1.-nv; gFlag=.05; vec3 bg=scene(wp,refract(rd,n,.74)); float ax=clamp(dot(n,normalize(cross(rd,uAxisY))),-1.,1.); vec3 sg=-log(clamp(al,.003,.999)); float th=.30+.95*sqrt(nv);
    vec3 c=bg*exp(-sg*th*uTrans); c=mix(c,al*(.52+.48*(.5+.5*dot(n,L)))*1.05,uSpec*smoothstep(.02,.35,nv)); c*=.86+.22*smoothstep(-.9,.5,-ax); vec3 wall=uGround*mix(vec3(.93,.96,.95),vec3(.16,.20,.19),smoothstep(.80,.93,abs(ax))); c=mix(c,wall,smoothstep(.84,.90,abs(ax))); c*=1.-.35*smoothstep(.70,.86,abs(ax))*smoothstep(.95,.86,abs(ax));
    c=mix(c,vec3(1.),.72*boxl(vec2(ax,0.),vec2(-.56,0.),vec2(.075,1.),.03)); c=mix(c,vec3(1.),.34*boxl(vec2(ax,0.),vec2(.66,0.),vec2(.022,1.),.02)); o=outc(c,1.); return; }
  float df=.5+.5*dot(n,L); vec3 c=al*(.36+.78*df*df)+al*uDiscC*uTrans*(.35+.3*max(0.,-n.z+.4));
  vec3 rf=reflect(rd,n); float e=env(rf);
  if(uMetal>.5){ vec3 b=scene(wp+rf*.5,normalize(vec3(rf.x*.7,rf.y*.6,-abs(rf.z)-.2))); c=al*(mix(b,vec3(.5),.35)*(.35+.75*smoothstep(-.7,.8,rf.y+rf.x*-.3))+e*.75); c*=.55+.45*pow(nv,.5); }
  else c+=e*uSpec*(.05+.6*pow(1.-nv,4.));
  if(uUnder>.5){ vec3 C; vec3 T=frontT(vW,rd,C); c=c*T+C; }
  o=outc(c,uA*cov);
}`;
  /* 倒下来的酒柱 */
  const VS_STREAM = `#version 300 es
precision highp float; in vec2 aP; uniform mat4 uVP; uniform vec3 uS,uE; uniform vec2 uCut; uniform float uR,uTime,uV; out vec3 vW,vN; out float vK;
vec3 path(float k){ float t=k; vec3 p=mix(uS,uE,vec3(0.)); p.xz=mix(uS.xz,uE.xz,1.-pow(max(1.-t,0.),uV)); p.y=mix(uS.y,uE.y,t*t*.75+t*.25); return p; }
void main(){ float k=mix(uCut.x,uCut.y,aP.y); vec3 c=path(k), dn=normalize(path(min(1.02,k+.02))-path(k-.02));
  float r=uR*(1.-.42*k)*(1.+.13*sin(k*22.-uTime*31.)+.07*sin(k*47.-uTime*53.)); r*=smoothstep(0.,.06,aP.y+.02)*mix(1.,smoothstep(1.,.93,aP.y),step(uCut.y,.985));
  vec3 s=normalize(cross(dn,vec3(0.,0.,1.))), u=cross(s,dn); float a=aP.x*6.2831853; vN=s*cos(a)+u*sin(a); vW=c+vN*r; vK=k; gl_Position=uVP*vec4(vW,1.); }`;
  const FS_STREAM = COMMON + `in vec3 vW,vN; in float vK; out vec4 o; uniform float uR; uniform vec4 uSig; uniform vec3 uAlb;
void main(){ vec3 rd=normalize(vW-uCam),n=normalize(vN); float nv=clamp(-dot(rd,n),0.,1.);
  vec3 r1=refract(rd,n,1./1.34); vec3 n2=normalize(vec3(-n.x,n.y*.2,n.z)); vec3 r2=refract(r1,n2,1.34); if(dot(r2,r2)<.01) r2=reflect(rd,n);
  float len=uR*2.*nv+.12; vec3 e=(uSig.rgb+uSig.a*1.2)*2.6; vec3 T=exp(-e*len*2.2); gFlag=.10; float tint=clamp((1.-min(T.r,min(T.g,T.b)))*1.6+uSig.a,0.,1.); vec3 c=mix(scene(vW,r2),uGround*.96,tint*.9)*T+uAlb*.92*(uSig.a/max(uSig.rgb+uSig.a,vec3(1e-3)))*(1.-T);
  float tw=.5+.5*sin(vK*34.-uTime*24.+n.x*2.6+sin(vK*13.-uTime*9.)*1.7); c*=1.-(1.-tint)*(.12+.50*tw*tw*tw)*(.35+.65*nv); c*=1.-.22*pow(1.-nv,3.); c+=env(reflect(rd,n))*(.10+.5*pow(1.-nv,4.)); o=outc(c,smoothstep(.0,.25,nv)); }`;
  /* 气泡与水花：点精灵 */
  const VS_PT = `#version 300 es
precision highp float; in vec4 aP; in vec2 aS; uniform mat4 uVP; uniform float uPx; out float vA; out float vK; void main(){ gl_Position=uVP*vec4(aP.xyz,1.); gl_PointSize=max(1.5,aS.x*uPx/gl_Position.w); vA=aP.w; vK=aS.y; }`;
  const FS_PT = COMMON + `in float vA,vK; out vec4 o; uniform vec3 uCol; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=length(p); if(r>1.) discard;
  if(vK<.5){ float ring=smoothstep(.55,.95,r)*smoothstep(1.,.92,r); float hi=smoothstep(.38,.05,length(p-vec2(-.35,-.4))); float a=(ring*.55+hi*.9+.06)*vA; o=vec4(vec3(1.)*a,a*.8); }
  else { float hi=smoothstep(.4,.05,length(p-vec2(-.3,-.35))); vec3 c=mix(uCol,vec3(1.),hi*.85)*(1.-.35*r*r); float a=vA*smoothstep(1.,.8,r); o=outc(c,a); } }`;
  /* 盐边 */
  const VS_RIM = `#version 300 es
precision highp float; in vec3 aP; in vec3 aN; uniform mat4 uVP; uniform vec2 uPos; out vec3 vW,vN; void main(){ vW=aP; vN=aN; gl_Position=uVP*vec4(aP+vec3(uPos.x,0.,uPos.y),1.); }`;
  const FS_RIM = COMMON + `in vec3 vW,vN; out vec4 o; uniform vec2 uPos,uArc; uniform vec3 uCol; uniform sampler3D uNoise;
float h3(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
void main(){ float a=atan(vW.x,vW.z)/6.2831853+.5; a=fract(a-uArc.x); float dn=smoothstep(uArc.y,uArc.y-.09,a)*smoothstep(0.,.05,a)*smoothstep(-1.,-.25,vN.y); vec3 L=normalize(vec3(-.5,.75,.45)); float hit=0.; vec3 col=vec3(0.);
  for(int i=0;i<3;i++){ float k=float(i); vec3 q=mat3(.80,.36,-.48,-.60,.48,-.64,0.,.80,.60)*vW*(9.+3.5*k)+k*17.3, c=floor(q), j=vec3(h3(c),h3(c+7.3),h3(c+3.1))-.5, f=fract(q)-.5-j*.45; float r=.40+.24*h3(c+1.9), l=length(f)/r;
    if(l<1.&&h3(c+5.7)<.62*dn){ vec3 n=normalize(mix(normalize(vN),f/max(length(f),.01),.6)); col=uCol*(.80+.26*dot(n,L))+.35*step(.94,h3(c+8.8))*step(.9,uCol.g); hit=1.; break; } }
  if(hit<.5) discard; o=outc(col,1.); }`;
  /* 后排杯子的虚焦：高斯模糊，横竖各一遍；uGain 顺带把远处的杯子冲淡 */
  const FS_BLUR = `#version 300 es
precision highp float; in vec2 vP; out vec4 o; uniform sampler2D uImg; uniform vec2 uStep; uniform float uGain,uTaps;
void main(){ vec2 p=vP*.5+.5; vec4 s=vec4(0.); float w=0.; int N=int(uTaps+.5); for(int i=-N;i<=N;i++){ float k=float(i)/max(uTaps,1.)*2.4,g=exp(-.5*k*k); s+=textureLod(uImg,p+uStep*float(i),0.)*g; w+=g; } o=s/w*uGain; }`;
  /* 立体格子柜。整面柜子只画一个矩形：每个像素往格子里射一条光线，算它落在哪面板上，所以透视是真的，开销却固定。
     坐标都是画布像素，原点在左上角，y 向下；进到格子里再换成 y 向上。 */
  const FS_WALL = `#version 300 es
precision highp float; out vec4 o;
uniform vec2 uRes,uN; uniform vec4 uOrg,uGeo,uEye,uOut,uTwo; uniform vec2 uMe; uniform vec3 uTwoC; uniform sampler2D uLab,uCells; vec4 gT;
const vec3 PAPER=vec3(.9658,.9658,.9574), TINT=vec3(1.,.992,.975);
float ao(float d,float k){ return 1.-.42*exp(-d*k)-.10*exp(-d*k*.22); }
/* 格子里面某一点的颜色；e 返回离棱边有几个像素 */
vec3 inside(vec2 p,vec2 v,vec4 a,vec4 b,float ow,float oh,float D,out float e){ vec3 c;
    float sx=v.x>0.?(ow-p.x)/max(v.x,1e-5):p.x/max(-v.x,1e-5), sy=v.y>0.?(oh-p.y)/max(v.y,1e-5):p.y/max(-v.y,1e-5), t=min(D,min(sx,sy)); { float m1=min(sx,sy); e=min(abs(m1-D)*(sx<sy?abs(v.x):abs(v.y)),m1<D?abs(sx-sy)*min(abs(v.x),abs(v.y)):9.); } vec3 h=vec3(p+v*t,t);
    vec3 m=vec3(min(h.x,ow-h.x),min(h.y,oh-h.y),D-h.z)/ow, B=vec3(ow,oh,D)/ow; float z=h.z/D, k;
    /* 灯在顶板靠前的位置，朝下打；另外从正面进来一点棚里的光 */
    vec3 L=vec3(ow*.5,oh*1.04,D*.30), ld=L-h; float r2=dot(ld,ld)/(ow*ow); vec3 ln=normalize(ld), nn; 
    if(t==D){ nn=vec3(0.,0.,-1.); k=.86*ao(m.x,9.)*ao(m.y,8.); }
    else if(sx<sy){ nn=vec3(v.x>0.?-1.:1.,0.,0.); k=.84*ao(m.z,8.)*ao(m.y,8.); }
    else if(v.y<0.){ nn=vec3(0.,1.,0.); k=.92*ao(m.z,9.)*ao(m.x,9.); }
    else { nn=vec3(0.,-1.,0.); k=.66*ao(m.z,7.)*ao(m.x,8.); }
    k*=mix(1.04,.90,z*z*.6+z*.4); float lam=max(0.,dot(nn,ln))/(.42+r2)*1.02; if(nn.y<-.5) lam=.10; float lit=a.x*(1.+.45*a.y);
    c=TINT*vec3(k)*mix(.70,.85,min(lit,1.))+vec3(1.,.962,.90)*lam*.46*lit;
    if(a.w>.01) for(int j=0;j<2;j++){ vec2 T=j==0?gT.xy:gT.zw; float R=T.y; if(R<=0.) continue; vec3 bc=j==0?b.rgb:uTwoC; vec2 w=vec2(h.x-ow*.5-T.x,(h.z-b.w));
      if(nn.y>.5){ float d2=dot(w,w)/(R*R), sh=.62*exp(-d2*1.05)+.20*exp(-d2*.24); vec2 g2=(w-vec2(R*.25,-R*1.15))/vec2(R*.95,R*1.25); float ca=smoothstep(1.,.0,length(g2)); c*=1.-sh*a.w; c=mix(c,c*(bc*1.5+.10)+bc*.05,ca*ca*.55*a.w*lit); }
      else if(nn.z<-.5){ vec2 g2=vec2(w.x/(R*1.7),(h.y)/(oh*.62)); c*=1.-.13*exp(-dot(g2,g2)*1.3)*a.w; } }
    return c;
}
void main(){
  vec2 s=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y), g=s-uOrg.xy, pit=uOrg.zw, all=pit*uN; float q=uEye.w, th=uGeo.x, rail=uGeo.y, D=uGeo.z;
  float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5; vec3 c;
  /* 柜子外面：白墙，加柜子投下的一点影子 */
  vec2 lo=vec2(-uOut.x,-uOut.y), hi=all+vec2(uOut.x,uOut.z); vec2 od=max(lo-g,g-hi); float sd=max(od.x,od.y);
  if(sd>0.){ vec2 e=max(vec2(0.),max(lo-g,g-hi)); float d=length(e-vec2(0.,0.))/q, side=smoothstep(lo.y,lo.y+90.*q,g.y); float dn=max(0.,g.y-hi.y)/q; float sh=.17*exp(-d/7.)*side+.10*exp(-d/26.)*side; sh+=.10*exp(-dn/9.)*step(.001,dn)*smoothstep(lo.x-6.*q,lo.x+8.*q,g.x)*smoothstep(hi.x+6.*q,hi.x-8.*q,g.x); c=PAPER*(1.-sh); o=vec4(pow(c,vec3(1./2.2))+n*.005,1.); return; }
  vec2 id=floor(g/pit); bool in_=id.x>=0.&&id.y>=0.&&id.x<uN.x&&id.y<uN.y; vec2 u=g-id*pit; float ow=pit.x-th, oh=pit.y-rail;
  vec2 p=vec2(u.x-th*.5,oh-u.y); // 格子里的坐标：左下角是原点，y 向上
  float e=in_?min(min(p.x,ow-p.x),min(p.y,oh-p.y)):-1e3; float open=clamp(e+.5,0.,1.);
  /* 正面的板：顶上受光，靠近洞口的棱有一道亮边 */
  vec3 f=vec3(.905)*TINT*(1.-.05*smoothstep(0.,all.y,g.y));
  if(in_&&p.y<0.){ float r=-p.y; f*=1.+.07*exp(-r/(1.1*q)); f*=1.-.10*smoothstep(rail-5.*q,rail,r); vec4 l=texture(uLab,vec2(g.x/all.x,(id.y+r/rail)/uN.y)); l.a*=uGeo.w; f=pow(mix(pow(f,vec3(1./2.2)),l.rgb/max(l.a,.001),l.a),vec3(2.2)); }
  else if(in_){ f*=1.-.05*smoothstep(th*.5,0.,min(u.x,pit.x-u.x)); }
  float eg=max(lo.x-g.x,g.x-hi.x); f*=1.-.14*smoothstep(-1.6*q,0.,eg); f*=1.+.06*smoothstep(1.8*q,0.,g.y-lo.y);
  c=f;
  if(open>0.){
    ivec2 ci=ivec2(id); vec4 a=texelFetch(uCells,ivec2(ci.x,ci.y*2),0), b=texelFetch(uCells,ivec2(ci.x,ci.y*2+1),0); // a=灯,亮起,半径,有没有东西  b=酒色,前后位置
    gT=id==uMe?uTwo:vec4(0.,a.z,0.,0.); vec2 ey=vec2(uEye.x-uOrg.x-id.x*pit.x-th*.5,oh-(uEye.y-uOrg.y-id.y*pit.y)); float ed; // 往里走一个像素，横竖偏多少
    c=inside(p,(p-ey)/uEye.z,a,b,ow,oh,D,ed); if(ed<1.2){ float x; vec2 w=vec2(.375,.125); vec3 z=vec3(0.); for(int i=0;i<4;i++){ vec2 q2=clamp(p+w,vec2(0.),vec2(ow,oh)); z+=min(inside(q2,(q2-ey)/uEye.z,a,b,ow,oh,D,x),1.2); w=vec2(-w.y,w.x); } c=z*.25; }
    c=mix(f,c,open);
  }
  c=c/(1.+max(max(c.r,max(c.g,c.b))-1.,0.)*.6); o=vec4(pow(max(c,0.),vec3(1./2.2))+n*.007,1.);
}`;
  /* 格子里的杯子、瓶子：贴图摆在格子中间那个平面上；uFade>0 是层板上的倒影 */
  const VS_TILE = `#version 300 es
in vec2 aP; uniform vec4 uRect; out vec2 vT; void main(){ vec2 k=aP*.5+.5; vT=k; gl_Position=vec4(mix(uRect.xy,uRect.zw,k),0.,1.); }`;
  const FS_TILE = `#version 300 es
precision highp float; in vec2 vT; out vec4 o; uniform sampler2D uImg; uniform vec3 uGain;
void main(){ vec4 c=texture(uImg,vT); if(uGain.z>0.) c*=uGain.z*smoothstep(.34,.0,vT.y); float l=dot(c.rgb,vec3(.3,.59,.11)); c.rgb=mix(vec3(l),c.rgb,mix(.78,1.,uGain.x))*mix(.84,1.,uGain.x); o=c*uGain.y; }`;
  /* ---------- 真瓶 ----------
     瓶身：光线从正面进去，走到背面再出来，按穿过多少玻璃、多少酒来变色；能透过酒看到背面的酒标。
     uBt = 总高、瓶底玻璃多厚、瓶壁多厚、最宽半径；uSec = 截面形状；uLv = 液面（法线和高度） */
  const VS_BOT = `#version 300 es
precision highp float; in vec3 aP; in vec3 aN; uniform mat4 uVP,uM; out vec3 vO,vNO; void main(){ vO=aP; vNO=aN; gl_Position=uVP*uM*vec4(aP,1.); }`;
  const FS_BOT = COMMON + `
in vec3 vO,vNO; out vec4 o; uniform mat4 uM; uniform vec3 uEyeO,uSg,uAb; uniform float uScl,uFk,uFr,uIn; uniform vec4 uBt,uSec,uLv,uSl,uBk[4]; uniform vec3 uBkC[4]; uniform sampler2D uProf; uniform sampler3D uNoise;
/* 同一个影棚，只是台面和背景接得更顺：瓶子又高又圆，接缝会被折射成一块黑斑 */
vec3 sceneB(vec3 o,vec3 d){
  float side=length(vec2(d.x+uAx*d.z,max(d.y,0.)*.6))/max(.02,-d.z), flag=mix(1.,gFlag,smoothstep(.50,1.35,side)); vec3 bk=uGround*mix(1.,flag,.90);
  if(d.y>=-1e-4) return bk; float t=-o.y/d.y; vec3 h=o+d*t; if(t<=0.||h.z>max(60.,uCam.z)) return bk;
  return mix(tableC(h.xz)*mix(1.,flag,.90),bk,smoothstep(.45,1.,-h.z/uD)); }
vec4 pr(float y){ float f=clamp(y/uBt.x,0.,1.)*511.; int i=int(min(f,510.)); return mix(texelFetch(uProf,ivec2(i,0),0),texelFetch(uProf,ivec2(i+1,0),0),f-float(i)); }
float secR(vec2 d,vec4 r){
  float re=1./max(1e-4,length(d/max(r.xy,vec2(.005)))),rs=re; if(uSec.x<.5&&abs(r.w)<1e-4) return re;
  if(uSec.x>1.5){ vec2 u=d/max(r.xy,vec2(.005)); float a=3.14159265/uSec.y,rc=min(.98,uSec.z/max(r.x,.005)),f=abs(mod(atan(u.x,u.y)+uSec.w+a,2.*a)-a);
    if(tan(f)<=tan(a)*(1.-rc)) rs=re/cos(f); else { float q=(1.-rc)/cos(a),b=q*cos(a-f); rs=re*(b+sqrt(max(0.,b*b-q*q+rc*rc))); } }
  else if(uSec.x>.5){ vec2 a=abs(d); float rc=min(uSec.z,min(r.x,r.y)*.98); vec2 c=r.xy-rc,t=r.xy/max(a,vec2(1e-5)); if(t.x*a.y<=c.y) rs=t.x; else if(t.y*a.x<=c.x) rs=t.y; else { float b=dot(a,c); rs=b+sqrt(max(0.,b*b-dot(c,c)+rc*rc)); } }
  float R=mix(re,rs,r.z); if(abs(r.w)>1e-4) R*=1.+r.w*cos(uFk*atan(d.x,d.y)); return R; }
float sd(vec3 q){ float l=max(length(q.xz),1e-4); return l-secR(q.xz/l,pr(q.y)); }
bool inB(vec3 q){ return q.y>0.&&q.y<uBt.x&&sd(q)<0.; }
void cl(float f,float g,inout float a,inout float b){ if(abs(g)<1e-5){ if(f>0.) b=a-1.; return; } float s=-f/g; if(g>0.) b=min(b,s); else a=max(a,s); }
void main(){
  vec3 rd=normalize(vO-uEyeO),n=normalize(vNO); if(dot(rd,n)>0.) n=normalize(n-rd*dot(rd,n)*1.02); mat3 R=mat3(uM)/uScl; vec3 wd=R*rd,wn=R*n;
  float nv=clamp(-dot(rd,n),0.,1.),fr=.04+.96*pow(1.-nv,5.),ft=uBt.y,wl=uBt.z,rm=uBt.w; float hl=uLv.w-dot(uLv.xyz,vO); bool sol=vO.y<ft; float so=smoothstep(ft+.14,ft-.14,vO.y),wet=max(so,smoothstep(-.02,.02,hl));
  float ix=mix(mix(1.012,1.345,wet),1.45,so); vec3 d=refract(rd,n,1./ix); if(dot(d,d)<.01) d=rd;
  float st=rm*2.9/16.,t=.03,tp=.02; vec3 q; for(int i=0;i<16;i++){ t+=st; q=vO+d*t; if(!inB(q)) break; tp=t; }
  float a=tp,b=t; for(int i=0;i<7;i++){ float m=(a+b)*.5; if(inB(vO+d*m)) a=m; else b=m; } t=a; q=vO+d*t;
  vec2 e=vec2(.09,0.); vec3 ne=vec3(sd(q+e.xyy)-sd(q-e.xyy),sd(q+e.yxy)-sd(q-e.yxy),sd(q+e.yyx)-sd(q-e.yyx)); ne=normalize(ne+1e-5); if(q.y<.06) ne=vec3(0.,-1.,0.);
  float cb=max(.05,dot(d,ne)),mx=sqrt(max(.1,2.*rm*wl)),lf=min(wl/max(nv,.08),mx),lb=min(wl/cb,mx);
  /* 泡在酒里的那一段 */
  float s0=min(lf,t*.5),s1=max(s0,t-lb),w0=s0,w1=s1; cl(ft-vO.y,-d.y,w0,w1); cl(-hl,dot(uLv.xyz,d),w0,w1); float ll=max(0.,w1-w0);
  float g0=0.,g1=t; cl(vO.y-ft,d.y,g0,g1); float lg=min(lf+lb,t)+max(0.,g1-g0)*.42;
  float df=.5+.5*dot(wn,normalize(vec3(-.6,.62,.5))); vec3 T=exp(-uSg*lg),C=vec3(0.); vec3 ex=uSl.rgb+uSl.a,tr=exp(-ex*ll); C=T*uAb*(.50+.52*df)*(uSl.a/max(ex,vec3(1e-3)))*(1.-tr); T*=tr;
  float dk=clamp(1.-dot(T,vec3(.36)),0.,1.); gFlag=mix(.03,.16,dk);
  vec3 w=(uM*vec4(q,1.)).xyz,od=refract(d,-ne,ix); float k=1.; if(dot(od,od)<.01){ od=reflect(d,-ne); k=.80; }
  /* 有平面的瓶子：光在平面上全反射以后会再走一段、从另一面出去，看到的是亮背景，不是影棚两侧的挡板。多走的那一段里，只有真穿过酒的才吸光、发浑：瓶底的厚玻璃、酒面以上都不算；光碰到背面的酒标就停了，那里不算多走的一段；瓶底那一圈越往下吸得越少，不然深色的酒在瓶底勾出一圈硬边的红线 */
  float tir=0.; vec3 t2=vec3(1.); if(uSec.x>.5){ vec4 rq=pr(q.y); float dn=dot(d,ne); tir=rq.z*smoothstep(.40,.20,1.-ix*ix*(1.-dn*dn))*wet; if(tir>0.){ vec3 d2=reflect(d,-ne); vec2 sg=vec2(d2.x<0.?-1.:1.,d2.z<0.?-1.:1.),tt=max((sg*rq.xy-q.xz)/(d2.xz+sg*1e-4),0.);
    float u0=0.,u1=min(min(tt.x,tt.y),rm*2.); cl(ft-q.y,-d2.y,u0,u1); cl(dot(uLv.xyz,q)-uLv.w,dot(uLv.xyz,d2),u0,u1); t2=mix(vec3(1.),exp(-ex*max(0.,u1-u0)),tir*smoothstep(0.,1.,clamp(q.y/max(ft,1e-3),0.,1.))); } } od=R*od; od.x+=(od.x-wd.x)*.38*wet*(1.-uFr); if(od.z>-.22) od=normalize(vec3(od.xy,-max(.22,abs(od.z))));
  vec3 bg=(mix(sceneB(w,od)*k,uGround*.80,tir)+env(od)*.10)*t2+uAb*(.50+.52*df)*(uSl.a/max(ex,vec3(1e-3)))*(1.-t2);
  /* 透过酒看背面的酒标 */
  float an=atan(q.x,q.z); for(int i=0;i<4;i++){ vec4 z=uBk[i]; if(z.w<=0.) continue; float da=abs(mod(an-z.z+3.14159265,6.2831853)-3.14159265),rr=max(.4,length(q.xz)); float in_=smoothstep(.05,-.05,(da-z.w)*rr)*smoothstep(-.05,.05,q.y-z.x)*smoothstep(.05,-.05,q.y-z.y); if(z.w>3.) in_=smoothstep(-.05,.05,q.y-z.x)*smoothstep(.05,-.05,q.y-z.y); bg=mix(bg,uBkC[i]*(.58+.26*max(0.,-ne.x*.3+.6)),in_); }
  vec3 c=C+T*bg;
  /* 液面：正面一圈、背面一圈，酒面本身略亮 */
  if(!sol){ float ed=max(fwidth(hl)*1.2,.05),f1=smoothstep(ed,0.,abs(hl)),hb=uLv.w-dot(uLv.xyz,q),f2=smoothstep(max(fwidth(hb)*1.2,.05),0.,abs(hb))*step(hl,.0); c*=1.-(.26*f1+.16*f2)*(1.-dk*.6); c+=vec3(.05)*step(hl,0.)*step(0.,hb); }
  /* 厚瓶底：一明一暗的几道 */
  if(sol){ float y=vO.y/ft; c*=1.-.50*smoothstep(.16,.02,vO.y); float z=texture(uNoise,vec3(n.x*.55+.2,y*.22,n.z*.3)).r; c*=1.-(.34*smoothstep(.50,.66,z)*smoothstep(.12,.4,y)+.30*smoothstep(.16,.0,abs(y-.86)))*(1.-.6*dk); c+=T*.22*smoothstep(.20,.0,abs(y-.52))*smoothstep(.55,.36,z); }
  float x=1.-nv; c*=1.-.50*smoothstep(.70,.96,x)*(1.-.75*dk);
  /* 多面瓶：每个面明暗差一点，棱上一道亮线 */
  if(uSec.x>1.5&&uSec.y>5.){ vec4 r=pr(vO.y); if(r.z>.05){ float a1=3.14159265/uSec.y,u=(atan(vO.x/max(r.x,.01),vO.z/max(r.y,.01))+uSec.w+a1)/(2.*a1),f=abs(fract(u)-.5)*2.,h=fract(sin(floor(u)*37.7)*43.1); float ln=smoothstep(max(1.-fwidth(u)*2.6,.80),1.,f)*r.z*smoothstep(.45,.10,fwidth(u)); c*=1.+(h-.5)*.20*r.z*(1.-x); c=mix(c,c*.62,ln*.55*step(.5,h)); c+=(.20+.5*T)*ln*.42*step(h,.5); } }
  c=mix(c,(uGround*(.42+.60*df))*mix(vec3(1.),exp(-uSg*wl*2.)*pow(tr,vec3(.55)),.85)+C*.6,uFr*.86);
  float ev=env(reflect(wd,wn)); c+=ev*(fr*1.05+mix(.055,.27,dk))*mix(1.,.30,uFr); c+=uGround*pow(x,4.)*.34*dk*dk*dk*(1.-uFr);
  o=outc(c,uIn>.5?mix(.42,.9,pow(x,2.)):1.);
}`;
  /* 瓶盖、酒标和其他实心零件。uMt = 金属、光泽、粗糙、花纹 */
  const VS_PART = `#version 300 es
precision highp float; in vec3 aP; in vec3 aN; in vec2 aT; uniform mat4 uVP,uM; out vec3 vW,vN,vL; out vec2 vT; void main(){ vec4 p=uM*vec4(aP,1.); vW=p.xyz; vN=mat3(uM)*aN; vL=aP; vT=aT; gl_Position=uVP*p; }`;
  const FS_PART = COMMON + `
in vec3 vW,vN,vL; in vec2 vT; out vec4 o; uniform mat4 uM; uniform float uUseTex,uA,uTh; uniform vec4 uUv,uMt,uRb,uFoil; uniform vec3 uCol; uniform sampler2D uTex; uniform sampler3D uNoise;
vec4 tx(vec2 p,vec2 gx,vec2 gy){ if(uTh<.5) p.x=fract(p.x); return textureGrad(uTex,uUv.xy+clamp(p,0.,1.)*uUv.zw,gx,gy); }
void main(){
  vec2 gx=dFdx(vT)*uUv.zw,gy=dFdy(vT)*uUv.zw; vec3 rd=normalize(vW-uCam),n=normalize(vN); if(dot(rd,n)>0.) n=-n; float pt=uMt.w; vec3 L=normalize(vec3(-.6,.62,.5));
  vec4 t=vec4(1.); if(uUseTex>.5){ t=tx(vT,gx,gy);
    if(pt>5.5&&pt<6.5){ /* 玻璃上的凸字：只看高低，左上亮、右下暗 */
      vec2 e=max(max(abs(dFdx(vT)),abs(dFdy(vT)))*.9,vec2(.0012)); float s=(tx(vT+e,gx,gy).a-tx(vT-e,gx,gy).a)*.8+(tx(vT+vec2(e.x,-e.y),gx,gy).a-tx(vT-vec2(e.x,-e.y),gx,gy).a)*.15; s*=smoothstep(.05,.5,-dot(rd,n)); vec3 em=uCol; o=vec4(vec3(max(s,0.))*.85+em*t.a*.04,clamp(abs(s)*.62+t.a*.05,0.,.9)); return; }
    if(t.a<.02) discard; }
  vec3 al=pow(t.rgb/max(t.a,.01),vec3(2.2))*uCol; float metal=uMt.x,gloss=uMt.y,rough=uMt.z;
  if(uFoil.a>.5&&uUseTex>.5){ float k=smoothstep(.30,.12,distance(pow(al,vec3(1./2.2)),pow(uFoil.rgb,vec3(1./2.2)))); metal=max(metal,k); gloss=mix(gloss,.8,k); rough=mix(rough,.35,k); }
  if(uRb.x>0.){ float an=atan(vL.x,vL.z)*uRb.x,m=smoothstep(uRb.z-.02,uRb.z+.05,vL.y)*smoothstep(uRb.w+.02,uRb.w-.05,vL.y),fw=fwidth(an); m*=smoothstep(2.4,.8,min(fw,6.283-fw)); float a0=atan(vL.x,vL.z); vec3 tg=normalize(mat3(uM)*vec3(cos(a0),0.,-sin(a0))); n=normalize(n+tg*cos(an)*uRb.y*m*3.); al*=1.-uRb.y*1.2*m*(.5-.5*sin(an)); }
  float N1=0.;
  if(pt>.5&&pt<1.5){ N1=texture(uNoise,vL*1.7).r-.5; al*=1.+.05*N1; }
  else if(pt>1.5&&pt<2.5){ float s=texture(uNoise,vL*vec3(1.3,1.9,1.3)).r,s2=texture(uNoise,vL*3.1+.3).g; al*=1.-.55*smoothstep(.60,.78,s)-.35*smoothstep(.62,.8,s2)+.12*(s2-.5); }
  else if(pt>2.5&&pt<3.5){ vec3 w=texture(uNoise,vL*vec3(.42,.16,.42)).rgb-.5; n=normalize(n+w*.62); }
  else if(pt>3.5&&pt<4.5){ float a0=atan(vL.x,vL.z)*14.,y=vL.y*4.6,r=floor(y); float s=sin(a0+r*3.14159),z=fract(y)-.5; al*=.62+.55*smoothstep(.5,.0,abs(z))*(.72+.28*s); n=normalize(n+vec3(0.,z*.7,0.)+vec3(s*.15,0.,0.)); }
  else if(pt>4.5&&pt<5.5){ float s=texture(uNoise,vL*vec3(.55,.05,.55)).r+.4*texture(uNoise,vL*vec3(1.6,.12,1.6)).g; al*=.74+.42*smoothstep(.45,.95,s); }
  else if(pt>6.5&&pt<7.5){ al*=.86+.14*sin(vT.x*900.)*sin(vL.y*40.); }
  else if(pt>7.5){ vec3 w=texture(uNoise,vL*vec3(.7,.28,.7)).rgb-.5; n=normalize(n+w*.42); }
  float nv=clamp(-dot(rd,n),0.,1.),df=.5+.5*dot(n,L); vec3 rf=reflect(rd,n); float e=env(rf); gFlag=.12;
  vec3 c=al*(.34+.80*df*df)+e*gloss*(.055+.65*pow(1.-nv,4.))*(1.-.5*rough);
  if(metal>.01){ vec3 b=scene(vW+rf*.5,normalize(vec3(rf.x*.75,rf.y*.6,-abs(rf.z)-.2))); vec3 m=al*(mix(b,vec3(.62),.18+.6*rough)*(.72+.72*smoothstep(-.7,.8,rf.y-rf.x*.35))+e*mix(.95,.40,rough))+e*(1.-rough)*.05; m*=.50+.50*sqrt(nv); c=mix(c,m,metal); }
  c*=1.-.25*pow(1.-nv,3.)*(1.-metal);
  o=outc(c,uA*t.a);
}`;
  return { VS_BOT, FS_BOT, VS_PART, FS_PART, FS_WALL, VS_TILE, FS_TILE, VS_QUAD, FS_BG, FS_BLUR, VS_GLASS, FS_GLASS, VS_SURF, FS_SURF, VS_ICE, FS_ICE, VS_OBJ, FS_OBJ, VS_STREAM, FS_STREAM, VS_PT, FS_PT, VS_RIM, FS_RIM };
})();

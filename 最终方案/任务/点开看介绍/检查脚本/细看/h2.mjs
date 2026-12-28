// 换杯子：刚换完马上再换，和停四秒再换，旧杯子往外滑那一下画没画出来
import { run, show, cab, yang, nav, js } from './lib.mjs';
// 换杯子：刚换完马上再换，和停了 4 秒再换，旧杯子往外滑这一下画没画出来
const hook = js(`const o=E.tileDraw; window.__t=[]; E.tileDraw=function(t,e,w,b){ if(b.cupAt||(b.tools&&b.tools.length>1)) window.__t.push([Math.round(performance.now()-(window.__c||0)), b.cupAt?+b.cupAt[0].toFixed(1):'瓶']); return o.apply(this,arguments); }; return 1`);
const pick = i => js(`const b=document.querySelectorAll('#kMore [data-c]')[${i}]; window.__t=[]; window.__c=performance.now(); b.click(); return 1`);
const rep = w => js(`return '${w}：'+JSON.stringify(window.__t.filter(x=>x[0]<800).slice(0,60))`);
show(await run([...cab, hook, yang('campari'), { wait: 1500 }, js(`const b=document.querySelector('section[data-k=tiao]'); b.scrollIntoView({block:'start'}); return 1`), { wait: 2500 },
  pick(0), { wait: 900 }, rep("先换到尼格罗尼"), { wait: 4500 }, pick(1), { wait: 900 }, rep("尼格罗尼停 4.5 秒以后换花花公子"), { wait: 1000 }, pick(0), { wait: 900 }, rep("花花公子只停 1 秒就换尼格罗尼")]));

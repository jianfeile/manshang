import { ui } from '../../../../../../最终方案/工具/逐瓶复查/公用.mjs';
function f() {
  const m = document.createElement('meta'); m.name = 'viewport'; m.content = 'width=device-width,initial-scale=1'; document.head.append(m);
  document.body.innerHTML = ''; document.body.style.margin = 0; const i = document.createElement('iframe'); i.style.cssText = 'position:absolute;left:0;top:0;border:0;width:390px;height:780px'; document.body.append(i); const w = i.contentWindow; w.__mark = 1; w.requestAnimationFrame = function pat() { return 0; }; w.Math.random = () => .5; w.performance.now = () => 42; w.setTimeout = function pat() { return 0; }; w.Date = function pat() { }; w.MediaQueryList.prototype.__mark = 1; w.__w = w;
  i.src = '/dev/out/yu-zhu/index.html'; window.II = i; return 1;
}
const r = await ui({ url: '/dev/out/yu-zhu/css/style.css', mobile: true, w: 390, h: 780, dpr: 2, timeout: 60000, steps: [{ ev: 'return (localStorage.clear(), 1)' }, { ev: `return (${f})()` }, { wait: 3000 }, { ev: `const w=II.contentWindow;return {mark:w.__mark,raf:String(w.requestAnimationFrame).slice(0,40),rnd:w.Math.random(),now:w.performance.now(),st:String(w.setTimeout).slice(0,40),mql:w.MediaQueryList.prototype.__mark,app:typeof w.APP,iw:w.innerWidth,ih:w.innerHeight,top:innerWidth,coarse:w.matchMedia('(pointer:coarse)').matches,same:w.__w===w,ready:w.document.body.className}` }] });
console.log(JSON.stringify(r, null, 1).slice(0, 3000));

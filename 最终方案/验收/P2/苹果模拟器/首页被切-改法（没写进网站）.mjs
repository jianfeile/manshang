/* 首页第一屏：苹果手机上底下那一行（看配方、全部 98 杯）被切掉。老毛病，不属于 P2，没写进网站。
   原因：第一屏的高按“地址栏展开时看得见的高”（svh），脚本裁它的时候却按“地址栏收起时的高”（画布的高）来算，
   多裁掉的就是地址栏那么高的一条。改成按第一屏自己的高来算 */
export default [
  ['js/app.js', "const h = $('hero'); h.style.clipPath = lt < H ? `inset(0 0 ${H - lt}px 0)` : ''", "const h = $('hero'), t = h.clientHeight; h.style.clipPath = lt < t ? `inset(0 0 ${t - lt}px 0)` : ''"],
];

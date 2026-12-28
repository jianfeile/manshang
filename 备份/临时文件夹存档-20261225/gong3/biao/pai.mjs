/* 拍酒标：MS_PORT=1879x node pai.mjs <图名前缀> <文件名,逗号分开> [只画哪几款] [放大几倍=1.4] [窗口宽=1500] [窗口高=1000]  → bot/dev/out/<前缀>.jpg，再打印报错 */
import { ui } from '../../../../最终方案/工具/逐瓶复查/公用.mjs';
const [pre, f, only = '', z = '1.4', w = '1500', h = '1000'] = process.argv.slice(2);
const r = await ui({ w: +w, h: +h, mobile: false, dpr: 1.5, url: `/dev/out/biao/index.html?f=${f}&only=${only}&z=${z}`, timeout: 120000, steps: [{ until: 'window.OK===1', ms: 40000 }, { wait: 600 }, { ev: 'return {err:window.ERR,n:document.querySelectorAll("canvas").length,高:document.body.scrollHeight}' }, { shot: `${pre}.jpg` }] });
console.log(JSON.stringify(r.out.filter(x => x && x.ev !== undefined || x && x.error)), (r.logs || []).slice(0, 5));

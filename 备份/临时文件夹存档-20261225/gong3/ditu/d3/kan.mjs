/* 拍一串产区的地图：node kan.mjs <图名前缀> <id,id,…> [宽x高] [副本名] */
import { ui } from '../../../../../最终方案/工具/逐瓶复查/公用.mjs'; const [, , pre, ids, wh = '1200x760', dir = 'hong-dt'] = process.argv, [w, h] = wh.split('x').map(Number);
const steps = [{ wait: 2500 }]; ids.split(',').forEach((id, i) => steps.push({ ev: `const z=1;APP.go('${id === 'world' ? '' : id}',{now:true});return 1` }, { wait: 700 }, { shot: `${pre}-${i + 1}.jpg` })); steps.push({ ev: 'return (window.__err||[]).join("|")' });
const r = await ui({ w, h, dpr: 1, mobile: w < 500, url: `/dev/out/${dir}/index.html`, timeout: 280000, steps }); console.log(JSON.stringify(r).slice(0, 900));

/* 试页面用的：node shi.mjs <步骤文件.json>  步骤文件 {w,h,mobile,dpr,url,steps,timeout} */
import { ui } from '../../../../../最终方案/工具/逐瓶复查/公用.mjs'; import { readFileSync } from 'node:fs';
const j = JSON.parse(readFileSync(process.argv[2], 'utf8')); const r = await ui(j); console.log(JSON.stringify(r, null, 0).slice(0, +process.argv[3] || 6000));

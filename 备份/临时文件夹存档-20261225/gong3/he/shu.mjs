// 把 list 读进来的小工具
import { readFileSync, readdirSync } from 'node:fs';
global.window = global; const d = process.env.D || decodeURIComponent(new URL('./data/data/', import.meta.url).pathname); eval(readFileSync(d + 'list.js', 'utf8')); export const H = window.HONG, W = H.wines; const T = {}; H.say = o => Object.assign(T, o); H.rsay ??= () => {}; for (const f of readdirSync(d)) if (/^t-/.test(f)) eval(readFileSync(d + f, 'utf8')); export { T };

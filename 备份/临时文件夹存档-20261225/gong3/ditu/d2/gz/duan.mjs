/* 找出接断是哪一步弄的 */
import { inv } from './lib.mjs'; process.env.DUAN = '1'; const o = console.log; console.log = (...a) => { o(...a); if (String(a[0]).includes('断') && typeof a[3] === 'number') { o('   ', inv(a[3] / 10, a[4] / 10).map(v => v.toFixed(4)).join(','), '→', inv(a[6] / 10, a[7] / 10).map(v => v.toFixed(4)).join(',')); o(new Error().stack.split('\n').filter(l => /zuo-eu|shan|suan/.test(l)).slice(0, 4).map(l => '      ' + l.trim().replace(/file:.*gz\//, '')).join('\n')); } };
const { country } = await import('./zuo-eu.mjs'); for (const c of process.argv.slice(2)) country(c);

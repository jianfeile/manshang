/* 看爬完的结果：node kan.mjs <出.json> [底子.json] [每种几条]   底子是中文原页量出来的（--po），两边都有、次数差不多的不列 */
import { readFileSync } from 'fs'; const [, , A, B, N = 3] = process.argv, r = JSON.parse(readFileSync(A, 'utf8')), b = B && B !== '-' ? JSON.parse(readFileSync(B, 'utf8'))['撑破的'] : {};
console.log(r['页'], r['屏幕'], r['几屏'], '屏', r['几条字'], '条字；没走完', r['没走完的'].length, '出错', r['出错'].slice(0, 6), '漏网', r['漏网几处'], r['漏网的汉字'].slice(0, 12), '画布', r['画布上的汉字'].slice(0, 8), '截掉的名字', r['格子柜里截掉的名字'].slice(0, 8));
const m = r['没译的']; console.log('没译的句子', m.filter(x => !x.startsWith('〔名词表〕')).slice(0, 40), '名词表里要补的', m.filter(x => x.startsWith('〔名词表〕')).length);
for (const k in r['撑破的']) { const x = r['撑破的'][k], y = b[k]; if (y && x.n <= y.n * 1.3 + 3) { console.log('  （中文页也这样）', x.n, '/', y.n, k); continue; } console.log(x.n, y ? '（中文 ' + y.n + '）' : '', k, '\n      ' + x.li.slice(0, +N).join('\n      ')); }

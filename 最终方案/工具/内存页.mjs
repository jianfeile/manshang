/* 把改过的网页文件拼进一整页 HTML，好让无头浏览器不经过 bot/ 就跑到改过的网站。
   给 内存试改.mjs 和 吧台验收.mjs（--改）共用，不单独运行。只读，不写任何文件。

   原理：先让浏览器打开一个没有脚本的地址（/css/style.css），把网址换成 /index.html…，再把整页写进去；改过的脚本和样式
   直接写在 HTML 里，没改的照旧从服务取。网址、存储、前进后退都和真的一样；页面自己刷新以后会回到没改过的网站。 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

export const BLANK = '/css/style.css';                    // 没有脚本的同源地址
const read = f => readFileSync(f, 'utf8');
const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.name.startsWith('.') ? [] : e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]);

/* D：放改过的文件的目录，按网站里的相对路径放。只认 index.html、css/*.css、js/ 下的 .js（含 js/b/）；和网站里一样的跳过。
   返回 { html, swapped, warn }；有文件在 index.html 里找不到对应的 <script> 或 <link> 就抛错。 */
export function composePage(D, ROOT = 'bot') {
  if (!existsSync(join(ROOT, 'index.html'))) throw Error('要在交接包根目录跑（找不到 bot/index.html）');
  if (!D || !existsSync(D)) throw Error('找不到放改过的文件的目录：' + D);
  const mine = walk(D).map(f => relative(D, f).split('\\').join('/')).filter(f => /^(index\.html|css\/[^/]+\.css|js\/.+\.js)$/.test(f));
  const changed = mine.filter(f => !existsSync(join(ROOT, f)) || read(join(D, f)) !== read(join(ROOT, f)));
  let html = read(existsSync(join(D, 'index.html')) ? join(D, 'index.html') : join(ROOT, 'index.html'));
  const swapped = [], missed = [], warn = [];
  for (const f of changed) {
    if (f === 'index.html') { swapped.push(f); continue; }
    const src = read(join(D, f)), q = f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), css = f.endsWith('.css');
    const re = css ? new RegExp(`<link\\b[^>]*href="${q}"[^>]*>`) : new RegExp(`<script\\b[^>]*src="${q}"[^>]*>\\s*</script>`);
    if (!re.test(html)) { missed.push(f); continue; }
    if (css && /url\((?!['"]?(data:|https?:|\/))/.test(src)) warn.push(`${f} 里有相对地址的 url()，写进页面以后会从网站根算起`);
    html = html.replace(re, () => css ? `<style>\n${src.replace(/<\/style/gi, '<\\/style')}\n</style>` : `<script>\n${src.replace(/<\/script/gi, '<\\/script')}\n//# sourceURL=内存试改/${f}\n</script>`); swapped.push(f);
  }
  if (missed.length) throw Error(`这些文件在 index.html 里找不到对应的 <script> 或 <link>，没法换：${missed.join('、')}`);
  return { html, swapped, warn };
}

/* 在 BLANK 那一页里执行的一句 JS：换网址、写整页。url 形如 '/index.html?old#free' */
export const writeTo = (html, url) => `(()=>{history.replaceState(null,'',${JSON.stringify(url)});document.open();document.write(${JSON.stringify(html)});document.close();return location.pathname+location.search+location.hash})()`;

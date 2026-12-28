/* 照中文网页生成法文、英文那一张：
     node ye.mjs <中文页> <fr|en> <出到哪> <字典.json…>        字典是 {中文: 译文}，后面的盖前面的；写 --jia 就用假字（中文字数的 2.2 倍长、带重音）试排版
   换什么：
     1. <html lang>；写死的字；aria-label title placeholder alt content 这几样属性；标签上写了 data-y="中文原句" 的，里头整段换（译文可以带标签）
     2. 地址：index.html → fr.html（主站、红酒互相跳的也是）；js/about/NN-x.js → js/about/fr/NN-x.js；data/list.js → data/fr/list.js
     3. js/yu.js 后面插上字典脚本 yu/fr-*.js（红酒页是 ../yu/fr-*.js）；标了 data-zh 的那一段（记着上次语言就跳过去的小段）只留在中文页
   查不到译文的照样留中文，最后列出来。 */
import { readFileSync, writeFileSync } from 'fs'; import { fileURLToPath } from 'url';
const HAN = /[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/, norm = s => s.replace(/\u00a0/g, ' ').trim().replace(/\s+/g, ' '), cut = s => s.replace(/¦.*$/s, '');
export const jia = (s, l = 'fr') => { const w = l === 'fr' ? 'été forêt déjà raisin très âpre où ça vigne côté bœuf léger une à façon château pièce' : 'autumn light through cellar with a bright river stone and older vintage that warm'; const W = w.split(' '); let o = ''; const plain = s.replace(/<[^>]*>/g, ''), n = Math.max(3, Math.round([...plain].reduce((a, c) => a + (HAN.test(c) ? 2.2 : 1), 0))); let i = s.length; while (o.length < n) o += (o ? ' ' : '') + W[i++ % W.length]; const holes = (s.match(/\{\d+\}/g) || []).join(' '); return o.charAt(0).toUpperCase() + o.slice(1) + (holes ? ' ' + holes : ''); };
/* scripts：这张页要插的字典脚本名字（不带路径），默认主站 ['ui','shu']、红酒 ['hong'] */
export function make(html, L, look, { scripts } = {}) {
  const miss = new Set(), hong = /js\/hong\.js/.test(html), t = (s, need = 1) => { const k = norm(s); const v = look(k); if (v !== undefined) return v.replace(/~/g, '\u00a0'); if (need && HAN.test(k)) miss.add(k); return cut(k); }, esc = s => s.replace(/&(?!\w+;|#\d+;)/g, '&amp;'), qe = s => esc(s).replace(/"/g, '&quot;');
  let s = html.replace(/<html lang="[^"]*"/, `<html lang="${L}"`);
  s = s.replace(/[ \t]*<script\b[^>]*\sdata-zh\b[^>]*>[\s\S]*?<\/script>\n?/g, '').replace(/[ \t]*<link\b[^>]*\sdata-zh\b[^>]*>\n?/g, '');
  /* 脚本、样式、画图的先收起来，别动里头的字；换语言那几个（data-yu、<option value="zh">、写明 lang 的）本来就该各写各的话，也不动 */
  const box = [], hide = m => { box.push(m); return `\u0001${box.length - 1}\u0002`; }; s = s.replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, hide).replace(/<option\b[^>]*\svalue="(?:zh|fr|en)"[^>]*>[^<]*<\/option>/g, hide).replace(/<(a|span|b|i|button)\b[^>]*\s(?:data-yu|lang)="[^"]*"[^>]*>[^<]*<\/\1>/g, hide);
  /* 标了 data-y 的整段换 */
  s = s.replace(/<([a-z0-9]+)\b([^>]*?)\sdata-y="([^"]*)"([^>]*)>([\s\S]*?)<\/\1>/g, (m, tag, a, k, b) => `<${tag}${a}${b}>${t(k.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'))}</${tag}>`);
  s = s.replace(/>([^<>\u0001\u0002]+)(?=[<\u0001])/g, (m, x) => HAN.test(x) ? '>' + x.match(/^\s*/)[0] + esc(t(x)) + x.match(/\s*$/)[0] : m).replace(/\u0002([^<>\u0001\u0002]+)(?=[<\u0001])/g, (m, x) => HAN.test(x) ? '\u0002' + x.match(/^\s*/)[0] + esc(t(x)) + x.match(/\s*$/)[0] : m);
  s = s.replace(/\s(aria-label|title|placeholder|alt|content)="([^"]*)"/g, (m, a, x) => HAN.test(x) ? ` ${a}="${qe(t(x.replace(/&quot;/g, '"')))}"` : m);
  for (let i = 0; i < 3 && /\u0001/.test(s); i++) s = s.replace(/\u0001(\d+)\u0002/g, (_, i) => box[i]);
  /* 换语言的那排：哪种是现在的 */
  s = s.replace(/<option\b([^>]*?)\sselected\b([^>]*)>/g, '<option$1$2>').replace(new RegExp(`<option\\b([^>]*\\svalue="${L}"[^>]*)>`, 'g'), '<option$1 selected>').replace(/(<a\b[^>]*\bdata-yu="[^"]*"[^>]*?)\s+aria-current="[^"]*"/g, '$1').replace(new RegExp(`(<a\\b[^>]*\\bdata-yu="${L}"[^>]*?)>`, 'g'), '$1 aria-current="true">');
  /* 地址。换语言用的 data-yu、hreflang 那几个不动 */
  s = s.replace(/<(a|link)\b[^>]*>/g, m => /\bdata-yu=|\bhreflang=/.test(m) ? m : m.replace(/href="((?:\.\.\/|hong\/)?)index\.html/, `href="$1${L}.html`)).replace(/(['"])((?:\.\.\/|hong\/)?)index\.html(['"])/g, (m, a, p, b, i) => /(?:data-yu|hreflang)[^>]*$/.test(s.slice(Math.max(0, i - 160), i)) || /^[^<>]*(?:data-yu|hreflang)=/.test(s.slice(i, i + 160)) ? m : `${a}${p}${L}.html${b}`);
  s = s.replace(/js\/about\/(\d\d-[\w-]+\.js)/g, (m, f) => /^00-/.test(f) ? m : `js/about/${L}/${f}`).replace(/(["'])data\/(list\.js|r\.js|t-)/g, `$1data/${L}/$2`);
  const D = (scripts || (hong ? ['hong'] : ['ui', 'shu'])).map(n => `<script src="${hong ? '../' : ''}yu/${L}-${n}.js"></script>`).join('\n');
  s = s.replace(/(<script src="(?:\.\.\/)?js\/yu\.js[^"]*"><\/script>)/, `$1\n${D}`);
  return { html: s, miss: [...miss] };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2), fake = a.includes('--jia'), [SRC, L, OUT, ...DICT] = a.filter(x => x !== '--jia'); if (!['fr', 'en'].includes(L)) throw Error('语言只有 fr en'); const d = Object.assign({}, ...DICT.map(f => JSON.parse(readFileSync(f, 'utf8')))), n = {}; for (const k in d) n[norm(k)] = d[k];
  const { html, miss } = make(readFileSync(SRC, 'utf8'), L, k => n[k] ?? (fake && HAN.test(k) ? jia(k, L) : undefined)); writeFileSync(OUT, html); console.log(OUT.split('/').slice(-2).join('/'), html.length, '字节；没译文的', miss.length, miss.slice(0, 30));
}

/* 语：中文、法文、英文。中文就是源文；别的语言拿中文原句当钥匙，去 yu/<语言>.js 里查译文，查不到就照样写中文，并记在 YU.miss 里。
   用法（index.html 里放在最前面的脚本）：<script src="js/yu.js" data-dir="yu/" data-packs="ui,shu" data-go="js/app.js"></script>
   中文直接接着载 data-go；别的语言先载 yu/<语言>-<包>.js，再载 data-go。都按顺序跑。 */
window.YU = (() => {
  const LANGS = { zh: ['中文', 'zh-CN', '中'], fr: ['Français', 'fr', 'FR'], en: ['English', 'en', 'EN'] }, me = document.currentScript, set_ = me ? me.dataset : {};
  let kept = ''; try { kept = localStorage.getItem('ms.lang') || ''; } catch { }
  const asked = (new URLSearchParams(location.search).get('lang') || (location.hash.match(/^#(fr|en|zh)$/) || [])[1] || '').toLowerCase(), lang = LANGS[asked] ? asked : LANGS[kept] ? kept : 'zh', zh = lang === 'zh';
  if (LANGS[asked] && asked !== kept) try { localStorage.setItem('ms.lang', asked); } catch { }
  if (/^#(fr|en|zh)$/.test(location.hash)) try { history.replaceState(history.state, '', location.pathname + location.search); } catch { }
  const H = document.documentElement; H.lang = LANGS[lang][1]; H.dataset.yu = lang;
  const D = Object.create(null), miss = new Set(), HAN = /[\u3400-\u9fff]/, norm = s => s.replace(/\u00a0/g, ' ');
  /* 单数还是复数：法文 0、1 都算单数，英文只有 1 */
  const one = v => { const n = typeof v === 'number' ? v : parseFloat(String(v).replace(/<[^>]*>/g, '').replace(/[\s\u00a0\u202f,](?=\d{3})/g, '')); return lang === 'fr' ? Math.abs(n) < 2 : n === 1; };
  /* 译文里：{0} 是第几个空，{0|vin|vins} 看那个数是一个还是几个，~ 是不许在这儿断行的空格 */
  const fill = (v, a) => typeof v === 'function' ? v(...a) : v.replace(/\{(\d+)(?:\|([^|{}]*)\|([^|{}]*))?\}/g, (_, i, x, y) => x === undefined ? a[i] ?? '' : one(a[i]) ? x : y);
  /* T('加冰') 或者 T`还差 ${n} 样` */
  function T(s, ...a) {
    if (Array.isArray(s)) { if (zh) { let o = s[0]; for (let i = 0; i < a.length; i++) o += a[i] + s[i + 1]; return o; } let k = s[0]; for (let i = 1; i < s.length; i++) k += '{' + (i - 1) + '}' + s[i]; const v = D[norm(k)]; if (v !== undefined) return fill(v, a); if (HAN.test(k)) miss.add(norm(k)); return k.replace(/\{(\d+)\}/g, (_, i) => a[i] ?? ''); }
    if (zh || typeof s !== 'string') return s; const v = D[norm(s)]; if (v !== undefined) return fill(v, a); if (HAN.test(s)) miss.add(norm(s)); return s;
  }
  /* 字典：YU.add('fr', { '中文': '译文' }) */
  const tidy = v => typeof v === 'string' ? v.replace(/~/g, '\u00a0') : v, add = (l, d) => { if (l === lang) for (const k in d) D[norm(k)] = tidy(d[k]); };
  /* 数据：YU.data('fr', '名', 东西)，用的时候 YU.of('名') */
  const X = Object.create(null), data = (l, n, d) => { if (l === lang) X[n] = X[n] && d && typeof d === 'object' && !Array.isArray(d) ? Object.assign(X[n], d) : d; }, of = n => X[n];
  /* 写死在 index.html 里的字：整段一样才换。句子中间夹着标签的，在那个标签上写 data-y="中文原句"，译文可以带标签 */
  function html(root = document) {
    if (zh) return; const at = ['aria-label', 'title', 'placeholder', 'alt', 'content'], one_ = s => { const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/); return HAN.test(m[2]) ? m[1] + T(m[2].replace(/\s+/g, ' ')) + m[3] : s; };
    for (const e of root.querySelectorAll('[data-y]')) { const v = T(e.dataset.y); if (v !== e.dataset.y) e.innerHTML = v; }
    for (const e of root.querySelectorAll(at.map(a => `[${a}]`).join())) for (const a of at) { const v = e.getAttribute(a); if (v && HAN.test(v)) e.setAttribute(a, one_(v)); }
    const w = document.createTreeWalker(root.body || root, NodeFilter.SHOW_TEXT, { acceptNode: n => HAN.test(n.data) && !n.parentElement.closest('script,style,noscript,[data-y],[translate=no]') ? 1 : 2 }); const L = []; while (w.nextNode()) L.push(w.currentNode); for (const n of L) n.data = one_(n.data);
    if (HAN.test(document.title)) document.title = T(document.title);
  }
  /* 数、钱、日子 */
  const loc = { zh: 'en-US', en: 'en-GB', fr: 'fr-FR' }[lang], num = (n, o) => Number(n).toLocaleString(loc, o), day = (d, o) => { const [y, m, k] = String(d).split('-').map(Number); return new Date(Date.UTC(y, (m || 1) - 1, k || 1)).toLocaleDateString(loc, { timeZone: 'UTC', month: 'short', ...(k ? { day: 'numeric' } : {}), ...(o || {}) }); };
  /* 一串东西怎么连：甲、乙和丙 / a, b et c */
  const list = (a, last) => zh ? a.join('、') : a.length < 2 ? a.join('') : last ? a.slice(0, -1).join(', ') + (lang === 'fr' ? ' et ' : ' and ') + a[a.length - 1] : a.join(', ');
  function go(l) { if (!LANGS[l]) return; try { localStorage.setItem('ms.lang', l); } catch { } if (l !== lang) location.reload(); }
  const load = src => { const s = document.createElement('script'); s.src = src; s.async = false; (document.body || document.head).append(s); return s; };
  const API = { lang, zh, LANGS, T, add, data, of, html, num, day, list, go, one, miss, load, fill };
  const start = () => { const dir = set_.dir || 'yu/'; if (!zh) for (const p of (set_.packs || 'ui').split(',')) load(dir + lang + '-' + p + '.js'); if (set_.go) for (const g of set_.go.split(',')) load(g); };
  if (set_.go) document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
  return API;
})();
window.T = YU.T;

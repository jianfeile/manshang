/* 语：中文是源文。每种语言一张网页（index.html 中文、fr.html 法文、en.html 英文），代码是同一份，
   看 <html lang> 认自己是哪国话。法文、英文那张多载一本字典 yu/<语言>-*.js，拿中文原句当钥匙查。
   T('加冰')、T`还差 ${n} 样`；同一句中文在两处意思不一样，写成 T('开¦声音')，¦ 后头的只给译者看，中文里不显示。
   查不到就照样写中文，并记进 YU.miss。 */
window.YU = (() => {
  const lang = (document.documentElement.lang || 'zh').slice(0, 2).toLowerCase(), zh = lang === 'zh', fr = lang === 'fr';
  const D = Object.create(null), N = Object.create(null), miss = new Set(), HAN = /[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/;
  const norm = s => s.replace(/\u00a0/g, ' '), cut = s => s.indexOf('¦') < 0 ? s : s.replace(/¦.*$/s, '');
  /* 一个还是几个：法文 0、1 都算一个，英文只有 1 */
  const FEN = { '¼': .25, '½': .5, '¾': .75, '⅓': 1 / 3, '⅔': 2 / 3, '⅛': .125 }, one = v => { if (typeof v === 'number') return fr ? Math.abs(v) < 2 : v === 1; const s = String(v).replace(/<[^>]*>/g, ''), q = s.match(/[¼½¾⅓⅔⅛]/); let n = parseFloat(s.replace(/[\s\u00a0\u202f](?=\d{3})/g, '').replace(',', fr ? '.' : '')); if (q) n = (n || 0) + FEN[q[0]]; return fr ? Math.abs(n) < 2 : q ? n <= 1 : n === 1; };
  /* 名词表：YU.noms('fr', { Vodka: 'f', Campari: 'm!', Glaçons: 'mp' })。m f 阴阳，p 复数，! 专名（句子中间也大写），h 不连读 */
  const V = /^[aeiouyàâäæéèêëîïôöœùûüh]/i;
  const mods = {
    min: (w, c) => /!/.test(c) ? w : w.charAt(0).toLowerCase() + w.slice(1),
    le: (w, c, v) => (/p/.test(c) ? 'les ' : v ? 'l’' : /f/.test(c) ? 'la ' : 'le ') + w,
    du: (w, c, v) => (/p/.test(c) ? 'des ' : v ? 'de l’' : /f/.test(c) ? 'de la ' : 'du ') + w,
    de: (w, c, v) => (v ? 'd’' : 'de ') + w,
    au: (w, c, v) => (/p/.test(c) ? 'aux ' : v ? 'à l’' : /f/.test(c) ? 'à la ' : 'au ') + w,
    un: (w, c) => (/p/.test(c) ? 'des ' : /f/.test(c) ? 'une ' : 'un ') + w,
    the: w => 'the ' + w, a: w => (/^(?:[aeio]|u(?!ni|se))/i.test(w) ? 'an ' : 'a ') + w,
  };
  /* 分词的尾巴：{0:acc} → '' e s es */
  const acc = c => (/f/.test(c) ? 'e' : '') + (/p/.test(c) ? 's' : '');
  const TAGS = /^((?:<[^>]*>)*)([\s\S]*?)((?:<[^>]*>)*)$/, code = v => { const w = String(v ?? '').match(TAGS)[2], c = N[w] ?? N[w.replace(/\s*[(（].*$/, '')]; if (c === undefined && w) miss.add('〔名词表〕' + w); return c ?? 'm'; };
  const mod = (m, val) => {
    const s = String(val ?? ''), x = s.match(TAGS), w = x[2], c = code(s);
    if (m === 'acc') return acc(c); const up = /^[A-Z]/.test(m), f = mods[m.toLowerCase()]; if (!f) return s;
    const low = mods.min(w, c), r = f === mods.min ? low : f(low, c, V.test(low) && !/h/.test(c)); const o = up ? r.charAt(0).toUpperCase() + r.slice(1) : r;
    return x[1] ? o.slice(0, o.length - low.length) + x[1] + o.slice(o.length - low.length) + x[3] : o + x[3];
  };
  /* 小数点：法文写逗号 */
  const dot = v => fr && (typeof v === 'number' || typeof v === 'string' && /^[-−+]?\d+\.\d+$/.test(v)) ? String(v).replace('.', ',') : v ?? '';
  /* 译文里：{0} 是第几个空；{0|vin|vins} 看那个数是一个还是几个；{0:du} 带上冠词（gin → du gin）；{0:p|est|sont} 看那个词是不是复数；{0:g|pressé|pressée} 看阴阳；~ 是不许断行的空格 */
  const fill = (v, a) => typeof v === 'function' ? v(...a) : v.replace(/\{(\d+)(?::(\w+))?(?:\|([^|{}]*)\|([^|{}]*))?\}/g, (_, i, m, x, y) => x !== undefined ? (m === 'p' ? /p/.test(code(a[i])) : m === 'g' ? /f/.test(code(a[i])) : !one(a[i])) ? y : x : m ? mod(m, a[i]) : dot(a[i]));
  function T(s, ...a) {
    if (Array.isArray(s)) {
      if (zh) { let o = s[0]; for (let i = 0; i < a.length; i++) o += `${a[i]}${s[i + 1]}`; return cut(o); }
      let k = s[0]; for (let i = 1; i < s.length; i++) k += '{' + (i - 1) + '}' + s[i]; k = norm(k); const v = D[k]; if (v !== undefined) return fill(v, a);
      if (HAN.test(k)) miss.add(k); return cut(k).replace(/\{(\d+)\}/g, (_, i) => a[i] ?? '');
    }
    if (typeof s !== 'string') return s; if (zh) return cut(s); const v = D[norm(s)]; if (v !== undefined) return fill(v, a); if (HAN.test(s)) miss.add(norm(s)); return cut(s);
  }
  const tidy = v => typeof v === 'string' ? v.replace(/~/g, '\u00a0') : v;
  const add = (l, d) => { if (l === lang) for (const k in d) D[norm(k)] = tidy(d[k]); }, noms = (l, d) => { if (l === lang) for (const k in d) N[tidy(k)] = d[k]; };
  /* 数据里的中文整棵换掉：YU.deep(DATA.ING, ['cat'])，后面那几个名字的不换（程序要拿中文认） */
  const deep = (o, keep = []) => { if (zh || !o || typeof o !== 'object') return o; for (const k of Object.keys(o)) { if (keep.includes(k)) continue; const v = o[k]; if (typeof v === 'string') { if (HAN.test(v)) o[k] = T(v); } else if (v && typeof v === 'object') deep(v, keep); } return o; };
  /* 数、日子、连成一串 */
  const loc = { zh: 'en-US', en: 'en-GB', fr: 'fr-FR' }[lang] || 'en-GB', num = (n, o) => Number(n).toLocaleString(loc, o);
  const day = (d, o) => { const [y, m, k] = String(d).split('-').map(Number); return new Date(Date.UTC(y, (m || 1) - 1, k || 1)).toLocaleDateString(loc, { timeZone: 'UTC', month: 'long', ...(k ? { day: 'numeric' } : {}), ...o }).replace(/^1 (?=\p{L})/u, fr ? '1er ' : '1 '); };
  const list = (a, end) => zh ? a.join('、') : end && a.length > 1 ? a.slice(0, -1).join(', ') + (fr ? ' et ' : ' and ') + a[a.length - 1] : a.join(', ');
  /* 换一种话：记下来，带着 # 后头的东西一起过去 */
  const PAGE = { zh: 'index.html', fr: 'fr.html', en: 'en.html' }, page = l => PAGE[l || lang];
  const go = l => { if (!PAGE[l]) return; try { localStorage.setItem('ms.lang', l); } catch { } if (l !== lang) location.replace(PAGE[l] + location.hash); }; /* 用 replace：不多记一格返回，不然按返回会回到上一种语言，又被带回来 */
  addEventListener('change', e => { if (e.target.matches && e.target.matches('.yu select')) go(e.target.value); }); addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[data-yu]'); if (a) { e.preventDefault(); go(a.dataset.yu); } });
  return { lang, zh, T, add, noms, deep, num, day, list, one, go, page, miss, D, N, HAN };
})();
window.T = YU.T;

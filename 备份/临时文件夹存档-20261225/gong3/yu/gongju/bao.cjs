/* 给代码里写死的中文套上 T(…)。用法：node --expose-internals bao.cjs <源文件> <输出文件> [跳过清单.json]
   · 普通字符串 '加冰' → T('加冰')；不带标签的模板 `还差 ${n} 样` → T`还差 ${n} 样`
   · 带标签的模板：只把标签之间（或属性引号里）那一段话套上，`<b>加冰</b>` → `<b>${T`加冰`}</b>`；句子中间的 <b><i><em><strong><br><small><sup> 跟着句子一起进去
   · 拿来比较、当钥匙、查找用的字符串不动，列出来给人看（=== '冰'、.includes('约')、.replace('约', …) 的头一个……）
   跳过清单：["第几行:原文", …] 或 ["原文", …]，这些不套。原来就写着 T(…)、T`…` 的不再套第二层。 */
const acorn = require('internal/deps/acorn/acorn/dist/acorn'), walk = require('internal/deps/acorn/acorn-walk/dist/walk'), fs = require('fs');
const [, , IN, OUT, SKIP] = process.argv, s = fs.readFileSync(IN, 'utf8'), skip = new Set(SKIP && fs.existsSync(SKIP) ? JSON.parse(fs.readFileSync(SKIP, 'utf8')) : []);
const HAN = /[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/, ast = acorn.parse(s, { ecmaVersion: 'latest', sourceType: 'script', locations: true });
const nodes = [], ask = []; const BYSTR = /^(startsWith|endsWith|includes|indexOf|lastIndexOf|split|match|search|test|localeCompare|querySelector|querySelectorAll|closest|matches|has|get|getItem|setItem|removeItem|add|delete)$/;
walk.fullAncestor(ast, (n, st, anc) => {
  const p = anc[anc.length - 2]; const lit = n.type === 'Literal' && typeof n.value === 'string', tpl = n.type === 'TemplateLiteral'; if (!lit && !tpl) return;
  const txt = lit ? n.value : n.quasis.map(q => q.value.cooked).join('\u0001'); if (!HAN.test(txt)) return; const line = n.loc.start.line, src = s.slice(n.start, n.end), say = why => ask.push({ line, why, src: src.slice(0, 160), around: s.slice(Math.max(0, n.start - 70), Math.min(s.length, n.end + 50)).replace(/\n/g, '⏎') });
  if (skip.has(src) || skip.has(line + ':' + src) || skip.has(txt) || skip.has(line + ':' + txt)) return;
  if (p && p.type === 'TaggedTemplateExpression') return; if (p && p.type === 'CallExpression' && p.callee.type === 'Identifier' && p.callee.name === 'T') return;
  if (p && p.type === 'Property' && p.key === n && !p.computed) return say('当钥匙');
  if (p && p.type === 'BinaryExpression' && /^(===|!==|==|!=|in)$/.test(p.operator)) return say('比较'); if (p && p.type === 'SwitchCase' && p.test === n) return say('switch'); if (p && p.type === 'MemberExpression' && p.computed && p.property === n) return say('当下标');
  if (p && p.type === 'CallExpression' && p.callee.type === 'MemberExpression' && !p.callee.computed) { const m = p.callee.property.name; if (BYSTR.test(m) && p.arguments[0] === n) return say('.' + m + '(…)'); if (/^replace(All)?$/.test(m) && p.arguments[0] === n) return say('.replace 的头一个'); if (/^(error|warn|log)$/.test(m)) return; }
  nodes.push(n);
});
nodes.sort((a, b) => a.start - b.start || b.end - a.end);
/* [a, b) 这一段源代码，里头该套的都套好 */
function out(a, b) { let r = '', i = a; while (i < b) { const n = nodes.find(n => n.start >= i && n.end <= b); if (!n) break; r += s.slice(i, n.start) + gen(n); i = n.end; } return r + s.slice(i, b); }
const INL = /^<\/?(b|i|em|strong|br|small|sup|sub|u|wbr)(\s[^<>]*)?\/?>$/;
function gen(n) {
  const lit = n.type === 'Literal'; if (lit && !/<\/?[a-z]/.test(n.value)) return 'T(' + s.slice(n.start, n.end) + ')';
  const Q = lit ? [{ value: { raw: s.slice(n.start + 1, n.end - 1).replace(/`/g, '\\`').replace(/\$\{/g, '\\${') } }] : n.quasis, E = lit ? [] : n.expressions, ex = e => '${' + out(e.start, e.end) + '}'; if (!Q.some(q => /[<>]/.test(q.value.raw))) return 'T`' + Q.map((q, i) => q.value.raw + (i < E.length ? ex(E[i]) : '')).join('') + '`';
  /* 切成一串：话 / 标签开头 / 标签里头 / 空格子 */
  const K = []; let mode = 'text', tag = null, quote = ''; const push = (t, v) => { const l = K[K.length - 1]; if (l && l.t === t && t !== 'ex' && t !== 'tag') l.v += v; else K.push({ t, v }); };
  Q.forEach((q, i) => { const raw = q.value.raw; for (let j = 0; j < raw.length; j++) { const c = raw[j]; if (c === '\\') { const d = c + (raw[++j] || ''); mode === 'text' ? push('text', d) : mode === 'attr' ? push('attr', d) : tag.v += d; continue; }
      if (mode === 'text') { if (c === '<' && /[a-zA-Z\/!]/.test(raw[j + 1] || (i < E.length ? 'x' : ''))) { mode = 'tag'; tag = { t: 'tag', v: '<', p: [] }; K.push(tag); } else push('text', c); }
      else if (mode === 'tag') { if (c === '"' || c === "'") { quote = c; tag.v += c; mode = 'attr'; K.push({ t: 'attr', v: '' }); } else if (c === '>') { tag.v += c; mode = 'text'; tag.end = 1; } else tag.v += c; }
      else { if (c === quote) { mode = 'tag'; tag = { t: 'tag', v: c, cont: 1 }; K.push(tag); } else push('attr', c); } }
    if (i < E.length) { const code = ex(E[i]); if (mode === 'tag') tag.v += code; else K.push({ t: 'ex', v: code, m: mode }); } });
  let r = ''; const flush = run => { /* 去掉两头不带中文的：标签、空格子、空白都还给外面 */ let a = 0, b = run.length; const han = x => (x.t === 'text' || x.t === 'attr') && HAN.test(x.v); while (a < b && !han(run[a]) && (run[a].t === 'tag' || /^\s*$/.test(run[a].t === 'ex' ? 'x' : run[a].v))) a++; while (b > a && !han(run[b - 1]) && (run[b - 1].t === 'tag' || /^\s*$/.test(run[b - 1].t === 'ex' ? 'x' : run[b - 1].v))) b--;
    if (!run.slice(a, b).some(han)) return run.map(x => x.v).join(''); const bal = () => run.slice(a, b).reduce((k, x) => x.t !== 'tag' || /^<(br|wbr)/.test(x.v) || /\/>$/.test(x.v) ? k : k + (x.v[1] === '/' ? -1 : 1), 0); while (bal() > 0 && b < run.length) b++; while (bal() < 0 && a > 0) a--; /* 剥掉没配对的标签 */ let mid = run.slice(a, b); const pre = run.slice(0, a).map(x => x.v).join(''), post = run.slice(b).map(x => x.v).join(''); const lead = mid[0].v.match(/^\s*/)[0], tail = mid[mid.length - 1].v.match(/\s*$/)[0]; mid = mid.map(x => ({ ...x })); if (mid[0].t !== 'ex') mid[0].v = mid[0].v.slice(lead.length); const z = mid[mid.length - 1]; if (z.t !== 'ex' && tail) z.v = z.v.slice(0, z.v.length - tail.length); return pre + (mid[0].t === 'ex' ? '' : lead) + '${T`' + mid.map(x => x.v).join('') + '`}' + (z.t === 'ex' ? '' : tail) + post; };
  let run = []; for (const k of K) { if (k.t === 'attr') { const l = run[run.length - 1]; if (run.length && !(l.t === 'attr' || l.t === 'ex' && l.m === 'attr')) { r += flush(run); run = []; } run.push(k); } else if (k.t === 'ex') run.push(k); else if (k.t === 'text') { const l = run[run.length - 1]; if (l && (l.t === 'attr' || l.t === 'ex' && l.m === 'attr')) { r += flush(run); run = []; } run.push(k); } else if (!k.cont && k.end && INL.test(k.v) && run.length && !run.some(x => x.t === 'attr' || x.m === 'attr')) run.push(k); else { r += flush(run); run = []; r += k.v; } }
  return '`' + r + flush(run) + '`';
}
const o = out(0, s.length); fs.writeFileSync(OUT, o); try { acorn.parse(o, { ecmaVersion: 'latest', sourceType: 'script' }); } catch (e) { console.error('套完以后语法不对：', e.message, o.slice(Math.max(0, e.pos - 160), e.pos + 80)); process.exitCode = 1; }
console.error(IN.split('/').pop(), '套了', nodes.length, '处，要人看', ask.length, '处'); if (process.env.ASK) fs.writeFileSync(process.env.ASK, JSON.stringify(ask, null, 1));

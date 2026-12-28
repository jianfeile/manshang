/* 找漏：代码里还有哪些中文字符串没过 T（注释不算），一条条列出来看 */
const acorn = require('internal/deps/acorn/acorn/dist/acorn'), walk = require('internal/deps/acorn/acorn-walk/dist/walk'), fs = require('fs');
const HAN = /[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/;
for (const f of process.argv.slice(2)) { const s = fs.readFileSync(f, 'utf8'), ast = acorn.parse(s, { ecmaVersion: 'latest', sourceType: 'script', locations: true }); const inT = new Set();
  walk.full(ast, n => { if (n.type === 'TaggedTemplateExpression' && n.tag.name === 'T') n.quasi.quasis.forEach(q => inT.add(q.start)); if (n.type === 'CallExpression' && n.callee.name === 'T' && n.arguments[0]) inT.add(n.arguments[0].start); });
  walk.full(ast, n => { const v = n.type === 'Literal' ? (typeof n.value === 'string' ? n.value : n.regex ? n.raw : null) : n.type === 'TemplateElement' ? n.value.cooked : null; if (v && HAN.test(v) && !inT.has(n.start)) console.log(f.split('/').pop() + ':' + n.loc.start.line + '  ' + v.slice(0, 60).replace(/\n/g, '⏎') + '   …' + s.slice(Math.max(0, n.start - 46), n.start).replace(/\s+/g, ' ')); }); }

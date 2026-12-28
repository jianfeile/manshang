/* 把函数里自己起名叫 T 的变量改名，好让 T 留给翻译用。node --expose-internals gai-ming.cjs <源> <出> 名字1 名字2 …（按出现先后） */
const acorn = require('internal/deps/acorn/acorn/dist/acorn'), walk = require('internal/deps/acorn/acorn-walk/dist/walk'), fs = require('fs');
const [, , IN, OUT, ...NEW] = process.argv; const s = fs.readFileSync(IN, 'utf8'), ast = acorn.parse(s, { ecmaVersion: 'latest', sourceType: 'script', locations: true });
const decl = [], refs = [];
walk.fullAncestor(ast, (n, st, anc) => {
  if (n.type !== 'Identifier' && n.type !== 'VariablePattern' || n.name !== 'T') return; const p = anc[anc.length - 2], pp = anc[anc.length - 3];
  if (p.type === 'MemberExpression' && p.property === n && !p.computed) return;
  if (p.type === 'Property' && p.key === n && !p.computed) { if (p.shorthand) refs.push({ n, sh: 1, anc: [...anc] }); return; }
  refs.push({ n, anc: [...anc] });
});
/* fullAncestor 不一定走到声明的名字上，自己再走一遍 */
const names = new Map(); for (const r of refs) names.set(r.n.start, r); 
const D = []; const pat = (q, scope) => { if (!q) return; if (q.type === 'Identifier') { if (q.name === 'T') D.push({ n: q, scope }); } else if (q.type === 'ArrayPattern') q.elements.forEach(e => pat(e, scope)); else if (q.type === 'ObjectPattern') q.properties.forEach(e => pat(e.value || e.argument, scope)); else if (q.type === 'AssignmentPattern') pat(q.left, scope); else if (q.type === 'RestElement') pat(q.argument, scope); };
walk.fullAncestor(ast, (n, st, anc) => { const scopeOf = () => { for (let i = anc.length - 2; i >= 0; i--) if (/Function|BlockStatement|Program/.test(anc[i].type)) return anc[i]; };
  if (n.type === 'VariableDeclaration') n.declarations.forEach(d => pat(d.id, scopeOf())); if (/Function/.test(n.type)) n.params.forEach(p => pat(p, n)); });
D.sort((a, b) => a.n.start - b.n.start); if (D.length !== NEW.length) { console.error('声明', D.length, '个，给的名字', NEW.length, '个'); D.forEach(d => console.error(d.n.loc.start.line, s.slice(d.n.start - 40, d.n.end + 40).replace(/\n/g, '⏎'))); process.exit(1); }
const ed = new Map(); D.forEach((d, i) => { const nm = NEW[i], body = s.slice(d.scope.start, d.scope.end); if (new RegExp('(^|[^\\w$.])' + nm + '(?![\\w$])').test(body)) { console.error('名字已有人用：', nm, '第', d.n.loc.start.line, '行'); process.exitCode = 1; }
  ed.set(d.n.start, nm); for (const r of names.values()) if (r.n.start >= d.scope.start && r.n.end <= d.scope.end) ed.set(r.n.start, r.sh ? 'T: ' + nm : nm); });
let o = s; for (const [at, nm] of [...ed].sort((a, b) => b[0] - a[0])) { if (o[at] !== 'T') throw Error('位置不对 ' + at); o = o.slice(0, at) + nm + o.slice(at + 1); } fs.writeFileSync(OUT, o); console.log(IN.split('/').pop(), '改了', ed.size, '处，声明', D.length, '个');

/* 把照真标画的四组酒标合成一份 zhen.js：去掉说明文字和缩进，把用到的汉字、字体列出来。 node --expose-internals zhen.cjs <出到哪> <b1.js …>
   bawo shuo src 三样是给人看的（有几成把握、哪些是猜的），不进网页，另存一份 zhen-说明.json */
const acorn = require('internal/deps/acorn/acorn/dist/acorn'), walk = require('internal/deps/acorn/acorn-walk/dist/walk'), fs = require('fs'), [, , OUT, ...F] = process.argv; let all = '', han = new Set(), note = {}, ids = [];
for (const f of F) {
  const words = [], s = fs.readFileSync(f, 'utf8'), cm = [], ast = acorn.parse(s, { ecmaVersion: 'latest', sourceType: 'script', onComment: cm }), cut = cm.map(c => [c.start, c.end]);
  walk.full(ast, n => { if (n.type === 'CallExpression' && n.callee.type === 'MemberExpression' && n.callee.property.name === 'zhen') { const o = n.arguments[1], id = n.arguments[0].value; if (id) ids.push(id); if (o && o.type === 'ObjectExpression') o.properties.forEach((p, i) => { const k = p.key && (p.key.name || p.key.value); if (!['bawo', 'shuo', 'src'].includes(k)) return; try { (note[id || '?'] ??= {})[k] = new Function('return (' + s.slice(p.value.start, p.value.end) + ')')(); } catch { } const nx = o.properties[i + 1]; cut.push([p.start, nx ? nx.start : p.end + (s.slice(p.end).match(/^\s*,/) || [''])[0].length]); }); }
    const v = n.type === 'Literal' && typeof n.value === 'string' ? n.value : n.type === 'TemplateElement' ? n.value.cooked : ''; if (v && /[\u3400-\u9fff]/.test(v)) words.push([n.start, v]); });
  for (const [at, v] of words) if (!/[，。；、？]/.test(v) && !cut.some(([a, b]) => at >= a && at < b)) for (const c of v) if (/[\u3400-\u9fff]/.test(c)) han.add(c);
  cut.sort((a, b) => a[0] - b[0]); let o = '', i = 0; for (const [a, b] of cut) { if (a < i) { i = Math.max(i, b); continue; } o += s.slice(i, a); i = b; } o += s.slice(i);
  o = o.split('\n').map(l => l.trim()).filter(Boolean).join('\n'); all += `(() => {\n${o}\n})();\n`;
}
all = `/* 照真标的样子画的酒标：版式、颜色、字照着来，图案是自己简化过的，没有描人家的画。要用的字体写在各款的 fonts 里 */\n${all}TAG.ZHAN = ${JSON.stringify([...han].join(''))};\n/* 这三款只有三分把握，先用我们自己排的标 */ for (const i of ['w-solaia', 'w-ao-yun', 'w-greatwall-five-star']) delete TAG.Z[i];\n`; fs.writeFileSync(OUT, all); fs.writeFileSync(OUT.replace(/\.js$/, '-说明.json'), JSON.stringify(note, null, 1));
new Function(all); console.log(OUT, (all.length / 1024 | 0) + ' KB', ids.length, '款直接写的', Object.keys(note).length, '款有说明，汉字', han.size);

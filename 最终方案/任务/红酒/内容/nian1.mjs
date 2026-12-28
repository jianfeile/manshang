// 正文 now 里写的年份跟程序算的差一两年的，找出来；带“写”就把能放心改的改掉。node nian1.mjs [写]
import fs from 'node:fs'; import path from 'node:path'; import { four } from './dui.mjs';
const go = process.argv[2] === '写', H = path.dirname(new URL(import.meta.url).pathname); let n = 0, m = 0, skip = []; const show = [];
const D = decodeURIComponent(H) + '/nei/';
for (const g of fs.readdirSync(D).filter(x => /^w-.*\.json$/.test(x)).sort()) { const L = JSON.parse(fs.readFileSync(D + g, 'utf8')); let ch = 0;
  for (const w of L) { const f = four(w); if (!f) continue; const T = w.text, old = JSON.stringify(T.now), arr = [T.now].flat();
    const out = arr.map(p => p.split(/(?<=[。；])/).map(s => {
      const ys = [...s.matchAll(/20\d\d/g)].map(x => +x[0]).filter(y => y !== w.vin); if (!ys.length) return s;
      if (ys.some(y => y <= 2026 && y < f[0] - 1)) return s; // 说的是别的年份的酒
      if (/酒行|酒庄|官网|酒评|酒商|说|写的|写着|建议|店里|标的/.test(s)) { if (ys.some(y => !f.includes(y) && Math.min(...f.map(x => Math.abs(x - y))) <= 2)) skip.push(w.zh + '｜' + s); return s; }
      if ([...s.matchAll(/(20\d\d)(?:、20\d\d)* ?(?:年份|年的|年那)/g)].some(x => +x[1] !== w.vin)) return s; // 句子里还说着别的年份
      return s.replace(/20\d\d(?! ?(?:年份|年代|年的|年那|年代))/g, (y, at) => { y = +y; if (y === w.vin || f.includes(y)) return y; const d = f.map(x => Math.abs(x - y)), k = Math.min(...d); if (k > 2) return y; const i = d.indexOf(k), tie = d.filter(x => x === k).length > 1; if (tie && d[1] === k && /^ ?(?:年)? ?(?:到|至|往后|年往后)/.test(s.slice(at + 4))) return f[1]; if (tie) { skip.push(w.zh + '｜两头一样近｜' + s); return y; } if (y > 2026 && f[i] <= 2026) { skip.push(w.zh + '｜会改成过去｜' + s); return y; } return f[i]; }); }).join(''));
    const neu = JSON.stringify(Array.isArray(T.now) ? out : out[0]); if (neu !== old) { n++; if (show.length < 14) show.push(w.zh + ' ' + w.vin + ' ' + f.join('/') + '\n   原 ' + old + '\n   新 ' + neu); if (go) { T.now = JSON.parse(neu); ch = 1; } } }
  if (ch) { const b = decodeURIComponent(H) + '/nei-年数前/'; fs.mkdirSync(b, { recursive: true }); if (!fs.existsSync(b + g)) fs.copyFileSync(D + g, b + g); fs.writeFileSync(D + g, JSON.stringify(L, null, 1)); m++; } }
console.log(show.join('\n')); console.log('要改', n, '款；文件', m, '；没动、要人看的', skip.length); console.log(skip.slice(0, 12).join('\n'));

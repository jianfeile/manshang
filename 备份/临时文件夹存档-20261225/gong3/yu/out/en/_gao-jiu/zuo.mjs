const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../../../..'), _CAO = _lu('../../../../..');
/* 稿子 <批>-<份>.txt（一行一条：钥匙|译文）→ ../bu/hong-jiu-<批>.<份>.json，顺手查长短、用词、开头重不重
   node zuo.mjs            做全部的份
   node zuo.mjs 1-1        只看这一份的毛病（还是全部重做） */
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'fs';
const Y = (_CAO + '/gong3/yu/'), D = Y + 'out/en/_gao-jiu/', only = process.argv[2];
const src = {}; for (const b of [1, 2, 3]) src[b] = JSON.parse(readFileSync(`${Y}zi/hong-jiu-${b}.json`, 'utf8'));
const all = [], NO = /\b(best|first-rate|finest|iconic|legendary|legend|must-try|must-have|stunning|perfect(?:ly)?|amazing|exquisite|world-class|nestled|boasts?|elevate|treat yourself|indulge|hidden gem|testament|delve|unparalleled|superb|outstanding|exceptional|incredible|sublime|palate|notes of|hints? of|whether you|not just|cheap|cheaper|cheapest|invest\w*|healthy?|top-notch|gem|delight\w*|elegan\w*|opulent|luscious|velvety|packed with|bursting|laden|lingering)\b/i;
for (const f of readdirSync(D).filter(f => /^\d-\d+\.txt$/.test(f)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))) {
  const [, b, n] = f.match(/^(\d)-(\d+)\.txt$/), o = {}, bad = []; let i = 0;
  for (const line of readFileSync(D + f, 'utf8').split('\n')) { if (!line.trim() || line.startsWith('#')) continue; const p = line.indexOf('|'); const k = line.slice(0, p).trim(), t = line.slice(p + 1).trim(); i++; const s = src[b][k];
    if (!s) { bad.push(`源里没有：${k}`); continue; } if (k in o) bad.push(`写了两遍：${k}`); o[k] = t; const h = (s.zh.match(/[\u3400-\u9fff]/g) || []).length, m = h > 12 ? Math.min(165, Math.floor(h * 4.6)) : 165;
    if (t.length > m) bad.push(`长 ${t.length}/${m}\t${k}\t${t}`); if (NO.test(t)) bad.push(`词 ${t.match(NO)[0]}\t${k}\t${t}`); if (/["'!]| {2}|[\u2e80-\u9fff\uff00-\uffef]/.test(t)) bad.push(`标点\t${k}\t${t}`); if (/ — | – |—/.test(t)) bad.push(`破折号\t${k}\t${t}`); if (!/[.?”)]$/.test(t)) bad.push(`没句号\t${k}\t${t}`); if (/\d (?:hectares?|km|ml|m|cl|litres?|kilometres?|metres?)\b/.test(t)) bad.push(`数和单位之间用 ~\t${k}\t${t}`);
    if (/\b(\w+), (\w+),? and (\w+)\b/.test(t) && 0) bad.push('三个排队'); all.push({ b, n, k, t, z: s.zh, jiu: s.jiu }); }
  writeFileSync(`${Y}out/en/bu/hong-jiu-${b}.${n}.json`, '{\n' + Object.entries(o).map(([k, t]) => `${JSON.stringify(k)}: ${JSON.stringify(t)}`).join(',\n') + '\n}\n');
  if (!only || only === `${b}-${n}`) { console.log(`== ${f}  ${i} 条，毛病 ${bad.length}`); if (bad.length) console.log(bad.join('\n')); }
}
writeFileSync(D + 'all.json', JSON.stringify(all, null, 0));

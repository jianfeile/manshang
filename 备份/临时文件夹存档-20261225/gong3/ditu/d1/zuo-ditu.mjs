/* 出底图：node zuo-ditu.mjs → ../out/base.json、../out/fine-<国家>.json、../out/land.json（qu.mjs 裁产区形状用的岸线）
   先跑 python3 -I du.py 把原始资料读成 tmp/ 里的小文件 */
import { writeFileSync, existsSync, readFileSync, mkdirSync, readdirSync, rmSync } from 'fs'; import * as LU from './lu.mjs'; import * as SH from './shui.mjs'; import { weight, xyz, RD, boxOf } from './jihe.mjs';
const O = new URL('../out/', import.meta.url).pathname; mkdirSync(O, { recursive: true }); const J = o => JSON.stringify(o), KB = s => (Buffer.byteLength(s) / 1024).toFixed(1) + ' KB';
const wine = LU.wineDist, inFine = (lo, la) => { const [i, j] = LU.cellOf(lo, la); return LU.fineAll.has(`${i * 10}_${j * 10}`); };
const lu = LU.build({
  tol: (lo, la) => { const d = wine(lo, la), a = Math.abs(la); return la < -60 ? .2 : a > 66 ? .1 : d < 2 ? .01 : d < 8 ? .014 : d < 15 ? .022 : a > 56 ? .06 : .035; },
  rmin: (lo, la) => { const d = wine(lo, la), a = Math.abs(la); return la < -60 ? .8 : a > 66 ? .35 : d < 3 ? .02 : d < 8 ? .06 : d < 15 ? .1 : a > 56 ? .25 : .16; } });
const sh = SH.build(), cityF = new URL('./cities.json', import.meta.url).pathname, cities = existsSync(cityF) ? JSON.parse(readFileSync(cityF, 'utf8')) : JSON.parse(readFileSync(new URL('./tmp/cities-old.json', import.meta.url).pathname, 'utf8'));
const bySize = (a, b) => a.rank - b.rank;
const base = { q: 1000, land: lu.base, lakes: sh.lakes.filter(k => k.base).flatMap(k => SH.lEnc(k, 1000)), rivers: sh.rivers.filter(r => r.base).sort(bySize).map(r => [r.rank, SH.rEnc(r, 1000)]), borders: [], cities };
const bs = J(base); writeFileSync(O + 'base.json', bs); console.log('base.json', KB(bs), '陆', KB(J(base.land)), '湖', base.lakes.length, KB(J(base.lakes)), '河', base.rivers.length, KB(J(base.rivers)), '城', cities.length, KB(J(cities)), lu.note, sh.note);
/* 每个国家：自己产区落在的格子，加上离自己产区 2.5° 以内的小河小湖 */
for (const f of readdirSync(O)) if (/^fine-.*\.json$/.test(f)) rmSync(O + f); const sum = [];
const RG = {}; for (const r of LU.REG) if (r.parent) (RG[LU.cc(r.id)] ||= []).push([...xyz([r.lon, r.lat]), r.km / 111]);
for (const c in LU.FINE) {
  const R = RG[c], close = p => { const st = Math.max(1, Math.floor(p.length / 40)); for (let i = 0; i < p.length; i += st) { const q = xyz(p[i]); for (const r of R) if ((r[0] - q[0]) ** 2 + (r[1] - q[1]) ** 2 + (r[2] - q[2]) ** 2 < 2.5 ** 2) return true; } return false; };
  const land = {}; for (const k of [...LU.FINE[c]].sort()) if (lu.fine[k] && lu.fine[k].length) land[k] = lu.fine[k];
  const rv = sh.rivers.filter(r => !r.base && (r.cc ? r.cc === c || close(r.p) : close(r.p))), lk = sh.lakes.filter(k => !k.base && (k.cc === c || close(k.p)));
  const d = { q: 10000, fine: 1, land, rivers: rv.sort((a, b) => (a.hand || 0) - (b.hand || 0) || bySize(a, b)).map(r => [r.rank, SH.rEnc(r, 10000)]), lakes: lk.sort((a, b) => (a.hand || 0) - (b.hand || 0)).flatMap(k => SH.lEnc(k, 10000)) };
  const hr = rv.filter(r => r.hand).length, hl = lk.filter(k => k.hand).length; if (hr) d.handR = hr; if (hl) d.handL = hl; /* 末尾这几条是手连的示意线，不是测出来的 */
  const s = J(d); writeFileSync(`${O}fine-${c}.json`, s); sum.push([c, Buffer.byteLength(s), Object.keys(land).length, d.rivers.length, d.lakes.length, hr, hl]);
}
console.log('fine', sum.length, '国，共', (sum.reduce((n, s) => n + s[1], 0) / 1024).toFixed(0) + ' KB；', sum.sort((a, b) => b[1] - a[1]).map(s => `${s[0]} ${(s[1] / 1024).toFixed(0)}KB/${s[2]}格/${s[3]}河${s[5] ? '（手' + s[5] + '）' : ''}/${s[4]}湖${s[6] ? '（手' + s[6] + '）' : ''}`).join('，'));
/* 给 qu.mjs 裁产区形状用的岸线：不切格子的整圈，产区附近细（约 400 米）、别处粗。跟原来 land.json 一个写法：[{k, box, p:[[经,纬]…]}] */
{ const L = []; let n = 0; for (const r of LU.L10) { if (r.r < .006) continue; const c = [(r.box[0] + r.box[2]) / 2, (r.box[1] + r.box[3]) / 2]; if (r.r < 2 && wine(...c) > r.r + 1.5) continue; const w = r.w ||= weight(r.p, true), p = r.p.filter((a, i) => { if (w[i] >= .15) return true; const d = wine(a[0], a[1]); return w[i] >= (d < 1 ? .0035 : d < 2.5 ? .012 : d < 6 ? .05 : .15); }).map(a => [Math.round(a[0] * 1e4) / 1e4, Math.round(a[1] * 1e4) / 1e4]); if (p.length < 3) continue; n += p.length; const b = boxOf(p); L.push({ k: 'r' + L.length, box: b, p }); } const s = J(L); writeFileSync(O + 'land.json', s); console.log('land.json', L.length, '圈', n, '点', KB(s)); }

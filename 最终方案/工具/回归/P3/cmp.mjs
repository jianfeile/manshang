#!/usr/bin/env node
/* 对比 run.mjs 存下来的两批：数据逐字段比，同名截图逐点比。
   用法（在交接包根目录跑，比图要用渲染服务）：
     node 最终方案/工具/回归/P3/cmp.mjs <甲目录> <乙目录> --噪声        两遍都是没改过的：量出“什么都没改也会差多少”，存成 甲目录/../noise.json
     node 最终方案/工具/回归/P3/cmp.mjs <甲目录> <乙目录>              甲是没改过的，乙是改完的
     --不比图     只比数据
     MS_PORT=18792 换渲染服务的端口
   目录从交接包根目录写起。甲、乙已经收进 验收/ 的也能比：图在那个目录的 图/ 里，比之前临时放回 bot/dev/out/，比完删掉。甲旁边没有 noise.json 就用 工具/回归/P3/基线/ 那一份。
   判法照任务卡 P3.2 验收第 2 条：
     数据：除 lv（画质档）、ff（载到几款字体）以外逐字段相同。这两样不同只提醒，那张图不算数。甲目录/../unstable.txt 里列的字段也跳过，一行一个，写“状态.字段”。
     图：页签那一块（.lhead）一个明显变了的点都不许有；柜子那一块（#wall）不超过噪声底的 1.5 倍（带冰的杯子每次摆法不同，本来就会差）。 */
import { readFileSync, writeFileSync, readdirSync, existsSync, copyFileSync, rmSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path'; import { fileURLToPath } from 'node:url';
import { post, ROOT } from './公用.mjs';
const J = JSON.stringify, args = process.argv.slice(2), noise = args.includes('--噪声'), noimg = args.includes('--不比图');
const [da, db] = args.filter(x => !x.startsWith('--')); if (!da || !db) { console.error('用法见文件开头'); process.exit(1); }
const A = resolve(ROOT, da), B = resolve(ROOT, db), NF = join(A, '..', 'noise.json'), UF = join(A, '..', 'unstable.txt'), skip = new Set(existsSync(UF) ? readFileSync(UF, 'utf8').split('\n').map(s => s.split(/\s/)[0]).filter(Boolean) : []);
const NU = [NF, join(dirname(fileURLToPath(import.meta.url)), '基线', 'noise.json')].find(f => existsSync(f)), NOISE = !noise && NU ? JSON.parse(readFileSync(NU, 'utf8')) : {};
const put = []; if (!noimg) for (const d of [A, B]) if (existsSync(join(d, '图'))) for (const f of readdirSync(join(d, '图'))) { const t = join(ROOT, 'bot/dev/out', f); if (/^p3-.*\.jpg$/.test(f) && !existsSync(t)) { copyFileSync(join(d, '图', f), t); put.push(t); } }
process.on('exit', () => put.forEach(f => rmSync(f, { force: true })));
const DIFF = `const load=async u=>{const m=await createImageBitmap(await(await fetch('/dev/out/'+u,{cache:'no-store'})).blob()),c=new OffscreenCanvas(m.width,m.height),x=c.getContext('2d');x.drawImage(m,0,0);return x.getImageData(0,0,m.width,m.height)};window.__d=async(a,b,box)=>{const A=await load(a),B=await load(b);if(A.width!==B.width||A.height!==B.height)return {size:[A.width,A.height,B.width,B.height]};const x0=Math.max(0,box[0]),y0=Math.max(0,box[1]),x1=Math.min(A.width,box[2]),y1=Math.min(A.height,box[3]);let n=0,max=0;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=(y*A.width+x)*4,d=Math.max(Math.abs(A.data[i]-B.data[i]),Math.abs(A.data[i+1]-B.data[i+1]),Math.abs(A.data[i+2]-B.data[i+2]));if(d>max)max=d;if(d>24)n++}const all=(x1-x0)*(y1-y0);return {over24:n,share:all>0?+(n/all).toFixed(5):0,max}};return 1`;
const DPR = { m390: 2, n360: 2, n375: 2, n430: 2, d1440: 1, n620: 1 }, box = (r, k) => { const v = r && (r.rect || r); if (!v) return null; const [x, y, w, h] = Array.isArray(v) ? v : [v.x, v.y, v.w ?? v.width, v.h ?? v.height]; return [x, y, w, h].some(n => typeof n !== 'number') ? null : [Math.ceil((x - w / 2) * k), Math.ceil((y - h / 2) * k), Math.floor((x + w / 2) * k), Math.floor((y + h / 2) * k)]; }; // 往里取整：边上那一行只盖住半个点，底下的画面会透出来
let bad = 0, same = 0, warn = 0; const pairs = [], out = {};
const flat = (o, p = '') => o && typeof o === 'object' && !Array.isArray(o) ? Object.entries(o).flatMap(([k, v]) => flat(v, p ? p + '.' + k : k)) : [[p, J(o)]];
const files = readdirSync(A).filter(f => f.endsWith('.json') && JSON.parse(readFileSync(join(A, f), 'utf8')).snaps), ob = new Set(readdirSync(B).filter(f => f.endsWith('.json')));
for (const f of files) {
  if (!ob.has(f)) { console.log(`乙里没有 ${f}`); bad++; continue; }
  const a = JSON.parse(readFileSync(join(A, f), 'utf8')), b = JSON.parse(readFileSync(join(B, f), 'utf8')), vp = a.屏幕;
  for (const x of [a, b]) if (x.logs.length || x.errs.length) { console.log(`${f}（${x.批次}）页面报错或步骤出错：${J([x.logs, x.errs]).slice(0, 300)}`); bad++; }
  for (const tag of new Set([...Object.keys(a.snaps), ...Object.keys(b.snaps)])) {
    const p = a.snaps[tag], q = b.snaps[tag]; if (!p || !q) { console.log(`${vp} ${tag}：有一批没有这个状态`); bad++; continue; }
    const m = new Map(flat(q)), d = []; let soft = '';
    for (const [k, v] of flat(p)) { const w = m.get(k); m.delete(k); if (v === w) continue; if (k === 'lv' || k === 'ff') { soft += `${k} ${v}→${w} `; continue; } if (skip.has(`${tag}.${k}`) || skip.has(`*.${k}`)) continue; d.push([k, v, w]); }
    for (const [k, w] of m) if (!skip.has(`${tag}.${k}`)) d.push([k, '没有', w]);
    if (soft) { warn++; console.log(`${vp} ${tag}：提醒，${soft}不同，这张图不算数`); }
    if (d.length) { bad++; for (const [k, v, w] of d) { let i = 0; const s = String(v), t = String(w); while (i < s.length && s[i] === t[i]) i++; console.log(`${vp} ${tag}.${k} 不同：…${s.slice(Math.max(0, i - 20), i + 60)} → …${t.slice(Math.max(0, i - 20), i + 60)}`); } } else same++;
    for (const [w, key] of [['头', tag + '/头'], ['柜', tag + '/柜'], ['格', tag + '/格']]) { const r = box(a.boxes[key], DPR[vp]), s = box(b.boxes[key], DPR[vp]); if (!r) continue; if (J(r) !== J(s)) { console.log(`${vp} ${tag} ${w} 的位置变了：${J(r)} → ${J(s)}`); bad++; } if (!soft) pairs.push([vp, tag, w, r, `p3-${a.批次}-${vp}-${tag}.jpg`, `p3-${b.批次}-${vp}-${tag}.jpg`]); }
  }
  for (const k of Object.keys(a.other)) if (J(a.other[k]) !== J(b.other[k])) console.log(`${vp} ${a.组} ${k}（只列出来，不判）：${J(a.other[k])} → ${J(b.other[k])}`);
}
if (!noimg) for (let i = 0; i < pairs.length; i += 24) {
  const L = pairs.slice(i, i + 24), r = await post({ url: '/index.html?prep=1', mobile: false, w: 600, h: 400, dpr: 1, timeout: 270000, steps: [{ ev: DIFF }, ...L.map(p => ({ ev: `return await __d(${J(p[4])},${J(p[5])},${J(p[3])})` }))] });
  L.forEach((p, k) => {
    const v = r.out[k + 1], d = v && v.ev !== undefined ? v.ev : v, id = `${p[0]} ${p[1]} ${p[2]}`; if (!d || d.error || d.size) { console.log(`${id}：比不了 ${J(d)}`); bad++; return; }
    out[id] = d.share; if (noise) { if (p[2] === '头' && d.over24) { console.log(`${id}：两遍都没改，页签那一块还差 ${d.over24} 个点`); bad++; } return; }
    const lim = p[2] === '头' ? 0 : (NOISE[id] || 0) * 1.5 + .0005; if (p[2] === '头' ? d.over24 : d.share > lim) { console.log(`${id}：差 ${d.over24} 个点（占 ${(d.share * 100).toFixed(2)}%，最多许 ${(lim * 100).toFixed(2)}%）`); bad++; }
  });
}
if (noise) { writeFileSync(NF, J(out, null, 1) + '\n'); console.log('噪声底存在 ' + NF.replace(ROOT + '/', '')); }
console.log(`状态 ${same} 个数据一样，图比了 ${noimg ? 0 : pairs.length} 块，提醒 ${warn} 条，不过 ${bad} 处。`); if (bad) process.exitCode = 1;

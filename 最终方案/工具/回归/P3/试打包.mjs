#!/usr/bin/env node
/* 给任务卡 P3.5 用的试打包：P3.5 要改打包工具（bot/dev/bake.html），改完得知道它打出来的和老工具一样不一样，而真打包（/bake）会覆盖网站里的贴图。
   这一份把打包工具里的脚本原样拿来跑，只把它“存文件”的那一步（/save）换成“和现在的文件比”，一个文件都不写。能换一份副本里的打包工具来试，也能试按组打包。
   逐瓶复查换画法以后想看会动哪几瓶，用 最终方案/工具/逐瓶复查/空跑打包.mjs，那一份能直接带上样稿。
   用法（在交接包根目录跑，渲染服务要开着）：
     node 最终方案/工具/回归/P3/试打包.mjs                              比全部
     node 最终方案/工具/回归/P3/试打包.mjs --工具 /dev/out/p3a/dev/      换一份副本里的打包工具来试（那里要有 bake.html、kit.js、art/）
     node 最终方案/工具/回归/P3/试打包.mjs --组 zt                      试按组打包（P3.5 改过的打包工具才认）
     node 最终方案/工具/回归/P3/试打包.mjs --组 zt --放 <网站目录>  把这一组打出来的贴图和位置表写进这个目录（一般是一份副本，如 bot/dev/out/p3a）。只在写了 --组 时才认，写之前看一眼有没有同名的，有就停下
     node 最终方案/工具/回归/P3/试打包.mjs --存 <文件>                  把逐张的结果存成 JSON
     node 最终方案/工具/回归/P3/试打包.mjs --图 gin,vodka               另外把这几瓶“现在 | 重画”并排出图，bot/dev/out/shi-<瓶子>.jpg
     MS_PORT=18792 换渲染服务的端口
   每张报两个数：变了 = 颜色差超过 24（满分 255）的点占百分之几；最大差 = 差得最多的那个点。
   2026-12-25 试过：老工具四遍、改过的工具四遍，八遍里七遍 149 张全部一字不差，有一遍有一张差了不到 0.05% 的点，再跑就没有了，不是工具的事。 */
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { post, ROOT } from './公用.mjs';
const J = JSON.stringify;
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf(k); return i < 0 ? d : argv.splice(i, 2)[1]; };
const TOOL = opt('--工具', '/dev/'), GROUP = opt('--组', ''), SAVE = opt('--存', ''), PUT = opt('--放', ''), PIC = opt('--图', '').split(',').filter(Boolean);
if (PUT && !GROUP) { console.error('--放 只能和 --组 一起用：基础组的贴图不许这样写'); process.exit(1); }
/* 临时网页：先把 /save 换掉，再把打包工具的脚本原样跑起来 */
const html = `<!doctype html><meta charset="utf-8"><base href="${TOOL}"><script>
const F = window.fetch.bind(window), R = window.R = { files: [], maps: null, saves: 0, out: {} }, OUT = ${!!PUT}, b64 = b => new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result.split(',')[1]); f.readAsDataURL(b); }), KEEP = window.KEEP = {}, WANT = new Set(${J(PIC.map(id => `labels/${id}.webp`))});
const sha = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 16);
const px = async b => { const m = await createImageBitmap(b), c = new OffscreenCanvas(m.width, m.height), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(m, 0, 0); return x.getImageData(0, 0, m.width, m.height); };
window.fetch = async (u, o) => {
  const s = String(u); if (!/^\\/save\\?/.test(s)) return F(u, o); R.saves++; const f0 = new URL(s, 'http://x').searchParams.get('f'); if (OUT) R.out[f0] = await b64(o.body instanceof Blob ? o.body : new Blob([o.body])); const f = new URL(s, 'http://x').searchParams.get('f'), old = await F('/' + f, { cache: 'no-store' });
  if (f.endsWith('.js')) { const t = String(o.body), w = old.ok ? await old.text() : ''; R.maps = { f, 一样: t === w, 有旧的: old.ok }; try { const g = x => JSON.parse(x.slice(x.indexOf('BOT.maps = ') + 11, x.lastIndexOf(';'))), a = g(w), b = g(t), d = []; for (const k of new Set([...Object.keys(a.lo), ...Object.keys(b.lo)])) if (JSON.stringify(a.lo[k]) !== JSON.stringify(b.lo[k])) d.push('小图 ' + k); for (const k of new Set([...Object.keys(a.hi), ...Object.keys(b.hi)])) if (JSON.stringify(a.hi[k]) !== JSON.stringify(b.hi[k])) d.push('清晰图 ' + k); R.maps.位置变了 = d; } catch (e) { R.maps.说明 = t.slice(0, 400); } return new Response('ok'); }
  const b = o.body, q = { f, 新KB: Math.round(b.size / 1024) }; if (!old.ok) { q.没有旧的 = true; } else { const w = await old.blob(); q.旧KB = Math.round(w.size / 1024); q.一字不差 = await sha(await b.arrayBuffer()) === await sha(await w.arrayBuffer());
    if (!q.一字不差) { const [m, n] = await Promise.all([px(b), px(w)]); if (m.width !== n.width || m.height !== n.height) q.大小变了 = [n.width, n.height, m.width, m.height]; else { let over = 0, max = 0; const A = m.data, B = n.data; for (let i = 0; i < A.length; i += 4) { const d = Math.max(Math.abs(A[i] - B[i]), Math.abs(A[i + 1] - B[i + 1]), Math.abs(A[i + 2] - B[i + 2]), Math.abs(A[i + 3] - B[i + 3])); if (d > max) max = d; if (d > 24) over++; } q.变了 = +(over / (m.width * m.height) * 100).toFixed(3); q.最大差 = max; } } if (WANT.has(f)) KEEP[f] = [w, b]; }
  R.files.push(q); return new Response('ok');
};
F('bake.html?' + Date.now()).then(r => r.text()).then(t => { const s = document.createElement('script'); s.textContent = t.match(/<script>([\\s\\S]*)<\\/script>/)[1]; document.head.append(s); });
window.show = async f => { const l = await Promise.all(KEEP[f].map(b => createImageBitmap(b))), k = Math.min(1, 700 / l[0].width, 860 / l[0].height); document.body.innerHTML = ''; document.body.style.cssText = 'margin:0;display:flex;gap:20px;background:#888;padding:10px'; for (const m of l) { const c = document.createElement('canvas'); c.width = m.width * k; c.height = m.height * k; c.getContext('2d').drawImage(m, 0, 0, c.width, c.height); document.body.append(c); } return 1; };
</script><body></body>`;
const dir = join(ROOT, 'bot/dev/out/shidabao'); mkdirSync(dir, { recursive: true }); writeFileSync(join(dir, 'index.html'), html);
try {
  const r = await post({ url: `/dev/out/shidabao/index.html${GROUP ? '?g=' + GROUP : ''}`, mobile: false, w: 1460, h: 900, dpr: 1, timeout: 280000, steps: [{ until: "document.body&&document.body.id==='ok'", ms: 110000 }, { until: "document.body&&document.body.id==='ok'", ms: 110000 }, { ev: 'JSON.stringify({ t: document.title, R })' }, ...PIC.flatMap(id => [{ ev: `return KEEP['labels/${id}.webp'] ? await show('labels/${id}.webp') : 0` }, { wait: 300 }, { shot: `shi-${id}.jpg` }])] });
  const v = r.out[2] && r.out[2].ev; if (!v) { console.error('没跑成：' + J(r).slice(0, 600)); process.exit(1); }
  const { t, R } = JSON.parse(v); console.log('打包工具说：' + t.slice(0, 700)); if (r.logs.length) console.log('页面报错：' + J(r.logs).slice(0, 400));
  const L = R.files, same = L.filter(q => q.一字不差), size = L.filter(q => q.大小变了), none = L.filter(q => q.没有旧的), diff = L.filter(q => q.变了 !== undefined).sort((a, b) => b.变了 - a.变了);
  console.log(`重画了 ${L.length} 张：一字不差 ${same.length} 张，内容有差 ${diff.length} 张，大小变了 ${size.length} 张，现在没有的 ${none.length} 张。`);
  for (const q of size) console.log(`  大小变了　${q.f}　${q.大小变了.slice(0, 2).join('×')} → ${q.大小变了.slice(2).join('×')}`);
  for (const q of diff.filter(q => q.变了 > .05).slice(0, 60)) console.log(`  ${q.f}　变了 ${q.变了}%　最大差 ${q.最大差}`);
  const small = diff.filter(q => q.变了 <= .05); if (small.length) console.log(`  另外 ${small.length} 张只差不到 0.05%，最大差 ${Math.max(...small.map(q => q.最大差))}`);
  if (R.maps) console.log(`位置表 ${R.maps.f}：${R.maps.一样 ? '一字不差' : '不一样' + (R.maps.位置变了 ? `，${R.maps.位置变了.length} 处：${R.maps.位置变了.slice(0, 12).join('、')}` : '　' + (R.maps.说明 || ''))}`);
  if (PUT) { const F = Object.entries(R.out), old = F.filter(([f]) => existsSync(resolve(ROOT, PUT, f))); if (/^ERR/.test(t) || !F.length) console.log('没打成，什么都没写'); else if (old.length) { console.log('已经有同名的，什么都没写：' + old.map(x => x[0]).join('、')); process.exitCode = 1; } else { for (const [f, b] of F) { mkdirSync(dirname(resolve(ROOT, PUT, f)), { recursive: true }); writeFileSync(resolve(ROOT, PUT, f), Buffer.from(b, 'base64')); } console.log(`写进 ${PUT}：${F.map(x => x[0]).join('、')}`); } }
  if (SAVE) { delete R.out; writeFileSync(resolve(ROOT, SAVE), J({ t, ...R }, null, 1) + '\n'); console.log('存在 ' + SAVE); }
} finally { rmSync(dir, { recursive: true, force: true }); }

const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../..'), _CAO = _lu('../../..');
import fs from 'node:fs'; import vm from 'node:vm';
const R = (_BAO + '/bot/dev/out/'); const Z = {};
const w = {}; w.window = w; w.globalThis = w; w.TAG = { Z, zhen: (id, o) => { Z[id] = o; } }; w.Path2D = class {}; w.CanvasRenderingContext2D = class {}; w.console = console; w.Math = Math;
vm.createContext(w); vm.runInContext(fs.readFileSync(R + 'biao/b/b2.js', 'utf8'), w);
const l = fs.readFileSync(R + 'hong/data/list.js', 'utf8'); const c2 = { window: {}, console }; c2.globalThis = c2; c2.self = c2; vm.createContext(c2); try { vm.runInContext(l, c2); } catch (e) { console.log('list', e.message); }
const find = (o, d = 0) => { if (!o || typeof o !== 'object' || d > 4) return null; if (Array.isArray(o) && o.length && o[0] && typeof o[0] === 'object' && 'id' in o[0] && o.some(x => x.id === 'w-petrus')) return o; for (const k of Object.keys(o)) { const r = find(o[k], d + 1); if (r) return r; } return null; };
const L = find(c2) || find(c2.window); console.log('酒款', L && L.length);
for (const id in Z) { const q = L && L.find(x => x.id === id), z = Z[id]; console.log(id, '| 资料里的瓶形', q && q.shape, '| 自己写的', z.shape || '-', '| y', z.y.join('–'), '| 宽', z.w, (z.more || []).map(m => m.id + ' ' + m.y.join('–') + ' 宽' + m.w).join()); }
console.log('w-drc- 开头的', L.filter(x => /^w-drc-|^w-romanee-conti/.test(x.id)).map(x => x.id).join(' '));

// 把吧台的地址（#mix-…、#free）贴进同一个标签页，离开以后往回划，一下就该退走
import { all, tap, esc, back, js, see, w, log, yang, rec } from './lib2.mjs';
process.argv = process.argv.filter(x => !x.startsWith('--')); const P = [];
const leave = n => log(`return '${n}：'+(window.__mark&&sessionStorage.getItem('ku-q')===location.pathname+location.search?'没反应，还在这一页（第 '+(history.state===null?0:history.state)+' 格，返回记录第 '+navigation.currentEntry.index+' 条）':'离开网站了')`);
const paste = h => js(`location.hash='${h}'; return 1`, 3000);
const two = [ tap('#goCab', 1500), tap(yang('campari'), 1300), tap(rec('negroni')) ];
const S = {
  '首页贴 #mix-negroni→左上角离开→往回划': [ paste('#mix-negroni'), see('进吧台', { bar: true }), tap('#bBack', 1800), see('离开', { bar: false, deep: 0, pk: '', dlg: '' }), back(1, 1500), leave('往回划一下') ],
  '首页贴 #free→左上角离开→往回划': [ paste('#free'), see('进吧台', { bar: true }), tap('#bBack', 1800), see('离开', { bar: false, deep: 0 }), back(1, 1500), leave('往回划一下') ],
  '开着两层贴 #mix-negroni→左上角离开→往回划': [ ...two, paste('#mix-negroni'), see('进吧台', { bar: true }), tap('#bBack', 1800), see('离开', { bar: false, deep: 0, pk: '', dlg: '' }), back(1, 1500), leave('往回划一下') ],
  '首页贴 #mix-negroni→往回划→再往回划': [ paste('#mix-negroni'), see('进吧台', { bar: true }), back(1, 1800), see('往回划', { bar: false, deep: 0, pk: '', dlg: '' }), back(1, 1500), leave('再往回划一下') ],
  '首页点“上手调”→左上角离开→往回划': [ js(`scrollTo(0,0); return 1`, 300), tap('#iGo', 2800), see('进吧台', { bar: true }), tap('#bBack', 1800), see('离开', { bar: false, deep: 0 }), back(1, 1500), leave('往回划一下') ],
};
await all(S, { V: 1, patch: P });

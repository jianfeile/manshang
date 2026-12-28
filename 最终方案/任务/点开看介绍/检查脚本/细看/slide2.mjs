// 拖“瓶里还剩多少”：手指拖、点线上、键盘按，数字和字跟不跟
import { run, open, SIZE } from './g.mjs';
import { ui } from '../../../../工具/逐瓶复查/公用.mjs';
const st = l => ({ ev: `const s=document.getElementById('kLeft'), r=s.getBoundingClientRect(); return '${l}：滑块值 '+s.value+'，字「'+document.getElementById('kLeftSay').textContent+'」，--v='+(getComputedStyle(s).getPropertyValue('--v')||'没设')+'，瓶子 '+document.getElementById('kName').textContent` });
const pre = [...open('campari'), { ev: `const s=document.getElementById('kLeft'); s.scrollIntoView({block:'center'}); return 1` }, { wait: 900 }];
for (const k of ['a', 'd']) {
  const [w, h, dpr] = SIZE[k], url = '/dev/out/' + (process.env.JIE || 'jie') + '/index.html';
  const r1 = await ui({ w, h, dpr, mobile: true, url, steps: [...pre, { rect: '#kLeft' }] }); const [cx, cy, bw] = r1.out.at(-1).rect; const L = cx - bw / 2, R = cx + bw / 2; console.log(k, '滑块', L, R, cy);
  await run(k, [...pre, st('刚到'), { drag: [R - 11, cy, L + bw * .35, cy, 600] }, { wait: 700 }, st('从最右拖到三成五'), { shot: `ks-slide-${k}.jpg` }, { tap: [L + bw * .8, cy] }, { wait: 400 }, st('手指点一下线上八成的地方'), { ev: `const s=document.getElementById('kLeft'); s.focus(); return 1` }, { key: ['ArrowLeft', 'ArrowLeft', 37] }, { wait: 300 }, st('焦点在滑块上按左'), { key: ['ArrowRight', 'ArrowRight', 39] }, { wait: 300 }, st('按右'), { key: ['PageDown', 'PageDown', 34] }, { wait: 300 }, st('按 PageDown')]);
}

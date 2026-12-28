// 键盘：左右键换瓶、Esc 关、焦点停在哪
import { run, open, jump } from './g.mjs';
const st = l => ({ ev: `const a=document.activeElement; return '${l}：'+document.getElementById('kName').textContent+' | 焦点在 '+(a===document.body?'body（丢了）':(a.id||a.className||a.tagName)+'「'+(a.getAttribute('aria-label')||a.textContent).slice(0,14)+'」')+' | 滚到 '+Math.round(document.getElementById('kRoll').scrollTop)+' | 开着 '+document.getElementById('pk').open` });
const R = { key: ['ArrowRight', 'ArrowRight', 39] }, L = { key: ['ArrowLeft', 'ArrowLeft', 37] }, ESC = { key: ['Escape', 'Escape', 27] };
const at = (sel, i = 0) => ({ ev: `const e=document.querySelectorAll('${sel}')[${i}]; e.scrollIntoView({block:'center'}); return 1` });
await run([1280, 800, 1], [...open('campari'), st('刚打开'), R, { wait: 500 }, st('按右'), L, { wait: 900 }, st('按左'),
  { tap: '#kLine' }, { wait: 200 }, st('鼠标点一下那句介绍'), R, { wait: 500 }, st('再按右'), ESC, { wait: 700 }, { ev: `return '按 Esc：开着 '+document.getElementById('pk').open` }], { mobile: false });
await run([1280, 800, 1], [...open('campari'), { tap: '.jump [data-j="cun"]' }, { wait: 1200 }, st('鼠标点小标题 存放'), R, { wait: 1200 }, st('按右'), R, { wait: 600 }, st('再按右'), R, { wait: 600 }, st('再按右')], { mobile: false });
await run([1280, 800, 1], [...open('campari'), at('[data-g]'), { wait: 500 }, { tap: '[data-g]' }, { wait: 1500 }, st('点“接着看”第一个'), R, { wait: 700 }, st('按右'), { key: ['Tab', 'Tab', 9] }, { wait: 200 }, st('按 Tab')], { mobile: false });

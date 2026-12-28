// 桌面鼠标按住酒柜的卡片不放：是记了家里有，还是打开了介绍
import { run } from './g.mjs';
// 桌面鼠标：按住酒柜里的一张卡片，按多久才松手，看看是记了“家里有”还是打开了介绍，还是两样都做了
const own = `[...document.querySelectorAll('#grid .card')].filter(c=>c.getAttribute('aria-pressed')==='true').map(c=>c.dataset.id).join(',')`;
const st = l => ({ ev: `return '${l}：介绍'+(document.getElementById('pk').open?'打开了（'+document.getElementById('kName').textContent+'）':'没开')+'，家里有：'+(${own}||'空')` });
const go = [{ wait: 900 }, { ev: `document.getElementById('goCab').click; const b=document.getElementById('goCab'); b.click(); return 1`.replace('document.getElementById(\'goCab\').click; ', '') }, { wait: 1300 }, { ev: `const c=document.querySelector('#grid .card[data-id="campari"]')||document.querySelectorAll('#grid .card')[2]; window.__c=c; c.scrollIntoView({block:'center'}); c.id='testCard'; return c.dataset.id+' '+JSON.stringify(Object.entries(localStorage))` }, { wait: 700 }, st('开始')];
const hold = ms => [{ down: '#testCard' }, { wait: ms }, st('按住 ' + ms + ' 毫秒还没松手'), { up: 1 }, { wait: 900 }, st('松手以后')];
for (const ms of [700, 1500]) { console.log('== 鼠标按住', ms); await run([1280, 800, 1], [...go, ...hold(ms), { ev: `localStorage.removeItem('ms.own'); return JSON.stringify(Object.entries(localStorage))` }], { mobile: false }); }

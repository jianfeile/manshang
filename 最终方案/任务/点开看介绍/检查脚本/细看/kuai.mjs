// 刚点开就马上点“把它拿掉”：杯子出不出来、左上角有没有字。用法 node kuai.mjs <id,id…> [隔几毫秒,…]
import { ui } from '../../../../工具/逐瓶复查/公用.mjs';
const ids = (process.argv[2] || 'pandanliq,campari').split(','), gaps = (process.argv[3] || '0,40,120,300').split(',').map(Number);
const st = [{ wait: 1300 }, { ev: `document.getElementById('goCab').click()` }, { wait: 1800 }];
for (const id of ids) for (const g of gaps) st.push({ ev: `const b=document.querySelector('#grid .card[data-id="${id}"]'), S=ms=>new Promise(r=>setTimeout(r,ms)); b.click(); await S(${g}); const x=document.querySelector('#kMore [data-x]'); x&&x.click(); const o=[]; for(const t of [600,1300,1500,2000]){ await S(t); const it=WALL.items.find(q=>q.g&&q.g.id==='${id}'), B=it.body; o.push((B.cup?'有杯':'没杯')+'「'+document.getElementById('kCap').textContent+'」'+(x&&x.getAttribute('aria-pressed'))+' bx '+(B.bx||0).toFixed(1)); } document.getElementById('kX').click(); await S(700); return '${id} 隔 ${g}：'+o.join(' | ')` });
const r = await ui({ w: 390, h: 760, mobile: true, dpr: 2, url: '/dev/out/' + (process.env.JIE || 'jie') + '/index.html', steps: st });
for (const x of r.out) if (x && (x.error || typeof x.ev === 'string')) console.log(x.error || x.ev); console.log(JSON.stringify(r.logs), r.error || '');

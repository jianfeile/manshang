import { ui } from '../../../工具/逐瓶复查/公用.mjs';
// 用法: node jie9.mjs <前缀> <w> <h> <mobile> <dpr> <id> <段,段…>  段 = top 或 section 的 data-k（直接滚过去）；段+数字 = 再往下滚这么多
const [, , pre, w, h, m, dpr, id, secs] = process.argv, mob = m === '1';
const steps = [{ wait: 1500 }, { ev: `document.getElementById('goCab').click()` }, { wait: 1900 },
  { ev: `const b=document.querySelector('#grid .card[data-id="${id}"]'); b.scrollIntoView({block:'center'}); b.click(); document.activeElement && document.activeElement.blur(); return document.getElementById('kName').textContent` }, { wait: 3300 }];
secs.split(',').forEach((s, i) => { const [k, dy = '0'] = s.split('+'); if (k !== 'top') steps.push({ ev: `const r=document.getElementById('kRoll'), s=document.querySelector('#kMore section[data-k="${k}"]'); r.scrollTo({top:r.scrollTop+s.getBoundingClientRect().top-r.getBoundingClientRect().top-44+${dy},behavior:'instant'}); return 1` }, { wait: 3000 }); steps.push({ shot: pre + i + '.jpg' }); });
const r = await ui({ w: +w, h: +h, mobile: mob, dpr: +dpr, url: '/dev/out/' + (process.env.JIE || 'jie') + '/index.html', steps });
console.log(JSON.stringify(r.out.filter(x => x && (x.error || x.ev !== undefined))).slice(0, 500), JSON.stringify(r.logs).slice(0, 800), r.error || '');

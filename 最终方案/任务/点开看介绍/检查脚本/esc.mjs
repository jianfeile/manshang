import { ui } from '../../../工具/逐瓶复查/公用.mjs';
const st = { ev: `return { pk: document.getElementById('pk').open, dlg: document.getElementById('dlg').open, name: document.getElementById('kName').textContent }` };
const r = await ui({ w: 390, h: 760, mobile: true, dpr: 2, url: `/dev/out/${process.env.JIE || 'jie'}/no3d.html?r=${Date.now()}`, steps: [{ wait: 1500 }, { tap: [289, 34] }, { wait: 800 }, st, { tap: [40, 389] }, { wait: 800 }, st, { key: ['Escape', 'Escape', 27, 60] }, { wait: 500 }, st, { key: ['Escape', 'Escape', 27, 60] }, { wait: 500 }, st] });
for (const x of r.out) if (x && (x.ev !== undefined || x.error)) console.log(JSON.stringify(x.error || x.ev)); console.log(JSON.stringify(r.logs).slice(0, 300));

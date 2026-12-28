// 返回：开介绍、点叉、翻到下一瓶、看配方、倒一杯试试，每一步记到第几格、滚到哪
import { run } from './g.mjs';
const st = l => ({ ev: `return '${l}：地址「'+location.hash+'」 state '+JSON.stringify(history.state)+' 历史 '+history.length+' 介绍'+(document.getElementById('pk').open?'开着（'+document.getElementById('kName').textContent+'）':'关了')+' 配方'+(document.getElementById('dlg').open?'开着':'关了')+' '+(document.getElementById('home').hidden?'在吧台':'在首页')+' 滚到 '+Math.round(scrollY)+' 恢复 '+history.scrollRestoration` });
const click = s => ({ ev: `const b=document.querySelector(${JSON.stringify(s)}); if(!b) return '没有'; b.click(); return 1` }), W = { wait: 1300 }, back = { ev: `const h=history; h.back(); return 1` };
const open = click('#yang [data-id="campari"]');
await run('a', [{ wait: 1000 }, click('#goCab'), W, st('进酒柜'), open, W, st('打开'), back, W, st('返回手势'), open, W, click('#kX'), W, st('点叉关掉'), open, W, click('#kNext'), W, st('翻到下一瓶'), click('#kX'), W, st('关掉'),
  open, W, click('#kMore [data-d="negroni"]'), W, st('从介绍里开配方'), back, W, st('返回一下'), back, W, st('再返回一下'),
  open, W, click('#kMore [data-d="negroni"]'), W, click('#dBody [data-who="gin"]'), W, st('配方里点金酒'), back, W, st('返回'),
  open, W, click('#kRec'), { wait: 2600 }, st('倒一杯试试'), click('#bBack'), { wait: 1800 }, st('从吧台返回'), open, W, st('又打开'), click('#kMore [data-d="negroni"]'), W, click('#dGo'), { wait: 2600 }, st('从配方去调这杯'), back, { wait: 1800 }, st('手势返回'), click('#grid .card[data-id="gin"]'), W, st('再开金酒'), back, W, st('返回')]);

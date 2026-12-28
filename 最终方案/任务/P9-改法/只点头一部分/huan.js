/* 外文页：数据里拿来显示的名字和句子，一进来就整批换成译文。原来的中文另记一份：zh → zh0……（从 js/about.js 开头挪出来的，没有介绍也要有它） */
if (!YU.zh) {
  const D = window.DATA, swap = (o, ...ks) => { for (const k of ks) if (typeof o[k] === 'string' && o[k]) { o[k + '0'] = o[k]; o[k] = T(o[k]); } }, each = o => { for (const k in o) o[k] = T(o[k]); };
  for (const g of Object.values(D.ING)) swap(g, 'zh', 'sub'); for (const k of ['GARN', 'HOW', 'BASES', 'FRESH']) each(D[k]); for (const g of Object.values(window.GLASS)) swap(g, 'zh'); for (const m of Object.values(D.MASTERS)) swap(m, 'zh', 'nick', 'line');
  for (const d of D.DRINKS) { swap(d, 'zh', 'line', 'note', 'team', 'src', 'pre', 'mix', 'wash', 'fin', 'fl'); for (const i of d.items) swap(i, 'say'); if (d.muddle) d.muddle = [d.muddle[0], T(d.muddle[1]), T(d.muddle[2])]; if (d.add) d.add = d.add.map(x => x.map(y => T(y))); }
}

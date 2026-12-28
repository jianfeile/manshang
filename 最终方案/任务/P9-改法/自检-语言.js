/* 三种语言（fr.html、en.html）：三张网页骨架一样、两本字典一样齐、红酒三份资料里的价和日期一样。只有中文就跳过。看细的：node bot/dev/对三份.mjs bot */
let yuSay='只有中文，没有法文、英文。';
if(['fr.html','en.html','hong/fr.html','hong/en.html'].some(f=>existsSync(join(root,f)))){ const {dui}=await import('./bot/dev/对三份.mjs'), r=dui(root); assert(!r.E.length,'三种语言对不上（'+r.E.length+' 条）：'+r.E.slice(0,3).join('；')); yuSay='三种语言（中文、法文、英文）对得上。'; }

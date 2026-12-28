from ti import sub
s=open('hong.js',encoding='utf-8').read()
s=s.replace("if (after) { const f = after; after = null; f(); }","runAfter();"); open('hong.js','w',encoding='utf-8').write(s)
sub('hong.js',[("  const toMap = id =>","  /* 关掉以后才做的事：等浏览器把屏幕位置还原完 */\n  const runAfter = () => { if (!after) return; const f = after; after = null; requestAnimationFrame(() => requestAnimationFrame(f)); };\n  const toMap = id =>")])
